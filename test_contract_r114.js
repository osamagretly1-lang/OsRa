'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = __dirname;
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const linkFix = fs.readFileSync(path.join(root, 'link-fix.js'), 'utf8');
const hqFix = fs.readFileSync(path.join(root, 'link-hq-fix.js'), 'utf8');
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

// HTML, app build and service-worker cache must all activate the HQ repair.
assert.match(app, /R114 HQ INTEGRITY AND LINK SAFETY/);
assert.match(index, /link-hq-fix\.js\?v=osra122-20261207-r114-hq-relink/);
assert.match(sw, /'\.\/link-hq-fix\.js\?v=osra122-20261207-r114-hq-relink'/);
assert.match(app, /sw\.js\?build=osra122-20261207-r114-hq-integrity-link-safety/);
assert.match(sw, /const BUILD='osra122-20261207-r114-hq-integrity-link-safety'/);
// The focused-photo linking path also scans renamed candidates when identity hashes live only on source links.
assert.ok(linkFix.includes('(window.photoLocations(photo) || []).some(link => link && (link.contentKey || link.fingerprint))'));

// Backup exports are portable JSON: device-bound file handles and source paths are omitted,
// while the user's records, album content and optional thumbnail payload are retained.
assert.match(app, /backupPayloadForExport\(\)\{const portable=JSON\.parse\(JSON\.stringify\(backupPayload\(\)\)\);const payload=cleanExternalBackupPayload\(portable\)/);
const cleanStart = app.indexOf('function cleanExternalBackupPayload(payload){');
const cleanEnd = app.indexOf('\nfunction restoreMerge(){', cleanStart);
assert.ok(cleanStart >= 0 && cleanEnd > cleanStart, 'backup sanitizer exists');
const cleanFn = vm.runInNewContext(`${app.slice(cleanStart, cleanEnd)}; cleanExternalBackupPayload`, {structuredClone});
const portable = cleanFn({
  app:'OsRa', memories:[{id:'m1',title:'ذكريات',sourceId:'album-id',linkSourceId:'old',linkFolderPath:'DCIM',linkFolders:[1]}],
  photoManifest:[{id:'p1',name:'one.jpg',sourceId:'old',relPath:'DCIM/one.jpg',sourceLinks:[{fileHandle:{}}],contentKey:'key',fingerprint:'fp',thumb:{type:'image/webp',data:'thumb-data'}}],
  excludedPhotos:[{id:'e1',sourceLinks:[1],directFile:true,fileHandle:{},contentKey:'kept'}],
  messages:[{id:'msg1',text:'رسالة محفوظة'}]
});
assert.equal(portable.photoLinksOmitted, true);
assert.equal('sourceLinks' in portable.photoManifest[0], false);
assert.equal('sourceId' in portable.photoManifest[0], false);
assert.equal('relPath' in portable.photoManifest[0], false);
assert.equal('contentKey' in portable.photoManifest[0], false);
assert.equal(portable.photoManifest[0].thumb.data, 'thumb-data');
assert.equal('linkSourceId' in portable.memories[0], false);
assert.equal(portable.memories[0].sourceId, 'album-id');
assert.equal('fileHandle' in portable.excludedPhotos[0], false);
assert.equal(portable.excludedPhotos[0].contentKey, 'kept');
assert.equal(portable.messages[0].text, 'رسالة محفوظة');

// Exercise the actual active identity verifier from link-fix.js.
let keyCalls = 0, fingerprintCalls = 0, yieldCount = 0;
const window = {
  normalizePhotoLinks:()=>[], findOriginalFile:async()=>null,
  linkSourceAutoAlbum:async()=>{}, applyVisualLinks:async()=>{}, pageSettings:()=>'',
  isImageFile:file=>!!file && /^image\//i.test(file.type || ''),
  isImage:name=>/\.(jpe?g|png|webp|gif|bmp|heic|heif|avif)$/i.test(String(name||'')),
  normalizeFileName:value=>String(value||'').trim().toLocaleLowerCase(),
  normalizeFileStem:value=>String(value||'').trim().toLocaleLowerCase().replace(/\.[^.]+$/,''),
  photoLocations:photo=>Array.isArray(photo?.sourceLinks)?photo.sourceLinks:[],
  contentKey:async()=>{keyCalls++;return 'd'.repeat(64)},
  fingerprint:async()=>{fingerprintCalls++;return 'c'.repeat(64)},
  toast:()=>{}, addEventListener:()=>{},
  __osraLinkRepairBuild:null
};
const document = {addEventListener:()=>{}, querySelector:()=>null, querySelectorAll:()=>[]};
const context = {
  window, document, console, sources:[], photos:new Map(), manualLinkSession:null,
  visualLinkSession:null, sourceBatchCancelRequested:false,
  URL:{revokeObjectURL:()=>{}},
  setTimeout:(fn,ms)=>{if(ms===0)yieldCount++;return setTimeout(fn,ms)}, clearTimeout
};
vm.runInNewContext(linkFix, context, {timeout:5000});

(async()=>{
  const exactMetadata = await window.verifyExactPhotoCandidate(
    {name:'IMG_1.jpg',size:123,lastModified:456},
    {name:'IMG_1.jpg',size:123,lastModified:456,type:'image/jpeg'}
  );
  assert.equal(exactMetadata.matched, true);
  assert.equal(exactMetadata.method, 'legacy-metadata');
  assert.equal(keyCalls, 0);
  assert.equal(fingerprintCalls, 0);

  // A saved strong identity that conflicts must override matching filename metadata.
  const mismatch = await window.verifyExactPhotoCandidate(
    {name:'IMG_1.jpg',size:123,lastModified:456,contentKey:'a'.repeat(64),fingerprint:'b'.repeat(64)},
    {name:'IMG_1.jpg',size:123,lastModified:456,type:'image/jpeg'}
  );
  assert.equal(mismatch.matched, false);
  assert.equal(mismatch.method, 'metadata-review');
  assert.equal(mismatch.metadataCandidate, true);

  // A link-level fingerprint is also authoritative, even if the photo record has no top-level hash.
  window.fingerprint = async()=>{fingerprintCalls++;return 'e'.repeat(64)};
  const linkHashMismatch = await window.verifyExactPhotoCandidate(
    {name:'IMG_2.jpg',size:200,lastModified:500,sourceLinks:[{name:'IMG_2.jpg',size:200,lastModified:500,fingerprint:'f'.repeat(64)}]},
    {name:'IMG_2.jpg',size:200,lastModified:500,type:'image/jpeg'}
  );
  assert.equal(linkHashMismatch.matched, false);
  assert.equal(linkHashMismatch.method, 'metadata-review');

  // Directory indexes yield periodically and keep duplicate filenames as separate candidates.
  const fakeDir = {async *entries(){for(let i=0;i<250;i++)yield [`IMG_${i}.jpg`,{kind:'file',name:`IMG_${i}.jpg`}];}};
  const direct = await window.buildDirectFolderIndex(fakeDir,'',()=>{});
  assert.equal(direct.filesSeen,250);
  assert.equal(direct.byName.get('img_17.jpg').length,1);
  assert.ok(yieldCount>=2,'direct folder index should yield during a large folder');

  const recursive = await window.buildRecursiveNameIndex(fakeDir,'',[{photo:{name:'IMG_17.jpg'}}],()=>{});
  assert.equal(recursive.filesSeen,250);
  assert.equal(recursive.byName.get('img_17.jpg').length,1);
  assert.ok(yieldCount>=4,'recursive folder index should yield during a large folder');

  // Run the installed HQ relinker with a simulated folder, manifest, permissions and IndexedDB.
  const validItems = [
    {photoId:'p1',hqPath:'HQ_compact/images/a.webp',hqSize:10,originalSize:500,originalLastModified:100},
    {photoId:'p2',hqPath:'HQ_compact/images/b.webp',hqSize:11,originalSize:200,originalLastModified:200},
    {photoId:'p3',hqPath:'../escape.webp',hqSize:12,originalSize:300,originalLastModified:300},
    {photoId:'p4',hqPath:'images/d.webp',hqSize:13,originalSize:401,originalLastModified:400},
    {photoId:'unknown',hqPath:'images/u.webp',hqSize:13}
  ];
  const rootHandle = {name:'OsRa_HQ_Source'};
  const hqIndexFiles = new Map([
    ['HQ_compact/images/a.webp',10],
    ['HQ_compact/images/b.webp',9],['images/d.webp',13]
  ]);
  const hqWindow = {isSecureContext:true,showDirectoryPicker:async()=>rootHandle};
  let persisted = null, hqToast = '';
  const hqContext = {
    window:hqWindow, console,
    photos:new Map([['p1',{id:'p1',size:500,lastModified:100}],['p2',{id:'p2',size:200,lastModified:200}],['p3',{id:'p3',size:300,lastModified:300}],['p4',{id:'p4',size:400,lastModified:400}]]),
    hqSourceHandle:null, hqSourceMeta:{name:'',manifestVersion:1}, hqIndex:new Map(),
    readHqManifest:async()=>({app:'OsRa',format:'OsRa-HQ-Source',version:4,datasetKey:'old-dataset',items:validItems}),
    resolve:async(_root,rel)=>({getFile:async()=>({size:hqIndexFiles.get(rel)||0})}),
    hqDatasetKey:async()=>'new-dataset',
    put:async(_store,value)=>{persisted=value}, toast:message=>{hqToast=message}, renderNoAnim:()=>{}
  };
  vm.runInNewContext(hqFix,hqContext,{timeout:5000});
  const linked = await hqWindow.linkHQSource();
  assert.equal(linked,true);
  assert.equal(persisted.key,'hqSource');
  assert.equal(persisted.items.length,1);
  assert.equal(persisted.items[0].photoId,'p1');
  assert.match(hqToast,/اختلاف بصمة المجموعة لم يمنع الربط/);
  assert.match(hqToast,/أحجام HQ غير مطابقة: 1/);
  assert.match(hqToast,/هوية الأصل غير مطابقة: 1/);
  assert.match(hqToast,/مسارات غير صالحة: 1/);
  assert.match(hqToast,/غير موجودة بالمكتبة: 1/);

  // Static action wiring audit: no literal data-action is missing from the dispatcher.
  const markupActions = new Set([...`${app}\n${linkFix}\n${fs.readFileSync(path.join(root,'index.html'),'utf8')}`.matchAll(/data-action=["']([A-Za-z0-9_-]+)["']/g)].map(x=>x[1]));
  const handlers = new Set([...app.matchAll(/a\s*===\s*['"]([A-Za-z0-9_-]+)['"]/g)].map(x=>x[1]));
  const missing = [...markupActions].filter(action=>!handlers.has(action));
  assert.deepEqual(missing,[],'all literal action buttons must have a delegated handler');
  console.log(`PASS R114: identity mismatch is routed to review; both folder indexes yield; HQ patch verifies manifest paths and byte sizes; backup export strips device handles; ${markupActions.size} literal button actions have handlers; HQ patch is cached and loaded.`);
})().catch(error=>{console.error(error);process.exit(1)});
