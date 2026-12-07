// OsRa full-site merge — preserves the archived photo-linking engine and the standalone R103 link-fix layer.
window.__osraBootAt=performance.now();
const OSRA_BUILD='OsRa v122 — 2026-12-07 — R114 HQ INTEGRITY AND LINK SAFETY';
const OSRA_3D_ASSETS={osama:'assets/osama-3d.png',rania:'assets/rania-3d.png'};
const OSRA_MASCOT_ASSETS=[
 {key:'dog',src:'assets/mascots/dog.png',label:'الكلب'},
 {key:'white-dog',src:'assets/mascots/white-dog.png',label:'الكلب الأبيض'},
 {key:'bops-dog',src:'assets/mascots/bops-dog.png',label:'بوبس — الكلب الأبيض'},
 {key:'spongebob',src:'assets/mascots/spongebob.png',label:'سبونج بوب'},
 {key:'tom',src:'assets/mascots/tom.png',label:'Tom'},
 {key:'jerry',src:'assets/mascots/jerry.png',label:'Jerry'},
 {key:'masha',src:'assets/mascots/masha.png',label:'ماشا'},
 {key:'bear',src:'assets/mascots/bear.png',label:'الدب'},
 {key:'shaun',src:'assets/mascots/shaun.png',label:'الخروف'}
];
// Optional 2.5D action-pose files can be added later without changing the choreography.
const OSRA_POSE_ASSETS={
 // Poses available from the current sheets. Missing lift/hug/acro slots are deliberately omitted until their real pose art arrives.
 pagePush:{osama:'assets/osama-page-push.png',rania:'assets/rania-page-push.png'},
 greeting:{osama:'assets/pose-library/osama-04.png',rania:'assets/pose-library/rania-04.png'},
 danceSlowA:{osama:'assets/osama-dance-slow-a.png',rania:'assets/rania-dance-slow-a.png'},
 danceSlowB:{osama:'assets/osama-dance-slow-b.png',rania:'assets/rania-dance-slow-b.png'},
 danceJoyUp:{osama:'assets/osama-dance-joy-up.png',rania:'assets/rania-dance-joy-up.png'},
 danceJoyDown:{osama:'assets/osama-dance-joy-down.png',rania:'assets/rania-dance-joy-down.png'},
 danceShuffleLeft:{osama:'assets/osama-dance-shuffle-left.png',rania:'assets/rania-dance-shuffle-left.png'},
 danceShuffleRight:{osama:'assets/osama-dance-shuffle-right.png',rania:'assets/rania-dance-shuffle-right.png'}
};
// Paired character frames extracted from the two user-provided pose sheets.
// Whole-couple frames preserve hand contact, hugs and lift/carry poses that separate character sprites cannot represent.

// Large dance model only: 24 keyed whole-couple frames in the new white-hoodie/pink-dress outfits.
// The original small character sprites and old paired art remain separate and unchanged.
const OSRA_LARGE_DANCE_FRAMES=[
 {key:'large-dance-01',src:'assets/couple-dance-large/frame-01.webp',hold:360},
 {key:'large-dance-02',src:'assets/couple-dance-large/frame-02.webp',hold:360},
 {key:'large-dance-03',src:'assets/couple-dance-large/frame-03.webp',hold:390},
 {key:'large-dance-04',src:'assets/couple-dance-large/frame-04.webp',hold:390},
 {key:'large-dance-05',src:'assets/couple-dance-large/frame-05.webp',hold:420},
 {key:'large-dance-06',src:'assets/couple-dance-large/frame-06.webp',hold:380},
 {key:'large-dance-07',src:'assets/couple-dance-large/frame-07.webp',hold:390},
 {key:'large-dance-08',src:'assets/couple-dance-large/frame-08.webp',hold:380},
 {key:'large-dance-09',src:'assets/couple-dance-large/frame-09.webp',hold:390},
 {key:'large-dance-10',src:'assets/couple-dance-large/frame-10.webp',hold:410},
 {key:'large-dance-11',src:'assets/couple-dance-large/frame-11.webp',hold:440},
 {key:'large-dance-12',src:'assets/couple-dance-large/frame-12.webp',hold:420},
 {key:'large-dance-13',src:'assets/couple-dance-large/frame-13.webp',hold:390},
 {key:'large-dance-14',src:'assets/couple-dance-large/frame-14.webp',hold:380},
 {key:'large-dance-15',src:'assets/couple-dance-large/frame-15.webp',hold:380},
 {key:'large-dance-16',src:'assets/couple-dance-large/frame-16.webp',hold:390},
 {key:'large-dance-17',src:'assets/couple-dance-large/frame-17.webp',hold:400},
 {key:'large-dance-18',src:'assets/couple-dance-large/frame-18.webp',hold:380},
 {key:'large-dance-19',src:'assets/couple-dance-large/frame-19.webp',hold:460},
 {key:'large-dance-20',src:'assets/couple-dance-large/frame-20.webp',hold:390},
 {key:'large-dance-21',src:'assets/couple-dance-large/frame-21.webp',hold:400},
 {key:'large-dance-22',src:'assets/couple-dance-large/frame-22.webp',hold:380},
 {key:'large-dance-23',src:'assets/couple-dance-large/frame-23.webp',hold:420},
 {key:'large-dance-24',src:'assets/couple-dance-large/frame-24.webp',hold:440}
];

// R67 restoration: 14 distinct historical poses + 11 safe supplemental poses + a full-head raised-arms replacement. The cropped-head pose-11 source is preserved but not played.
const OSRA_R62_PAIRED_FRAMES=[
 {key:'legacy-r62-01',src:'assets/couple-story-r62/pose-01.webp',hold:620},
 {key:'legacy-r62-02',src:'assets/couple-story-r62/pose-02.webp',hold:620},
 {key:'legacy-r62-03',src:'assets/couple-story-r62/pose-03.webp',hold:680},
 {key:'legacy-r62-04',src:'assets/couple-story-r62/pose-04.webp',hold:650},
 {key:'legacy-r62-05',src:'assets/couple-story-r62/pose-05.webp',hold:680},
 {key:'legacy-r62-06',src:'assets/couple-story-r62/pose-06.webp',hold:640},
 {key:'legacy-r62-07',src:'assets/couple-story-r62/pose-07.webp',hold:620},
 {key:'legacy-r62-08',src:'assets/couple-story-r62/pose-08.webp',hold:660},
 {key:'legacy-r62-12',src:'assets/couple-story-r62/pose-12.webp',hold:680}
];

const OSRA_GARDEN_PAIRED_FRAMES=[
 {key:'garden-01',src:'assets/couple-garden/frame-01.webp',hold:650},
 {key:'garden-02',src:'assets/couple-garden/frame-02.webp',hold:680},
 {key:'garden-03',src:'assets/couple-garden/frame-03.webp',hold:650},
 {key:'garden-04',src:'assets/couple-garden/frame-04.webp',hold:680},
 {key:'garden-05',src:'assets/couple-garden/frame-05.webp',hold:650},
 {key:'garden-06',src:'assets/couple-garden/frame-06.webp',hold:700}
];
const OSRA_GARDEN_COVER='assets/couple-garden/cover.webp';

const OSRA_LEGACY_PAIRED_FRAMES=[
 {key:'legacy-r67-01',src:'assets/couple-story-r67/frame-01.webp',hold:390},
 {key:'legacy-r67-02',src:'assets/couple-story-r67/frame-02.webp',hold:380},
 {key:'legacy-r67-03',src:'assets/couple-story-r67/frame-03.webp',hold:430},
 {key:'legacy-r67-04',src:'assets/couple-story-r67/frame-04.webp',hold:370},
 {key:'legacy-r67-05',src:'assets/couple-story-r67/frame-05.webp',hold:420},
 {key:'legacy-r67-06',src:'assets/couple-story-r67/frame-06.webp',hold:380},
 {key:'legacy-r67-07',src:'assets/couple-story-r67/frame-07.webp',hold:450},
 {key:'legacy-r67-08',src:'assets/couple-story-r67/frame-08.webp',hold:390},
 {key:'legacy-r67-09',src:'assets/couple-story-r67/frame-09.webp',hold:400},
 {key:'legacy-r67-10',src:'assets/couple-story-r67/frame-10.webp',hold:400},
 {key:'legacy-r67-12',src:'assets/couple-story-r67/frame-12.webp',hold:420},
 {key:'legacy-r67-13',src:'assets/couple-story-r67/frame-13.webp',hold:470},
 {key:'legacy-r67-14',src:'assets/couple-story-r67/frame-14.webp',hold:430},
 {key:'legacy-r67-15',src:'assets/couple-story-r67/frame-15.webp',hold:460},
 {key:'legacy-r67-16',src:'assets/couple-story-r67/frame-16.webp',hold:420},
 {key:'legacy-r67-17',src:'assets/couple-story-r67/frame-17.webp',hold:470},
 {key:'legacy-r67-18',src:'assets/couple-story-r67/frame-18.webp',hold:430},
 {key:'legacy-r67-19',src:'assets/couple-story-r67/frame-19.webp',hold:460},
 {key:'legacy-r67-20',src:'assets/couple-story-r67/frame-20.webp',hold:410},
 {key:'legacy-r67-21',src:'assets/couple-story-r67/frame-21.webp',hold:470},
 {key:'legacy-r67-22',src:'assets/couple-story-r67/frame-22.webp',hold:420},
 {key:'legacy-r67-24',src:'assets/couple-story-r67/frame-24.webp',hold:410},
 {key:'legacy-r67-25',src:'assets/couple-story-r67/frame-25.webp',hold:430}
];

const osraPosePairCache=new Map();
let osraPageTurnCoupleTimer=null,osraPageTurnCoupleCleanupTimer=null,osraPageTurnCoupleToken=0,osraDanceSequenceState=null,showSurpriseMessagesList=false,showSurpriseMethodsList=false,showSurpriseHistoryList=false,lastRomanticMessageConfig=null,dailyPhotoClockTimer=0,lastPhotoDayRendered='',lastHeartCharacter='rania',surpriseHistoryWriteTimer=0,pendingAutoSourceAlbum=null;
const DB='OsRaDB', VER=100, THUMB_VERSION=6, THUMB_MAX_BYTES=160*1024;
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
lastPhotoDayRendered=today();
const DEFAULT={settings:{startDate:'',engagementDate:'',birthdayRania:'1996-10-07',osamaPhone:'',raniaPhone:'',whatsappUrl:'',libraryName:'',soundEnabled:false,surprisesEnabled:true,coupleEnabled:true,mascotParadeEnabled:true,showBootRibbon:true,messageMascotsEnabled:true,messageMascotChoice:'random',occasionMascotChoice:'white-dog',messageMascotPlacement:'below',messageMascotMotion:'run',builtinSurpriseMessageOptions:{},nightMessageEnabled:true,nightMessageText:'هات بوسه 🙈🙊',nightMessageStart:'23:00',nightMessageEnd:'01:00',danceModelMode:'small',danceModelSelection:['small'],surpriseMessageHistory:[],dailyAlbumIds:null,albumOrderMode:'manual',albumMiniView:false,messagesOrder:'desc',hideScanProgressCard:false,highResBrandEnabled:false,hqQuality:'original',countdowns:[],surpriseTiming:'10',surpriseSpeed:'normal',customSurpriseMessages:[],customSurpriseMessageOptions:{}},memories:[],events:[],dreams:[],verses:[],prayers:[],messages:[],excludedPhotos:[]};
const thumbCache=new Map(),thumbFallbackPromises=new Map();const THUMB_CACHE_MAX=96;let thumbHydrateQueue=new Set(),thumbHydrateTimer=0;
let excludedCacheSource=null,excludedCacheSet=new Set();
let db,state=structuredClone(DEFAULT),libraryHandle=null,backupFileHandle=null,backupMeta={lastSavedAt:0,lastAutoFileAt:0},hqSourceHandle=null,hqSourceMeta={name:'',manifestVersion:1},hqIndex=new Map(),hqBuildCheckpoint=null,hqBuildSelection=null,hqBuildStopRequested=false,photos=new Map(),sources=[],activeSourceId=null,scanProgresses={},permissionCache=new Set(),permissionDeniedCache=new Set(),searchState={query:'',messageId:'',fromSection:'home'},section='home',busy=false,scanLock=false,scanStopRequested=false,scanCancelRequested=false,scanInterruptWaiters=new Set(),scanCheckpoint=null,scanProgressWrite=Promise.resolve(),dragSelectMode=false,dragSelecting=false,dragSelectValue=true,dragVisited=new Set(),dragPointerId=null,dragScrollTimer=null,dragLastX=0,dragLastY=0,dragLongPressTimer=null,dragPending=false,dragPendingPhoto='',dragPendingItem=null,dragPendingX=0,dragPendingY=0,quickTapHandledUntil=0,reindexRestorePool=[],duplicateModalGroups=[],installEvent=null,soundOn=false,audioCtx=null,lb={ids:[],i:0,url:null,thumbUrl:null,loadToken:0,timer:null,touchX:null,touchY:null,zoom:1,panX:0,panY:0,dragX:null,dragY:null,dragPanX:0,dragPanY:0,pinchStart:0,pinchBase:1,lastTap:0,lastTapX:0,lastTapY:0,flipBusy:false,flipTimer:null,flipUrls:[]},currentMemoryId=null,selectedPhotos=new Set(),selectedMemories=new Set(),calendarDate=today(),calendarCursor=null,safetyTimer=null,recoveryCandidate=null,recoveryNoticeHidden=false,pendingFolderRoot=null,pendingFolderName='',albumBookIndex=0,albumBookBusy=false,albumBookTimer=null,albumBookToken=0;
let lastLinkReport=null,linkProgresses={},linkProgressTimer=null,linkRunStartedAt=0,albumReviewState=null,manualLinkSession=null,visualLinkSession=null,visualLinkStopRequested=false,visualPreviewObserver=null,visualPreviewUrls=new Set(),romanticTickerTimer=null,romanticTickerCloseTimer=null,romanticDelightTimer=null,romanticKissTimer=null,romanticKissShownKey='',romanticLongBusy=false,romanticMessageCycle=0,romanticLongNextAt=4+Math.floor(Math.random()*3),occasionCelebrationBusy=false;
let pendingSourceBatch=null,sourceBatchReview=null,sourceBatchSelectedExtraIds=new Set(),sourceBatchExtraPage=0,sourceBatchObjectUrls=[],sourceBatchPreviewToken=0,sourceBatchCancelRequested=false,duplicateReviewInfo=null,duplicateReviewDraft=null,duplicateDraftRestoring=false;
let lastRomanticSceneStyle='',lastRomanticMotion='',lastRomanticSceneMessage='';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const id=p=>p+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
function isImage(n){return /\.(jpe?g|png|webp|gif|avif|heic|heif|tif?f|bmp)$/i.test(String(n||''))}
function isImageFile(file){return !!file&&(isImage(file.name)||/^image\//i.test(file.type||''))}
function isPhotoRecord(p){return !!p&&!p.excluded&&(isImage(p.name)||/^image\//i.test(p.mimeType||''))}
const allPhotos=()=>[...photos.values()].filter(isPhotoRecord);
function toast(m){const t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2800)}
function reportRecoverableOsraError(where,detail){console.error('[OsRa non-blocking operation error]',where,detail)}
// Unexpected side-operation failures are logged for diagnosis, not shown as a blocking error screen.
window.addEventListener('error',event=>{reportRecoverableOsraError(event?.message||'runtime error',event?.error||event)});
window.addEventListener('unhandledrejection',event=>{reportRecoverableOsraError('unhandled promise rejection',event?.reason)});
function activeSource(){return sources.find(s=>s.id===activeSourceId)||sources[0]||null}
function sourceForPhoto(p){if(!p)return activeSource();return sources.find(s=>s.id===p.sourceId&&s.handle)||photoLocations(p).map(l=>sources.find(s=>s.id===l.sourceId&&s.handle)).find(Boolean)||sources[0]||null}
function photoPathKey(sourceId,rel){return `${sourceId||'legacy-main'}::${String(rel||'')}`}
function scanAlbumName(source,rel){const parts=String(rel||'').split('/').filter(Boolean);if(source?.mergeIntoMemoryId){const m=state.memories.find(x=>x.id===source.mergeIntoMemoryId);if(m)return m.album||m.title||source.name||'ألبوم مدموج'}return source?.asAlbum?(source.name||'ألبوم جديد'):(parts[0]||'صور')}
function sourceMergeLabel(s){if(!s?.mergeIntoMemoryId)return'';const m=state.memories.find(x=>x.id===s.mergeIntoMemoryId);return m?` • مدمج مع «${m.title||m.album||'ألبوم'}»`:''}
function sourceLabel(s){return s?.name||'مجلد الصور'}
function normalizePhotoLinks(p){
 const out=[],seen=new Set();
 const add=(x)=>{if(!x?.sourceId||!x?.relPath)return;const k=`${x.sourceId}::${x.relPath}`;if(seen.has(k))return;seen.add(k);out.push({sourceId:x.sourceId,relPath:String(x.relPath),name:x.name||p.name||'',size:Number(x.size??p.size??0),lastModified:Number(x.lastModified??p.lastModified??0),contentKey:x.contentKey||p.contentKey||'',fingerprint:x.fingerprint||p.fingerprint||'',mimeType:x.mimeType||p.mimeType||'',...(x.verified===true?{verified:true,verifiedAt:Number(x.verifiedAt)||0}:x.verified===false?{verified:false,verifiedAt:Number(x.verifiedAt)||0}:{})})};
 if(Array.isArray(p?.sourceLinks)){for(const x of p.sourceLinks)add(x);if(!p.sourceLinks.length)add({sourceId:p?.sourceId,relPath:p?.relPath,name:p?.name,size:p?.size,lastModified:p?.lastModified,contentKey:p?.contentKey,fingerprint:p?.fingerprint,mimeType:p?.mimeType})}
 else add({sourceId:p?.sourceId,relPath:p?.relPath,name:p?.name,size:p?.size,lastModified:p?.lastModified,contentKey:p?.contentKey,fingerprint:p?.fingerprint,mimeType:p?.mimeType});
 return out;
}
function normalizeAlbumLinkFolders(m){
 const out=[],seen=new Set();
 const add=(x)=>{if(!x?.sourceId)return;const folder=normalizeFolderRelPath(x.folderPath||'');const k=`${x.sourceId}::${folder}`;if(seen.has(k))return;seen.add(k);out.push({sourceId:String(x.sourceId),folderPath:folder,addedAt:Number(x.addedAt)||0,verified:x.verified!==false})};
 if(Array.isArray(m?.linkFolders))for(const x of m.linkFolders)add(x);
 if(m?.linkSourceId)add({sourceId:m.linkSourceId,folderPath:m.linkFolderPath||''});
 return out;
}
function albumHasLinkFolder(m,sourceId,folderPath){const key=`${sourceId}::${normalizeFolderRelPath(folderPath||'')}`;return normalizeAlbumLinkFolders(m).some(x=>`${x.sourceId}::${x.folderPath}`===key)}
function addAlbumLinkFolder(m,sourceId,folderPath,makePrimary=false){if(!m||!sourceId)return false;const folder=normalizeFolderRelPath(folderPath||'');const links=normalizeAlbumLinkFolders(m);const k=`${sourceId}::${folder}`;if(links.some(x=>`${x.sourceId}::${x.folderPath}`===k)){if(makePrimary||!m.linkSourceId){m.linkSourceId=String(sourceId);m.linkFolderPath=folder}m.linkFolders=links;return false}links.push({sourceId:String(sourceId),folderPath:folder,addedAt:Date.now(),verified:true});m.linkFolders=links;if(makePrimary||!m.linkSourceId){m.linkSourceId=String(sourceId);m.linkFolderPath=folder}return true}
function removeAlbumLinkFolder(m,sourceId,folderPath){if(!m)return false;const key=`${sourceId}::${normalizeFolderRelPath(folderPath||'')}`;const kept=normalizeAlbumLinkFolders(m).filter(x=>`${x.sourceId}::${x.folderPath}`!==key);m.linkFolders=kept;const first=kept[0];if(first){m.linkSourceId=first.sourceId;m.linkFolderPath=first.folderPath}else{m.linkSourceId='';m.linkFolderPath=''}return true}
function photoLocations(p){return normalizePhotoLinks(p)}
function syncPhotoPrimary(p,sourceId,relPath){const links=photoLocations(p);const first=links.find(x=>x.sourceId===sourceId&&x.relPath===relPath)||links.find(x=>sources.some(s=>s.id===x.sourceId))||links[0];if(first){p.sourceId=first.sourceId;p.relPath=first.relPath}p.sourceLinks=links;return p}
function addPhotoLink(p,source,f,relPath,fp='',ck=''){if(!p||!source||!relPath)return false;const links=photoLocations(p);const k=`${source.id}::${relPath}`;if(links.some(x=>`${x.sourceId}::${x.relPath}`===k)){syncPhotoPrimary(p,source.id,relPath);return false}links.push({sourceId:source.id,relPath:String(relPath),name:f?.name||p.name||'',size:Number(f?.size??p.size??0),lastModified:Number(f?.lastModified??p.lastModified??0),contentKey:ck||p.contentKey||'',fingerprint:fp||p.fingerprint||'',mimeType:f?.type||p.mimeType||''});p.sourceLinks=links;syncPhotoPrimary(p,source.id,relPath);return true}
function removePhotoLocation(p,sourceId,relPath){if(!p)return false;const kept=photoLocations(p).filter(l=>!(l.sourceId===sourceId&&l.relPath===relPath));p.sourceLinks=kept;if(kept.length)syncPhotoPrimary(p,kept[0].sourceId,kept[0].relPath);else{p.sourceId='';p.relPath=''}return true}
function hasOriginalLink(p){return photoLocations(p).some(l=>sources.some(s=>String(s.id)===String(l.sourceId)&&s.handle)&&l.verified===true)}
function originalLinkCount(p){return photoLocations(p).filter(l=>sources.some(s=>String(s.id)===String(l.sourceId)&&s.handle)&&l.verified===true).length}
function originalCoverage(m){const ps=photoFor(m);if(!ps.length)return 0;return Math.round(ps.filter(hasOriginalLink).length*100/ps.length)}
function originalBadge(p){return hasOriginalLink(p)?'<span class="original-linked" title="الأصل الأصلي مرتبط">✓</span>':''}
function albumOriginalBadge(m){const n=photoFor(m).length,c=originalCoverage(m);if(!n)return'';return `<span class="album-original-badge" style="--fill:${c}%" title="تم العثور على أصل ${c}% من صور هذا الألبوم وربطها" aria-label="الأصول المرتبطة ${c}%">♥</span>`}
async function findOriginalFile(p,ask=true){
 for(const link of photoLocations(p)){
  const source=sources.find(x=>x.id===link.sourceId);if(!source?.handle)continue;
  try{if(!(await ensureSourcePermission(source,ask)))continue;const fh=await resolve(source.handle,link.relPath),f=await fh.getFile(),identity=await verifyExactPhotoCandidate(p,f);if(!identity.matched)throw new Error('source file identity mismatch');link.verified=true;link.verifiedAt=Date.now();link.size=Number(f.size)||link.size;link.lastModified=Number(f.lastModified)||link.lastModified;link.contentKey=identity.key||link.contentKey||p.contentKey||'';link.fingerprint=identity.fingerprint||link.fingerprint||p.fingerprint||'';return {file:f,source,link}}
  catch(e){try{link.verified=false;link.verifiedAt=0;const meta={...p,sourceLinks:photoLocations(p)};delete meta.thumbBlob;put('photos',meta).catch(()=>{})}catch{}console.warn('original link unavailable or identity mismatch',p?.id,link,e)}
 }
 // Fallback uses the same album-source target saved for the photo. It does not read image pixels.
 const seen=new Set();
 for(const m of visibleMemories()){
  if(!m.photoIds?.includes(p.id))continue;
  const links=normalizeAlbumLinkFolders(m);
  const targets=links.length?links.map(x=>({sourceId:x.sourceId,folderPath:x.folderPath})):m.linkSourceId?[{sourceId:m.linkSourceId,folderPath:m.linkFolderPath||''}]:[];
  for(const t of targets){
   const source=sources.find(x=>String(x.id)===String(t.sourceId));if(!source?.handle||seen.has(source.id+'::'+normalizeFolderRelPath(t.folderPath||'')))continue;
   seen.add(source.id+'::'+normalizeFolderRelPath(t.folderPath||''));
   try{
    if(!(await ensureSourcePermission(source,ask)))continue;const dir=await resolveDirectory(source.handle,t.folderPath||'');
    try{const fh=await dir.getFileHandle(p.name,{create:false}),f=await fh.getFile(),identity=await verifyExactPhotoCandidate(p,f);if(identity.matched){const rel=joinFolderRelPath(t.folderPath||'',p.name),link={sourceId:source.id,relPath:rel,name:f.name,size:f.size,lastModified:f.lastModified,mimeType:f.type||p.mimeType||'',contentKey:identity.key||p.contentKey||'',fingerprint:identity.fingerprint||p.fingerprint||'',verified:true,verifiedAt:Date.now()};return {file:f,source,link}}}catch{}
    const stem=normalizeFileStem(p.name);if(!stem)continue;for await(const [name,entry] of dir.entries()){if(entry.kind!=='file'||!isImage(name)||normalizeFileStem(name)!==stem)continue;try{const f=await entry.getFile(),identity=await verifyExactPhotoCandidate(p,f);if(!identity.matched)continue;const rel=joinFolderRelPath(t.folderPath||'',name),link={sourceId:source.id,relPath:rel,name:f.name,size:f.size,lastModified:f.lastModified,mimeType:f.type||p.mimeType||'',contentKey:identity.key||p.contentKey||'',fingerprint:identity.fingerprint||p.fingerprint||'',verified:true,verifiedAt:Date.now()};return {file:f,source,link}}catch{}}
   }catch(e){console.warn('album target original lookup unavailable',p?.id,m?.title,e)}
  }
 }
 // R68: full-resolution images explicitly selected for offline use are served from Cache Storage.
 try{const cached=await osraDriveGetCachedOriginal(p.id,p.name,p.mimeType);if(cached)return {file:cached,source:null,link:null,cloud:true}}catch(e){console.warn('offline cloud photo lookup failed',p?.id,e)}
 return null;
}

function pickCanonicalPhoto(list){return [...list].sort((a,b)=>{
  const av=hasOriginalLink(a)?1:0,bv=hasOriginalLink(b)?1:0;if(av!==bv)return bv-av;
  const am=a.manualAlbum||a.layoutLocked?1:0,bm=b.manualAlbum||b.layoutLocked?1:0;if(am!==bm)return bm-am;
  return (a.addedAt||0)-(b.addedAt||0);
 })[0]||null}
// ==================== Isolated duplicate review engine ====================
// لا يعمل هذا المحرك عند الإقلاع أو أثناء الفحص أو الربط أو HQ؛ يبدأ فقط بعد ضغط زر المراجعة.
let duplicateScanBusy=false,duplicateScanRun=0,duplicateStopRequested=false,duplicateSignatureCache=new Map(),duplicatePendingChoice=null;
const DUP_PHASH_MAX=8,DUP_DHASH_MAX=12,DUP_AHASH_MAX=12,DUP_ASPECT_MAX=.06,DUP_BRIGHT_MAX=.16;
const DUP_DCT_COS=(()=>{const a=Array.from({length:32},()=>new Float64Array(8));for(let x=0;x<32;x++)for(let u=0;u<8;u++)a[x][u]=Math.cos((2*x+1)*u*Math.PI/64);return a})();
function duplicateVisiblePhotoIds(){return [...visiblePhotoIds()].filter(pid=>{const p=photos.get(pid);return isPhotoRecord(p)&&!excludedIdSet().has(pid)})}
function duplicateHamming(a,b){if(typeof a!=='bigint'||typeof b!=='bigint')return 99;let x=a^b,n=0;while(x){x&=x-1n;n++}return n}
function duplicateBitsFromValues(values,mode='median'){const arr=values.filter(Number.isFinite);if(!arr.length)return 0n;const sorted=[...arr].sort((a,b)=>a-b),thr=mode==='mean'?arr.reduce((a,b)=>a+b,0)/arr.length:sorted[Math.floor(sorted.length/2)];let out=0n;for(let i=0;i<Math.min(64,arr.length);i++)if(arr[i]>=thr)out|=1n<<BigInt(i);return out}
async function imageSignatureFromThumb(blob){if(!blob)return null;let bitmap=null,url='';try{if(typeof createImageBitmap==='function')bitmap=await createImageBitmap(blob,{imageOrientation:'from-image'});else{url=URL.createObjectURL(blob);bitmap=await new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=url})}const c=document.createElement('canvas');c.width=32;c.height=32;const ctx=c.getContext('2d',{willReadFrequently:true,alpha:false});if(!ctx)return null;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(bitmap,0,0,32,32);const d=ctx.getImageData(0,0,32,32).data,gray=new Float64Array(1024);let sum=0,sum2=0;for(let i=0,p=0;i<1024;i++,p+=4){const g=.299*d[p]+.587*d[p+1]+.114*d[p+2];gray[i]=g;sum+=g;sum2+=g*g}const mean=sum/1024,std=Math.sqrt(Math.max(0,sum2/1024-mean*mean))||1;const aVals=[];for(let by=0;by<8;by++)for(let bx=0;bx<8;bx++){let q=0;for(let y=0;y<4;y++)for(let x=0;x<4;x++)q+=(gray[(by*4+y)*32+(bx*4+x)]-mean)/std;aVals.push(q/16)}const aHash=duplicateBitsFromValues(aVals,'mean');const dVals=[];for(let y=0;y<8;y++){const yy=Math.round(y*31/7);for(let x=0;x<8;x++){const xa=Math.round(x*31/8),xb=Math.round((x+1)*31/8);dVals.push(gray[yy*32+xb]-gray[yy*32+xa])}}const dHash=duplicateBitsFromValues(dVals,'mean');const coeff=[];for(let v=0;v<8;v++)for(let u=0;u<8;u++){let acc=0;for(let y=0;y<32;y++){const cy=DUP_DCT_COS[y][v];for(let x=0;x<32;x++)acc+=((gray[y*32+x]-mean)/std)*DUP_DCT_COS[x][u]*cy}coeff.push(acc)}const pHash=duplicateBitsFromValues(coeff.slice(1),'median'),w=bitmap.width||32,h=bitmap.height||32;return {pHash,dHash,aHash,aspect:h?Number(w/h):1,brightness:mean/255}}catch{return null}finally{try{bitmap?.close?.()}catch{}if(url)try{URL.revokeObjectURL(url)}catch{}}}
async function getThumbBlobsBatch(ids){const out=new Map(),uncached=[];for(const pid of ids){if(thumbCache.has(pid))out.set(pid,thumbCache.get(pid));else uncached.push(pid)}if(!uncached.length)return out;await new Promise((resolve,reject)=>{let tx;try{tx=db.transaction('thumbs','readonly')}catch(e){reject(e);return}const os=tx.objectStore('thumbs');for(const pid of uncached){const r=os.get(pid);r.onsuccess=()=>{const b=r.result?.blob;if(b){out.set(pid,b);thumbCache.set(pid,b);while(thumbCache.size>THUMB_CACHE_MAX){const first=thumbCache.keys().next().value;thumbCache.delete(first)}}};r.onerror=()=>{}}tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error('thumbnail batch read failed'));tx.onabort=()=>reject(tx.error||new Error('thumbnail batch read aborted'))});return out}
function duplicateExactGroups(ids){const groups=new Map();for(const pid of ids){const p=photos.get(pid);if(!p)continue;const key=p.contentKey?`ck:${p.contentKey}`:(p.sourceId&&p.relPath?`path:${p.sourceId}::${normalizeFolderRelPath(p.relPath)}`:'');if(!key)continue;const a=groups.get(key)||[];a.push(p);groups.set(key,a)}return [...groups.values()].filter(g=>g.length>1).sort((a,b)=>b.length-a.length).map(items=>({type:'exact',confidence:100,evidence:'تطابق محتوى/مسار قوي',items}))}
async function duplicateVisualGroups(signatures,excludedIds,statusEl){const usable=signatures.filter(x=>!excludedIds.has(x.id)),n=usable.length,parent=new Int32Array(n),rank=new Uint8Array(n);for(let i=0;i<n;i++)parent[i]=i;const buckets=new Map();for(let i=0;i<n;i++){const h=usable[i].pHash;for(let shift=0;shift<64;shift+=4){const key=`${shift}:${Number((h>>BigInt(shift))&15n)}`;const a=buckets.get(key)||[];a.push(i);buckets.set(key,a)}}const find=x=>{let r=x;while(parent[r]!==r)r=parent[r];while(parent[x]!==x){const q=parent[x];parent[x]=r;x=q}return r};const unite=(a,b)=>{a=find(a);b=find(b);if(a===b)return;if(rank[a]<rank[b])[a,b]=[b,a];parent[b]=a;if(rank[a]===rank[b])rank[a]++};let compared=0,matched=0;for(let i=0;i<n;i++){if(duplicateStopRequested)throw Object.assign(new Error('duplicate-scan-cancelled'),{name:'DuplicateScanCancelled'});const cand=new Set(),h=usable[i].pHash;for(let shift=0;shift<64;shift+=4)for(const j of buckets.get(`${shift}:${Number((h>>BigInt(shift))&15n)}`)||[])if(j>i)cand.add(j);for(const j of cand){const a=usable[i],b=usable[j];if(Math.abs(a.aspect-b.aspect)>DUP_ASPECT_MAX||Math.abs(a.brightness-b.brightness)>DUP_BRIGHT_MAX)continue;compared++;const pd=duplicateHamming(a.pHash,b.pHash),dd=duplicateHamming(a.dHash,b.dHash),ad=duplicateHamming(a.aHash,b.aHash);if(pd<=DUP_PHASH_MAX&&dd<=DUP_DHASH_MAX&&ad<=DUP_AHASH_MAX){unite(i,j);matched++}}if(statusEl&&i%24===0){statusEl.textContent=`مقارنة التشابه البصري ${i+1} / ${n}`;await new Promise(r=>setTimeout(r,0))}}const grouped=new Map();for(let i=0;i<n;i++){const r=find(i),a=grouped.get(r)||[];a.push(usable[i]);grouped.set(r,a)}return {groups:[...grouped.values()].filter(g=>g.length>1).map(items=>({type:'visual',confidence:95,evidence:'تطابق بصري قوي (pHash + dHash + aHash)',items})),compared,matched}}
async function buildDuplicateSignatures(ids,statusEl){const sigs=[],missing=[],BATCH=48,started=Date.now();for(let at=0;at<ids.length;at+=BATCH){if(duplicateStopRequested)throw Object.assign(new Error('duplicate-scan-cancelled'),{name:'DuplicateScanCancelled'});const chunk=ids.slice(at,Math.min(at+BATCH,ids.length)),blobs=await getThumbBlobsBatch(chunk);for(const pid of chunk){if(duplicateStopRequested)throw Object.assign(new Error('duplicate-scan-cancelled'),{name:'DuplicateScanCancelled'});const cached=duplicateSignatureCache.get(pid);if(cached){sigs.push({id:pid,...cached});continue}const sig=await imageSignatureFromThumb(blobs.get(pid));if(sig){duplicateSignatureCache.set(pid,sig);sigs.push({id:pid,...sig})}else missing.push(pid)}if(statusEl)statusEl.textContent=`تحليل المعاينات ${Math.min(at+BATCH,ids.length)} / ${ids.length} — ${Math.round((Date.now()-started)/1000)}ث`;await new Promise(r=>setTimeout(r,0))}return {sigs,missing}}
async function duplicateStartScan(){if(duplicateScanBusy){toast('مراجعة التكرارات جارية بالفعل.');return}if(scanLock||busy){toast('لا تبدأ مراجعة التكرارات أثناء عملية أخرى.');return}const ids=duplicateVisiblePhotoIds();if(ids.length<2){modal(`<h2>🔎 مراجعة التكرارات</h2><div class="empty">لا توجد صور ظاهرة كافية للمراجعة.</div><div class="actions"><button class="btn" data-action="closeModal">إغلاق</button></div>`);return}duplicateScanBusy=true;duplicateStopRequested=false;const prevBusy=busy,prevScanLock=scanLock;busy=true;scanLock=true;const run=++duplicateScanRun;modal(`<h2>🔎 مراجعة التكرارات</h2><p id="duplicateScanStatus">بدء تحليل ${ids.length} صورة…</p><p class="meta">هذه العملية معزولة ولا تعمل تلقائيًا. يمكنك إلغاؤها في أي لحظة، ولن يتم تعديل أي صورة أثناء التحليل.</p><div class="actions"><button class="btn danger" data-action="cancelDuplicateScan">إلغاء الفحص</button></div>`);const statusEl=$('#duplicateScanStatus');try{const exact=duplicateExactGroups(ids),exactIds=new Set(exact.flatMap(g=>g.items.map(p=>p.id)));if(duplicateStopRequested)throw Object.assign(new Error('duplicate-scan-cancelled'),{name:'DuplicateScanCancelled'});statusEl.textContent=`تم العثور على ${exact.length} مجموعة تطابق قوي. جارٍ الفحص البصري للباقي…`;const {sigs,missing}=await buildDuplicateSignatures(ids.filter(id=>!exactIds.has(id)),statusEl);if(run!==duplicateScanRun||duplicateStopRequested)throw Object.assign(new Error('duplicate-scan-cancelled'),{name:'DuplicateScanCancelled'});const visual=await duplicateVisualGroups(sigs,exactIds,statusEl);if(run!==duplicateScanRun||duplicateStopRequested)throw Object.assign(new Error('duplicate-scan-cancelled'),{name:'DuplicateScanCancelled'});duplicateModalGroups=[...exact,...visual.groups];duplicateResultsRender({total:ids.length,exactCount:exact.length,visualCount:visual.groups.length,missingCount:missing.length,compared:visual.compared})}catch(e){if(e?.name==='DuplicateScanCancelled'){duplicateModalGroups=[];if($('#modal')?.open)$('#modal').close();toast('تم إلغاء فحص التكرارات دون أي تعديل.')}else{console.error(e);modal(`<h2>🔎 مراجعة التكرارات</h2><div class="empty">تعذر إكمال التحليل. لم يتم تعديل أي صورة.</div><p class="meta">${esc(String(e?.message||e))}</p><div class="actions"><button class="btn" data-action="closeModal">إغلاق</button></div>`)}}finally{duplicateStopRequested=false;duplicateScanBusy=false;busy=prevBusy;scanLock=prevScanLock}}
function cancelDuplicateScan(){if(!duplicateScanBusy)return;duplicateStopRequested=true;duplicateScanRun++;duplicateSignatureCache.clear();if($('#modal')?.open)$('#modal').close()}
function duplicateManager(){duplicateStartScan()}
function normalizeAlbumKey(v){return String(v||'').trim().toLocaleLowerCase().replace(/\s+/g,' ')}
async function repairAutoDuplicateAlbums(){
 const groups=new Map();
 for(const m of state.memories){if(m.hidden||m.autoAlbum===false)continue;const key=normalizeAlbumKey(m.album||m.title);if(!key)continue;const a=groups.get(key)||[];a.push(m);groups.set(key,a)}
 let changed=false,hidden=0;
 for(const group of groups.values()){
  if(group.length<2)continue;
  group.sort((a,b)=>((a.userEdited?0:1)-(b.userEdited?0:1))||((a.order??0)-(b.order??0))||String(a.id).localeCompare(String(b.id)));
  const keep=group[0];if(!Array.isArray(keep.photoIds))keep.photoIds=[];const set=new Set(keep.photoIds);
  for(const dup of group.slice(1)){
   for(const pid of (dup.photoIds||[])){if(!set.has(pid)){keep.photoIds.push(pid);set.add(pid)}}
   dup.hidden=true;dup.duplicateOf=keep.id;hidden++;changed=true
  }
 }
 return {changed,hidden}
}
async function persistReindexPool(){await put('library',{key:'reindexRestorePool',value:structuredClone(reindexRestorePool)});}
function removeExcludedMatch(ck='',fp='',relPath='',sourceId=''){const before=state.excludedPhotos.length;state.excludedPhotos=state.excludedPhotos.filter(x=>!((ck&&x.contentKey&&x.contentKey===ck)||(fp&&x.fingerprint&&x.fingerprint===fp)||(sourceId&&x.sourceId===sourceId&&x.relPath===relPath)));return state.excludedPhotos.length!==before}
function normalizeFolderRelPath(v){return String(v||'').replace(/\\/g,'/').split('/').filter(Boolean).join('/')}
function joinFolderRelPath(a,b){const x=normalizeFolderRelPath(a),y=normalizeFolderRelPath(b);return x?(y?`${x}/${y}`:x):y}
async function persistSources(){await put('library',{key:'sources',items:sources.map(s=>({id:s.id,name:s.name,handle:s.handle,asAlbum:!!s.asAlbum,directAlbumFolder:!!s.directAlbumFolder,mergeIntoMemoryId:s.mergeIntoMemoryId||'',createdAt:s.createdAt||Date.now()}))});if(sources[0])await put('library',{key:'main',handle:sources[0].handle,name:sources[0].name||''})}
async function setActiveSource(source,save=true){if(!source)return false;activeSourceId=source.id;libraryHandle=source.handle;state.settings.libraryName=sources[0]?.name||source.name||'';scanCheckpoint=scanProgresses[source.id]||null;if(save)await put('library',{key:'activeSource',sourceId:source.id});return true}
async function getSourceByHandle(handle){if(!handle)return null;for(const source of sources){try{if(await source.handle.isSameEntry(handle))return source}catch{}}return null}
async function findContainingSource(handle){if(!handle)return null;for(const source of sources){if(!source?.handle)continue;try{if(await source.handle.isSameEntry(handle))return {source,relPath:''};if(typeof source.handle.resolve==='function'){const rel=await source.handle.resolve(handle);if(Array.isArray(rel))return {source,relPath:rel.join('/')};}}catch{}}return null}
async function ensureSourcePermission(source,ask=true){if(!source?.handle)return false;if(permissionCache.has(source.id))return true;try{const q=await source.handle.queryPermission({mode:'read'});if(q==='granted'){permissionDeniedCache.delete(source.id);permissionCache.add(source.id);return true}if(!ask||permissionDeniedCache.has(source.id))return false;const r=await source.handle.requestPermission({mode:'read'});if(r==='granted'){permissionDeniedCache.delete(source.id);permissionCache.add(source.id);return true}permissionDeniedCache.add(source.id)}catch{}return false}
async function permission(){return ensureSourcePermission(activeSource(),true)}
function dbOpen(){return new Promise((ok,no)=>{
 const r=indexedDB.open(DB,VER);
 r.onupgradeneeded=e=>{
  const d=r.result,tx=r.transaction,oldVersion=e.oldVersion;
  if(!d.objectStoreNames.contains('state'))d.createObjectStore('state',{keyPath:'key'});
  if(!d.objectStoreNames.contains('photos'))d.createObjectStore('photos',{keyPath:'id'});
  if(!d.objectStoreNames.contains('library'))d.createObjectStore('library',{keyPath:'key'});
  if(!d.objectStoreNames.contains('thumbs')) d.createObjectStore('thumbs',{keyPath:'id'});
  // Preserve any legacy thumbnails stored inside photos while upgrading an existing database.
  // Never clear or delete an object store; this runs only during IndexedDB schema upgrades.
  {
   const ts=tx.objectStore('thumbs');
   const ps=tx.objectStore('photos');
   ps.openCursor().onsuccess=ev=>{
    const c=ev.target.result;if(!c)return;
    const v=c.value;
    if(v?.thumbBlob){
      ts.put({id:v.id,blob:v.thumbBlob,version:v.thumbVersion||THUMB_VERSION});
      delete v.thumbBlob;c.update(v);
    }
    c.continue();
   };
  }
 };
 r.onsuccess=()=>{db=r.result;ok()};r.onerror=()=>no(r.error);
})}
const get=(s,k)=>new Promise((ok,no)=>{const r=db.transaction(s).objectStore(s).get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const put=(s,v)=>new Promise((ok,no)=>{const r=db.transaction(s,'readwrite').objectStore(s).put(v);r.onsuccess=()=>ok();r.onerror=()=>no(r.error)});
const putMany=(s,values)=>new Promise((ok,no)=>{const tx=db.transaction(s,'readwrite'),os=tx.objectStore(s);try{for(const v of values)os.put(v)}catch(e){no(e);return}tx.oncomplete=()=>ok();tx.onerror=()=>no(tx.error||new Error('IndexedDB bulk write failed'));tx.onabort=()=>no(tx.error||new Error('IndexedDB bulk write aborted'))});
const del=(s,k)=>new Promise((ok,no)=>{const r=db.transaction(s,'readwrite').objectStore(s).delete(k);r.onsuccess=()=>ok();r.onerror=()=>no(r.error)});
const getAll=s=>new Promise((ok,no)=>{const r=db.transaction(s).objectStore(s).getAll();r.onsuccess=()=>ok(r.result||[]);r.onerror=()=>no(r.error)});
async function savePhoto(p){if(!p?.id)return;const meta={...p};const blob=meta.thumbBlob;delete meta.thumbBlob;await put('photos',meta);if(blob && typeof blob.arrayBuffer==='function'){duplicateSignatureCache?.delete?.(p.id);await put('thumbs',{id:p.id,blob,version:p.thumbVersion||THUMB_VERSION});thumbCache.set(p.id,blob);while(thumbCache.size>THUMB_CACHE_MAX){const first=thumbCache.keys().next().value;thumbCache.delete(first)}}}
async function deletePhotoRecord(id){await del('photos',id);try{await del('thumbs',id)}catch{}}

function normalizeState(){
 const persistedDanceMode=String(state?.settings?.danceModelMode||'small');
 const hadPersistedDanceSelection=Array.isArray(state?.settings?.danceModelSelection);
 const persistedDanceSelection=hadPersistedDanceSelection?[...state.settings.danceModelSelection]:null;
 state={...structuredClone(DEFAULT),...state,settings:{...DEFAULT.settings,...(state.settings||{})},excludedPhotos:Array.isArray(state.excludedPhotos)?state.excludedPhotos:[]};
 if(!state.settings.birthdayRania)state.settings.birthdayRania='1996-10-07';
 if(!(state.settings.dailyAlbumIds===null||Array.isArray(state.settings.dailyAlbumIds)))state.settings.dailyAlbumIds=null;
 if(!['manual','details','linked'].includes(state.settings.albumOrderMode))state.settings.albumOrderMode='manual';
 if(!['asc','desc'].includes(state.settings.messagesOrder))state.settings.messagesOrder='desc';
 const legacyTiming=String(state.settings.surpriseTiming||'10');
 if(['random-fast','random-slow'].includes(legacyTiming)){
  if(!state.settings.surpriseSpeed||state.settings.surpriseSpeed==='normal')state.settings.surpriseSpeed=legacyTiming==='random-fast'?'fast':'slow';
  state.settings.surpriseTiming=legacyTiming==='random-fast'?'5':'20';
 }
 if(!['3','5','10','20','30','60','180'].includes(String(state.settings.surpriseTiming||'')))state.settings.surpriseTiming='10';
 if(!['fast','normal','slow','random-fast','random-all'].includes(String(state.settings.surpriseSpeed||'')))state.settings.surpriseSpeed='normal';
 if(!['large','small','legacy62','legacy','alternate','sequence','custom','small-only','hidden'].includes(String(state.settings.danceModelMode||'')))state.settings.danceModelMode='small';
 const allowedDanceModels=['small','legacy62','legacy','large','garden'];
 if(!hadPersistedDanceSelection){
  state.settings.danceModelSelection=(persistedDanceMode==='sequence'||persistedDanceMode==='alternate')?[...allowedDanceModels]:[allowedDanceModels.includes(persistedDanceMode)?persistedDanceMode:'small'];
 }else{
  state.settings.danceModelSelection=persistedDanceSelection;
 }
 state.settings.danceModelSelection=[...new Set(state.settings.danceModelSelection.map(x=>String(x||'')).filter(x=>allowedDanceModels.includes(x)))];
 if(!state.settings.danceModelSelection.length)state.settings.danceModelSelection=['small'];
 if(state.settings.danceModelMode!=='hidden')state.settings.danceModelMode=state.settings.danceModelSelection.length>1?'custom':state.settings.danceModelSelection[0];
 if(typeof document!=='undefined'&&document.body)document.body.classList.toggle('dance-model-hidden',String(state.settings.danceModelMode)==='hidden');
 if(!Array.isArray(state.settings.customSurpriseMessages))state.settings.customSurpriseMessages=[];
 state.settings.customSurpriseMessages=[...new Set(state.settings.customSurpriseMessages.map(x=>String(x||'').trim()).filter(Boolean))].slice(0,100);
 if(!state.settings.customSurpriseMessageOptions||typeof state.settings.customSurpriseMessageOptions!=='object'||Array.isArray(state.settings.customSurpriseMessageOptions))state.settings.customSurpriseMessageOptions={};
 if(!state.settings.builtinSurpriseMessageOptions||typeof state.settings.builtinSurpriseMessageOptions!=='object'||Array.isArray(state.settings.builtinSurpriseMessageOptions))state.settings.builtinSurpriseMessageOptions={};
 for(const [k,v] of Object.entries(state.settings.builtinSurpriseMessageOptions)){if(!v||typeof v!=='object'||Array.isArray(v)){delete state.settings.builtinSurpriseMessageOptions[k];continue}if(typeof v.enabled!=='boolean')delete v.enabled;if(typeof v.text!=='string')delete v.text;if(!['random','ticker','balloon','classic',...ROMANTIC_SCENE_STYLES.map(x=>'scene-'+x)].includes(String(v.presentation||'random')))v.presentation='random';if(!['random',...ROMANTIC_MOTION_STYLES].includes(String(v.motion||'random')))v.motion='random';if(v.mascotChoice&&!['none','global','random',...OSRA_MASCOT_ASSETS.map(x=>x.key)].includes(String(v.mascotChoice)))v.mascotChoice='none';if(v.mascotPlacement&&!['global','below','inside','side'].includes(String(v.mascotPlacement)))v.mascotPlacement='global';if(v.mascotMotion&&!['global','run','bounce','wave','float'].includes(String(v.mascotMotion)))v.mascotMotion='global';}
 if(typeof state.settings.messageMascotsEnabled!=='boolean')state.settings.messageMascotsEnabled=true;
 if(!['random',...OSRA_MASCOT_ASSETS.map(x=>x.key)].includes(String(state.settings.messageMascotChoice||'')))state.settings.messageMascotChoice='random';
 if(!['none','random',...OSRA_MASCOT_ASSETS.map(x=>x.key)].includes(String(state.settings.occasionMascotChoice||'')))state.settings.occasionMascotChoice='white-dog';
 if(!['below','inside','side'].includes(String(state.settings.messageMascotPlacement||'')))state.settings.messageMascotPlacement='below';
 if(!['run','bounce','wave','float'].includes(String(state.settings.messageMascotMotion||'')))state.settings.messageMascotMotion='run';
 if(typeof state.settings.nightMessageEnabled!=='boolean')state.settings.nightMessageEnabled=true;
 // One-way migration for the old saved value: correct it to October 7; no code path writes the old date.
 if(state.settings.birthdayRania==='1996-10-15')state.settings.birthdayRania='1996-10-07';
 if(typeof state.settings.nightMessageText!=='string'||!state.settings.nightMessageText.trim())state.settings.nightMessageText='هات بوسه 🙈🙊';
 const validClock=x=>/^([01]\d|2[0-3]):[0-5]\d$/.test(String(x||''));
 if(!validClock(state.settings.nightMessageStart))state.settings.nightMessageStart='23:00';
 if(!validClock(state.settings.nightMessageEnd))state.settings.nightMessageEnd='01:00';
 const allowedMessagePresentations=new Set(['random','ticker','balloon','classic',...ROMANTIC_SCENE_STYLES.map(x=>'scene-'+x)]);
 const allowedMessageMotions=new Set(['random',...ROMANTIC_MOTION_STYLES]);
 for(const [msg,opt] of Object.entries(state.settings.customSurpriseMessageOptions)){if(typeof opt!=='object'||!opt){delete state.settings.customSurpriseMessageOptions[msg];continue}opt.presentation=allowedMessagePresentations.has(String(opt.presentation||''))?String(opt.presentation):'random';opt.motion=allowedMessageMotions.has(String(opt.motion||''))?String(opt.motion):'random';opt.frequency=['interval','daily','weekly'].includes(String(opt.frequency||''))?String(opt.frequency):'interval';if(typeof opt.lastShownPeriod!=='string')opt.lastShownPeriod='';}
 if(typeof state.settings.albumMiniView!=='boolean')state.settings.albumMiniView=false;
 if(typeof state.settings.surprisesEnabled!=='boolean')state.settings.surprisesEnabled=true;
 if(typeof state.settings.coupleEnabled!=='boolean')state.settings.coupleEnabled=true;
 if(!Array.isArray(state.settings.surpriseMessageHistory))state.settings.surpriseMessageHistory=[];
 state.settings.surpriseMessageHistory=state.settings.surpriseMessageHistory.filter(x=>x&&typeof x==='object'&&String(x.text||'').trim()).slice(0,100);
 if(typeof state.settings.hideScanProgressCard!=='boolean')state.settings.hideScanProgressCard=false;
 if(!Array.isArray(state.settings.countdowns))state.settings.countdowns=[];
 state.settings.countdowns=state.settings.countdowns.map(x=>({...x,id:x.id||id('cnt'),title:String(x.title||'موعد مهم'),date:String(x.date||''),emoji:String(x.emoji||'⏳'),showHome:x.showHome!==false,annual:!!x.annual})).filter(x=>x.date&&/^\d{4}-\d{2}-\d{2}$/.test(x.date));if(!state.settings.countdownCelebrateOffOnDate||typeof state.settings.countdownCelebrateOffOnDate!=='object')state.settings.countdownCelebrateOffOnDate={};
 state.memories=(state.memories||[]).map((m,i)=>{const date=m.date||m.startDate||'',linkFolders=normalizeAlbumLinkFolders(m);const first=linkFolders[0];return {...m,date,endDate:m.endDate||date,order:Number.isFinite(m.order)?m.order:i,photoIds:Array.isArray(m.photoIds)?[...new Set(m.photoIds)]:[],linkSourceId:m.linkSourceId||first?.sourceId||'',linkFolderPath:normalizeFolderRelPath(m.linkFolderPath||first?.folderPath||''),linkFolders}});
 state.events=(state.events||[]).map(e=>({...e,date:e.date||''}));
 state.excludedPhotos=(state.excludedPhotos||[]).map(x=>({...x,fingerprint:x.fingerprint||'',contentKey:x.contentKey||'',sourceLinks:Array.isArray(x.sourceLinks)?x.sourceLinks:[],memoryRefs:Array.isArray(x.memoryRefs)?x.memoryRefs:[]}));
 // لا ندمج سجلات الاستبعاد المختلفة اعتمادًا على contentKey وحده؛ فقد تكون
 // الصورة نفسها مرتبطة بأكثر من ألبوم/مصدر، ويجب ألا تضيع مواضعها عند إعادة الفهرسة.
 const em=new Map();for(const x of state.excludedPhotos){const k=x.id||`${x.sourceId||''}|${x.relPath||''}|${x.size||0}|${x.lastModified||0}`;if(!em.has(k))em.set(k,x);else{const y=em.get(k);y.sourceLinks=[...(y.sourceLinks||[]),...(x.sourceLinks||[])].filter((l,i,a)=>a.findIndex(z=>z.sourceId===l.sourceId&&z.relPath===l.relPath)===i);y.memoryRefs=[...(y.memoryRefs||[]),...(x.memoryRefs||[])].filter((r,i,a)=>a.findIndex(z=>z.memoryId===r.memoryId&&z.index===r.index)===i);em.set(k,y)}}state.excludedPhotos=[...em.values()];invalidateExcludedCache();
}

function recoveryScore(x){if(!x||(x.app&&x.app!=='OsRa'))return 0;let n=0;for(const k of ['memories','events','dreams','verses','prayers','messages'])n+=Array.isArray(x[k])?x[k].length:0;n+=Array.isArray(x.photoManifest)?Math.min(100,x.photoManifest.length):0;const st=x.settings||{};for(const k of ['startDate','engagementDate','birthdayRania','osamaPhone','raniaPhone','whatsappUrl'])if(st[k])n++;n+=Array.isArray(st.countdowns)?Math.min(20,st.countdowns.length*2):0;return n}
function recoveryLabel(x){const d=x?.exportedAt?new Date(x.exportedAt):null;return d&&!isNaN(d)?d.toLocaleString('ar-EG'):'وقت غير معروف'}
function updateSoundButton(){const b=$('#soundBtn');if(!b)return;b.textContent=soundOn?'🔊':'🔇';b.classList.toggle('sound-on',soundOn);b.title=soundOn?'إيقاف صوت قلب الورق':'تفعيل صوت قلب الورق'}
function surprisesAreEnabled(){return state.settings.surprisesEnabled!==false}
function coupleCharactersAreEnabled(){return state.settings.coupleEnabled!==false}
function mascotParadeIsEnabled(){return state.settings.mascotParadeEnabled!==false}
function updateSurpriseButton(){
 const b=$('#surpriseBtn'),on=surprisesAreEnabled(),people=coupleCharactersAreEnabled();
 if(b){b.textContent=on?'🎉 احتفل 🥳':'🎉 احتفل nicht 😔';b.classList.toggle('surprises-on',on);b.classList.toggle('surprises-off',!on);b.setAttribute('aria-pressed',String(on));b.title=on?'إيقاف كل الرسائل العشوائية والاحتفالات':'تشغيل كل الرسائل العشوائية والاحتفالات'}
 const ribbon=$('#bootJoyRibbon'),loader=$('#bootHeartLoader'),progress=document.querySelector('#bootSplash .boot-progress'),loading=document.querySelector('#bootSplash .boot-loading'),bootCouple=$('#bootCoupleScene');
 if(ribbon)ribbon.hidden=!(on&&state.settings.showBootRibbon!==false);
 if(loader)loader.hidden=!on;
 if(progress)progress.hidden=!on;
 if(loading)loading.hidden=!on;
 if(bootCouple)bootCouple.hidden=!people;
 document.body.classList.toggle('surprises-muted',!on);
 document.body.classList.toggle('couple-muted',!people);
} 
async function toggleMascotParade(){
 state.settings.mascotParadeEnabled=!mascotParadeIsEnabled();await save();
 if(!mascotParadeIsEnabled())document.querySelectorAll('.osra-opening-pet-parade,.osra-message-mascots').forEach(el=>el.remove());
 renderNoAnim();toast(mascotParadeIsEnabled()?'تم تفعيل موكب الشخصيات.':'تم إخفاء موكب الشخصيات؛ تبقى الشخصيات العشوائية الصغيرة داخل بعض الرسائل كما هي.');
}
async function toggleBootRibbon(){
 state.settings.showBootRibbon=state.settings.showBootRibbon===false;await save();updateSurpriseButton();renderNoAnim();
 toast(state.settings.showBootRibbon?'سيظهر الشريط الأحمر عند فتح OsRa القادم.':'تم إخفاء الشريط الأحمر من شاشة البداية.');
}
async function toggleCoupleCharacters(){
 state.settings.coupleEnabled=!coupleCharactersAreEnabled();
 if(!coupleCharactersAreEnabled()){
  document.querySelectorAll('.osra-couple-stage').forEach(clearOsraDanceSequence);
  document.querySelectorAll('#bootAfterOpenCelebration .osra-couple-stage').forEach(x=>x.remove());
  const pageHost=$('#pageTurnCouple');if(pageHost)pageHost.replaceChildren();clearPageTurnCoupleTimers();
  document.querySelectorAll('[id^="romanticSceneLayer"]').forEach(layer=>layer.querySelector('.rs-sticker')?.remove());
 }
 await save();updateSurpriseButton();renderNoAnim();toast(coupleCharactersAreEnabled()?'تم تشغيل ظهور أسامة ورانيا في الحركات.':'تم إخفاء أسامة ورانيا؛ تبقى بقية الاحتفالات حسب إعدادها.');
}
function romanticMessageSchedulePeriod(frequency){
 if(frequency==='daily')return `daily:${today()}`;
 if(frequency==='weekly'){
  const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));
  return `weekly:${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 }
 return '';
}
function customRomanticMessageFrequency(message){
 const v=String(state?.settings?.customSurpriseMessageOptions?.[message]?.frequency||'interval');
 return ['interval','daily','weekly'].includes(v)?v:'interval';
}
function customRomanticMessageIsDue(message){
 const frequency=customRomanticMessageFrequency(message);if(frequency==='interval')return true;
 const option=state?.settings?.customSurpriseMessageOptions?.[message]||{};
 return String(option.lastShownPeriod||'')!==romanticMessageSchedulePeriod(frequency);
}
function recordSurpriseMessageDisplay(message,presentation='ticker',motion='special'){
 const text=String(message||'').trim();if(!text||!state?.settings)return;
 const history=Array.isArray(state.settings.surpriseMessageHistory)?state.settings.surpriseMessageHistory:[];
 history.unshift({id:id('sh'),text,at:Date.now(),presentation:String(presentation||'unknown'),motion:String(motion||'special')});
 state.settings.surpriseMessageHistory=history.slice(0,100);
 if((state.settings.customSurpriseMessages||[]).includes(text)){
  const option=state.settings.customSurpriseMessageOptions?.[text];
  const frequency=customRomanticMessageFrequency(text);
  if(option&&frequency!=='interval')option.lastShownPeriod=romanticMessageSchedulePeriod(frequency);
 }
 clearTimeout(surpriseHistoryWriteTimer);surpriseHistoryWriteTimer=setTimeout(()=>{save().catch(e=>console.warn('romantic message history save failed',e))},180);
}
async function deleteSurpriseHistoryItem(itemId){state.settings.surpriseMessageHistory=(state.settings.surpriseMessageHistory||[]).filter(x=>String(x.id)!==String(itemId));await save();renderNoAnim();toast('تم حذف السجل المحدد.');}
async function clearSurpriseHistory(){if(!confirm('حذف سجل ظهور الرسائل بالكامل؟ لن تُحذف الرسائل نفسها.'))return;state.settings.surpriseMessageHistory=[];await save();renderNoAnim();toast('تم مسح سجل ظهور الرسائل فقط.');}

function surpriseTimingProfile(){
 const m=String(state.settings.surpriseTiming||'10');
 const map={'3':3000,'5':5000,'10':10000,'20':20000,'30':30000,'60':60000,'180':180000};
 const speedKey=String(state.settings.surpriseSpeed||'normal');
 const motionMap={fast:{factor:1.52,key:'fast'},normal:{factor:1,key:'normal'},slow:{factor:.73,key:'slow'}};
 let interval=map[m]||10000;
 let randomSpeedKey=speedKey;
 let randomTimingKey=m;
 let factor=null;
 if(speedKey==='random-fast'){
  // Fast-random changes movement speed only. The chosen time interval remains exact.
  factor=1.28+Math.random()*.62;
  randomSpeedKey='random-fast';
 }else if(speedKey==='random-all'){
  const timingKeys=['3','5','10','20','30','60','180'];
  randomTimingKey=timingKeys[Math.floor(Math.random()*timingKeys.length)];
  interval=map[randomTimingKey];
  const keys=['fast','normal','slow'];
  randomSpeedKey=keys[Math.floor(Math.random()*keys.length)];
 }
 const motion=factor===null?(motionMap[randomSpeedKey]||motionMap.normal):{factor,key:'fast'};
 return {interval,speed:motion.factor,key:motion.key,timingKey:randomTimingKey,speedKey:randomSpeedKey,randomAll:speedKey==='random-all'};
}
function surpriseTimingLabel(){const m=String(state.settings.surpriseTiming||'10');return ({'3':'كل 3 ثوانٍ','5':'كل 5 ثوانٍ','10':'كل 10 ثوانٍ','20':'كل 20 ثانية','30':'كل 30 ثانية','60':'كل دقيقة','180':'كل 3 دقائق'})[m]||'كل 10 ثوانٍ'}
function surpriseSpeedLabel(){const m=String(state.settings.surpriseSpeed||'normal');return ({fast:'سريع',normal:'متوسط',slow:'بطيء','random-fast':'عشوائي سريع','random-all':'عشوائي للكل'})[m]||'متوسط'}
function bindOsra3DFallback(root=document){
 if(!root?.querySelectorAll)return;
 root.querySelectorAll('.osra-couple-person img').forEach(img=>{
  const owner=img.closest('.osra-couple-person');if(!owner||img.dataset.osraFallbackBound==='1')return;
  img.dataset.osraFallbackBound='1';
  const fallback=()=>{
   const base=img.dataset.baseSrc||'';
   if(base&&img.dataset.triedBase!=='1'&&img.getAttribute('src')!==base){img.dataset.triedBase='1';img.setAttribute('src',base);return}
   owner.classList.add('asset-missing');img.removeAttribute('src');
  };
  img.addEventListener('error',fallback);
  if(img.complete&&img.naturalWidth===0)fallback();
 });
}
function coupleFigureMarkup(which,pose='base'){
 const base=which==='osama'?OSRA_3D_ASSETS.osama:OSRA_3D_ASSETS.rania;
 const poseSrc=OSRA_POSE_ASSETS?.[pose]?.[which]||base;
 const alt=which==='osama'?'أسامة':'رانيا';
 const fallback=which==='osama'?'🤵🏻‍♂️':'👗';
 // Two preloaded buffers allow a short cross-fade between dance poses instead of a hard image swap.
 return `<div class="osra-couple-person osra-couple-${which}" data-pose-active-index="0" data-pose-src="${poseSrc}"><img class="osra-pose-layer pose-a pose-visible" src="${poseSrc}" data-base-src="${base}" alt="${alt}"><img class="osra-pose-layer pose-b" src="${poseSrc}" data-base-src="${base}" alt="" aria-hidden="true"><span class="osra-couple-fallback" aria-hidden="true">${fallback}</span></div>`;
}
function setOsraCouplePose(scene,pose='base'){
 if(!scene?.querySelectorAll)return;
 scene.querySelectorAll('.osra-couple-person').forEach(owner=>{
  const which=owner.classList.contains('osra-couple-osama')?'osama':'rania';
  const base=which==='osama'?OSRA_3D_ASSETS.osama:OSRA_3D_ASSETS.rania;
  const src=OSRA_POSE_ASSETS?.[pose]?.[which]||base;
  const layers=[...owner.querySelectorAll('img.osra-pose-layer')];
  owner.classList.remove('asset-missing');
  if(layers.length<2){const img=layers[0]||owner.querySelector('img');if(img){img.dataset.triedBase='0';img.setAttribute('src',src)}return}
  let active=Number(owner.dataset.poseActiveIndex);if(!Number.isInteger(active)||active<0||active>1)active=layers.findIndex(x=>x.classList.contains('pose-visible'));if(active<0)active=0;
  const current=layers[active],nextIndex=active===0?1:0,next=layers[nextIndex];
  if(owner.dataset.poseSrc===src&&current?.getAttribute('src')===src&&current.complete&&current.naturalWidth>0){current.classList.add('pose-visible');current.classList.remove('pose-leaving');return}
  const token=String((Number(owner.dataset.poseToken)||0)+1);owner.dataset.poseToken=token;
  next.onload=null;next.classList.remove('pose-visible','pose-leaving');next.dataset.baseSrc=base;next.dataset.triedBase='0';
  let settled=false;
  const ready=()=>{
   if(settled||owner.dataset.poseToken!==token)return;settled=true;next.onload=null;
   next.classList.add('pose-visible');next.classList.remove('pose-leaving');
   current.classList.remove('pose-visible');current.classList.add('pose-leaving');
   owner.dataset.poseActiveIndex=String(nextIndex);owner.dataset.poseSrc=src;
   setTimeout(()=>{if(owner.dataset.poseToken===token)current.classList.remove('pose-leaving')},280);
  };
  next.onload=ready;next.setAttribute('src',src);
  if(next.complete&&next.naturalWidth>0)requestAnimationFrame(ready);
 });
 bindOsra3DFallback(scene);
}
function createOsraCoupleScene(root,extra=''){
 if(!root||!coupleCharactersAreEnabled())return null;
 const scene=document.createElement('div');scene.className=`osra-couple-stage ${extra}`.trim();
 // Paired-art is reserved for the large 24-frame dance option; the small model stays independent.
 scene.innerHTML=`${coupleFigureMarkup('osama')}${coupleFigureMarkup('rania')}<span class="osra-couple-heart" aria-hidden="true">♥</span><div class="osra-couple-paired-art" aria-hidden="true"><img class="osra-pair-frame frame-a" alt="" decoding="async" draggable="false"><img class="osra-pair-frame frame-b" alt="" decoding="async" draggable="false"></div>`;
 root.appendChild(scene);bindOsra3DFallback(scene);return scene;
}
function clearOsraCouplePairedArt(couple){
 if(!couple?.querySelector)return;
 couple.classList.remove('osra-pair-art-active');
 const wrap=couple.querySelector('.osra-couple-paired-art');
 if(wrap){wrap.classList.remove('show');wrap.dataset.storyToken=String((Number(wrap.dataset.storyToken)||0)+1);wrap.dataset.activeFrameIndex='-1'}
 wrap?.querySelectorAll('img.osra-pair-frame').forEach(img=>{
  img.onload=null;img.onerror=null;img.classList.remove('is-visible','is-leaving');
 });
}
function setOsraCoupleStoryFrame(couple,key,onReady,onError){
 const wrap=couple?.querySelector('.osra-couple-paired-art'),layers=wrap?[...wrap.querySelectorAll('img.osra-pair-frame')]:[];
 if(!wrap||layers.length<2){onError?.();return false}
 const entry=OSRA_LARGE_DANCE_FRAMES.find(x=>x.key===key)||OSRA_GARDEN_PAIRED_FRAMES.find(x=>x.key===key)||OSRA_LEGACY_PAIRED_FRAMES.find(x=>x.key===key)||OSRA_R62_PAIRED_FRAMES.find(x=>x.key===key);
 if(!entry){onError?.();return false}
 const target=entry.src;
 let active=Number(wrap.dataset.activeFrameIndex);if(!Number.isInteger(active)||active<0||active>=layers.length)active=-1;
 if(active>=0&&layers[active].getAttribute('src')===target&&layers[active].complete&&layers[active].naturalWidth>0){
  couple.classList.add('osra-pair-art-active');wrap.classList.add('show');layers[active].classList.add('is-visible');requestAnimationFrame(()=>onReady?.());return true;
 }
 const nextIndex=active===0?1:0,incoming=layers[nextIndex],outgoing=active>=0?layers[active]:null;
 const token=String((Number(wrap.dataset.storyToken)||0)+1);wrap.dataset.storyToken=token;let settled=false;
 incoming.onload=null;incoming.onerror=null;incoming.classList.remove('is-visible','is-leaving');incoming.dataset.frameKey=entry.key;
 const ready=()=>{
  if(settled||wrap.dataset.storyToken!==token)return;settled=true;incoming.onload=null;incoming.onerror=null;
  couple.classList.add('osra-pair-art-active');wrap.classList.add('show');wrap.dataset.activeFrameIndex=String(nextIndex);
  // Crossfade matched full-body poses instead of removing one image and dropping the next in its place.
  requestAnimationFrame(()=>{
   if(wrap.dataset.storyToken!==token)return;
   incoming.classList.add('is-visible');
   if(outgoing){outgoing.classList.remove('is-visible');outgoing.classList.add('is-leaving');setTimeout(()=>{if(wrap.dataset.storyToken===token)outgoing.classList.remove('is-leaving')},115)}
   onReady?.();
  });
 };
 const failed=()=>{if(settled||wrap.dataset.storyToken!==token)return;settled=true;incoming.onload=null;incoming.onerror=null;if(!outgoing)clearOsraCouplePairedArt(couple);onError?.()};
 if(incoming.getAttribute('src')===target&&incoming.complete&&incoming.naturalWidth>0){requestAnimationFrame(ready);return true}
 incoming.onload=ready;incoming.onerror=failed;incoming.setAttribute('src',target);
 if(incoming.complete&&incoming.naturalWidth>0)requestAnimationFrame(ready);
 return true;
}
function startOsraPairedCoupleStory(couple,st,after,onDone,frames=OSRA_LARGE_DANCE_FRAMES){
 if(!couple?.isConnected||st.cancelled){onDone?.();return}
 let index=0;
 const step=()=>{
  if(st.cancelled||!couple?.isConnected)return;
  if(!surprisesAreEnabled()||performance.now()>=st.endAt){clearOsraCouplePairedArt(couple);onDone?.();return}
  const frame=frames[index];index=(index+1)%frames.length;
  setOsraCoupleStoryFrame(couple,frame.key,()=>after(step,frame.hold),()=>after(step,Math.min(100,frame.hold)));
 };
 const wrap=couple.querySelector('.osra-couple-paired-art');if(wrap)wrap.classList.add('show');
 step();
}
function clearPageTurnCoupleTimers(){clearTimeout(osraPageTurnCoupleTimer);clearTimeout(osraPageTurnCoupleCleanupTimer);osraPageTurnCoupleTimer=null;osraPageTurnCoupleCleanupTimer=null}
function showPageTurnCouple(dir=1){
 const host=document.getElementById('pageTurnCouple');if(!host)return;
 if(!coupleCharactersAreEnabled()){clearPageTurnCoupleTimers();host.className='osra-page-turn-couple';host.replaceChildren();return}
 clearPageTurnCoupleTimers();const token=++osraPageTurnCoupleToken;
 // Only one person is visible per page-turn direction: forward shows Osama; backward shows Rania.
 // Both use the existing authored page-push sprite, and the real album leaf performs the matching page-flip animation.
 const forward=Number(dir)>0,actor=forward?'osama':'rania';
 host.className=`osra-page-turn-couple ${forward?'forward':'backward'} actor-${actor}`;host.replaceChildren();
 host.style.setProperty('--page-push-direction',forward?'1':'-1');
 host.innerHTML=coupleFigureMarkup(actor,'pagePush');
 bindOsra3DFallback(host);
 requestAnimationFrame(()=>{if(token!==osraPageTurnCoupleToken||!host.isConnected)return;host.classList.add('show')});
 osraPageTurnCoupleTimer=setTimeout(()=>{
  if(token!==osraPageTurnCoupleToken)return;
  host.classList.remove('show');
  osraPageTurnCoupleCleanupTimer=setTimeout(()=>{
   if(token!==osraPageTurnCoupleToken)return;
   host.className='osra-page-turn-couple';host.replaceChildren();
   host.style.removeProperty('--page-push-direction');
  },160);
 },760);
}
function osraPosePairExists(pose){
 const pair=OSRA_POSE_ASSETS[pose];if(!pair?.osama||!pair?.rania)return Promise.resolve(false);
 if(!osraPosePairCache.has(pose))osraPosePairCache.set(pose,Promise.all([pair.osama,pair.rania].map(src=>new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img.naturalWidth>0);img.onerror=()=>resolve(false);img.src=src}))).then(v=>v.every(Boolean)).catch(()=>false));
 return osraPosePairCache.get(pose);
}
function clearOsraDanceSequence(couple){
 const st=couple?.__osraDanceState;if(!st)return;st.cancelled=true;for(const t of st.timers)clearTimeout(t);st.timers=[];
 couple.classList.remove('osra-lift-raise','osra-lift-spin','osra-lift-lower','osra-acro-turn','osra-dance-settle');
 for(let i=1;i<=7;i++)couple.classList.remove(`osra-dance-${i}`);clearOsraCouplePairedArt(couple);
 couple.__osraDanceState=null;if(osraDanceSequenceState===st)osraDanceSequenceState=null;
}
function recoverOsraDanceStep(couple,st,err){
 console.error('OsRa dance step skipped; continuing choreography',err);
 try{clearOsraCouplePairedArt(couple);couple.classList.remove('osra-lift-raise','osra-lift-spin','osra-lift-lower','osra-acro-turn');for(let i=1;i<=7;i++)couple.classList.remove(`osra-dance-${i}`);couple.classList.add('osra-dance-settle');setOsraCouplePose(couple,'base')}
 catch(recoverErr){console.error('OsRa dance recovery cleanup failed',recoverErr)}
 if(!st.cancelled&&couple?.isConnected&&performance.now()<st.endAt&&typeof st.recoverFn==='function')scheduleOsraDance(couple,st,st.recoverFn,360);
}
function scheduleOsraDance(couple,st,fn,delay){const timer=setTimeout(()=>{st.timers=st.timers.filter(t=>t!==timer);if(st.cancelled||!couple?.isConnected||!surprisesAreEnabled())return;try{const result=fn();if(result&&typeof result.then==='function')result.catch(err=>recoverOsraDanceStep(couple,st,err))}catch(err){recoverOsraDanceStep(couple,st,err)}},delay);st.timers.push(timer);return timer}
function setDanceMode(couple,st,mode,pose){if(st.cancelled||!couple?.isConnected)return;for(let i=1;i<=7;i++)couple.classList.remove(`osra-dance-${i}`);clearOsraCouplePairedArt(couple);couple.classList.remove('osra-lift-raise','osra-lift-spin','osra-lift-lower','osra-acro-turn');couple.classList.add(`osra-dance-${mode}`);if(pose)setOsraCouplePose(couple,pose);else setOsraCouplePose(couple,'base');couple.dataset.dance=String(mode)}
function clearOsraDanceVisuals(couple){
 if(!couple)return;
 couple.classList.remove('osra-lift-raise','osra-lift-spin','osra-lift-lower','osra-acro-turn','osra-dance-settle');
 for(let i=1;i<=7;i++)couple.classList.remove(`osra-dance-${i}`);
 clearOsraCouplePairedArt(couple);
}
function finishOsraDanceMode(couple,st){
 if(!couple||couple.__osraDanceState!==st)return;
 // A chosen sequence advances through complete selected models, without mixing their frame atlases.
 if(Array.isArray(st.sequenceModels)&&st.sequenceIndex<st.sequenceModels.length-1&&!st.cancelled&&surprisesAreEnabled()&&performance.now()<st.overallEndAt){
  for(const t of st.timers)clearTimeout(t);st.timers=[];
  clearOsraDanceVisuals(couple);setOsraCouplePose(couple,'base');
  st.sequenceIndex++;
  const nextModel=st.sequenceModels[st.sequenceIndex];
  st.endAt=Math.min(st.overallEndAt,performance.now()+st.segmentDuration);
  startOsraDanceSegment(couple,st,nextModel);
  return;
 }
 clearOsraDanceSequence(couple);
 couple.classList.remove('osra-dance-settle');couple.classList.add('osra-dance-settle');
 couple.dataset.danceModel='';setOsraCouplePose(couple,'base');
}
function startOsraSmallModelDance(couple,st,after){
 // Keep all eight original routines/cadences and append eight more using only the existing small-model sprites.
 const routines=[
  {mode:1,poses:['danceSlowA','danceSlowB'],first:1450,step:1350,last:900},
  {mode:5,poses:['danceShuffleLeft','danceShuffleRight','danceShuffleLeft'],first:620,step:620,last:570},
  {mode:7,poses:['danceSlowA','danceShuffleLeft','danceJoyUp','danceShuffleRight'],first:620,step:620,last:520},
  {mode:3,poses:['danceJoyUp','danceJoyDown'],first:720,step:700,last:0},
  {mode:5,poses:['danceShuffleRight','danceShuffleLeft','danceShuffleRight'],first:620,step:620,last:570},
  {mode:1,poses:['danceSlowB','danceSlowA'],first:1450,step:1350,last:900},
  {mode:7,poses:['danceSlowB','danceShuffleRight','danceJoyDown','danceShuffleLeft'],first:620,step:620,last:520},
  {mode:3,poses:['danceJoyDown','danceJoyUp'],first:720,step:700,last:0},
  {mode:1,poses:['danceSlowA','danceShuffleLeft','danceSlowB'],first:1180,step:880,last:640},
  {mode:7,poses:['danceJoyUp','danceShuffleLeft','danceJoyDown','danceShuffleRight'],first:760,step:720,last:560},
  {mode:5,poses:['danceShuffleLeft','danceJoyUp','danceShuffleRight','danceJoyDown'],first:700,step:680,last:560},
  {mode:3,poses:['danceSlowB','danceJoyUp','danceSlowA'],first:1050,step:760,last:600},
  {mode:7,poses:['danceShuffleRight','danceJoyDown','danceShuffleLeft','danceJoyUp'],first:720,step:700,last:540},
  {mode:1,poses:['danceSlowB','danceShuffleRight','danceSlowA'],first:1200,step:860,last:620},
  {mode:5,poses:['danceJoyDown','danceShuffleLeft','danceJoyUp','danceShuffleRight'],first:720,step:690,last:560},
  {mode:3,poses:['danceSlowA','danceJoyDown','danceSlowB','danceJoyUp'],first:1040,step:760,last:620}
 ];
 let routineIndex=0;
 const nextRoutine=()=>{
  if(st.cancelled||!couple?.isConnected)return;
  if(!surprisesAreEnabled()||performance.now()>=st.endAt){finishOsraDanceMode(couple,st);return}
  const routine=routines[routineIndex++%routines.length];
  setDanceMode(couple,st,routine.mode,routine.poses[0]);
  let poseIndex=1;
  const advance=()=>{
   if(st.cancelled||!couple?.isConnected)return;
   if(!surprisesAreEnabled()||performance.now()>=st.endAt){finishOsraDanceMode(couple,st);return}
   if(poseIndex<routine.poses.length){setOsraCouplePose(couple,routine.poses[poseIndex++]);after(advance,routine.step);return}
   after(nextRoutine,routine.last||0);
  };
  after(advance,routine.first);
 };
 nextRoutine();
}
function startOsraDanceSegment(couple,st,selectedMode){
 if(!couple?.isConnected||st.cancelled)return;
 const useLarge=selectedMode==='large',useLegacy=selectedMode==='legacy',useR62=selectedMode==='legacy62',useGarden=selectedMode==='garden';
 st.danceModelMode=selectedMode;st.pairedDanceMode=useLarge||useLegacy||useR62||useGarden;couple.dataset.danceModel=selectedMode;
 const after=(fn,ms)=>scheduleOsraDance(couple,st,fn,ms);
 const frames=useLarge?OSRA_LARGE_DANCE_FRAMES:useGarden?OSRA_GARDEN_PAIRED_FRAMES:useLegacy?OSRA_LEGACY_PAIRED_FRAMES:useR62?OSRA_R62_PAIRED_FRAMES:null;
 const playPaired=items=>startOsraPairedCoupleStory(couple,st,after,()=>finishOsraDanceMode(couple,st),items);
 st.recoverFn=()=>frames?playPaired(frames):startOsraSmallModelDance(couple,st,after);
 if(frames){setDanceMode(couple,st,7,'base');playPaired(frames)}
 else{setDanceMode(couple,st,3,'danceSlowA');startOsraSmallModelDance(couple,st,after)}
}
function startOsraDanceChoreography(couple,totalDuration){
 clearOsraDanceSequence(couple);if(!couple)return null;
 const requested=String(state.settings.danceModelMode||'small');
 if(requested==='hidden'){document.body.classList.add('dance-model-hidden');couple.style.display='none';return null}
 document.body.classList.remove('dance-model-hidden');couple.style.display='';
 const models=['small','legacy62','legacy','large','garden'];
 const saved=Array.isArray(state.settings.danceModelSelection)?state.settings.danceModelSelection.filter(x=>models.includes(x)):[];
 let sequenceModels=null,selectedMode='small';
 if(requested==='sequence')sequenceModels=[...models];
 else if(requested==='custom'&&saved.length>1)sequenceModels=[...saved];
 else if(requested==='alternate')selectedMode=models[Math.floor(Math.random()*models.length)];
 else if(requested==='small-only')selectedMode='small';
 else if(models.includes(requested))selectedMode=requested;
 else if(saved.length>1)sequenceModels=[...saved];
 else selectedMode=saved[0]||'small';
 const duration=Math.max(8000,Number(totalDuration)||osraDanceDuration());
 const startedAt=performance.now(),segmentDuration=duration/(sequenceModels?sequenceModels.length:1);
 const st={cancelled:false,timers:[],startedAt,endAt:startedAt+segmentDuration,overallEndAt:startedAt+duration,segmentDuration,sequenceModels,sequenceIndex:0,recoverFn:null,pairedDanceMode:false,danceModelMode:sequenceModels?sequenceModels[0]:selectedMode};
 couple.__osraDanceState=st;osraDanceSequenceState=st;startOsraDanceSegment(couple,st,st.danceModelMode);return st;
}
function osraDanceDuration(){return 48000+Math.floor(Math.random()*12001)}
function osraDancePick(){return 1+Math.floor(Math.random()*6)}

function osraHighResBrandIsEnabled(){return state?.settings?.highResBrandEnabled===true}
function applyOsRaBranding(){
 const enabled=osraHighResBrandIsEnabled();
 document.body.classList.toggle('osra-highres-brand',enabled);
 const boot=document.getElementById('bootLogo');
 if(boot){boot.src=enabled?'assets/osra-brand-highres.png':'icon.svg';boot.classList.toggle('highres',enabled)}
 const headerLogo=document.getElementById('brandHighResLogo');
 if(headerLogo)headerLogo.hidden=!enabled;
 const favicon=document.getElementById('osraFavicon');
 if(favicon)favicon.href=enabled?'assets/osra-brand-icon-192.png':'icon.svg';
 const touch=document.getElementById('osraTouchIcon');
 if(touch)touch.href=enabled?'assets/osra-brand-icon-192.png':'icon-192.png';
 const manifest=document.getElementById('osraManifestLink');
 if(manifest)manifest.href=enabled?'manifest-highres.json':'manifest.json';
}
async function toggleHighResBrand(){
 state.settings.highResBrandEnabled=!osraHighResBrandIsEnabled();
 await save();
 applyOsRaBranding();
 toast(state.settings.highResBrandEnabled?'تم تفعيل شعار OsRa عالي الدقة في شاشة التحميل وأيقونة التطبيق.':'تمت استعادة الشعار الأصلي في شاشة التحميل وأيقونة التطبيق.');
 renderNoAnim(true);
}
function highResBrandSettingsPanel(){
 const enabled=osraHighResBrandIsEnabled();
 return `<div class="card highres-brand-settings"><h3>🖼️ هوية OsRa عالية الدقة</h3><p class="meta">عند التفعيل تظهر صورة OsRa مع أسامة ورانيا والكلب في شاشة التحميل، ورأس التطبيق، وأيقونة التثبيت الخارجية. عند الإيقاف يعود الشعار الأصلي دون حذف أي ملف.</p><div class="highres-brand-preview"><img src="assets/osra-brand-highres.png" alt="شعار OsRa مع أسامة ورانيا والكلب" loading="lazy"><span>${enabled?'الشعار عالي الدقة مفعّل':'معاينة الشعار عالي الدقة — غير مفعّل حاليًا'}</span></div><div class="actions"><button class="btn ${enabled?'danger':'primary'}" data-action="toggleHighResBrand">${enabled?'↩ استخدام الشعار الأصلي':'✨ تفعيل الشعار عالي الدقة'}</button></div><p class="meta">ملحوظة Android: قد يحتفظ الهاتف بأيقونة الاختصار القديمة؛ بعد التبديل قد تحتاج إلى إزالة الاختصار القديم وإضافته من جديد حتى تظهر الأيقونة الجديدة.</p></div>`;
}
function initBootRibbon(){
 bindOsra3DFallback(document.getElementById('bootCoupleScene'));
 const el=document.getElementById('bootJoyRibbon');
 if(el){
  const palettes=['red-purple'];
  const palette='red-purple';
  el.classList.remove(...palettes);el.classList.add(palette);el.hidden=!(state.settings.showBootRibbon!==false&&surprisesAreEnabled());
  el.style.setProperty('--boot-ribbon-spin',`${Math.random()<.5?'left':'right'}`);
  const glyphSets=[['♥','🌹','💕','✨','🌸','💋','💗','🎈','💐','♥']];
  el.querySelector('span').textContent=glyphSets[0].join(' ');
 }
 const loader=document.getElementById('bootHeartLoader');
 if(loader){
  loader.innerHTML='';
  const glyphs=['♥','🌹','💗','🌸','💋','💕','✨','💐','🎈','❤️'];
  const colors=[
   ['#b71c1c','#e53935','#c62828','#7b3f8c','#8e44ad'],
   ['#7b3f8c','#9b59b6','#c2185b','#e91e63','#b71c1c'],
   ['#b71c1c','#6c4664','#e53935','#8e44ad','#ad1457']
  ][Math.floor(Math.random()*3)];
  const count=18;
  for(let i=0;i<count;i++){
   const s=document.createElement('span');
   s.className='boot-heart-loader-item';
   s.textContent=glyphs[Math.floor(Math.random()*glyphs.length)];
   s.style.setProperty('--i',String(i));
   s.style.color=colors[i%colors.length];
   s.style.animationDelay=`${(i*0.105).toFixed(2)}s`;
   loader.appendChild(s);
  }
 }
}
const OSRA_FALLING_HEART_GLYPHS=['❤️','💖','💕','💗','💛','💝','🩷','💞'];
function pickOsraFallingGlyph(glyphs,heartChance=.70){
 if(Math.random()<heartChance)return OSRA_FALLING_HEART_GLYPHS[Math.floor(Math.random()*OSRA_FALLING_HEART_GLYPHS.length)];
 const other=(glyphs||[]).filter(g=>!OSRA_FALLING_HEART_GLYPHS.includes(g));
 return other.length?other[Math.floor(Math.random()*other.length)]:OSRA_FALLING_HEART_GLYPHS[0];
}
function mountOsRaMessageMascots(host,className='osra-message-mascots'){
 if(!host||!mascotParadeIsEnabled())return null;
 const existing=host.querySelector(`.${className.split(' ').filter(Boolean)[0]}`);if(existing)return existing;
 const node=document.createElement('div');node.className=className;node.setAttribute('aria-hidden','true');
 node.innerHTML=OSRA_MASCOT_ASSETS.map(x=>`<span class="osra-mascot-pet ${x.key}" title="${x.label}"><img src="${x.src}" alt="" loading="eager" decoding="async" draggable="false"></span>`).join('');
 host.appendChild(node);requestAnimationFrame(()=>node.classList.add('run'));return node;
}
function mountOsRaOpeningCoupleMini(layer){
 if(!layer||!coupleCharactersAreEnabled())return null;
 const node=document.createElement('div');node.className='osra-opening-couple-mini';node.setAttribute('aria-hidden','true');
 node.innerHTML=`<img class="osra-opening-mini-person osama" src="assets/osama-dance-joy-up.png" alt="" decoding="async"><img class="osra-opening-mini-person rania" src="assets/rania-dance-joy-up.png" alt="" decoding="async">`;
 layer.appendChild(node);return node;
}
function runPostOpenCelebration(){
 const layer=document.getElementById('bootAfterOpenCelebration');if(!layer)return;
 layer.innerHTML='';
 if(!surprisesAreEnabled()){setTimeout(()=>startRomanticTicker(),220);return}
 const couple=createOsraCoupleScene(layer,'osra-couple-intro');
 if(mascotParadeIsEnabled()){try{mountOsRaMessageMascots(layer,'osra-opening-pet-parade')}catch(e){console.warn('OsRa opening mascots skipped:',e)}}else{try{mountOsRaOpeningCoupleMini(layer)}catch(e){console.warn('OsRa mini couple fallback skipped:',e)}}
 const glyphs=['❤️','💖','💕','💗','💛','🌹','🌷','🌸','💐','💋','😘','✨','🎀','🎉','🎈'];
 const countdown=document.createElement('div');countdown.className='boot-open-countdown';
 const countText=document.createElement('div');countText.className='boot-open-countdown-text';countdown.appendChild(countText);layer.appendChild(countdown);
 const showCount=(value,extra='')=>{countText.className=`boot-open-countdown-text ${extra}`.trim();countText.textContent=value;countText.setAttribute('data-text',value);void countText.offsetWidth;countText.classList.add('boot-open-countdown-pop')};
 const explodeCount=()=>{
  if(!document.body.contains(layer))return;
  const rect=countText.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
  const shell=document.createElement('div');shell.className='boot-countdown-explosion';shell.style.left=`${cx}px`;shell.style.top=`${cy}px`;
  const pieces=['✦','✧','♥','•','✿','❀','⋆','·'];
  for(let i=0;i<34;i++){
   const shard=document.createElement('span');shard.className='boot-countdown-shard';shard.textContent=pieces[i%pieces.length];
   const a=Math.random()*Math.PI*2,d=90+Math.random()*280;
   shard.style.setProperty('--x',`${Math.cos(a)*d}px`);shard.style.setProperty('--y',`${Math.sin(a)*d}px`);shard.style.setProperty('--r',`${-180+Math.random()*360}deg`);
   shard.style.fontSize=`${10+Math.random()*34}px`;shard.style.animationDelay=`${(Math.random()*.06).toFixed(2)}s`;
   shard.addEventListener('animationend',()=>shard.remove(),{once:true});shell.appendChild(shard);
  }
  const flash=document.createElement('span');flash.className='boot-countdown-flash';shell.appendChild(flash);layer.appendChild(shell);
  countText.classList.remove('boot-open-countdown-pop');countText.classList.add('boot-open-countdown-exit');
  setTimeout(()=>shell.remove(),760);
 };
 if(couple){
  couple.classList.add('osra-couple-walk-in');
  setTimeout(()=>{if(!couple.isConnected||!layer.isConnected||!surprisesAreEnabled())return;couple.classList.add('osra-couple-joined','osra-couple-greeting');setOsraCouplePose(couple,'greeting')},1550);
 }
 showCount('3');setTimeout(explodeCount,720);setTimeout(()=>showCount('2'),1000);setTimeout(explodeCount,1720);setTimeout(()=>showCount('1'),2000);setTimeout(explodeCount,2720);
 const addEffect=(classes,text,dur,delay)=>{const el=document.createElement('span');el.className=`boot-open-item ${classes}`;el.textContent=text;el.style.animationDuration=`${dur.toFixed(2)}s`;el.style.animationDelay=`${delay.toFixed(2)}s`;el.addEventListener('animationend',()=>el.remove(),{once:true});return el};
 const addRain=(count,cls,durBase)=>{for(let i=0;i<count;i++){const el=addEffect(`boot-open-rain ${cls}`,pickOsraFallingGlyph(glyphs,.72),durBase+Math.random()*1.15,Math.random()*.65);el.style.left=`${Math.random()*100}%`;el.style.setProperty('--dx',`${-18+Math.random()*36}vw`);layer.appendChild(el)}};
 const addBurst=(count,durBase)=>{for(let i=0;i<count;i++){const el=addEffect('boot-open-burst',glyphs[Math.floor(Math.random()*glyphs.length)],durBase+Math.random()*1.1,Math.random()*.6);el.style.setProperty('--left',`${4+Math.random()*92}%`);el.style.setProperty('--dx',`${-18+Math.random()*36}vw`);layer.appendChild(el)}};
 const addMix=(count)=>{for(let i=0;i<count;i++){const el=addEffect('boot-open-mix',glyphs[Math.floor(Math.random()*glyphs.length)],2.3+Math.random()*2.5,Math.random()*1.1);el.style.left=`${Math.random()*100}%`;el.style.bottom=`${8+Math.random()*42}%`;el.style.setProperty('--dx',`${-22+Math.random()*44}vw`);layer.appendChild(el)}};
 const addOneDog=()=>{let parade=layer.querySelector('.osra-opening-pet-parade');if(!parade)parade=mountOsRaMessageMascots(layer,'osra-opening-pet-parade');if(parade){parade.classList.remove('run');void parade.offsetWidth;parade.classList.add('run')}};
 function beginCelebration(){
  if(!document.body.contains(layer)||!surprisesAreEnabled())return;
  startOsraExtendedCelebration(52000);
  countdown.classList.add('boot-open-countdown-celebrate');showCount('احتفال 🎉','celebrate');
  if(couple){
   couple.classList.remove('osra-couple-walk-in','osra-couple-joined','osra-couple-greeting');
   couple.classList.add('osra-couple-approach');
   setOsraCouplePose(couple,'greeting');
   setTimeout(()=>{if(couple.isConnected&&layer.isConnected&&surprisesAreEnabled())setOsraCouplePose(couple,'danceSlowA')},620);
   setTimeout(()=>{if(couple.isConnected&&layer.isConnected&&surprisesAreEnabled())setOsraCouplePose(couple,'danceShuffleLeft')},1250);
   setTimeout(()=>{if(couple.isConnected&&layer.isConnected&&surprisesAreEnabled())setOsraCouplePose(couple,'greeting')},1900);
  }
  addRain(58,'rain-heavy',1.7);addBurst(38,3.0);addOneDog();
  setTimeout(()=>{if(document.body.contains(layer)&&surprisesAreEnabled())addRain(24,'rain-soft',2.6)},2000);
  setTimeout(()=>{if(document.body.contains(layer)&&surprisesAreEnabled()){addRain(24,'rain-soft',3.5);addBurst(20,4);addMix(34)}},4000);
  setTimeout(()=>countdown.classList.add('boot-open-countdown-hide'),3700);
  // They approach the word, pause as if reading it, then step back into the dance.
  setTimeout(()=>{if(couple&&document.body.contains(layer)&&surprisesAreEnabled())couple.classList.add('osra-couple-reading')},1000);
  setTimeout(()=>{
   if(!couple||!couple.isConnected||!document.body.contains(layer)||!surprisesAreEnabled())return;
   couple.classList.remove('osra-couple-reading','osra-couple-approach');couple.classList.add('osra-couple-step-back');
   setTimeout(()=>{
    if(!couple||!document.body.contains(layer)||!surprisesAreEnabled())return;
    couple.classList.remove('osra-couple-step-back');couple.classList.add('osra-couple-highfive-phase');
    setTimeout(()=>{
     if(!document.body.contains(layer)||!surprisesAreEnabled())return;
     couple.classList.remove('osra-couple-highfive-phase');
     const duration=osraDanceDuration();startOsraDanceChoreography(couple,duration);
     setTimeout(()=>{
      clearOsraDanceSequence(couple);
      if(!document.body.contains(layer))return;
      couple?.classList.add('osra-couple-leaving');layer.classList.add('boot-open-fade');
      setTimeout(()=>{clearOsraDanceSequence(couple);layer.innerHTML='';layer.classList.remove('boot-open-fade');if(surprisesAreEnabled())startRomanticTicker()},700);
     },duration);
    },850);
   },650);
  },2850);
 }
 setTimeout(beginCelebration,3000);
 // A character-free celebration still runs its symbols and countdown, then clears itself.
 // This also prevents orphaned decorative limbs/stages when the user hides the couple mid-scene.
 setTimeout(()=>{
  if(!layer.isConnected||!surprisesAreEnabled())return;
  if(!coupleCharactersAreEnabled()||!couple?.isConnected){
   layer.classList.add('boot-open-fade');
   setTimeout(()=>{if(layer.isConnected){layer.replaceChildren();layer.classList.remove('boot-open-fade')}if(surprisesAreEnabled())startRomanticTicker()},700);
  }
 },11200);
}

function clearSurpriseLayers(){document.querySelectorAll('#bootAfterOpenCelebration .osra-couple-stage').forEach(clearOsraDanceSequence);clearClassicSurpriseScenes();['romanticSceneLayer','romanticMessageBubble','romanticLongLayer','romanticBalloonLayer','romanticEffectLayer','romanticFloatLayer','occasionCelebration','osraExtendedFallLayer'].forEach(id=>{const el=document.getElementById(id);if(el)el.remove()});document.querySelectorAll('[id^="romanticSceneLayer-"]').forEach(el=>el.remove());const ticker=document.getElementById('romanticTicker');if(ticker){ticker.classList.remove('show');const tx=document.getElementById('romanticTickerText');if(tx)tx.textContent=''}clearTimeout(romanticTickerCloseTimer);clearTimeout(romanticKissTimer);romanticKissTimer=null;clearTimeout(romanticDelightTimer);romanticDelightTimer=null;stopOsraExtendedCelebration();occasionCelebrationBusy=false;romanticLongBusy=false;romanticMessageCycle=0;romanticLongNextAt=4+Math.floor(Math.random()*3);lastRomanticSceneMessage=''}
async function toggleSurprises(){state.settings.surprisesEnabled=!surprisesAreEnabled();await save();if(!surprisesAreEnabled()){clearSurpriseLayers();document.getElementById('bootAfterOpenCelebration')?.replaceChildren();}updateSurpriseButton();updateBirthdayUi();if(surprisesAreEnabled()){startRomanticTicker();maybeRunOccasionCelebrations();}renderNoAnim();}
function dataRecoveryCard(){if(!recoveryCandidate)return '';const score=recoveryScore(recoveryCandidate);if(score<=recoveryScore(state))return '';return `<div class="card recovery-card"><h3>🛟 نسخة أمان أفضل متاحة</h3><p>OsRa وجد نسخة أمان تحتوي، بحسب المقارنة الداخلية، على بيانات أكثر من الحالة الحالية.</p><div class="meta">تاريخ النسخة: ${esc(recoveryLabel(recoveryCandidate))}</div><div class="actions"><button class="btn primary" data-action="restoreLocalRecovery">استعادة النسخة</button><button class="btn" data-action="hideRecoveryNotice">إخفاء هذا التنبيه</button></div><p class="meta">لن يتم الاستبدال تلقائيًا. الاستعادة لا تحذف الصور الأصلية من الهاتف، ولا تتم إلا بعد ضغطك على زر الاستعادة.</p></div>`}
function scanProgressText(cp){if(!cp)return'';const n=cp.processed||cp.count||0,a=cp.added||0,u=cp.updated||0,m=cp.moved||0,e=cp.excluded||0,k=cp.skipped||0;return `تم فحص ${n} صورة${a?` — ${a} جديدة`:''}${u?` — ${u} محدثة`:''}${m?` — ${m} منقولة`:''}${e?` — ${e} مستبعدة`:''}${k?` — ${k} ملف متعذر تم تخطيه`:''}`}
function scanProgressCard(){const cp=scanCheckpoint;if(!cp||state.settings.hideScanProgressCard)return'';const running=cp.status==='running'||cp.status==='paused',skippedCount=(cp.skippedFiles||[]).filter(x=>x?.relPath).length;if(!running&&!(cp.status==='done'&&skippedCount))return'';if(!running)return `<div class="card scan-progress-card"><h3>✅ اكتمل فحص الصور مع بعض الملفات المتخطاة</h3><p>تم حفظ النتائج التي نجح فحصها. الملفات المتخطاة لم تُحذف، ويمكن إعادة المحاولة عليها وحدها دون إعادة فحص المكتبة كلها.</p><div class="meta">${esc(scanProgressText(cp))}</div><div class="actions"><button class="btn primary" data-action="retrySkippedScan" data-id="${esc(cp.sourceId||activeSourceId||'')}">↻ إعادة محاولة ${skippedCount} ملف متخطى</button><button class="btn" data-action="hideScanProgressCard">إخفاء القائمة</button></div></div>`;const isActive=cp.status==='running'&&scanLock;const label=cp.lastRelPath?`آخر ملف وصل إليه الفحص: <b>${esc(cp.lastRelPath)}</b>`:'الفحص بدأ ولم يسجل أول صورة بعد.';return `<div class="card scan-progress-card"><h3>🔄 فحص الصور غير مكتمل</h3><p>${cp.status==='paused'?'الفحص متوقف ومحفوظ ويمكن استكماله.':isActive?'الفحص يعمل الآن. يمكن إيقافه مؤقتًا أو إلغاؤه بأمان.':'الفحص غير مكتمل ويمكن استكماله.'}</p><div class="meta">${label}</div><div class="meta">${esc(scanProgressText(cp))}</div><div class="actions">${isActive?`<button class="btn danger" data-action="stopScan">⏸ إيقاف مؤقت</button>`:''}${running?`<button class="btn danger" data-action="cancelScan">✖ إلغاء الفحص نهائيًا</button>`:''}${!isActive?`<button class="btn primary" data-action="resumeScan">استكمال الفحص</button><button class="btn" data-action="scanFresh">بدء فحص كامل</button>`:''}<button class="btn" data-action="hideScanProgressCard">إخفاء القائمة</button></div></div>`}
async function persistScanProgress(patch={}){const sid=scanCheckpoint?.sourceId||activeSourceId;if(!sid)return;scanCheckpoint={...(scanCheckpoint||{}),...patch,sourceId:sid,updatedAt:Date.now()};scanProgresses[sid]=structuredClone(scanCheckpoint);scanProgressWrite=scanProgressWrite.then(async()=>{await put('library',{key:'scanProgresses',value:structuredClone(scanProgresses)});await put('library',{key:'scanProgress',value:structuredClone(scanCheckpoint)})}).catch(e=>{console.warn('scan progress save failed',e)});return scanProgressWrite}
async function clearScanProgress(sourceId=activeSourceId){if(!sourceId){scanCheckpoint=null;return}delete scanProgresses[sourceId];if(sourceId===activeSourceId)scanCheckpoint=null;scanProgressWrite=scanProgressWrite.then(async()=>{await put('library',{key:'scanProgresses',value:structuredClone(scanProgresses)});const a=activeSource();if(a&&a.id===sourceId)await del('library','scanProgress')}).catch(e=>{console.warn('scan progress clear failed',e)});return scanProgressWrite}
async function consolidateNestedSources(){
 if(sources.length<2)return false;
 const replacements=new Map();
 for(let i=0;i<sources.length;i++){
  const child=sources[i];if(!child?.handle)continue;let best=null;
  for(let j=0;j<sources.length;j++){
   if(i===j)continue;const parent=sources[j];if(!parent?.handle)continue;
   try{if(parent.handle.isSameEntry&&await parent.handle.isSameEntry(child.handle))continue;if(typeof parent.handle.resolve!=='function')continue;const rel=await parent.handle.resolve(child.handle);if(!Array.isArray(rel))continue;const candidate={parent,relPath:rel.join('/')};if(!best||candidate.relPath.split('/').length>best.relPath.split('/').length)best=candidate}catch{}
  }
  if(best)replacements.set(child.id,best);
 }
 if(!replacements.size)return false;
 const removeIds=new Set(),changedPhotos=[];
 for(const [childId,info] of replacements){
  const parent=info.parent,prefix=normalizeFolderRelPath(info.relPath);
  for(const m of state.memories){if(String(m.linkSourceId)===String(childId)){m.linkSourceId=parent.id;m.linkFolderPath=joinFolderRelPath(prefix,m.linkFolderPath||'')}if(Array.isArray(m.linkFolders)){m.linkFolders=m.linkFolders.map(x=>String(x.sourceId)===String(childId)?{...x,sourceId:parent.id,folderPath:joinFolderRelPath(prefix,x.folderPath||'')}:x)}}
  for(const p of photos.values()){
   let changed=false;const links=photoLocations(p).map(l=>{if(String(l.sourceId)!==String(childId))return l;changed=true;return {...l,sourceId:parent.id,relPath:joinFolderRelPath(prefix,l.relPath)}});const dedup=[...new Map(links.map(l=>[`${l.sourceId}::${l.relPath}`,l])).values()];
   if(changed||dedup.length!==links.length){p.sourceLinks=dedup;const primary=dedup.find(l=>String(l.sourceId)===String(parent.id))||dedup[0];if(primary){p.sourceId=primary.sourceId;p.relPath=primary.relPath}changedPhotos.push({...p,sourceLinks:dedup.map(l=>({...l}))})}
  }
  for(const x of state.excludedPhotos||[]){if(!Array.isArray(x.sourceLinks))continue;const links=x.sourceLinks.map(l=>String(l.sourceId)===String(childId)?{...l,sourceId:parent.id,relPath:joinFolderRelPath(prefix,l.relPath)}:l);x.sourceLinks=[...new Map(links.map(l=>[`${l.sourceId}::${l.relPath}`,l])).values()];if(String(x.sourceId)===String(childId)){x.sourceId=parent.id;x.relPath=joinFolderRelPath(prefix,x.relPath)}}
  removeIds.add(childId);if(activeSourceId===childId)activeSourceId=parent.id;
 }
 const uniq=[...new Map(changedPhotos.map(x=>[x.id,x])).values()].map(x=>{const m={...x};delete m.thumbBlob;return m});if(uniq.length)await putMany('photos',uniq);
 sources=sources.filter(s=>!removeIds.has(s.id));for(const sid of removeIds){delete scanProgresses[sid];delete linkProgresses[sid]}
 await persistSources();await put('library',{key:'scanProgresses',value:structuredClone(scanProgresses)});await put('library',{key:'linkProgresses',value:structuredClone(linkProgresses)});await saveMainExact();
 return true;
}

async function load(){
 const [st,safety,preRestore,main,sr,ar,b,hq,hqcp,hqsel,hqlast,rawPhotos,sp,legacy,rp,lr,lp,recoveryHidden]=await Promise.all([
  get('state','main'),get('state','safetyBackup'),get('state','preRestoreBackup'),get('library','main'),get('library','sources'),get('library','activeSource'),get('library','backup'),get('library','hqSource'),get('library','hqBuildProgress'),get('library','hqBuildSelection'),get('library','hqLastBuildReport'),getAll('photos'),get('library','scanProgresses'),get('library','scanProgress'),get('library','reindexRestorePool'),get('library','lastLinkReport'),get('library','linkProgresses'),get('library','recoveryNoticeHidden')
 ]);
 if(st)state={...structuredClone(DEFAULT),...st.value};const legacyBirthdayDate=String(state?.settings?.birthdayRania||'')==='1996-10-15';normalizeState();
 recoveryNoticeHidden=recoveryHidden?.value===true;const candidates=[safety?.value,preRestore?.value].filter(x=>x&&recoveryScore(x)>0);const cur=recoveryScore(state);candidates.sort((a,b)=>recoveryScore(b)-recoveryScore(a));recoveryCandidate=!recoveryNoticeHidden&&candidates[0]&&recoveryScore(candidates[0])>cur?structuredClone(candidates[0]):null;hqBuildCheckpoint=hqcp?.value&&hqcp.value.status!=='done'?hqcp.value:null;hqBuildSelection=hqsel?.value||null;window.__osraHqLastBuildReport=hqlast?.value||null;
 if(Array.isArray(sr?.items))sources=sr.items.filter(x=>x?.handle).map((x,i)=>({id:x.id||`src-legacy-${i}`,name:x.name||x.handle.name||'مجلد الصور',handle:x.handle,asAlbum:!!x.asAlbum,directAlbumFolder:!!x.directAlbumFolder,mergeIntoMemoryId:x.mergeIntoMemoryId||'',createdAt:x.createdAt||Date.now()}));
 if(!sources.length&&main?.handle){sources=[{id:'src-main',name:main.name||main.handle.name||'مكتبة الصور',handle:main.handle,asAlbum:false,createdAt:Date.now()}];await persistSources()}
 activeSourceId=(ar?.sourceId&&sources.some(x=>x.id===ar.sourceId)?ar.sourceId:sources[0]?.id)||null;const active=activeSource();libraryHandle=active?.handle||main?.handle||null;if(active)state.settings.libraryName=sources[0]?.name||active.name||'';
 if(b?.handle){backupFileHandle=b.handle;backupMeta={lastSavedAt:+b.lastSavedAt||0,lastAutoFileAt:+b.lastAutoFileAt||0}}
 if(hq?.handle&&Array.isArray(hq.items)){hqSourceHandle=hq.handle;hqSourceMeta={name:hq.name||hq.handle.name||'OsRa_HQ_Source',manifestVersion:Number(hq.manifestVersion)||1};hqIndex=new Map(hq.items.filter(x=>x?.photoId&&x?.hqPath).map(x=>[x.photoId,x]));}
 photos=new Map();thumbCache.clear();let migratedData=false;const migratedExcluded=[...state.excludedPhotos],legacyExcludedIds=[];
 for(const x of rawPhotos){
  if(x?.excluded){migratedData=true;legacyExcludedIds.push(x.id);const memoryRefs=state.memories.filter(m=>Array.isArray(m.photoIds)&&m.photoIds.includes(x.id)).map(m=>({memoryId:m.id,index:m.photoIds.indexOf(x.id)}));migratedExcluded.push({id:x.id,key:exclusionKey(x.relPath,x.size,x.lastModified,x.fingerprint||''),relPath:x.relPath,sourceId:x.sourceId||'',sourceLinks:normalizePhotoLinks(x),size:x.size,lastModified:x.lastModified,name:x.name||'',fingerprint:x.fingerprint||'',contentKey:x.contentKey||'',album:x.album||'',manualAlbum:!!x.manualAlbum,autoAlbum:x.autoAlbum!==false,layoutLocked:!!x.layoutLocked,addedAt:x.addedAt||Date.now(),capturedAt:x.capturedAt||'',memoryRefs:Array.isArray(x.memoryRefs)&&x.memoryRefs.length?x.memoryRefs:memoryRefs});for(const m of state.memories)if(Array.isArray(m.photoIds)&&m.photoIds.includes(x.id))m.photoIds=m.photoIds.filter(pid=>pid!==x.id);continue}
  const p={...x,excluded:false};delete p.thumbBlob;const links=normalizePhotoLinks(p);if(JSON.stringify(links)!==JSON.stringify(p.sourceLinks||[])){p.sourceLinks=links;migratedData=true}photos.set(p.id,p);
 }
 state.excludedPhotos=migratedExcluded;normalizeState();if(legacyBirthdayDate)await put('state',{key:'main',value:state});window.__osraLegacyExcludedIds=legacyExcludedIds;window.__osraStartupMaintenanceNeeded=photos.size>1||state.memories.length>1||legacyExcludedIds.length>0;
 scanProgresses=(sp?.value&&typeof sp.value==='object'&&!Array.isArray(sp.value))?structuredClone(sp.value):{};
 if(legacy?.value&&sources[0]&&!scanProgresses[sources[0].id])scanProgresses[sources[0].id]={...structuredClone(legacy.value),sourceId:sources[0].id};
 reindexRestorePool=Array.isArray(rp?.value)?structuredClone(rp.value):[];lastLinkReport=lr?.value||null;linkProgresses=(lp?.value&&typeof lp.value==='object'&&!Array.isArray(lp.value))?structuredClone(lp.value):{};
 scanCheckpoint=activeSourceId?scanProgresses[activeSourceId]||null:null;soundOn=!!state.settings.soundEnabled;
 if(sources[0]){const missing=[...photos.values()].filter(p=>!p.sourceId);if(missing.length){const tx=db.transaction('photos','readwrite'),stx=tx.objectStore('photos');for(const p of missing){p.sourceId=sources[0].id;stx.put(p)}await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('source id batch write aborted'))})}}
 // المعاينات محفوظة في store مستقل ولا تُسحب عند التشغيل.
 // لا نكتب scanProgresses كل مرة عند بدء التطبيق؛ لا توجد فائدة من عملية كتابة إضافية.
}

async function blobToBase64(blob){if(!blob)return null;const buf=await blob.arrayBuffer(),bytes=new Uint8Array(buf);let out='';const chunk=0x8000;for(let i=0;i<bytes.length;i+=chunk){let part='';for(let j=i;j<Math.min(i+chunk,bytes.length);j++)part+=String.fromCharCode(bytes[j]);out+=btoa(part)}return out}
function base64ToBlob(x){if(!x?.data)return null;try{const bin=atob(x.data),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new Blob([bytes],{type:x.type||'image/webp'})}catch{return null}}
const HQ_ZIP_PART_MAX=1800000000;
function hqBaseName(){return hqSourceMeta.name||'OsRa_HQ_Source'}
async function hqDatasetKey(){
 const ids=[...photos.values()].filter(isPhotoRecord).map(p=>p.id).filter(Boolean).sort();
 const raw=`OsRa-photo-set-v1|${ids.length}|${ids.join('\n')}`;
 try{
  if(window.crypto?.subtle){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));return [...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,'0')).join('')}
 }catch(e){console.warn('HQ dataset digest unavailable',e)}
 let h=2166136261;for(let i=0;i<raw.length;i++){h^=raw.charCodeAt(i);h=Math.imul(h,16777619)}return `fnv1a-${(h>>>0).toString(16).padStart(8,'0')}-${ids.length}`;
}
function hqCoverageStats(photoIds=hqIncludedPhotos().map(p=>p.id)){
 const ids=[...new Set(photoIds)].filter(pid=>hqEligiblePhoto(photos.get(pid))),linked=ids.filter(pid=>hasOriginalLink(photos.get(pid))),missing=ids.length-linked.length;
 return {total:ids.length,linked:linked.length,missing,pct:ids.length?Math.round(linked.length*100/ids.length):0,missingIds:ids.filter(pid=>!hasOriginalLink(photos.get(pid)))};
}
function hqSanitizeName(v){return String(v||'').replace(/[\\/:*?"<>|]/g,'_').replace(/\s+/g,' ').trim()||'صور'}
function hqIncludedPhotos(){const ids=new Set();for(const m of visibleMemories()){for(const pid of (m.photoIds||[]))if(hqEligiblePhoto(photos.get(pid)))ids.add(pid)}return [...ids].map(id=>photos.get(id)).filter(hqEligiblePhoto)}
async function hqPermission(ask=true){if(!hqSourceHandle)return false;try{const q=await hqSourceHandle.queryPermission({mode:'read'});if(q==='granted')return true;if(!ask)return false;return await hqSourceHandle.requestPermission({mode:'read'})==='granted'}catch{return false}}
async function findHQFile(p,ask=true){if(!p||!hqSourceHandle||!hqIndex.has(p.id))return null;if(!(await hqPermission(ask)))return null;const item=hqIndex.get(p.id);try{const safePath=safeHQZipPath(item.hqPath);if(!safePath)throw new Error('Invalid HQ path');const expectedOriginal=Number(item.originalSize||item.size)||0,photoSize=Number(p.size)||0,expectedModified=Number(item.originalLastModified)||0,photoModified=Number(p.lastModified)||0;if(expectedOriginal>0&&photoSize>0&&expectedOriginal!==photoSize)throw new Error('HQ source does not belong to this original photo size');if(expectedModified>0&&photoModified>0&&expectedModified!==photoModified)throw new Error('HQ source does not belong to this original photo date');const fh=await resolve(hqSourceHandle,safePath.path),file=await fh.getFile(),expectedHQ=Number(item.hqSize)||0;if(!(Number(file.size)>0))throw new Error('HQ file is empty');if(expectedHQ>0&&Number(file.size)!==expectedHQ)throw new Error('HQ file size mismatch');if(item.originalBytes===true&&Number(item.originalSize)>0&&Number(file.size)!==Number(item.originalSize))throw new Error('HQ original size mismatch');return {file,item}}catch(e){console.warn('hq source unavailable or file validation failed',p?.id,item,e);return null}}
async function getBestPhotoFile(p,ask=true){const original=await findOriginalFile(p,ask);if(original)return {...original,kind:'original'};const cloudCached=await osraDriveGetCachedOriginal(p.id,p.name,p.mimeType);if(cloudCached)return {file:cloudCached,kind:'cloud-offline',source:null};const hq=await findHQFile(p,ask);if(hq)return {...hq,kind:'hq'};return null}
function hqProgressModal(title='إنشاء مصدر الصور عالي الجودة'){modal(`<h2>${title}</h2><div class="card"><b id="hqProgressTitle">بدء العمل…</b><div class="progress" style="margin-top:10px"><i id="hqProgressBar" style="width:0%"></i></div><div class="meta" id="hqProgressMeta" style="margin-top:8px">0%</div></div><div class="actions" style="margin-top:12px"><button class="btn" data-action="closeHQProgress">إخفاء النافذة</button></div>`)}
function updateHQProgress(done,total,label=''){const pct=total?Math.min(100,Math.round(done*100/total)):0;const b=document.getElementById('hqProgressBar'),m=document.getElementById('hqProgressMeta'),t=document.getElementById('hqProgressTitle');if(b)b.style.width=pct+'%';if(m)m.textContent=`${pct}% — ${done} من ${total}${label?' • '+label:''}`;if(t)t.textContent=label||'جارٍ تجهيز الصور…';}
function closeHQProgress(){if($('#modal')?.open)$('#modal').close()}
function timeDosDate(ms){const d=new Date(Number(ms)||Date.now()),year=Math.max(1980,Math.min(2107,d.getFullYear())),mon=d.getMonth()+1,day=d.getDate(),hr=d.getHours(),min=d.getMinutes(),sec=Math.floor(d.getSeconds()/2);return {time:(hr<<11)|(min<<5)|sec,date:((year-1980)<<9)|(mon<<5)|day}}
const HQ_QUALITY_PRESETS={
 original:{label:'Original — الجودة الأصلية',folder:'',maxSide:0,webpQuality:1},
 compact:{label:'Compact — ضغط شديد جدًا',folder:'HQ_compact',maxSide:2048,webpQuality:.88},
 balanced:{label:'Balanced — ضغط متوسط',folder:'HQ_balanced',maxSide:2560,webpQuality:.92}
};
function hqQualityValue(value){return Object.prototype.hasOwnProperty.call(HQ_QUALITY_PRESETS,String(value||''))?String(value):'original'}
function hqQualityOutputPath(sourceName,originalRel,quality,extension){
 const safeRel=String(originalRel||'صورة').replace(/^\/+/,''),parts=safeRel.split('/').filter(Boolean),name=parts.pop()||'صورة';
 const stem=name.replace(/\.[^.]*$/,'')||'صورة';
 const rel=[...parts,quality==='original'?name:`${stem}.${extension||'webp'}`].join('/');
 const prefix=quality==='original'?'':`${HQ_QUALITY_PRESETS[quality].folder}/`;
 return `${prefix}images/${sourceName}/${rel}`;
}
async function canvasToBlob(canvas,type,quality){
 return await new Promise(resolve=>{try{canvas.toBlob(blob=>resolve(blob||null),type,quality)}catch{resolve(null)}});
}
async function hqImageBlob(file,quality='original'){
 if(!file||!isImageFile(file))return null;
 quality=hqQualityValue(quality);
 if(quality==='original')return {blob:file,extension:(String(file.name||'').split('.').pop()||'img').toLowerCase(),mimeType:file.type||'application/octet-stream',originalBytes:true,width:0,height:0};
 let bitmap=null,canvas=null;
 try{
  if(typeof createImageBitmap!=='function')return null;
  bitmap=await createImageBitmap(file,{imageOrientation:'from-image'});
  const preset=HQ_QUALITY_PRESETS[quality],w=Number(bitmap.width)||0,h=Number(bitmap.height)||0;
  if(!w||!h)return null;
  const scale=Math.min(1,preset.maxSide/Math.max(w,h));
  const outW=Math.max(1,Math.round(w*scale)),outH=Math.max(1,Math.round(h*scale));
  canvas=document.createElement('canvas');canvas.width=outW;canvas.height=outH;
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)return null;
  // JPEG/WebP output is flattened on white so transparent PNGs remain readable.
  ctx.fillStyle='#ffffff';ctx.fillRect(0,0,outW,outH);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(bitmap,0,0,outW,outH);
  let blob=await canvasToBlob(canvas,'image/webp',preset.webpQuality),extension='webp';
  // Older browsers may silently return PNG when WebP encoding is unavailable.
  if(!blob||blob.type!=='image/webp'){
   blob=await canvasToBlob(canvas,'image/jpeg',preset.webpQuality);extension='jpg';
  }
  if(!blob)return null;
  if(blob.type==='image/png')extension='png';else if(blob.type==='image/jpeg')extension='jpg';else if(blob.type==='image/webp')extension='webp';
  return {blob,extension,mimeType:blob.type||`image/${extension}`,originalBytes:false,width:outW,height:outH};
 }catch(e){console.warn('HQ image conversion failed',file?.name,quality,e);return null}
 finally{try{bitmap?.close?.()}catch{}if(canvas){canvas.width=1;canvas.height=1}}
}
async function ensureDirPath(root,parts){let dir=root;for(const part of parts.filter(Boolean))dir=await dir.getDirectoryHandle(part,{create:true});return dir}
async function readHqManifest(root){try{const h=await root.getFileHandle('manifest.json',{create:false}),f=await h.getFile(),x=JSON.parse(await f.text());return x?.app==='OsRa'&&x?.format==='OsRa-HQ-Source'?x:null}catch{return null}}
async function writeTextFile(root,name,text){const h=await root.getFileHandle(name,{create:true}),w=await h.createWritable();await w.write(text);await w.close();return h}
async function removeHqPath(root,path){try{const parts=String(path||'').split('/').filter(Boolean);if(!parts.length)return;let dir=root;for(let i=0;i<parts.length-1;i++)dir=await dir.getDirectoryHandle(parts[i],{create:false});await dir.removeEntry(parts.at(-1));}catch{}}
async function chooseHQParent(){if(!window.showDirectoryPicker){toast('اختيار مجلد الحفظ غير مدعوم هنا. استخدم Chrome حديث على Android.');return null}return window.showDirectoryPicker({mode:'readwrite'})}
async function createOrOpenHqRoot(parent){let root,name='OsRa_HQ_Source';try{root=await parent.getDirectoryHandle(name,{create:false})}catch{root=null}if(!root)root=await parent.getDirectoryHandle(name,{create:true});const existing=await readHqManifest(root);if(existing&&existing.app==='OsRa')return {root,existing};if(existing===null){try{const h=await root.getFileHandle('manifest.json',{create:false});const f=await h.getFile();const txt=await f.text();if(txt.trim())throw new Error('not-osra-hq-folder')}catch(e){if(e?.message==='not-osra-hq-folder')throw e}}return {root,existing:null}}
function hqEligiblePhoto(p){return isPhotoRecord(p)&&!excludedIdSet().has(p.id)}
function hqAlbumGroups(){
 const groups=[];
 for(const m of visibleMemories()){
  const ids=[...new Set((m.photoIds||[]).filter(pid=>hqEligiblePhoto(photos.get(pid))))];
  if(ids.length)groups.push({id:m.id,title:m.title||'ألبوم بدون اسم',count:ids.length,photoIds:ids});
 }
 return groups;
}
function hqPhotoSelectionFromModal(){
 const scope=document.querySelector('input[name="hqScope"]:checked')?.value||'all';
 if(scope==='current'){
  const m=state.memories.find(x=>x.id===currentMemoryId&&!x.hidden),ids=m?new Set(m.photoIds||[]):new Set();
  return {scope,photoIds:[...selectedPhotos].filter(pid=>ids.has(pid)&&hqEligiblePhoto(photos.get(pid)))};
 }
 if(scope==='selected'){
  const albums=[...document.querySelectorAll('.hq-album-select:checked')].map(x=>x.dataset.memory).filter(Boolean),ids=new Set();
  for(const g of hqAlbumGroups())if(albums.includes(g.id))for(const pid of g.photoIds)ids.add(pid);
  return {scope,photoIds:[...ids].filter(pid=>hqEligiblePhoto(photos.get(pid)))};
 }
 return {scope:'all',photoIds:hqIncludedPhotos().map(p=>p.id)};
}
function hqLastBuildCard(){const r=window.__osraHqLastBuildReport;if(!r)return '';const failed=Number(r.failedIds?.length||0),requested=Number(r.requestedCount||0),built=Number(r.builtCount??Math.max(0,requested-failed));if(!failed&&(!requested||built>=requested))return '';return `<div class="card"><h3>🧾 آخر تقرير لمصدر HQ</h3><p>المطلوب: <b>${requested||'—'}</b> صورة • تم حفظها: <b>${built}</b> • تعذر الوصول إلى أصلها: <b>${failed}</b></p>${failed?'<div class="actions"><button class="btn small" data-action="retryHQSkipped">↻ إعادة محاولة المتخطاة</button></div>':''}<div class="meta">التقرير لا يغيّر الألبومات ولا يحذف أي ملف.</div></div>`}
function hqSelectionModal(forZip=false){
 const groups=hqAlbumGroups(),canCurrent=selectedPhotos.size>0,coverage=hqCoverageStats();
 modal(`<h2>🖼️ ${forZip?'إنشاء ZIP لمصدر الصور':'إنشاء / تحديث مصدر HQ'}</h2><p class="note">اختَر النطاق أولًا. النطاق المحدد هو الذي ستُعالج صوره فعلًا؛ الصور المخفية والمستبعدة خارج العملية.</p><div class="card"><h3>💛 حالة الأصول قبل النسخ</h3><p>${coverage.linked} من ${coverage.total} صورة لها رابط أصل محفوظ (${coverage.pct}%). المتبقي ${coverage.missing} صورة بلا أصل موثوق حاليًا؛ لن تُستبعد بصمت، وسيظهر لك تأكيد واضح قبل إنشاء HQ.</p><div class="meta">علامة القلب مؤشر على وجود رابط محفوظ، وليست فحصًا فعليًا لكل ملف في هذه اللحظة.</div></div><div class="card hq-quality-choice"><h3>⚙️ جودة نسخة HQ</h3><label class="field"><span>اختر طريقة حفظ الصور</span><select id="hqQualityChoice"><option value="original" ${hqQualityValue(state.settings.hqQuality)==='original'?'selected':''}>Original — الجودة الأصلية بلا ضغط أو تغيير</option><option value="compact" ${hqQualityValue(state.settings.hqQuality)==='compact'?'selected':''}>Compact — ضغط شديد جدًا (حد أقصى 2048px / WebP 88%)</option><option value="balanced" ${hqQualityValue(state.settings.hqQuality)==='balanced'?'selected':''}>Balanced — ضغط متوسط (حد أقصى 2560px / WebP 92%)</option></select></label><div class="meta">كل وضع يُحفظ داخل مساره المستقل؛ Original لا يغيّر ملفات المصدر إطلاقًا.</div></div><div class="cards"><label class="card" style="display:block;cursor:pointer"><input type="radio" name="hqScope" value="all" checked> <b>كل الألبومات الظاهرة</b><div class="meta">كل الصور الظاهرة حاليًا: ${hqIncludedPhotos().length} صورة. الصور المخفية والمستبعدة لا تدخل.</div></label><label class="card" style="display:block;cursor:pointer"><input type="radio" name="hqScope" value="selected"> <b>ألبومات أحددها</b><div class="meta">اختر ألبومًا أو أكثر؛ بمجرد تحديد أي ألبوم يتحول النطاق تلقائيًا إلى «ألبومات أحددها».</div></label>${groups.length?`<div class="cards" style="max-height:42vh;overflow:auto;margin-top:8px">${groups.map(g=>`<label class="card" style="display:block;cursor:pointer;padding:10px"><input class="hq-album-select" type="checkbox" data-memory="${g.id}"> <b>${esc(g.title)}</b><div class="meta">${g.count} صورة</div></label>`).join('')}</div>`:'<div class="empty">لا توجد ألبومات ظاهرة تحتوي صورًا.</div>'}${canCurrent?`<label class="card" style="display:block;cursor:pointer"><input type="radio" name="hqScope" value="current"> <b>الصور المحددة حاليًا</b><div class="meta">${selectedPhotos.size} صورة من الألبوم المفتوح حاليًا.</div></label>`:`<div class="card"><b>تحديد صور فردية</b><div class="meta">حدّد صورًا داخل ألبوم من «ذكرياتنا» أولًا، ثم استخدم هذا الخيار.</div></div>`}</div><div class="actions"><button class="btn small" data-action="hqSelectAllAlbums">☑ تحديد كل الألبومات</button><button class="btn small" data-action="hqClearAlbums">مسح اختيار الألبومات</button></div><div class="actions"><button class="btn primary" data-action="hqStartBuild" data-hq-zip="${forZip?'1':'0'}">${forZip?'📦 بدء إنشاء ZIP':'▶ بدء الإنشاء'}</button><button class="btn" data-action="closeModal">إلغاء</button></div>`);
const scopeSelected=document.querySelector('input[name="hqScope"][value="selected"]');document.querySelectorAll('.hq-album-select').forEach(cb=>cb.addEventListener('change',()=>{if(cb.checked&&scopeSelected)scopeSelected.checked=true;}));}

function hqBuildProgressCard(){const cp=hqBuildCheckpoint;if(!cp||!['running','paused','error'].includes(cp.status))return '';const done=Math.min(Number(cp.nextIndex)||0,Number(cp.total)||0),total=Number(cp.total)||0,pct=total?Math.round(done*100/total):0,status=cp.status==='paused'?'متوقف ومحفوظ — يمكن الاستكمال.':cp.status==='error'?'توقف بسبب خطأ — التقدم محفوظ ويمكن الاستكمال.':'الإنشاء جارٍ. يمكنك إيقافه بأمان والتكملة لاحقًا.';return `<div class="card scan-progress-card"><h3>🖼️ إنشاء مصدر HQ محفوظ</h3><p>${status}</p><div class="meta">${pct}% — ${done} من ${total} صورة${cp.lastName?' • آخر صورة: '+esc(cp.lastName):''}${(cp.failedIds||[]).length?' • تعذر مؤقتًا: '+cp.failedIds.length:''}</div><div class="actions">${cp.status==='running'?`<button class="btn danger" data-action="stopHQBuild">⏹ إيقاف وحفظ التقدم</button>`:''}<button class="btn primary" data-action="resumeHQBuild">▶ استكمال</button><button class="btn" data-action="discardHQBuild">إلغاء التقدم المحفوظ</button></div></div>`}
async function persistHQCheckpoint(cp){const slim=structuredClone(cp);delete slim.photoIds;hqBuildCheckpoint=slim;await put('library',{key:'hqBuildProgress',value:slim});}
async function persistHQSelection(scope,forZip,photoIds,quality='original'){hqBuildSelection={version:2,scope,forZip:!!forZip,quality:hqQualityValue(quality),photoIds:[...photoIds],createdAt:Date.now()};await put('library',{key:'hqBuildSelection',value:structuredClone(hqBuildSelection)});}
async function clearHQCheckpoint(){hqBuildCheckpoint=null;await del('library','hqBuildProgress');hqBuildSelection=null;await del('library','hqBuildSelection')}
function hqYield(){return new Promise(r=>setTimeout(r,0))}
async function hqWriteManifest(root,manifest){await writeTextFile(root,'manifest.json',JSON.stringify(manifest,null,2));const originalCount=(manifest.items||[]).filter(x=>x?.originalBytes===true).length;await writeTextFile(root,'README.txt',`OsRa HQ Source\n\nOriginal يحفظ ملفات المصدر الأصلية كما هي. Compact وBalanced يحفظان نسخ WebP مضغوطة (مع JPEG fallback إذا لم يدعم المتصفح WebP)، وكل وضع داخل مجلد مستقل.\nعدد الملفات الأصلية المطابقة: ${originalCount} من ${manifest.photoCount||0}.\nتفاصيل الجودة والمسار والأبعاد محفوظة لكل صورة داخل manifest.json.\nالربط يعتمد على photoId وبيانات manifest.\nالصور المخفية أو المستبعدة لا تُنسخ كملفات.\n`)}
async function readHqProgressManifest(root){try{const h=await root.getFileHandle('manifest.progress.json',{create:false}),f=await h.getFile(),x=JSON.parse(await f.text());return x?.app==='OsRa'&&x?.format==='OsRa-HQ-Progress'?x:null}catch{return null}}
async function writeHqProgressManifest(root,manifest,nextIndex){await writeTextFile(root,'manifest.progress.json',JSON.stringify({app:'OsRa',format:'OsRa-HQ-Progress',version:1,nextIndex,items:manifest.items||[]},null,2))}
async function removeHqProgressManifest(root){try{await root.removeEntry('manifest.progress.json')}catch{}}
function hqExpectedPath(p){
 const visible=state.memories.filter(m=>!m.hidden&&Array.isArray(m.photoIds)&&m.photoIds.includes(p?.id));
 const preferredIds=[];
 if(currentMemoryId&&visible.some(m=>m.id===currentMemoryId))preferredIds.push(visible.find(m=>m.id===currentMemoryId)?.linkSourceId||'');
 for(const m of visible)if(m.linkSourceId&&!preferredIds.includes(m.linkSourceId))preferredIds.push(m.linkSourceId);
 const links=photoLocations(p);
 const verifiedLinks=links.filter(l=>l.verified===true);
 let link=null;
 for(const sid of preferredIds){if(!sid)continue;link=verifiedLinks.find(l=>String(l.sourceId)===String(sid)&&sources.some(src=>String(src.id)===String(sid)&&src.handle));if(link)break}
 if(!link)link=verifiedLinks.find(l=>sources.some(src=>src.id===l.sourceId&&src.handle));
 if(!link)link=links.find(l=>sources.some(src=>src.id===l.sourceId&&src.handle));
 if(!link)return null;
 const source=sources.find(x=>x.id===link.sourceId);const srcName=hqSanitizeName(source?.name||'المصدر');const originalRel=String(link.relPath||p.relPath||p.name||'صورة');return {source,link,originalRel,outRel:`images/${srcName}/${originalRel}`}
}
async function hqRecoverRecentItems(root,requested,fromIndex,toIndex,manifestMap,failed,memoryByPhoto,quality='original'){
 let firstMissing=-1;
 const progress=await readHqProgressManifest(root);
 if(progress?.items?.length)for(const x of progress.items)if(x?.photoId&&x?.hqPath)manifestMap.set(x.photoId,x);
 const base=Math.max(0,Number(progress?.nextIndex)||0),begin=Math.min(fromIndex,base);
 for(let i=begin;i<toIndex;i++){
  const pid=requested[i];if(failed.has(pid)||manifestMap.has(pid))continue;
  // Converted modes have their own directory/extension; restart at the first missing item rather than guessing a path.
  if(quality!=='original'){firstMissing=firstMissing<0?i:firstMissing;continue}
  const p=photos.get(pid);if(!p){firstMissing=firstMissing<0?i:firstMissing;continue}
  const ex=hqExpectedPath(p);if(!ex){firstMissing=firstMissing<0?i:firstMissing;continue}
  try{
   const parts=ex.outRel.split('/').filter(Boolean),fileName=parts.pop();let dir=root;
   for(const part of parts)dir=await dir.getDirectoryHandle(part,{create:false});
   const fh=await dir.getFileHandle(fileName,{create:false}),f=await fh.getFile();
   manifestMap.set(pid,{photoId:pid,sourceId:ex.source?.id||p.sourceId||'',originalRelPath:ex.originalRel,name:p.name||f.name||fileName,hqPath:ex.outRel,size:Number(p.size||0),hqSize:Number(f.size||0),originalSize:Number(p.size||0),originalLastModified:Number(p.lastModified||0),originalBytes:true,quality:'original',extension:(fileName.split('.').pop()||'img').toLowerCase(),mimeType:f.type||'',width:0,height:0,capturedAt:p.capturedAt||'',memoryIds:memoryByPhoto.get(pid)||[]});
  }catch{firstMissing=firstMissing<0?i:firstMissing}
 }
 return firstMissing
}
async function hqBuildCore({root,scope,photoIds,resume=false,forZip=false,quality='original'}){
 const requested=[...new Set(photoIds)].filter(pid=>hqEligiblePhoto(photos.get(pid)));if(!requested.length){toast('لا توجد صور صالحة في النطاق المحدد. الصور المستبعدة والمخفية خارج العملية.');return null}
 const datasetKey=await hqDatasetKey();
 const existing=await readHqManifest(root),existingItems=Array.isArray(existing?.items)?existing.items:[],progress=resume?await readHqProgressManifest(root):null;
 if(existing?.datasetKey&&existing.datasetKey!==datasetKey){const known=new Set(photos.keys()),knownIds=existingItems.filter(x=>x?.photoId),unknown=knownIds.filter(x=>!known.has(x.photoId)).length;if(unknown>Math.max(10,Math.ceil(Math.max(1,knownIds.length)*.02)))throw new Error('هذا المجلد يحتوي على مصدر HQ مختلف بدرجة كبيرة عن مكتبة OsRa الحالية؛ حفاظًا على الأمان لم يتم دمج أي ملف.')}
 let cp=resume&&hqBuildCheckpoint?structuredClone(hqBuildCheckpoint):null;
 const savedSelection=resume?(hqBuildSelection||((hqBuildCheckpoint?.photoIds||[]).length?{scope:hqBuildCheckpoint.scope,forZip:hqBuildCheckpoint.forZip,quality:hqBuildCheckpoint.quality,photoIds:hqBuildCheckpoint.photoIds}:null)):null;
 quality=hqQualityValue(resume?(savedSelection?.quality||hqBuildCheckpoint?.quality||quality):quality);
 if(cp && savedSelection && (cp.scope!==scope||cp.forZip!==!!forZip||hqQualityValue(cp.quality)!==quality||JSON.stringify(savedSelection.photoIds||[])!==JSON.stringify(requested))){cp=null}
 if(!cp||cp.status==='done'){
  cp={version:3,status:'running',scope,quality,total:requested.length,nextIndex:0,failedIds:[],rootHandle:root,forZip:!!forZip,lastName:'',startedAt:Date.now(),updatedAt:Date.now(),datasetKey};
  await persistHQSelection(scope,forZip,requested,quality);
 }else{cp.status='running';cp.rootHandle=root;cp.total=requested.length;cp.updatedAt=Date.now();cp.datasetKey=datasetKey;cp.quality=quality;if(!hqBuildSelection?.photoIds?.length)await persistHQSelection(scope,forZip,requested,quality)}
 const manifestMap=new Map(existingItems.filter(x=>x?.photoId&&x?.hqPath).map(x=>[x.photoId,x]));
 let failed=new Set(cp.failedIds||[]);
 const memoryByPhoto=new Map();for(const m of visibleMemories())for(const pid of (m.photoIds||[])){const a=memoryByPhoto.get(pid)||[];if(!a.includes(m.id))a.push(m.id);memoryByPhoto.set(pid,a)}
 let startIndex=Math.max(0,Math.min(requested.length,Number(cp.nextIndex)||0));
 if(resume&&startIndex>0){const missing=await hqRecoverRecentItems(root,requested,Number(progress?.nextIndex)||0,startIndex,manifestMap,failed,memoryByPhoto,quality);if(missing>=0)startIndex=missing;}
 cp.nextIndex=startIndex;await persistHQCheckpoint({...cp,status:'running',nextIndex:startIndex,failedIds:[...failed],lastName:cp.lastName});
 window.__osraHqBusy=true;hqBuildStopRequested=false;hqProgressModal(forZip?'تجهيز مصدر الصور وZIP للمشاركة':'إنشاء مصدر الصور عالي الجودة');
 try{
  const dirCache=new Map();
  async function ensureCached(parts){let dir=root,key='';for(const part of parts.filter(Boolean)){key+=`/${part}`;if(dirCache.has(key)){dir=dirCache.get(key);continue}dir=await dir.getDirectoryHandle(part,{create:true});dirCache.set(key,dir)}return dir}
  for(let idx=startIndex;idx<requested.length;idx++){
   const pid=requested[idx];const p=photos.get(pid);if(!p){failed.add(pid);cp.nextIndex=idx+1;cp.lastName='';await persistHQCheckpoint({...cp,status:'running',nextIndex:cp.nextIndex,failedIds:[...failed]});continue}
   updateHQProgress(idx+1,requested.length,p.name||'تجهيز صورة');
   const ex0=hqExpectedPath(p),oldItem=manifestMap.get(pid);
   const oldQuality=oldItem?.quality||(oldItem?.originalBytes===true?'original':'');
   if(existing?.version>=3&&oldItem?.hqPath&&oldQuality===quality&&oldItem?.originalRelPath===ex0?.originalRel&&Number(oldItem.originalSize||0)===Number(p.size||0)&&Number(oldItem.originalLastModified||0)===Number(p.lastModified||0)){
    try{const safeOldPath=safeHQZipPath(oldItem.hqPath);if(!safeOldPath)throw new Error('Invalid saved HQ path');const parts=[...safeOldPath.parts],fn=parts.pop();let odir=root;for(const part of parts)odir=await odir.getDirectoryHandle(part,{create:false});const oldFile=await (await odir.getFileHandle(fn,{create:false})).getFile(),expectedHQ=Number(oldItem.hqSize)||0;if(!(Number(oldFile.size)>0)||(expectedHQ>0&&Number(oldFile.size)!==expectedHQ)||(oldItem.originalBytes===true&&Number(oldItem.originalSize)>0&&Number(oldFile.size)!==Number(oldItem.originalSize)))throw new Error('Saved HQ file failed integrity check');cp.nextIndex=idx+1;cp.lastName=p.name||'';updateHQProgress(cp.nextIndex,requested.length,`موجود بالفعل: ${p.name||''}`);continue}catch{}
   }
   const hit=await findOriginalFile(p,true);
   if(!hit){failed.add(pid);cp.nextIndex=idx+1;cp.lastName=p.name||'';await persistHQCheckpoint({...cp,status:'running',nextIndex:cp.nextIndex,failedIds:[...failed],lastName:cp.lastName});await hqYield();continue}
   const converted=await hqImageBlob(hit.file,quality);
   if(!converted?.blob){failed.add(pid);cp.nextIndex=idx+1;cp.lastName=p.name||'';await persistHQCheckpoint({...cp,status:'running',nextIndex:cp.nextIndex,failedIds:[...failed],lastName:cp.lastName});await hqYield();continue}
   const srcName=hqSanitizeName(hit.source?.name||'المصدر'),originalRel=String(hit.link?.relPath||p.relPath||p.name||'صورة'),outRel=hqQualityOutputPath(srcName,originalRel,quality,converted.extension),parts=outRel.split('/'),fileName=parts.pop(),dir=await ensureCached(parts),old=manifestMap.get(pid),fh=await dir.getFileHandle(fileName,{create:true}),w=await fh.createWritable();await w.write(converted.blob);await w.close();
   // Preserve previous quality files in their separate folders; never delete an earlier HQ export when switching modes.
   manifestMap.set(pid,{photoId:pid,sourceId:hit.source?.id||p.sourceId||'',originalRelPath:originalRel,name:p.name||hit.file.name||fileName,hqPath:outRel,size:Number(hit.file.size||0),hqSize:Number(converted.blob.size||0),originalSize:Number(hit.file.size||p.size||0),originalLastModified:Number(hit.file.lastModified||p.lastModified||0),originalBytes:converted.originalBytes===true,quality,extension:converted.extension,mimeType:converted.mimeType||hit.file.type||'',width:converted.width||0,height:converted.height||0,capturedAt:p.capturedAt||'',memoryIds:memoryByPhoto.get(pid)||[]});
   cp.nextIndex=idx+1;cp.lastName=p.name||'';const doneCount=cp.nextIndex;updateHQProgress(doneCount,requested.length,p.name||'تم الحفظ');
   if(cp.nextIndex%12===0||cp.nextIndex===requested.length)await persistHQCheckpoint({...cp,status:'running',nextIndex:cp.nextIndex,failedIds:[...failed],lastName:cp.lastName});
   if(cp.nextIndex%24===0||cp.nextIndex===requested.length)await writeHqProgressManifest(root,{items:[...manifestMap.values()]},cp.nextIndex);
   if(hqBuildStopRequested){cp.status='paused';await persistHQCheckpoint({...cp,status:'paused',nextIndex:cp.nextIndex,failedIds:[...failed],lastName:cp.lastName});toast(`تم إيقاف إنشاء HQ وحفظ التقدم عند ${cp.nextIndex} من ${requested.length}.`);closeHQProgress();return {root,manifest:null,paused:true}}
   if(cp.nextIndex%6===0)await hqYield();
  }
  // Never delete existing HQ items because a later run is scoped to a subset.
  // Selected/current runs update only requested photos and preserve the rest.
  const manifest={app:'OsRa',format:'OsRa-HQ-Source',version:4,datasetKey,quality,qualityModes:[...new Set([...manifestMap.values()].map(x=>x?.quality||'original'))],createdAt:existing?.createdAt||new Date().toISOString(),updatedAt:new Date().toISOString(),preservesOriginalBytes:manifestMap.size>0&&[...manifestMap.values()].every(x=>x?.originalBytes===true),photoCount:manifestMap.size,items:[...manifestMap.values()]};
  await hqWriteManifest(root,manifest);await removeHqProgressManifest(root);window.__osraHqLastBuildReport={version:4,at:Date.now(),datasetKey,scope,forZip:!!forZip,quality,requestedCount:requested.length,builtCount:Math.max(0,requested.length-failed.size),failedIds:[...failed]};await put('library',{key:'hqLastBuildReport',value:structuredClone(window.__osraHqLastBuildReport)});await clearHQCheckpoint();hqSourceHandle=root;hqSourceMeta={name:root.name||'OsRa_HQ_Source',manifestVersion:4};hqIndex=new Map(manifest.items.map(x=>[x.photoId,x]));await put('library',{key:'hqSource',handle:root,name:hqSourceMeta.name,manifestVersion:4,items:manifest.items});closeHQProgress();
  const resultManifest=forZip?{...manifest,photoCount:requested.map(pid=>manifestMap.get(pid)).filter(Boolean).length,items:requested.map(pid=>manifestMap.get(pid)).filter(Boolean)}:manifest;
  toast(`تم تحديث مصدر HQ (${HQ_QUALITY_PRESETS[quality].label}): ${manifest.photoCount} صورة${failed.size?`، وتم تخطي ${failed.size} صورة لعدم الوصول إلى الأصل`:''}.`);renderNoAnim();return {root,manifest:resultManifest,parent:null,failed:failed.size}
 }catch(e){console.error(e);cp.status='error';cp.nextIndex=Number(cp.nextIndex)||startIndex;cp.failedIds=[...failed];cp.error=String(e?.message||e);cp.datasetKey=datasetKey;await persistHQCheckpoint(cp);await persistHQSelection(scope,forZip,requested,quality);try{await writeHqProgressManifest(root,{items:[...manifestMap.values()]},cp.nextIndex)}catch{}closeHQProgress();toast('توقف إنشاء مصدر HQ لكن التقدم محفوظ ويمكن استكماله من الإعدادات.');return {root,manifest:null,error:e,paused:true}}
 finally{window.__osraHqBusy=false}
}
async function buildHQSource({parent=null,forZip=false,selectedIds=null,scope='all',resume=false,quality=state.settings.hqQuality||'original'}={}){
 if(window.__osraHqBusy){toast('مصدر الصور عالي الجودة قيد الإنشاء بالفعل.');return null}
 const ids=selectedIds?[...new Set(selectedIds)]:hqIncludedPhotos().map(p=>p.id);if(!ids.length){toast('لا توجد صور ظاهرة داخل النطاق المحدد. الصور المخفية والمستبعدة خارج المصدر.');return null}
 if(!parent)parent=await chooseHQParent();if(!parent)return null;
 try{const {root}=await createOrOpenHqRoot(parent);return await hqBuildCore({root,scope,photoIds:ids,resume,forZip,quality:hqQualityValue(quality)})}catch(e){console.error(e);toast(e?.message==='not-osra-hq-folder'?'المجلد موجود لكنه ليس مجلد OsRa HQ؛ اختر مكانًا آخر.':'تعذر فتح مجلد مصدر HQ.');return null}
}
async function startHQBuildFromModal(){const btn=document.querySelector('[data-action="hqStartBuild"]'),forZip=btn?.dataset.hqZip==='1',choice=hqPhotoSelectionFromModal(),quality=hqQualityValue(document.getElementById('hqQualityChoice')?.value||state.settings.hqQuality||'original');if((choice.scope==='selected'||choice.scope==='current')&&!choice.photoIds.length){toast('حدد صورًا أو ألبومًا واحدًا على الأقل.');return}const selected=choice.photoIds.map(idv=>photos.get(idv)).filter(isPhotoRecord);const missing=selected.filter(p=>!hasOriginalLink(p));if(missing.length&&!confirm(`⚠️ يوجد ${missing.length} صورة بدون أصل مرتبط.
سيتم إنشاء HQ للصور التي لها أصل فقط (${Math.max(0,selected.length-missing.length)} صورة)، ولن يتم تخطيها بصمت.
هل تريد المتابعة؟`))return;state.settings.hqQuality=quality;await save();closeModal();const parent=await chooseHQParent();if(!parent)return;const built=await buildHQSource({parent,forZip,selectedIds:choice.photoIds,scope:choice.scope,quality});if(forZip&&built?.manifest){window.__osraHqBusy=true;try{hqProgressModal('إنشاء ZIP لمشاركة مصدر الصور');const files=await createHQZip(parent,built.root,built.manifest);closeHQProgress();if(!files.length){toast('تعذر إنشاء ملف ZIP.');return}if(navigator.share&&navigator.canShare?.({files})){try{await navigator.share({title:'OsRa HQ Source',text:`مصدر صور OsRa — ${files.length} ملف ZIP`,files});toast('تم فتح المشاركة؛ اختر WhatsApp لإرسال ملف/ملفات المصدر.');return}catch(e){if(e?.name==='AbortError')return}}toast(`تم إنشاء ${files.length} ملف ZIP محليًا. اختره في واتساب كمستند، أو استخدم قائمة المشاركة.`);renderNoAnim()}catch(e){console.error(e);closeHQProgress();toast('تم إنشاء المصدر لكن تعذر إنشاء ZIP.')}finally{window.__osraHqBusy=false}}}
function hqBackupZip(){hqSelectionModal(true)}
async function retryHQSkipped(){const r=window.__osraHqLastBuildReport;if(!r?.failedIds?.length){toast('لا توجد صور متخطاة محفوظة لإعادة المحاولة.');return}const ids=r.failedIds.filter(pid=>isPhotoRecord(photos.get(pid)));if(!ids.length){toast('لم تعد الصور المتخطاة موجودة في مكتبة OsRa.');return}await buildHQSource({forZip:false,selectedIds:ids,scope:'retry',quality:r.quality||state.settings.hqQuality||'original'});}
async function resumeHQBuild(){if(window.__osraHqBusy||!hqBuildCheckpoint){toast('لا يوجد إنشاء HQ محفوظ للاستكمال.');return}const cp=hqBuildCheckpoint,root=cp.rootHandle;if(!root){toast('تعذر العثور على مجلد الاستكمال المحفوظ. ابدأ عملية جديدة.');return}try{let q=await root.queryPermission({mode:'readwrite'});if(q!=='granted')q=await root.requestPermission({mode:'readwrite'});if(q!=='granted'){toast('يحتاج OsRa إذن الكتابة إلى مجلد HQ لاستكمال العملية.');return}const ids=cp.photoIds?.length?cp.photoIds:(hqBuildSelection?.photoIds||[]);if(!ids.length){toast('لا توجد قائمة صور محفوظة للاستكمال. ابدأ العملية من جديد.');return}await hqBuildCore({root,scope:cp.scope||'all',photoIds:ids,resume:true,forZip:!!cp.forZip,quality:hqBuildSelection?.quality||cp.quality||'original'})}catch(e){console.error(e);toast('تعذر استكمال إنشاء مصدر HQ.')}}
async function stopHQBuild(){if(!hqBuildCheckpoint||hqBuildCheckpoint.status!=='running')return;hqBuildStopRequested=true;toast('سيتم إيقاف HQ بعد إكمال الصورة الحالية وحفظ التقدم.');}
async function discardHQBuild(){if(window.__osraHqBusy){toast('أوقف الإنشاء الحالي أولًا ثم ألغِ التقدم المحفوظ.');return}if(!hqBuildCheckpoint){toast('لا يوجد تقدم HQ محفوظ.');return}if(!confirm('إلغاء تقدم إنشاء مصدر HQ المحفوظ؟ الملفات التي تم إنشاؤها بالفعل داخل المجلد لن تُحذف.'))return;await clearHQCheckpoint();renderNoAnim();toast('تم إلغاء التقدم المحفوظ دون حذف ملفات HQ الموجودة.');}
async function linkHQSource(){if(!window.showDirectoryPicker){toast('اختيار مجلد المصدر غير مدعوم هنا. استخدم Chrome حديث على Android.');return false}try{const root=await window.showDirectoryPicker({mode:'read'});const mf=await readHqManifest(root);if(!mf){toast('هذا المجلد ليس مصدر OsRa HQ صالحًا أو ملف manifest غير موجود.');return false}if(mf.datasetKey){const currentKey=await hqDatasetKey();if(mf.datasetKey!==currentKey){toast('مصدر HQ لا يطابق نسخة OsRa الحالية. لم يتم ربط أي صورة.');return false}}else{toast('هذا مصدر HQ قديم بلا هوية نسخة؛ لم يتم ربطه تلقائيًا لحماية ترتيب الألبومات. أنشئ HQ جديدًا من النسخة الحالية.');return false}const items=(mf.items||[]).filter(x=>x?.photoId&&x?.hqPath),known=new Set(photos.keys()),bad=items.filter(x=>!known.has(x.photoId)).length;if(bad>Math.max(10,Math.ceil(items.length*.02))){toast(`مصدر HQ يحتوي ${bad} صورة غير موجودة في نسخة OsRa الحالية؛ لم يتم ربطه. هذا يحمي الألبومات من أي خلط.`);return false}hqSourceHandle=root;hqSourceMeta={name:root.name||'OsRa_HQ_Source',manifestVersion:Number(mf.version)||2};hqIndex=new Map(items.map(x=>[x.photoId,x]));await put('library',{key:'hqSource',handle:root,name:hqSourceMeta.name,manifestVersion:hqSourceMeta.manifestVersion,items});toast(`تم ربط مصدر HQ «${hqSourceMeta.name}» بسرعة: ${hqIndex.size} صورة، بالـphotoId فقط وبدون فحص بصري.`);renderNoAnim();return true}catch(e){if(e?.name==='AbortError')return false;console.error(e);toast('تعذر ربط مصدر HQ.');return false}}
function clearHQSource(){hqSourceHandle=null;hqSourceMeta={name:'',manifestVersion:1};hqIndex.clear();del('library','hqSource').catch(()=>{});renderNoAnim();toast('تم فصل مصدر HQ من OsRa دون حذف أي ملفات من الهاتف.')}
function crc32Update(state,bytes,table){let c=state>>>0;for(const b of bytes)c=table[(c^b)&255]^(c>>>8);return c>>>0}
function crc32Table(){const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);t[n]=c>>>0}return t}
class SimpleZipWriter{
 constructor(handle){this.handle=handle;this.stream=null;this.offset=0;this.entries=[];this.closed=false}
 async open(){this.stream=await this.handle.createWritable()}
 async write(bytes){await this.stream.write(bytes);this.offset+=bytes.byteLength}
 async addBlob(name,blob){const enc=new TextEncoder(),nb=enc.encode(name),table=crc32Table();let crc=0xffffffff,size=0;const reader1=blob.stream().getReader();while(true){const {done,value}=await reader1.read();if(done)break;crc=crc32Update(crc,value,table);size+=value.byteLength}crc=(crc^0xffffffff)>>>0;const {time,date}=timeDosDate(Date.now());const localOffset=this.offset,head=new Uint8Array(30+nb.length),dv=new DataView(head.buffer);dv.setUint32(0,0x04034b50,true);dv.setUint16(4,20,true);dv.setUint16(6,0x800,true);dv.setUint16(8,0,true);dv.setUint16(10,time,true);dv.setUint16(12,date,true);dv.setUint32(14,crc,true);dv.setUint32(18,size,true);dv.setUint32(22,size,true);dv.setUint16(26,nb.length,true);dv.setUint16(28,0,true);head.set(nb,30);await this.write(head);const reader2=blob.stream().getReader();while(true){const {done,value}=await reader2.read();if(done)break;await this.write(value)}this.entries.push({name,nb,crc,size,time,date,offset:localOffset});return 30+nb.length+size}
 async finalize(){const enc=new TextEncoder();const cdStart=this.offset;for(const e of this.entries){const h=new Uint8Array(46+e.nb.length),dv=new DataView(h.buffer);dv.setUint32(0,0x02014b50,true);dv.setUint16(4,20,true);dv.setUint16(6,20,true);dv.setUint16(8,0x800,true);dv.setUint16(10,0,true);dv.setUint16(12,e.time,true);dv.setUint16(14,e.date,true);dv.setUint32(16,e.crc,true);dv.setUint32(20,e.size,true);dv.setUint32(24,e.size,true);dv.setUint16(28,e.nb.length,true);dv.setUint16(30,0,true);dv.setUint16(32,0,true);dv.setUint16(34,0,true);dv.setUint16(36,0,true);dv.setUint32(38,0,true);dv.setUint32(42,e.offset,true);h.set(e.nb,46);await this.write(h)}const cdSize=this.offset-cdStart,tail=new Uint8Array(22),dv=new DataView(tail.buffer),n=this.entries.length;dv.setUint32(0,0x06054b50,true);dv.setUint16(8,n,true);dv.setUint16(10,n,true);dv.setUint32(12,cdSize,true);dv.setUint32(16,cdStart,true);dv.setUint16(20,0,true);await this.write(tail);await this.stream.close();this.closed=true;return this.offset}
 async abort(){try{await this.stream?.abort()}catch{}this.closed=true}
}
function zipNeedsPart(current,entryBytes,entryCount=0){return current>0&&(current+entryBytes+22>HQ_ZIP_PART_MAX||entryCount>=65534)}
function safeHQZipPath(value){const path=String(value||''),parts=path.split('/');if(!path||path.startsWith('/')||path.includes('\\')||parts.some(part=>!part||part==='.'||part==='..'||part.includes(':')))return null;return {path,parts}}
async function createHQZip(parent,root,manifest){
 if(!parent||!root||!manifest)return [];
 const manifestRows=Array.isArray(manifest.items)?manifest.items:[];
 if(!manifestRows.length)throw new Error('مصدر HQ لا يحتوي صورًا لإضافتها إلى ZIP.');
 if(Number(manifest.photoCount)>0&&Number(manifest.photoCount)!==manifestRows.length)throw new Error('عدد الصور في manifest لا يطابق قائمة الملفات.');
 const stamp=new Date().toISOString().replace(/[-:T]/g,'').slice(0,14);
 const items=[
  {name:'manifest.json',blob:new Blob([JSON.stringify(manifest,null,2)],{type:'application/json'})},
  {name:'README.txt',blob:new Blob([`OsRa HQ Source\n\n${manifest.photoCount||0} صورة عالية الجودة.\nالجودة المختارة: ${manifest.quality||'original'}.\nالأوضاع: Original (ملفات المصدر كما هي)، Compact (حد أقصى 2048px / WebP 88%)، Balanced (حد أقصى 2560px / WebP 92%).\nكل وضع مضغوط يحفظ في مجلد مستقل، ولا يتم حذف الصور الأصلية.\nتفاصيل كل صورة ومسارها محفوظة في manifest.json.\n`],{type:'text/plain;charset=utf-8'})}
 ];
 // Validate every referenced file before creating any ZIP part. Never ship a manifest with missing payload files.
 const seenPhotoIds=new Set();
 for(const row of manifestRows){
  const photoId=String(row?.photoId||''),safe=safeHQZipPath(row?.hqPath);
  if(!photoId||!safe)throw new Error(`مسار HQ غير صالح داخل manifest للصورة ${photoId||'غير معروفة'}.`);
  if(seenPhotoIds.has(photoId))throw new Error(`يوجد تكرار photoId داخل manifest: ${photoId}.`);
  seenPhotoIds.add(photoId);
  let dir=root;
  for(const part of safe.parts.slice(0,-1))dir=await dir.getDirectoryHandle(part,{create:false});
  const fh=await dir.getFileHandle(safe.parts.at(-1),{create:false}),blob=await fh.getFile(),expected=Number(row.hqSize)||0;
  if(!(Number(blob.size)>0)||(expected>0&&Number(blob.size)!==expected))throw new Error(`ملف HQ مفقود أو حجمه غير مطابق: ${row.name||photoId} (${row.hqPath}).`);
  items.push({name:safe.path,blob});
 }
 const outs=[];let writer=null,part=0;
 const removePartialParts=async()=>{for(const out of outs){try{await parent.removeEntry(out.name)}catch(e){console.warn('could not remove incomplete HQ ZIP part',out.name,e)}}};
 const newPart=async()=>{
  part++;
  const base=`OsRa_HQ_Source_${stamp}_part${String(part).padStart(2,'0')}`;
  let name=`${base}.zip`,suffix=1;
  while(true){
   try{await parent.getFileHandle(name,{create:false});name=`${base}_${++suffix}.zip`;}
   catch(e){if(e?.name!=='NotFoundError')throw e;break;}
  }
  const h=await parent.getFileHandle(name,{create:true}),z=new SimpleZipWriter(h);
  await z.open();outs.push({handle:h,name});return z;
 };
 try{
  writer=await newPart();let cur=0;
  for(let i=0;i<items.length;i++){
   const item=items[i],nb=new TextEncoder().encode(item.name),size=Number(item.blob.size)||0,entryBytes=30+nb.length+size+46+nb.length;
   if(entryBytes+22>HQ_ZIP_PART_MAX)throw new Error(`حجم ملف واحد أكبر من الحد الآمن لجزء ZIP: ${item.name}.`);
   if(zipNeedsPart(cur,entryBytes,writer.entries.length)){cur=0;await writer.finalize();writer=await newPart()}
   await writer.addBlob(item.name,item.blob);cur+=entryBytes;
   const pct=Math.min(100,Math.round((i+1)*100/items.length));updateHQProgress(i+1,items.length,`تجهيز ZIP ${part} — ${pct}%`);
  }
  if(writer&&!writer.closed)await writer.finalize();
  const files=[];for(const out of outs){const file=await out.handle.getFile();if(!(file.size>0))throw new Error(`ملف ZIP فارغ: ${out.name}`);files.push(file)}
  return files;
 }catch(error){
  if(writer&&!writer.closed)await writer.abort();
  await removePartialParts();
  throw error;
 }
}
async function backupPayloadForExport(){const portable=JSON.parse(JSON.stringify(backupPayload()));const payload=cleanExternalBackupPayload(portable);payload.photoManifest=await Promise.all(payload.photoManifest.map(async m=>{const b=await getThumbBlob(m.id);if(!b)return m;const data=await blobToBase64(b);return data?{...m,thumb:{type:b.type||'image/webp',data}}:m}));return payload}
function backupPayload(){return {app:'OsRa',version:27,exportedAt:new Date().toISOString(),settings:structuredClone(state.settings),memories:structuredClone(state.memories),events:structuredClone(state.events),dreams:structuredClone(state.dreams),verses:structuredClone(state.verses),prayers:structuredClone(state.prayers),messages:structuredClone(state.messages),excludedPhotos:structuredClone(state.excludedPhotos),photoManifest:[...photos.values()].map(p=>({id:p.id,relPath:p.relPath,name:p.name,album:p.album,manualAlbum:!!p.manualAlbum,autoAlbum:p.autoAlbum!==false,layoutLocked:!!p.layoutLocked,sourceId:p.sourceId||'',sourceLinks:photoLocations(p),mediaType:'image',mimeType:p.mimeType||'',excluded:false,size:p.size,lastModified:p.lastModified,addedAt:p.addedAt,capturedAt:p.capturedAt||'',fingerprint:p.fingerprint||'',contentKey:p.contentKey||''}))};}
async function saveSafetySnapshot(){try{await put('state',{key:'safetyBackup',value:backupPayload()})}catch(e){console.warn('safety backup failed',e)}}
function scheduleSafetySnapshot(){clearTimeout(safetyTimer);safetyTimer=setTimeout(()=>saveSafetySnapshot(),1200)}
const save=async()=>{await put('state',{key:'main',value:state});scheduleSafetySnapshot();};
function fmt(v){if(!v)return'بدون تاريخ';const d=new Date(v+'T00:00:00');return isNaN(d)?'بدون تاريخ':d.toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'})}
function rangeLabel(m){const a=m?.date||'';const b=m?.endDate||a;if(!a)return'بدون تاريخ';return b&&b!==a?`من ${fmt(a)} إلى ${fmt(b)}`:fmt(a)}
function calendarDurationParts(from,to=today()){
 const parse=value=>{const m=String(value||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return null;const d=new Date(Number(m[1]),Number(m[2])-1,Number(m[3]));return d.getFullYear()===Number(m[1])&&d.getMonth()===Number(m[2])-1&&d.getDate()===Number(m[3])?d:null};
 const start=parse(from),end=parse(to);if(!start||!end)return null;
 if(start>end)return null;
 const dayOfMonth=start.getDate(),monthDistance=(end.getFullYear()-start.getFullYear())*12+(end.getMonth()-start.getMonth());
 const addClampedMonths=months=>{const first=new Date(start.getFullYear(),start.getMonth()+months,1),last=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();return new Date(first.getFullYear(),first.getMonth(),Math.min(dayOfMonth,last))};
 let fullMonths=monthDistance,anchor=addClampedMonths(fullMonths);if(anchor>end){fullMonths--;anchor=addClampedMonths(fullMonths)}
 const ordinal=d=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 const yearsTotal=Math.floor(fullMonths/12),decades=Math.floor(yearsTotal/10),years=yearsTotal%10,months=fullMonths%12,days=Math.max(0,ordinal(end)-ordinal(anchor));
 return {decades,years,months,days,totalMonths:fullMonths};
}
function calendarCountUnit(value,singular,dual,plural,afterTen){if(!value)return '';const word=value===1?singular:value===2?dual:value<=10?plural:afterTen;return `${value} ${word}`}
function calendarDurationLabel(parts){if(!parts)return '';const {decades,years,months,days}=parts;return [calendarCountUnit(decades,'عقد','عقدان','عقود','عقدًا'),calendarCountUnit(years,'سنة','سنتان','سنوات','سنة'),calendarCountUnit(months,'شهر','شهران','أشهر','شهرًا'),calendarCountUnit(days,'يوم','يومان','أيام','يومًا')].filter(Boolean).join(' و ')||'اليوم'}
function calendarSpan(from,to){return calendarDurationLabel(calendarDurationParts(from,to))}
function duration(from){if(!from)return'لم نحدد التاريخ بعد';if(String(from)>today())return'لم يبدأ بعد';return calendarSpan(from,today())||'تاريخ غير صالح'}
function annual(v){if(!v)return null;const [y,m,d]=v.split('-').map(Number),n=new Date(),t=new Date(n.getFullYear(),m-1,d),z=new Date(n.getFullYear(),n.getMonth(),n.getDate());if(t<z)t.setFullYear(t.getFullYear()+1);return {date:t,days:Math.ceil((t-z)/86400000)}}
function dayLabel(n){return n===0?'اليوم ❤️':n===1?'غدًا':`بعد ${n} يومًا`}
function seed(){return [...today().replaceAll('-','')].reduce((a,c)=>a+c.charCodeAt(0),0)}
function setNav(){document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.section===section))}
function applyLbZoom(){const img=$('#lbImage');if(!img)return;img.style.transform=`translate3d(${lb.panX}px,${lb.panY}px,0) scale(${lb.zoom})`;img.classList.toggle('zoomed',lb.zoom>1);img.title=lb.zoom>1?'اسحب الصورة للتحرك — نقرتان للرجوع للحجم الطبيعي':'انقر مرتين للتكبير'}
function resetLbZoom(){lb.zoom=1;lb.panX=0;lb.panY=0;lb.dragX=null;lb.dragY=null;lb.pinchStart=0;lb.lastTap=0;lb.lastTapX=0;lb.lastTapY=0;applyLbZoom()}
function setLbZoom(z){lb.zoom=Math.min(6,Math.max(1,Number(z)||1));if(lb.zoom===1){lb.panX=0;lb.panY=0}applyLbZoom()}
function zoomIn(){setLbZoom(lb.zoom+.5)}
function zoomOut(){setLbZoom(lb.zoom-.5)}
function closeLB(){stopSlideshow();cleanupLbFlip();resetLbZoom();lb.loadToken++;const img=$('#lbImage');if(img)img.src='';if(lb.url)URL.revokeObjectURL(lb.url);if(lb.thumbUrl)URL.revokeObjectURL(lb.thumbUrl);lb.url=null;lb.thumbUrl=null;romanticHeartTransition('close');if($('#lightbox')?.open)$('#lightbox').close()}
function monthDay(v){return v?v.slice(5):''}
function mdInRange(md,start,end){if(!md||!start||!end)return false;return start<=end?md>=start&&md<=end:md>=start||md<=end}
function memoryOnCalendar(m,date){return memoryOnAnnualDay(m,date)}
function memoryOnAnnualDay(m,date=today()){const a=monthDay(m?.date||m?.startDate||''),b=monthDay(m?.endDate||m?.date||'');if(!a)return false;return mdInRange(monthDay(date),a,b||a)}
function visibleMemories(){return state.memories.filter(m=>!m.hidden)}
function visiblePhotoIds(){const ids=new Set();for(const m of visibleMemories())for(const pid of (m.photoIds||[])){const p=photos.get(pid);if(isPhotoRecord(p)&&!excludedIdSet().has(pid))ids.add(pid)}return ids}
function visiblePhotoCount(){return visiblePhotoIds().size}
function photoFor(m){return (m.photoIds||[]).map(x=>photos.get(x)).filter(isPhotoRecord).filter(p=>!excludedIdSet().has(p.id))}
function selectedDailyAlbumMemories(){const ms=visibleMemories().filter(m=>photoFor(m).length>0),ids=state.settings.dailyAlbumIds;if(ids===null)return ms;const set=new Set(ids);return ms.filter(m=>set.has(m.id))}
function photoOfDayPool(){const out=[],seen=new Set();for(const m of selectedDailyAlbumMemories()){for(const p of photoFor(m)){if(!seen.has(p.id)){seen.add(p.id);out.push(p)}}}return out}
function dateHashForPhoto(date){let h=2166136261;for(const c of String(date||'')){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function previousIsoDay(date){const d=new Date(String(date)+'T00:00:00');d.setDate(d.getDate()-1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function photoOfDaySelection(){
 const pool=photoOfDayPool();if(!pool.length)return null;
 const day=today(),storedKey='osra-photo-of-day-v1';let stored=null;
 try{stored=JSON.parse(localStorage.getItem(storedKey)||'null')}catch{}
 if(stored?.date===day){const hit=pool.find(p=>p.id===stored.id);if(hit)return hit}
 if(pool.length===1){try{localStorage.setItem(storedKey,JSON.stringify({date:day,id:pool[0].id}))}catch{}return pool[0]}
 let index=dateHashForPhoto(day)%pool.length;
 // Avoid repeating the last selected photo when the pool offers another eligible image.
 // This also works when the previous visit skipped one or more calendar days.
 if(stored?.id&&pool[index]?.id===stored.id){const offset=1+(dateHashForPhoto(`${day}:alternate`)%(pool.length-1));index=(index+offset)%pool.length}
 const selected=pool[index];try{localStorage.setItem(storedKey,JSON.stringify({date:day,id:selected.id}))}catch{}return selected
}

function miniThumbs(m,max=5){const ps=photoFor(m).slice(0,max);return ps.length?`<div class="mini-gallery">${ps.map(p=>`<button class="mini-thumb" data-action="photo" data-id="${p.id}" aria-label="${esc(p.name)}"><img data-thumb="${p.id}" alt="">${originalBadge(p)}</button>`).join('')}</div>`:''}
function romanticMiniGallery(m,max=4){const ps=photoFor(m).slice(0,max);if(!ps.length)return `<div class="memory-cover-empty">♥<span>ذكرى بلا صور</span></div>`;return `<div class="romantic-cover-grid">${ps.map((p,i)=>`<button class="romantic-cover-photo r${i+1}" data-action="photo" data-id="${p.id}"><img data-thumb="${p.id}" alt="${esc(p.name)}">${originalBadge(p)}</button>`).join('')}</div>`}
function countdownInfo(x){
 const d=new Date(String(x.date||'')+'T00:00:00'),now=new Date(today()+'T00:00:00');if(isNaN(d))return null;
 if(x.annual){const target=new Date(now.getFullYear(),d.getMonth(),d.getDate());if(target<now)target.setFullYear(target.getFullYear()+1);return {date:target,days:Math.ceil((target-now)/86400000),elapsed:false}}
 const diff=Math.round((d-now)/86400000);return {date:d,days:Math.abs(diff),elapsed:diff<0};
}
function countdownSpanLabel(x,info){
 if(!info)return '';
 if(info.days===0)return 'اليوم ❤️';
 const from=info.elapsed?x.date:today(),to=info.elapsed?today():dateKeyLocal(info.date),span=calendarSpan(from,to);
 return span?(info.elapsed?`مرّ عليه ${span}`:`بعد ${span}`):'تاريخ غير صالح';
}
function countdownCardData(x){const info=countdownInfo(x);if(!info)return null;return {id:x.id,title:x.title,emoji:x.emoji,label:countdownSpanLabel(x,info),date:info.date}}
function countdownDateLabel(x){const info=countdownInfo(x);if(!info)return 'تاريخ غير صالح';const relative=countdownSpanLabel(x,info),dateLabel=info.elapsed&&!x.annual?'كان في':'الموعد';return `${relative} • ${dateLabel} ${fmt(x.date)}${x.annual?' • يتكرر سنويًا':''}`}
const BIRTHDAY_DOG_NEXT_KEY='OsRa_BirthdayDog_Next_v3';
const BIRTHDAY_DOG_SCENES=['original','ensemble','party-hat','bops','roses'];
function birthdayCelebrationDayKeys(){
 const raw=String(state?.settings?.birthdayRania||'1996-10-07');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(raw))return [];
 const birthdayParts=raw.match(/^(\d{4})-(\d{2})-(\d{2})$/)||[];const month=birthdayParts[2],day=birthdayParts[3];
 if(!month||!day)return [];
 const before=new Date(2000,Number(month)-1,Number(day)-1);
 const previous=`${String(before.getMonth()+1).padStart(2,'0')}-${String(before.getDate()).padStart(2,'0')}`;
 return [`${month}-${day}`,previous];
}
function isBirthdayCelebrationDay(){return birthdayCelebrationDayKeys().includes(today().slice(5));}
function prepareBirthdayDogs(){
 const dialog=$('#birthday-dog-dialog'),wrap=dialog?.querySelector('.birthday-dog-wrap'),original=wrap?.querySelector('.birthday-dog-svg');
 if(!dialog||!wrap||!original)return null;
 original.dataset.osraBirthdayDog='original';
 wrap.style.position='relative';
 const sources=[
  {key:'german',src:'assets/mascots/dog.png',alt:'كلب جيرمن'},
  {key:'white',src:'assets/mascots/white-dog.png',alt:'كلب أبيض بقلب أحمر'}
 ];
 for(const item of sources){
  let image=wrap.querySelector(`[data-osra-birthday-dog="${item.key}"]`);
  if(!image){
   image=document.createElement('img');image.dataset.osraBirthdayDog=item.key;image.alt=item.alt;
   image.decoding='async';image.loading='eager';image.src=new URL(item.src,document.baseURI).href;
   image.style.cssText='display:none;width:auto;max-width:100%;height:330px;max-height:100%;object-fit:contain;object-position:center;margin:auto;filter:drop-shadow(0 8px 8px rgba(42,20,34,.18))';
   image.addEventListener('error',()=>{image.dataset.osraDogUnavailable='1';image.style.display='none';original.hidden=false;original.style.display='block'},{once:true});
   wrap.appendChild(image);
  }
 }
 let custom=wrap.querySelector('.birthday-dog-custom-scenes');
 if(!custom){
  custom=document.createElement('div');custom.className='birthday-dog-custom-scenes';
  const scenes=[
   {key:'party-hat',src:'assets/birthday/party-hat-dog.jpg',alt:'كلب عيد الميلاد بقبعة الحفلة',message:'Happy birthday to you ya Ranoush'},
   {key:'bops',src:'assets/mascots/bops-dog.png',alt:'بوبس الكلب الأبيض',message:'بوبس بيقولك كل سنة وانتي طيبة يا حياتي واعتبريني بوبس بقي🙊😍'},
   {key:'roses',src:'assets/birthday/rose-dog.jpg',alt:'كلب أبيض وسط الورد والقلوب',message:'كل سنة وانتي طيبة يا احلي روني في الدنيا ❤️🎉♥️🌹🌹🎂🥰'}
  ];
  for(const item of scenes){
   const scene=document.createElement('section');scene.className=`birthday-dog-custom-scene birthday-dog-scene-${item.key}`;scene.dataset.birthdayScene=item.key;scene.hidden=true;
   const image=document.createElement('img');image.src=new URL(item.src,document.baseURI).href;image.alt=item.alt;image.decoding='async';image.loading='eager';image.draggable=false;
   image.addEventListener('error',()=>{scene.classList.add('asset-missing');image.hidden=true},{once:true});
   const caption=document.createElement('p');caption.className='birthday-dog-custom-caption';caption.textContent=item.message;
   scene.append(image,caption);custom.appendChild(scene);
  }
  wrap.appendChild(custom);
 }
 return {wrap,original,custom};
}
function showNextBirthdayDog(){
 const parts=prepareBirthdayDogs();if(!parts)return;
 const {wrap,original,custom}=parts;
 let nextIndex=0;
 try{const saved=Number(localStorage.getItem(BIRTHDAY_DOG_NEXT_KEY));if(Number.isInteger(saved)&&saved>=0&&saved<BIRTHDAY_DOG_SCENES.length)nextIndex=saved}catch{}
 const scene=BIRTHDAY_DOG_SCENES[nextIndex]||'original';
 const showOriginal=scene==='original',showEnsemble=scene==='ensemble',showCustom=!showOriginal&&!showEnsemble;
 wrap.classList.toggle('birthday-dog-ensemble',showEnsemble);
 wrap.classList.toggle('birthday-dog-custom-active',showCustom);
 original.hidden=!showOriginal;original.style.display=showOriginal?'block':'none';
 const friends=wrap.querySelector('.birthday-dog-friends');
 if(friends){friends.hidden=!showEnsemble;friends.style.display=showEnsemble?'flex':'none'}
 for(const key of ['german','white']){
  const dog=wrap.querySelector(`[data-osra-birthday-dog="${key}"]`);
  if(dog){dog.hidden=!showEnsemble;dog.style.display=showEnsemble&&dog.dataset.osraDogUnavailable!=='1'?'block':'none'}
 }
 custom.querySelectorAll('[data-birthday-scene]').forEach(item=>{const active=item.dataset.birthdayScene===scene;item.hidden=!active;item.style.display=active?'flex':'none'});
 try{localStorage.setItem(BIRTHDAY_DOG_NEXT_KEY,String((nextIndex+1)%BIRTHDAY_DOG_SCENES.length))}catch{}
}
function birthdayRaniaGreeting(){
 const d=$('#birthday-dog-dialog');
 if(!d)return;
 if(!isBirthdayRaniaToday()){toast('رسالة عيد الميلاد تظهر يوم 6 أو 7 أكتوبر فقط.');return}
 showNextBirthdayDog();
 if(!d.open)d.showModal();
}
function isBirthdayRaniaToday(){return isBirthdayCelebrationDay()}
function birthdayUiIsActive(){return isBirthdayCelebrationDay()&&surprisesAreEnabled()&&!$('#lightbox')?.open}
let birthdayEffectsTimer=0,birthdayClockTimer=0;
let extendedFallInterval=0,extendedFireworkTimeout=0,extendedFallUntil=0,extendedBirthdayActive=false,extendedFireworkLastAt=0;
function ensureExtendedFallLayer(){let layer=document.getElementById('osraExtendedFallLayer');if(!layer){layer=document.createElement('div');layer.id='osraExtendedFallLayer';layer.className='osra-extended-fall-layer';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer)}return layer}
function spawnExtendedFallingBatch(){
 if(!surprisesAreEnabled()||document.visibilityState==='hidden')return;
 const layer=ensureExtendedFallLayer();
 const gifts=['❤️','💖','💕','💗','💛','🌹','🌷','🌸','💐','💋','😘','✨','🎀','🎉','🎈','🥰','💝','🩷'];
 const count=Math.random()<.42?4:3;
 const otherGifts=gifts.filter(g=>!OSRA_FALLING_HEART_GLYPHS.includes(g));
 for(let i=0;i<count;i++){
  const item=document.createElement('span'),motion=['straight','sway','diagonal','zigzag','spin'][Math.floor(Math.random()*5)];
  // At least two hearts per batch; flowers, kisses, sparkles and balloons continue to fall alongside them.
  const isHeart=i<2||Math.random()<.56;
  const glyph=isHeart?OSRA_FALLING_HEART_GLYPHS[Math.floor(Math.random()*OSRA_FALLING_HEART_GLYPHS.length)]:otherGifts[Math.floor(Math.random()*otherGifts.length)];
  item.className=`osra-extended-fall-item osra-fall-${motion}${isHeart?' osra-fall-heart':''}${!isHeart&&Math.random()<.2?' osra-fall-balloon':''}`;
  item.textContent=glyph;item.style.left=`${2+Math.random()*96}%`;
  item.style.fontSize=`${(isHeart?23:18)+Math.random()*(isHeart?34:29)}px`;
  item.style.setProperty('--dx',`${-15+Math.random()*30}vw`);item.style.setProperty('--sway',`${-7+Math.random()*14}vw`);item.style.setProperty('--spin',`${-480+Math.random()*960}deg`);
  item.style.setProperty('--dur',`${isHeart?6.0+Math.random()*3.4:5.2+Math.random()*4.8}s`);item.style.animationDelay=`${Math.random()*.65}s`;
  item.addEventListener('animationend',()=>item.remove(),{once:true});layer.appendChild(item);
 }

 // Sparse, lightweight bursts: enough to notice without covering the whole screen.
 if((extendedBirthdayActive||Date.now()<extendedFallUntil)&&Date.now()-extendedFireworkLastAt>(extendedBirthdayActive?5200:3900+Math.random()*2300)&&Math.random()<.86){spawnOsraFirework(layer);extendedFireworkLastAt=Date.now()}
}
function spawnOsraFirework(layer=ensureExtendedFallLayer()){if(!surprisesAreEnabled()||!layer)return;const burst=document.createElement('div');burst.className='osra-firework-burst';burst.style.left=`${12+Math.random()*76}%`;burst.style.top=`${9+Math.random()*38}%`;const hue=Math.floor(Math.random()*360),count=18+Math.floor(Math.random()*10),radius=45+Math.random()*48;for(let i=0;i<count;i++){const p=document.createElement('i'),a=(Math.PI*2*i/count)+(Math.random()-.5)*.16,d=radius*(.62+Math.random()*.55);p.style.setProperty('--tx',`${Math.cos(a)*d}px`);p.style.setProperty('--ty',`${Math.sin(a)*d}px`);p.style.setProperty('--hue',String((hue+Math.random()*42-21+360)%360));p.style.animationDelay=`${Math.random()*.11}s`;burst.appendChild(p)}const core=document.createElement('b');core.className='osra-firework-core';burst.appendChild(core);layer.appendChild(burst);setTimeout(()=>burst.remove(),1750)}
function startOsraExtendedCelebration(durationMs=48000){if(!surprisesAreEnabled())return;extendedFallUntil=Math.max(extendedFallUntil,Date.now()+Math.max(0,Number(durationMs)||0));ensureExtendedFallLayer();if(!extendedFallInterval){spawnExtendedFallingBatch();extendedFallInterval=setInterval(()=>{if(!surprisesAreEnabled()){stopOsraExtendedCelebration();return}if(!extendedBirthdayActive&&Date.now()>extendedFallUntil){stopOsraExtendedCelebration();return}if($('#lightbox')?.open&&extendedBirthdayActive)return;spawnExtendedFallingBatch()},470)}}
function setExtendedCelebrationBirthday(active){extendedBirthdayActive=!!active;if(active&&surprisesAreEnabled())startOsraExtendedCelebration(0)}
function stopOsraExtendedCelebration(){clearInterval(extendedFallInterval);extendedFallInterval=0;clearTimeout(extendedFireworkTimeout);extendedFireworkTimeout=0;extendedFallUntil=0;extendedBirthdayActive=false;extendedFireworkLastAt=0;document.getElementById('osraExtendedFallLayer')?.remove()}
function stopBirthdayEffects(){
  clearInterval(birthdayEffectsTimer);birthdayEffectsTimer=0;
  const c=$('#birthday-effects');if(c)c.replaceChildren();
}
function spawnBirthdayEffect(){
  const c=$('#birthday-effects');
  if(!c||!birthdayUiIsActive())return;
  const item=document.createElement('span');
  const kinds=['❤️','💖','💕','🌹','🌷','💋','💗','🌸','💐','🥰','✨','🎈','🎀','⭐'];
  item.className='birthday-fall-item '+(Math.random()<.22?'birthday-balloon':'');
  item.textContent=kinds[Math.floor(Math.random()*kinds.length)];
  item.style.left=(2+Math.random()*96)+'vw';
  item.style.setProperty('--drift',((Math.random()-.5)*22).toFixed(1)+'vw');
  item.style.fontSize=(18+Math.random()*22).toFixed(0)+'px';
  item.style.animationDuration=(4.0+Math.random()*3.8).toFixed(2)+'s';
  item.style.animationDelay=(Math.random()*.5).toFixed(2)+'s';
  item.addEventListener('animationend',()=>item.remove(),{once:true});
  c.appendChild(item);
}
function spawnBirthdayBurst(){
  if(!birthdayUiIsActive())return;
  const c=$('#birthday-effects');if(!c)return;
  const burst=document.createElement('div');burst.className='birthday-burst';
  burst.style.left=(12+Math.random()*76)+'vw';burst.style.top=(12+Math.random()*46)+'vh';
  burst.innerHTML=['✨','💖','🌸','🎉','⭐'].map((x,i)=>`<span class="birthday-burst-spark s${i}">${x}</span>`).join('');
  c.appendChild(burst);setTimeout(()=>burst.remove(),1600);
}
function updateBirthdayUi(){
  const active=birthdayUiIsActive();
  const banner=$('#birthday-banner-container'),effects=$('#birthday-effects');
  document.body.classList.toggle('birthday-day',active);
  document.body.classList.toggle('birthday-lightbox-open',!!$('#lightbox')?.open);
  if(banner)banner.hidden=!active;
  if(effects)effects.hidden=!active;
  setExtendedCelebrationBirthday(active);
  if(active){
    startOsraExtendedCelebration(0);
    if(!birthdayEffectsTimer){
      for(let i=0;i<18;i++)setTimeout(spawnBirthdayEffect,i*110);
      birthdayEffectsTimer=setInterval(()=>{spawnBirthdayEffect();if(Math.random()<.28)spawnBirthdayBurst()},430);
    }
  }else stopBirthdayEffects();
}
function initBirthdayUi(){
  $('#birthdayDogClose')?.addEventListener('click',()=>$('#birthday-dog-dialog')?.close());
  $('#birthday-dog-dialog')?.addEventListener('click',e=>{if(e.target.id==='birthday-dog-dialog')e.target.close()});
  $('#lightbox')?.addEventListener('toggle',()=>{if($('#lightbox')?.open)stopBirthdayEffects();setTimeout(updateBirthdayUi,0)});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')updateBirthdayUi()});
  updateBirthdayUi();
  clearInterval(birthdayClockTimer);
  birthdayClockTimer=setInterval(updateBirthdayUi,60000);
}
function refreshPhotoDayIfNeeded(){const now=today();if(now===lastPhotoDayRendered)return;lastPhotoDayRendered=now;if(section==='home')renderNoAnim(true)}
function pageHome(){
 const daily=photoOfDaySelection();
 const dailyAlbums=selectedDailyAlbumMemories();
 const same=visibleMemories().filter(m=>memoryOnAnnualDay(m)).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 const birthdayInfo=annual(state.settings.birthdayRania);if(birthdayInfo&&isBirthdayCelebrationDay())birthdayInfo.days=0;
 const visibleCountdowns=state.settings.countdowns.filter(x=>x.showHome).map(countdownCardData);
 const birthdayLabel=birthdayInfo?(birthdayInfo.days===0?'اليوم 🎉🎂':`باقي ${birthdayInfo.days} يوم${birthdayInfo.days===1?'':'ًا'}`):'أضف تاريخ عيد ميلاد رانيا من الإعدادات';
 return `<div class="inner home-inner">${scanProgressCard()}<div class="dedication"><div class="our">Our Story</div><div class="names">رانيا ♥ أسامة</div><div class="tag">قصتنا وصداقتنا</div><div class="line"></div><div class="small">من أول لحظة... إلى كل لحظة بعدها. ❤️</div><div class="feature card" style="width:min(640px,100%);margin-top:18px"><div class="memory-body"><b>📸 صورة اليوم</b><div class="meta">${state.settings.dailyAlbumIds===null?'من كل الألبومات الظاهرة':dailyAlbums.length?`من ${dailyAlbums.length} ألبوم محدد`:'لا توجد ألبومات محددة'}</div></div>${daily?`<button class="memory-cover" data-action="photo" data-id="${daily.id}"><img data-thumb="${daily.id}" alt=""></button>`:`<div class="memory-cover"><span style="font:50px Georgia;color:var(--rose)">♥</span></div>`}<div class="memory-body"><b>${daily?esc(daily.name):'اربط مجلد الصور للبدء'}</b></div></div></div><div class="stats"><div class="stat"><b>${visibleMemories().length}</b><small>ذكرى ظاهرة</small></div><div class="stat"><b>${visiblePhotoCount()}</b><small>صورة ظاهرة</small></div><div class="stat"><b>${state.dreams.length}</b><small>حلم</small></div><div class="stat"><b>${state.verses.length}</b><small>آية</small></div></div><div class="actions"><button class="btn primary" data-action="go" data-section="memories">فتح ذكرياتنا</button><button class="btn" data-action="go" data-section="calendar">التقويم</button><button class="btn" data-action="go" data-section="story">رحلتنا</button><button class="btn" data-action="go" data-section="messages">رسائلنا ⭐</button></div><div class="line"></div><div class="grid"><div class="card"><b>⏳ معًا منذ</b><p>${duration(state.settings.startDate)}</p></div><div class="card"><b>💍 منذ الخطوبة</b><p>${duration(state.settings.engagementDate)}</p></div><div class="card birthday-home-mini-card ${birthdayInfo?.days===0?'birthday-today':''}"><b>🎂 عيد ميلاد رانيا</b><p>${birthdayLabel}</p>${isBirthdayCelebrationDay()?`<button class="btn small primary birthday-home-button" data-action="birthdayRania">🎂 افتحي تهنئة رانيا</button>`:''}</div></div>${visibleCountdowns.length?`<div class="line"></div><h3>⏳ عداداتنا</h3><div class="cards">${visibleCountdowns.map(x=>`<div class="card"><b>${esc(x.emoji)} ${esc(x.title)}</b><p>${esc(x.label)}</p></div>`).join('')}</div>`:''}${same.length?`<div class="line"></div><h3>في مثل هذا اليوم ✨</h3><p class="note">كل الذكريات التي تغطي تاريخ اليوم، حتى لو كانت من سنوات مختلفة.</p><div class="cards">${same.map(m=>`<article class="card today-memory"><div>${miniThumbs(m,6)}</div><div class="memory-body"><h3>${esc(m.title||'ذكرى')}</h3><div class="meta">${rangeLabel(m)}${m.place?' • '+esc(m.place):''}</div>${m.description?`<p>${esc(m.description)}</p>`:''}<button class="btn small primary" data-action="memory" data-id="${m.id}">فتح الذكرى والصور</button></div></article>`).join('')}</div>`:''}</div>`
}
function detailScore(m){const photoCount=photoFor(m).length;return (m.date?30:0)+(m.endDate&&m.endDate!==m.date?10:0)+(m.place?20:0)+(m.description?Math.min(25,5+Math.floor(String(m.description).length/60)*5):0)+(m.title?5:0)+Math.min(20,photoCount*2)}
function orderedMemories(ms){return [...ms].sort((a,b)=>state.settings.albumOrderMode==='details'?(detailScore(b)-detailScore(a)):state.settings.albumOrderMode==='linked'?(originalCoverage(b)-originalCoverage(a)):(a.order??0)-(b.order??0))}
function sourcesPanel(){
 const manual=new Map();
 for(const m of visibleMemories()){
  if(!m?.linkSourceId||!m?.linkFolderPath)continue;
  const s=sources.find(x=>String(x.id)===String(m.linkSourceId));if(!s)continue;
  const a=manual.get(s.id)||[];a.push(m);manual.set(s.id,a);
  for(const z of normalizeAlbumLinkFolders(m)){const ss=sources.find(x=>String(x.id)===String(z.sourceId));if(ss&&String(ss.id)!==String(s.id)){const aa=manual.get(ss.id)||[];if(!aa.some(x=>x.id===m.id))aa.push(m);manual.set(ss.id,aa)}}
 }
 const row=(x,i)=>{const cp=scanProgresses[x.id],running=cp&&['running','paused'].includes(cp.status),children=manual.get(x.id)||[];return `<div class="source-row ${x.id===activeSourceId?'active':''}"><div class="source-info"><b>${i===0?'⭐ ':''}${esc(sourceLabel(x))}</b><small>${i===0?'المكتبة الأساسية':'مكتبة رئيسية'}${sourceMergeLabel(x)}${cp?.status==='done'?' • آخر فحص مكتمل':''}${cp?.status==='paused'?' • فحص متوقف':''}${cp?.status==='running'?' • فحص جارٍ':''}${linkProgresses[x.id]?.status==='done'?` • ✅ الربط مكتمل (${linkProgresses[x.id].linked||0} جديد + ${linkProgresses[x.id].verified||0} محفوظ)`:linkProgresses[x.id]?.status==='running'?` • 🔗 ربط جارٍ ${linkProgresses[x.id].processed||0}/${linkProgresses[x.id].total||0}`:''}</small>${children.length?`<details class="source-manual-links"><summary class="source-manual-title">📎 مجلدات مربوطة يدويًا بالطريقة السريعة (${children.length})</summary><div class="source-manual-list">${children.map(m=>`<div class="source-manual-link"><b>${esc(m.title||m.album||'ألبوم')}</b><span>${esc(m.linkFolderPath)}</span></div>`).join('')}</div></details>`:''}</div><div class="actions"><button class="btn small" data-action="activateSource" data-id="${esc(x.id)}">${x.id===activeSourceId?'المحدد':'تحديد'}</button><button class="btn small" data-action="scanSource" data-id="${esc(x.id)}">↻ فحص هذا المجلد</button>${cp?.status!=='running'&&cp?.skippedFiles?.length?`<button class="btn small primary" data-action="retrySkippedScan" data-id="${esc(x.id)}">↻ إعادة محاولة ${cp.skippedFiles.filter(y=>y?.relPath).length} متخطى</button>`:''}${running?`<button class="btn small" data-action="resumeSource" data-id="${esc(x.id)}">▶ استكمال</button>`:''}</div></div>`};
 const all=sources.map(row);const first=all.slice(0,1).join('');const rest=all.slice(1).join('');
 return `<div class="card sources-panel"><h3>📁 مجلدات الصور الرئيسية</h3><p class="meta">تظهر هنا فقط المكتبات الرئيسية التي أضفتها. مجلدات الألبومات التي اخترتها يدويًا للربط السريع تظهر تحتها بشكل مختصر ولا تُعامل كمصادر مستقلة.</p>${sources.length?`${first}${rest?`<details class="sources-more"><summary>عرض المزيد (${sources.length-1} مكتبة)</summary><div class="sources-more-list">${rest}</div></details>`:''}`:`<div class="empty">لم تتم إضافة أي مجلد رئيسي بعد.</div>`}</div>`
}
function memoryListForBook(){const q=(pageMemories.q||'').toLowerCase();return orderedMemories(visibleMemories().filter(m=>!q||[m.title,m.date,m.endDate,m.place,m.description,m.album].join(' ').toLowerCase().includes(q)))}
function albumMiniCard(m,idx){const sn=selectedIndex(selectedMemories,m.id),ps=photoFor(m);return `<article class="card album-mini-card album-tone-${idx%6}"><div class="album-mini-cover">${romanticMiniGallery(m,3)}${sn?`<span class="album-selection-number">#${sn}</span>`:''}</div><div class="album-mini-info"><div class="album-mini-title"><b>${esc(m.title||'ذكرى')}</b>${albumOriginalBadge(m)}</div><div class="meta">${ps.length} صورة${m.place?' • '+esc(m.place):''}${normalizeAlbumLinkFolders(m).length?` • 📁 ${normalizeAlbumLinkFolders(m).length} أصول`:(m.linkSourceId?` • 📁 ${esc(sourceLabel(sources.find(x=>x.id===m.linkSourceId)))}${m.linkFolderPath?' / '+esc(m.linkFolderPath):''}`:'')}</div><label class="photo-check"><input class="memory-select" type="checkbox" data-memory="${m.id}" ${selectedMemories.has(m.id)?'checked':''}> تحديد ${sn?`<span class="selection-badge">#${sn}</span>`:''}</label><div class="actions"><button class="btn small primary" data-action="memory" data-id="${m.id}">فتح</button><button class="icon-btn" data-action="moveMemoryUp" data-id="${m.id}" title="لأعلى">↑</button><button class="icon-btn" data-action="moveMemoryDown" data-id="${m.id}" title="لأسفل">↓</button></div></div></article>`}
function toggleAlbumMiniView(){state.settings.albumMiniView=!state.settings.albumMiniView;albumBookIndex=0;save().catch(()=>{});renderNoAnim(true)}
function fitAlbumBookStage(){
 const stage=document.querySelector('.album-book-stage');
 if(!stage)return;
 const leaf=stage.querySelector('.album-leaf'),under=stage.querySelector('.album-underlay');
 const h=Math.max(520,leaf?.scrollHeight||0,under?.scrollHeight||0);
 stage.style.minHeight=h+'px';
 stage.querySelectorAll('.album-underlay,.album-leaf').forEach(x=>x.style.minHeight=h+'px');
}

function pageMemoriesAt(idx){const old=albumBookIndex;albumBookIndex=idx;const html=pageMemories();albumBookIndex=old;return html}
function pageMemories(){const ms=memoryListForBook();if(albumBookIndex>=ms.length)albumBookIndex=Math.max(0,ms.length-1);const selectedVisible=ms.filter(m=>selectedMemories.has(m.id)).length;const m=ms[albumBookIndex];const prev=albumBookIndex>0?ms[albumBookIndex-1]:null,next=albumBookIndex<ms.length-1?ms[albumBookIndex+1]:null;return `<div class="inner memories-book-page"><div class="kicker">📸 ذكرياتنا</div><h1 class="title">ألبوماتنا</h1><p class="note">كل ألبوم له صفحة خاصة به داخل الكتاب. استخدم الأسهم أو اسحب الصفحة للتنقل بين الألبومات، بينما تبقى أدوات التحديد والترتيب كما هي.</p><div class="actions" style="margin:12px 0"><button class="btn primary" data-action="folder">📁 إضافة مجلد / ألبوم</button><button class="btn" data-action="scan">↻ فحص المجلد المحدد</button><button class="btn" data-action="addMemory">＋ ذكرى</button><button class="btn" data-action="newAlbum">＋ ألبوم</button><button class="btn" data-action="hiddenMemories">👁️ المخفي</button><button class="btn" data-action="dailyAlbums">✨ ألبومات صورة اليوم</button><button class="btn" data-action="go" data-section="calendar">📅 التقويم</button></div><div class="card bulk-tools"><div class="actions"><button class="btn small" data-action="selectAllMemories">☑ تحديد الكل</button><button class="btn small" data-action="clearMemorySelection">مسح التحديد</button><button class="btn small" data-action="commitMemoryOrder">✅ تثبيت ترتيب التحديد</button><button class="btn small" data-action="mergeSelectedMemories">📁 جمع المحدد في ألبوم واحد</button><button class="btn small" data-action="hideSelectedMemories">👁️ إخفاء المحدد</button></div><div class="meta">${selectedVisible} محددة من ${ms.length}. كل تحديد يأخذ رقمًا حسب ترتيب ضغطاتك.</div></div><div class="card album-order-bar" style="margin:10px 0"><div class="order-row"><b>ترتيب الألبومات</b><span class="album-book-count">${ms.length?`${albumBookIndex+1} / ${ms.length}`:'0 / 0'}</span></div><div class="actions" style="margin-top:8px"><button class="btn small" data-action="orderManual">↕ ترتيب يدوي</button><button class="btn small" data-action="orderDetails">✨ الأكثر تفاصيلًا أولًا</button><button class="btn small" data-action="orderLinked">💛 الأصول المكتشفة أولًا</button><button class="btn small ${state.settings.albumMiniView?'primary':''}" data-action="toggleAlbumMiniView">🗂️ ${state.settings.albumMiniView?'العودة إلى الكتاب':'عرض الألبومات مصغرة'}</button></div></div><div style="display:flex;gap:8px;margin-bottom:12px"><input id="searchMem" style="flex:1;padding:10px;border:1px solid var(--line);border-radius:12px;background:#fff8" placeholder="ابحث بالاسم أو المكان أو السنة" value="${esc(pageMemories.q||'')}"><button class="btn" data-action="search">بحث</button></div>${state.settings.albumMiniView?`<div class="album-mini-grid">${ms.length?ms.map(albumMiniCard).join(''):`<div class="empty">لا توجد ألبومات ظاهرة.</div>`}</div>`:`<><div class="memories-book-controls"><button class="round" data-action="albumPrev" ${prev?'':'disabled'} title="الألبوم السابق">‹</button><div class="book-control-center"><span>صفحة الألبوم</span><strong>${ms.length?`${albumBookIndex+1} من ${ms.length}`:'لا توجد ألبومات'}</strong></div><button class="round" data-action="albumNext" ${next?'':'disabled'} title="الألبوم التالي">›</button></div><div class="album-book-stage">${ms.length?`<div class="album-underlay">${next?memoryCard(next,albumBookIndex+1):memoryCard(m,albumBookIndex)}</div><div class="album-leaf">${memoryCard(m,albumBookIndex)}</div>`:`<div class="empty">لا توجد ألبومات ظاهرة.</div>`}</div></>`}</div>`}
function restoreAlbumScroll(top,left){const apply=()=>{const inner=$('#currentPage .inner');if(!inner)return;inner.scrollTop=top;inner.scrollLeft=left};requestAnimationFrame(()=>{apply();requestAnimationFrame(apply)});setTimeout(apply,60);setTimeout(apply,220);setTimeout(apply,500)}
function resetAlbumBookTurn(){albumBookToken++;if(albumBookTimer){clearTimeout(albumBookTimer);albumBookTimer=null}albumBookBusy=false;const stage=document.querySelector('.album-book-stage');if(stage)stage.classList.remove('turn-next','turn-prev')}
function turnAlbumPage(dir){const duration=760;if(albumBookBusy)return;const ms=memoryListForBook();const target=albumBookIndex+dir;if(target<0||target>=ms.length)return;const stage=document.querySelector('.album-book-stage');if(!stage)return;const leaf=stage.querySelector('.album-leaf'),under=stage.querySelector('.album-underlay');if(!leaf||!under)return;const targetMemory=ms[target],token=++albumBookToken;albumBookBusy=true;showPageTurnCouple(dir);stage.classList.remove('turn-next','turn-prev');void leaf.offsetWidth;under.innerHTML=memoryCard(targetMemory,target);fitAlbumBookStage();hydrate(under);requestAnimationFrame(()=>{if(token!==albumBookToken||!document.contains(stage)){albumBookBusy=false;return}stage.classList.add(dir>0?'turn-next':'turn-prev');paperSound(duration);albumBookTimer=setTimeout(()=>{if(token!==albumBookToken||!document.contains(stage)){albumBookBusy=false;albumBookTimer=null;return}albumBookTimer=null;stage.classList.remove('turn-next','turn-prev');void leaf.offsetWidth;const fresh=memoryListForBook(),targetIndex=Math.max(0,fresh.findIndex(m=>m.id===targetMemory.id));const resolvedTarget=fresh[targetIndex]||targetMemory,nextMemory=fresh[targetIndex+dir]||null;leaf.innerHTML=memoryCard(resolvedTarget,targetIndex);under.innerHTML=nextMemory?memoryCard(nextMemory,targetIndex+dir):memoryCard(resolvedTarget,targetIndex);albumBookIndex=targetIndex;fitAlbumBookStage();albumBookBusy=false;const countEl=document.querySelector('.album-book-count'),pageEl=document.querySelector('.book-control-center strong'),prevBtn=document.querySelector('[data-action="albumPrev"]'),nextBtn=document.querySelector('[data-action="albumNext"]');if(countEl)countEl.textContent=fresh.length?`${targetIndex+1} / ${fresh.length}`:'0 / 0';if(pageEl)pageEl.textContent=fresh.length?`${targetIndex+1} من ${fresh.length}`:'لا توجد ألبومات';if(prevBtn)prevBtn.disabled=targetIndex<=0;if(nextBtn)nextBtn.disabled=targetIndex>=fresh.length-1;hydrate(stage)},duration+8)})}

function selectedIndex(set,id){const a=[...set],i=a.indexOf(id);return i<0?0:i+1}
function memoryCard(m,idx=0){const ps=photoFor(m),sn=selectedIndex(selectedMemories,m.id);return `<article class="card memory-card romantic-card album-tone-${idx%6}"><div class="romantic-card-cover">${romanticMiniGallery(m,4)}${sn?`<span class="album-selection-number">#${sn}</span>`:''}</div><div class="memory-body"><label class="photo-check"><input class="memory-select" type="checkbox" data-memory="${m.id}" ${selectedMemories.has(m.id)?'checked':''}> تحديد الألبوم ${sn?`<span class="selection-badge">#${sn}</span>`:''}</label><h3>${esc(m.title||'ذكرى')}${albumOriginalBadge(m)}</h3><div class="meta">${rangeLabel(m)}${m.place?' • '+esc(m.place):''} • ${ps.length} صورة${normalizeAlbumLinkFolders(m).length?` • 📁 ${normalizeAlbumLinkFolders(m).length} أصل`:(m.linkSourceId?` • 📁 مصدر الربط: ${esc(sourceLabel(sources.find(x=>x.id===m.linkSourceId)))}`:'')}</div><div class="actions album-card-actions"><button class="btn small primary" data-action="memory" data-id="${m.id}">فتح الألبوم</button><button class="btn small" data-action="editMemory" data-id="${m.id}">تعديل الألبوم</button><button class="btn small" data-action="hideMemory" data-id="${m.id}">إخفاء</button></div>${m.description?`<div class="album-notes"><b>ملاحظات الألبوم</b><p>${esc(m.description)}</p></div>`:''}</div></article>`}
function photoTile(p,idx,total,memoryId=currentMemoryId){const sn=dragSelectMode?0:selectedIndex(selectedPhotos,p.id);return `<article class="photo-item romantic-photo-item"><label class="photo-check"><input class="photo-select" type="checkbox" data-photo="${p.id}" ${selectedPhotos.has(p.id)?'checked':''}> تحديد ${sn?`<span class="selection-badge">#${sn}</span>`:''}</label><button class="thumb romantic-thumb" data-action="photo" data-id="${p.id}"><img data-thumb="${p.id}" alt="${esc(p.name)}">${originalBadge(p)}${sn?`<span class="photo-number selection-number">#${sn}</span>`:''}</button><div class="photo-item-footer"><span class="meta" title="${esc(p.name)}">${esc(p.name)}</span>${!hasOriginalLink(p)?`<button class="btn small primary missing-original-link" data-action="quickLinkMissingPhotoFromAlbum" data-id="${esc(p.id)}" data-memory-id="${esc(memoryId||'')}">⚡ ربط الأصل</button>`:''}</div></article>`}
function pageMemory(m){currentMemoryId=m.id;const ps=photoFor(m);selectedPhotos=new Set([...selectedPhotos].filter(id=>m.photoIds?.includes(id)));const hero=ps[0];return `<div class="inner memory-page"><div class="kicker">📖 ألبوم من القلب</div><div class="memory-heading"><div><h1 class="title">${esc(m.title||'ذكرى')}</h1><p class="note">${rangeLabel(m)}${m.place?' • '+esc(m.place):''}</p></div><div class="memory-heart">♥</div></div>${m.description?`<div class="quote romantic-quote">«${esc(m.description)}»</div>`:''}<div class="photo-toolbar"><span class="photo-count">📸 ${ps.length} صورة</span>${m.place?`<span class="photo-count">📍 ${esc(m.place)}</span>`:''}<span class="photo-count">📅 ${rangeLabel(m)}</span>${ps.length>1?`<span class="photo-count">✦ اسحب للتنقل</span>`:''}</div><section class="memory-feature">${hero?`<button class="memory-hero" data-action="photo" data-id="${hero.id}"><img data-thumb="${hero.id}" alt="${esc(hero.name)}"><span class="hero-shine"></span><span class="hero-open">اضغط لفتح الألبوم ♥</span></button>`:`<div class="memory-hero empty-hero">♥<span>ذكرى جميلة بلا صور</span></div>`}<div class="romantic-strip">${ps.slice(0,10).map((p,idx)=>`<button class="strip-thumb ${idx===0?'active':''}" data-action="photo" data-id="${p.id}"><img data-thumb="${p.id}" alt="${esc(p.name)}"><span>${idx+1}</span></button>`).join('')}</div></section>${ps.length?`<section class="photo-section"><div class="section-title-row"><h2>📸 الصور</h2><span class="meta">${ps.length}</span></div><div class="gallery managed-gallery romantic-gallery ${dragSelectMode?'drag-select-active':''}">${ps.map((p,idx)=>photoTile(p,idx,ps.length,m.id)).join('')}</div></section>`:''}<div class="actions memory-actions"><button class="btn primary" data-action="editMemory" data-id="${m.id}">✎ تعديل التفاصيل / مصدر الربط</button><button class="btn" data-action="pickAlbumLinkSource" data-id="${m.id}">📁 اختيار مجلد الألبوم نفسه — الأسرع</button><button class="btn" data-action="shareMemory" data-id="${m.id}">📤 مشاركة الصور</button><button class="btn" data-action="hideMemory" data-id="${m.id}">👁️ إخفاء الذكرى / المجلد</button><button class="btn" data-action="backMemories">↩ ألبوماتنا</button></div><div class="photo-manager card"><div class="manager-head"><b>إدارة الصور</b><span class="meta" id="selectionCount">${selectedPhotos.size} محددة</span></div><div class="actions"><button class="btn small" data-action="selectAllPhotos">تحديد الكل</button><button class="btn small" data-action="clearPhotoSelection">مسح التحديد</button><button class="btn small ${dragSelectMode?'primary':''}" data-action="toggleDragSelect">⚡ ${dragSelectMode?'إنهاء التحديد السريع':'تحديد سريع'}</button><button class="btn small" data-action="commitPhotoOrder">✅ تثبيت ترتيب التحديد</button><button class="btn small" data-action="moveSelected">نقل المحدد</button><button class="btn small" data-action="removeFromAlbum">إزالة من الألبوم</button><button class="btn small danger" data-action="excludeSelected">استبعاد من الفهرس</button></div><p class="meta">النظام المرقّم هو الأساس. «التحديد السريع» خيار إضافي: لمسة قصيرة للتحديد، سحب عادي للتمرير، وضغط مطوّل ثم سحب للتحديد المتواصل. إزالة الصورة من الألبوم/الفهرس لا تحذف الأصل من الجهاز.</p></div></div>`}
function pageStory(){const a=[...state.events.map(x=>({date:x.date,title:x.title,text:x.description,kind:'محطة'})),...visibleMemories().filter(x=>x.date).map(x=>({date:x.date,title:x.title,text:x.description,kind:'ذكرى',endDate:x.endDate}))].sort((x,y)=>(x.date||'').localeCompare(y.date||''));return `<div class="inner"><div class="kicker">◴ قصتنا</div><h1 class="title">رحلتنا</h1><p class="note">كل تاريخ وذكرى ومحطة يضيف صفحة جديدة.</p><button class="btn primary" data-action="event">＋ إضافة محطة</button><div class="timeline" style="margin-top:16px">${a.length?a.map(x=>`<div class="titem"><div class="tbox card"><div class="meta">${x.endDate&&x.endDate!==x.date?`من ${fmt(x.date)} إلى ${fmt(x.endDate)}`:fmt(x.date)} • ${x.kind}</div><h3>${esc(x.title)}</h3><p>${esc(x.text||'')}</p></div></div>`).join(''):`<div class="empty">لم نضف محطات بعد.</div>`}</div></div>`}
function pageDreams(){const avg=state.dreams.length?Math.round(state.dreams.reduce((a,d)=>a+(+d.progress||0),0)/state.dreams.length):0;return `<div class="inner"><div class="kicker">✦ أحلامنا</div><h1 class="title">ما نحلم به</h1><p class="note">حلم + نسبة إنجاز + موعد، ثم يوم نكتب فيه «تحقق».</p><div class="card"><b>متوسط الإنجاز</b><p>${avg}%</p><div class="progress"><i style="width:${avg}%"></i></div></div><button class="btn primary" data-action="dream" style="margin:12px 0">＋ حلم</button><div class="cards">${state.dreams.length?state.dreams.map(d=>`<div class="card"><h3>${d.done?'✅':'🌱'} ${esc(d.title)}</h3><div class="meta">${d.targetDate?fmt(d.targetDate):'بدون موعد'}</div><p>${esc(d.note||'')}</p><div class="progress"><i style="width:${Math.min(100,Math.max(0,d.progress||0))}%"></i></div><p>${+d.progress||0}%</p><button class="btn small" data-action="editDream" data-id="${d.id}">تعديل</button></div>`).join(''):`<div class="empty">اكتبوا أول حلم.</div>`}</div></div>`}
function pageSpiritual(){const vs=state.verses||[],ps=state.prayers||[],daily=vs.length?vs[seed()%vs.length]:null;return `<div class="inner"><div class="kicker">☼ روحياتنا</div><h1 class="title">ما نحفظه في القلب</h1>${daily?`<div class="quote">«${esc(daily.text)}»<div class="meta">— ${esc(daily.ref||'')}</div></div>`:`<div class="empty">أضيفوا أول آية مفضلة لتظهر «آية اليوم» هنا.</div>`}<div class="actions" style="margin:14px 0"><button class="btn primary" data-action="verse">＋ آية</button><button class="btn" data-action="prayer">＋ صلاة / أمنية</button></div><h3>آياتنا</h3><div class="cards">${vs.length?vs.map(v=>`<div class="card"><div class="meta">${v.favorite?'⭐ ':''}${esc(v.ref||'')}</div><p>«${esc(v.text)}»</p><div class="actions"><button class="btn small" data-action="favVerse" data-id="${v.id}">${v.favorite?'إزالة ⭐':'تمييز ⭐'}</button><button class="btn small" data-action="delVerse" data-id="${v.id}">حذف</button></div></div>`).join(''):`<div class="empty">لا توجد آيات.</div>`}</div><div class="line"></div><h3>صلوات وأمنيات</h3><div class="cards">${ps.length?ps.map(p=>`<div class="card"><h3>${p.done?'✅':'🙏'} ${esc(p.title)}</h3><p>${esc(p.text||'')}</p><div class="actions"><button class="btn small" data-action="togglePrayer" data-id="${p.id}">${p.done?'تراجع':'تحققت ♥'}</button><button class="btn small" data-action="editPrayer" data-id="${p.id}">تعديل</button><button class="btn small danger" data-action="deletePrayer" data-id="${p.id}">حذف</button></div></div>`).join(''):`<div class="empty">يمكنكم حفظ ما تصلّون أو تتمنون.</div>`}</div></div>`}
function pageMessages(){const ms=state.messages.filter(x=>x.starred).sort((a,b)=>(state.settings.messagesOrder==='asc'?(a.date||'').localeCompare(b.date||''):(b.date||'').localeCompare(a.date||''))),wa=state.settings.whatsappUrl||(state.settings.raniaPhone?`https://wa.me/${state.settings.raniaPhone.replace(/\D/g,'')}`:'');return `<div class="inner"><div class="kicker">✉ رسائلنا</div><h1 class="title">رسائل لا تُنسى ⭐</h1><p class="note">احفظ هنا ما يستحق البقاء؛ المحادثة الأصلية تبقى في واتساب.</p>${searchState.query?`<div class="notice">نتيجة البحث: <b>${esc(searchState.query)}</b>${searchState.messageId?' — تم تحديد الرسالة المطابقة.':''}</div>`:''}<div class="card"><b>📲 من واتساب إلى OsRa</b><p>جرّب مشاركة نص الرسالة إلى OsRa. إذا لم يظهر OsRa في قائمة المشاركة، أضف الرسالة يدويًا مؤقتًا.</p><button class="btn primary" data-action="message">＋ إضافة رسالة</button><div class="actions" style="margin-top:10px"><button class="btn small ${state.settings.messagesOrder==='desc'?'primary':''}" data-action="messagesSortDesc">الأحدث أولًا ↓</button><button class="btn small ${state.settings.messagesOrder==='asc'?'primary':''}" data-action="messagesSortAsc">الأقدم أولًا ↑</button></div></div><div class="cards" style="margin-top:12px">${ms.length?ms.map(mm=>messageCard(mm,searchState.query)).join(''):`<div class="empty">لا توجد رسائل مميزة بعد.</div>`}</div>${wa?`<div class="line"></div><a class="btn primary" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">فتح محادثتنا في واتساب ↗</a>`:''}</div>`}
function escapeRegExp(v){return String(v||'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function highlightSearchText(text,q){const raw=String(text||''),term=String(q||'').trim();if(!term)return esc(raw);const re=new RegExp(escapeRegExp(term),'gi');let out='',last=0,m;while((m=re.exec(raw))){out+=esc(raw.slice(last,m.index));out+='<mark class="search-hit">'+esc(m[0])+'</mark>';last=m.index+m[0].length;if(m[0].length===0)re.lastIndex++}out+=esc(raw.slice(last));return out}
function messageCard(m,q=''){const focus=searchState.messageId===m.id;return `<div id="message-card-${esc(m.id)}" class="card ${focus?'search-focus':''}"><div class="meta">⭐ ${fmt(m.date)} • ${esc(m.sender||'')}</div><p>«${highlightSearchText(m.text,q)}»</p><div class="actions"><button class="btn small" data-action="toggleMessage" data-id="${m.id}">${m.starred?'إزالة ⭐':'إضافة ⭐'}</button><button class="btn small" data-action="editMessage" data-id="${m.id}">تعديل</button><button class="btn small" data-action="delMessage" data-id="${m.id}">حذف</button></div></div>`}
function countdownCelebrateOff(id){const key=today();return String(state.settings.countdownCelebrateOffOnDate?.[id]||'')===key}function countdownCelebrateLabel(x){return `🎉 احتفل ${countdownCelebrateOff(x.id)?'nicht 😔':'🥳'}`}
function westernEasterDate(year){const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*m+114)/31),day=((h+l-7*m+114)%31)+1;return new Date(year,month-1,day)}
function orthodoxEasterDate(year){const a=year%4,b=year%7,c=year%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,month=Math.floor((d+e+114)/31),day=((d+e+114)%31)+1;const julian=new Date(year,month-1,day),offset=Math.floor(year/100)-Math.floor(year/400)-2;julian.setDate(julian.getDate()+offset);return julian}
function dateKeyLocal(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function occasionCountdownsToday(){
 const out=[],todayKey=today(),year=Number(todayKey.slice(0,4));
 const easter=westernEasterDate(year),orthodoxEaster=orthodoxEasterDate(year);
 const addDays=(date,n)=>{const x=new Date(date);x.setDate(x.getDate()+n);return x};
 const isLeap=y=>(y%4===0&&(y%100!==0||y%400===0));
 const fixed=(id,title,month,day,emoji)=>({id,title,date:`${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`,emoji});
 // Coptic dates move by one Gregorian day in the Coptic leap-year transition.
 const copticJanFebShift=isLeap(year)?1:0;
 const copticFixed=(id,title,month,day,emoji)=>({id,title,date:dateKeyLocal(new Date(year,month-1,day+(month<=2?copticJanFebShift:0))),emoji});
 const copticNewYear=new Date(year,8,isLeap(year+1)?12:11);
 const copticCrossAutumn=addDays(copticNewYear,16);
 const holyFamily=new Date(year,11,26);for(let i=0;i<7&&holyFamily.getDay()!==0;i++)holyFamily.setDate(holyFamily.getDate()+1);
 const adventStart=new Date(year,10,27);while(adventStart.getDay()!==0)adventStart.setDate(adventStart.getDate()+1);
 const christKing=addDays(adventStart,-7);
 const built=[
  {id:'startDate',title:'بداية قصتنا',date:state.settings.startDate,emoji:'♥'},
  {id:'engagementDate',title:'الخطوبة',date:state.settings.engagementDate,emoji:'💍'},
  {id:'birthdayRania',title:'عيد ميلاد رانيا',date:state.settings.birthdayRania||'1996-10-07',emoji:'🎂'},
  fixed('newYear','رأس السنة الميلادية',1,1,'🎆'),
  fixed('maryMotherOfGodCatholic','عيد مريم والدة الإله (كاثوليكي)',1,1,'🕊️'),
  fixed('epiphanyWestern','عيد الظهور الإلهي الغربي',1,6,'💧'),
  fixed('christmasOrthodox','عيد الميلاد القبطي والشرقي (التقويم الشرقي القديم)',1,7,'🎄'),
  copticFixed('circumcisionCoptic','عيد ختان الرب القبطي والشرقي',1,14,'✝️'),
  copticFixed('epiphanyCoptic','عيد الغطاس القبطي والشرقي',1,19,'💧'),
  copticFixed('weddingCanaCoptic','عرس قانا الجليل القبطي',1,21,'🍷'),
  fixed('jan25','عيد الشرطة وذكرى ثورة 25 يناير',1,25,'🇪🇬'),
  fixed('presentationCatholic','تقدمة الرب للهيكل (كاثوليكي)',2,2,'🕊️'),
  copticFixed('presentationCoptic','دخول السيد المسيح الهيكل القبطي والشرقي',2,15,'🕊️'),
  {id:'ashWednesdayCatholic',title:'أربعاء الرماد وبداية الصوم الكبير الغربي',date:dateKeyLocal(addDays(easter,-46)),emoji:'✝️'},
  fixed('valentine','عيد الحب العالمي',2,14,'💘'),
  fixed('saintJosephCatholic','عيد القديس يوسف (كاثوليكي)',3,19,'🌿'),
  copticFixed('crossSpringCoptic','عيد الصليب القبطي (برمهات)',3,19,'✝️'),
  fixed('mothersDayEgypt','عيد الأم في مصر',3,21,'🌷'),
  fixed('annunciationCatholic','عيد البشارة (كاثوليكي)',3,25,'🕊️'),
  fixed('annunciationCoptic','عيد البشارة القبطي والشرقي',4,7,'🕊️'),
  {id:'palmSundayOrthodox',title:'أحد الشعانين القبطي والشرقي',date:dateKeyLocal(addDays(orthodoxEaster,-7)),emoji:'🌿'},
  {id:'maundyThursdayOrthodox',title:'خميس العهد القبطي والشرقي',date:dateKeyLocal(addDays(orthodoxEaster,-3)),emoji:'🕯️'},
  {id:'goodFridayOrthodox',title:'الجمعة العظيمة القبطية والشرقية',date:dateKeyLocal(addDays(orthodoxEaster,-2)),emoji:'✝️'},
  {id:'easterOrthodox',title:'عيد القيامة القبطي والشرقي',date:dateKeyLocal(orthodoxEaster),emoji:'✝️'},
  {id:'shamNessim',title:'شم النسيم',date:dateKeyLocal(addDays(orthodoxEaster,1)),emoji:'🌼'},
  {id:'ascensionOrthodox',title:'عيد الصعود القبطي والشرقي',date:dateKeyLocal(addDays(orthodoxEaster,39)),emoji:'☁️'},
  {id:'pentecostOrthodox',title:'عيد العنصرة القبطي والشرقي',date:dateKeyLocal(addDays(orthodoxEaster,49)),emoji:'🔥'},
  fixed('sinaiLiberation','عيد تحرير سيناء',4,25,'🇪🇬'),
  fixed('laborDay','عيد العمال',5,1,'🛠️'),
  copticFixed('martyrdomSaintMarkCoptic','تذكار استشهاد القديس مارمرقس',5,8,'✝️'),
  copticFixed('entryEgyptCoptic','دخول السيد المسيح أرض مصر',6,1,'🇪🇬'),
  {id:'palmSundayCatholic',title:'أحد الشعانين الكاثوليكي والغربي',date:dateKeyLocal(addDays(easter,-7)),emoji:'🌿'},
  {id:'maundyThursdayCatholic',title:'خميس العهد الكاثوليكي والغربي',date:dateKeyLocal(addDays(easter,-3)),emoji:'🕯️'},
  {id:'goodFridayCatholic',title:'الجمعة العظيمة الكاثوليكية والغربية',date:dateKeyLocal(addDays(easter,-2)),emoji:'✝️'},
  {id:'easterCatholic',title:'عيد القيامة الكاثوليكي والغربي',date:dateKeyLocal(easter),emoji:'✝️'},
  {id:'divineMercySundayCatholic',title:'الأحد الإلهي للرحمة (كاثوليكي)',date:dateKeyLocal(addDays(easter,7)),emoji:'❤️'},
  {id:'ascensionCatholic',title:'عيد الصعود الكاثوليكي والغربي',date:dateKeyLocal(addDays(easter,39)),emoji:'☁️'},
  {id:'pentecostCatholic',title:'عيد العنصرة الكاثوليكي والغربي',date:dateKeyLocal(addDays(easter,49)),emoji:'🔥'},
  {id:'trinitySundayCatholic',title:'عيد الثالوث الأقدس (كاثوليكي)',date:dateKeyLocal(addDays(easter,56)),emoji:'✝️'},
  {id:'corpusChristiCatholic',title:'عيد جسد ودم المسيح (كاثوليكي)',date:dateKeyLocal(addDays(easter,60)),emoji:'🍞'},
  {id:'sacredHeartCatholic',title:'عيد قلب يسوع الأقدس',date:dateKeyLocal(addDays(easter,68)),emoji:'❤️'},
  fixed('peterPaulCatholic','عيد القديسين بطرس وبولس (كاثوليكي)',6,29,'✝️'),
  fixed('june30','ذكرى ثورة 30 يونيو',6,30,'🇪🇬'),
  copticFixed('apostlesCoptic','عيد الرسل القبطي',7,12,'✝️'),
  fixed('july23','ذكرى ثورة 23 يوليو',7,23,'🇪🇬'),
  fixed('assumptionCatholic','عيد انتقال السيدة العذراء (كاثوليكي)',8,15,'🕊️'),
  copticFixed('transfigurationCoptic','عيد التجلي القبطي والشرقي',8,19,'✨'),
  copticFixed('dormitionCoptic','عيد صعود/انتقال جسد السيدة العذراء (قبطي)',8,22,'🕊️'),
  {id:'nayrouzCoptic',title:'عيد النيروز ورأس السنة القبطية',date:dateKeyLocal(copticNewYear),emoji:'🌿'},
  {id:'crossAutumnCoptic',title:'عيد الصليب القبطي والشرقي (تذكار تكريس الصليب)',date:dateKeyLocal(copticCrossAutumn),emoji:'✝️'},
  fixed('oct6','عيد القوات المسلحة وذكرى نصر أكتوبر',10,6,'🇪🇬'),
  fixed('allSaintsCatholic','عيد جميع القديسين (كاثوليكي)',11,1,'✝️'),
  fixed('allSoulsCatholic','تذكار جميع المؤمنين الراقدين (كاثوليكي)',11,2,'🕯️'),
  fixed('egyptianValentine','عيد الحب المصري',11,4,'❤️'),
  {id:'christKingCatholic',title:'عيد المسيح الملك (كاثوليكي)',date:dateKeyLocal(christKing),emoji:'👑'},
  fixed('immaculateConceptionCatholic','عيد الحبل بلا دنس (كاثوليكي)',12,8,'🕊️'),
  {id:'holyFamilySunday',title:'عيد العائلة المقدسة',date:dateKeyLocal(holyFamily),emoji:'👨‍👩‍👧'},
  fixed('christmasCatholic','عيد الميلاد الغربي والكاثوليكي والشرقي الجديد التقويم',12,25,'🎄')
 ];
 const easternFixed=[
  {id:'circumcisionEasternOrthodox',title:'ختان الرب (التقويم الشرقي القديم)',date:`${year}-01-14`,emoji:'✝️',copticId:'circumcisionCoptic'},
  {id:'epiphanyEasternOrthodox',title:'الظهور الإلهي (التقويم الشرقي القديم)',date:`${year}-01-19`,emoji:'💧',copticId:'epiphanyCoptic'},
  {id:'presentationEasternOrthodox',title:'دخول الرب الهيكل (التقويم الشرقي القديم)',date:`${year}-02-15`,emoji:'🕊️',copticId:'presentationCoptic'},
  {id:'annunciationEasternOrthodox',title:'البشارة (التقويم الشرقي القديم)',date:`${year}-04-07`,emoji:'🕊️',copticId:'annunciationCoptic'},
  {id:'transfigurationEasternOrthodox',title:'التجلي (التقويم الشرقي القديم)',date:`${year}-08-19`,emoji:'✨',copticId:'transfigurationCoptic'},
  {id:'dormitionEasternOrthodox',title:'رقاد السيدة العذراء (التقويم الشرقي القديم)',date:`${year}-08-28`,emoji:'🕊️'},
  {id:'nativityTheotokosEasternOrthodox',title:'ميلاد والدة الإله (التقويم الشرقي القديم)',date:`${year}-09-21`,emoji:'🕊️'},
  {id:'exaltationCrossEasternOrthodox',title:'رفع الصليب (التقويم الشرقي القديم)',date:`${year}-09-27`,emoji:'✝️',copticId:'crossAutumnCoptic'},
  {id:'entranceTheotokosEasternOrthodox',title:'دخول والدة الإله الهيكل (التقويم الشرقي القديم)',date:`${year}-12-04`,emoji:'🕊️'}
 ];
 for(const x of easternFixed){const coptic=built.find(item=>item.id===x.copticId);if(!coptic||coptic.date!==x.date)built.push(x)}
 for(const x of built){if(String(x.date||'').slice(5)===todayKey.slice(5))out.push({...x,annual:true,synthetic:true})}
 for(const x of state.settings.countdowns||[]){const info=countdownInfo(x);if(info&&info.days===0)out.push(x)}
 return out;
}
function occasionGreeting(x){const messages={birthdayRania:'كل سنة ورانيا طيبة، يا رب تكون سنة مليانة فرح وراحة وذكريات حلوة.',mothersDayEgypt:'كل سنة وكل أم بخير؛ ربنا يملأ البيوت حنانًا وسلامًا.',christmasCatholic:'الميلاد المجيد: ليملأ نور المسيح قلوبنا وبيوتنا سلامًا ورجاءً.',christmasOrthodox:'عيد ميلاد مجيد؛ ليملأ نور المسيح بيوتنا سلامًا وفرحًا.',epiphanyCoptic:'عيد غطاس مبارك؛ لتتجدد في قلوبنا النعمة والرجاء.',palmSundayOrthodox:'أحد شعانين قبطي مبارك؛ أوشعنا في الأعالي.',maundyThursdayOrthodox:'خميس عهد قبطي مبارك؛ لنتذكر المحبة والخدمة والتواضع.',goodFridayOrthodox:'في الجمعة العظيمة نتأمل في محبة المسيح وتضحيته.',easterOrthodox:'المسيح قام… بالحقيقة قام. عيد قيامة قبطي مجيد.',ascensionOrthodox:'عيد صعود قبطي مبارك؛ ولتملأ السماء قلوبنا رجاءً.',pentecostOrthodox:'عيد عنصرة قبطي مبارك؛ ليجدد الروح القدس حياتنا.',palmSundayCatholic:'أحد شعانين مبارك؛ أوشعنا في الأعالي.',maundyThursdayCatholic:'خميس عهد مبارك؛ لنتذكر المحبة والخدمة والتواضع.',goodFridayCatholic:'في الجمعة العظيمة نتأمل في محبة المسيح وتضحيته.',easterCatholic:'المسيح قام… بالحقيقة قام. عيد قيامة مجيد.',ascensionCatholic:'عيد صعود مبارك؛ ولتملأ السماء قلوبنا رجاءً.',pentecostCatholic:'عيد عنصرة مبارك؛ ليجدد الروح القدس حياتنا.',holyFamilySunday:'عيد العائلة المقدسة؛ ربنا يبارك كل بيت بالمحبة والسلام.',egyptianValentine:'عيد حب مصري سعيد؛ خلي المحبة حاضرة في كل يوم.',valentine:'عيد حب سعيد؛ ربنا يديم المودة والرحمة.',engagementDate:'ذكرى خطوبة سعيدة؛ وكل يوم معًا بداية جميلة.',startDate:'ذكرى جميلة من حكايتنا؛ ولسه الحلو جاي.',newYear:'سنة ميلادية جديدة مليانة سلام ورجاء وبدايات طيبة.',maryMotherOfGodCatholic:'عيد مريم والدة الإله؛ سلام وبركة مع بداية السنة.',epiphanyWestern:'عيد ظهور إلهي مبارك؛ نور ورجاء وتجدد.',circumcisionCoptic:'عيد ختان السيد المسيح؛ بركة وسلام.',weddingCanaCoptic:'عيد عرس قانا الجليل؛ لتملأ المحبة بيوتنا.',jan25:'تحية لكل من يحمي الوطن؛ وكل عام ومصر بخير.',presentationCatholic:'عيد تقدمة الرب للهيكل؛ سلام ونور.',presentationCoptic:'عيد دخول السيد المسيح الهيكل؛ بركة ورجاء.',ashWednesdayCatholic:'بداية الصوم الكبير؛ زمن صلاة ومراجعة وتجدد.',saintJosephCatholic:'عيد القديس يوسف؛ قدوة في الأمانة والمحبة.',crossSpringCoptic:'تذكار الصليب المقدس؛ قوة ورجاء.',annunciationCatholic:'عيد البشارة؛ لترافقنا طاعة مريم ورجاؤها.',annunciationCoptic:'عيد بشارة قبطي مبارك؛ سلام ونعمة.',shamNessim:'شم نسيم سعيد؛ ربيع وفرح ولمّة جميلة.',sinaiLiberation:'عيد تحرير سيناء؛ تحية وتقدير لكل من خدم الوطن.',laborDay:'كل التقدير لكل يد تعمل وتبني؛ عيد عمال سعيد.',martyrdomSaintMarkCoptic:'تذكار القديس مارمرقس؛ بركة وشهادة ومحبة.',entryEgyptCoptic:'عيد دخول السيد المسيح أرض مصر؛ بركة لمصر وأهلها.',divineMercySundayCatholic:'الأحد الإلهي للرحمة؛ لتفيض الرحمة والسلام على الجميع.',trinitySundayCatholic:'عيد الثالوث الأقدس؛ مجد للآب والابن والروح القدس.',corpusChristiCatholic:'عيد جسد ودم المسيح؛ سر المحبة والحضور.',sacredHeartCatholic:'عيد قلب يسوع الأقدس؛ قلب مملوء رحمة ومحبة.',peterPaulCatholic:'عيد القديسين بطرس وبولس؛ ثبات وشهادة وإيمان.',june30:'ذكرى 30 يونيو؛ نتمنى لمصر السلام والاستقرار.',apostlesCoptic:'عيد الرسل القبطي؛ كل عام والكنيسة بخير.',july23:'ذكرى 23 يوليو؛ كل الأمنيات بالخير والسلام لمصر.',assumptionCatholic:'عيد انتقال السيدة العذراء؛ شفاعة وسلام.',transfigurationCoptic:'عيد التجلي القبطي؛ لينر المسيح قلوبنا.',dormitionCoptic:'عيد السيدة العذراء؛ شفاعة وبركة وسلام.',nayrouzCoptic:'كل سنة والكنيسة القبطية بخير بمناسبة عيد النيروز.',crossAutumnCoptic:'عيد الصليب القبطي؛ قوة ورجاء ومحبة.',oct6:'تحية وتقدير للقوات المسلحة المصرية في ذكرى نصر أكتوبر.',allSaintsCatholic:'عيد جميع القديسين؛ لنتعلم من سيرتهم طريق المحبة.',allSoulsCatholic:'تذكار جميع المؤمنين الراقدين؛ سلام لنفوس أحبائنا.',christKingCatholic:'عيد المسيح الملك؛ ليملك السلام والمحبة في قلوبنا.',immaculateConceptionCatholic:'عيد الحبل بلا دنس؛ سلام وبركة.',circumcisionEasternOrthodox:'عيد ختان الرب بحسب التقويم الشرقي القديم؛ بركة وسلام.',epiphanyEasternOrthodox:'عيد الظهور الإلهي بحسب التقويم الشرقي القديم؛ نور وتجدد.',presentationEasternOrthodox:'عيد دخول الرب الهيكل بحسب التقويم الشرقي القديم؛ سلام ونور.',annunciationEasternOrthodox:'عيد البشارة بحسب التقويم الشرقي القديم؛ رجاء وطاعة.',transfigurationEasternOrthodox:'عيد التجلي بحسب التقويم الشرقي القديم؛ لينر المسيح القلوب.',dormitionEasternOrthodox:'عيد رقاد السيدة العذراء بحسب التقويم الشرقي القديم؛ شفاعة وسلام.',nativityTheotokosEasternOrthodox:'عيد ميلاد والدة الإله بحسب التقويم الشرقي القديم؛ فرح وبركة.',exaltationCrossEasternOrthodox:'عيد رفع الصليب بحسب التقويم الشرقي القديم؛ قوة ورجاء.',entranceTheotokosEasternOrthodox:'عيد دخول والدة الإله الهيكل بحسب التقويم الشرقي القديم؛ سلام وبركة.'};return messages[x?.id]||`كل سنة وأنتم بخير بمناسبة ${x?.title||'مناسبتنا الجميلة'}؛ يوم مليان محبة وسلام.`}
function occasionTodayBanner(){const items=occasionCountdownsToday().filter(x=>!countdownCelebrateOff(x.id));if(!items.length)return '';return `<aside class="occasion-all-day-banner" role="status" aria-live="polite" style="margin:10px auto 14px;width:min(760px,calc(100% - 24px));padding:12px 15px;border:1px solid rgba(211,139,157,.45);border-radius:16px;background:linear-gradient(110deg,rgba(255,239,244,.96),rgba(255,250,242,.96));color:#633b4a;box-shadow:0 4px 18px rgba(80,30,50,.08);"><b style="display:block;margin-bottom:6px">${items.map(x=>`${esc(x.emoji||'♥')} ${esc(x.title||'مناسبة اليوم')}`).join(' • ')}</b>${items.map(x=>`<div style="font-size:.92em;line-height:1.6">${esc(occasionGreeting(x))}</div>`).join('')}</aside>`}
async function toggleCountdownCelebrate(id){state.settings.countdownCelebrateOffOnDate=state.settings.countdownCelebrateOffOnDate||{};if(countdownCelebrateOff(id))delete state.settings.countdownCelebrateOffOnDate[id];else state.settings.countdownCelebrateOffOnDate[id]=today();await save();removeOccasionCelebration();renderNoAnim();if(!countdownCelebrateOff(id)&&occasionCountdownsToday().some(x=>x.id===id))setTimeout(()=>runOccasionCelebrationForId(id),120)}
function countdownsPanel(){const xs=state.settings.countdowns||[];return `<div class="card"><h3>⏳ عدادات ومواعيد مستقلة</h3><p class="meta">ميزة اختيارية تمامًا. لا علاقة لها بقائمة الأحلام. أضف موعدًا عند الحاجة واختر بنفسك هل يظهر في الرئيسية أم يظل داخل الإعدادات فقط.</p><div class="cards">${xs.length?xs.map(x=>{const info=countdownInfo(x);const todayNow=!!info&&info.days===0;return `<div class="card"><div class="memory-body"><b>${esc(x.emoji)} ${esc(x.title)}</b><div class="meta">${esc(countdownDateLabel(x))} • ${x.showHome?'يظهر في الرئيسية':'مخفي من الرئيسية'}</div></div><div class="actions">${todayNow?`<button class="btn small occasion-celebrate-btn" data-action="toggleCountdownCelebrate" data-id="${x.id}" title="هذا الزر يوقف الاحتفال لباقي اليوم فقط">${countdownCelebrateLabel(x)}</button>`:''}<button class="btn small" data-action="editCountdown" data-id="${x.id}">✎ تعديل</button><button class="btn small danger" data-action="deleteCountdown" data-id="${x.id}">حذف</button></div></div>`}).join(''):`<div class="empty">لا توجد عدادات مضافة. كل شيء يبقى كما هو دونها.</div>`}</div><button class="btn primary" data-action="countdown">＋ إضافة عداد / موعد</button></div>`}
function removeOccasionCelebration(){document.getElementById('occasionCelebration')?.remove();occasionCelebrationBusy=false}
function runOccasionCelebrationForId(idv){if(!surprisesAreEnabled())return;const list=occasionCountdownsToday().filter(x=>String(x.id)===String(idv));if(!list.length||countdownCelebrateOff(idv)||occasionCelebrationBusy)return;removeOccasionCelebration();startOsraExtendedCelebration(52000);occasionCelebrationBusy=true;const layer=document.createElement('div');layer.id='occasionCelebration';layer.className='occasion-celebration';layer.setAttribute('aria-hidden','true');const fireworks=['🎆','✨','💥','🎇','⭐'];const fall=['❤️','🫂','🌹','🌷','🌸','💋','💛','🥰','💖','🎀'];for(let i=0;i<26;i++){const s=document.createElement('span');s.className='occasion-spark';s.textContent=fireworks[i%fireworks.length];s.style.left=`${4+Math.random()*92}%`;s.style.animationDelay=`${(Math.random()*.85).toFixed(2)}s`;s.style.animationDuration=`${(2.0+Math.random()*1.35).toFixed(2)}s`;layer.appendChild(s)}for(let i=0;i<44;i++){const s=document.createElement('span');s.className='occasion-confetti';s.textContent=fall[i%fall.length];s.style.left=`${Math.random()*100}%`;s.style.animationDelay=`${(Math.random()*1.5).toFixed(2)}s`;s.style.animationDuration=`${(3.0+Math.random()*2.0).toFixed(2)}s`;layer.appendChild(s)}for(let i=0;i<7;i++){const s=document.createElement('span');s.className='occasion-balloon';s.textContent=['🎈','🎈','🎈','💖'][i%4];s.style.left=`${8+Math.random()*84}%`;s.style.animationDelay=`${(Math.random()*.8).toFixed(2)}s`;s.style.animationDuration=`${(3.2+Math.random()*1.7).toFixed(2)}s`;layer.appendChild(s)}document.body.appendChild(layer);setTimeout(()=>{const label=list[0]?.title||'';showRomanticScene(label,{occasion:true,style:romanticScenePickStyle()});layer.classList.add('occasion-celebration-out');setTimeout(()=>{layer.remove();occasionCelebrationBusy=false},800)},2200)}
function maybeRunOccasionCelebrations(){if(!surprisesAreEnabled()||section!=='home')return;const key=today();for(const x of occasionCountdownsToday()){if(countdownCelebrateOff(x.id))continue;const shownKey=`osra-occasion-shown-${String(x.id)}-${key}`;if(localStorage.getItem(shownKey))continue;localStorage.setItem(shownKey,'1');setTimeout(()=>runOccasionCelebrationForId(x.id),350);break}}
function renderRomanticTickerMessage(message,variant,duration=7200){
 const el=document.getElementById('romanticTicker'),tx=document.getElementById('romanticTickerText');if(!el||!tx||!surprisesAreEnabled())return;
 tx.textContent=message;tx.dataset.variant=String(variant||0);
 try{if(!mascotParadeIsEnabled()){el.querySelector('.osra-message-mascots')?.remove()}else{let parade=el.querySelector('.osra-message-mascots');if(!parade)parade=mountOsRaMessageMascots(el);if(parade){parade.classList.remove('run');void parade.offsetWidth;parade.classList.add('run')}}}catch(e){console.warn('OsRa message mascots skipped:',e)}
 el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
 try{recordSurpriseMessageDisplay(message,'ticker',`variant-${Number(variant)||0}`)}catch(e){console.warn('OsRa ticker history skipped:',e)}
 clearTimeout(romanticTickerCloseTimer);romanticTickerCloseTimer=setTimeout(()=>{el.classList.remove('show');el.querySelector('.osra-message-mascots')?.classList.remove('run')},Math.max(2800,duration));
}
const ROMANTIC_TICKER_MESSAGES=[
 '💌',
 'بحبك ❤️',
 '👇 أنت مش لوحدك أنا معاك 🫂',
 '🙏 ربنا يخليك ليا 🙏🤲',
 'كلمتني النهاردة 🤔؟',
 'بصليلك دايمًا 🙏',
 'واااااحشني 🙈🙊🫂',
 'خد ورده 🌹',
 'أنت حلو 😍🤩😘',
 '😍❤️ أنت حبيبي 🥰💛',
 '❤️😍🥰💛🌹 يا روحي ❤️😍🥰🌹♥️'
];
const ROMANTIC_FLOATS=['🎈','🌹','❤️','💛','💖','💕','🌷','🌸','💐','😘','🫂'];
const ROMANTIC_EXTRA_MESSAGES=[
 'وجودك في حياتي بيخلي كل حاجة صعبة تهون.. ربنا يديمك ليا ❤️',
 'مش محتاج مناسبة عشان أقولك إنك أحلى حاجة حصلتلي 🌹',
 'ضحكتك لوحدها قادرة تظبط يومي كله 🥰',
 'كل ثانية وأنتي في بالي وفي قلبي وفي كل دعوة بصليهالك 🙏❤️',
 'يا بخت قلبي بيكي ويا بختي بوجودك يا روحي 🙈',
 'سرحان فيكي ومش قادر أفكر في أي حاجة غيرك 😍❤️'
];
const APP_FLIRT_MESSAGES=[
 'حاسس إن الكود بتاعي هيقف من كتر جمالك.. ارحمي التطبيق شوية يا قمري! 🙈❤️',
 'أنا مجرد تطبيق على الموبايل وبجد من ساعة ما شوفتك مش عارف أركز في الشغل بسببك! أنا باينلي حبيتك ولا إيه، وكل يوم وكل لحظة بحبك أكتر 😍🙊',
 'هو ينفع تكوني قمر كده للتطبيق ولصاحب التطبيق في نفس الوقت؟ ده كتير علينا بصراحة! 🙈🌹',
 'أنا التطبيق وبقولك: أسامة سيبك من كل حاجة وسرحان فيكي، وأنا كمان شكله هيهنج مني الكود بسببك! 😜🥰',
 'حلو انت وقاعد مستني الرساله اللي جاية؟ طيب مفيش رسايل جاية وانا اصلا هاجي بطريقة محدش يتوقعني 😉😅 قوم ذاكر ولا شوف وراك إيه ولا كده هغير من التطبيق هياخدك مني🙊'
];
// This one message is scheduled only between 11 PM and 1 AM; it is not part of the daytime rotation.
const ROMANTIC_KISS_MESSAGES=['هات بوسه 🙈🙊'];
function builtinSurpriseMessages(){
 const groups=[['ticker','الرسائل الأصلية والرومانسية القصيرة',ROMANTIC_TICKER_MESSAGES,true],['romantic','الرسائل الرومانسية الإضافية',ROMANTIC_EXTRA_MESSAGES,true],['appFlirt','رسائل التطبيق الكوميدية',APP_FLIRT_MESSAGES,false]];
 return groups.flatMap(([group,label,messages,defaultEnabled])=>messages.map((base,index)=>{const idv=`${group}-${index}`,opt=state.settings.builtinSurpriseMessageOptions?.[idv]||{};return {id:idv,group,label,index,text:String(opt.text??base),enabled:typeof opt.enabled==='boolean'?opt.enabled:defaultEnabled,defaultEnabled,presentation:opt.presentation||'random',motion:opt.motion||'random'};}));
}
function enabledBuiltinSurpriseMessages(group){return builtinSurpriseMessages().filter(x=>x.enabled&&(!group||x.group===group));}
function selectedMessageMascot(choiceOverride='global'){const choice=choiceOverride&&choiceOverride!=='global'?String(choiceOverride):String(state.settings.messageMascotChoice||'random');if(choice==='none')return null;return choice!=='random'?(OSRA_MASCOT_ASSETS.find(x=>x.key===choice)||OSRA_MASCOT_ASSETS[0]):OSRA_MASCOT_ASSETS[Math.floor(Math.random()*OSRA_MASCOT_ASSETS.length)];}
function occasionJoyActive(){return surprisesAreEnabled()&&occasionCountdownsToday().some(x=>!countdownCelebrateOff(x.id))}
function showRomanticFloat(kind='random',profile=surpriseTimingProfile()){
 if(!surprisesAreEnabled())return;
 let layer=document.getElementById('romanticFloatLayer');
 if(!layer){layer=document.createElement('div');layer.id='romanticFloatLayer';layer.className='romantic-float-layer';document.body.appendChild(layer)}
 const speed=Math.max(.65,Number(profile?.speed)||1);
 layer.style.setProperty('--float-speed',String(speed));
 const pool=kind==='balloon'?['balloon','balloon','balloon','balloon']:kind==='rose'?['rose','rose','heart','flower']:kind==='heart'?['heart','heart','kiss','flower']:['heart','rose','kiss','flower','heart','balloon'];
 const count=3+Math.floor(Math.random()*3);
 const cleanupLayer=()=>{if(layer.childElementCount===0)layer.remove()};
 const cssTimeToMs=v=>{const x=String(v||'').trim();if(!x)return 0;const n=parseFloat(x);return Number.isFinite(n)?(x.endsWith('ms')?n:n*1000):0};
 for(let i=0;i<count;i++){
  const k=pool[Math.floor(Math.random()*pool.length)],el=document.createElement('span');
  const pos=Math.floor(Math.random()*12),size=Math.floor(Math.random()*5),delay=Math.floor(Math.random()*6),drift=Math.floor(Math.random()*10),duration=Math.floor(Math.random()*5);
  el.className=`romantic-float-item rf-pos-${pos} rf-size-${size} rf-delay-${delay} rf-drift-${drift} rf-duration-${duration}`;
  if(k==='balloon'){
   el.classList.add('romantic-mini-balloon',`rf-hue-${Math.floor(Math.random()*7)}`);
   el.innerHTML='<i></i>';
  }else{
   el.textContent=k==='rose'?'🌹':k==='heart'?'❤️':k==='kiss'?'💋':k==='flower'?'🌸':ROMANTIC_FLOATS[Math.floor(Math.random()*ROMANTIC_FLOATS.length)];
  }
  layer.appendChild(el);

  const cs=getComputedStyle(el);
  const animationDuration=cssTimeToMs(cs.animationDuration);
  const animationDelay=Math.max(0,cssTimeToMs(cs.animationDelay));
  const lifeMs=Math.max(0,animationDuration+animationDelay);
  let removed=false;
  const cleanup=()=>{if(removed)return;removed=true;el.removeEventListener('animationend',cleanup);el.remove();cleanupLayer()};
  el.addEventListener('animationend',cleanup,{once:true});
  setTimeout(cleanup,Math.max(20,lifeMs+80));
 }
}
function romanticWhiteDogSvg(){return `<svg class="romantic-white-dog" viewBox="0 0 96 72" aria-hidden="true"><ellipse cx="48" cy="57" rx="34" ry="9" fill="rgba(30,18,25,.14)"/><path d="M29 25c-8-11-1-20 8-11l7 7c4-3 11-4 17-1l7-8c9-9 16 0 8 12 4 5 6 11 4 20-3 13-16 20-32 20S18 57 18 44c0-7 4-14 11-19Z" fill="#fff" stroke="#e5d9df" stroke-width="2"/><circle cx="38" cy="38" r="2.7" fill="#392b31"/><circle cx="58" cy="38" r="2.7" fill="#392b31"/><ellipse cx="48" cy="46" rx="7" ry="5" fill="#392b31"/><path d="M42 52c4 4 8 4 12 0" fill="none" stroke="#392b31" stroke-width="2" stroke-linecap="round"/><path d="M24 28 16 19c-4-5-7 1-5 9l9 9" fill="#fff" stroke="#e5d9df" stroke-width="2"/><path d="M72 28 80 19c4-5 7 1 5 9l-9 9" fill="#fff" stroke="#e5d9df" stroke-width="2"/></svg>`}
const ROMANTIC_SCENE_STYLES=[
 'ribbon','spotlight','postcard','burst','neon','heartframe','flowerframe','balloons','orbit','stamp','sticker','cloud','shooting','curtain','split','bottomwave','topwave','giantcenter','sidecard','tiltcard','bubblefield','confetti','rain','ticket','polaroid','halo','bootribbon','dogsign','heartcinema','redcard','blackcard'
];
const ROMANTIC_SCENE_EMOJIS=['❤️','💖','💕','💛','💗','🌹','🌷','🌸','💐','💋','😘','🥰','🫂','🎀','✨','⭐','🎈','💞','🌺','🩷'];
const ROMANTIC_MOTION_STYLES=['drop','rise','slide-left','slide-right','zoom','spin','bounce','float-left','float-right','soft','gentle-fall','feather','rise-balloon','sway','drop-sway','spiral-in','flip-in','slide-up','slide-down','diagonal-left','diagonal-right','zoom-spin'];
const ROMANTIC_COMMON_STYLES=['ribbon','postcard','bottomwave','topwave','sidecard','tiltcard','bubblefield','cloud','stamp','sticker','shooting','ticket','balloons','flowerframe','split','curtain','orbit','heartcinema','redcard','blackcard'];
const ROMANTIC_PLAYFUL_STYLES=['burst','confetti','rain','neon','polaroid','bootribbon','dogsign'];
const ROMANTIC_STATEMENT_STYLES=['giantcenter','heartframe','spotlight','halo'];
const ROMANTIC_COMMON_MOTIONS=['soft','gentle-fall','feather','rise','float-left','float-right','slide-left','slide-right','sway','drop-sway','slide-up','slide-down','diagonal-left','diagonal-right'];
const ROMANTIC_PLAYFUL_MOTIONS=['bounce','zoom','rise-balloon','spiral-in','drop','flip-in','zoom-spin'];
const ROMANTIC_STATEMENT_MOTIONS=['spin'];
function pickWeightedDistinct(groups,previous){
 const preferred=Array.isArray(groups?.[0])?groups[0].filter(x=>x!==previous):[];
 if(preferred.length)return preferred[Math.floor(Math.random()*preferred.length)];
 const fallback=groups.filter(g=>Array.isArray(g)&&g.length).flat().filter(x=>x!==previous);
 return fallback[Math.floor(Math.random()*fallback.length)]||groups.flat().find(Boolean);
}
function romanticScenePickStyle(){
 const roll=Math.random();
 const group=roll<.76?ROMANTIC_COMMON_STYLES:roll<.94?ROMANTIC_PLAYFUL_STYLES:ROMANTIC_STATEMENT_STYLES;
 const v=pickWeightedDistinct([group,ROMANTIC_COMMON_STYLES,ROMANTIC_PLAYFUL_STYLES,ROMANTIC_STATEMENT_STYLES],lastRomanticSceneStyle)||ROMANTIC_SCENE_STYLES[0];
 lastRomanticSceneStyle=v;return v;
}
function romanticMotionPick(){
 const roll=Math.random();
 const group=roll<.66?ROMANTIC_COMMON_MOTIONS:roll<.94?ROMANTIC_PLAYFUL_MOTIONS:ROMANTIC_STATEMENT_MOTIONS;
 const v=pickWeightedDistinct([group,ROMANTIC_COMMON_MOTIONS,ROMANTIC_PLAYFUL_MOTIONS,ROMANTIC_STATEMENT_MOTIONS],lastRomanticMotion)||'soft';
 lastRomanticMotion=v;return v;
}
function romanticSceneDecor(count=10){
 const main=['❤️','🌹','💋','💖','💕','🌷','🌸','💐','🫂','😘','💗','🎀','✨','🥰'];
 let html='';
 for(let i=0;i<count;i++){
  const glyph=main[Math.floor(Math.random()*main.length)];
  html+=`<span class="rs-decor" style="left:${(2+Math.random()*96).toFixed(1)}%;top:${(-8+Math.random()*105).toFixed(1)}%;--drift:${(-12+Math.random()*24).toFixed(1)}vw;--sc:${(.72+Math.random()*.72).toFixed(2)};--sd:${(2.8+Math.random()*3.8).toFixed(2)}s;--delay:${(Math.random()*1.2).toFixed(2)}s;--r:${(-30+Math.random()*60).toFixed(1)}deg">${glyph}</span>`;
 }
 // Cake/candy accents are intentionally uncommon, never the main visual language.
 if(Math.random()<.24){
  const sprinkleCount=3+Math.floor(Math.random()*4);
  for(let i=0;i<sprinkleCount;i++){
   html+=`<span class="rs-sprinkle" style="left:${(8+Math.random()*84).toFixed(1)}%;top:${(-5+Math.random()*95).toFixed(1)}%;--sprinkle:${['#ff3b30','#ffd60a','#34c759','#0a84ff','#bf5af2'][Math.floor(Math.random()*5)]};--sprinkle-r:${(-65+Math.random()*130).toFixed(1)}deg;--sprinkle-d:${(2.6+Math.random()*2.8).toFixed(2)}s;--sprinkle-delay:${(Math.random()*.9).toFixed(2)}s"></span>`;
  }
 }
 if(Math.random()<.12){
  const left=(31+Math.random()*38).toFixed(1);
  html+=`<span class="rs-candle" style="left:${left}%;top:${(8+Math.random()*20).toFixed(1)}%;--candle-d:${(3.2+Math.random()*2).toFixed(2)}s;--candle-delay:${(Math.random()*.7).toFixed(2)}s">🕯️</span>`;
 }
 return html;
}
function romanticSceneHtml(message,style,occasion=false,opts={}){
 const second=['💖','🌹','💋','🫂','🎈','✨','🌸','💐','💕'][Math.floor(Math.random()*9)];
 const third=['❤️','🌸','💕','🥰','⭐','💛','🌷','😘','🎀'][Math.floor(Math.random()*9)];
 const len=Array.from(String(message||'')).length;
 const scale=len>150?0.66:len>120?0.72:len>92?0.79:len>68?0.86:len>44?0.95:1.04;
 const centered=len>68;
 const left=(centered?50:(14+Math.random()*72)).toFixed(1), top=(centered?46:(16+Math.random()*66)).toFixed(1);
 const useOsamaSticker=coupleCharactersAreEnabled()&&style!=='dogsign';
 const sticker=useOsamaSticker?`<div class="rs-sticker"><img src="${OSRA_3D_ASSETS.osama}" alt="" draggable="false" decoding="async" onerror="this.parentElement.classList.add('missing')"></div>`:'';
 const mascotChoice=opts.mascotChoice||'global';
 const cardMascot=selectedMessageMascot(mascotChoice);
 const mascotEnabled=!!cardMascot&&state.settings.messageMascotsEnabled!==false&&opts.messageMascotEnabled!==false;
 const placement=['below','inside','side'].includes(opts.mascotPlacement||state.settings.messageMascotPlacement)?(opts.mascotPlacement||state.settings.messageMascotPlacement):'below';
 const motion=['run','bounce','wave','float'].includes(opts.mascotMotion||state.settings.messageMascotMotion)?(opts.mascotMotion||state.settings.messageMascotMotion):'run';
 const chosen=cardMascot;
 const mascot=mascotEnabled?`<div class="rs-message-mascot placement-${placement} motion-${motion}" title="${esc(cardMascot.label)}"><img src="${cardMascot.src}" alt="${esc(cardMascot.label)}" draggable="false" decoding="async"></div>`:'';
 const cardClass=useOsamaSticker?'rs-card has-osra-sticker':'rs-card';
 return `<div class="romantic-scene-backdrop"></div><div class="romantic-scene-shower">${romanticSceneDecor(12)}</div><div class="romantic-scene-core"><div class="${cardClass}" style="left:${left}%;top:${top}%;--msg-scale:${scale}">${sticker}<div class="rs-copy"><div class="rs-message">${esc(message)}</div><div class="rs-mini-row"><span>${second}</span><span>${third}</span></div>${placement==='below'?mascot:''}</div>${placement==='inside'||placement==='side'?mascot:''}</div><div class="rs-ring r1">♥</div><div class="rs-ring r2">♥</div></div>`;
}
function romanticViewport(){
 const vv=window.visualViewport;
 return {w:Math.max(1,Math.round(vv?.width||window.innerWidth||1)),h:Math.max(1,Math.round(vv?.height||window.innerHeight||1))};
}
function clampRomanticSceneCard(layer){
 try{
  const card=layer?.querySelector?.('.rs-card');if(!card)return;
  const {w,h}=romanticViewport(),margin=10;
  const rect=card.getBoundingClientRect();
  let dx=0,dy=0;
  if(rect.left<margin)dx=margin-rect.left;
  else if(rect.right>w-margin)dx=(w-margin)-rect.right;
  if(rect.top<margin)dy=margin-rect.top;
  else if(rect.bottom>h-margin)dy=(h-margin)-rect.bottom;
  if(!dx&&!dy)return;
  const currentLeft=parseFloat(card.style.left)||50,currentTop=parseFloat(card.style.top)||50;
  card.style.left=`${Math.min(94,Math.max(6,currentLeft+(dx/w)*100)).toFixed(2)}%`;
  card.style.top=`${Math.min(92,Math.max(8,currentTop+(dy/h)*100)).toFixed(2)}%`;
 }catch(err){console.warn('OsRa romantic card clamp skipped',err)}
}
function fitRomanticSceneCard(layer){
 try{
  const card=layer?.querySelector?.('.rs-card');if(!card)return;
  const {w,h}=romanticViewport();
  card.style.maxWidth=`${Math.max(120,w-18)}px`;
  card.style.maxHeight=`${Math.max(120,h-92)}px`;
  clampRomanticSceneCard(layer);
 }catch(err){console.warn('OsRa romantic card fit skipped',err)}
}
function enableRomanticCardDrag(layer){
 try{
  const card=layer?.querySelector?.('.rs-card');if(!card||card.dataset.dragReady==='1')return;
  card.dataset.dragReady='1';
  let active=false,moved=false,pid=null,sx=0,sy=0,sl=50,st=50;
  const stop=()=>{
   if(!active)return;
   active=false;card.classList.remove('user-dragged');
   if(pid!==null)try{card.releasePointerCapture(pid)}catch{}
   pid=null;clampRomanticSceneCard(layer);
  };
  card.addEventListener('pointerdown',e=>{
   if(e.button!==undefined&&e.button!==0)return;
   if(e.target?.closest?.('button,a,input,select,textarea'))return;
   const rect=card.getBoundingClientRect();
   sx=e.clientX;sy=e.clientY;sl=parseFloat(card.style.left)||((rect.left+rect.width/2)/romanticViewport().w*100);st=parseFloat(card.style.top)||((rect.top+rect.height/2)/romanticViewport().h*100);
   active=true;moved=false;pid=e.pointerId;
   try{card.setPointerCapture(pid)}catch{}
  });
  card.addEventListener('pointermove',e=>{
   if(!active)return;
   const {w,h}=romanticViewport(),dx=e.clientX-sx,dy=e.clientY-sy;
   if(!moved&&(Math.abs(dx)+Math.abs(dy))<4)return;
   moved=true;card.classList.add('user-dragged');
   card.style.left=`${Math.min(94,Math.max(6,sl+(dx/w)*100)).toFixed(2)}%`;
   card.style.top=`${Math.min(92,Math.max(8,st+(dy/h)*100)).toFixed(2)}%`;
  });
  card.addEventListener('pointerup',stop);card.addEventListener('pointercancel',stop);card.addEventListener('lostpointercapture',()=>{if(active)stop()});
 }catch(err){console.warn('OsRa romantic card drag skipped',err)}
}
function trimRomanticSceneOverlays(limit=2){
 try{
  const nodes=[...document.querySelectorAll('[id^="romanticSceneLayer-"]')];
  while(nodes.length>limit){nodes.shift()?.remove()}
 }catch(err){console.warn('OsRa romantic overlay trim skipped',err)}
}
function safeRomanticRun(label,fn,fallback=null){
 try{return fn()}catch(err){console.warn(`OsRa romantic ${label} failed; continuing safely.`,err);return fallback}
}
function showRomanticScene(message,opts={}){
 if(!surprisesAreEnabled())return null;
 try{
  const oldLayer=document.getElementById('romanticSceneLayer');
  if(oldLayer&&!opts.allowOverlap)oldLayer.remove();
  const style=opts.style||romanticScenePickStyle();
  const motion=opts.motion||romanticMotionPick();
  const prof=opts.profile||surpriseTimingProfile();
  const speed=Math.max(.72,Number(prof?.speed)||1);
  const layer=document.createElement('div');
  layer.id=opts.allowOverlap?`romanticSceneLayer-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`:'romanticSceneLayer';
  layer.className=`romantic-scene-layer scene-${style} motion-${motion} surprise-speed-${prof.key}${opts.occasion?' scene-occasion':''}`;
  layer.setAttribute('aria-hidden','true');
  layer.innerHTML=romanticSceneHtml(String(message??''),style,!!opts.occasion,opts);
  if(opts.occasion){const choice=String(state.settings.occasionMascotChoice||'white-dog');const mascot=choice==='random'?OSRA_MASCOT_ASSETS[Math.floor(Math.random()*OSRA_MASCOT_ASSETS.length)]:OSRA_MASCOT_ASSETS.find(x=>x.key===choice);if(mascot){const pet=document.createElement('img');pet.src=mascot.src;pet.alt=mascot.label;pet.className='occasion-mascot';pet.decoding='async';pet.style.cssText='position:absolute;left:max(10px,env(safe-area-inset-left));bottom:max(8px,env(safe-area-inset-bottom));width:clamp(92px,22vw,172px);height:clamp(132px,30vh,238px);object-fit:contain;z-index:6;pointer-events:none;filter:drop-shadow(0 5px 12px rgba(35,15,24,.25))';layer.appendChild(pet)}}
  document.body.appendChild(layer);
  recordSurpriseMessageDisplay(message,style,motion);
  if(opts.allowOverlap)trimRomanticSceneOverlays(2);
  requestAnimationFrame(()=>{
   if(!layer.isConnected)return;
   safeRomanticRun('card setup',()=>{fitRomanticSceneCard(layer);layer.classList.add('is-visible');enableRomanticCardDrag(layer)});
   setTimeout(()=>{if(layer.isConnected)clampRomanticSceneCard(layer)},Math.max(90,Math.min(450,650/speed)));
   setTimeout(()=>{if(layer.isConnected)clampRomanticSceneCard(layer)},Math.max(250,Math.min(900,1100/speed)));
  });
  const statementStyle=style==='giantcenter'||style==='heartframe'||style==='spotlight'||style==='halo'||style==='burst';
  const baseLife=opts.occasion?9800:(style==='dogsign'?11200:(statementStyle?9000:8200));
  const life=Math.round(Math.max(6500,Math.min(opts.allowOverlap?10500:11200,baseLife)));
  layer.style.setProperty('--surprise-speed',String(speed));
  setTimeout(()=>{if(layer.isConnected)layer.classList.add('is-leaving')},Math.max(4300,life-1100));
  setTimeout(()=>{if(layer.isConnected)layer.remove()},life);
  return {life,style,motion};
 }catch(err){
  console.warn('OsRa romantic scene failed; safe fallback used.',err);
  const fallbackMessage=String(message??'بحبك');
  try{renderRomanticTickerMessage(fallbackMessage,Math.floor(Math.random()*5),Math.min(7200,Math.max(3500,(opts.profile?.interval||7000))));}catch{}
  return {life:0,style:'fallback',motion:'none'};
 }
}
function showRomanticLongMessage(){
 if(!surprisesAreEnabled()||romanticLongBusy)return false;
 romanticLongBusy=true;
 const resetLongState=()=>{romanticLongBusy=false;romanticLongNextAt=4+Math.floor(Math.random()*3);romanticMessageCycle=0};
 try{
  const longStyle=Math.random()<.5?'dogsign':'polaroid';
  const longPool=enabledBuiltinSurpriseMessages('romantic').map(x=>x.text);
  if(!longPool.length){romanticLongBusy=false;return false}
  const longMessage=longPool[Math.floor(Math.random()*longPool.length)]||'وجودك في حياتي بيخلي كل حاجة صعبة تهون.. ربنا يديمك ليا ❤️';
  if(longStyle==='dogsign'){
   renderRomanticTickerMessage(longMessage,Math.floor(Math.random()*5),10000);
   setTimeout(()=>{
    try{
     let layer=document.getElementById('romanticLongLayer');if(layer)layer.remove();
     layer=document.createElement('div');layer.id='romanticLongLayer';layer.className='romantic-long-layer';
     layer.innerHTML=`<div class="romantic-long-sign"><div class="romantic-sign-face">${esc(longMessage)}</div></div><div class="romantic-dog-target">${romanticWhiteDogSvg()}</div>`;
     document.body.appendChild(layer);
     recordSurpriseMessageDisplay(longMessage,'dogsign','slow-land');
     setTimeout(()=>{if(layer.isConnected)layer.classList.add('landed')},4200);
     setTimeout(()=>{if(layer.isConnected)layer.classList.add('romantic-long-fade')},9000);
     setTimeout(()=>{if(layer.isConnected)layer.remove();resetLongState()},11200);
    }catch(err){console.warn('OsRa long surprise failed',err);resetLongState();}
   },900);
  }else{
   showRomanticScene(longMessage,{style:'polaroid',profile:surpriseTimingProfile()});
   setTimeout(resetLongState,9800);
  }
  return true;
 }catch(err){console.warn('OsRa long surprise dispatch failed',err);resetLongState();return false}
}


// ------------------------------------------------------------
// المشاهد الكرتونية الكلاسيكية من النظام الأصلي
// ------------------------------------------------------------
function clearClassicSurpriseScenes(){
 document.querySelectorAll('.osra-classic-scene').forEach(el=>el.remove());
}
function classicSceneLife(profile){return Math.max(7600,Math.min(12000,Math.round(9000/Math.max(.72,profile?.speed||1))));}
function classicSceneFinalize(el,life){
 if(!el)return;
 setTimeout(()=>{el.classList.add('osra-classic-leaving')},Math.max(5200,life-1100));
 setTimeout(()=>{el.remove()},life);
}
function triggerDogFallingSign(messageText,profile=surpriseTimingProfile(),allowOverlap=false){
 if(!surprisesAreEnabled())return null;if(!allowOverlap)clearClassicSurpriseScenes();
 const el=document.createElement('div');el.className='osra-classic-scene osra-classic-dog-sign';
 el.innerHTML=`<div class="osra-walking-dog"><div class="osra-falling-board"><span>${esc(messageText)}</span></div><div class="osra-cute-white-dog">${romanticWhiteDogSvg()}</div></div>`;
 el.style.setProperty('--classic-speed',String(Math.max(.72,profile.speed||1)));document.body.appendChild(el);
 classicSceneFinalize(el,Math.max(8500,classicSceneLife(profile)));return el;
}
function triggerFishPopBalloon(messageText,profile=surpriseTimingProfile(),allowOverlap=false){
 if(!surprisesAreEnabled())return null;if(!allowOverlap)clearClassicSurpriseScenes();
 const el=document.createElement('div');el.className='osra-classic-scene osra-classic-fish';
 el.innerHTML=`<div class="osra-floating-target-balloon"><span>${esc(messageText)}</span>🎈</div><div class="osra-swimming-fish">🐟</div>`;
 el.style.setProperty('--classic-speed',String(Math.max(.72,profile.speed||1)));document.body.appendChild(el);
 classicSceneFinalize(el,Math.max(8200,classicSceneLife(profile)));return el;
}
function triggerCinderellaMagic(msgText,profile=surpriseTimingProfile(),allowOverlap=false){
 if(!surprisesAreEnabled())return null;if(!allowOverlap)clearClassicSurpriseScenes();
 const el=document.createElement('div');el.className='osra-classic-scene osra-classic-cinderella';
 el.innerHTML=`<div class="osra-cinderella-char">👸🏼✨</div><div class="osra-magic-card">${esc(msgText)}</div>`;
 el.style.setProperty('--classic-speed',String(Math.max(.72,profile.speed||1)));document.body.appendChild(el);
 classicSceneFinalize(el,Math.max(8000,classicSceneLife(profile)));return el;
}
function triggerGermanShepherdGift(msgText,profile=surpriseTimingProfile(),allowOverlap=false){
 if(!surprisesAreEnabled())return null;if(!allowOverlap)clearClassicSurpriseScenes();
 const el=document.createElement('div');el.className='osra-classic-scene osra-classic-gift';
 el.innerHTML=`<div class="osra-gift-inner"><div class="osra-dog-head osra-dog-head-svg">${romanticWhiteDogSvg()}</div><div class="osra-gift-box">🎁</div><div class="osra-gift-message">🎁 ${esc(msgText)}</div></div>`;
 el.style.setProperty('--classic-speed',String(Math.max(.72,profile.speed||1)));document.body.appendChild(el);
 classicSceneFinalize(el,Math.max(8500,classicSceneLife(profile)+400));return el;
}
function triggerWhiteDogDelivery(msgText,profile=surpriseTimingProfile(),allowOverlap=false){
 if(!surprisesAreEnabled())return null;if(!allowOverlap)clearClassicSurpriseScenes();
 const el=document.createElement('div');el.className='osra-classic-scene osra-classic-white-dog-delivery';
 el.innerHTML=`<div class="osra-dog-delivery"><div class="osra-dog-delivery-art">${romanticWhiteDogSvg()}<span class="osra-dog-flower">🌹</span></div><div class="osra-dog-delivery-card"><div class="osra-dog-delivery-heart">❤️</div><div>${esc(msgText)}</div></div></div><div class="osra-dog-delivery-sprinkles">✨ 💕 🌸 💋</div>`;
 el.style.setProperty('--classic-speed',String(Math.max(.72,profile.speed||1)));document.body.appendChild(el);
 classicSceneFinalize(el,Math.max(8200,classicSceneLife(profile)));return el;
}
function showClassicSurpriseScene(message,profile,allowOverlap=false){
 const fns=[triggerDogFallingSign,triggerFishPopBalloon,triggerCinderellaMagic,triggerGermanShepherdGift,triggerWhiteDogDelivery];
 const idx=Math.floor(Math.random()*fns.length),fn=fns[idx],isDogScene=idx===0||idx===3||idx===4;
 recordSurpriseMessageDisplay(message,`classic-${idx+1}`,`speed-${profile?.key||'normal'}`);
 if(isDogScene)clearClassicSurpriseScenes();
 safeRomanticRun('classic scene',()=>fn(message,profile,allowOverlap&&!isDogScene));return 'classic';
}

function showRomanticMessage(profile=surpriseTimingProfile()){
 if(!surprisesAreEnabled())return 'off';
 if(!romanticLongBusy){
  romanticMessageCycle++;
  if(romanticMessageCycle>=romanticLongNextAt){
   if(showRomanticLongMessage())return 'long';
  }
 }
 const isFast=profile.speedKey==='random-fast' || (profile.randomAll&&profile.speedKey==='fast');
 const allowOverlap=isFast&&Math.random()<.62;
 const message=randomSurpriseMessage(),prefs=lastRomanticMessageConfig||{isCustom:false,presentation:'random',motion:'random'};
 if(!String(message||'').trim())return 'empty';
 lastRomanticSceneMessage=message;
 if(prefs.isCustom||prefs.isBuiltin&&(prefs.presentation&&prefs.presentation!=='random'||prefs.mascotChoice&&prefs.mascotChoice!=='global'||prefs.mascotPlacement&&prefs.mascotPlacement!=='global'||prefs.mascotMotion&&prefs.mascotMotion!=='global')){
  const motion=prefs.motion==='random'?romanticMotionPick():prefs.motion;
  const mascotChoice=prefs.mascotChoice&&prefs.mascotChoice!=='global'?prefs.mascotChoice:undefined;
  const mascotPlacement=prefs.mascotPlacement&&prefs.mascotPlacement!=='global'?prefs.mascotPlacement:undefined;
  const mascotMotion=prefs.mascotMotion&&prefs.mascotMotion!=='global'?prefs.mascotMotion:undefined;
  if(prefs.presentation==='ticker'){renderRomanticTickerMessage(message,Math.floor(Math.random()*5),Math.min(9000,Math.max(4200,profile.interval||7000)));return 'custom'}
  if(prefs.presentation==='balloon'){showMessageBalloon(message);return 'custom'}
  if(prefs.presentation==='classic'){showClassicSurpriseScene(message,profile,allowOverlap);return 'custom'}
  const style=String(prefs.presentation||'').startsWith('scene-')?String(prefs.presentation).slice(6):romanticScenePickStyle();
  showRomanticScene(message,{style,motion,occasion:occasionJoyActive(),profile,allowOverlap,mascotChoice,mascotPlacement,mascotMotion});return 'custom';
 }
 // Built-in messages keep the original mixed presentation engine.
 if(Math.random()<.17){showClassicSurpriseScene(message,profile,allowOverlap)}
 else if(Math.random()<(isFast?.16:.10)){showMessageBalloon(message)}
 else{showRomanticScene(message,{style:romanticScenePickStyle(),motion:romanticMotionPick(),occasion:occasionJoyActive(),profile,allowOverlap})}
 return 'message';
}

function showMessageBalloon(message){
 if(!surprisesAreEnabled())return;
 recordSurpriseMessageDisplay(message,'balloon','balloon-rise-pop');
 let layer=document.getElementById('romanticBalloonLayer');if(layer)layer.remove();layer=document.createElement('div');layer.id='romanticBalloonLayer';layer.className='romantic-balloon-layer';const sparks=['✨','💖','🌹','💕','🥰','🎀','💛','😘'];layer.innerHTML=`<div class="romantic-balloon-wrap"><div class="romantic-balloon"><span class="romantic-balloon-knot"></span><span class="romantic-balloon-text">${esc(message)}</span></div></div>${sparks.map((x,i)=>`<span class="balloon-pop-spark s${i}">${x}</span>`).join('')}`;document.body.appendChild(layer);setTimeout(()=>layer.classList.add('pop'),4200);setTimeout(()=>layer.classList.add('fade'),6500);setTimeout(()=>layer.remove(),9800)
}
function nightWindowInfo(date=new Date()){
 const read=value=>{const m=/^(\d{2}):(\d{2})$/.exec(String(value||''));return m?Number(m[1])*60+Number(m[2]):0};
 const start=read(state.settings.nightMessageStart||'23:00'),end=read(state.settings.nightMessageEnd||'01:00');
 const mins=date.getHours()*60+date.getMinutes(),sec=date.getSeconds(),crosses=start>end;
 const active=start===end?false:(crosses?(mins>=start||mins<end):(mins>=start&&mins<end));
 let untilStart=0,untilEnd=0;
 if(active){untilEnd=((crosses&&mins>=start)?(1440-mins+end):(end-mins))*60000-sec*1000;}
 else{const delta=mins<start?start-mins:1440-mins+start;untilStart=delta*60000-sec*1000;}
 return {active,untilStart:Math.max(1000,untilStart),untilEnd:Math.max(1000,untilEnd)};
}
function inKissWindow(){return nightWindowInfo().active}
function tryScheduleKissBalloon(){
 clearTimeout(romanticKissTimer);romanticKissTimer=null;
 if(!surprisesAreEnabled()||state.settings.nightMessageEnabled===false)return;
 const d=new Date(),sec=d.getSeconds(),windowInfo=nightWindowInfo(d);
 if(windowInfo.active){
  // Repeat only inside the configured night window; never enter the daytime message pool.
  const untilEnd=windowInfo.untilEnd;
  // Avoid a rapid-fire burst if fewer than ~30 seconds remain in the window.
  if(untilEnd<=30000){
   romanticKissTimer=setTimeout(()=>tryScheduleKissBalloon(),Math.max(1500,untilEnd+1200));
   return;
  }
  const interval=(8+Math.random()*15)*60000;
  const delay=Math.max(1500,Math.min(interval,untilEnd-1800));
  romanticKissTimer=setTimeout(()=>{
   if(!surprisesAreEnabled())return;
   if(!inKissWindow()){tryScheduleKissBalloon();return;}
   const msg=String(state.settings.nightMessageText||ROMANTIC_KISS_MESSAGES[0]||'هات بوسه 🙈🙊').trim()||'هات بوسه 🙈🙊';
   // Schedule the next occurrence before rendering this one so a scene failure cannot stop the night cycle.
   tryScheduleKissBalloon();
   safeRomanticRun('night kiss message',()=>showRomanticScene(msg,{style:Math.random()<.72?'balloons':'giantcenter',motion:Math.random()<.5?'rise-balloon':'gentle-fall'}));
  },delay);
  return;
 }
 romanticKissTimer=setTimeout(()=>tryScheduleKissBalloon(),Math.max(30000,windowInfo.untilStart));
}
function showRomanticEffect(profile=surpriseTimingProfile()){
 if(!surprisesAreEnabled())return;
 const layer=document.getElementById('romanticEffectLayer')||(()=>{const x=document.createElement('div');x.id='romanticEffectLayer';x.className='romantic-effect-layer';document.body.appendChild(x);return x})();
 layer.classList.remove('surprise-speed-fast','surprise-speed-normal','surprise-speed-slow');layer.classList.add(`surprise-speed-${profile.key}`);
 const modes=['rain','fountain','swirl','edge','balloons'];const mode=modes[Math.floor(Math.random()*modes.length)];
 const sets={rain:['❤️','💖','🌹','🌸','💋','💕','✨'],fountain:['💗','💐','🌷','💖','⭐','😘'],swirl:['❤️','💛','💗','💞','🌸','🎀'],edge:['🌹','🌷','🌸','💖','💕','✨'],balloons:['🎈','🎈','🎈','💖','🎀']};
 const n=mode==='balloons'?8:20+Math.floor(Math.random()*10);
 const motionFactor=profile.speed;
 for(let i=0;i<n;i++){const s=document.createElement('span');s.className=`romantic-effect-item effect-${mode}`;s.textContent=sets[mode][Math.floor(Math.random()*sets[mode].length)];s.style.left=`${3+Math.random()*94}%`;s.style.top=`${3+Math.random()*90}%`;s.style.setProperty('--drift',`${-14+Math.random()*28}vw`);s.style.setProperty('--delay',`${(Math.random()*.6).toFixed(2)}s`);s.style.setProperty('--dur',`${((3+Math.random()*3.2)/motionFactor).toFixed(2)}s`);s.style.fontSize=`${28+Math.random()*34}px`;s.addEventListener('animationend',()=>s.remove(),{once:true});layer.appendChild(s)}
 if(Math.random()<.32){
  const bits=7+Math.floor(Math.random()*6);
  for(let i=0;i<bits;i++){const s=document.createElement('span');s.className='cake-sprinkle-fall';s.textContent='•';s.style.left=`${5+Math.random()*90}%`;s.style.top='-4%';s.style.setProperty('--sprinkle-color',['#ff3b30','#ffd60a','#34c759','#0a84ff','#bf5af2'][Math.floor(Math.random()*5)]);s.style.setProperty('--sprinkle-drift',`${-12+Math.random()*24}vw`);s.style.setProperty('--sprinkle-delay',`${(Math.random()*1.2).toFixed(2)}s`);s.style.setProperty('--sprinkle-duration',`${(3.8+Math.random()*2.4).toFixed(2)}s`);s.addEventListener('animationend',()=>s.remove(),{once:true});layer.appendChild(s)}
  if(Math.random()<.45){const c=document.createElement('span');c.className='cake-candle-fall';c.textContent='🕯️';c.style.left=`${18+Math.random()*64}%`;c.style.setProperty('--candle-drift',`${-8+Math.random()*16}vw`);c.style.setProperty('--candle-delay',`${(Math.random()*.7).toFixed(2)}s`);c.style.setProperty('--candle-duration',`${(4.2+Math.random()*1.8).toFixed(2)}s`);c.addEventListener('animationend',()=>c.remove(),{once:true});layer.appendChild(c)}
 }
 setTimeout(()=>{if(layer&&!layer.children.length)layer.remove()},Math.round(7600/motionFactor))
}
function startRomanticTicker(){
 if(!surprisesAreEnabled())return;
 clearTimeout(romanticTickerTimer);clearTimeout(romanticDelightTimer);
 const schedule=(delay)=>{
  romanticDelightTimer=setTimeout(()=>{
   if(!surprisesAreEnabled())return;
   const prof=surpriseTimingProfile();
   let result='message';
   try{result=showRomanticMessage(prof)}catch(err){console.warn('OsRa romantic cycle failed; loop continues.',err);try{showMessageBalloon('بحبك')}catch{}}
   if(result==='off')return;
   if(result==='empty'){schedule(Math.max(10000,Math.round(prof.interval||10000)));return;}
   localStorage.setItem('osra-romantic-day-message',today());
   if(prof.speedKey==='random-fast'&&Math.random()<.48){
    const extra={...prof,speed:Math.max(1.5,prof.speed*(.96+Math.random()*.34)),key:'fast'};
    setTimeout(()=>{if(surprisesAreEnabled()&&!romanticLongBusy)showRomanticMessage(extra)},430+Math.random()*900);
   }
   const effectChance=prof.speedKey==='random-fast'?.86:.48;
   const floatChance=prof.speedKey==='random-fast'?.72:.42;
   if(Math.random()<effectChance)setTimeout(()=>showRomanticEffect(prof),100+Math.random()*260);
   if(Math.random()<floatChance){const k=Math.random();setTimeout(()=>showRomanticFloat(k<.25?'balloon':k<.55?'rose':k<.78?'heart':'random',prof),120+Math.random()*300)}
   const next=result==='long'?Math.max(10500,Math.min(13000,prof.interval||10000)):Math.max(3000,Math.round(prof.interval));
   schedule(next);
  },Math.max(0,delay));
  romanticTickerTimer=romanticDelightTimer;
 };
 // The first surprise is deliberately separated from the 10-second opening celebration; this is only a start offset.
 schedule(1200);
 tryScheduleKissBalloon();
}

function countdownForm(existing=null){const x=existing||{title:'',date:'',emoji:'⏳',showHome:true,annual:false};modal(`<h2>${existing?'تعديل':'إضافة'} عداد / موعد</h2>${field('cTitle','اسم الموعد',x.title,'text')}${field('cDate','التاريخ',x.date,'date')}${field('cEmoji','الرمز (اختياري)',x.emoji,'text')}<label class="field" style="display:flex;align-items:center;gap:8px"><span><input id="cAnnual" type="checkbox" ${x.annual?'checked':''}> يتكرر سنويًا</span></label><label class="field" style="display:flex;align-items:center;gap:8px"><span><input id="cHome" type="checkbox" ${x.showHome?'checked':''}> إظهار العداد في الرئيسية</span></label><div class="actions"><button class="btn primary" data-action="saveCountdown" data-id="${existing?.id||''}">حفظ</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
async function saveCountdown(i){const title=$('#cTitle').value.trim();const date=$('#cDate').value;const emoji=$('#cEmoji').value.trim()||'⏳';if(!title||!date){toast('اكتب اسم الموعد والتاريخ.');return}let x=i?state.settings.countdowns.find(v=>v.id===i):null;if(!x){x={id:id('cnt'),title:'',date:'',emoji:'⏳',showHome:true,annual:false};state.settings.countdowns.unshift(x)}x.title=title;x.date=date;x.emoji=emoji;x.annual=!!$('#cAnnual')?.checked;x.showHome=!!$('#cHome')?.checked;await save();closeModal();toast('تم حفظ العداد.');renderNoAnim()}
function editCountdown(i){const x=state.settings.countdowns.find(v=>v.id===i);if(x)countdownForm(x)}
async function deleteCountdown(i){const x=state.settings.countdowns.find(v=>v.id===i);if(!x)return;if(!confirm(`حذف العداد «${x.title}»؟`))return;state.settings.countdowns=state.settings.countdowns.filter(v=>v.id!==i);await save();toast('تم حذف العداد.');renderNoAnim()}
async function saveSettings(){
 const nightEnabledNow=$('#nightMessageEnabled')?.checked??(state.settings.nightMessageEnabled!==false);
 const nightStartNow=$('#nightMessageStart')?.value||state.settings.nightMessageStart||'23:00';
 const nightEndNow=$('#nightMessageEnd')?.value||state.settings.nightMessageEnd||'01:00';
 if(nightEnabledNow&&nightStartNow===nightEndNow){toast('وقت بداية الرسالة الليلية ونهايتها لا يمكن أن يكونا متطابقين.');return;}
 state.settings.startDate=$('#setStart')?.value||'';
 state.settings.engagementDate=$('#setEng')?.value||'';
 state.settings.birthdayRania=$('#setBirth')?.value||'';
 state.settings.osamaPhone=$('#setOsama')?.value?.trim()||'';
 state.settings.raniaPhone=$('#setRania')?.value?.trim()||'';
 state.settings.whatsappUrl=$('#setWA')?.value?.trim()||'';
 const timingEl=document.getElementById('surpriseTimingSetting');const speedEl=document.getElementById('surpriseSpeedSetting');
 if(timingEl)state.settings.surpriseTiming=timingEl.value;
 if(speedEl)state.settings.surpriseSpeed=speedEl.value;
 const mascotEnabledEl=$('#messageMascotsEnabled');if(mascotEnabledEl)state.settings.messageMascotsEnabled=!!mascotEnabledEl.checked;
 const mascotChoiceEl=$('#messageMascotChoice');if(mascotChoiceEl)state.settings.messageMascotChoice=mascotChoiceEl.value;
 const occasionMascotEl=$('#occasionMascotChoice');if(occasionMascotEl)state.settings.occasionMascotChoice=occasionMascotEl.value;
 const mascotPlacementEl=$('#messageMascotPlacement');if(mascotPlacementEl)state.settings.messageMascotPlacement=mascotPlacementEl.value;
 const mascotMotionEl=$('#messageMascotMotion');if(mascotMotionEl)state.settings.messageMascotMotion=mascotMotionEl.value;
 const nightEnabledEl=$('#nightMessageEnabled');if(nightEnabledEl)state.settings.nightMessageEnabled=!!nightEnabledEl.checked;
 const nightTextEl=$('#nightMessageText');if(nightTextEl)state.settings.nightMessageText=nightTextEl.value.trim()||'هات بوسه 🙈🙊';
 const nightStartEl=$('#nightMessageStart');if(nightStartEl&&/^([01]\d|2[0-3]):[0-5]\d$/.test(nightStartEl.value))state.settings.nightMessageStart=nightStartEl.value;
 const nightEndEl=$('#nightMessageEnd');if(nightEndEl&&/^([01]\d|2[0-3]):[0-5]\d$/.test(nightEndEl.value))state.settings.nightMessageEnd=nightEndEl.value;
 if(!state.settings.builtinSurpriseMessageOptions||typeof state.settings.builtinSurpriseMessageOptions!=='object')state.settings.builtinSurpriseMessageOptions={};
 document.querySelectorAll('.builtin-surprise-enabled').forEach(cb=>{const key=String(cb.dataset.builtinId||'');if(!key)return;state.settings.builtinSurpriseMessageOptions[key]={...(state.settings.builtinSurpriseMessageOptions[key]||{}),enabled:!!cb.checked}});
 const hideDance=document.getElementById('danceHideAll')?.checked||false;
 const selectedDance=[...document.querySelectorAll('.dance-model-pick:checked')].map(x=>x.value);
 if(hideDance){state.settings.danceModelMode='hidden'}
 else{state.settings.danceModelSelection=selectedDance.length?selectedDance:['small'];state.settings.danceModelMode=state.settings.danceModelSelection.length>1?'custom':state.settings.danceModelSelection[0]}
 normalizeState();await save();soundOn=!!state.settings.soundEnabled;updateSoundButton();updateSurpriseButton();tryScheduleKissBalloon();toast('تم حفظ الإعدادات.');renderNoAnim(true);
}
const ROMANTIC_SCENE_LABELS={ribbon:'شريط متحرك',spotlight:'ضوء مسرحي',postcard:'بطاقة بريدية',burst:'انفجار زخرفي',neon:'نيون مضيء',heartframe:'إطار قلب',flowerframe:'إطار ورد',balloons:'بالونات',orbit:'مدار حول الرسالة',stamp:'ختم',sticker:'ملصق',cloud:'سحابة',shooting:'نجوم متحركة',curtain:'ستارة مسرح',split:'عرض منقسم',bottomwave:'موجة سفلية',topwave:'موجة علوية',giantcenter:'رسالة كبيرة بالمنتصف',sidecard:'بطاقة جانبية',tiltcard:'بطاقة مائلة',bubblefield:'فقاعات',confetti:'قصاصات احتفال',rain:'مطر زخرفي',ticket:'تذكرة',polaroid:'صورة فورية',halo:'هالة ضوء',bootribbon:'شريط احتفالي',dogsign:'لافتة الكلب الأبيض',heartcinema:'مشهد سينمائي داخل القلب',redcard:'بطاقة حمراء واضحة',blackcard:'بطاقة سوداء بخط مضيء'};
const ROMANTIC_SCENE_DETAILS={
 ribbon:'رسالة داخل شريط أنيق يتحرك على الشاشة.',spotlight:'خلفية داكنة مع تركيز ضوئي على الرسالة.',postcard:'بطاقة كلاسيكية بملمس بريد وظهور هادئ.',burst:'ظهور سريع مصحوب بانفجار زخرفي حول البطاقة.',neon:'حواف مضيئة بطابع نيون رومانسي.',heartframe:'الرسالة داخل إطار قلب واضح.',flowerframe:'زخارف زهور تحيط بالرسالة.',balloons:'بالونات احتفالية تتحرك حول بطاقة الرسالة.',orbit:'زخارف تدور حول الرسالة في مسار دائري.',stamp:'الرسالة تظهر كختم مطبوع.',sticker:'بطاقة تبدو كملصق رومانسي.',cloud:'ظهور داخل سحابة ناعمة.',shooting:'نجوم صغيرة تمر خلف الرسالة.',curtain:'فتح بصري كأن ستارة مسرح تنسحب.',split:'تكوين مقسوم يدخل من الجانبين.',bottomwave:'موجة زخرفية تنطلق من أسفل الشاشة.',topwave:'موجة زخرفية تنطلق من أعلى الشاشة.',giantcenter:'رسالة كبيرة في منتصف الشاشة للعبارات المهمة.',sidecard:'بطاقة جانبية تترك مساحة لبقية المشهد.',tiltcard:'بطاقة مائلة تدخل بدوران خفيف.',bubblefield:'فقاعات زينة تطفو حول الرسالة.',confetti:'قصاصات احتفال تتساقط حول البطاقة.',rain:'مطر قلوب ورموز خفيف حول الرسالة.',ticket:'تصميم يشبه تذكرة ذكرى.',polaroid:'تصميم صورة فورية بإطار أبيض.',halo:'هالة مضيئة ناعمة حول الرسالة.',bootribbon:'شريط احتفال مشابه لشريط بداية التطبيق.',dogsign:'رسالة بجانب لافتة الكلب الأبيض.',heartcinema:'خلفية قلب سينمائية مع بطاقة تدخل بتكبير وهدوء.',redcard:'بطاقة حمراء داكنة بنص أبيض واضح وتباين مرتفع.',blackcard:'بطاقة سوداء أنيقة بحد أحمر ونص أبيض مضيء.'
};

function surpriseBuiltinMessageForm(messageId){
 const item=builtinSurpriseMessages().find(x=>x.id===String(messageId));if(!item)return;
 const opt=state.settings.builtinSurpriseMessageOptions?.[item.id]||{};
 const presentationOptions=[['random','عرض عشوائي'],['ticker','شريط علوي'],['balloon','بالون'],['classic','مشهد كلاسيكي'],...ROMANTIC_SCENE_STYLES.map(x=>['scene-'+x,ROMANTIC_SCENE_LABELS[x]||x])];
 const motionOptions=[['random','حركة عشوائية'],...ROMANTIC_MOTION_STYLES.map(x=>[x,x])];
 const mascotOptions=[['none','بدون شخصية كرتونية'],['global','استخدام إعدادات الشخصيات العامة'],['random','شخصية عشوائية'],...OSRA_MASCOT_ASSETS.map(x=>[x.key,x.label])];
 const placementOptions=[['global','الإعداد العام'],['below','أسفل الرسالة'],['inside','داخل البطاقة'],['side','بجانب الرسالة']];
 const mascotMotionOptions=[['global','الإعداد العام'],['run','جري'],['bounce','قفز'],['wave','تلويح'],['float','طفو']];
 modal(`<h2>تعديل رسالة محفوظة</h2><p class="meta">${esc(item.label)} — ${esc(item.id)}</p><div class="field"><label>نص الرسالة</label><textarea id="builtinMsgText" maxlength=500>${esc(item.text)}</textarea></div><label class="field"><span><input id="builtinMsgEnabled" type="checkbox" ${item.enabled?'checked':''}> تفعيل هذه الرسالة في التدوير العشوائي</span></label><div class="formgrid"><label class="field"><span>طريقة العرض</span><select id="builtinMsgPresentation">${presentationOptions.map(([v,l])=>`<option value="${v}" ${(opt.presentation||'random')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>الحركة</span><select id="builtinMsgMotion">${motionOptions.map(([v,l])=>`<option value="${v}" ${(opt.motion||'random')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>الشخصية المصاحبة</span><select id="builtinMsgMascot">${mascotOptions.map(([v,l])=>`<option value="${v}" ${(opt.mascotChoice||'global')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>مكان الشخصية</span><select id="builtinMsgMascotPlacement">${placementOptions.map(([v,l])=>`<option value="${v}" ${(opt.mascotPlacement||'global')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>حركة الشخصية</span><select id="builtinMsgMascotMotion">${mascotMotionOptions.map(([v,l])=>`<option value="${v}" ${(opt.mascotMotion||'global')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label></div><div class="actions"><button class="btn primary" data-action="saveBuiltinSurpriseMessage" data-id="${item.id}">حفظ</button><button class="btn" data-action="closeModal">إلغاء</button></div>`);
}
async function saveBuiltinSurpriseMessage(messageId){
 const idv=String(messageId||''),base=builtinSurpriseMessages().find(x=>x.id===idv);if(!base)return;
 const text=$('#builtinMsgText')?.value.trim()||'';if(!text){toast('لا يمكن حفظ رسالة فارغة.');return}
 const prior=state.settings.builtinSurpriseMessageOptions[idv]||{};
 state.settings.builtinSurpriseMessageOptions[idv]={...prior,text,enabled:!!$('#builtinMsgEnabled')?.checked,presentation:$('#builtinMsgPresentation')?.value||'random',motion:$('#builtinMsgMotion')?.value||'random',mascotChoice:$('#builtinMsgMascot')?.value||'global',mascotPlacement:$('#builtinMsgMascotPlacement')?.value||'global',mascotMotion:$('#builtinMsgMascotMotion')?.value||'global'};
 await save();closeModal();toast('تم حفظ الرسالة واختيارها وطريقة ظهورها.');renderNoAnim();
}
function surpriseBuiltinMessagesPanel(){
 const groups=[['ticker','الرسائل الأصلية والرومانسية القصيرة'],['romantic','الرسائل الرومانسية الإضافية'],['appFlirt','رسائل التطبيق الكوميدية']];
 const content=groups.map(([group,title])=>{const items=builtinSurpriseMessages().filter(x=>x.group===group);return `<div class="card builtin-message-group"><h4>${title} <span class="meta">(${items.filter(x=>x.enabled).length}/${items.length} مفعلة)</span></h4>${items.map(x=>`<div class="builtin-message-row"><label><input class="builtin-surprise-enabled" type="checkbox" data-builtin-id="${x.id}" ${x.enabled?'checked':''}><span>${esc(x.text)}</span></label><button class="btn small" data-action="editBuiltinSurpriseMessage" data-id="${x.id}">تعديل</button></div>`).join('')}</div>`}).join('');
 return `<div class="card builtin-message-library"><h3>🗂️ مكتبة الرسائل الأصلية والرومانسية والكوميدية</h3><p class="meta">كل الرسائل محفوظة. الرسائل الأصلية والرومانسية مفعلة افتراضيًا. رسائل التطبيق الكوميدية غير مفعلة افتراضيًا حتى تختار منها التي تريدها؛ لا يتم حذف أي رسالة عند إلغاء تفعيلها. يمكنك تعديل النص وطريقة العرض لكل رسالة.</p><details><summary>إدارة الرسائل المحفوظة (${builtinSurpriseMessages().length})</summary>${content}</details></div>`;
}
function mascotAndNightSettingsPanel(){
 const mascotOptions=[['random','عشوائي من الشخصيات المتاحة'],...OSRA_MASCOT_ASSETS.map(x=>[x.key,x.label])];
 const occasionOptions=[['none','بدون شخصية'],['random','اختيار عشوائي'],...OSRA_MASCOT_ASSETS.map(x=>[x.key,x.label])];
 return `<div class="card mascot-message-controls"><h3>🐶🐱 تحكم الشخصيات الكرتونية المصاحبة للرسائل</h3><label class="field"><span><input id="messageMascotsEnabled" type="checkbox" ${state.settings.messageMascotsEnabled!==false?'checked':''}> إظهار شخصية كرتونية كاملة مع الرسائل</span></label><div class="formgrid"><label class="field"><span>الشخصية</span><select id="messageMascotChoice">${mascotOptions.map(([v,l])=>`<option value="${v}" ${(state.settings.messageMascotChoice||'random')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>شخصية الأعياد والمناسبات</span><select id="occasionMascotChoice">${occasionOptions.map(([v,l])=>`<option value="${v}" ${(state.settings.occasionMascotChoice||'white-dog')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>مكان ظهورها</span><select id="messageMascotPlacement"><option value="below" ${state.settings.messageMascotPlacement==='below'?'selected':''}>أسفل الرسالة</option><option value="inside" ${state.settings.messageMascotPlacement==='inside'?'selected':''}>داخل البطاقة</option><option value="side" ${state.settings.messageMascotPlacement==='side'?'selected':''}>بجانب الرسالة</option></select></label><label class="field"><span>حركتها</span><select id="messageMascotMotion"><option value="run" ${state.settings.messageMascotMotion==='run'?'selected':''}>مشي / جري</option><option value="bounce" ${state.settings.messageMascotMotion==='bounce'?'selected':''}>قفز</option><option value="wave" ${state.settings.messageMascotMotion==='wave'?'selected':''}>تلويح</option><option value="float" ${state.settings.messageMascotMotion==='float'?'selected':''}>طفو</option></select></label></div><div class="mascot-preview-strip">${OSRA_MASCOT_ASSETS.map(x=>`<div><img src="${x.src}" alt="${esc(x.label)}"><small>${esc(x.label)}</small></div>`).join('')}</div><p class="meta">يمكن اختيار شخصية مستقلة للرسائل وأخرى للاحتفالات والمناسبات. إخفاء موكب الافتتاح لا يخفي شخصية الرسالة.</p></div><details class="night-message-details"><summary>🌙 إعدادات الرسالة الليلية الخاصة</summary><div class="card night-message-controls"><h3>الرسالة الليلية السرية</h3><label class="field"><span><input id="nightMessageEnabled" type="checkbox" ${state.settings.nightMessageEnabled!==false?'checked':''}> تفعيل الرسالة الليلية فقط</span></label><div class="field"><label>نص الرسالة</label><textarea id="nightMessageText" maxlength=500>${esc(state.settings.nightMessageText||'هات بوسه 🙈🙊')}</textarea></div><div class="formgrid"><label class="field"><span>بداية الظهور</span><input id="nightMessageStart" type="time" value="${esc(state.settings.nightMessageStart||'23:00')}"></label><label class="field"><span>نهاية الظهور</span><input id="nightMessageEnd" type="time" value="${esc(state.settings.nightMessageEnd||'01:00')}"></label></div><p class="meta">الافتراضي 11:00 مساءً حتى 1:00 صباحًا. الرسالة منفصلة تمامًا عن التدوير العادي، ولا تظهر نهارًا.</p></div></details>`;
}

function surpriseMethodsPanel(){
 const list=ROMANTIC_SCENE_STYLES.map((x,i)=>`<li><b>${i+1}. ${esc(ROMANTIC_SCENE_LABELS[x]||x)}</b><p>${esc(ROMANTIC_SCENE_DETAILS[x]||'نمط عرض زخرفي للرسالة.')}</p><div class="meta" dir="ltr">${esc(x)}</div></li>`).join('');
 return `<div class="card surprise-methods-card"><h3>🎞️ طرق عرض الرسائل بالتفصيل</h3><p class="meta">عدد الطرق: <b>${ROMANTIC_SCENE_STYLES.length}</b> طريقة بطاقة مستقلة، إضافة إلى الشريط والبالون والمشهد الكلاسيكي. كل طريقة مدرجة أدناه متاحة للاختيار من محرر الرسائل، ويمكنك تخصيص الحركة لكل رسالة وحفظ التعديل.</p><div class="actions"><button class="btn" data-action="toggleSurpriseMethodsList">${showSurpriseMethodsList?'إخفاء تفاصيل الطرق':'عرض كل الطرق بالتفصيل'} (${ROMANTIC_SCENE_STYLES.length})</button></div>${showSurpriseMethodsList?`<ol class="surprise-method-list">${list}</ol><div class="card"><b>حركات الدخول الإضافية</b><p class="meta">${['سقوط','صعود','انزلاق لليسار','انزلاق لليمين','تكبير','دوران','ارتداد','طفو لليسار','طفو لليمين','حركة ناعمة','سقوط هادئ','سقوط كالريشة','صعود كالبالون','تمايل','سقوط مع تمايل','دوران للداخل','قلب ثلاثي الأبعاد','صعود من أسفل','هبوط من أعلى','دخول قطري من اليسار','دخول قطري من اليمين','تكبير مع دوران'].join(' • ')}</p></div>`:''}</div>`;
}
function surpriseHistoryPanel(){
 const history=Array.isArray(state.settings.surpriseMessageHistory)?state.settings.surpriseMessageHistory:[];
 const rows=history.slice(0,100).map(h=>`<div class="card surprise-history-row"><div style="min-width:0;flex:1"><b>${esc(h.text||'رسالة')}</b><div class="meta">${esc(new Date(Number(h.at)||Date.now()).toLocaleString('ar-EG'))} • العرض: ${esc(h.presentation||'—')} • الحركة: ${esc(h.motion||'—')}</div></div><button class="btn small danger" data-action="deleteSurpriseHistoryItem" data-id="${esc(h.id||'')}">حذف السجل</button></div>`).join('');
 return `<div class="card surprise-history-card"><h3>🧾 سجل ظهور الرسائل</h3><p class="meta">يسجل OsRa الرسائل التي ظهرت فعليًا مع وقتها وطريقة العرض والحركة. يحتفظ بآخر 100 حدث فقط حتى لا تتضخم قاعدة البيانات.</p><div class="actions"><button class="btn" data-action="toggleSurpriseHistoryList">${showSurpriseHistoryList?'إخفاء السجل':'عرض سجل الرسائل'} (${history.length})</button><button class="btn danger" data-action="clearSurpriseHistory" ${history.length?'':'disabled'}>مسح السجل فقط</button></div>${showSurpriseHistoryList?(history.length?`<div class="surprise-history-list">${rows}</div>`:`<div class="empty">لم تُعرض رسائل منذ إضافة سجل التتبع في هذه النسخة.</div>`):''}</div>`;
}
// ==================== R68 Private Google Drive sync ====================
// Keeps the existing IndexedDB schema (v100) unchanged. OAuth tokens remain memory-only.
const OSRA_DRIVE_CONFIG_KEY='osra-drive-config-v1';
const OSRA_DRIVE_CACHE='OsRa-CloudOriginals-v1';
let osraDriveConfig={clientId:'',folderId:'',selectedAlbumIds:[],targetEmail:''};
let osraDriveToken='',osraDriveTokenClient=null,osraDriveBusy=false,osraDriveAccountEmail='',osraDriveStatus='لم يتم ربط Google Drive بعد.',osraDriveLastSync=0;
try{osraDriveConfig={...osraDriveConfig,...JSON.parse(localStorage.getItem(OSRA_DRIVE_CONFIG_KEY)||'{}')};if(!Array.isArray(osraDriveConfig.selectedAlbumIds))osraDriveConfig.selectedAlbumIds=[];if(typeof osraDriveConfig.targetEmail!=='string')osraDriveConfig.targetEmail='';osraDriveLastSync=Number(localStorage.getItem('osra-drive-last-sync')||0)}catch{}
function saveOsraDriveConfig(){localStorage.setItem(OSRA_DRIVE_CONFIG_KEY,JSON.stringify(osraDriveConfig))}
function osraDriveSettingsCard(){return `<div class="card" id="osraDriveCard"><h3>☁️ مزامنة Google Drive</h3><p>تم إيقاف واجهة المزامنة مؤقتًا؛ لم ينجح اختبار تسجيل الدخول والرفع والتنزيل والاستعادة من البداية إلى النهاية. لن يظهر زر يوحي بأن المزامنة تعمل بينما ذلك غير مثبت.</p><p class="meta">إعدادات Drive القديمة وملفات التخزين المؤقت لم تُحذف. استخدم النسخة الاحتياطية المحلية من القسم أعلاه لحفظ بيانات OsRa واستعادتها. الصور الأصلية تبقى في مجلداتها الخاصة.</p></div>`}
function osraDriveSetStatus(text){osraDriveStatus=text;const el=document.getElementById('osraDriveStatus');if(el)el.textContent=text}
function osraDriveUpdateLastSync(){osraDriveLastSync=Date.now();try{localStorage.setItem('osra-drive-last-sync',String(osraDriveLastSync))}catch{}const el=document.getElementById('osraDriveLastSync');if(el)el.textContent=new Date(osraDriveLastSync).toLocaleString('ar-EG')}
function osraDriveConfigure(){const albumOptions=state.memories.filter(m=>!m.hidden).map(m=>`<label class="field" style="display:flex;gap:10px;align-items:center"><input type="checkbox" class="osra-drive-album" value="${esc(m.id)}" ${osraDriveConfig.selectedAlbumIds.includes(m.id)?'checked':''} style="width:auto"><span>${esc(m.title||'ذكرى بلا اسم')} <small class="meta">(${(m.photoIds||[]).length} صورة)</small></span></label>`).join('');modal(`<h2>إعداد المزامنة الخاصة</h2><p class="meta">أنشئ مجلدًا خاصًا في Google Drive، وشاركه مع أي حساب Google تريد استخدامه بصلاحية مناسبة، ثم أدخل معرّف المجلد. يجب إضافة عنوان موقع OsRa إلى Authorized JavaScript origins في إعدادات OAuth.</p><div class="field"><label>Google OAuth Client ID</label><input id="osraDriveClientId" type="text" autocomplete="off" value="${esc(osraDriveConfig.clientId)}" placeholder="xxxx.apps.googleusercontent.com"></div><div class="field"><label>البريد الإلكتروني لحساب Google المطلوب</label><input id="osraDriveTargetEmail" type="email" autocomplete="email" value="${esc(osraDriveConfig.targetEmail||'')}" placeholder="example@gmail.com"></div><div class="field"><label>معرّف مجلد Drive المشترك</label><input id="osraDriveFolderId" type="text" autocomplete="off" value="${esc(osraDriveConfig.folderId)}" placeholder="المعرّف الموجود في رابط المجلد"></div><p class="meta">يمكنك كتابة أي بريد Google تريد تسجيل الدخول به، أو ترك الحقل فارغًا للاختيار من كل الحسابات المتاحة. البريد مجرد تلميح؛ يتحقق OsRa من الحساب الفعلي الذي تعيده Google. يجب أن يكون الحساب مسموحًا له باستخدام OAuth وله صلاحية على مجلد Drive. لا يُحفظ أي كلمة مرور.</p><p><b>الألبومات التي تريد حفظ صورها الأصلية دون اتصال</b></p><p class="meta">سيتم رفع الأصول التي يستطيع OsRa قراءتها إلى المجلد، ثم تنزيلها وتخزينها محليًا على الجهاز الآخر. ابدأ بألبوم أو اثنين لاختبار المساحة.</p><div style="max-height:32vh;overflow:auto">${albumOptions||'<div class="empty">لا توجد ألبومات ظاهرة للاختيار.</div>'}</div><div class="actions"><button class="btn primary" data-action="driveSaveConfig">حفظ الإعدادات</button><button class="btn" data-action="closeModal">إلغاء</button></div><p class="meta">نطاق الإذن المستخدم للوصول إلى مجلد مشترك واسع نسبيًا (Drive API). استخدم تطبيق OAuth خاصًا بك، ولا تشارك Client Secret إن ظهر؛ هذا التطبيق يحتاج Client ID فقط.</p>`)}
function osraDriveLoadIdentity(){
 return new Promise((resolve,reject)=>{
  if(window.google?.accounts?.oauth2){resolve();return}
  const old=document.querySelector('script[data-osra-google-identity]')||[...document.scripts].find(x=>String(x.src||'').includes('accounts.google.com/gsi/client'));
  if(old){let settled=false;const finish=()=>{if(settled)return;settled=true;if(window.google?.accounts?.oauth2)resolve();else reject(new Error('لم تكتمل تهيئة Google Identity Services.'))};old.addEventListener('load',finish,{once:true});old.addEventListener('error',()=>{if(!settled){settled=true;reject(new Error('تعذر تحميل مكتبة Google Identity Services.'))}},{once:true});setTimeout(finish,6500);return}
  const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.defer=true;script.dataset.osraGoogleIdentity='1';script.onload=()=>window.google?.accounts?.oauth2?resolve():reject(new Error('تم تحميل مكتبة Google لكن واجهة OAuth غير جاهزة.'));script.onerror=()=>reject(new Error('تعذر تحميل مكتبة Google Identity Services. تحقق من الإنترنت.'));document.head.appendChild(script);
 });
}
function osraDriveValidateUserInfo(info,targetValue=''){
 const email=String(info?.email||'').trim().toLowerCase();
 const target=String(targetValue||'').trim().toLowerCase();
 if(!email||!info?.sub)throw new Error('لم تُرجع Google هوية حساب مكتملة؛ لن تبدأ المزامنة.');
 if(info.email_verified!==true)throw new Error('البريد الذي أعادته Google غير مؤكّد؛ لن تبدأ المزامنة.');
 if(target&&target!==email)throw new Error(`الحساب المختار هو ${email} وليس الحساب المطلوب ${target}. اختر الحساب الصحيح.`);
 return email;
}
function osraDriveAuthorize(forceSelectAccount=true){
 if(!osraDriveConfig.clientId||!osraDriveConfig.folderId)throw new Error('أدخل OAuth Client ID ومعرّف مجلد Drive أولًا من الإعدادات.');
 // Crucial: do not await library loading here. The popup request must remain in the tap's user-activation stack.
 if(!window.google?.accounts?.oauth2)throw new Error('مكتبة Google ما زالت تُحمّل. انتظر لحظة ثم اضغط اختيار الحساب مرة أخرى.');
 return new Promise((resolve,reject)=>{
  try{
   osraDriveTokenClient=google.accounts.oauth2.initTokenClient({
    client_id:osraDriveConfig.clientId,
    scope:'openid email https://www.googleapis.com/auth/drive',
    callback:resp=>{
     if(resp?.error){const detail=resp.error_description||resp.error;osraDriveSetStatus('فشل تسجيل الدخول: '+detail);reject(new Error(detail));return}
     osraDriveToken=resp.access_token||'';if(!osraDriveToken){reject(new Error('لم تُرجع Google رمز وصول.'));return}
     fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+osraDriveToken}}).then(async r=>{if(!r.ok)throw new Error('تعذر التحقق من حساب Google الذي تم اختياره.');return r.json()}).then(info=>{
      osraDriveAccountEmail=osraDriveValidateUserInfo(info,osraDriveConfig.targetEmail);
      const el=document.getElementById('osraDriveAccount');if(el)el.textContent=osraDriveAccountEmail;
      resolve(osraDriveToken);
     }).catch(e=>{osraDriveToken='';osraDriveSetStatus(e.message||'فشل التحقق من حساب Google.');reject(e)});
    },
    error_callback:err=>{const message=err?.type==='popup_closed'?'تم إغلاق نافذة Google قبل إكمال تسجيل الدخول.':err?.type==='popup_failed_to_open'?'المتصفح منع نافذة Google. اسمح بالنوافذ المنبثقة لهذا الموقع ثم اضغط اتصال مرة أخرى.':'تعذر فتح نافذة تسجيل الدخول من Google.';osraDriveSetStatus(message);reject(new Error(message))}
   });
   osraDriveTokenClient.requestAccessToken({prompt:'select_account',...(String(osraDriveConfig.targetEmail||'').trim()?{login_hint:String(osraDriveConfig.targetEmail).trim()}: {})});
  }catch(e){reject(e)}
 });
}
async function osraDriveFetch(url,opts={}){if(!osraDriveToken)throw new Error('انتهت جلسة Drive؛ اضغط «اتصال / مزامنة الآن».');const r=await fetch(url,{...opts,headers:{...(opts.headers||{}),Authorization:'Bearer '+osraDriveToken}});if(!r.ok){let msg='';try{msg=(await r.json()).error?.message||''}catch{}if(r.status===401)osraDriveToken='';throw new Error(`Google Drive (${r.status}) ${msg}`)}return r}
async function osraDriveListFiles(){const q=encodeURIComponent(`'${osraDriveConfig.folderId}' in parents and trashed=false`);let token='',all=[];do{const url=`https://www.googleapis.com/drive/v3/files?q=${q}&pageSize=1000&fields=nextPageToken,files(id,name,mimeType,modifiedTime,appProperties,size)${token?'&pageToken='+encodeURIComponent(token):''}`;const r=await osraDriveFetch(url),data=await r.json();all.push(...(data.files||[]));token=data.nextPageToken||''}while(token);return all}
async function osraDriveUploadBlob(name,blob,metadata,existingId=''){const meta={name,parents:existingId?undefined:[osraDriveConfig.folderId],appProperties:metadata};if(existingId){const r=await osraDriveFetch(`https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(existingId)}?uploadType=media`,{method:'PATCH',headers:{'Content-Type':blob.type||'application/octet-stream'},body:blob});return r.json()}
 // Resumable upload supports large original photographs without putting them in RAM as base64.
 const init=await osraDriveFetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,appProperties',{method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':blob.type||'application/octet-stream','X-Upload-Content-Length':String(blob.size)},body:JSON.stringify(meta)});const uploadUrl=init.headers.get('Location');if(!uploadUrl)throw new Error('لم تُرجع Google رابط رفع الصورة.');const done=await fetch(uploadUrl,{method:'PUT',headers:{'Content-Type':blob.type||'application/octet-stream'},body:blob});if(!done.ok)throw new Error(`فشل رفع الملف ${name} (${done.status})`);return done.json()}
function osraDriveCacheRequest(photoId){return new Request(new URL('/__osra_cloud_original__/'+encodeURIComponent(photoId),location.origin).href)}
async function osraDriveCacheOriginal(photoId,blob){const c=await caches.open(OSRA_DRIVE_CACHE);await c.put(osraDriveCacheRequest(photoId),new Response(blob,{headers:{'Content-Type':blob.type||'application/octet-stream'}}))}
async function osraDriveGetCachedOriginal(photoId,name='photo.jpg',type='image/jpeg'){try{const c=await caches.open(OSRA_DRIVE_CACHE),r=await c.match(osraDriveCacheRequest(photoId));if(!r)return null;const b=await r.blob();return new File([b],name,{type:b.type||type,lastModified:Date.now()})}catch{return null}}
async function osraDriveMapLimit(items,limit,worker){
 let next=0;const workers=Array.from({length:Math.min(Math.max(1,limit),items.length)},async()=>{while(true){const i=next++;if(i>=items.length)return;try{await worker(items[i],i)}catch(e){console.warn('OsRa Drive item failed:',e)}}});await Promise.all(workers);
}
async function osraDriveEnsureOfflineOriginals(files){
 const selected=new Set(osraDriveConfig.selectedAlbumIds||[]),want=new Map();
 for(const memory of state.memories){if(!selected.has(memory.id))continue;for(const pid of (memory.photoIds||[])){const photo=photos.get(pid);if(isPhotoRecord(photo))want.set(pid,photo)}}
 let downloaded=0,uploaded=0,skipped=0;const uploadedNow=new Set();
 const originals=(files||[]).filter(f=>(f.appProperties?.osraType==='original'&&f.appProperties?.osraPhotoId)||String(f.name||'').startsWith('__OSRA_ORIGINAL__'));
 const byPid=new Map(),byKey=new Map(),byFingerprint=new Map();
 for(const file of originals){const ap=file.appProperties||{},pid=ap.osraPhotoId||String(file.name||'').match(/^__OSRA_ORIGINAL__([^_]+)__/ )?.[1];if(pid)byPid.set(String(pid),file);if(ap.osraPhotoKey)byKey.set(String(ap.osraPhotoKey),file);if(ap.osraFingerprint)byFingerprint.set(String(ap.osraFingerprint),file)}
 const entries=[...want.entries()];
 // Upload three independent originals at a time; one missing local file never blocks its peers.
 await osraDriveMapLimit(entries,3,async([pid,photo])=>{
  const known=byPid.get(String(pid))||(photo.contentKey?byKey.get(String(photo.contentKey)):null)||(photo.fingerprint?byFingerprint.get(String(photo.fingerprint)):null);
  if(known){byPid.set(String(pid),known);return}
  try{
   const hit=await findOriginalFile(photo,false);if(!hit?.file){skipped++;return}
   const props={osraType:'original',osraPhotoId:String(pid),osraPhotoKey:String(photo.contentKey||''),osraFingerprint:String(photo.fingerprint||''),osraAlbumIds:(state.memories.filter(m=>selected.has(m.id)&&(m.photoIds||[]).includes(pid)).map(m=>m.id).join(',')).slice(0,120)};
   const file=hit.file,name=`__OSRA_ORIGINAL__${pid}__${encodeURIComponent(String(file.name||photo.name||'photo.jpg').slice(-100))}`;
   const saved=await osraDriveUploadBlob(name,file,props);if(!saved?.id)throw new Error('لم تُرجع Google معرّف الملف المرفوع.');byPid.set(String(pid),saved);uploadedNow.add(String(pid));if(photo.contentKey)byKey.set(String(photo.contentKey),saved);if(photo.fingerprint)byFingerprint.set(String(photo.fingerprint),saved);uploaded++;
  }catch(e){skipped++;console.warn('Drive original upload failed',pid,e)}
 });
 // Download selected originals in parallel to Cache Storage for offline access.
 await osraDriveMapLimit(entries,3,async([pid,photo])=>{
  if(uploadedNow.has(String(pid)))return;const file=byPid.get(String(pid))||(photo.contentKey?byKey.get(String(photo.contentKey)):null)||(photo.fingerprint?byFingerprint.get(String(photo.fingerprint)):null);if(!file?.id)return;
  try{if(await osraDriveGetCachedOriginal(pid,photo.name,photo.mimeType))return;const response=await osraDriveFetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`);const blob=await response.blob();await osraDriveCacheOriginal(pid,blob);downloaded++}
  catch(e){skipped++;console.warn('Drive original download failed',pid,e)}
 });
 return {selected:want.size,uploaded,downloaded,skipped};
}
async function osraDriveSyncNow(){
 if(osraDriveBusy)return false;
 if(!navigator.onLine)throw new Error('لا يوجد اتصال بالإنترنت؛ ستظل النسخة المحلية تعمل.');
 if(!osraDriveToken)throw new Error('اختر حساب Google أولًا من زر «اختيار حساب Google ثم المزامنة».');
 const expectedDriveEmail=String(osraDriveConfig.targetEmail||'').trim().toLowerCase();
 if(!osraDriveAccountEmail)throw new Error('لم يتم التحقق من بريد حساب Google بعد. افصل الاتصال ثم اختر الحساب مجددًا.');
 if(expectedDriveEmail&&expectedDriveEmail!==String(osraDriveAccountEmail).toLowerCase())throw new Error(`الحساب المتصل ${osraDriveAccountEmail} لا يطابق الحساب المطلوب ${expectedDriveEmail}. لن تبدأ المزامنة.`);
 osraDriveBusy=true;
 let files=[],stateUploaded=false,stateError='',photoError='',photoReport={selected:0,uploaded:0,downloaded:0,skipped:0};
 try{
  osraDriveSetStatus('جارٍ قراءة المجلد المشترك…');files=await osraDriveListFiles();
  const cloud=files.find(file=>file.name==='OsRa_Shared_Sync.json');let stateSafe=true;
  if(cloud){
   try{osraDriveSetStatus('جارٍ دمج نسخة Drive مع بيانات هذا الهاتف…');const response=await osraDriveFetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(cloud.id)}?alt=media`);const payload=await response.json();if(payload?.app==='OsRa'&&Array.isArray(payload.memories))await mergeBackupPayload(payload);else throw new Error('ملف المزامنة الموجود على Drive ليس نسخة OsRa صالحة؛ لم أستبدله.')}
   catch(e){stateSafe=false;stateError=e.message||'تعذر دمج ملف البيانات';console.error('OsRa shared state merge failed; cloud file preserved:',e)}
  }else osraDriveSetStatus('لا توجد نسخة سحابية بعد؛ سيتم إنشاء النسخة الأولى.');
  if(stateSafe){
   try{osraDriveSetStatus('جارٍ حفظ نسخة البيانات المدمجة…');const payload=await backupPayloadForExport(),blob=new Blob([JSON.stringify(payload)],{type:'application/json'});if(cloud)await osraDriveUploadBlob('OsRa_Shared_Sync.json',blob,{osraType:'state',osraVersion:'82'},cloud.id);else await osraDriveUploadBlob('OsRa_Shared_Sync.json',blob,{osraType:'state',osraVersion:'82'});stateUploaded=true}
   catch(e){stateError=e.message||'تعذر حفظ ملف البيانات';console.error('OsRa state upload failed:',e)}
  }
  // This stage runs even if state merge/upload failed.
  try{osraDriveSetStatus('جارٍ مزامنة الصور الأصلية للألبومات المحددة…');photoReport=await osraDriveEnsureOfflineOriginals(files)}
  catch(e){photoError=e.message||'تعذرت مزامنة بعض الصور';console.error('OsRa selected originals stage failed:',e)}
  const stateLabel=stateUploaded?'ملف البيانات محفوظ':stateError?'تعذر جزء البيانات: '+stateError:'لم يتغير ملف البيانات';
  const photoLabel=`الصور المحددة ${photoReport.selected}؛ رُفع ${photoReport.uploaded}؛ نُزّل ${photoReport.downloaded}؛ تخطّي ${photoReport.skipped}`;
  const partial=!!stateError||!!photoError||photoReport.skipped>0;
  if(stateUploaded||photoReport.uploaded||photoReport.downloaded)osraDriveUpdateLastSync();
  osraDriveSetStatus((partial?'اكتملت المراحل الممكنة — ':'اكتملت المزامنة — ')+stateLabel+' • '+photoLabel+(photoError?' • '+photoError:''));
  if(section==='settings')renderNoAnim(true);
  toast(partial?'اكتملت المزامنة جزئيًا؛ راجع تفاصيل الحالة.':'اكتملت مزامنة OsRa مع Drive.');
  return {stateUploaded,photoReport,partial};
 }catch(e){osraDriveSetStatus(e.message||'تعذرت المزامنة.');toast(e.message||'تعذرت مزامنة Drive.');throw e}
 finally{osraDriveBusy=false}
}
async function osraDriveChooseAccountOnly(){
 try{
  if(osraDriveBusy)return;if(!navigator.onLine)throw new Error('لا يوجد اتصال بالإنترنت؛ اتصل بالشبكة أولًا.');
  if(!window.google?.accounts?.oauth2){osraDriveSetStatus('جارٍ تحميل خدمة Google؛ بعد اكتمال التحميل اضغط اختيار الحساب مرة أخرى.');await osraDriveLoadIdentity();toast('اكتمل تحميل Google. اضغط اختيار الحساب مرة أخرى لفتح نافذة Google.');return}
  osraDriveToken='';osraDriveAccountEmail='';const account=document.getElementById('osraDriveAccount');if(account)account.textContent='اختر الحساب في نافذة Google…';
  const authorization=osraDriveAuthorize(true);await authorization;osraDriveSetStatus('تم اختيار حساب Google. اضغط «مزامنة الآن» لإكمال الربط مع مجلد Drive.');toast('تم اختيار حساب Google؛ لم تبدأ المزامنة بعد.');
 }catch(e){osraDriveSetStatus(e.message||'تعذر اختيار حساب Google.');toast(e.message||'تعذر اختيار حساب Google.')}
}
async function osraDriveConnect(){
 try{
  if(osraDriveBusy)return;if(!navigator.onLine)throw new Error('لا يوجد اتصال بالإنترنت؛ اتصل بالشبكة أولًا.');
  if(!window.google?.accounts?.oauth2){osraDriveSetStatus('جارٍ تحميل خدمة Google؛ بعد اكتمال التحميل اضغط اختيار الحساب مرة أخرى.');await osraDriveLoadIdentity();toast('اكتمل تحميل Google. اضغط «اختيار حساب Google ثم المزامنة» لفتح نافذة الحساب.');return}
  osraDriveToken='';osraDriveAccountEmail='';const account=document.getElementById('osraDriveAccount');if(account)account.textContent='اختر الحساب في نافذة Google…';
  // The call to requestAccessToken happens synchronously before the first await below.
  const authorization=osraDriveAuthorize(true);await authorization;await osraDriveSyncNow();
 }catch(e){osraDriveSetStatus(e.message||'تعذر الاتصال.');toast(e.message||'تعذر الاتصال بـ Drive.')}
}
async function osraDriveSaveConfig(){const clientId=$('#osraDriveClientId')?.value.trim()||'',folderId=$('#osraDriveFolderId')?.value.trim()||'',targetEmail=$('#osraDriveTargetEmail')?.value.trim().toLowerCase()||'';if(!clientId||!folderId){toast('أدخل Client ID ومعرّف المجلد.');return}if(targetEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(targetEmail)){toast('اكتب بريد Google صحيحًا أو اترك الحقل فارغًا.');return}if(targetEmail&&osraDriveAccountEmail&&targetEmail!==osraDriveAccountEmail){osraDriveToken='';osraDriveTokenClient=null;osraDriveAccountEmail=''}osraDriveConfig.clientId=clientId;osraDriveConfig.folderId=folderId;osraDriveConfig.targetEmail=targetEmail;osraDriveConfig.selectedAlbumIds=[...document.querySelectorAll('.osra-drive-album:checked')].map(x=>x.value);saveOsraDriveConfig();osraDriveLoadIdentity().catch(e=>console.warn('Google Identity preload:',e));closeModal();osraDriveSetStatus('حُفظت الإعدادات. مكتبة Google تُحمّل؛ اضغط اختيار الحساب لبدء الربط.');renderNoAnim(true)}
async function osraDriveAutoSync(){if(!navigator.onLine||!osraDriveConfig.clientId||!osraDriveConfig.folderId||!osraDriveToken)return;try{await osraDriveSyncNow()}catch(e){osraDriveSetStatus(e.message||'المزامنة التلقائية متوقفة؛ اختر حساب Google لإعادة الاتصال.')}}
// R83: Drive auto-sync intentionally disabled until an end-to-end OAuth test passes.
// R83: keep legacy Drive configuration intact; no silent sync attempts.
// R72: preload Google's identity client so a real tap on Connect can launch its OAuth popup.
// The page's CSP below explicitly allows this script and the Google APIs used by the Drive adapter.
setTimeout(()=>{osraDriveLoadIdentity().catch(err=>{console.warn('Google Identity Services did not preload:',err);osraDriveSetStatus(err?.message||'تعذر تحميل مكتبة تسجيل الدخول من Google. تحقق من اتصال الإنترنت.');})},700);

// ==================== End R68 Drive sync ====================

function pageSettings(){const ex=state.excludedPhotos.length;const danceModels=['small','legacy62','legacy','large','garden'];const danceHidden=state.settings.danceModelMode==='hidden';const danceSelected=danceHidden?[]:(Array.isArray(state.settings.danceModelSelection)?state.settings.danceModelSelection.filter(x=>danceModels.includes(x)):['small']);const danceAllSelected=danceSelected.length===danceModels.length;return `<div class="inner">${scanProgressCard()}${linkProgressCard()}${hqBuildProgressCard()}${hqLastBuildCard()}${dataRecoveryCard()}${reindexRestorePool.length?`<div class="card scan-progress-card"><h3>↻ إعادة فهرسة مستبعدة معلقة</h3><p>هناك ${reindexRestorePool.length} صورة ما زالت في قائمة الاسترجاع الآمن. شغّل «السماح بها وإعادة فحصها» لإكمالها.</p></div>`:''}<div class="kicker">⚙ المزيد</div><h1 class="title">إعدادات OsRa</h1><div class="cards">${highResBrandSettingsPanel()}<div class="card couple-setting-card"><h3>🧍‍♂️🧍‍♀️ ظهور أسامة ورانيا</h3><p class="meta">إعداد مستقل عن تشغيل الاحتفالات: يمكنك إخفاء الشخصيتين مع إبقاء الرسائل والمؤثرات، أو إظهارهما في المشاهد وحركة قلب الصفحات.</p><div class="actions"><button class="btn ${coupleCharactersAreEnabled()?'primary':'danger'}" data-action="toggleCouple">${coupleCharactersAreEnabled()?'✅ الشخصيتان ظاهرتان — اضغط للإخفاء':'🚫 الشخصيتان مخفيتان — اضغط للإظهار'}</button><span class="meta">الاحتفالات ${surprisesAreEnabled()?'مفعلة':'متوقفة'} بشكل مستقل.</span></div></div><div class="card"><h3>🎀 تحكم شاشة البداية</h3><p class="meta">كل مفتاح مستقل عن الآخر. يمكنك إبقاء الشخصيات الصغيرة داخل الرسائل وإخفاء الموكب الجماعي فقط.</p><div class="actions"><button class="btn ${mascotParadeIsEnabled()?'primary':'danger'}" data-action="toggleMascotParade">${mascotParadeIsEnabled()?'✅ موكب الشخصيات ظاهر — اضغط للإخفاء':'🚫 موكب الشخصيات مخفي — اضغط للإظهار'}</button><button class="btn ${state.settings.showBootRibbon!==false?'primary':'danger'}" data-action="toggleBootRibbon">${state.settings.showBootRibbon!==false?'✅ الشريط الأحمر ظاهر — اضغط للإخفاء':'🚫 الشريط الأحمر مخفي — اضغط للإظهار'}</button></div></div><div class="card"><h3>📁 مكتبات الصور</h3><p>${sources.length?`تم ربط ${sources.length} مجلد${sources.length===1?'':'ات'} — المصدر الأساسي: ${esc(sourceLabel(sources[0]))}`:'غير مرتبطة'}</p><div class="actions"><button class="btn primary" data-action="folder">＋ إضافة مجلد / ألبوم</button><button class="btn" data-action="scan">↻ فحص المجلد المحدد</button><button class="btn" data-action="matchAlbumsByName">🔤 مطابقة الألبومات بالأسماء</button><button class="btn primary" data-action="linkAllSources">🔗 استعادة ربط كل الصور بضغطة واحدة</button><button class="btn" data-action="linkSourceAutoAlbum">🧭 اختر مجلد المصدر ودع OsRa يحدد الألبوم الناقص تلقائيًا</button><button class="btn primary" data-action="linkSourceBatchAutoAlbums">📚 مصدر شامل — مطابقة كل الألبومات ومراجعة الصور الزائدة</button>${state.settings.hideScanProgressCard?`<button class="btn" data-action="showScanProgressCard">↶ إظهار قائمة متابعة الفحص</button>`:''}<button class="btn" data-action="diag">تشخيص</button><button class="btn" data-action="duplicateManager">🔎 مراجعة التكرارات عند الطلب</button>${lastLinkReport?`<button class="btn" data-action="linkReport">🧾 آخر تقرير ربط</button>`:''}</div><p class="meta">${visiblePhotoCount()} صورة داخل الألبومات الظاهرة — ${allPhotos().length} سجل صور محفوظ إجمالًا. «استعادة ربط كل الصور بضغطة واحدة» يفحص كل المكتبات المسجلة ومجلداتها الفرعية، ويعيد ربط كل سجل صورة بملف أصلي مطابق دون مراجعة ألبوم وراء ألبوم. لا يستورد صورًا ولا يحذف بيانات؛ ويعرض تقريرًا بما تعذر التحقق منه.</p></div>${sourcesPanel()}<div class="card"><h3>🧹 الصور المستبعدة من الفهرس</h3><p>${ex} صورة مستبعدة حاليًا. الأصل يبقى في مجلد الهاتف ولا يُحذف.</p><p class="meta">إعادة الفحص العادي لا تعيد أي صورة مستبعدة. هذا الزر وحده هو الذي يرفع الاستبعاد، ثم يعيد إدخال الصور التي تجد أصولها مع محاولة استرجاع ترتيبها وألبوماتها السابقة.</p><button class="btn" data-action="restoreExcluded" ${ex||reindexRestorePool.length?'':'disabled'}>↻ السماح بها وإعادة فحصها</button></div><div class="card"><h3>📅 التواريخ</h3><div class="formgrid">${field('setStart','بداية قصتنا',state.settings.startDate,'date')}${field('setEng','تاريخ الخطوبة',state.settings.engagementDate,'date')}${field('setBirth','عيد ميلاد رانيا',state.settings.birthdayRania,'date')}</div></div>${countdownsPanel()}${mascotAndNightSettingsPanel()}${surpriseBuiltinMessagesPanel()}<div class="card surprise-settings-card"><h3>🎉 الرسائل الرومانسية والاحتفالات</h3><p class="meta">وقت الظهور هو الفاصل الفعلي بين بداية كل رسالة والتي تليها. وسرعة الحركة إعداد مستقل.</p><label class="field"><span>وقت الظهور والفاصل الزمني</span><select id="surpriseTimingSetting" class="setting-select"><option value="3" ${state.settings.surpriseTiming==='3'?'selected':''}>كل 3 ثوانٍ</option><option value="5" ${state.settings.surpriseTiming==='5'?'selected':''}>كل 5 ثوانٍ</option><option value="10" ${state.settings.surpriseTiming==='10'?'selected':''}>كل 10 ثوانٍ</option><option value="20" ${state.settings.surpriseTiming==='20'?'selected':''}>كل 20 ثانية</option><option value="30" ${state.settings.surpriseTiming==='30'?'selected':''}>كل 30 ثانية</option><option value="60" ${state.settings.surpriseTiming==='60'?'selected':''}>كل دقيقة</option><option value="180" ${state.settings.surpriseTiming==='180'?'selected':''}>كل 3 دقائق</option></select></label><label class="field"><span>سرعة حركة الرسالة</span><select id="surpriseSpeedSetting" class="setting-select"><option value="fast" ${state.settings.surpriseSpeed==='fast'?'selected':''}>سريع</option><option value="normal" ${state.settings.surpriseSpeed==='normal'?'selected':''}>متوسط</option><option value="slow" ${state.settings.surpriseSpeed==='slow'?'selected':''}>بطيء</option><option value="random-fast" ${state.settings.surpriseSpeed==='random-fast'?'selected':''}>عشوائي سريع</option><option value="random-all" ${state.settings.surpriseSpeed==='random-all'?'selected':''}>عشوائي للكل</option></select></label><div class="meta" id="surpriseTimingHint">الفاصل: ${surpriseTimingLabel()} • الحركة: ${surpriseSpeedLabel()}</div><div class="field osra-dance-selection"><b>اختيار نماذج الرقص والاحتفال</b><p class="meta">اختَر نموذجًا واحدًا لتشغيله وحده، أو حدّد عدة نماذج لتعمل بالتتابع. «الكل» يشغّل النماذج الخمسة.</p><div class="osra-dance-picks"><label><input type="checkbox" id="dancePickAll" ${danceAllSelected?'checked':''}> <b>الكل — النماذج الخمسة بالتتابع</b></label><label><input class="dance-model-pick" type="checkbox" value="small" ${danceSelected.includes('small')?'checked':''}> الاحتفال الصغير الأصلي — الضحك والغمز والنط والحركات</label><label><input class="dance-model-pick" type="checkbox" value="legacy62" ${danceSelected.includes('legacy62')?'checked':''}> نموذج 62 — الجاكيت الأزرق والفستان البنفسجي (9 أوضاع كاملة)</label><label><input class="dance-model-pick" type="checkbox" value="legacy" ${danceSelected.includes('legacy')?'checked':''}> نموذج 67 — الرقص الثنائي القديم (23 إطارًا كاملًا آمنًا)</label><label><input class="dance-model-pick" type="checkbox" value="large" ${danceSelected.includes('large')?'checked':''}> الرقص الكبير الجديد — الهودي الأبيض والفستان الوردي (24 إطارًا)</label><label><input class="dance-model-pick" type="checkbox" value="garden" ${danceSelected.includes('garden')?'checked':''}> نموذج الحديقة والزهور — الجاكيت الأزرق والفستان البنفسجي (6 لقطات من اللوحة الأصلية)</label><label><input type="checkbox" id="danceHideAll" ${danceHidden?'checked':''}> إخفاء الشخصيات والرقصات</label></div><div class="garden-model-preview"><img src="${OSRA_GARDEN_COVER}" alt="نموذج أسامة ورانيا وسط الزرع والزهور" loading="lazy"><span>معاينة نموذج الحديقة والزهور — صور الرقص مأخوذة من اللوحة الأصلية وليست إطارات مستقلة عالية الدقة.</span></div></div><p class="meta">النموذج الصغير يحتفظ بحركاته الأصلية الثماني وأضيفت له ثماني مجموعات جديدة. الصور القديمة باقية كما هي. احفظ الاختيار لتطبيقه في الاحتفال التالي.</p></div><div class="card surprise-custom-messages-card"><h3>💌 رسائل رومانسية تلقائية</h3><p class="meta">أي رسالة تضيفها هنا تدخل مباشرة في قائمة الرسائل التي تظهر عشوائيًا، وتُحفظ مع بيانات OsRa.</p><div class="actions" style="margin-bottom:10px"><button class="btn primary" data-action="addSurpriseMessage">＋ إضافة رسالة</button><button class="btn" data-action="toggleSurpriseMessagesList">${showSurpriseMessagesList?'إخفاء الرسائل المحفوظة':'📚 عرض الرسائل المحفوظة'} (${(state.settings.customSurpriseMessages||[]).length})</button></div>${showSurpriseMessagesList?`<div class="cards">${(state.settings.customSurpriseMessages||[]).length?(state.settings.customSurpriseMessages||[]).map((msg,idx)=>{const opt=state.settings.customSurpriseMessageOptions?.[msg]||{presentation:'random',motion:'random',frequency:'interval'};const modeLabel=opt.presentation==='random'?'عرض عشوائي':opt.presentation==='ticker'?'شريط علوي':opt.presentation==='balloon'?'بالون':opt.presentation==='classic'?'مشهد كلاسيكي':`بطاقة ${String(opt.presentation||'').replace('scene-','')}`;const motionLabel=opt.motion==='random'?'حركة عشوائية':opt.motion;const frequencyLabel=opt.frequency==='daily'?'مرة يوميًا':opt.frequency==='weekly'?'مرة أسبوعيًا':'مع كل دورة';return `<div class="card surprise-custom-message-item"><div style="flex:1;min-width:0"><b>💌</b> <span style="overflow-wrap:anywhere">${esc(msg)}</span><div class="meta">${esc(modeLabel)} • ${esc(motionLabel)} • ${esc(frequencyLabel)}</div></div><div class="actions"><button class="btn small" data-action="editSurpriseMessage" data-id="${idx}">تعديل</button><button class="btn small danger" data-action="deleteSurpriseMessage" data-id="${idx}">حذف</button></div></div>`}).join(''):`<div class="empty">لم تضف رسائل مخصصة بعد.</div>`}</div>`:''}</div>${surpriseMethodsPanel()}${surpriseHistoryPanel()}<div class="card"><h3>📱 التواصل</h3><div class="formgrid">${field('setOsama','رقم أسامة',state.settings.osamaPhone,'tel')}${field('setRania','رقم رانيا',state.settings.raniaPhone,'tel')}${field('setWA','رابط واتساب',state.settings.whatsappUrl,'url')}</div><button class="btn primary" data-action="settingsSave" style="margin-top:10px">حفظ</button></div><div class="card"><h3>💾 النسخة الاحتياطية والأمان</h3><p>النسخة تحفظ بيانات OsRa ومراجع الصور وتواريخ التقاط EXIF والإخفاء والاستبعاد واختيار ألبومات صورة اليوم ومعاينات مصغرة خفيفة، وليست الملفات الأصلية.</p><p class="meta">نسخة البيانات القديمة تظل كما هي. مصدر الصور عالي الجودة منفصل عنها ولا يدخل في قاعدة OsRa اليومية.</p><div class="actions"><button class="btn primary" data-action="chooseBackup">📁 تحديد مكان الحفظ</button><button class="btn" data-action="backup">💾 حفظ نسخة الآن</button><button class="btn" data-action="restore">↩ استرجاع ملف كامل</button><button class="btn" data-action="restoreMerge">📦 استيراد ودمج نسخة</button><button class="btn" data-action="restoreSafety">🛟 استرجاع آخر نسخة أمان</button></div><div class="meta">${backupFileHandle?`ملف النسخة: ${esc(backupFileHandle.name||'محدد')}${backupMeta.lastSavedAt?' — آخر حفظ: '+new Date(backupMeta.lastSavedAt).toLocaleString('ar-EG'):''}`:'لم تحدد ملفًا ثابتًا بعد. عند الحفظ الأول سيطلب منك OsRa اختيار المكان.'}</div></div>${osraDriveSettingsCard()}<div class="card"><h3>🖼️ مصدر الصور عالي الجودة</h3><p>اختر جودة مصدر HQ عند بدء الإنشاء: Original يحفظ الصورة كما هي، وCompact للضغط الشديد جدًا (2048px / WebP 88%)، وBalanced للضغط المتوسط (2560px / WebP 92%). كل وضع محفوظ في مجلد مستقل، ولا يتغير ملف الصورة الأصلي.</p><p class="meta">يدخل فقط الصور الموجودة في ألبومات ظاهرة. الصور المخفية أو التي أزلتها من الألبومات أو المستبعدة من الفهرس لا تُنسخ كملفات هنا؛ تبقى معلوماتها فقط داخل Backup البيانات.</p><div class="actions"><button class="btn primary" data-action="buildHQSource">🖼️ إنشاء / تحديث مصدر HQ</button><button class="btn" data-action="hqZip">📦 إنشاء ZIP للمشاركة</button><button class="btn" data-action="linkHQSource">🔗 ربط مصدر HQ موجود</button>${hqSourceHandle?`<button class="btn" data-action="clearHQSource">فصل مصدر HQ</button>`:''}</div><div class="meta">${hqSourceHandle?`مصدر HQ مرتبط: ${esc(hqSourceMeta.name||'OsRa_HQ_Source')} — ${hqIndex.size} صورة، والربط يقرأ manifest فقط بدون فحص الصور.`:'لا يوجد مصدر HQ مرتبط حاليًا.'}</div><div class="notice" style="margin-top:10px">يمكنك تشغيل كل وضع بجانب الآخر؛ الملفات السابقة لا تُحذف عند تغيير الجودة. Compact يُحفظ في HQ_compact، وBalanced في HQ_balanced، وOriginal في مجلد الصور الأصلي داخل المصدر.</div></div></div></div>`}
function field(id,l,v,t){return `<div class="field"><label>${l}</label><input id="${id}" type="${t}" value="${esc(v||'')}"></div>`}
function pageAbout(){return `<div class="inner"><div class="kicker">♥ عن OsRa</div><h1 class="title">عن البرنامج</h1><div class="card dedication-card"><div class="about-text"><p><b>إلى أحب إنسانة إلى قلبي</b> ♥️💛❤️</p><p>إلى تلك التي أضاءت سماء حياتي،<br>بل هي التي جعلت لحياتي سماء.</p><p>إهداء إلى جميلتي، وحبيبتي، وملاكي الصغير...<br>إلى القلب العجيب، والوجه الجميل، والابتسامة الرقيقة المنعشة،<br>يا من يسكنكِ كل شيء جميل.</p><p>يا من بها رقة وصفاء وطهارة السماء،<br>مع قوة وعنفوان ورهوان 😉 الأرض<br>التقيا وتلاقيا.</p><p>إهداء إلى تلك اليد الصغيرة،<br>التي تحمل حبًا كبيرًا،<br>وتتفتح بلمساتها أزهار سماوية،<br>مانحةً إياها الأبدية والحب والجمال.</p><p>إلى صوت همساتك،<br>وضحكاتك العفوية،<br>وإلى غمازة الخد اليمين...</p><p>أرسل قلبي وحبي، دائمًا وأبدًا،<br>لروحي... يا روحي، يا رنووووشي 😍😘</p><p>يا من أحببتها للمنتهى،<br>وأحبها، وسأحبها...</p><p><b>أحبك جدًا، وجداً، وجداًااا... ❤️</b></p><p><b>رانيا...<br>حبيبتي، ورفيقة دربي،<br>وأجمل ما أعطاني إِلهُ السَّمَاءِ.</b> ❤️</p></div></div><div class="security-note"><b>خصوصية OsRa</b><br>الصور الأصلية تبقى في مجلدكم المحلي. OsRa لا يرفع الصور إلى خادم، والمعاينات المخزنة هي داخل مساحة الموقع المحلية على الجهاز.</div></div>`}
function pageCalendar(){
 const d=new Date(calendarDate+'T00:00:00');if(!calendarCursor)calendarCursor=new Date(d.getFullYear(),d.getMonth(),1);const y=calendarCursor.getFullYear(),mon=calendarCursor.getMonth(),first=new Date(y,mon,1),days=new Date(y,mon+1,0).getDate(),start=(first.getDay()+6)%7;
 const visiblePics=[...visiblePhotoIds()].map(pid=>photos.get(pid)).filter(Boolean);const cells=[];for(let i=0;i<start;i++)cells.push('<div class="cal-day blank"></div>');for(let day=1;day<=days;day++){const ds=`${y}-${String(mon+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;const active=ds===calendarDate,mem=visibleMemories().some(m=>memoryOnAnnualDay(m,ds)),evt=state.events.some(e=>e.date===ds),pic=visiblePics.some(p=>p.capturedAt?.slice(0,10)===ds);cells.push(`<button class="cal-day ${active?'selected ':''}${mem?'has-memory ':''}${evt?'has-event ':''}${pic?'has-photo ':''}" data-action="calendarDay" data-date="${ds}"><b>${day}</b><span>${mem?'♥':''}${evt?' ◴':''}${pic?' 📷':''}</span></button>`)}
 const dayM=visibleMemories().filter(m=>memoryOnAnnualDay(m,calendarDate));const dayE=state.events.filter(e=>e.date===calendarDate);const dayP=visiblePics.filter(p=>p.capturedAt?.slice(0,10)===calendarDate);return `<div class="inner"><div class="kicker">📅 التقويم</div><h1 class="title">ذكرياتنا حسب التاريخ</h1><div class="calendar-head"><button class="btn" data-action="calendarPrev">‹ الشهر السابق</button><h3>${calendarCursor.toLocaleDateString('ar-EG',{year:'numeric',month:'long'})}</h3><button class="btn" data-action="calendarNext">الشهر التالي ›</button></div><div class="calendar-week">${['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'].map(x=>`<span>${x}</span>`).join('')}</div><div class="calendar-grid">${cells.join('')}</div><div class="line"></div><h3>📌 ${fmt(calendarDate)}</h3>${dayM.length?`<div class="cards">${dayM.map(m=>`<div class="card calendar-result"><div>${miniThumbs(m,6)}</div><div class="memory-body"><h3>${esc(m.title||'ذكرى')}</h3><div class="meta">${memoryOnAnnualDay(m,calendarDate)?'ضمن ذكرى متكررة سنويًا':'ضمن فترة الذكرى'} • ${rangeLabel(m)}</div><button class="btn small primary" data-action="memory" data-id="${m.id}">فتح الذكرى والصور</button></div></div>`).join('')}</div>`:`<div class="empty">لا توجد ذكريات مسجلة تغطي هذا اليوم.</div>`}${dayE.length?`<div class="line"></div><h3>◴ محطات في هذا اليوم</h3><div class="cards">${dayE.map(e=>`<div class="card"><b>${esc(e.title)}</b><p>${esc(e.description||'')}</p></div>`).join('')}</div>`:''}${dayP.length?`<div class="line"></div><h3>📷 صور التُقطت في هذا اليوم</h3><div class="gallery mini-calendar-gallery">${dayP.map(p=>`<button class="thumb" data-action="photo" data-id="${p.id}"><img data-thumb="${p.id}" alt="${esc(p.name)}"></button>`).join('')}</div>`:`${!dayM.length&&!dayE.length?'':'<div class="note">لا توجد صور لها تاريخ التقاط EXIF في هذا اليوم.</div>'}`}</div>`
}
function pageHTML(s){return s==='home'?pageHome():s==='memories'?pageMemories():s==='calendar'?pageCalendar():s==='story'?pageStory():s==='dreams'?pageDreams():s==='spiritual'?pageSpiritual():s==='messages'?pageMessages():s==='about'?pageAbout():pageSettings()}
function hideBootSplash(){return new Promise(resolve=>{const el=document.getElementById('bootSplash');if(!el||el.classList.contains('boot-done')){resolve();return}const elapsed=performance.now()-(window.__osraBootAt||performance.now());const wait=Math.max(0,3000-elapsed);setTimeout(()=>requestAnimationFrame(()=>{el.classList.add('boot-done');setTimeout(resolve,460)}),wait)})}
function renderNoAnim(preserveScroll=false){resetAlbumBookTurn();const oldInner=$('#currentPage .inner');const scrollTop=preserveScroll?(oldInner?.scrollTop||0):0;const scrollLeft=preserveScroll?(oldInner?.scrollLeft||0):0;$('#currentPage').innerHTML=pageHTML(section);const occasionBanner=occasionTodayBanner();if(occasionBanner)$('#currentPage').insertAdjacentHTML('afterbegin',occasionBanner);hydrate();setNav();updateSelectionCount();requestAnimationFrame(()=>{fitAlbumBookStage();if(preserveScroll){const inner=$('#currentPage .inner');if(inner){inner.scrollTop=scrollTop;inner.scrollLeft=scrollLeft}}if(section==='home')maybeRunOccasionCelebrations()})}
function navigate(to,dir=1){if(to===section||busy)return;resetAlbumBookTurn();showPageTurnCouple(dir);busy=true;const book=$('#book'),current=$('#currentPage'),back=$('#backPage'),duration=760;back.innerHTML=pageHTML(to);hydrate();book.classList.remove('turn-next','turn-prev');requestAnimationFrame(()=>book.classList.add(dir>0?'turn-next':'turn-prev'));paperSound(duration);setTimeout(()=>{section=to;current.innerHTML=pageHTML(section);back.innerHTML='';book.classList.remove('turn-next','turn-prev');busy=false;hydrate();setNav();updateSelectionCount()},duration)}
const thumbObserver=('IntersectionObserver' in window)?new IntersectionObserver(entries=>{for(const ent of entries){if(!ent.isIntersecting)continue;thumbObserver.unobserve(ent.target);queueThumbHydrate(ent.target)}},{rootMargin:'800px 0px'}):null;
async function getThumbBlob(id){if(thumbCache.has(id))return thumbCache.get(id);let b=null;try{const rec=await get('thumbs',id);b=rec?.blob||null}catch{}if(!b){const legacy=await get('photos',id).catch(()=>null);b=legacy?.thumbBlob||null}if(b){thumbCache.set(id,b);while(thumbCache.size>THUMB_CACHE_MAX){const first=thumbCache.keys().next().value;thumbCache.delete(first)}}return b}
function markThumbUnavailable(el){if(!el)return;el.dataset.thumbBound='';el.dataset.thumbQueued='';el.classList.add('thumb-unavailable');el.removeAttribute('src')}
function bindThumbBlob(el,b,isOriginal=false){if(!el||!b)return false;const u=URL.createObjectURL(b);el.dataset.thumbBound='1';el.dataset.thumbQueued='';el.classList.remove('thumb-unavailable');if(isOriginal){el.dataset.originalFallback='1';el.classList.add('original-direct-fallback')}el.loading='eager';el.decoding='async';const cleanup=()=>{try{URL.revokeObjectURL(u)}catch{}el.removeEventListener('load',onLoad);el.removeEventListener('error',onError)};const onLoad=()=>cleanup();const onError=()=>{cleanup();el.dataset.thumbBound='';if(isOriginal){markThumbUnavailable(el);return}const p=photos.get(el.dataset.thumb);hydrateMissingThumbFromOriginal(el,p).then(ok=>{if(!ok)markThumbUnavailable(el)}).catch(()=>markThumbUnavailable(el))};el.addEventListener('load',onLoad,{once:true});el.addEventListener('error',onError,{once:true});el.src=u;return true}
function setThumbElement(el,b){return bindThumbBlob(el,b,false)}
async function resolveThumbFallbackBlob(p){
 if(!p?.id||p.excluded)return null;
 let pending=thumbFallbackPromises.get(p.id);
 if(!pending){
  pending=(async()=>{
   const found=await findOriginalFile(p,false);if(!found?.file)return null;
   let small=null;try{small=await thumb(found.file)}catch{}
   if(small){thumbCache.set(p.id,small);while(thumbCache.size>THUMB_CACHE_MAX){thumbCache.delete(thumbCache.keys().next().value)}await put('thumbs',{id:p.id,blob:small,version:THUMB_VERSION}).catch(()=>{});return {blob:small,original:false}}
   return {blob:found.file,original:true};
  })().finally(()=>thumbFallbackPromises.delete(p.id));
  thumbFallbackPromises.set(p.id,pending);
 }
 try{return await pending}catch{return null}
}
async function hydrateMissingThumbFromOriginal(el,p){
 if(!el||!p||el.dataset.originalFallbackBound==='1'||el.dataset.originalFallback==='1')return false;
 el.dataset.originalFallbackBound='1';
 const fallback=await resolveThumbFallbackBlob(p);
 if(!fallback){el.dataset.originalFallbackBound='';return false}
 return bindThumbBlob(el,fallback.blob,fallback.original);
}
async function hydrateThumbBatch(elements){
 const els=[...new Set([...elements].filter(el=>el&&el.dataset.thumbBound!=='1'))];if(!els.length)return;
 const byId=new Map();for(const el of els){const pid=el.dataset.thumb,p=photos.get(pid);if(!p?.id||p.excluded)continue;const list=byId.get(p.id)||[];list.push(el);byId.set(p.id,list)}if(!byId.size)return;
 let batch=new Map();try{batch=await getThumbBlobsBatch([...byId.keys()])}catch(e){console.warn('thumbnail batch read failed',e)}
 const missing=[];for(const [pid,photoEls] of byId){const blob=batch.get(pid);if(blob){for(const el of photoEls)setThumbElement(el,blob)}else missing.push({pid,photoEls})}
 // One source lookup per photo; every visible copy of that thumbnail receives the real image.
 for(let i=0;i<missing.length;i+=3){await Promise.all(missing.slice(i,i+3).map(async item=>{const p=photos.get(item.pid);const results=await Promise.all(item.photoEls.map(el=>hydrateMissingThumbFromOriginal(el,p).catch(()=>false)));if(!results.some(Boolean))for(const el of item.photoEls)markThumbUnavailable(el)}))}
}
function queueThumbHydrate(el){if(!el||el.dataset.thumbBound==='1'||el.dataset.thumbQueued==='1'||el.classList.contains('thumb-unavailable'))return;el.dataset.thumbQueued='1';thumbHydrateQueue.add(el);if(thumbHydrateTimer)return;thumbHydrateTimer=setTimeout(async()=>{thumbHydrateTimer=0;const batch=[...thumbHydrateQueue];thumbHydrateQueue.clear();await hydrateThumbBatch(batch)},0)}
function hydrate(root=document){const els=[...(root.querySelectorAll?.('[data-thumb]')||[])];if(!els.length)return;const first=els.slice(0,24),rest=els.slice(24);for(const el of first){el.loading='eager';el.decoding='async';if(el.dataset.thumbBound!=='1')queueThumbHydrate(el)}for(const el of rest){el.loading='eager';el.decoding='async';if(el.dataset.thumbBound==='1')continue;if(thumbObserver)thumbObserver.observe(el);else queueThumbHydrate(el)}}

function go(to){const order=['home','memories','calendar','story','dreams','spiritual','messages','settings','about'];if(to==='memories'&&section!=='memories')albumBookIndex=0;navigate(to,order.indexOf(to)>order.indexOf(section)?1:-1)}
async function resolve(root,relPath){const parts=String(relPath||'').split('/').filter(Boolean);if(!parts.length)throw new Error('مسار صورة فارغ');let dir=root;for(let i=0;i<parts.length-1;i++){dir=await dir.getDirectoryHandle(parts[i],{create:false})}return dir.getFileHandle(parts.at(-1),{create:false})}
let pendingFolderMatch=null;
async function manualLinkAlbumFromFolder(memoryId,photoId=null,origin='album'){
 closeModal();const m=state.memories.find(x=>String(x.id)===String(memoryId));if(!m||!window.showDirectoryPicker){toast('اختيار مجلد المصدر غير متاح في هذا المتصفح.');return}if(!isSecureContext){toast('OsRa يحتاج إلى HTTPS لاختيار مجلد المصدر.');return}if(scanLock||busy){toast('أنهِ عملية الربط الحالية أولًا.');return}
 const missingBefore=(m.photoIds||[]).map(pid=>photos.get(pid)).filter(p=>isPhotoRecord(p)&&!hasOriginalLink(p)&&(!photoId||String(p.id)===String(photoId)));if(!missingBefore.length){toast('هذه الصورة/هذا الألبوم لا يحتوي صورًا ناقصة المصدر حاليًا.');return}
 manualLinkSession=manualLinkSession||{cancelled:false,history:[]};manualLinkSession.cancelled=false;manualLinkSession.history=manualLinkSession.history||[];
 try{
  const chosen=await window.showDirectoryPicker({mode:'read'});let source=await getSourceByHandle(chosen),relPath='';if(!source){const containing=await findContainingSource(chosen);if(containing){source=containing.source;relPath=normalizeFolderRelPath(containing.relPath)}}
  const tempSource=source||{id:id('src'),name:chosen.name||'مجلد مصدر',handle:chosen,asAlbum:false,directAlbumFolder:false,mergeIntoMemoryId:'',createdAt:Date.now()};
  if(!(await ensureSourcePermission(tempSource,true))){manualLinkSession.history.push({albumId:m.id,albumTitle:m.title||m.album||'ألبوم',sourceId:tempSource.id,sourceName:sourceLabel(tempSource),folderPath:relPath,filesScanned:0,matched:0,missingBefore:missingBefore.length,rejected:true,error:'لم يُمنح إذن قراءة المصدر.',createdAt:Date.now()});refreshLinkReportAfterManual();toast('لم يُمنح إذن قراءة المصدر. اختر مصدرًا آخر.');return}
  manualLinkSession.running=true;const statusId='manualLinkStatus';modal(`<h2>🔗 التحقق من مصدر «${esc(m.title||'الألبوم')}»</h2><p id="${statusId}">جارٍ فحص المجلد وكل ما بداخله…</p><p class="meta">لن يُحفظ المصدر ضمن ربط الألبوم إلا إذا تم التحقق من صورة واحدة على الأقل.</p><div class="actions"><button class="btn danger" data-action="cancelManualLink">إلغاء</button></div>`);
  const status=$('#'+statusId),wanted=missingBefore.map(p=>({photo:p,album:m,folderPath:''}));const fb=await buildRecursiveNameIndex(chosen,'',wanted,info=>{if(status)status.textContent=`فحص ${info.filesSeen||0} ملفًا… وجد ${info.candidates||0} مرشحًا`});manualLinkSession.running=false;if(manualLinkSession?.cancelled){manualLinkSession.cancelled=false;return}
  const staged=[];for(const p of missingBefore){const row=folderCandidate({photo:p},fb);if(!row)continue;try{const file=await row.entry.getFile();const identity=row.__osraIdentity||await verifyExactPhotoCandidate(p,file);if(!identity.matched)continue;const actualRel=relPath?normalizeFolderRelPath(relPath+'/'+row.relPath):normalizeFolderRelPath(row.relPath);staged.push({p,row,file,identity,actualRel})}catch{}}
  if(!staged.length){manualLinkSession.history.push({albumId:m.id,albumTitle:m.title||m.album||'ألبوم',sourceId:tempSource.id,sourceName:sourceLabel(tempSource),folderPath:relPath,filesScanned:fb.filesSeen||0,matched:0,missingBefore:missingBefore.length,rejected:true,createdAt:Date.now()});refreshLinkReportAfterManual();modal(`<h2>❌ اختيار غير مناسب</h2><p>لم يتم العثور على أي صورة مطابقة للصور المتبقية في الألبوم داخل المصدر المختار.</p><p class="meta">لم يتم ربط الألبوم بهذا المصدر ولم يتم اعتماد أي رابط. اختر مصدرًا آخر أو جرّب البحث البصري.</p><div class="actions"><button class="btn primary" data-action="retryManualLink" data-id="${esc(m.id)}" data-photo-id="${esc(photoId||'')}" data-origin="${esc(origin)}">📁 اختيار مصدر آخر</button>${origin==='report'?`<button class="btn" data-action="startVisualFallback" data-id="${esc(m.id)}">🔍 تجربة البحث البصري</button>`:''}<button class="btn" data-action="closeModal">إغلاق</button></div>`);return}
  if(!source){sources.push(tempSource);source=tempSource}
  let linked=0;const parents=new Set();for(const x of staged){const had=photoLocations(x.p).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===String(x.actualRel));markPhotoLinkVerified(x.p,source.id,x.actualRel);const link=photoLocations(x.p).find(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===String(x.actualRel));if(link){link.name=x.file.name;link.size=Number(x.file.size)||0;link.lastModified=Number(x.file.lastModified)||0;link.mimeType=x.file.type||link.mimeType||'';link.contentKey=x.identity?.key||link.contentKey||'';link.fingerprint=x.identity?.fingerprint||link.fingerprint||'';link.verified=true;link.verifiedAt=Date.now()}await savePhoto(x.p);photos.set(x.p.id,x.p);if(!had)linked++;const parts=x.actualRel.split('/').filter(Boolean);parents.add(normalizeFolderRelPath(parts.slice(0,-1).join('/')))}
  manualLinkSession.history.push({albumId:m.id,albumTitle:m.title||m.album||'ألبوم',sourceName:sourceLabel(source),folderPath:relPath,filesScanned:fb.filesSeen||0,matched:linked,missingBefore:missingBefore.length,createdAt:Date.now()});
  // Only remember a folder as an album shortcut when every accepted file came from that same folder.
  if(parents.size===1)addAlbumLinkFolder(m,source.id,[...parents][0],!normalizeAlbumLinkFolders(m).length);m.userEdited=true;normalizeState();await persistSources();await save();closeModal();refreshLinkReportAfterManual();const remaining=remainingPhotoIdsForAlbum(m).length;toast(`✅ تم التحقق وربط ${linked} صورة من «${sourceLabel(source)}» (${fb.filesSeen||0} ملفًا فُحص).${remaining?` يتبقى ${remaining} صورة.`:' اكتمل الألبوم.'}`);renderNoAnim();
  if(origin==='report'){if(lastLinkReport)linkReportModal(lastLinkReport);else showAlbumLinkFinalReport(m.id)}else if(remaining)showManualLinkNext(m.id);else showAlbumLinkFinalReport(m.id);
 }catch(e){if(manualLinkSession)manualLinkSession.running=false;if(e?.name==='AbortError')return;if(e?.message==='MANUAL_LINK_CANCELLED'){toast('تم إلغاء الربط دون حفظ مصدر أو روابط جديدة.');return}console.error(e);toast('تعذر التحقق من المجلد المختار. لم يتم اعتماد مصدر جديد تلقائيًا.')}
}
function manualHistoryForAlbum(memoryId){return manualLinkSession?.history?.filter(x=>String(x.albumId)===String(memoryId))||[]}
function refreshLinkReportAfterManual(){
 const ids=[...visiblePhotoIds()],total=ids.length,linkedIds=ids.filter(pid=>hasOriginalLink(photos.get(pid))),missing=ids.filter(pid=>{const p=photos.get(pid);return isPhotoRecord(p)&&!hasOriginalLink(p)});
 const summaries=[...(lastLinkReport?.sourceSummaries||[])];for(const h of (manualLinkSession?.history||[])){const key=`manual::${h.sourceName}::${h.folderPath||''}::${h.albumId}`;if(!summaries.some(x=>x.key===key))summaries.push({key,name:h.sourceName,targets:h.missingBefore||0,matched:h.matched||0,linked:h.matched||0,verified:0,alreadyLinked:0,failed:h.rejected?Math.max(1,(h.matched||0)===0?1:0):0,filesScanned:h.filesScanned||0,manual:true,rejected:!!h.rejected,error:h.error||''})}
 lastLinkReport={...(lastLinkReport||{}),createdAt:Date.now(),sourcesCount:sources.length,totalPhotos:total,linkedPhotos:linkedIds.length,sourceSummaries:summaries,missing:missing.map(pid=>{const p=photos.get(pid);return {id:pid,name:p?.name||'',source:'',relPath:p?.relPath||'',albums:photoAlbumTitles(pid),reason:'ما زال بلا أصل مرتبط.'}})};
 put('library',{key:'lastLinkReport',value:structuredClone(lastLinkReport)}).catch(()=>{});
}
async function finishManualSources(){
 const incomplete=visibleMemories().map(m=>({m,missing:remainingPhotoIdsForAlbum(m).length})).filter(x=>x.missing);
 refreshLinkReportAfterManual();
 if(!incomplete.length){linkReportModal(lastLinkReport);return}
 modal(`<h2>🔍 انتهت المصادر اليدوية</h2><p class="note">كما طلبت، لم يعد هناك أي مجلد يدوي تريد تجربته. بقيت <b>${incomplete.reduce((n,x)=>n+x.missing,0)}</b> صورة بلا أصل. الآن فقط يمكنك تجربة المطابقة البصرية كحل أخير، وتحدد أنت نطاق البحث.</p><div class="cards">${incomplete.slice(0,80).map(({m,missing})=>`<div class="card"><b>📁 ${esc(m.title||'ألبوم')}</b><div class="meta">المتبقي: ${missing} صورة</div><div class="actions"><button class="btn small primary" data-action="startVisualFallback" data-id="${m.id}" data-exhausted="1">🔍 مطابقة بصرية لهذا الألبوم</button><button class="btn small" data-action="albumLinkFinalReport" data-id="${m.id}">🧾 تقرير</button></div></div>`).join('')}</div><div class="actions"><button class="btn" data-action="linkReport">🧾 التقرير الكامل الحالي</button><button class="btn" data-action="closeModal">إغلاق</button></div>`)
}
function showManualLinkNext(preferredId=''){
 const incomplete=visibleMemories().map(m=>({m,missing:remainingPhotoIdsForAlbum(m).length})).filter(x=>x.missing).sort((a,b)=>(a.m.id===preferredId?-1:0)-(b.m.id===preferredId?-1:0));
 if(!incomplete.length){showAlbumLinkFinalReport(preferredId);return}
 modal(`<h2>🔗 ربط الصور المتبقية</h2><p class="note">المصدر الذي يربط صفر صور يُرفض ولا يُحفظ. يمكنك إعطاء الألبوم أكثر من مصدر، وكل مصدر جديد يبحث في الصور المتبقية فقط.</p><p class="meta">اختر «📁 اختيار مصدر» لكل ألبوم يحتاج أصولًا. عندما تنتهي من كل المصادر التي تعرفها اضغط «✅ معنديش مصادر أخرى»؛ عندها فقط يظهر خيار المطابقة البصرية كحل أخير.</p><div class="cards">${incomplete.slice(0,80).map(({m,missing})=>`<div class="card"><b>📁 ${esc(m.title||'ألبوم')}</b><div class="meta">باقي ${missing} صورة بلا أصل</div><div class="actions"><button class="btn small primary" data-action="chooseManualLinkSource" data-id="${m.id}">📁 اختيار مصدر</button></div></div>`).join('')}</div><div class="actions"><button class="btn" data-action="finishManualSources">✅ معنديش مصادر أخرى</button></div>`);
}
function showAlbumLinkFinalReport(memoryId){
 const m=state.memories.find(x=>x.id===memoryId);if(!m){renderNoAnim();return}
 const total=(m.photoIds||[]).map(pid=>photos.get(pid)).filter(isPhotoRecord).length,linked=total-remainingPhotoIdsForAlbum(m).length,history=manualHistoryForAlbum(memoryId),sourceHtml=history.length?`<div class="line"></div><h3>📁 مصادر تم اختبارها</h3><div class="meta">${history.map(h=>`<div style="margin:5px 0"><b>${esc(h.sourceName||'مصدر')}</b> • فُحص ${h.filesScanned||0} صورة • ${h.rejected?'❌ رُفض — 0 صورة مرتبطة':`✅ ربط ${h.matched||0}`}</div>`).join('')}</div>`:'';
 modal(`<h2>🧾 تقرير «${esc(m.title||'الألبوم')}»</h2><div class="card"><p>إجمالي الصور: <b>${total}</b></p><p>الأصول المرتبطة: <b>${linked}</b></p><p>بدون أصل: <b>${Math.max(0,total-linked)}</b></p>${sourceHtml}</div><div class="actions">${total>linked?`<button class="btn primary" data-action="startVisualFallback" data-id="${m.id}">🔍 تجربة المطابقة البصرية</button>`:''}<button class="btn" data-action="linkReport">🧾 التقرير الكامل</button><button class="btn" data-action="closeModal">تم</button></div>`)
}
function remainingPhotoIdsForAlbum(m){return (m?.photoIds||[]).map(pid=>photos.get(pid)).filter(p=>isPhotoRecord(p)&&!hasOriginalLink(p)).map(p=>p.id)}
function showLinkWorkflow(){if(scanLock||busy){toast('هناك عملية ربط تعمل بالفعل.');return}if(!manualLinkSession||manualLinkSession.cancelled)manualLinkSession={cancelled:false,history:[]};showManualLinkNext()}
function openQuickLinkSourceChooser(memoryId,photoId=null,origin='album'){
 const candidates=photoId?visibleMemories().filter(m=>(m.photoIds||[]).some(pid=>String(pid)===String(photoId))):visibleMemories().filter(m=>!memoryId||String(m.id)===String(memoryId));
 const target=candidates[0]||state.memories.find(x=>String(x.id)===String(memoryId));
 const sample=photoId?photos.get(photoId):(target?photos.get(remainingPhotoIdsForAlbum(target)[0]):null);
 // Preserve the previous retry guard: don't keep sending the user back to folders already rejected for the current target set.
 const candidateIds=new Set(candidates.map(m=>String(m.id)));
 const rejectedSourceIds=new Set((manualLinkSession?.history||[])
  .filter(h=>candidateIds.has(String(h.albumId))&&h.rejected&&h.sourceId!=null)
  .map(h=>String(h.sourceId)));
 const eligible=sources.filter(src=>src?.handle&&!rejectedSourceIds.has(String(src.id)));
 const rows=eligible.map(src=>`<div class="quick-source-option"><div class="quick-source-detail"><b>📁 ${esc(sourceLabel(src))}</b><small>${src.id===activeSourceId?'المصدر المحدد حاليًا':'مجلد محفوظ'}</small></div><button class="btn small primary" data-action="linkSourceAutoAlbum" data-source-id="${esc(src.id)}" data-photo-id="${esc(photoId||'')}">اختيار هذا المجلد أولًا</button></div>`).join('');
 modal(`<h2>⚡ اختر مجلد الهاتف أولًا</h2><div class="card quick-link-target"><div class="quick-link-target-thumb">${sample?`<img data-thumb="${esc(sample.id)}" alt="">`:'🖼️'}</div><div><b>${photoId?`الصورة المطلوب العثور على أصلها: ${esc(sample?.name||'صورة')}`:'ربط المجلد بالألبوم الصحيح'}</b><p class="meta">ستختار مجلد الهاتف أولًا. يفحص OsRa الملفات ويتحقق من مطابقتها، ثم يعرض أسماء ألبومات OsRa المرشحة ونسبة المطابقة لتختار أنت الألبوم المناسب. لا يحفظ أي ربط أو مصدر جديد إذا لم يجد تطابقًا مؤكدًا.</p></div></div>${rows?`<h3>مجلدات محفوظة</h3><div class="quick-source-list">${rows}</div>`:''}<div class="actions"><button class="btn primary" data-action="linkSourceAutoAlbum" data-photo-id="${esc(photoId||'')}">📁 اختيار مجلد آخر من الهاتف</button><button class="btn" data-action="startVisualFallback" data-id="${esc(target?.id||memoryId||'')}">🔍 البحث البصري بدلًا من ذلك</button><button class="btn" data-action="closeModal">إلغاء</button></div>`);
 hydrate($('#modalBody'));
}
async function pickAlbumLinkSource(memoryId){return openQuickLinkSourceChooser(memoryId,null,'album')}
async function quickLinkFromSource(memoryId,sourceId,photoId=null,origin='album'){
 const m=state.memories.find(x=>String(x.id)===String(memoryId)),source=sources.find(x=>String(x.id)===String(sourceId));if(!m||!source?.handle){toast('المصدر المحدد غير متاح. اختر مصدرًا آخر.');return}if(scanLock||busy){toast('هناك عملية أخرى تعمل حاليًا.');return}
 const targets=(m.photoIds||[]).map(pid=>photos.get(pid)).filter(p=>isPhotoRecord(p)&&!hasOriginalLink(p)&&(!photoId||String(p.id)===String(photoId)));if(!targets.length){toast('لا توجد صور ناقصة الأصل في الهدف المحدد.');return}if(!(await ensureSourcePermission(source,true))){manualLinkSession=manualLinkSession||{history:[]};manualLinkSession.history.push({albumId:m.id,albumTitle:m.title||m.album||'ألبوم',sourceId:source.id,sourceName:sourceLabel(source),filesScanned:0,matched:0,missingBefore:targets.length,rejected:true,error:'لم يُمنح إذن قراءة المصدر.',createdAt:Date.now()});refreshLinkReportAfterManual();toast('لم يُمنح إذن المصدر. لم يتم ربط أي شيء.');return}
 manualLinkSession=manualLinkSession||{cancelled:false,history:[]};manualLinkSession.cancelled=false;manualLinkSession.running=true;const statusId='quickLinkStatus';modal(`<h2>⚡ التحقق من «${esc(sourceLabel(source))}»</h2><p id="${statusId}">جارٍ البحث عن ${targets.length} صورة في الألبوم الثابت «${esc(m.title||'ألبوم')}»…</p><div class="actions"><button class="btn danger" data-action="cancelManualLink">إلغاء البحث</button></div>`);const status=$('#'+statusId);
 try{
  const index=await buildRecursiveNameIndex(source.handle,'',targets.map(photo=>({photo,album:m,folderPath:''})),info=>{if(status)status.textContent=`فحص ${info.filesSeen||0} ملفًا في «${esc(sourceLabel(source))}»… ${info.candidates||0} مرشحًا`});manualLinkSession.running=false;if(manualLinkSession.cancelled){manualLinkSession.cancelled=false;return}
  const staged=[];for(const p of targets){const row=folderCandidate({photo:p},index);if(!row)continue;try{const f=await row.entry.getFile();const identity=row.__osraIdentity||await verifyExactPhotoCandidate(p,f);if(!identity.matched)continue;const rel=normalizeFolderRelPath(row.relPath);staged.push({p,row,f,identity,rel})}catch{}}
  if(!staged.length){manualLinkSession.history.push({albumId:m.id,albumTitle:m.title||m.album||'ألبوم',sourceId:source.id,sourceName:sourceLabel(source),filesScanned:index.filesSeen||0,matched:0,missingBefore:targets.length,rejected:true,createdAt:Date.now()});refreshLinkReportAfterManual();modal(`<h2>❌ لم تحدث مطابقة</h2><p>فُحص المصدر «${esc(sourceLabel(source))}» ولم يُعثر على أصل مطابق للصور المحددة.</p><p class="meta">لم يتم ربط الألبوم بهذا المصدر ولم يتم حفظه كرابط ناجح. جرّب مصدرًا آخر أو البحث البصري.</p><div class="actions"><button class="btn primary" data-action="retryManualLink" data-id="${esc(m.id)}" data-photo-id="${esc(photoId||'')}" data-origin="${esc(origin)}">↻ اختيار مصدر آخر</button><button class="btn" data-action="startVisualFallback" data-id="${esc(m.id)}">🔍 البحث البصري</button><button class="btn" data-action="closeModal">إغلاق</button></div>`);return}
  let linked=0;const parents=new Set();for(const x of staged){const had=photoLocations(x.p).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===String(x.rel));markPhotoLinkVerified(x.p,source.id,x.rel);const link=photoLocations(x.p).find(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===String(x.rel));if(link){link.name=x.f.name;link.size=Number(x.f.size)||0;link.lastModified=Number(x.f.lastModified)||0;link.mimeType=x.f.type||link.mimeType||'';link.contentKey=x.identity?.key||link.contentKey||'';link.fingerprint=x.identity?.fingerprint||link.fingerprint||'';link.verified=true;link.verifiedAt=Date.now()}await savePhoto(x.p);photos.set(x.p.id,x.p);if(!had)linked++;const parts=x.rel.split('/').filter(Boolean);parents.add(normalizeFolderRelPath(parts.slice(0,-1).join('/')))}
  manualLinkSession.history.push({albumId:m.id,albumTitle:m.title||m.album||'ألبوم',sourceName:sourceLabel(source),folderPath:parents.size===1?[...parents][0]:'',filesScanned:index.filesSeen||0,matched:linked,missingBefore:targets.length,createdAt:Date.now()});if(parents.size===1)addAlbumLinkFolder(m,source.id,[...parents][0],!normalizeAlbumLinkFolders(m).length);m.userEdited=true;normalizeState();await persistSources();await save();refreshLinkReportAfterManual();closeModal();toast(`✅ تم التحقق وربط ${linked} صورة من «${sourceLabel(source)}».${remainingPhotoIdsForAlbum(m).length?` يتبقى ${remainingPhotoIdsForAlbum(m).length} صورة.`:' اكتمل الألبوم.'}`);renderNoAnim();if(origin==='report'){if(lastLinkReport)linkReportModal(lastLinkReport);else showAlbumLinkFinalReport(m.id)}else if(remainingPhotoIdsForAlbum(m).length)showManualLinkNext(m.id);else showAlbumLinkFinalReport(m.id);
 }catch(e){if(manualLinkSession)manualLinkSession.running=false;if(e?.message==='MANUAL_LINK_CANCELLED'){toast('تم إلغاء عملية الربط دون حفظ أي نتيجة جديدة.');return}console.error(e);modal(`<h2>⚠️ تعذر التحقق من المصدر</h2><p>لم يتم اعتماد أي مطابقة جديدة. يمكنك اختيار مصدر مختلف والمحاولة مجددًا.</p><div class="actions"><button class="btn primary" data-action="retryManualLink" data-id="${esc(m.id)}" data-photo-id="${esc(photoId||'')}" data-origin="${esc(origin)}">اختيار مصدر آخر</button><button class="btn" data-action="closeModal">إغلاق</button></div>`)}
}

function visualCandidateScore(a,b){if(!a||!b)return 0;const pd=duplicateHamming(a.pHash,b.pHash),dd=duplicateHamming(a.dHash,b.dHash),ad=duplicateHamming(a.aHash,b.aHash);if(pd>18&&dd>22&&ad>22)return 0;const aspect=Math.min(1,Math.abs((a.aspect||1)-(b.aspect||1))/.12),bright=Math.min(1,Math.abs((a.brightness||0)-(b.brightness||0))/.25);return Math.max(0,1-(pd/64*.52+dd/64*.25+ad/64*.13+aspect*.05+bright*.05))}
async function openVisualFallbackForAlbum(memoryId,origin='album',photoId=null){const m=state.memories.find(x=>String(x.id)===String(memoryId));if(!m)return;visualLinkSession={albumId:m.id,roots:[],results:[],sourceRows:[],status:'idle',origin,filterPhotoId:photoId?String(photoId):null};await openVisualFallbackChooser()}
async function openVisualFallbackChooser(){
 const m=state.memories.find(x=>String(x.id)===String(visualLinkSession?.albumId));if(!m){toast('لم نحدد ألبومًا للمطابقة البصرية.');return}const remain=remainingPhotoIdsForAlbum(m).filter(pid=>!visualLinkSession.filterPhotoId||String(pid)===String(visualLinkSession.filterPhotoId));if(!remain.length){toast('لا توجد صور متبقية لهذا الألبوم.');return}const roots=visualLinkSession.roots||[];
 modal(`<h2>🔍 المطابقة البصرية القوية</h2><div class="card"><b>الألبوم: ${esc(m.title||'ألبوم')}</b><p>المتبقي: <b>${remain.length}</b> صورة بدون أصل.</p><p class="meta">اختر مجلدًا واحدًا أو عدة مجلدات، أو مجلدًا رئيسيًا ليُبحث داخله مع كل المجلدات الفرعية. هذه اقتراحات فقط ولن يتم الربط دون موافقتك.</p></div><div class="cards">${roots.length?roots.map((r,i)=>`<div class="card"><b>📁 ${esc(r.name||'مجلد')}</b><div class="meta">${r.relPath?`داخل المصدر: ${esc(r.relPath)}`:'نطاق كامل للمجلد المختار'}${r.fileCount!=null?` • ${r.fileCount} صورة`:''}</div><button class="btn small" data-action="visualCancelRoot" data-id="${i}">إزالة النطاق</button></div>`).join(''):`<div class="empty">لم تضف نطاق بحث بعد.</div>`}</div><div class="actions"><button class="btn" data-action="visualAddRoot">＋ إضافة مجلد بحث</button>${roots.length?`<button class="btn primary" data-action="visualRun">🔎 ابدأ البحث البصري</button>`:''}<button class="btn" data-action="visualCancel">إلغاء</button></div>`);
}
async function visualAddRoot(){
 if(!visualLinkSession)return;if(!window.showDirectoryPicker){toast('اختيار المجلد غير مدعوم هنا.');return}try{const chosen=await window.showDirectoryPicker({mode:'read'});let source=await getSourceByHandle(chosen),relPath='';if(!source){const containing=await findContainingSource(chosen);if(containing){source=containing.source;relPath=normalizeFolderRelPath(containing.relPath)}}const tempId=id('vsrc');const root={id:tempId,name:chosen.name||'مجلد',handle:chosen,source,relPath};visualLinkSession.roots=visualLinkSession.roots||[];const dup=visualLinkSession.roots.some(r=>(r.source?.id&&source?.id&&String(r.source.id)===String(source.id)&&r.relPath===relPath)||(r.handle&&root.handle&&r.handle===root.handle));if(!dup)visualLinkSession.roots.push(root);openVisualFallbackChooser()}catch(e){if(e?.name!=='AbortError')toast('تعذر إضافة نطاق البحث.')}}

function visualCancelRoot(index){if(!visualLinkSession?.roots)return;const i=Number(index);if(!Number.isInteger(i)||i<0||i>=visualLinkSession.roots.length)return;visualLinkSession.roots.splice(i,1);openVisualFallbackChooser()}
function visualCancelFallback(){const aid=visualLinkSession?.albumId;visualLinkStopRequested=true;clearVisualPreviewUrls();visualLinkSession=null;closeModal();if(aid)showAlbumLinkFinalReport(aid);else if(lastLinkReport)linkReportModal(lastLinkReport);else renderNoAnim()}
async function runVisualFallback(){
 if(!visualLinkSession||!visualLinkSession.roots?.length){toast('أضف مجلدًا أو أكثر للبحث أولًا.');return}const m=state.memories.find(x=>String(x.id)===String(visualLinkSession.albumId));if(!m)return;const remain=remainingPhotoIdsForAlbum(m).filter(pid=>!visualLinkSession.filterPhotoId||String(pid)===String(visualLinkSession.filterPhotoId));if(!remain.length){toast('لا توجد صور متبقية.');return}visualLinkStopRequested=false;busy=true;scanLock=true;
 modal(`<h2>🔍 البحث البصري</h2><p id="visualStatus">بدء التحليل…</p><div class="progress"><i id="visualBar" style="width:0%"></i></div><div class="actions"><button class="btn danger" data-action="visualCancel">إلغاء</button></div>`);const status=$('#visualStatus'),bar=$('#visualBar');
 try{
  const targetSigs=[];const tb=await getThumbBlobsBatch(remain);for(let i=0;i<remain.length;i++){if(visualLinkStopRequested)throw new Error('visual-cancelled');const pid=remain[i],p=photos.get(pid);let blob=tb.get(pid)||null;if(!blob&&p){const fallback=await resolveThumbFallbackBlob(p);blob=fallback?.blob||null}const sig=await imageSignatureFromThumb(blob);if(sig)targetSigs.push({id:pid,sig});if(status)status.textContent=`تحليل صور OsRa ${i+1} / ${remain.length}`}
  const allFiles=[];for(const root of visualLinkSession.roots){let count=0;const walk=async(cur,base='')=>{for await(const [name,entry] of cur.entries()){if(visualLinkStopRequested)throw new Error('visual-cancelled');const rel=base?base+'/'+name:name;if(entry.kind==='directory'){await walk(entry,rel);continue}if(!isImage(name))continue;allFiles.push({entry,root,relPath:root.relPath?normalizeFolderRelPath(root.relPath+'/'+rel):normalizeFolderRelPath(rel),name});count++;if(count%16===0&&status)status.textContent=`جمع ملفات المصدر… ${allFiles.length}`}};await walk(root.handle,'');root.fileCount=count}
  const sourceSigs=[];const BATCH=4;for(let i=0;i<allFiles.length;i+=BATCH){for(const row of allFiles.slice(i,i+BATCH)){if(visualLinkStopRequested)throw new Error('visual-cancelled');try{const f=await row.entry.getFile(),sig=await imageSignatureFromThumb(f);if(sig)sourceSigs.push({...row,sig})}catch{}}if(bar)bar.style.width=Math.min(80,Math.round((Math.min(i+BATCH,allFiles.length)*80)/Math.max(1,allFiles.length)))+'%';if(status)status.textContent=`تحليل صور المصدر ${Math.min(i+BATCH,allFiles.length)} / ${allFiles.length}`;await new Promise(r=>setTimeout(r,0))}
  const buckets=new Map();for(const row of sourceSigs){for(let shift=0;shift<64;shift+=8){const key=`${shift}:${Number((row.sig.pHash>>BigInt(shift))&255n)}`;const a=buckets.get(key)||[];a.push(row);buckets.set(key,a)}}
  const results=[];for(let ti=0;ti<targetSigs.length;ti++){const t=targetSigs[ti],cand=new Set();for(let shift=0;shift<64;shift+=8){for(const row of buckets.get(`${shift}:${Number((t.sig.pHash>>BigInt(shift))&255n)}`)||[])cand.add(row)}const pool=cand.size?[...cand]:sourceSigs.slice();const ranked=pool.map(r=>({...r,score:visualCandidateScore(t.sig,r.sig)})).filter(r=>r.score>=.80).sort((a,b)=>b.score-a.score).slice(0,5);results.push({photoId:t.id,candidates:ranked});if(status)status.textContent=`ترشيح نتائج ${ti+1} / ${targetSigs.length}`;if(bar)bar.style.width=(80+Math.round((ti+1)*20/targetSigs.length))+'%';await new Promise(r=>setTimeout(r,0))}
  visualLinkSession.results=results;visualLinkSession.status='ready';busy=false;scanLock=false;visualLinkStopRequested=false;visualResultsModal();
 }catch(e){busy=false;scanLock=false;visualLinkStopRequested=false;if(e?.message==='visual-cancelled'){closeModal();toast('تم إلغاء البحث البصري دون تعديل.')}else{console.error(e);modal(`<h2>🔍 البحث البصري</h2><div class="empty">تعذر إكمال المطابقة. لم يتم تعديل أي رابط.</div><div class="actions"><button class="btn" data-action="closeModal">إغلاق</button></div>`)}}
}
function clearVisualPreviewUrls(){if(visualPreviewObserver){visualPreviewObserver.disconnect();visualPreviewObserver=null}for(const url of visualPreviewUrls){try{URL.revokeObjectURL(url)}catch{}}visualPreviewUrls.clear()}
async function loadVisualCandidatePreview(img){
 if(!img||img.dataset.visualLoaded==='1'||img.dataset.visualLoading==='1')return;const s=visualLinkSession;if(!s)return;const ri=Number(img.dataset.visualRow),ci=Number(img.dataset.visualCandidate),candidate=s.results?.[ri]?.candidates?.[ci];if(!candidate?.entry)return;img.dataset.visualLoading='1';
 try{const file=await candidate.entry.getFile();let preview=file;try{const bitmap=await createImageBitmap(file);const scale=Math.min(1,220/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));const ctx=canvas.getContext('2d',{alpha:false});if(ctx){ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.76));if(blob)preview=blob}bitmap.close?.()}catch{}const url=URL.createObjectURL(preview);visualPreviewUrls.add(url);img.dataset.visualLoaded='1';const done=()=>{try{URL.revokeObjectURL(url)}catch{}visualPreviewUrls.delete(url);img.removeEventListener('load',done);img.removeEventListener('error',failed)};const failed=()=>{try{URL.revokeObjectURL(url)}catch{}visualPreviewUrls.delete(url);img.removeEventListener('load',done);img.removeEventListener('error',failed);img.classList.add('visual-preview-unavailable');img.removeAttribute('src')};img.addEventListener('load',done,{once:true});img.addEventListener('error',failed,{once:true});img.src=url;
 }catch{img.classList.add('visual-preview-unavailable');img.removeAttribute('src')}finally{img.dataset.visualLoading='';}
}
function hydrateVisualCandidatePreviews(){clearVisualPreviewUrls();const imgs=[...($('#modalBody')?.querySelectorAll('[data-visual-row][data-visual-candidate]')||[])];if(!imgs.length)return;const root=$('#visualResultsScroll');if('IntersectionObserver'in window){visualPreviewObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;visualPreviewObserver?.unobserve(entry.target);loadVisualCandidatePreview(entry.target)}},{root,rootMargin:'600px 0px'});imgs.forEach(img=>visualPreviewObserver.observe(img))}else imgs.slice(0,32).forEach(img=>loadVisualCandidatePreview(img));}
function visualResultsModal(){
 const s=visualLinkSession,m=state.memories.find(x=>String(x.id)===String(s?.albumId)),rows=s?.results||[];if(!m)return;clearVisualPreviewUrls();
 const html=rows.map((r,ri)=>{const p=photos.get(r.photoId);if(!p)return '';const cands=r.candidates||[];return `<section class="card visual-link-row"><div class="visual-target-heading"><div class="visual-target-thumb"><img data-thumb="${esc(p.id)}" alt=""></div><div><h3>📷 الصورة المطلوبة: ${esc(p.name||'صورة')}</h3><div class="meta">هذه الصورة داخل ألبوم «${esc(m.title||m.album||'ألبوم')}»</div><span class="visual-choice-count">اختر مرشحًا واحدًا لهذه الصورة</span></div></div>${cands.length?`<div class="visual-options-grid">${cands.map((c,ci)=>`<label class="visual-candidate-card"><div class="visual-candidate-top"><span class="visual-candidate-number">الخيار ${ci+1}</span><input type="checkbox" class="visual-link-check" data-row="${ri}" data-candidate="${ci}" aria-label="اختيار الخيار ${ci+1}"></div><div class="visual-candidate-preview"><img data-visual-row="${ri}" data-visual-candidate="${ci}" alt="" loading="lazy"><span class="visual-preview-placeholder" aria-hidden="true">🖼️</span></div><b class="visual-candidate-name">${esc(c.name||'ملف')}</b><div class="visual-candidate-path" dir="ltr">${esc(c.relPath||'—')}</div><div class="visual-candidate-score">التشابه: <b>${(c.score*100).toFixed(1)}%</b></div></label>`).join('')}</div>`:'<p class="meta">لم يوجد مرشح بصري قوي بما يكفي. يمكنك تجربة مصدر آخر.</p>'}</section>`}).join('');
 modal(`<h2>🔍 مراجعة المطابقة البصرية</h2><p class="note">تظهر الصور الفعلية لكل خيار، مع رقم واسم ومسار ودرجة تشابه. علّم كل الملفات التي تؤكد أنها أصل صحيح؛ يمكنك اختيار مرشح واحد لكل صورة، وتحديد صور متعددة ثم اعتمادها كلها دفعة واحدة.</p><div id="visualResultsScroll" class="visual-results-scroll">${html||'<div class="empty">لا توجد اقتراحات بصرية.</div>'}</div><div class="actions"><button class="btn primary" data-action="applyVisualLinks">✅ اعتماد المختارات المحددة</button><button class="btn" data-action="startVisualFallback" data-id="${esc(m.id)}">↻ إعادة البحث بمصادر أخرى</button><button class="btn" data-action="visualCancel">إغلاق</button></div>`);hydrate($('#modalBody'));$('#modalBody')?.querySelectorAll('.visual-link-check').forEach(cb=>cb.addEventListener('change',()=>{if(!cb.checked)return;document.querySelectorAll(`.visual-link-check[data-row="${cb.dataset.row}"]`).forEach(other=>{if(other!==cb)other.checked=false})}));hydrateVisualCandidatePreviews();
}
async function applyVisualLinks(){const s=visualLinkSession;if(!s)return;const accepted=[...document.querySelectorAll('.visual-link-check:checked')].map(x=>({row:Number(x.dataset.row),candidate:Number(x.dataset.candidate)}));if(!accepted.length){toast('لم تعتمد أي نتيجة.');return}const album=state.memories.find(x=>x.id===s.albumId);if(!album)return;let linked=0;const createdSources=[];for(const a of accepted){const r=s.results[a.row],c=r?.candidates?.[a.candidate];if(!r||!c)continue;let source=c.root?.source;if(!source){const root=s.roots.find(x=>x.id===c.root?.id);if(!root)continue;source=root.source;if(!source){source={id:id('src'),name:root.name||'مجلد بصري',handle:root.handle,asAlbum:false,directAlbumFolder:false,mergeIntoMemoryId:'',createdAt:Date.now()};root.source=source;sources.push(source);createdSources.push(source)}}if(!source?.handle)continue;const p=photos.get(r.photoId);if(!p)continue;let verifiedFile=null;try{verifiedFile=await c.entry?.getFile()}catch{verifiedFile=null}if(!verifiedFile||!isImageFile(verifiedFile)){console.warn('Visual candidate changed or is no longer readable',c.relPath);continue}if(c.sig){const latestSig=await imageSignatureFromThumb(verifiedFile);if(!latestSig||visualCandidateScore(c.sig,latestSig)<.94){console.warn('Visual candidate changed since preview',c.relPath);continue}}const had=photoLocations(p).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===String(c.relPath));markPhotoLinkVerified(p,source.id,c.relPath);const linkedRow=photoLocations(p).find(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===String(c.relPath));if(linkedRow){linkedRow.name=verifiedFile.name||c.name||p.name;linkedRow.size=Number(verifiedFile.size)||0;linkedRow.lastModified=Number(verifiedFile.lastModified)||0;linkedRow.mimeType=verifiedFile.type||linkedRow.mimeType||'';linkedRow.verified=true;linkedRow.verifiedAt=Date.now()}await savePhoto(p);photos.set(p.id,p);if(!had)linked++;/* Visual roots are temporary search scopes; persist the exact photo source link only. */}
 normalizeState();if(linked||createdSources.length){await persistSources();await save()}refreshLinkReportAfterManual();const remain=remainingPhotoIdsForAlbum(album).length;clearVisualPreviewUrls();visualLinkSession=null;closeModal();toast(`تم اعتماد ${linked} ربط بصري.${remain?` يتبقى ${remain} صورة.`:' اكتمل الألبوم.'}`);renderNoAnim();if(remain){if(s.origin==='manual-exhausted')showAlbumLinkFinalReport(album.id);else showManualLinkNext(album.id)}else showAlbumLinkFinalReport(album.id)}

function duplicateFolderModal(existing){pendingFolderMatch=existing;modal(`<h2>📁 يوجد مجلد بالاسم نفسه</h2><p>المجلد الجديد اسمه «${esc(pendingFolderName)}»، ويوجد مصدر مرتبط بالفعل بالاسم نفسه: «${esc(sourceLabel(existing))}».</p><p class="note">اختر بنفسك: دمج الصور في ألبوم واحد، أو إبقاء المجلدين منفصلين. الاختيار لا يحذف أي صورة أصلية.</p><div class="actions"><button class="btn primary" data-action="mergeFolder">🔗 دمج الألبومين</button><button class="btn" data-action="separateFolder">📁 إبقاؤهما منفصلين</button><button class="btn" data-action="cancelFolderChoice">إلغاء</button></div>`)}
async function addPendingFolder(mode){const root=pendingFolderRoot,existing=pendingFolderMatch,name=pendingFolderName;if(!root)return closeModal();try{let targetMemory=null;if(mode==='merge'&&existing){targetMemory=state.memories.find(m=>m.id===existing.mergeIntoMemoryId)||state.memories.find(m=>m.sourceId===existing.id&&m.album===existing.name)||state.memories.find(m=>m.sourceId===existing.id&&m.autoAlbum!==false)||state.memories.find(m=>(m.title===existing.name||m.album===existing.name)&&!m.hidden);if(!targetMemory){targetMemory={id:id('mem'),title:name,date:'',endDate:'',place:'',description:'',album:name,photoIds:[],autoAlbum:true,sourceId:existing.id};state.memories.push(targetMemory);await save()}}const source={id:id('src'),name,handle:root,asAlbum:true,mergeIntoMemoryId:targetMemory?.id||'',createdAt:Date.now()};if(!(await ensureSourcePermission(source,true))){toast('لم يُمنح إذن قراءة المجلد.');return}sources.push(source);await persistSources();await setActiveSource(source);scanProgresses[source.id]=null;await put('library',{key:'scanProgresses',value:structuredClone(scanProgresses)});closeModal();toast(mode==='merge'?`تم اختيار الدمج. سيُفحص «${name}» وحده ويضاف للألبوم المدموج.`:`تمت إضافة «${name}» كمجلد مستقل؛ سيُفحص وحده.`);await scan(root,true,{source,fresh:true});}catch(e){if(e?.name==='AbortError')toast('تم إلغاء العملية.');else{console.error(e);toast('تعذر إضافة المجلد الجديد.')}}finally{pendingFolderRoot=null;pendingFolderMatch=null;pendingFolderName=''}}
async function chooseFolder(){
 if(!window.showDirectoryPicker){toast('اختيار المجلد غير مدعوم في هذا المتصفح. افتح OsRa في Chrome على Android أو متصفح Chromium حديث.');return}
 if(!isSecureContext){toast('OsRa يحتاج إلى اتصال HTTPS لربط مجلد الصور.');return}
 try{
  const root=await window.showDirectoryPicker({mode:'read'});let source=await getSourceByHandle(root);
  if(source){await setActiveSource(source);if(!(await ensureSourcePermission(source,true))){toast('لم يُمنح إذن هذا المجلد.');return}toast(`المجلد «${sourceLabel(source)}» مرتبط بالفعل؛ سيُفحص هذا المجلد وحده.`);await scan(source.handle,false,{source,fresh:false});return}
  const containing=await findContainingSource(root);
  if(containing){
   await ensureSourcePermission(containing.source,true);await persistSources();
   toast(`هذا المجلد جزء من «${sourceLabel(containing.source)}»؛ لم يُنشأ كمصدر مستقل. لربطه بألبوم محدد، افتح الألبوم واختر «مجلد الألبوم نفسه».`);return;
  }
  const sameName=sources.find(s=>String(s.name||'').trim().toLocaleLowerCase()===String(root.name||'').trim().toLocaleLowerCase());
  if(sameName){pendingFolderRoot=root;pendingFolderName=root.name||'مجلد صور';duplicateFolderModal(sameName);return}
  source={id:id('src'),name:root.name||'مجلد الصور',handle:root,asAlbum:sources.length>0,mergeIntoMemoryId:'',createdAt:Date.now()};
  if(!(await ensureSourcePermission(source,true))){toast('لم يُمنح إذن قراءة المجلد.');return}
  sources.push(source);await persistSources();await setActiveSource(source);scanProgresses[source.id]=null;await put('library',{key:'scanProgresses',value:structuredClone(scanProgresses)});
  toast(sources.length===1?`تم ربط «${sourceLabel(source)}»، جارٍ فحص المكتبة…`:`تمت إضافة «${sourceLabel(source)}» كمكتبة مستقلة؛ جارٍ فحصها وحدها…`);
  await scan(source.handle,true,{source,fresh:true});
 }catch(e){if(e?.name==='AbortError')toast('تم إلغاء اختيار مجلد الصور.');else{console.error(e);toast('تعذر ربط مجلد الصور. افتح التشخيص لمعرفة السبب.')}}
}

async function thumb(file){try{if(/heic|heif/i.test(file.name))return null;const b=await createImageBitmap(file,{imageOrientation:'from-image'});let max=Math.min(360,Math.max(b.width,b.height)),quality=.80;for(let attempt=0;attempt<7;attempt++){const scale=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(b.width*scale));c.height=Math.max(1,Math.round(b.height*scale));const ctx=c.getContext('2d',{alpha:false});ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(b,0,0,c.width,c.height);const blob=await new Promise(r=>c.toBlob(r,'image/webp',quality));if(blob&&blob.size<=THUMB_MAX_BYTES){b.close?.();return blob}if(quality>.68)quality=Math.max(.68,quality-.04);else max=Math.max(256,Math.round(max*.9))}b.close?.();return null}catch{return null}}
function tiffString(view,offset,count){if(offset<0||count<1||offset+count>view.byteLength)return'';const bytes=new Uint8Array(view.buffer,view.byteOffset+offset,count);return new TextDecoder().decode(bytes).replace(/\0+$/,'').trim()}
function readIFD(view,base,ifdOffset,little){
 if(ifdOffset<=0||base+ifdOffset+2>view.byteLength)return{};
 const at=base+ifdOffset,n=view.getUint16(at,little),out={};let pos=at+2;
 for(let i=0;i<n&&pos+12<=view.byteLength;i++,pos+=12){
  const tag=view.getUint16(pos,little),type=view.getUint16(pos+2,little),count=view.getUint32(pos+4,little);
  const unit=type===1||type===2||type===7?1:type===3?2:type===4||type===9?4:type===5||type===10?8:0,total=unit*count;if(!unit)continue;
  let off;if(total<=4)off=pos+8;else{const rel=view.getUint32(pos+8,little);off=base+rel}
  if(tag===0x8769&&type===4&&total>=4&&off+4<=view.byteLength)out.exifOffset=view.getUint32(off,little);
  else if(tag===0x9003&&type===2)out.dateTimeOriginal=tiffString(view,off,count);
 }
 return out
}
async function exifCaptureDate(file){
 try{
  if(!/^image\/jpe?g$/i.test(file.type)&&!/\.jpe?g$/i.test(file.name))return'';
  const buf=await file.arrayBuffer(),view=new DataView(buf);
  if(view.byteLength<12||view.getUint16(0,false)!==0xFFD8)return'';
  let p=2;
  while(p+4<=view.byteLength){
   if(view.getUint8(p)!==0xFF){p++;continue}
   let marker=view.getUint8(p+1);while(marker===0xFF&&p+2<view.byteLength){p++;marker=view.getUint8(p+1)}
   if(marker===0xDA||marker===0xD9)break;
   if(p+4>view.byteLength)break;
   const len=view.getUint16(p+2,false);if(len<2||p+2+len>view.byteLength)break;
   if(marker===0xE1&&len>=8){
    const sig=new TextDecoder().decode(new Uint8Array(view.buffer,view.byteOffset+p+4,6));
    if(sig==='Exif\0\0'){
     const base=p+10;if(base+8>view.byteLength)return'';
     const endian=new TextDecoder().decode(new Uint8Array(view.buffer,view.byteOffset+base,2));
     const little=endian==='II';if(!little&&endian!=='MM')return'';
     if(view.getUint16(base+2,little)!==42)return'';
     const ifd0=view.getUint32(base+4,little),a=readIFD(view,base,ifd0,little);
     let raw='';
     if(typeof a.exifOffset==='number'){const ex=readIFD(view,base,a.exifOffset,little);raw=ex.dateTimeOriginal||''}
     const m=String(raw).match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
     return m?`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}`:'';
    }
   }
   p+=2+len;
  }
 }catch{}
 return''
}
async function contentKey(file){
 try{
  const n=file.size,max=65536,a=await file.slice(0,Math.min(max,n)).arrayBuffer(),b=await file.slice(Math.max(0,n-max),n).arrayBuffer();
  const x=new Uint8Array(a.byteLength+b.byteLength+8),dv=new DataView(x.buffer);dv.setBigUint64(0,BigInt(n));x.set(new Uint8Array(a),8);x.set(new Uint8Array(b),8+a.byteLength);
  if(globalThis.crypto?.subtle){const h=await crypto.subtle.digest('SHA-256',x);return [...new Uint8Array(h)].map(v=>v.toString(16).padStart(2,'0')).join('')}
  let h1=2166136261;for(const v of x){h1^=v;h1=Math.imul(h1,16777619)}return `${h1>>>0}-${n}`;
 }catch{return `${file.size}-${file.name}`}
}
async function fingerprint(file){
 try{
  const n=file.size,max=65536,a=await file.slice(0,Math.min(max,n)).arrayBuffer(),b=await file.slice(Math.max(0,n-max),n).arrayBuffer();
  const x=new Uint8Array(a.byteLength+b.byteLength+16),dv=new DataView(x.buffer);dv.setBigUint64(0,BigInt(n));dv.setBigUint64(8,BigInt(Number(file.lastModified)||0));x.set(new Uint8Array(a),16);x.set(new Uint8Array(b),16+a.byteLength);
  if(globalThis.crypto?.subtle){const h=await crypto.subtle.digest('SHA-256',x);return [...new Uint8Array(h)].map(v=>v.toString(16).padStart(2,'0')).join('')}
  let h1=2166136261;for(const v of x){h1^=v;h1=Math.imul(h1,16777619)}return `${h1>>>0}-${n}-${file.lastModified}`;
 }catch{return `${file.size}-${file.lastModified}-${file.name}`}
}
function exclusionKey(relPath,size,lastModified,fingerprint=''){return `${fingerprint||''}|${relPath}|${size}|${lastModified}`}
function isExcluded(relPath,size,lastModified,fingerprint='',contentKey='',sourceId=''){return state.excludedPhotos.some(x=>(contentKey&&x.contentKey&&x.contentKey===contentKey)||(fingerprint&&x.fingerprint&&x.fingerprint===fingerprint)||(x.key===exclusionKey(relPath,size,lastModified,fingerprint))||(sourceId&&x.sourceId&&x.sourceId===sourceId&&x.relPath===relPath&&x.size===size&&x.lastModified===lastModified))}
function removeFromAutoAlbum(pid,album,sourceId=''){if(!album)return;const m=state.memories.find(x=>x.album===album&&x.autoAlbum!==false&&(!sourceId||x.sourceId===sourceId||(!x.sourceId&&sourceId===sources[0]?.id)));if(m)m.photoIds=(m.photoIds||[]).filter(x=>x!==pid)}
function isCameraAlbumName(value){return /^(?:camera|camira|camera roll|camera folder|dcim camera|كاميرا|مجلد الكاميرا|صور الكاميرا)$/i.test(normalizeAlbumKey(value))}
function isCameraAlbumMemory(m){return !!m&&isCameraAlbumName(m.title||m.album)||!!m&&isCameraAlbumName(m.album||m.title)}
function hasNonCameraAlbumMembership(photoId){return state.memories.some(m=>!isCameraAlbumMemory(m)&&Array.isArray(m.photoIds)&&m.photoIds.includes(photoId))}
function ensureScanPhotoMembership(p,source,rel){if(!p)return;const album=scanAlbumName(source,rel);if(isCameraAlbumName(album)&&hasNonCameraAlbumMembership(p.id))return;if(source?.mergeIntoMemoryId)ensurePhotoMemory(p,source);else ensureMemory(album,p.id,source?.id||'')}
function reconcileCameraAlbumMembership(){
 const camera=state.memories.filter(isCameraAlbumMemory);if(!camera.length)return 0;
 const assignedIds=new Set(),assignedFingerprints=new Set();
 const conservativeFingerprint=p=>p&&p.contentKey?`${p.contentKey}|${Number(p.size)||0}`:'';
 for(const m of state.memories){if(isCameraAlbumMemory(m))continue;for(const pid of m.photoIds||[]){assignedIds.add(pid);const p=photos.get(pid);if(isPhotoRecord(p)){const signature=conservativeFingerprint(p);if(signature)assignedFingerprints.add(signature)}}}
 let removed=0;
 for(const m of camera){const before=(m.photoIds||[]).length;m.photoIds=(m.photoIds||[]).filter(pid=>{if(assignedIds.has(pid))return false;const p=photos.get(pid),signature=isPhotoRecord(p)?conservativeFingerprint(p):'';if(signature&&assignedFingerprints.has(signature))return false;return true});removed+=before-m.photoIds.length}
 return removed;
}
function ensurePhotoMemory(p,source){
 if(!isPhotoRecord(p))return;
 const album=String(p.album||'').trim();
 if(!album)return;
 const sourceId=String(source?.id||p.sourceId||'');
 ensureMemory(album,p.id,sourceId);
 const key=normalizeAlbumKey(album);
 const m=state.memories.find(x=>!x.hidden&&normalizeAlbumKey(x.album||x.title)===key&&Array.isArray(x.photoIds)&&x.photoIds.includes(p.id));
 if(m&&sourceId){if(!m.sourceId)m.sourceId=sourceId;if(!m.linkSourceId)m.linkSourceId=sourceId}
}
function ensureMemory(album,pid,sourceId=''){if(!album)return;const key=normalizeAlbumKey(album);let m=state.memories.find(x=>!x.hidden&&x.autoAlbum!==false&&normalizeAlbumKey(x.album||x.title)===key)||state.memories.find(x=>!x.hidden&&normalizeAlbumKey(x.album||x.title)===key);if(!m){m={id:id('mem'),title:album,date:'',endDate:'',place:'',description:'',album,autoAlbum:true,photoIds:[],sourceId:sourceId||'',linkSourceId:sourceId||''};state.memories.push(m)}else{if(sourceId&&!m.sourceId)m.sourceId=sourceId;if(sourceId&&!m.linkSourceId)m.linkSourceId=sourceId}if(!Array.isArray(m.photoIds))m.photoIds=[];if(!m.photoIds.includes(pid))m.photoIds.push(pid)}

function requestScanInterrupt(kind){for(const resolve of [...scanInterruptWaiters])try{resolve(kind)}catch{}scanInterruptWaiters.clear()}
async function scanAwait(promise,timeoutMs=12000,label='معالجة الملف'){
 if(scanCancelRequested)throw Object.assign(new Error('SCAN_CANCELLED'),{name:'ScanCancelled'});
 if(scanStopRequested)throw Object.assign(new Error('SCAN_STOPPED'),{name:'ScanStopped'});
 let timer=0,interruptResolve=null;
 const interrupt=new Promise(resolve=>{interruptResolve=resolve;scanInterruptWaiters.add(resolve)});
 const operation=Promise.resolve(promise).then(value=>({kind:'value',value}),error=>({kind:'fileError',error}));
 const timeout=new Promise(resolve=>{timer=setTimeout(()=>resolve({kind:'timeout'}),Math.max(1000,timeoutMs))});
 try{
  const result=await Promise.race([operation,timeout,interrupt.then(kind=>({kind:'interrupt',interrupt:kind}))]);
  if(result.kind==='interrupt'){if(result.interrupt==='cancel')throw Object.assign(new Error('SCAN_CANCELLED'),{name:'ScanCancelled'});throw Object.assign(new Error('SCAN_STOPPED'),{name:'ScanStopped'})}
  if(result.kind==='timeout')throw Object.assign(new Error(`${label} تجاوز المهلة`),{name:'ScanFileTimeout',fileLabel:label});
  if(result.kind==='fileError')throw Object.assign(new Error(`${label}: ${result.error?.message||'تعذر الوصول إلى الملف'}`),{name:'ScanFileError',cause:result.error,fileLabel:label});
  return result.value;
 }finally{clearTimeout(timer);if(interruptResolve)scanInterruptWaiters.delete(interruptResolve)}
}
async function stopScan(){if(!scanLock||!scanCheckpoint?.sourceId)return;scanStopRequested=true;requestScanInterrupt('pause');await save();await persistScanProgress({status:'paused'});toast('جاري إيقاف الفحص بأمان… سيتم حفظ آخر نقطة.')}
async function cancelScan(){if(!scanCheckpoint?.sourceId||!['running','paused'].includes(scanCheckpoint.status)){toast('لا يوجد فحص غير مكتمل لإلغائه.');return}if(!scanLock){const sid=scanCheckpoint.sourceId;await clearScanProgress(sid);scanCheckpoint={status:'cancelled',sourceId:sid,finishedAt:Date.now()};renderNoAnim(true);toast('تم إلغاء نقطة استكمال الفحص المحفوظة. الصور والنتائج السابقة لم تُحذف.');return}scanCancelRequested=true;scanStopRequested=false;requestScanInterrupt('cancel');toast('جاري إلغاء الفحص فعليًا… سيحتفظ OsRa بالنتائج التي اكتملت قبل الإلغاء.')}
async function retrySkippedScan(sourceId=activeSourceId){
 const source=sources.find(x=>String(x.id)===String(sourceId))||activeSource();
 const cp=source?scanProgresses[source.id]:null;
 const paths=[...new Set((cp?.skippedFiles||[]).map(x=>String(x?.relPath||'').trim()).filter(Boolean))];
 if(!source?.handle){toast('مصدر الصور غير متاح حاليًا. افتح إعدادات المصادر وأعد اختيار مجلد الصور.');return}
 if(!paths.length){toast('لا توجد ملفات متخطاة محفوظة لإعادة المحاولة.');return}
 if(!confirm(`سيعيد OsRa محاولة ${paths.length} ملفًا متخطى فقط من «${sourceLabel(source)}».
لن يعيد فحص بقية الصور، ولن يحذف أي صورة أو ألبوم.
هل تريد المتابعة؟`))return;
 await setActiveSource(source);
 await scan(source.handle,false,{source,retryPaths:paths});
}
function takeReindexMatch(ck,fp,onBeforeMutate=null){const matches=reindexRestorePool.filter(x=>(ck&&x.contentKey&&x.contentKey===ck)||(fp&&x.fingerprint&&x.fingerprint===fp));if(!matches.length)return null;if(onBeforeMutate)onBeforeMutate(reindexRestorePool);const ids=new Set(matches.map(x=>x.id));reindexRestorePool=reindexRestorePool.filter(x=>!ids.has(x.id));const base=structuredClone(matches[0]);for(const x of matches.slice(1)){base.sourceLinks=[...(base.sourceLinks||[]),...(x.sourceLinks||[])];base.memoryRefs=[...(base.memoryRefs||[]),...(x.memoryRefs||[])];base.manualAlbum=!!(base.manualAlbum||x.manualAlbum);base.layoutLocked=!!(base.layoutLocked||x.layoutLocked);base.autoAlbum=base.autoAlbum!==false&&x.autoAlbum!==false;base.album=base.album||x.album||'';base.name=base.name||x.name||'';base.capturedAt=base.capturedAt||x.capturedAt||'';base.addedAt=Math.min(base.addedAt||Date.now(),x.addedAt||Date.now())}base.sourceLinks=(base.sourceLinks||[]).filter((l,i,a)=>l?.sourceId&&l?.relPath&&a.findIndex(z=>z.sourceId===l.sourceId&&z.relPath===l.relPath)===i);base.memoryRefs=(base.memoryRefs||[]).filter((r,i,a)=>r?.memoryId&&a.findIndex(z=>z.memoryId===r.memoryId&&z.index===r.index)===i);return base}
async function scan(root=libraryHandle,fromPicker=false,options={}){
 if(!root)return chooseFolder();
 if(scanLock){toast('الفحص جارٍ بالفعل.');return}
 const source=options.source||await getSourceByHandle(root)||activeSource();
 if(!source){toast('هذا المجلد غير مسجل في OsRa.');return}
 await setActiveSource(source);
 if(!fromPicker&&!await ensureSourcePermission(source,true)){toast('إذن الوصول غير متاح لهذا المجلد. استخدم «منح الإذن» لهذا المجلد.');return}
 scanStopRequested=false;scanCancelRequested=false;scanInterruptWaiters.clear();scanLock=true;
 const matchOnly=!!options.matchOnly,reindexMode=!!options.reindex;
 const retryPaths=Array.isArray(options.retryPaths)?[...new Set(options.retryPaths.map(x=>String(x||'').trim()).filter(Boolean))]:null;
 const retryOnly=!!retryPaths,priorScan=retryOnly?structuredClone(scanProgresses[source.id]||{}):null,retryTargetSet=new Set(retryPaths||[]),retryFound=new Set();
 const saved=retryOnly?priorScan:(!fromPicker&&!options.fresh?scanProgresses[source.id]:null);
 const canResume=!retryOnly&&!!saved&&['running','paused'].includes(saved.status)&&saved.sourceId===source.id&&!!(saved.lastCompletedRelPath||saved.lastRelPath);
 const resumeAfter=canResume?(saved.lastCompletedRelPath||saved.lastRelPath):'';
 let resumePending=retryOnly?false:!!resumeAfter,resumeFound=retryOnly||!resumePending;
 let count=canResume?(saved.processed||saved.count||0):0,added=canResume?(saved.added||0):0,updated=canResume?(saved.updated||0):0,moved=canResume?(saved.moved||0):0,excluded=canResume?(saved.excluded||0):0,skipped=retryOnly?Number(saved?.skippedFiles?.length||saved?.skipped||0):(canResume?(saved.skipped||0):0);const skippedFiles=retryOnly?[...(saved?.skippedFiles||[])]:canResume?[...(saved.skippedFiles||[])]:[];
 const byPath=new Map(),byFingerprint=new Map(),byContentKey=new Map();
 for(const p of photos.values()){
  if(p.excluded)continue;
  for(const l of photoLocations(p))byPath.set(photoPathKey(l.sourceId,l.relPath),p);
  if(p.fingerprint){const a=byFingerprint.get(p.fingerprint)||[];a.push(p);byFingerprint.set(p.fingerprint,a)}
  if(p.contentKey){const a=byContentKey.get(p.contentKey)||[];a.push(p);byContentKey.set(p.contentKey,a)}
 }
 const startedAt=canResume?(saved.startedAt||Date.now()):Date.now();
 let lastCheckpointWrite=Date.now();
 scanCheckpoint={status:'running',sourceId:source.id,libraryName:sourceLabel(source),lastRelPath:retryOnly?'':(canResume?(saved.lastCompletedRelPath||saved.lastRelPath):''),lastCompletedRelPath:retryOnly?'':(canResume?(saved.lastCompletedRelPath||saved.lastRelPath):''),processed:retryOnly?(priorScan.processed??priorScan.count??0):count,count:retryOnly?(priorScan.count??priorScan.processed??0):count,added:retryOnly?(priorScan.added||0):added,updated:retryOnly?(priorScan.updated||0):updated,moved:retryOnly?(priorScan.moved||0):moved,excluded:retryOnly?(priorScan.excluded||0):excluded,skipped,skippedFiles,startedAt:retryOnly?(priorScan.startedAt||startedAt):startedAt,retryOnly:retryOnly||undefined,retryRequested:retryOnly?retryPaths.length:undefined,retryAttemptCount:retryOnly?0:undefined};
 await persistScanProgress(scanCheckpoint);renderNoAnim(true);
 toast(retryOnly?`إعادة محاولة ${retryPaths.length} ملف متخطى من «${sourceLabel(source)}»…`:canResume?`استكمال «${sourceLabel(source)}» بعد: ${resumeAfter}`:`جارٍ فحص «${sourceLabel(source)}»…`);
 const checkpoint=async(force=false)=>{
  if(retryOnly){scanCheckpoint={...scanCheckpoint,status:'running',sourceId:source.id,libraryName:sourceLabel(source),lastRelPath:scanCheckpoint.lastCompletedRelPath||'',lastCompletedRelPath:scanCheckpoint.lastCompletedRelPath||'',processed:priorScan.processed??priorScan.count??0,count:priorScan.count??priorScan.processed??0,added:(priorScan.added||0)+added,updated:(priorScan.updated||0)+updated,moved:(priorScan.moved||0)+moved,excluded:priorScan.excluded||0,skipped,skippedFiles,startedAt:priorScan.startedAt||startedAt,retryOnly:true,retryRequested:retryPaths.length,retryAttemptCount:count,retryAdded:added,retryUpdated:updated};}
  else scanCheckpoint={...scanCheckpoint,status:'running',sourceId:source.id,libraryName:sourceLabel(source),lastRelPath:scanCheckpoint.lastCompletedRelPath||'',lastCompletedRelPath:scanCheckpoint.lastCompletedRelPath||'',processed:count,count,added,updated,moved,excluded,skipped,skippedFiles,startedAt};
  if(force||count===0||count%5===0||Date.now()-lastCheckpointWrite>1500){lastCheckpointWrite=Date.now();await save();await persistScanProgress(scanCheckpoint);if(reindexMode)await persistReindexPool()}
 };
 const markCompleted=async(rel,force=false)=>{if(retryOnly){for(let j=skippedFiles.length-1;j>=0;j--)if(String(skippedFiles[j]?.relPath||'')===String(rel))skippedFiles.splice(j,1);skipped=skippedFiles.length;scanCheckpoint.skipped=skipped;scanCheckpoint.skippedFiles=skippedFiles;}scanCheckpoint.lastCompletedRelPath=rel;scanCheckpoint.lastRelPath=rel;await checkpoint(force||retryOnly)};
 const recordSkipped=async(rel,name,reason='تعذر قراءة الملف')=>{const item={relPath:String(rel||''),name:String(name||rel||'ملف'),reason:String(reason||'تعذر قراءة الملف'),at:Date.now()};if(retryOnly){const j=skippedFiles.findIndex(x=>String(x?.relPath||'')===item.relPath);if(j>=0)skippedFiles[j]=item;else skippedFiles.push(item);skipped=skippedFiles.length;scanCheckpoint.skipped=skipped;scanCheckpoint.skippedFiles=skippedFiles;scanCheckpoint.lastCompletedRelPath=rel;scanCheckpoint.lastRelPath=rel;await checkpoint(true)}else{skipped++;skippedFiles.push(item);if(skippedFiles.length>100)skippedFiles.splice(0,skippedFiles.length-100);scanCheckpoint.skipped=skipped;scanCheckpoint.skippedFiles=skippedFiles;await markCompleted(rel,true)}};
 function mergeRestoredPlacement(target,restored){
  if(!target||!restored)return;
  const links=[...photoLocations(target),...(Array.isArray(restored.sourceLinks)?restored.sourceLinks:[])],seenLinks=new Set();
  target.sourceLinks=links.filter(l=>l?.sourceId&&l?.relPath&&!seenLinks.has(`${l.sourceId}::${l.relPath}`)&&(seenLinks.add(`${l.sourceId}::${l.relPath}`),true));
  syncPhotoPrimary(target,target.sourceId,target.relPath);
  target.manualAlbum=!!(target.manualAlbum||restored.manualAlbum);target.layoutLocked=!!(target.layoutLocked||restored.layoutLocked);target.autoAlbum=target.autoAlbum!==false&&restored.autoAlbum!==false;target.album=target.album||restored.album||'';target.name=target.name||restored.name||'';target.capturedAt=target.capturedAt||restored.capturedAt||'';target.addedAt=Math.min(target.addedAt||Date.now(),restored.addedAt||Date.now());
  for(const ref of (restored.memoryRefs||[])){
   const mem=state.memories.find(m=>m.id===ref.memoryId);if(!mem)continue;if(!Array.isArray(mem.photoIds))mem.photoIds=[];if(mem.photoIds.includes(target.id))continue;const at=Math.max(0,Math.min(Number(ref.index)||0,mem.photoIds.length));mem.photoIds.splice(at,0,target.id);
  }
 }
 async function walk(dir,path=''){
  const entries=[],iterator=dir.entries()[Symbol.asyncIterator]();while(true){if(scanStopRequested)throw Object.assign(new Error('SCAN_STOPPED'),{name:'ScanStopped'});if(scanCancelRequested)throw Object.assign(new Error('SCAN_CANCELLED'),{name:'ScanCancelled'});const next=await scanAwait(iterator.next(),15000,`قراءة محتويات ${path||sourceLabel(source)}`);if(next.done)break;entries.push(next.value)}entries.sort((a,b)=>a[0].localeCompare(b[0],undefined,{numeric:true,sensitivity:'base'}));
  for(const [name,e] of entries){
   if(scanStopRequested)throw Object.assign(new Error('SCAN_STOPPED'),{name:'ScanStopped'});if(scanCancelRequested)throw Object.assign(new Error('SCAN_CANCELLED'),{name:'ScanCancelled'});
   const rel=path?path+'/'+name:name;
   if(e.kind==='directory'){await walk(e,rel);continue}
   if(retryOnly){if(!retryTargetSet.has(rel))continue;retryFound.add(rel)}
   if(resumePending){if(rel===resumeAfter){resumePending=false;resumeFound=true;continue}else continue}
   let f;try{f=await scanAwait(e.getFile(),12000,`قراءة ${name}`)}catch(readError){if(readError?.name==='ScanStopped'||readError?.name==='ScanCancelled')throw readError;if(readError?.name==='ScanFileTimeout'||readError?.name==='ScanFileError'){if(isImage(name)){count++;scanCheckpoint.currentRelPath=rel;await recordSkipped(rel,name,readError.message);}continue}throw readError}
   if(!isImageFile(f))continue;
   count++;scanCheckpoint.currentRelPath=rel;
   const mimeType=f.type||'',key=photoPathKey(source.id,rel);
   let p=byPath.get(key),fp='',ck='';const snapshots=new Map();let reindexBefore=null;const snapshotReindexBefore=pool=>{if(reindexMode&&reindexBefore===null)reindexBefore=[...pool]};
   const keepSnapshot=q=>{if(q&&!snapshots.has(q.id))snapshots.set(q.id,{...q,sourceLinks:photoLocations(q).map(l=>({...l}))})};keepSnapshot(p);
   try{
    fp=await scanAwait(fingerprint(f),15000,`بصمة ${name}`);ck=await scanAwait(contentKey(f),15000,`تحقق ${name}`);
    const excludedHere=!reindexMode&&isExcluded(rel,f.size,f.lastModified,fp,ck,source.id);
    if(excludedHere){excluded++;await markCompleted(rel);if(count%12===0)await new Promise(r=>setTimeout(r,0));continue}
    if(p&&p.contentKey&&ck&&p.contentKey!==ck){keepSnapshot(p);removePhotoLocation(p,source.id,rel);await savePhoto(p);photos.set(p.id,p);byPath.delete(key);p=null}
    let restored=null;
    if(!p){
     const contentCand=(byContentKey.get(ck)||[]).filter(x=>!x.excluded),fpCand=(byFingerprint.get(fp)||[]).filter(x=>!x.excluded);
     const same=contentCand.length?contentCand:(fpCand.length===1?fpCand:[]);
     if(same.length){p=pickCanonicalPhoto(same);keepSnapshot(p);if(reindexMode)restored=takeReindexMatch(ck,fp,snapshotReindexBefore);const thumbBlob=(!p.thumbBlob||p.thumbVersion!==THUMB_VERSION)?await scanAwait(thumb(f),18000,`الصورة المصغرة ${name}`):p.thumbBlob;const captured=p.capturedAt||await scanAwait(exifCaptureDate(f),10000,`تاريخ ${name}`);if(restored)mergeRestoredPlacement(p,restored);const oldLinked=hasOriginalLink(p),addedLink=addPhotoLink(p,source,f,rel,fp,ck);p.name=p.name||name;p.fingerprint=p.fingerprint||fp;p.contentKey=p.contentKey||ck;p.lastModified=p.lastModified||f.lastModified;p.size=p.size||f.size;p.mediaType='image';p.mimeType=mimeType;p.thumbVersion=THUMB_VERSION;if(thumbBlob)p.thumbBlob=thumbBlob;p.capturedAt=captured;if(source.mergeIntoMemoryId){for(const mem of state.memories){if(mem.id!==source.mergeIntoMemoryId&&mem.autoAlbum!==false&&mem.photoIds?.includes(p.id))mem.photoIds=(mem.photoIds||[]).filter(x=>x!==p.id)}}if(!p.manualAlbum&&!p.layoutLocked)ensureScanPhotoMembership(p,source,rel);await savePhoto(p);photos.set(p.id,p);byPath.set(key,p);moved+=addedLink?1:0;if(!oldLinked&&hasOriginalLink(p))updated++;if(reindexMode){removeExcludedMatch(ck,fp,rel,source.id);await persistReindexPool()}}
    }
    if(!p&&matchOnly){await markCompleted(rel);if(count%12===0)await new Promise(r=>setTimeout(r,0));continue}
    if(!p){restored=reindexMode?(restored||takeReindexMatch(ck,fp,snapshotReindexBefore)):null;const album=restored?.album||scanAlbumName(source,rel);const thumbBlob=await scanAwait(thumb(f),18000,`الصورة المصغرة ${name}`);const captured=restored?.capturedAt||await scanAwait(exifCaptureDate(f),10000,`تاريخ ${name}`);p={id:restored?.id||id('ph'),sourceId:source.id,relPath:rel,sourceLinks:Array.isArray(restored?.sourceLinks)&&restored.sourceLinks.length?[...restored.sourceLinks,{sourceId:source.id,relPath:rel,name,size:f.size,lastModified:f.lastModified,fingerprint:fp,contentKey:ck,mimeType}]:[{sourceId:source.id,relPath:rel,name,size:f.size,lastModified:f.lastModified,fingerprint:fp,contentKey:ck,mimeType}],name:restored?.name||name,album,size:f.size,lastModified:f.lastModified,fingerprint:fp,contentKey:ck,addedAt:restored?.addedAt||Date.now(),thumbVersion:THUMB_VERSION,thumbBlob,capturedAt:captured,manualAlbum:!!restored?.manualAlbum,autoAlbum:restored?.autoAlbum!==false,layoutLocked:!!restored?.layoutLocked,excluded:false,mediaType:'image',mimeType};photos.set(p.id,p);byPath.set(key,p);normalizePhotoLinks(p);if(Array.isArray(restored?.memoryRefs)&&restored.memoryRefs.length){for(const ref of restored.memoryRefs){const mem=state.memories.find(m=>m.id===ref.memoryId);if(!mem)continue;if(!Array.isArray(mem.photoIds))mem.photoIds=[];if(mem.photoIds.includes(p.id))continue;const at=Math.max(0,Math.min(Number(ref.index)||0,mem.photoIds.length));mem.photoIds.splice(at,0,p.id)}}else ensurePhotoMemory(p,source);added++;await savePhoto(p);byContentKey.set(ck,[...(byContentKey.get(ck)||[]),p]);byFingerprint.set(fp,[...(byFingerprint.get(fp)||[]),p]);if(reindexMode){removeExcludedMatch(ck,fp,rel,source.id);await persistReindexPool()}}
    else {keepSnapshot(p);const currentLink=photoLocations(p).some(l=>l.sourceId===source.id&&l.relPath===rel);const verified=!!(p.contentKey&&ck&&p.contentKey===ck);if(matchOnly&&!verified){await markCompleted(rel);if(count%12===0)await new Promise(r=>setTimeout(r,0));continue}const wouldAddLink=!currentLink;const changed=wouldAddLink||p.size!==f.size||p.lastModified!==f.lastModified||p.contentKey!==ck||p.thumbVersion!==THUMB_VERSION||!hasOriginalLink(p);let newThumb=null;if(changed&&(!p.thumbBlob||(!matchOnly&&p.thumbVersion!==THUMB_VERSION)))newThumb=await scanAwait(thumb(f),18000,`الصورة المصغرة ${name}`);const captured=!p.capturedAt?await scanAwait(exifCaptureDate(f),10000,`تاريخ ${name}`):p.capturedAt;const addedLink=currentLink?false:addPhotoLink(p,source,f,rel,fp,ck);const didChange=addedLink||p.size!==f.size||p.lastModified!==f.lastModified||p.contentKey!==ck||p.thumbVersion!==THUMB_VERSION||!hasOriginalLink(p);if(didChange){p.name=p.name||name;p.fingerprint=p.fingerprint||fp;p.contentKey=p.contentKey||ck;p.size=f.size;p.lastModified=f.lastModified;p.mediaType='image';p.mimeType=mimeType;if(newThumb){p.thumbBlob=newThumb;p.thumbVersion=THUMB_VERSION}p.capturedAt=captured;await savePhoto(p);photos.set(p.id,p);byPath.set(key,p);updated++}if(reindexMode){const r=restored||takeReindexMatch(ck,fp,snapshotReindexBefore);if(r){mergeRestoredPlacement(p,r);await savePhoto(p);removeExcludedMatch(ck,fp,rel,source.id);await persistReindexPool()}}if(p&&!p.manualAlbum&&!p.layoutLocked&&!matchOnly)ensureScanPhotoMembership(p,source,rel);}
    await markCompleted(rel);if(count%12===0)await new Promise(r=>setTimeout(r,0));
   }catch(fileError){
    if(fileError?.name==='ScanStopped'||fileError?.name==='ScanCancelled')throw fileError;
    if(fileError?.name!=='ScanFileTimeout'&&fileError?.name!=='ScanFileError')throw fileError;
    for(const [pid,snap] of snapshots){photos.set(pid,snap);try{await savePhoto(snap)}catch(saveError){console.error('failed to restore photo after skipped-file error',saveError)}}
    if(reindexBefore)reindexRestorePool=reindexBefore;
    byPath.delete(key);for(const snap of snapshots.values())for(const l of photoLocations(snap))byPath.set(photoPathKey(l.sourceId,l.relPath),snap);
    console.warn('OsRa skipped one unreadable image and continued',rel,fileError);await recordSkipped(rel,name,fileError.message||'تعذر معالجة الصورة');
   }
   if(count%12===0)await new Promise(r=>setTimeout(r,0));
  }
 }
 try{
  await walk(root);if(scanCancelRequested)throw Object.assign(new Error('SCAN_CANCELLED'),{name:'ScanCancelled'});
  if(retryOnly){for(const rel of retryTargetSet){if(retryFound.has(rel))continue;const item=skippedFiles.find(x=>String(x?.relPath||'')===rel);if(item){item.reason='لم يُعثر على الملف في المصدر الحالي؛ احتفظ OsRa به في قائمة إعادة المحاولة.';item.at=Date.now()}}skipped=skippedFiles.length;scanCheckpoint.skipped=skipped;scanCheckpoint.skippedFiles=skippedFiles;}
  if(!resumeFound){await persistScanProgress({status:'paused',sourceId:source.id,libraryName:sourceLabel(source),lastRelPath:'',lastCompletedRelPath:'',processed:0,count:0,added:0,updated:0,moved:0,excluded:0,startedAt:Date.now()});toast('نقطة التوقف القديمة لم تعد موجودة؛ بدأ فحص كامل لهذا المجلد فقط.');scanLock=false;await clearScanProgress(source.id);return await scan(root,false,{source,fresh:true,reindex:reindexMode,matchOnly})}
  if(reindexMode)await persistReindexPool();const cameraDuplicatesRemoved=retryOnly?0:reconcileCameraAlbumMembership();let linked=0;if(!retryOnly)for(const p of photos.values()){if(!isPhotoRecord(p)||!p.album)continue;const has=state.memories.some(m=>(m.photoIds||[]).includes(p.id));if(!has){ensurePhotoMemory(p,source);linked++}}const removed=retryOnly?0:cleanupEmptyAutoAlbums();await save();if(retryOnly){const report={...priorScan,status:'done',sourceId:source.id,libraryName:sourceLabel(source),processed:priorScan.processed??priorScan.count??count,count:priorScan.count??priorScan.processed??count,added:(priorScan.added||0)+added,updated:(priorScan.updated||0)+updated,moved:(priorScan.moved||0)+moved,excluded:priorScan.excluded||0,skipped:skippedFiles.length,skippedFiles:structuredClone(skippedFiles),linked:priorScan.linked||0,removed:priorScan.removed||0,retryCount:(priorScan.retryCount||0)+count,lastRetryAt:Date.now(),lastRelPath:priorScan.lastRelPath||'',lastCompletedRelPath:priorScan.lastCompletedRelPath||'',startedAt:priorScan.startedAt||startedAt,finishedAt:Date.now()};await persistScanProgress(report);toast(`أُعيدت محاولة ${count} ملفًا متخطى. نجحت إعادة معالجة ${Math.max(0,retryPaths.length-skippedFiles.filter(x=>retryTargetSet.has(String(x?.relPath||''))).length)} ملفًا؛ ما زال ${skippedFiles.length} ملفًا يحتاج إلى مراجعة أو تعذر العثور عليه. لم تُحذف صور أو ألبومات.`)}else{await persistScanProgress({status:'done',sourceId:source.id,libraryName:sourceLabel(source),lastRelPath:scanCheckpoint.lastCompletedRelPath||'',lastCompletedRelPath:scanCheckpoint.lastCompletedRelPath||'',processed:count,count,added,updated,moved,excluded,skipped,skippedFiles,linked,removed,startedAt,finishedAt:Date.now()});toast(`تم فحص «${sourceLabel(source)}»: ${count} صورة، ${added} جديدة، ${updated} محدثة${moved?'، '+moved+' أصول إضافية رُبطت':''}${linked?'، وربط '+linked+' صور بألبوماتها':''}${removed?'، وتنظيف '+removed+' ألبوم آلي':''}${cameraDuplicatesRemoved?'، وإزالة '+cameraDuplicatesRemoved+' ظهور مكرر من ألبوم كاميرا':''}${skipped?'، وتخطي '+skipped+' ملف متعذر':''}.`)}renderNoAnim(true);
 }catch(e){
  if(e?.name==='ScanStopped'){if(retryOnly)await persistScanProgress({...priorScan,status:'done',sourceId:source.id,libraryName:sourceLabel(source),skipped:skippedFiles.length,skippedFiles:structuredClone(skippedFiles),retryInterruptedAt:Date.now(),retryLastPath:scanCheckpoint?.lastCompletedRelPath||'',lastRetryCount:count});else await persistScanProgress({status:'paused',sourceId:source.id,libraryName:sourceLabel(source),lastRelPath:scanCheckpoint?.lastCompletedRelPath||'',lastCompletedRelPath:scanCheckpoint?.lastCompletedRelPath||'',processed:count,count,added,updated,moved,excluded,skipped,skippedFiles,startedAt});await save();if(reindexMode)await persistReindexPool();toast(retryOnly?'أُوقفت إعادة المحاولة بأمان. بقيت الملفات التي لم تنجح في قائمة إعادة المحاولة، والنتائج السابقة محفوظة.':`تم إيقاف فحص «${sourceLabel(source)}» بأمان عند: ${scanCheckpoint?.lastCompletedRelPath||'بداية الفحص'}. لم تضِع النتائج.`);renderNoAnim(true)}
  else if(e?.name==='ScanCancelled'){await save();if(reindexMode)await persistReindexPool();if(retryOnly){await persistScanProgress({...priorScan,status:'done',sourceId:source.id,libraryName:sourceLabel(source),skipped:skippedFiles.length,skippedFiles:structuredClone(skippedFiles),retryCancelledAt:Date.now(),lastRetryCount:count});toast('أُلغيت إعادة المحاولة. بقيت قائمة الملفات المتخطاة محفوظة، ولم تُحذف صور أو ألبومات.')}else{await clearScanProgress(source.id);scanCheckpoint={status:'cancelled',sourceId:source.id,libraryName:sourceLabel(source),processed:count,count,added,updated,moved,excluded,skipped,skippedFiles,finishedAt:Date.now()};toast(`تم إلغاء فحص «${sourceLabel(source)}» فعليًا. احتفظ OsRa بـ ${count} صورة تم فحصها${skipped?` وتخطى ${skipped} ملف متعذر`:''}، ولم يترك نقطة استكمال عالقة.`)}renderNoAnim(true)}else{console.error(e);await save();if(reindexMode)await persistReindexPool();if(retryOnly)await persistScanProgress({...priorScan,status:'done',sourceId:source.id,libraryName:sourceLabel(source),skipped:skippedFiles.length,skippedFiles:structuredClone(skippedFiles),retryError:String(e?.message||e),lastRetryCount:count});else await persistScanProgress({status:'paused',sourceId:source.id,libraryName:sourceLabel(source),lastRelPath:scanCheckpoint?.lastCompletedRelPath||'',lastCompletedRelPath:scanCheckpoint?.lastCompletedRelPath||'',processed:count,count,added,updated,moved,excluded,skipped,skippedFiles,startedAt,error:String(e?.message||e)});toast(retryOnly?'تعذر إكمال إعادة المحاولة؛ حُفظت الملفات المتخطاة والنتائج السابقة.':`توقف فحص «${sourceLabel(source)}» عند: ${scanCheckpoint?.lastCompletedRelPath||'بداية الفحص'}. يمكنك استكماله لاحقًا.`)}
 }finally{scanStopRequested=false;scanCancelRequested=false;scanInterruptWaiters.clear();scanLock=false}
}
async function openPhoto(pid){const p=photos.get(pid);if(!isPhotoRecord(p))return;const hit=await getBestPhotoFile(p,true);if(!hit){toast('الأصل غير متاح حاليًا، ومصدر HQ غير مرتبط بهذه الصورة.');return}const m=state.memories.find(x=>x.photoIds?.includes(pid));lb.ids=m?photoFor(m).map(x=>x.id):[pid];lb.i=Math.max(0,lb.ids.indexOf(pid));lb.slideIds=null;stopSlideshow();resetLbZoom();romanticHeartTransition('open');$('#lightbox').showModal();await showPhoto()}
function cleanupLbFlip(){
 const el=$('#lbFlip');if(lb.flipTimer){clearTimeout(lb.flipTimer);lb.flipTimer=null}
 const resolve=lb.flipResolve;lb.flipResolve=null;if(resolve)try{resolve(false)}catch{}
 if(el){el.classList.remove('play-next','play-prev');el.hidden=true;el.replaceChildren()}
 for(const url of lb.flipUrls.splice(0)){try{URL.revokeObjectURL(url)}catch{}}
 lb.flipBusy=false;
}
async function playLbFlip(nextIndex,dir){
 if(lb.flipBusy||nextIndex<0||nextIndex>=lb.ids.length||nextIndex===lb.i)return false;
 const target=photos.get(lb.ids[nextIndex]),img=$('#lbImage'),overlay=$('#lbFlip');if(!isPhotoRecord(target)||!img)return false;
 lb.flipBusy=true;const token=++lb.loadToken;let nextUrl=null,oldUrl=lb.url||img.currentSrc||img.src||'';
 try{
  nextUrl=await getOriginalUrlForPhoto(target);
  if(token!==lb.loadToken||!$('#lightbox')?.open)throw Object.assign(new Error('stale-photo-turn'),{name:'AbortError'});
  if(overlay){
   overlay.replaceChildren();const sheet=document.createElement('div');sheet.className='lb-photo-sheet';
   const front=document.createElement('div');front.className='lb-flip-face lb-flip-front';const frontImg=document.createElement('img');frontImg.alt='';frontImg.decoding='async';frontImg.src=oldUrl;front.appendChild(frontImg);
   const back=document.createElement('div');back.className='lb-flip-face lb-flip-back';const backImg=document.createElement('img');backImg.alt='';backImg.decoding='async';backImg.src=nextUrl;back.appendChild(backImg);
   sheet.append(front,back);overlay.appendChild(sheet);overlay.hidden=false;overlay.classList.remove('play-next','play-prev');void overlay.offsetWidth;
   await new Promise(resolve=>{
    let finished=false;const done=ok=>{if(finished)return;finished=true;sheet.removeEventListener('animationend',onEnd);if(lb.flipTimer){clearTimeout(lb.flipTimer);lb.flipTimer=null}if(lb.flipResolve===done)lb.flipResolve=null;resolve(ok)};
    const onEnd=e=>{if(e.target===sheet)done(true)};lb.flipResolve=done;sheet.addEventListener('animationend',onEnd);lb.flipTimer=setTimeout(()=>done(true),900);
    requestAnimationFrame(()=>{if(token!==lb.loadToken){done(false);return}overlay.classList.add(dir<0?'play-prev':'play-next')});
   }).then(ok=>{if(!ok)throw Object.assign(new Error('photo-turn-cancelled'),{name:'AbortError'})});
  }
  if(token!==lb.loadToken)throw Object.assign(new Error('photo-turn-stale'),{name:'AbortError'});
  lb.i=nextIndex;updateLbMeta();resetLbZoom();img.hidden=false;img.style.opacity='1';img.src=nextUrl;lb.url=nextUrl;nextUrl=null;
  if(oldUrl&&oldUrl.startsWith('blob:')&&oldUrl!==lb.url){try{URL.revokeObjectURL(oldUrl)}catch{}}
  $('#lbStatus').textContent='';
  if(overlay){overlay.classList.remove('play-next','play-prev');overlay.hidden=true;overlay.replaceChildren()}
  lb.flipBusy=false;return true;
 }catch(e){if(nextUrl)try{URL.revokeObjectURL(nextUrl)}catch{}if(overlay){overlay.classList.remove('play-next','play-prev');overlay.hidden=true;overlay.replaceChildren()}
  lb.flipBusy=false;if(e?.name!=='AbortError'){console.warn('OsRa photo turn failed; keeping current image:',e);$('#lbStatus').textContent='';toast('تعذر فتح الصورة التالية. احتفظت بالصورة الحالية.')};return false;
 }
}
function stopSlideshow(){if(lb.timer){clearInterval(lb.timer);lb.timer=null}lb.slideIds=null;const b=$('#lbPlay');if(b)b.textContent='▶ عرض الصور'}
function toggleSlideshow(){const imageIds=lb.ids;if(imageIds.length<2){toast('العرض التلقائي يحتاج صورتين على الأقل.');return}if(lb.timer){stopSlideshow();toast('توقف العرض التلقائي.');return}lb.slideIds=imageIds;lb.timer=setInterval(async()=>{if(!$('#lightbox')?.open){stopSlideshow();return}const ni=(lb.i+1)%lb.ids.length;await playLbFlip(ni,1)},4200);$('#lbPlay').textContent='⏸ إيقاف العرض';toast('بدأ عرض الصور بهدوء ♥')}
function renderLbStrip(){const wrap=$('#lbStrip');if(!wrap)return;const total=lb.ids.length,half=20,start=Math.max(0,Math.min(lb.i-half,Math.max(0,total-(half*2+1)))),end=Math.min(total,start+half*2+1);wrap.innerHTML=lb.ids.slice(start,end).map((id,local)=>{const idx=start+local,p=photos.get(id);return `<button class="lb-thumb ${idx===lb.i?'active':''}" data-lb-index="${idx}"><img data-thumb="${id}" alt="${esc(p?.name||'')}"><span>${idx+1}</span></button>`}).join('');hydrate()}
async function getOriginalUrlForPhoto(p){const hit=await getBestPhotoFile(p,true);if(!hit)throw new Error('photo-source-not-found');const u=URL.createObjectURL(hit.file);const probe=new Image();probe.src=u;try{await probe.decode()}catch{}return u}
function updateLbMeta(){const p=photos.get(lb.ids[lb.i]);if(!p)return;$('#lbTitle').textContent=p.name;if($('#lbCounter'))$('#lbCounter').textContent=`${lb.i+1} / ${lb.ids.length}`;if($('#lbMeta'))$('#lbMeta').textContent=p.capturedAt?new Date(p.capturedAt).toLocaleString('ar-EG'):'بدون تاريخ التقاط مسجل';if($('#lbPrev'))$('#lbPrev').disabled=lb.i===0;if($('#lbNext'))$('#lbNext').disabled=lb.i===lb.ids.length-1;renderLbStrip()}
async function showPhoto(keepCurrent=false,preloadedUrl=null){if(lb.flipBusy)cleanupLbFlip();const p=photos.get(lb.ids[lb.i]);if(!isPhotoRecord(p))return;const img=$('#lbImage');const token=++lb.loadToken;resetLbZoom();const oldUrl=lb.url;const oldThumbUrl=lb.thumbUrl;const hadCurrent=!!(img?.src&&img.src!=='');if(oldThumbUrl&&!keepCurrent){try{URL.revokeObjectURL(oldThumbUrl)}catch{}lb.thumbUrl=null}updateLbMeta();$('#lbStatus').textContent='جارٍ تحميل الصورة…';try{const u=preloadedUrl||await getOriginalUrlForPhoto(p);if(token!==lb.loadToken){if(!preloadedUrl)URL.revokeObjectURL(u);return}if(img){img.hidden=false;img.src=u}if(oldUrl&&oldUrl!==u){try{URL.revokeObjectURL(oldUrl)}catch{}}lb.url=u;$('#lbStatus').textContent='';}catch{if(token!==lb.loadToken)return;if(!hadCurrent&&!keepCurrent&&img){const b=await getThumbBlob(p.id);if(b){lb.thumbUrl=URL.createObjectURL(b);img.hidden=false;img.src=lb.thumbUrl}}$('#lbStatus').textContent=hadCurrent?'تعذر تحميل الأصل؛ احتفظت بالصورة الحالية لتجنب الوميض.':'تعذر فتح الصورة الأصلية.'}}
function modal(html){$('#modalBody').innerHTML=html;$('#modal').showModal()}function closeModal(){if(duplicateScanBusy){duplicateStopRequested=true;duplicateScanRun++}if($('#modal').open)$('#modal').close()}
function memoryForm(m){const start=m.date||'',end=m.endDate||m.date||'',ls=m.linkSourceId||'',links=normalizeAlbumLinkFolders(m);modal(`<h2>تفاصيل الذكرى</h2>${field('mTitle','اسم الذكرى',m.title,'text')}<div class="field"><label>من تاريخ</label><input id="mDate" type="date" value="${esc(start)}"></div><div class="field"><label>إلى تاريخ</label><input id="mEndDate" type="date" value="${esc(end)}"><small class="meta">النهاية تبدأ تلقائيًا مثل البداية. غيّرها فقط إذا كانت الذكرى تمتد لأكثر من يوم.</small></div>${field('mPlace','المكان',m.place,'text')}<div class="field"><label>مصدر الأصول لهذا الألبوم</label><select id="mLinkSource"><option value="">تلقائي — استخدم المصادر المرتبطة بالصور</option>${sources.map(x=>`<option value="${esc(x.id)}" ${ls===x.id?'selected':''}>${esc(sourceLabel(x))}</option>`).join('')}</select><small class="meta">يمكن للألبوم أن يرتبط بأكثر من مجلد أصل؛ كل مجلد يحتفظ بصوره ومكانه، ولا يحدث دمج للملفات.</small>${links.length?`<div class="meta" style="margin-top:8px"><b>الأصول المرتبطة حاليًا (${links.length})</b><br>${links.slice(0,12).map(x=>{const s=sources.find(z=>String(z.id)===String(x.sourceId));return `📁 ${esc(sourceLabel(s))}${x.folderPath?' / '+esc(x.folderPath):''}`}).join('<br>')}</div>`:''}<div class="actions" style="margin-top:8px"><button class="btn small" data-action="pickAlbumLinkSource" data-id="${m.id}">📁 إضافة أصل/مجلد آخر — الأسرع</button></div></div><div class="field"><label>الوصف</label><textarea id="mDesc">${esc(m.description||'')}</textarea></div><div class="actions"><button class="btn primary" data-action="saveMemory" data-id="${m.id}">حفظ</button><button class="btn" data-action="closeModal">إلغاء</button></div>`);const sd=$('#mDate'),ed=$('#mEndDate');if(ed)ed.dataset.auto=(!!start&&end===start)||(!start&&!end)?'1':'0';sd?.addEventListener('change',()=>{if(ed&&(ed.dataset.auto==='1'||!ed.value)) {ed.value=sd.value;ed.dataset.auto='1';}});ed?.addEventListener('input',()=>{if(ed.value!==sd?.value)ed.dataset.auto='0';});}
function editMemory(i){const m=state.memories.find(x=>x.id===i);if(m)memoryForm(m)}
function addMemory(){const m={id:id('mem'),title:'',date:'',endDate:'',place:'',description:'',album:'',photoIds:[],userEdited:true};state.memories.unshift(m);memoryForm(m)}
function albumForm(){modal(`<h2>ألبوم جديد</h2>${field('albumTitle','اسم الألبوم','','text')}<p class="meta">يمكنك بعد إنشائه تحديد صور من أي ذكرى ونقلها إليه، بدون حذف الصور الأصلية.</p><div class="actions"><button class="btn primary" data-action="saveAlbum">إنشاء</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
function newAlbum(){albumForm()}
function dreamForm(d){modal(`<h2>${d?'تعديل الحلم':'حلم جديد'}</h2>${field('dTitle','الحلم',d?.title||'','text')}${field('dDate','الموعد المستهدف',d?.targetDate||'','date')}${field('dProgress','نسبة الإنجاز',d?.progress??0,'number')}<div class="field"><label>التفاصيل</label><textarea id="dNote">${esc(d?.note||'')}</textarea></div><div class="actions"><button class="btn primary" data-action="saveDream" data-id="${d?.id||''}">حفظ</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
function verseForm(){modal(`<h2>آية مفضلة</h2>${field('vRef','المرجع','','text')}<div class="field"><label>نص الآية</label><textarea id="vText"></textarea></div><button class="btn primary" data-action="saveVerse">حفظ</button>`)}
function prayerForm(p=null){modal(`<h2>${p?'تعديل':'إضافة'} صلاة / أمنية</h2>${field('pTitle','العنوان',p?.title||'','text')}<div class="field"><label>التفاصيل</label><textarea id="pText">${esc(p?.text||'')}</textarea></div><div class="actions"><button class="btn primary" data-action="savePrayer" data-id="${p?.id||''}">حفظ</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
function editPrayer(i){const p=state.prayers.find(x=>x.id===i);if(p)prayerForm(p)}
async function saveVerse(){
 const ref=$('#vRef')?.value.trim()||'';
 const textValue=$('#vText')?.value.trim()||'';
 if(!textValue){toast('اكتب نص الآية أولًا.');return}
 state.verses.unshift({id:id('verse'),ref,text:textValue,favorite:false,addedAt:Date.now()});
 await save();closeModal();toast('تم حفظ الآية.');renderNoAnim();
}
async function savePrayer(i){
 const existing=i?state.prayers.find(x=>x.id===i):null;
 const title=$('#pTitle')?.value.trim()||'صلاة / أمنية';
 const textValue=$('#pText')?.value.trim()||'';
 if(!textValue){toast('اكتب تفاصيل الصلاة أو الأمنية.');return}
 const p=existing||{id:id('prayer'),done:false,addedAt:Date.now()};
 p.title=title;p.text=textValue;p.done=!!p.done;
 if(!existing)state.prayers.unshift(p);
 await save();closeModal();toast(existing?'تم تحديث الصلاة / الأمنية.':'تم حفظ الصلاة / الأمنية.');renderNoAnim();
}
async function deletePrayer(i){const p=state.prayers.find(x=>x.id===i);if(!p)return;if(!confirm(`حذف «${p.title||'هذه الأمنية'}»؟`))return;state.prayers=state.prayers.filter(x=>x.id!==i);await save();toast('تم حذف الصلاة / الأمنية.');renderNoAnim()}
function msgForm(m=null){modal(`<h2>${m?'تعديل الرسالة':'رسالة مميزة ⭐'}</h2>${field('msgDate','التاريخ',m?.date||today(),'date')}${field('msgSender','من',m?.sender||'رانيا','text')}<div class="field"><label>نص الرسالة</label><textarea id="msgText">${esc(m?.text||'')}</textarea></div><button class="btn primary" data-action="saveMessage" data-id="${m?.id||''}">حفظ</button>`)}
async function saveMessage(i){
 const date=$('#msgDate')?.value||today(),sender=$('#msgSender')?.value.trim()||'رانيا',text=$('#msgText')?.value.trim()||'';
 if(!text){toast('اكتب نص الرسالة.');return}
 if(i){const m=state.messages.find(x=>x.id===i);if(!m)return;m.date=date;m.sender=sender;m.text=text;m.starred=m.starred!==false}else state.messages.unshift({id:id('msg'),date,sender,text,starred:true});
 await save();closeModal();toast('تم حفظ الرسالة.');renderNoAnim();
}
function surpriseMessagePool(){
 const custom=Array.isArray(state.settings.customSurpriseMessages)?state.settings.customSurpriseMessages:[];
 const dueCustom=custom.filter(message=>customRomanticMessageIsDue(message));
 const builtins=enabledBuiltinSurpriseMessages().map(x=>String(x.text||'').trim());
 return [...builtins,...dueCustom]
   .map(x=>String(x||'').trim()).filter(Boolean);
}
function surpriseMessageForm(existingIndex=-1){
 const value=existingIndex>=0?(state.settings.customSurpriseMessages?.[existingIndex]||''):'',prefs=state.settings.customSurpriseMessageOptions?.[value]||{presentation:'random',motion:'random',frequency:'interval',mascotChoice:'global'};
 const sceneLabels={ribbon:'شريط متحرك',spotlight:'ضوء مسرحي',postcard:'بطاقة بريدية',burst:'انفجار زخرفي',neon:'نيون مضيء',heartframe:'إطار قلب',flowerframe:'إطار ورد',balloons:'بالونات',orbit:'مدار حول الرسالة',stamp:'ختم',sticker:'ملصق',cloud:'سحابة',shooting:'نجوم متحركة',curtain:'ستارة مسرح',split:'عرض منقسم',bottomwave:'موجة سفلية',topwave:'موجة علوية',giantcenter:'رسالة كبيرة بالمنتصف',sidecard:'بطاقة جانبية',tiltcard:'بطاقة مائلة',bubblefield:'فقاعات',confetti:'قصاصات احتفال',rain:'مطر زخرفي',ticket:'تذكرة',polaroid:'صورة فورية',halo:'هالة ضوء',bootribbon:'شريط احتفالي',dogsign:'لافتة الكلب الأبيض',heartcinema:'مشهد سينمائي داخل القلب',redcard:'بطاقة حمراء واضحة',blackcard:'بطاقة سوداء بخط مضيء'};
 const motionLabels={drop:'سقوط',rise:'صعود', 'slide-left':'انزلاق لليسار','slide-right':'انزلاق لليمين',zoom:'تكبير',spin:'دوران',bounce:'ارتداد', 'float-left':'طفو لليسار','float-right':'طفو لليمين',soft:'حركة ناعمة','gentle-fall':'سقوط هادئ',feather:'سقوط كالريشة','rise-balloon':'صعود كالبالون',sway:'تمايل','drop-sway':'سقوط مع تمايل','spiral-in':'دوران للداخل','flip-in':'قلب ثلاثي الأبعاد','slide-up':'صعود من أسفل','slide-down':'هبوط من أعلى','diagonal-left':'دخول قطري من اليسار','diagonal-right':'دخول قطري من اليمين','zoom-spin':'تكبير مع دوران'};
 const presentationOptions=[['random','عشوائي — كل طرق البطاقات المتاحة'],['ticker','شريط الرسالة العلوي'],['balloon','بالون الرسالة'],['classic','مشهد كرتوني كلاسيكي'],...ROMANTIC_SCENE_STYLES.map(s=>['scene-'+s,sceneLabels[s]||s])];
 const motionOptions=[['random','حركة عشوائية'],...ROMANTIC_MOTION_STYLES.map(s=>[s,motionLabels[s]||s])];
 const mascotOptions=[['none','بدون شخصية كرتونية'],['global','استخدام إعدادات الشخصيات العامة'],['random','شخصية عشوائية'],...OSRA_MASCOT_ASSETS.map(x=>[x.key,x.label])];
 const placementOptions=[['global','الإعداد العام'],['below','أسفل الرسالة'],['inside','داخل البطاقة'],['side','بجانب الرسالة']];
 const mascotMotionOptions=[['global','الإعداد العام'],['run','جري'],['bounce','قفز'],['wave','تلويح'],['float','طفو']];
 modal(`<h2>${existingIndex>=0?'تعديل رسالة رومانسية':'إضافة رسالة رومانسية'}</h2><div class="field"><label>نص الرسالة</label><textarea id="surpriseMsgText" maxlength=500 placeholder="اكتب الرسالة التي تريد ظهورها ضمن الرسائل الرومانسية التلقائية…">${esc(value)}</textarea></div><div class="formgrid surprise-message-controls"><label class="field"><span>طريقة عرض هذه الرسالة</span><select id="surpriseMsgPresentation">${presentationOptions.map(([v,l])=>`<option value="${esc(v)}" ${prefs.presentation===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>حركة الدخول والخروج</span><select id="surpriseMsgMotion">${motionOptions.map(([v,l])=>`<option value="${esc(v)}" ${prefs.motion===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>موعد تكرار هذه الرسالة</span><select id="surpriseMsgFrequency"><option value="interval" ${(prefs.frequency||'interval')==='interval'?'selected':''}>مع كل دورة رسائل</option><option value="daily" ${prefs.frequency==='daily'?'selected':''}>مرة واحدة يوميًا</option><option value="weekly" ${prefs.frequency==='weekly'?'selected':''}>مرة واحدة أسبوعيًا</option></select></label><label class="field"><span>الشخصية المصاحبة</span><select id="surpriseMsgMascot">${mascotOptions.map(([v,l])=>`<option value="${v}" ${(prefs.mascotChoice||'global')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>مكان الشخصية</span><select id="surpriseMsgMascotPlacement">${placementOptions.map(([v,l])=>`<option value="${v}" ${(prefs.mascotPlacement||'global')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label><label class="field"><span>حركة الشخصية</span><select id="surpriseMsgMascotMotion">${mascotMotionOptions.map(([v,l])=>`<option value="${v}" ${(prefs.mascotMotion||'global')===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label></div><p class="meta">يُحفظ اختيار العرض والحركة والجدول مع الرسالة. اليومية والأسبوعية تظهران مرة واحدة في الفترة المحددة، وتظل الرسالة المستحقة ضمن أولوية العرض حتى تظهر. الشريط والبالون والمشهد الكرتوني يحتفظ كل منها بحركته الخاصة.</p><div class="actions"><button class="btn primary" data-action="saveSurpriseMessage" data-id="${existingIndex}">حفظ الرسالة والطريقة</button><button class="btn" data-action="closeModal">إلغاء</button></div>`);
}
async function saveSurpriseMessage(i){
 const text=$('#surpriseMsgText')?.value.trim()||'';if(!text){toast('اكتب الرسالة أولًا.');return}
 if(!Array.isArray(state.settings.customSurpriseMessages))state.settings.customSurpriseMessages=[];
 if(!state.settings.customSurpriseMessageOptions||typeof state.settings.customSurpriseMessageOptions!=='object')state.settings.customSurpriseMessageOptions={};
 const n=Number(i),editing=Number.isInteger(n)&&n>=0&&n<state.settings.customSurpriseMessages.length,old=editing?state.settings.customSurpriseMessages[n]:'';
 if(editing)state.settings.customSurpriseMessages[n]=text;else state.settings.customSurpriseMessages.unshift(text);
 const presentation=$('#surpriseMsgPresentation')?.value||'random',motion=$('#surpriseMsgMotion')?.value||'random',frequency=$('#surpriseMsgFrequency')?.value||'interval';
 const prior=state.settings.customSurpriseMessageOptions[text]||(!old||old===text?{}:state.settings.customSurpriseMessageOptions[old]||{});
 if(old&&old!==text)delete state.settings.customSurpriseMessageOptions[old];
 state.settings.customSurpriseMessageOptions[text]={...prior,presentation,motion,frequency,mascotChoice:$('#surpriseMsgMascot')?.value||'global',mascotPlacement:$('#surpriseMsgMascotPlacement')?.value||'global',mascotMotion:$('#surpriseMsgMascotMotion')?.value||'global',lastShownPeriod:(prior.frequency||'interval')===frequency?(prior.lastShownPeriod||''):''};
 normalizeState();await save();closeModal();toast('تم حفظ الرسالة وطريقة ظهورها وجدول تكرارها.');renderNoAnim();
}
async function deleteSurpriseMessage(i){
 const n=Number(i);if(!Number.isInteger(n)||n<0||n>=state.settings.customSurpriseMessages.length)return;
 const text=state.settings.customSurpriseMessages[n];state.settings.customSurpriseMessages.splice(n,1);delete state.settings.customSurpriseMessageOptions?.[text];await save();toast('تم حذف الرسالة من قائمة الرسائل الرومانسية التلقائية.');renderNoAnim();
}
function randomSurpriseMessage(){
 const pool=surpriseMessagePool();
 const dueScheduled=(state.settings.customSurpriseMessages||[]).filter(message=>{const f=customRomanticMessageFrequency(message);return (f==='daily'||f==='weekly')&&customRomanticMessageIsDue(message)});
 // Scheduled messages are shown first when due; ordinary interval messages keep their existing random rotation otherwise.
 const scheduled=dueScheduled.length>0;
 if(!scheduled&&!pool.length){lastRomanticMessageConfig={isCustom:false,presentation:'random',motion:'random'};return '';}
 let message=scheduled?dueScheduled[Math.floor(Math.random()*dueScheduled.length)]:pool[Math.floor(Math.random()*pool.length)];
 let guard=0;while(!scheduled&&pool.length>1&&message===lastRomanticSceneMessage&&guard++<12)message=pool[Math.floor(Math.random()*pool.length)];
 const custom=(state.settings.customSurpriseMessages||[]).includes(message);
 const builtin=builtinSurpriseMessages().find(x=>x.enabled&&x.text===message);
 if(custom)lastRomanticMessageConfig={isCustom:true,...(state.settings.customSurpriseMessageOptions?.[message]||{presentation:'random',motion:'random',frequency:'interval'})};
 else if(builtin){const opts=state.settings.builtinSurpriseMessageOptions?.[builtin.id]||{};lastRomanticMessageConfig={isBuiltin:true,presentation:opts.presentation||'random',motion:opts.motion||'random',mascotChoice:opts.mascotChoice||'global',mascotPlacement:opts.mascotPlacement||'global',mascotMotion:opts.mascotMotion||'global'};}
 else lastRomanticMessageConfig={isCustom:false,presentation:'random',motion:'random'};
 return message;
}
function eventForm(){modal(`<h2>محطة في قصتنا</h2>${field('eTitle','العنوان','','text')}${field('eDate','التاريخ',today(),'date')}<div class="field"><label>ماذا حدث؟</label><textarea id="eDesc"></textarea></div><button class="btn primary" data-action="saveEvent">حفظ</button>`)}
async function saveEvent(){const title=$('#eTitle')?.value.trim(),date=$('#eDate')?.value,description=$('#eDesc')?.value.trim()||'';if(!title||!date){toast('اكتب عنوان المحطة والتاريخ.');return}state.events.unshift({id:id('evt'),title,date,description});await save();closeModal();toast('تم حفظ المحطة.');renderNoAnim()}
async function saveMemory(i){const m=state.memories.find(x=>x.id===i);if(!m)return;const start=$('#mDate').value,end=$('#mEndDate').value||start;if(start&&end&&end<start){toast('تاريخ النهاية لا يمكن أن يكون قبل البداية.');return}m.title=$('#mTitle').value.trim()||'ذكرى بدون اسم';m.date=start;m.endDate=start?end:'';m.place=$('#mPlace').value.trim();m.description=$('#mDesc').value.trim();const nextSource=$('#mLinkSource')?.value||'',oldSource=m.linkSourceId||'';if(nextSource){const links=normalizeAlbumLinkFolders(m),same=links.find(x=>String(x.sourceId)===String(nextSource));if(same){m.linkSourceId=same.sourceId;m.linkFolderPath=same.folderPath}else{m.linkSourceId=String(nextSource);m.linkFolderPath='';m.linkFolders=links}}else if(oldSource&&normalizeAlbumLinkFolders(m).length===0){m.linkSourceId='';m.linkFolderPath=''}m.userEdited=true;normalizeState();await save();closeModal();toast('تم حفظ الذكرى.');if(section==='memories'||section==='home'||section==='calendar')renderNoAnim()}
async function saveAlbum(){const title=$('#albumTitle').value.trim();if(!title){toast('اكتب اسم الألبوم.');return}if(state.memories.some(m=>String(m.title||'').trim()===title)){toast('يوجد ألبوم بهذا الاسم بالفعل.');return}state.memories.unshift({id:id('mem'),title,date:'',endDate:'',place:'',description:'',album:title,photoIds:[],userEdited:true});await save();closeModal();toast('تم إنشاء الألبوم.');renderNoAnim()}
function rerenderCurrentMemory(){const m=state.memories.find(x=>x.id===currentMemoryId);if(!m){renderNoAnim(true);return}const oldInner=$('#currentPage .inner'),scrollTop=oldInner?.scrollTop||0,scrollLeft=oldInner?.scrollLeft||0;$('#currentPage').innerHTML=pageMemory(m);hydrate();setNav();updateSelectionCount();requestAnimationFrame(()=>{const inner=$('#currentPage .inner');if(inner){inner.scrollTop=scrollTop;inner.scrollLeft=scrollLeft}})}
function updateSelectionCount(){const el=$('#selectionCount');if(el)el.textContent=`${selectedPhotos.size} محددة`}
function selectAllPhotos(){const m=state.memories.find(x=>x.id===currentMemoryId);if(!m)return;selectedPhotos=new Set(photoFor(m).map(p=>p.id));rerenderCurrentMemory();toast(`تم تحديد ${selectedPhotos.size} صورة. اضغط «تثبيت ترتيب التحديد» لحفظ الترتيب.`)}
function clearPhotoSelection(){selectedPhotos.clear();rerenderCurrentMemory()}
function clearDragAutoScroll(){if(dragScrollTimer){clearInterval(dragScrollTimer);dragScrollTimer=null}}
function clearDragLongPress(){if(dragLongPressTimer){clearTimeout(dragLongPressTimer);dragLongPressTimer=null}dragPending=false;dragPendingPhoto='';dragPendingItem=null}
function updateDragAutoScroll(x,y){dragLastX=x;dragLastY=y;const inner=$('#currentPage .inner');if(!inner||!dragSelecting){clearDragAutoScroll();return}const r=inner.getBoundingClientRect(),edge=Math.min(110,Math.max(72,r.height*.18));let delta=0;if(y<r.top+edge)delta=-Math.round(4+10*(1-(y-r.top)/edge));else if(y>r.bottom-edge)delta=Math.round(4+10*(1-(r.bottom-y)/edge));if(!delta){clearDragAutoScroll();return}if(dragScrollTimer)return;dragScrollTimer=setInterval(()=>{if(!dragSelecting){clearDragAutoScroll();return}const el=$('#currentPage .inner');if(!el)return;const rr=el.getBoundingClientRect(),ee=Math.min(110,Math.max(72,rr.height*.18));let d=0;if(dragLastY<rr.top+ee)d=-Math.round(4+10*(1-(dragLastY-rr.top)/ee));else if(dragLastY>rr.bottom-ee)d=Math.round(4+10*(1-(rr.bottom-dragLastY)/ee));if(!d){clearDragAutoScroll();return}const before=el.scrollTop;el.scrollTop+=d;if(el.scrollTop!==before)dragSelectAtPoint(dragLastX,dragLastY)},24)}
function toggleDragSelect(){dragSelectMode=!dragSelectMode;dragSelecting=false;clearDragAutoScroll();clearDragLongPress();dragVisited.clear();dragPointerId=null;rerenderCurrentMemory();toast(dragSelectMode?'التحديد السريع مفعّل: اضغط على «تحديد سريع» أولًا، ثم لمسة قصيرة للصورة = تحديد. للتمرير اسحب عاديًا، ولتحديد متواصل اضغط مطولًا 0.4 ثانية ثم اسحب.':'تم إيقاف التحديد السريع.')}
function dragSelectAtPoint(x,y){if(!dragSelecting)return;const el=document.elementFromPoint(x,y)?.closest?.('.photo-item');if(!el)return;const cb=el.querySelector('.photo-select');if(!cb?.dataset.photo||dragVisited.has(cb.dataset.photo))return;dragVisited.add(cb.dataset.photo);if(dragSelectValue)selectedPhotos.add(cb.dataset.photo);else selectedPhotos.delete(cb.dataset.photo);cb.checked=selectedPhotos.has(cb.dataset.photo)}
function quickTapSelect(item){const cb=item?.querySelector('.photo-select');if(!cb?.dataset.photo)return;const id=cb.dataset.photo;if(selectedPhotos.has(id))selectedPhotos.delete(id);else selectedPhotos.add(id);cb.checked=selectedPhotos.has(id);updateSelectionCount()}

async function commitPhotoOrder(){const m=state.memories.find(x=>x.id===currentMemoryId);if(!m||!selectedPhotos.size){toast('حدد صورة واحدة على الأقل.');return}const arr=[...new Set(m.photoIds||[])],selected=[...selectedPhotos].filter(pid=>arr.includes(pid)),rest=arr.filter(pid=>!selectedPhotos.has(pid));if(!selected.length){toast('التحديد لا ينتمي للذكرى الحالية.');return}m.photoIds=[...selected,...rest];await save();toast(`تم تثبيت ترتيب ${selected.length} صورة حسب ترتيب ضغطاتك.`);rerenderCurrentMemory()}
function requireSelection(){if(!selectedPhotos.size){toast('حدد صورة واحدة على الأقل.');return false}return true}
async function removeFromAlbum(){if(!requireSelection())return;const m=state.memories.find(x=>x.id===currentMemoryId);if(!m)return;m.photoIds=m.photoIds.filter(pid=>!selectedPhotos.has(pid));for(const pid of selectedPhotos){const p=photos.get(pid);if(p){p.manualAlbum=true;p.layoutLocked=true;p.album='غير مصنف';await savePhoto(p)}}selectedPhotos.clear();await save();toast('تمت إزالة الصور من هذا الألبوم دون حذف الأصل.');renderNoAnim()}
function moveSelected(){if(!requireSelection())return;const m=state.memories.find(x=>x.id===currentMemoryId);if(!m)return;const targets=visibleMemories().filter(x=>x.id!==m.id);modal(`<h2>نقل الصور المحددة</h2><p class="meta">${selectedPhotos.size} صورة سيتم نقلها من «${esc(m.title||'الذكرى الحالية')}».</p><div class="cards">${targets.length?targets.map(t=>`<button class="card selectable-card" data-action="moveToAlbum" data-id="${t.id}"><b>📁 ${esc(t.title||'ألبوم')}</b><small class="meta">${photoFor(t).length} صورة</small></button>`).join(''):`<div class="empty">أنشئ ألبومًا أولًا.</div>`}</div><div class="actions"><button class="btn primary" data-action="createAlbumAndMove">＋ إنشاء ألبوم ونقل</button><button class="btn" data-action="closeModal">إلغاء</button></div>`) }
async function moveToAlbum(targetId){const m=state.memories.find(x=>x.id===currentMemoryId),t=state.memories.find(x=>x.id===targetId);if(!m||!t||t.hidden)return;if(t.id===m.id)return;t.album=t.album||t.title||'';m.photoIds=m.photoIds.filter(pid=>!selectedPhotos.has(pid));for(const pid of selectedPhotos){if(!t.photoIds.includes(pid))t.photoIds.push(pid);const p=photos.get(pid);if(p){p.manualAlbum=true;p.layoutLocked=true;p.album=t.album||t.title||'غير مصنف';await savePhoto(p)}}selectedPhotos.clear();await save();closeModal();toast(`تم نقل الصور إلى «${t.title||'الألبوم'}».`);renderNoAnim()}
function createAlbumAndMove(){const ids=[...selectedPhotos],from=currentMemoryId;modal(`<h2>إنشاء ألبوم ونقل الصور</h2>${field('albumTitle2','اسم الألبوم','','text')}<div class="actions"><button class="btn primary" data-action="saveAlbumMove" data-from="${from}" data-ids="${esc(JSON.stringify(ids))}">إنشاء ونقل</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
async function saveAlbumMove(from,ids){const title=$('#albumTitle2').value.trim();if(!title){toast('اكتب اسم الألبوم.');return}if(state.memories.some(m=>String(m.title||'').trim()===title)){toast('يوجد ألبوم بهذا الاسم بالفعل.');return}const t={id:id('mem'),title,date:'',endDate:'',place:'',description:'',album:title,photoIds:[]};state.memories.unshift(t);const m=state.memories.find(x=>x.id===from);for(const pid of ids){if(m)m.photoIds=m.photoIds.filter(x=>x!==pid);t.photoIds.push(pid);const p=photos.get(pid);if(p){p.manualAlbum=true;p.layoutLocked=true;p.album=title;await savePhoto(p)}}selectedPhotos.clear();await save();closeModal();toast(`تم إنشاء «${title}» ونقل الصور إليه.`);renderNoAnim()}
async function excludeSelected(){if(!requireSelection())return;const current=state.memories.find(x=>x.id===currentMemoryId);const ids=[...selectedPhotos];if(!current)return;if(!confirm('استبعاد الصور من فهرس OsRa؟ الصور الأصلية لن تُحذف من الجهاز.'))return;const refs=new Map();for(const pid of ids){refs.set(pid,state.memories.filter(m=>Array.isArray(m.photoIds)&&m.photoIds.includes(pid)).map(m=>({memoryId:m.id,index:m.photoIds.indexOf(pid)})))}for(const pid of ids){const p=photos.get(pid);if(!p)continue;state.excludedPhotos.push({id:p.id,key:exclusionKey(p.relPath,p.size,p.lastModified,p.fingerprint||''),relPath:p.relPath,sourceId:p.sourceId||'',sourceLinks:photoLocations(p),size:p.size,lastModified:p.lastModified,name:p.name,fingerprint:p.fingerprint||'',contentKey:p.contentKey||'',album:p.album||'',manualAlbum:!!p.manualAlbum,autoAlbum:p.autoAlbum!==false,layoutLocked:!!p.layoutLocked,addedAt:p.addedAt||Date.now(),capturedAt:p.capturedAt||'',memoryRefs:refs.get(pid)||[]});photos.delete(pid);await deletePhotoRecord(pid)}for(const mem of state.memories)mem.photoIds=(mem.photoIds||[]).filter(pid=>!selectedPhotos.has(pid));state.excludedPhotos=[...new Map(state.excludedPhotos.map(x=>[x.contentKey||x.fingerprint||x.key,x])).values()];invalidateExcludedCache();selectedPhotos.clear();await save();toast('تم استبعاد الصور من فهرس OsRa دون حذف الأصل أو الاحتفاظ بنسخة المصغرة داخل الفهرس.');renderNoAnim()}
async function reorderPhoto(pid,dir){const m=state.memories.find(x=>x.id===currentMemoryId);if(!m)return;const arr=m.photoIds||[],p=photos.get(pid);if(!isPhotoRecord(p))return;const slots=arr.map((x,i)=>isPhotoRecord(photos.get(x))?i:-1).filter(i=>i>=0),at=slots.indexOf(arr.indexOf(pid)),to=at+dir;if(at<0||to<0||to>=slots.length)return;const next=[...arr],a=slots[at],b=slots[to];[next[a],next[b]]=[next[b],next[a]];m.photoIds=next;await save();renderNoAnim()}
function confirmRestoreExcludedStep1(){if(!state.excludedPhotos.length&&!reindexRestorePool.length){toast('لا توجد صور مستبعدة حاليًا لإعادة فهرستها.');return}if(scanLock){toast('أوقف الفحص الحالي قبل إعادة فهرسة الصور المستبعدة.');return}modal(`<h2>⚠️ استعادة الصور المستبعدة</h2><p>سيحاول OsRa إعادة فهرسة ${Math.max(state.excludedPhotos.length,reindexRestorePool.length)} صورة/عنصر مستبعد. لن يحذف الصور الأصلية، لكن الصور التي يعثر على أصولها قد تعود إلى ألبوماتها ويُرفع عنها الاستبعاد.</p><p class="meta">لا تبدأ العملية بلمسة واحدة؛ اضغط متابعة لعرض التأكيد النهائي.</p><div class="actions"><button class="btn primary" data-action="restoreExcludedWarningContinue">متابعة إلى التأكيد النهائي</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
function confirmRestoreExcludedStep2(){modal(`<h2>تأكيد نهائي</h2><p>هل تؤكد الآن استعادة الصور المستبعدة وإعادة فهرستها؟</p><p class="meta">يمكنك الإلغاء هنا دون تغيير حالة الاستبعاد.</p><div class="actions"><button class="btn danger" data-action="restoreExcludedConfirmFinal">نعم، استعادة الصور المستبعدة</button><button class="btn" data-action="closeModal">إلغاء العملية</button></div>`)}
async function restoreExcluded(confirmed=false){if(!confirmed){confirmRestoreExcludedStep1();return}if(!state.excludedPhotos.length&&!reindexRestorePool.length){toast('لا توجد صور مستبعدة حاليًا لإعادة فهرستها.');return}if(scanLock){toast('أوقف الفحص الحالي قبل إعادة فهرسة الصور المستبعدة.');return}const pool=reindexRestorePool.length?[...reindexRestorePool]:structuredClone(state.excludedPhotos);reindexRestorePool=[...pool];await persistReindexPool();const sourceIds=new Set(pool.flatMap(x=>Array.isArray(x.sourceLinks)?x.sourceLinks.map(l=>l.sourceId):[x.sourceId]).filter(Boolean));toast('تم تجهيز إعادة الفهرسة الآمنة. الصور المستبعدة ستظل مستبعدة أمام الفحص العادي حتى تُعاد من هنا فقط.');await persistReindexPool();for(const sid of sourceIds){const s=sources.find(x=>x.id===sid);if(!s)continue;try{await setActiveSource(s);if(await ensureSourcePermission(s,true)){await clearScanProgress(s.id);await scan(s.handle,false,{source:s,fresh:true,reindex:true})}}catch(e){console.warn('reindex excluded source failed',e)}}await persistReindexPool();await save();toast(reindexRestorePool.length?`توقفت إعادة الفهرسة مع بقاء ${reindexRestorePool.length} صورة لم تُعثر على أصلها بعد؛ يمكنك المتابعة لاحقًا.`:(state.excludedPhotos.length?'اكتملت إعادة الفهرسة لما وُجد. الصور التي لم تُعثر عليها بقيت مستبعدة.':'اكتملت إعادة الفهرسة بنجاح.'));renderNoAnim()}
async function saveDream(i){let d=i?state.dreams.find(x=>x.id===i):null;if(!d){d={id:id('dream')};state.dreams.unshift(d)}d.title=$('#dTitle').value.trim()||'حلم';d.targetDate=$('#dDate').value;d.progress=Math.max(0,Math.min(100,Number($('#dProgress').value||0)));d.note=$('#dNote').value.trim();d.done=d.progress>=100;await save();closeModal();renderNoAnim()}
function photoAlbumTitles(photoId){
 const seen=new Set();
 for(const m of state.memories){
  if(m.hidden||!Array.isArray(m.photoIds)||!m.photoIds.includes(photoId))continue;
  const t=String(m.title||m.album||'').trim();if(t&&!seen.has(t))seen.add(t);
 }
 return [...seen];
}
// R60: one source can serve several albums. Only fingerprint-verified targets are auto-linked;
// unmatched source files stay visible for an explicit ignore/import decision.
function clearSourceBatchObjectUrls(){for(const u of sourceBatchObjectUrls){try{URL.revokeObjectURL(u)}catch{}}sourceBatchObjectUrls=[];sourceBatchPreviewToken++}
function resetSourceBatchReview(){clearSourceBatchObjectUrls();sourceBatchReview=null;sourceBatchSelectedExtraIds=new Set();sourceBatchExtraPage=0;pendingSourceBatch=null;sourceBatchCancelRequested=false}
async function collectSourceBatchImages(root,onProgress){
 const rows=[],byName=new Map(),byStem=new Map();let filesSeen=0,dirsSeen=0;sourceBatchCancelRequested=false;
 const addIndex=(map,key,row)=>{if(!key)return;if(map.has(key))map.set(key,null);else map.set(key,row)};
 async function walk(dir,base='',depth=0){
  if(depth>14)return;
  const entries=[];for await(const pair of dir.entries()){if(sourceBatchCancelRequested)throw Object.assign(new Error('SOURCE_BATCH_CANCELLED'),{name:'SourceBatchCancelled'});entries.push(pair)}
  entries.sort((a,b)=>a[0].localeCompare(b[0],undefined,{numeric:true,sensitivity:'base'}));
  for(const [name,entry] of entries){
   if(sourceBatchCancelRequested)throw Object.assign(new Error('SOURCE_BATCH_CANCELLED'),{name:'SourceBatchCancelled'});
   const relPath=base?`${base}/${name}`:String(name);
   if(entry.kind==='directory'){dirsSeen++;await walk(entry,relPath,depth+1);continue}
   if(!isImage(name))continue;
   const row={rowId:relPath,entry,relPath,name:String(name),size:0,lastModified:0,mimeType:''};rows.push(row);filesSeen++;
   addIndex(byName,normalizeFileName(name),row);addIndex(byStem,normalizeFileStem(name),row);
   if(filesSeen%100===0){onProgress?.({filesSeen,dirsSeen});await new Promise(r=>setTimeout(r,0))}
  }
 }
 await walk(root,'',0);onProgress?.({filesSeen,dirsSeen,done:true});return {rows,byName,byStem,filesSeen,dirsSeen};
}
function sourceBatchCandidate(photo,index){const exact=index.byName.get(normalizeFileName(photo?.name));if(exact)return exact;const stem=index.byStem.get(normalizeFileStem(photo?.name));return stem||null}
function sourceBatchAlbumTargetMap(){
 const byId=new Map();
 for(const m of visibleMemories())for(const pid of remainingPhotoIdsForAlbum(m)){const p=photos.get(pid);if(!isPhotoRecord(p))continue;let rec=byId.get(String(pid));if(!rec){rec={photo:p,albumIds:[]};byId.set(String(pid),rec)}if(!rec.albumIds.includes(m.id))rec.albumIds.push(m.id)}
 return byId;
}
async function linkSourceBatchAutoAlbums(){
 if(!window.showDirectoryPicker){toast('اختيار مجلد المصدر غير مدعوم هنا؛ افتح OsRa في Chrome حديث على Android.');return}
 if(!isSecureContext){toast('اختيار المجلد يحتاج إلى HTTPS.');return}
 if(scanLock||busy){toast('أنهِ الفحص أو الربط الحالي أولًا.');return}
 let chosen;try{chosen=await window.showDirectoryPicker({mode:'read'})}catch(e){if(e?.name!=='AbortError')toast('تعذر اختيار مجلد المصدر.');return}
 let source=null,baseRel='';try{source=await getSourceByHandle(chosen);if(!source){const containing=await findContainingSource(chosen);if(containing){source=containing.source;baseRel=normalizeFolderRelPath(containing.relPath)}}}catch{}
 const isNew=!source;const pendingSource=source||{id:id('src'),name:chosen.name||'مصدر شامل',handle:chosen,asAlbum:false,directAlbumFolder:false,mergeIntoMemoryId:'',createdAt:Date.now()};
 if(!(await ensureSourcePermission(pendingSource,true))){toast('لم يُمنح إذن قراءة المصدر؛ لم يتغير أي رابط.');return}
 const targets=sourceBatchAlbumTargetMap();busy=true;sourceBatchCancelRequested=false;
 modal(`<h2>📚 فحص المصدر الشامل</h2><p id="sourceBatchScanStatus">جارٍ استعراض ملفات «${esc(chosen.name||'المصدر')}»…</p><p class="meta">سيطابق OsRa أسماء الملفات ثم يتحقق من بصمة/هوية الأصل. الملفات الملتبسة لن تُربط بالتخمين.</p><div class="actions"><button class="btn danger" data-action="cancelSourceBatch">إلغاء الفحص</button></div>`);
 try{
  const status=$('#sourceBatchScanStatus');
  const indexed=await collectSourceBatchImages(chosen,info=>{if(status)status.textContent=`استعراض المصدر: ${info.filesSeen||0} صورة و${info.dirsSeen||0} مجلد${info.done?' — انتهى الاستعراض.':''}`});
  if(sourceBatchCancelRequested)throw Object.assign(new Error('تم الإلغاء'),{name:'SourceBatchCancelled'});
  if(status)status.textContent=`تم العثور على ${indexed.filesSeen} صورة. جارٍ التحقق من ${targets.size} سجل صورة ناقص…`;
  const staged=[],matchedRelPaths=new Set();let checked=0;
  for(const rec of targets.values()){
   if(sourceBatchCancelRequested)throw Object.assign(new Error('تم الإلغاء'),{name:'SourceBatchCancelled'});
   const row=sourceBatchCandidate(rec.photo,indexed);if(!row)continue;
   try{
    const file=await row.entry.getFile();row.size=file.size;row.lastModified=file.lastModified;row.mimeType=file.type||'';
    const identity=row.__osraIdentity||await verifyExactPhotoCandidate(rec.photo,file);
    if(!identity.matched)continue;
    staged.push({photoId:rec.photo.id,albumIds:[...rec.albumIds],rowId:row.rowId,relPath:normalizeFolderRelPath([baseRel,row.relPath].filter(Boolean).join('/')),size:file.size,lastModified:file.lastModified,mimeType:file.type||'',key:identity.key||'',fingerprint:identity.fingerprint||''});
    matchedRelPaths.add(row.rowId);
   }catch(err){console.warn('OsRa R60 skipped one source match candidate',row?.relPath,err)}
   checked++;if(checked%12===0){if(status)status.textContent=`التحقق من الهويات: ${checked}/${targets.size} — تطابق موثّق ${staged.length}`;await new Promise(r=>setTimeout(r,0))}
  }
  if(sourceBatchCancelRequested)throw Object.assign(new Error('تم الإلغاء'),{name:'SourceBatchCancelled'});
  const extras=indexed.rows.filter(row=>{if(matchedRelPaths.has(row.rowId))return false;const fullRel=normalizeFolderRelPath([baseRel,row.relPath].filter(Boolean).join('/'));if(!isNew&&[...photos.values()].some(p=>photoLocations(p).some(l=>String(l.sourceId)===String(pendingSource.id)&&String(l.relPath)===String(fullRel)&&l.verified===true)))return false;return true});
  sourceBatchReview={source:pendingSource,isNew,chosenName:chosen.name||pendingSource.name||'مصدر شامل',baseRel,indexedRows:indexed.rows,staged,extras,filesSeen:indexed.filesSeen,dirsSeen:indexed.dirsSeen,committedMatches:false};
  sourceBatchSelectedExtraIds=new Set();sourceBatchExtraPage=0;
  if(!staged.length){closeModal();toast('لم يجد OsRa صورًا ناقصة أمكن التحقق منها. لن يربط شيئًا تلقائيًا؛ يمكنك مراجعة الصور المتبقية يدويًا.');await openSourceBatchExtrasReview();return}
  await openSourceBatchMatchReview();
 }catch(e){if(e?.name==='SourceBatchCancelled'){closeModal();toast('أُلغي فحص المصدر دون تغيير أي ربط.')}else{console.error('OsRa R60 source-wide matching failed',e);closeModal();toast('تعذر إكمال فحص المصدر. لم يُعتمد أي ربط غير متحقق.')}}finally{busy=false;sourceBatchCancelRequested=false}
}
function cancelSourceBatch(){sourceBatchCancelRequested=true;toast('جاري إلغاء فحص المصدر بأمان…')}
async function openSourceBatchMatchReview(){
 const r=sourceBatchReview;if(!r)return;
 clearSourceBatchObjectUrls();
 const albumCounts=new Map();for(const x of r.staged)for(const aid of x.albumIds){const m=state.memories.find(y=>y.id===aid);if(m)albumCounts.set(aid,(albumCounts.get(aid)||0)+1)}
 const albumRows=[...albumCounts].map(([aid,count])=>{const m=state.memories.find(x=>x.id===aid);return `<div class="source-batch-album-count"><b>📁 ${esc(m?.title||m?.album||'ألبوم')}</b><span>${count} صورة مطابقة موثقة</span></div>`}).join('');
 const examples=r.staged.slice(0,8).map((x,i)=>{const p=photos.get(x.photoId);const row=r.indexedRows.find(z=>z.rowId===x.rowId);return `<div class="source-batch-match"><div class="source-batch-match-photo"><img data-thumb="${esc(x.photoId)}" alt="الصورة المسجلة في OsRa"><small>الصورة المطلوبة</small></div><span class="source-batch-match-arrow">⇄</span><div class="source-batch-match-photo"><img data-source-batch-match="${i}" alt="الأصل المرشح"><small>${esc(row?.name||p?.name||'الصورة الأصلية')}</small></div></div>`}).join('');
 modal(`<h2>✅ مراجعة المطابقات الموثقة</h2><p>فحص OsRa مصدرًا يحتوي على <b>${r.filesSeen}</b> صورة. وجد <b>${r.staged.length}</b> صورة ناقصة اجتازت تحقق الهوية، ووجد <b>${r.extras.length}</b> صورة أخرى لم تُستخدم في استكمال الألبومات.</p><p class="note">التوزيع سيكون حسب الصورة المطابقة والألبومات التي تنتمي إليها، لا حسب ترتيب الملفات أو عدد الصور الناقصة. لن يعتمد OsRa أي مرشح لم يجتز التحقق.</p><div class="source-batch-album-list">${albumRows||'<div class="empty">لا توجد مطابقات لألبومات.</div>'}</div>${examples?`<h3>معاينة مقارنة فعلية</h3><div class="source-batch-match-grid">${examples}</div>`:''}<div class="actions"><button class="btn primary" data-action="confirmSourceBatchMatches">✅ اعتماد الربط الموثق لكل الألبومات</button><button class="btn" data-action="reviewSourceBatchExtras">مراجعة الصور المتبقية (${r.extras.length})</button><button class="btn danger" data-action="discardSourceBatch">إلغاء دون حفظ</button></div>`);
 hydrate($('#modalBody'));hydrateSourceBatchMatchPreviews();
}
async function hydrateSourceBatchMatchPreviews(){
 const r=sourceBatchReview;if(!r)return;const token=++sourceBatchPreviewToken;const imgs=[...($('#modalBody')?.querySelectorAll('[data-source-batch-match]')||[])];
 for(const img of imgs){if(token!==sourceBatchPreviewToken||!$('#modalBody')?.contains(img))return;const i=Number(img.dataset.sourceBatchMatch),x=r.staged[i],row=x&&r.indexedRows.find(y=>y.rowId===x.rowId);if(!row)continue;try{const file=await row.entry.getFile(),url=URL.createObjectURL(file);sourceBatchObjectUrls.push(url);if(token===sourceBatchPreviewToken&&$('#modalBody')?.contains(img))img.src=url;else URL.revokeObjectURL(url)}catch{img.alt='تعذر تحميل المعاينة';}}
}
async function confirmSourceBatchMatches(){
 const r=sourceBatchReview;if(!r||busy||scanLock)return;const oldBusy=busy;busy=true;let linked=0,verified=0,failed=0;modal(`<h2>⏳ اعتماد المطابقات</h2><p id="sourceBatchCommitStatus">إعادة التحقق من الملفات قبل الربط…</p><p class="meta">إذا تغيّر ملف منذ الفحص، سيتخطاه OsRa بدلًا من ربطه خطأً.</p>`);
 try{
  if(!(await ensureSourcePermission(r.source,true))){toast('إذن المصدر غير متاح؛ لم يتم اعتماد الربط.');closeModal();await openSourceBatchMatchReview();return}
  for(let i=0;i<r.staged.length;i++){
   const x=r.staged[i],p=photos.get(x.photoId),row=r.indexedRows.find(y=>y.rowId===x.rowId);if(!p||!row||!isPhotoRecord(p)||hasOriginalLink(p)){failed++;continue}
   try{
    const f=await row.entry.getFile();if(Number(f.size)!==Number(x.size)||Number(f.lastModified)!==Number(x.lastModified)){failed++;continue}
    const identity=await verifyExactPhotoCandidate(p,f);if(!identity.matched||x.key&&identity.key!==x.key||x.fingerprint&&identity.fingerprint!==x.fingerprint){failed++;continue}
    const wasLinked=photoLocations(p).some(l=>String(l.sourceId)===String(r.source.id)&&String(l.relPath)===String(x.relPath));
    markPhotoLinkVerified(p,r.source.id,x.relPath);const link=photoLocations(p).find(l=>String(l.sourceId)===String(r.source.id)&&String(l.relPath)===String(x.relPath));if(link){link.name=f.name||p.name;link.size=f.size;link.lastModified=f.lastModified;link.mimeType=f.type||'';link.contentKey=identity.key||'';link.fingerprint=identity.fingerprint||'';link.verified=true;link.verifiedAt=Date.now()}
    for(const aid of x.albumIds){const m=state.memories.find(y=>y.id===aid);if(m){const folder=normalizeFolderRelPath(x.relPath.split('/').slice(0,-1).join('/'));addAlbumLinkFolder(m,r.source.id,folder,!normalizeAlbumLinkFolders(m).length)}}
    await savePhoto(p);photos.set(p.id,p);verified++;if(!wasLinked)linked++;
   }catch(e){failed++;console.warn('OsRa R60 skipped failed commit item',x?.relPath,e)}
   const status=$('#sourceBatchCommitStatus');if(status&&(i%10===0||i===r.staged.length-1))status.textContent=`إعادة تحقق وربط ${i+1}/${r.staged.length} — نجح ${linked} — تخطى ${failed}`;if(i%8===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
  if(verified&&!sources.some(s=>String(s.id)===String(r.source.id)))sources.push(r.source);
  if(verified){await persistSources();await setActiveSource(r.source);await save();r.committedMatches=true;r.verifiedMatchCount=verified;refreshLinkReportAfterManual()}
  if(!verified&&r.staged.length)toast('لم يُعتمد أي ربط: لم تجتز الملفات إعادة التحقق أو لم تعد الصور ناقصة.');
  await openSourceBatchExtrasReview(verified,failed);
 }catch(e){console.error('OsRa R60 source-wide commit failed',e);toast('تعذر إكمال اعتماد المطابقات؛ راجع الصور المتبقية قبل المحاولة مرة أخرى.');if(sourceBatchReview)await openSourceBatchMatchReview()}finally{busy=oldBusy}
}
async function openSourceBatchExtrasReview(linkedCount=null,failedCount=0){
 const r=sourceBatchReview;if(!r)return;clearSourceBatchObjectUrls();
 const linked=linkedCount===null?(r.committedMatches?(r.verifiedMatchCount??r.staged.length):0):linkedCount;
 const maxPages=Math.max(1,Math.ceil(r.extras.length/36));const rows=r.extras.slice(sourceBatchExtraPage*36,sourceBatchExtraPage*36+36);
 const cards=rows.map(row=>`<div class="source-batch-extra-card"><img data-source-batch-extra-preview="${esc(row.rowId)}" alt="معاينة ${esc(row.name)}"><b>${esc(row.name)}</b><small>${esc(row.relPath||row.name)}</small></div>`).join('');
 modal(`<h2>🗂️ الصور المتبقية من المصدر</h2><p>الصور التي لم تُستخدم لاستكمال الألبومات: <b>${r.extras.length}</b>. ${r.committedMatches?`تم اعتماد ${linked} ربطًا موثقًا.`:'لم يُعتمد ربط تلقائي بعد.'}${failedCount?` تخطى إعادة التحقق ${failedCount} ملفًا.`:''}</p><p class="note">هذا المسار للربط فقط: يعرض الصور التي لم يجد لها OsRa سجلًا مطابقًا، ولا يضيفها إلى التطبيق ولا ينشئ ألبومات. «تجاهل» يتجاهلها في هذه العملية فقط؛ لا تُحذف من المصدر ولا تُستبعد من OsRa.</p>${r.extras.length?`<div class="source-batch-selection-bar"><span class="meta">صفحة ${sourceBatchExtraPage+1} من ${maxPages}</span><button class="btn small" data-action="sourceBatchPagePrev" ${sourceBatchExtraPage<=0?'disabled':''}>‹ السابق</button><button class="btn small" data-action="sourceBatchPageNext" ${sourceBatchExtraPage+1>=maxPages?'disabled':''}>التالي ›</button></div><div class="source-batch-extra-grid">${cards}</div><p class="meta">تُعرض 36 صورة في كل صفحة للمعاينة فقط. لن تُضاف أي صورة جديدة من هذه القائمة.</p>`:'<div class="empty">لا توجد صور زائدة لمراجعتها. انتهى المصدر.</div>'}<div class="actions">${!r.committedMatches&&r.staged.length?'<button class="btn primary" data-action="returnSourceBatchMatches">↩️ الرجوع لاعتماد المطابقات الموثقة</button>':''}<button class="btn" data-action="ignoreSourceBatchExtras">⏭️ تجاهل المتبقي الآن</button><button class="btn danger" data-action="discardSourceBatch">إلغاء</button></div>`);
 hydrateSourceBatchExtraPreviews();
}
async function hydrateSourceBatchExtraPreviews(){
 const r=sourceBatchReview;if(!r)return;const token=++sourceBatchPreviewToken;const imgs=[...($('#modalBody')?.querySelectorAll('[data-source-batch-extra-preview]')||[])];
 await Promise.all(imgs.map(async img=>{const rowId=img.dataset.sourceBatchExtraPreview,row=r.extras.find(x=>x.rowId===rowId);if(!row)return;try{const file=await row.entry.getFile(),url=URL.createObjectURL(file);sourceBatchObjectUrls.push(url);if(token===sourceBatchPreviewToken&&$('#modalBody')?.contains(img))img.src=url;else URL.revokeObjectURL(url)}catch{if(token===sourceBatchPreviewToken&&$('#modalBody')?.contains(img))img.alt='تعذر تحميل المعاينة'}}));
}
function syncSourceBatchExtraSelection(){const visible=[...($('#modalBody')?.querySelectorAll('.source-batch-extra-choice')||[])];for(const cb of visible){if(cb.checked)sourceBatchSelectedExtraIds.add(cb.dataset.sourceBatchExtra);else sourceBatchSelectedExtraIds.delete(cb.dataset.sourceBatchExtra)}const count=$('#sourceBatchSelectedCount');if(count)count.textContent=String(sourceBatchSelectedExtraIds.size);for(const action of ['sourceBatchCreateAlbum','sourceBatchExistingAlbum']){const b=$(`[data-action="${action}"]`);if(b)b.disabled=!sourceBatchSelectedExtraIds.size}}
function sourceBatchPageMove(delta){syncSourceBatchExtraSelection();const r=sourceBatchReview;if(!r)return;sourceBatchExtraPage=Math.max(0,Math.min(Math.ceil(r.extras.length/36)-1,sourceBatchExtraPage+delta));openSourceBatchExtrasReview()}
function sourceBatchSelectCurrentPage(){for(const row of (sourceBatchReview?.extras||[]).slice(sourceBatchExtraPage*36,sourceBatchExtraPage*36+36))sourceBatchSelectedExtraIds.add(row.rowId);openSourceBatchExtrasReview()}
function sourceBatchClearSelection(){sourceBatchSelectedExtraIds.clear();openSourceBatchExtrasReview()}
function ignoreSourceBatchExtras(){const r=sourceBatchReview;if(r&&!r.committedMatches&&r.staged.length){toast('توجد مطابقات موثقة لم تعتمدها بعد. ارجع لاعتمادها أولًا أو ألغِ العملية.');openSourceBatchMatchReview();return}const n=r?.extras?.length||0;resetSourceBatchReview();closeModal();toast(`تم تجاهل ${n} صورة في هذه العملية فقط؛ لم تُحذف أي صورة.`);renderNoAnim()}
function discardSourceBatch(){resetSourceBatchReview();closeModal();toast('أُلغيت مراجعة المصدر. لم تُحذف أي صورة أصلية.');renderNoAnim()}
function sourceBatchCreateAlbum(){toast('إضافة صور جديدة من المصدر معطلة في وضع الربط الآمن.');}
function sourceBatchExistingAlbum(){toast('وضع المصدر الشامل يربط الصور الموجودة في OsRa فقط؛ لا يضيف صورًا جديدة.');}
async function sourceBatchSaveNewAlbum(){toast('إنشاء ألبومات من صور غير مسجلة معطل في وضع الربط الآمن.');}
async function sourceBatchImportToAlbum(memoryId){toast('إضافة صور جديدة من المصدر معطلة في وضع الربط الآمن.');}
async function sourceBatchImportSelectedToAlbum(memoryId){toast('هذا التحديث يربط الصور الموجودة في OsRa فقط؛ إضافة صور جديدة من المصدر معطلة.');}

async function linkSourceAutoAlbum(focusPhotoId=null,sourceId=null){
 if(!sourceId&&!window.showDirectoryPicker){toast('اختيار مجلد المصدر غير مدعوم هنا؛ افتح OsRa في Chrome على Android.');return}
 if(!isSecureContext){toast('اختيار المجلد يحتاج إلى HTTPS.');return}
 if(scanLock||busy){toast('أنهِ الفحص أو الربط الحالي أولًا.');return}
 const allAlbums=visibleMemories().map(m=>({m,targets:remainingPhotoIdsForAlbum(m)})).filter(x=>x.targets.length);
 const albums=focusPhotoId?allAlbums.filter(x=>x.targets.some(pid=>String(pid)===String(focusPhotoId))&&(x.m.photoIds||[]).some(pid=>String(pid)===String(focusPhotoId))).map(x=>({...x,targets:x.targets.filter(pid=>String(pid)===String(focusPhotoId))})):allAlbums;
 if(!albums.length){toast(focusPhotoId?'الصورة لم تعد ناقصة أو لم تعد ضمن ألبوم ظاهر؛ لم يتم تغيير أي ربط.':'لا توجد صور بلا أصل داخل الألبومات الظاهرة.');return}
 try{
  let chosen,source=null,baseRel='';
  if(sourceId){source=sources.find(x=>String(x.id)===String(sourceId));if(!source?.handle){toast('المجلد المحفوظ لم يعد متاحًا؛ اختر مجلدًا آخر.');return}chosen=source.handle}
  else{chosen=await window.showDirectoryPicker({mode:'read'});source=await getSourceByHandle(chosen);if(!source){const containing=await findContainingSource(chosen);if(containing){source=containing.source;baseRel=normalizeFolderRelPath(containing.relPath)}}}
  const tempSource=source||{id:id('src'),name:chosen.name||'مجلد مصدر',handle:chosen,asAlbum:false,directAlbumFolder:false,mergeIntoMemoryId:'',createdAt:Date.now()};
  if(!(await ensureSourcePermission(tempSource,true))){toast('لم يُمنح إذن قراءة المجلد؛ لم يُحفظ أي مصدر.');return}
  const byId=new Map();for(const {m,targets} of albums)for(const pid of targets){const p=photos.get(pid);if(isPhotoRecord(p)&&!byId.has(pid))byId.set(pid,p)}
  const wanted=[...byId.values()].map(photo=>({photo,folderPath:''}));if(!wanted.length){toast('لم تبق صور مناسبة للبحث.');return}
  manualLinkSession=manualLinkSession||{cancelled:false,history:[]};manualLinkSession.cancelled=false;manualLinkSession.running=true;busy=true;
  modal(`<h2>🧭 تحديد الألبوم من المصدر</h2><p id="autoSourceLinkStatus">جارٍ فحص «${esc(chosen.name||'المصدر')}» بحثًا عن صور الألبومات الناقصة…</p><p class="meta">لن يتم حفظ المصدر أو أي ارتباط قبل العثور على صور أصلية والتحقق منها.</p><div class="actions"><button class="btn danger" data-action="cancelManualLink">إلغاء الفحص</button></div>`);
  const status=$('#autoSourceLinkStatus');let index;
  try{index=await buildRecursiveNameIndex(chosen,'',wanted,info=>{if(status)status.textContent=`فحص ${info.filesSeen||0} ملفًا… وُجد ${info.candidates||0} اسمًا مرشحًا.`})}finally{manualLinkSession.running=false}
  if(manualLinkSession.cancelled){manualLinkSession.cancelled=false;pendingAutoSourceAlbum=null;closeModal();toast('تم إلغاء فحص المصدر دون حفظ ارتباط.');return}
  const staged=[];for(const p of byId.values()){const row=folderCandidate({photo:p},index);if(!row)continue;try{const file=await row.entry.getFile(),identity=row.__osraIdentity||await verifyExactPhotoCandidate(p,file);if(identity.matched)staged.push({p,row,file,identity,rel:normalizeFolderRelPath([baseRel,row.relPath].filter(Boolean).join('/'))})}catch{}}
  if(!staged.length){pendingAutoSourceAlbum=null;closeModal();modal(`<h2>❌ المصدر لا يطابق الصور الناقصة</h2><p>تم فحص «${esc(chosen.name||'المصدر')}» ولم نتحقق من أي صورة مطابقة. لم يُحفظ المصدر ولم يتغير أي رابط.</p><div class="actions"><button class="btn primary" data-action="linkSourceAutoAlbum">اختيار مصدر آخر</button><button class="btn" data-action="closeModal">إغلاق</button></div>`);return}
  const stagedIds=new Set(staged.map(x=>x.p.id));const scored=albums.map(({m,targets})=>{const matches=[...new Set(targets)].filter(pid=>stagedIds.has(pid));return {m,targets:matches.length,missingBefore:targets.length,matchedIds:matches}}).filter(x=>x.targets>0).sort((a,b)=>(b.targets/Math.max(1,b.missingBefore))-(a.targets/Math.max(1,a.missingBefore))||b.targets-a.targets);
  if(!scored.length){pendingAutoSourceAlbum=null;closeModal();toast('لم نجد تطابقًا مرتبطًا بألبوم ظاهر؛ لم يُحفظ المصدر.');return}
  pendingAutoSourceAlbum={source:tempSource,isNew:!source,staged,scores:scored,chosenName:chosen.name||'مجلد مصدر',createdAt:Date.now()};
  const rows=scored.slice(0,12).map((x,j)=>`<div class="card"><b>📁 ${esc(x.m.title||x.m.album||'ألبوم')}</b><p class="meta">تطابق موثّق: ${x.targets} • صور ناقصة قبل الفحص: ${x.missingBefore}</p><button class="btn small primary" data-action="confirmAutoSourceAlbum" data-id="${esc(x.m.id)}">اختيار هذا الألبوم واعتماد المطابقات</button></div>`).join('');
  modal(`<h2>✅ اختر الألبوم الذي حدده OsRa</h2><p>تحقّق OsRa من <b>${staged.length}</b> صورة في «${esc(chosen.name||'المصدر')}» بالأسماء والهوية الفعلية للملف. أعلى الألبومات تطابقًا تظهر أولًا. اختر الألبوم الصحيح؛ عند التأكيد فقط سيحفظ المصدر والروابط المتحققة.</p><div class="cards" style="max-height:60vh;overflow:auto">${rows}</div><div class="actions"><button class="btn" data-action="closeModal">إلغاء دون حفظ</button></div>`);
 }catch(e){if(e?.name==='AbortError')return;if(e?.message==='MANUAL_LINK_CANCELLED'){manualLinkSession.cancelled=false;toast('تم إلغاء فحص المصدر دون حفظ.');return}console.error(e);toast('تعذر فحص المصدر؛ لم يتم اعتماد ارتباط جديد.')}finally{busy=false;manualLinkSession&&(manualLinkSession.running=false)}
}
async function confirmAutoSourceAlbum(memoryId){
 const pending=pendingAutoSourceAlbum;if(!pending)return;const album=state.memories.find(m=>String(m.id)===String(memoryId));if(!album){toast('الألبوم لم يعد موجودًا؛ لم يتم الحفظ.');return}
 const ids=new Set((album.photoIds||[]).map(String)),accepted=pending.staged.filter(x=>ids.has(String(x.p.id))&&!hasOriginalLink(x.p));if(!accepted.length){pendingAutoSourceAlbum=null;closeModal();toast('لم تبق صورة ناقصة مطابقة في هذا الألبوم؛ لم يتم حفظ المصدر.');return}
 // Re-read each file immediately before committing; a stale/moved file must not become a valid link.
 const checked=[];for(const x of accepted){try{const f=await x.row.entry.getFile(),identity=await verifyExactPhotoCandidate(x.p,f);if(identity.matched)checked.push({...x,file:f,identity})}catch{}}
 if(!checked.length){pendingAutoSourceAlbum=null;closeModal();toast('لم يعد بالإمكان التحقق من الملفات؛ لم يتم حفظ المصدر.');return}
 let linked=0;const parents=new Set();for(const x of checked){const had=photoLocations(x.p).some(l=>String(l.sourceId)===String(pending.source.id)&&String(l.relPath)===String(x.rel));markPhotoLinkVerified(x.p,pending.source.id,x.rel);const link=photoLocations(x.p).find(l=>String(l.sourceId)===String(pending.source.id)&&String(l.relPath)===String(x.rel));if(link){link.name=x.file.name||x.p.name;link.size=Number(x.file.size)||0;link.lastModified=Number(x.file.lastModified)||0;link.mimeType=x.file.type||link.mimeType||'';link.contentKey=x.identity?.key||link.contentKey||'';link.fingerprint=x.identity?.fingerprint||link.fingerprint||'';link.verified=true;link.verifiedAt=Date.now()}await savePhoto(x.p);photos.set(x.p.id,x.p);if(!had)linked++;const parts=x.rel.split('/').filter(Boolean);parents.add(normalizeFolderRelPath(parts.slice(0,-1).join('/')))}
 if(!linked){pendingAutoSourceAlbum=null;closeModal();toast('لم تتم إضافة أي ارتباط جديد؛ لم يتم تسجيل مصدر ناجح.');return}
 if(pending.isNew&&!sources.some(s=>String(s.id)===String(pending.source.id)))sources.push(pending.source);
 if(parents.size===1)addAlbumLinkFolder(album,pending.source.id,[...parents][0],!normalizeAlbumLinkFolders(album).length);
 album.userEdited=true;normalizeState();await persistSources();await save();manualLinkSession=manualLinkSession||{cancelled:false,history:[]};manualLinkSession.history.push({albumId:album.id,albumTitle:album.title||album.album||'ألبوم',sourceName:sourceLabel(pending.source),filesScanned:pending.staged.length,matched:linked,missingBefore:pending.scores.find(x=>String(x.m.id)===String(memoryId))?.missingBefore||0,createdAt:Date.now()});pendingAutoSourceAlbum=null;refreshLinkReportAfterManual();closeModal();toast(`تم ربط ${linked} صورة بعد التحقق داخل «${album.title||album.album||'الألبوم'}». لم يعتمد OsRa إلا الملفات المتطابقة.`);renderNoAnim();if(remainingPhotoIdsForAlbum(album).length)showManualLinkNext(album.id);else showAlbumLinkFinalReport(album.id);
}
function quickLinkMissingPhoto(photoId){
 const candidates=visibleMemories().filter(m=>(m.photoIds||[]).some(pid=>String(pid)===String(photoId))&&isPhotoRecord(photos.get(photoId))&&!hasOriginalLink(photos.get(photoId)));
 if(!candidates.length){toast('هذه الصورة لم تعد ضمن الصور الناقصة. حدّث التقرير.');refreshLinkReportAfterManual();if(lastLinkReport)linkReportModal(lastLinkReport);return}
 // Source first for every case, including photos that belong to multiple albums.
 openQuickLinkSourceChooser('',photoId,'report');
}
function quickVisualMissingPhoto(photoId){const candidates=visibleMemories().filter(m=>(m.photoIds||[]).some(pid=>String(pid)===String(photoId))&&isPhotoRecord(photos.get(photoId))&&!hasOriginalLink(photos.get(photoId)));if(!candidates.length){toast('هذه الصورة لم تعد ضمن الصور الناقصة.');return}const m=candidates[0];openVisualFallbackForAlbum(m.id,'report',photoId)}
function linkReportModal(report){
 const total=Number(report?.totalPhotos||0),linked=Number(report?.linkedPhotos||0),missing=Number(report?.missing?.length||0),shown=Math.min(missing,300),pct=total?Math.round(linked*100/total):0;
 const shownRows=(report?.missing||[]).slice(0,shown).map((x,i)=>`<tr><td>${i+1}</td><td><div class="link-report-photo"><img data-thumb="${esc(x.id)}" alt=""><span>${esc(x.name||'—')}</span></div></td><td>${esc(x.source||'—')}</td><td>${esc((x.albums||[]).join('، ')||'—')}</td><td dir="ltr" style="text-align:left;word-break:break-all">${esc(x.relPath||'—')}</td><td><button class="btn small primary" data-action="quickLinkMissingPhoto" data-id="${esc(x.id)}">⚡ ربط سريع</button><button class="btn small" data-action="quickVisualMissingPhoto" data-id="${esc(x.id)}">🔍 بصري</button></td></tr>`).join('');
 const sourceRows=(report?.sourceSummaries||[]).map(x=>`<tr><td>${esc(x.name||'مصدر')}</td><td>${x.filesScanned||0}</td><td>${x.targets||0}</td><td>${x.linked||0}</td><td>${x.alreadyLinked||0}</td><td>${x.failed||0}</td></tr>`).join('');
 modal(`<h2>♥ تقرير ربط الأصول</h2><div class="card"><b>النتيجة النهائية</b><p>تم ربط أصل حقيقي لـ <b>${linked}</b> من <b>${total}</b> صورة (${pct}%).</p><p>${missing?`لم يُعثر على الأصل لـ <b>${missing}</b> صورة.`:'✅ تم العثور على الأصل لكل الصور.'}</p>${(report?.sourceErrors||[]).length?`<p>⚠️ تعذر الوصول إلى <b>${report.sourceErrors.length}</b> مصدر، وتم تخطيه ومواصلة بقية المصادر.</p>`:''}<p class="meta">لا تُنشأ صور أو ألبومات ولا تُنسخ الصور أثناء الربط.</p></div>${sourceRows?`<div class="card" style="overflow:auto"><h3>📁 ملخص المصادر</h3><table class="data-table"><thead><tr><th>المصدر</th><th>صور فُحصت</th><th>صور مطلوبة</th><th>ربط جديد</th><th>أصل موجود مسبقًا</th><th>تعذر</th></tr></thead><tbody>${sourceRows}</tbody></table></div>`:''}${missing?`<div class="card" style="overflow:auto;max-height:58vh"><h3>الصور غير المرتبطة</h3>${missing>shown?`<p class="meta">يعرض الجدول أول ${shown} فقط من ${missing}. التقرير الكامل محفوظ داخل OsRa.</p>`:''}<table class="data-table"><thead><tr><th>#</th><th>الصورة</th><th>المصدر/المحاولة</th><th>الألبوم</th><th>المسار</th><th>إجراء</th></tr></thead><tbody>${shownRows}</tbody></table></div>`:''}<div class="actions"><button class="btn primary" data-action="closeModal">تم</button></div>`);hydrate($('#modalBody'));
}
function albumReviewModal(review){
 albumReviewState=review||null;const groups=review?.groups||[];const albums=visibleMemories();
 if(!groups.length){modal(`<h2>🔤 مراجعة ربط الألبومات</h2><div class="empty">لا توجد مطابقات تحتاج اختيارًا يدويًا.</div><div class="actions"><button class="btn primary" data-action="closeModal">تم</button></div>`);return}
 const albumOpts=(selected)=>albums.map(m=>`<option value="${esc(m.id)}" ${String(m.id)===String(selected)?'selected':''}>${esc(m.title||m.album||'ألبوم')}</option>`).join('');
 const html=groups.map((g,gi)=>{const candidates=g.candidates||[];return `<div class="card"><h3>📁 ${esc(g.albumTitle||'ألبوم')}</h3><p class="meta">${g.kind==='exact'?'وجدت أكثر من مجلد بالاسم نفسه.':'لم أجد اسمًا مطابقًا تمامًا، لكن وجدت مجلدات قريبة في الاسم.'} اختر ما تراه صحيحًا. يمكن ربط أكثر من مجلد بالألبوم الواحد، ويمكن أيضًا إسناد المجلد إلى ألبوم مختلف.</p><div class="album-review-candidates">${candidates.map((c,ci)=>`<label class="card" style="display:block;padding:10px;margin:8px 0"><div><input class="album-review-check" type="checkbox" data-group="${gi}" data-candidate="${ci}"> <b>${esc(sourceLabel(c.source))}</b>${c.folderPath?` <span class="meta">/ ${esc(c.folderPath)}</span>`:''}</div>${c.score!=null?`<div class="meta">درجة التشابه: ${Math.round(c.score*100)}%</div>`:''}<div class="field" style="margin-top:7px"><label>إسناد هذا المجلد إلى</label><select class="album-review-target">${albumOpts(g.albumId)}</select></div></label>`).join('')}</div></div>`}).join('');
 modal(`<h2>🔤 تأكيد ربط الألبومات</h2><p>لن يتم اتخاذ قرار نهائي للأسماء المتشابهة تلقائيًا. علّم المجلدات الصحيحة، واختر الألبوم المستهدف لكل مجلد عند الحاجة. بعد التأكيد يبدأ الربط الفعلي.</p><div style="max-height:68vh;overflow:auto">${html}</div><div class="actions"><button class="btn primary" data-action="confirmAlbumReviews">✅ تأكيد الاختيارات وبدء الربط</button><button class="btn" data-action="closeModal">إلغاء</button></div>`);
}
async function confirmAlbumReviews(){
 const review=albumReviewState;if(!review)return;
 const selected=[];for(const b of document.querySelectorAll('.album-review-check:checked')){const gi=Number(b.dataset.group),ci=Number(b.dataset.candidate),g=review.groups[gi],c=g?.candidates?.[ci],label=b.closest('label'),targetId=label?.querySelector('.album-review-target')?.value||g?.albumId;if(c&&targetId)selected.push({c,targetId})}
 if(!selected.length){toast('لم يتم اختيار أي مجلد.');return}
 toast('جارٍ التحقق من الاختيارات قبل حفظها…');let accepted=0,rejected=0;
 for(const {c,targetId} of selected){const m=state.memories.find(x=>String(x.id)===String(targetId));if(!m||!c?.source?.handle){rejected++;continue}const check=await verifyAlbumFolderCandidate(m,c);if(check.matched>0){if(addAlbumLinkFolder(m,c.source.id,c.folderPath,!normalizeAlbumLinkFolders(m).length))accepted++;else accepted++}else{rejected++}}
 normalizeState();if(accepted){await persistSources();await save()}albumReviewState=null;closeModal();toast(`${accepted?`✅ تم قبول ${accepted} ربطًا بعد التحقق.`:''}${rejected?` ❌ رُفض ${rejected} اختيار بلا أي تطابق.`:''}${accepted?' جارٍ استكمال الربط…':''}`);if(accepted)await linkAllSources(true);else showManualLinkNext();
}
function excludedIdSet(){if(excludedCacheSource!==state.excludedPhotos){excludedCacheSource=state.excludedPhotos;excludedCacheSet=new Set((state.excludedPhotos||[]).map(x=>x?.id).filter(Boolean))}return excludedCacheSet}
function invalidateExcludedCache(){excludedCacheSource=null}
function linkMatchesTargetFolder(link,folderPath){const rel=normalizeFolderRelPath(link?.relPath);const base=normalizeFolderRelPath(folderPath||'');if(!rel)return false;if(!base)return true;return rel===base||rel.startsWith(base+'/')}
function normalizeFileName(v){return String(v||'').trim().toLocaleLowerCase()}
function normalizeFileStem(v){const n=normalizeFileName(v);return n.replace(/\.[^.\/]+$/,'')}
function normalizeAlbumNameKey(v){return String(v||'').normalize('NFC').trim().replace(/\s+/g,' ').toLocaleLowerCase();}
async function listDirectAlbumNameCandidates(source,keys){
 const out=[];if(!source?.handle)return out;
 if(!(await ensureSourcePermission(source,true)))return out;
 try{
  const seenPaths=new Set();const add=(folderPath,name)=>{const key=normalizeAlbumNameKey(name),path=normalizeFolderRelPath(folderPath||'');if(!key||seenPaths.has(path))return false;seenPaths.add(path);out.push({source,folderPath:path,name:String(name||''),exact:keys?.has(key)===true});return true};
  if(source.asAlbum)add('',source.name||'');
  const direct=[];for await(const [name,entry] of source.handle.entries())if(entry.kind==='directory')direct.push([name,entry]);
  direct.sort((a,b)=>a[0].localeCompare(b[0],undefined,{numeric:true,sensitivity:'base'}));
  // Always collect directory names, but do not touch image files here. This keeps matching cheap.
  for(const [name] of direct)add(name,name);
  const walk=async(list,base='',depth=0)=>{
   if(depth>8)return;
   for(const [name,entry] of list){if(entry.kind!=='directory')continue;const rel=base?base+'/'+name:name;add(rel,name);const children=[];for await(const x of entry.entries())if(x[1].kind==='directory')children.push(x);children.sort((a,b)=>a[0].localeCompare(b[0],undefined,{numeric:true,sensitivity:'base'}));if(children.length)await walk(children,rel,depth+1)}
  };
  await walk(direct,'',0);
 }catch(e){console.warn('album name mapping unavailable',sourceLabel(source),e)}
 return out;
}

function albumNameSimilarity(a,b){
 const x=normalizeAlbumNameKey(a),y=normalizeAlbumNameKey(b);if(!x||!y)return 0;if(x===y)return 1;if(x.includes(y)||y.includes(x))return Math.min(0.96,0.72+Math.min(0.24,Math.min(x.length,y.length)/Math.max(x.length,y.length)*0.24));
 const ax=[...new Set(x.split(' ').filter(Boolean))],ay=[...new Set(y.split(' ').filter(Boolean))],setY=new Set(ay),inter=ax.filter(t=>setY.has(t)).length,union=new Set([...ax,...ay]).size,jacc=union?inter/union:0;
 const m=x.length,n=y.length,prev=new Array(n+1);for(let j=0;j<=n;j++)prev[j]=j;for(let i=1;i<=m;i++){let cur=new Array(n+1);cur[0]=i;for(let j=1;j<=n;j++){const cost=x[i-1]===y[j-1]?0:1;cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+cost)}for(let j=0;j<=n;j++)prev[j]=cur[j]}const edit=1-prev[n]/Math.max(m,n);return Math.max(edit,jacc*0.9)}
async function verifyAlbumFolderCandidate(m,c){
 const target=(m?.photoIds||[]).map(pid=>photos.get(pid)).filter(isPhotoRecord);
 if(!target.length||!c?.source?.handle)return {matched:0,indexed:0,error:true};
 try{
  const dir=await resolveDirectory(c.source.handle,c.folderPath||'');
  const index=await buildDirectFolderIndex(dir,c.folderPath||'');
  let matched=0;
  for(const p of target){if(await verifiedFolderCandidate({photo:p},index)){matched++;break}}
  if(!matched){
   const wanted=target.map(p=>({photo:p,album:m,folderPath:c.folderPath||''}));
   const fb=await buildRecursiveNameIndex(dir,c.folderPath||'',wanted,()=>{});
   for(const p of target){if(await verifiedFolderCandidate({photo:p},fb)){matched++;break}}
  }
  return {matched,indexed:index.filesSeen||0,error:false};
 }catch{return {matched:0,indexed:0,error:true}}
}
async function matchAlbumsByName(showReport=true,autoLink=true){
 const albums=visibleMemories().filter(m=>Array.isArray(m.photoIds)&&m.photoIds.some(pid=>isPhotoRecord(photos.get(pid))));
 if(!albums.length){if(showReport)toast('لا توجد ألبومات ظاهرة تحتوي صورًا للمطابقة.');return {matched:0,missing:0,ambiguous:0,errors:0,needsReview:false,groups:[]};}
 const keys=new Set(albums.map(m=>normalizeAlbumNameKey(m.title||m.album)).filter(Boolean)),candidates=[];
 for(const source of sources){if(!source?.handle)continue;const rows=await listDirectAlbumNameCandidates(source,keys);candidates.push(...rows)}
 const byKey=new Map();for(const row of candidates){const key=normalizeAlbumNameKey(row.name),arr=byKey.get(key)||[],sig=`${row.source.id}::${row.folderPath}`;if(!arr.some(x=>`${x.source.id}::${x.folderPath}`===sig))arr.push(row);byKey.set(key,arr)}
 let matched=0,missing=0,ambiguous=0,errors=0;const matchedRows=[],groups=[];
 for(const m of albums){const title=m.title||m.album||'',key=normalizeAlbumNameKey(title),arr=byKey.get(key)||[],existing=normalizeAlbumLinkFolders(m),existingKeys=new Set(existing.map(x=>`${x.sourceId}::${x.folderPath}`));
  const freshExact=arr.filter(c=>!existingKeys.has(`${c.source.id}::${normalizeFolderRelPath(c.folderPath||'')}`));
  if(freshExact.length===1&&autoLink){const hit=freshExact[0],check=await verifyAlbumFolderCandidate(m,hit);if(check.matched>0){addAlbumLinkFolder(m,hit.source.id,hit.folderPath,!existing.length);m.linkAutoByName=true;matched++;matchedRows.push(`${title} ← ${sourceLabel(hit.source)}${hit.folderPath?` / ${hit.folderPath}`:''} • تحقق فعلي`);}else{errors++;missing++;matchedRows.push(`${title} ← ${sourceLabel(hit.source)} • رُفض: 0 تطابق`) }continue}
  if(freshExact.length>1){ambiguous++;groups.push({albumId:m.id,albumTitle:title,kind:'exact',candidates:freshExact.map(c=>({...c,score:1}))});continue}
  if(!arr.length){const fuzzy=candidates.map(c=>({...c,score:albumNameSimilarity(title,c.name)})).filter(c=>c.score>=0.58&&!existingKeys.has(`${c.source.id}::${normalizeFolderRelPath(c.folderPath||'')}`)).sort((a,b)=>b.score-a.score);const top=[],seen=new Set();for(const c of fuzzy){const sig=`${c.source.id}::${c.folderPath}`;if(seen.has(sig))continue;seen.add(sig);top.push(c);if(top.length>=5)break}if(top.length){ambiguous++;groups.push({albumId:m.id,albumTitle:title,kind:'fuzzy',candidates:top});}else missing++}else if(freshExact.length===0){matchedRows.push(`${title} ← الروابط الحالية محفوظة`)}
 }
 if(matched){normalizeState();await persistSources();await save()}
 const result={matched,missing,ambiguous,errors,needsReview:groups.length>0,groups};
 if(groups.length){if(showReport)albumReviewModal(result);return result}
 if(showReport){modal(`<h2>🔤 مطابقة الألبومات بالأسماء</h2><div class="card"><p>تمت مطابقة <b>${matched}</b> ألبومًا بعد التحقق الفعلي.${missing?`<br>غير مكتمل/غير موجود: <b>${missing}</b>`:''}${errors?`<br>رُفضت اختيارات بلا أي تطابق: <b>${errors}</b>`:''}</p><p class="meta">المجلد لا يُحفظ كرابط إلا إذا أثبت وجود تطابق فعلي. ويمكن للألبوم الواحد الاحتفاظ بعدة مصادر.</p>${matchedRows.length?`<details open><summary>النتائج (${matchedRows.length})</summary><div class="meta" style="margin-top:8px">${matchedRows.slice(0,200).map(esc).join('<br>')}</div></details>`:''}</div><div class="actions"><button class="btn primary" data-action="closeModal">تم</button></div>`)}
 return result;
}

function inferAlbumFolderPath(m){
 if(!m||m.linkFolderPath)return normalizeFolderRelPath(m.linkFolderPath||'');
 const sid=String(m.linkSourceId||'');if(!sid||!Array.isArray(m.photoIds)||!m.photoIds.length)return '';
 const counts=new Map();let usable=0;
 for(const pid of m.photoIds){const p=photos.get(pid);if(!isPhotoRecord(p))continue;const link=photoLocations(p).find(l=>String(l.sourceId)===sid&&l.relPath&&l.verified!==false);if(!link)continue;const rel=normalizeFolderRelPath(link.relPath),parts=rel.split('/').filter(Boolean);if(parts.length<2)continue;const folder=parts.slice(0,-1).join('/');counts.set(folder,(counts.get(folder)||0)+1);usable++}
 if(!usable)return '';
 let best='',bestCount=0;for(const [folder,count] of counts){if(count>bestCount){best=folder;bestCount=count}}
 return bestCount>=2&&bestCount/usable>=0.85?best:'';
}
function buildLinkTargetMap(photoIds=null){
 const excluded=excludedIdSet(),allow=photoIds?new Set(photoIds):null,bySource=new Map(),seenBySource=new Map();
 for(const m of visibleMemories()){
  if(!Array.isArray(m.photoIds))continue;
  const albumLinks=normalizeAlbumLinkFolders(m),mappedSourceId=String(m.linkSourceId||''),mappedFolder=normalizeFolderRelPath(m.linkFolderPath||''),inferredFolder=inferAlbumFolderPath(m);
  for(const pid of m.photoIds){
   if(allow&&!allow.has(pid))continue;const p=photos.get(pid);if(!isPhotoRecord(p)||excluded.has(pid))continue;
   const sourceIds=[...new Set([...albumLinks.map(x=>x.sourceId),p.sourceId,...photoLocations(p).map(l=>l.sourceId),mappedSourceId].filter(Boolean).map(String))];
   for(const sid of sourceIds){const s=sources.find(x=>String(x.id)===sid&&x?.handle);if(!s)continue;const arr=bySource.get(s.id)||[],seen=seenBySource.get(s.id)||new Map();let t=seen.get(pid);if(!t){t={photo:p,albums:[],album:m,folderPath:'',candidates:[]};arr.push(t);seen.set(pid,t)}if(!t.albums.some(x=>x.id===m.id))t.albums.push(m);
    const folders=[];for(const x of albumLinks)if(String(x.sourceId)===String(s.id))folders.push(x.folderPath);if(mappedSourceId===String(s.id)&&mappedFolder)folders.push(mappedFolder);if(!folders.length&&String(p.sourceId)===String(s.id)&&inferredFolder)folders.push(inferredFolder);const unique=[...new Set(folders.map(normalizeFolderRelPath))];if(!unique.length)unique.push('');
    for(const folderPath of unique){const ck=`${String(s.id)}::${folderPath}`;if(!t.candidates.some(c=>c.key===ck))t.candidates.push({key:ck,album:m,folderPath})}
    const deepest=unique.slice().sort((a,b)=>b.split('/').length-a.split('/').length)[0]||'';if(!t.folderPath||deepest.split('/').length>t.folderPath.split('/').length)t.folderPath=deepest;bySource.set(s.id,arr);seenBySource.set(s.id,seen);
   }
  }
 }
 const targetIds=new Set();for(const arr of bySource.values())for(const t of arr)targetIds.add(t.photo.id);return {bySource,eligibleIds:[...targetIds]};
}
function sourceTargets(source,targetMap=null){const arr=(targetMap||buildLinkTargetMap()).bySource.get(source?.id)||[];return [...arr].sort((a,b)=>(b.folderPath||'').split('/').length-(a.folderPath||'').split('/').length)}

function formatElapsed(sec){sec=Math.max(0,Math.floor(sec||0));const h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;return h?`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}
function ensureLinkLiveBar(){const existing=document.getElementById('linkLiveBar');if(existing)return existing;const el=document.createElement('div');el.id='linkLiveBar';el.className='link-live-bar';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);return el}
function removeLinkLiveBar(){document.getElementById('linkLiveBar')?.remove()}
function updateLinkProgressDom(sourceId){
 const p=linkProgresses[sourceId];if(!p)return;const el=ensureLinkLiveBar();const pct=p.total?Math.min(100,Math.round((p.processed||0)*100/p.total)):0;const elapsed=formatElapsed((((p.status==='done'&&p.finishedAt)?p.finishedAt:Date.now())-(p.runStartedAt||Date.now()))/1000);const remaining=Math.max(0,(p.total||0)-(p.processed||0));
 el.textContent=`${p.status==='running'?'🔗':''} ${p.sourceIndex||1}/${p.sourceCount||sources.length} • ${p.lastName||'بدء…'} • ${p.processed||0}/${p.total||0} (${pct}%) • باقي ${remaining} • ربط ${p.linked||0} • متحقق ${p.verified||0} • تعذر ${p.failed||0} • ${elapsed}`;el.hidden=false;
}
function linkProgressCard(){return ''}
async function persistLinkProgresses(){try{await put('library',{key:'linkProgresses',value:structuredClone(linkProgresses)})}catch(e){console.warn('link progress save failed',e)}}
function markPhotoLinkVerified(p,sourceId,relPath){
 if(!p||!sourceId||!relPath)return false;if(!Array.isArray(p.sourceLinks))p.sourceLinks=photoLocations(p);
 let link=p.sourceLinks.find(x=>String(x.sourceId)===String(sourceId)&&String(x.relPath)===String(relPath));if(!link){link={sourceId:String(sourceId),relPath:String(relPath),name:p.name||'',size:Number(p.size)||0,lastModified:Number(p.lastModified)||0,contentKey:p.contentKey||'',fingerprint:p.fingerprint||'',mimeType:p.mimeType||''};p.sourceLinks.push(link)}
 link.verified=true;link.verifiedAt=Date.now();p.sourceLinks=[...new Map(p.sourceLinks.filter(x=>x?.sourceId&&x?.relPath).map(x=>[`${x.sourceId}::${x.relPath}`,x])).values()];syncPhotoPrimary(p,sourceId,relPath);return true;
}
async function buildDirectFolderIndex(dir,pathBase=''){
 const byName=new Map(),byStem=new Map();let filesSeen=0;
 for await(const [name,entry] of dir.entries()){
  if(entry.kind!=='file'||!isImage(name))continue;filesSeen++;const row={entry,relPath:pathBase?`${pathBase}/${name}`:String(name),name:String(name)};
  const nk=normalizeFileName(name);if(byName.has(nk))byName.set(nk,null);else byName.set(nk,row);
  const sk=normalizeFileStem(name);if(sk){if(byStem.has(sk))byStem.set(sk,null);else byStem.set(sk,row)}
 }
 return {byName,byStem,filesSeen,dir};
}
async function buildRecursiveNameIndex(dir,pathBase,wanted,onProgress){
 const wantedNames=new Set(),wantedStems=new Set(),byName=new Map(),byStem=new Map();for(const t of wanted){const n=normalizeFileName(t.photo?.name),s=normalizeFileStem(t.photo?.name);if(n)wantedNames.add(n);if(s)wantedStems.add(s)}let filesSeen=0;
 async function walk(cur,base=''){
  for await(const [name,entry] of cur.entries()){
   if(manualLinkSession?.running&&manualLinkSession.cancelled)throw Object.assign(new Error('MANUAL_LINK_CANCELLED'),{name:'ManualLinkCancelled'});
   const rel=base?base+'/'+name:name;
   if(entry.kind==='directory'){await walk(entry,rel);continue}
   if(!isImage(name))continue;filesSeen++;const nk=normalizeFileName(name),sk=normalizeFileStem(name);if(!wantedNames.has(nk)&&!wantedStems.has(sk))continue;const row={entry,relPath:pathBase?`${pathBase}/${rel}`:rel,name:String(name)};
   if(byName.has(nk))byName.set(nk,null);else byName.set(nk,row);if(sk){if(byStem.has(sk))byStem.set(sk,null);else byStem.set(sk,row)}
  }
  onProgress?.({filesSeen,candidates:[...new Set([...byName.values(),...byStem.values()].filter(Boolean).map(x=>x.relPath))].length});
 }
 await walk(dir,'');return {byName,byStem,filesSeen};
}
function folderCandidate(target,index){const p=target?.photo;if(!p)return null;const exact=index.byName.get(normalizeFileName(p.name));if(exact)return exact;return index.byStem.get(normalizeFileStem(p.name))||null}
async function verifiedFolderCandidate(target,index){const row=folderCandidate(target,index);if(!row)return null;try{const file=await row.entry.getFile(),identity=await verifyExactPhotoCandidate(target.photo,file);return identity.matched?{...row,file,identity}:null}catch{return null}}
function persistVerifiedPhotoLink(photo,source,relPath,file,identity){markPhotoLinkVerified(photo,source.id,relPath);const link=photoLocations(photo).find(x=>String(x.sourceId)===String(source.id)&&String(x.relPath)===String(relPath));if(link){link.name=file?.name||photo.name||'';link.size=Number(file?.size??photo.size)||0;link.lastModified=Number(file?.lastModified??photo.lastModified)||0;link.mimeType=file?.type||photo.mimeType||'';link.contentKey=identity?.key||photo.contentKey||'';link.fingerprint=identity?.fingerprint||photo.fingerprint||'';link.verified=true;link.verifiedAt=Date.now()}return link}
async function verifyExactPhotoCandidate(photo,file){if(!photo||!isImageFile(file))return {matched:false};try{if(photo.contentKey){const key=await contentKey(file);return {matched:!!key&&key===photo.contentKey,key,fingerprint:''}}if(photo.fingerprint){const fp=await fingerprint(file);return {matched:!!fp&&fp===photo.fingerprint,key:'',fingerprint:fp}}const sizeOk=Number(photo.size)>0&&Number(photo.size)===Number(file.size),timeOk=Number(photo.lastModified)>0&&Number(photo.lastModified)===Number(file.lastModified);return {matched:sizeOk&&timeOk,key:'',fingerprint:''}}catch{return {matched:false}}}
async function verifyExistingPhotoLinks(photo){for(const link of photoLocations(photo)){const source=sources.find(x=>String(x.id)===String(link.sourceId)&&x?.handle);if(!source||!(await ensureSourcePermission(source,false)))continue;try{const fh=await resolve(source.handle,link.relPath),file=await fh.getFile(),identity=await verifyExactPhotoCandidate(photo,file);if(!identity.matched){link.verified=false;link.verifiedAt=0;continue}return {source,file,link,identity}}catch{link.verified=false;link.verifiedAt=0}}return null}
async function resolveDirectory(root,relPath){let dir=root;for(const part of normalizeFolderRelPath(relPath).split('/').filter(Boolean))dir=await dir.getDirectoryHandle(part,{create:false});return dir}
function targetRelVariants(target){const p=target?.photo,out=[],seen=new Set();const add=v=>{v=String(v||'').replace(/^\/+/, '');if(v&&!seen.has(v)){seen.add(v);out.push(v)}};for(const l of photoLocations(p))add(l.relPath);add(p?.relPath);add(p?.name);return out}
async function trySavedPathMatch(target,source){for(const rel of targetRelVariants(target)){try{const fh=await resolve(source.handle,rel),file=await fh.getFile(),identity=await verifyExactPhotoCandidate(target.photo,file);if(identity.matched)return {relPath:normalizeFolderRelPath(rel),file,identity}}catch{}}return null}
async function linkTargetAtFolder(target,source,folderPath,indexCache){
 const p=target?.photo;if(!p||!source?.handle)return {hit:null,indexed:0};
 const path=normalizeFolderRelPath(folderPath||'');
 try{
  let dir=indexCache.get(path)?.dir;if(!dir)dir=await resolveDirectory(source.handle,path);
  let entry=indexCache.get(path);
  if(!entry){entry={dir,index:await buildDirectFolderIndex(dir,path)};indexCache.set(path,entry)}
  return {hit:await verifiedFolderCandidate(target,entry.index),indexed:entry.index.filesSeen||0};
 }catch{return {hit:null,indexed:0,error:true}}
}
async function fastLinkOneSource(source,sourceIndex=1,sourceCount=sources.length,targetMap=null,runDone=new Set()){
 if(!source?.handle)return {ok:false,linked:0,verified:0,alreadyLinked:0,failed:0,total:0,missing:[]};
 if(!(await ensureSourcePermission(source,true)))return {ok:false,linked:0,verified:0,alreadyLinked:0,failed:0,total:0,missing:[],permissionDenied:true};
 const targets=sourceTargets(source,targetMap).filter(t=>!runDone.has(t.photo.id));const targetTotal=targets.length;let linked=0,verified=0,alreadyLinked=0,failed=0,processed=0,changed=[],missing=[];
 const stateProgress=linkProgresses[source.id]={...(linkProgresses[source.id]||{}),status:'running',name:sourceLabel(source),sourceIndex,sourceCount,total:targetTotal,processed:0,linked:0,verified:0,failed:0,lastName:'',phase:'prepare',runStartedAt:linkRunStartedAt||Date.now()};await persistLinkProgresses();updateLinkProgressDom(source.id);
 const writeChanged=async(force=false)=>{if(!force&&changed.length<64)return;if(!changed.length)return;const clean=[...new Map(changed.map(x=>[x.id,x])).values()].map(x=>{const m={...x};delete m.thumbBlob;return m});changed=[];await putMany('photos',clean)};
 const publish=async(force=false)=>{stateProgress.processed=processed;stateProgress.linked=linked;stateProgress.verified=verified;stateProgress.failed=failed;stateProgress.updatedAt=Date.now();updateLinkProgressDom(source.id);if(force||processed%128===0)await persistLinkProgresses()};
 const excluded=excludedIdSet(),wanted=[];
 for(const t of targets){const p=t.photo;if(!isPhotoRecord(p)||excluded.has(p.id))continue;const beforeLinks=JSON.stringify(photoLocations(p));const live=await verifyExistingPhotoLinks(p);if(live?.source?.handle){persistVerifiedPhotoLink(p,live.source,live.link.relPath,live.file,live.identity);runDone.add(p.id);processed++;alreadyLinked++;changed.push({...p,sourceLinks:photoLocations(p).map(l=>({...l}))});continue}if(JSON.stringify(photoLocations(p))!==beforeLinks)changed.push({...p,sourceLinks:photoLocations(p).map(l=>({...l}))});wanted.push(t)}
 await publish(true);if(!wanted.length){await writeChanged(true);stateProgress.status='done';stateProgress.phase='done';stateProgress.finishedAt=Date.now();await persistLinkProgresses();updateLinkProgressDom(source.id);return {ok:true,linked,verified,alreadyLinked,failed,total:targetTotal,missing:[],indexedFiles:0,materialized:0};}
 try{
  const groups=new Map();for(const t of wanted){const k=normalizeFolderRelPath(t.folderPath||'');const arr=groups.get(k)||[];arr.push(t);groups.set(k,arr)}
  let indexedFiles=0;
  for(const [folderPath,group] of groups){
   if(scanStopRequested){throw Object.assign(new Error('LINK_STOPPED'),{name:'LinkStopped'})}
   let dir;
   try{dir=await resolveDirectory(source.handle,folderPath)}catch(e){for(const t of group){const p=t.photo;failed++;processed++;missing.push({id:p.id,name:p.name||'',source:sourceLabel(source),folderPath,relPath:p.relPath||'',albums:photoAlbumTitles(p.id),reason:'تعذر الوصول إلى مجلد الألبوم المحدد.'});stateProgress.lastName=p.name||''}await writeChanged();await publish(true);continue}
   stateProgress.folderPath=folderPath;
   let unresolved=[];
   if(!folderPath){
    stateProgress.phase='saved-path';updateLinkProgressDom(source.id);
    const pending=[];for(let i=0;i<group.length;i+=48){
     const chunk=group.slice(i,i+48);
     const hits=await Promise.all(chunk.map(async t=>({t,hit:await trySavedPathMatch(t,source)})));
     for(const {t,hit} of hits){const p=t.photo;if(!isPhotoRecord(p)||excluded.has(p.id))continue;if(hit){const rel=hit.relPath,had=photoLocations(p).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===rel);persistVerifiedPhotoLink(p,source,rel,hit.file,hit.identity);if(had)verified++;else linked++;runDone.add(p.id);changed.push({...p,sourceLinks:photoLocations(p).map(l=>({...l}))});}else pending.push(t);processed++;stateProgress.lastName=p.name||'';}
     await writeChanged();await publish(true);
    }
    unresolved=pending;
   }else unresolved=[...group];
   if(unresolved.length){
    stateProgress.phase=folderPath?'index-album-folder':'index-source-folder';
    updateLinkProgressDom(source.id);
    const index=await buildDirectFolderIndex(dir,folderPath);indexedFiles+=index.filesSeen;stateProgress.indexedFiles=indexedFiles;
    const folderIndexes=new Map([[normalizeFolderRelPath(folderPath||''),{dir,index}]]);
    const stillUnresolved=[];
    for(const t of unresolved){const p=t.photo;if(!isPhotoRecord(p)||excluded.has(p.id))continue;const verifiedHit=await verifiedFolderCandidate(t,index);if(verifiedHit){const rel=String(verifiedHit.relPath),had=photoLocations(p).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===rel);persistVerifiedPhotoLink(p,source,rel,verifiedHit.file,verifiedHit.identity);if(had)verified++;else linked++;runDone.add(p.id);changed.push({...p,sourceLinks:photoLocations(p).map(l=>({...l}))});processed++;stateProgress.lastName=p.name||'';if(processed%128===0){await writeChanged();await publish(false)}continue}
      let found=null;for(const c of (t.candidates||[])){const alt=normalizeFolderRelPath(c.folderPath||'');if(alt===normalizeFolderRelPath(folderPath||''))continue;if(runDone.has(p.id))break;const got=await linkTargetAtFolder(t,source,alt,folderIndexes);indexedFiles+=got.indexed;if(got.hit){found=got.hit;const rel=String(got.hit.relPath),had=photoLocations(p).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===rel);persistVerifiedPhotoLink(p,source,rel,got.hit.file,got.hit.identity);if(had)verified++;else linked++;runDone.add(p.id);changed.push({...p,sourceLinks:photoLocations(p).map(l=>({...l}))});break}}
      if(!found)stillUnresolved.push(t);processed++;stateProgress.lastName=p.name||'';if(processed%128===0){await writeChanged();await publish(false)}}
    unresolved=stillUnresolved;
   }
   // Only unresolved names in the best selected folder get a recursive name search.
   if(unresolved.length){
    stateProgress.phase='fallback-subfolders';
    updateLinkProgressDom(source.id);
    try{
     const fb=await buildRecursiveNameIndex(dir,folderPath,unresolved,info=>{
      stateProgress.indexedFiles=indexedFiles+(info.filesSeen||0);
      stateProgress.candidateFiles=info.candidates||0;
      updateLinkProgressDom(source.id);
     });
     for(const t of unresolved){
      const p=t.photo;
      if(!isPhotoRecord(p)||excluded.has(p.id))continue;
      const hit=await verifiedFolderCandidate(t,fb);
      if(hit){
       const rel=String(hit.relPath);
       const had=photoLocations(p).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===rel);
       persistVerifiedPhotoLink(p,source,rel,hit.file,hit.identity);
       if(had)verified++;else linked++;
       runDone.add(p.id);changed.push({...p,sourceLinks:photoLocations(p).map(l=>({...l}))});
      }else{
       failed++;
       missing.push({id:p.id,name:p.name||'',source:sourceLabel(source),folderPath,relPath:p.relPath||'',albums:photoAlbumTitles(p.id),reason:'لم يُعثر على ملف بنفس الاسم أو باسم الملف نفسه مع امتداد مختلف.'});
      }
     }
    }catch(e){
     for(const t of unresolved){
      const p=t.photo;
      if(!isPhotoRecord(p)||excluded.has(p.id))continue;
      failed++;
      missing.push({id:p.id,name:p.name||'',source:sourceLabel(source),folderPath,relPath:p.relPath||'',albums:photoAlbumTitles(p.id),reason:'تعذر استكمال البحث الاحتياطي داخل مجلد الألبوم.'});
     }
    }
   }
   await writeChanged();await publish(false);
  }
  await writeChanged(true);await publish(true);stateProgress.status='done';stateProgress.phase='done';stateProgress.finishedAt=Date.now();stateProgress.processed=processed;stateProgress.linked=linked;stateProgress.verified=verified;stateProgress.failed=failed;stateProgress.indexedFiles=indexedFiles;await persistLinkProgresses();updateLinkProgressDom(source.id);return {ok:true,linked,verified,alreadyLinked,failed,total:targetTotal,missing,indexedFiles,materialized:0};
 }catch(e){stateProgress.status=e?.name==='LinkStopped'?'paused':'error';stateProgress.phase=stateProgress.status;stateProgress.error=String(e?.message||e);stateProgress.finishedAt=Date.now();await writeChanged(true).catch(()=>{});await persistLinkProgresses().catch(()=>{});updateLinkProgressDom(source.id);if(e?.name==='LinkStopped'){return {ok:false,stopped:true,linked,verified,alreadyLinked,failed,total:targetTotal,missing}}throw e}
}

let linkWakeLock=null,linkWakeLockVisibilityHandler=null;
async function acquireLinkWakeLock(){try{if(navigator.wakeLock?.request){if(linkWakeLock?.released===false)return linkWakeLock;linkWakeLock=await navigator.wakeLock.request('screen');return linkWakeLock}return null}catch{return null}}

async function buildCompleteImageIndex(root,onProgress){
 const byName=new Map(),byStem=new Map(),rows=[],visited=new Set();let filesSeen=0,dirsSeen=0,errors=0;
 const add=(map,key,row)=>{if(!key)return;const arr=map.get(key)||[];if(!arr.some(x=>x.relPath===row.relPath))arr.push(row);map.set(key,arr)};
 async function walk(dir,base='',depth=0){
  if(depth>24)return;
  let entries=[];try{for await(const pair of dir.entries())entries.push(pair)}catch(e){errors++;return}
  entries.sort((a,b)=>String(a[0]).localeCompare(String(b[0]),undefined,{numeric:true,sensitivity:'base'}));
  for(const [name,entry] of entries){
   const rel=base?`${base}/${name}`:String(name);
   if(entry.kind==='directory'){dirsSeen++;await walk(entry,rel,depth+1);continue}
   if(entry.kind!=='file'||!isImage(name))continue;
   const row={entry,relPath:rel,name:String(name)};rows.push(row);filesSeen++;
   add(byName,normalizeFileName(name),row);add(byStem,normalizeFileStem(name),row);
   if(filesSeen%500===0)onProgress?.({filesSeen,dirsSeen,errors});
  }
 }
 await walk(root,'',0);return {byName,byStem,rows,filesSeen,dirsSeen,errors};
}
function completeIndexCandidates(photo,index){
 const names=new Set([photo?.name,...photoLocations(photo).map(x=>String(x.relPath||'').split('/').pop()),String(photo?.relPath||'').split('/').pop()].map(normalizeFileName).filter(Boolean));
 const stems=new Set([...names].map(normalizeFileStem).filter(Boolean)),out=[],seen=new Set();
 for(const n of names)for(const row of index.byName.get(n)||[])if(!seen.has(row.relPath)){seen.add(row.relPath);out.push(row)}
 for(const stem of stems)for(const row of index.byStem.get(stem)||[])if(!seen.has(row.relPath)){seen.add(row.relPath);out.push(row)}
 return out;
}
async function restoreAllPhotoLinks(){
 if(scanLock||busy){toast('هناك عملية أخرى تعمل حاليًا.');return}
 if(!sources.some(s=>s?.handle)){toast('لا توجد مكتبات صور محفوظة. أضف مجلد الصور الأصلي أولًا.');return}
 const targets=[...photos.values()].filter(p=>p&&p.id&&(isImage(p.name)||/^image\//i.test(p.mimeType||''))),sourceList=sources.filter(s=>s?.handle);
 if(!targets.length){toast('لا توجد سجلات صور مؤهلة لإعادة الربط.');return}
 scanLock=true;busy=true;scanStopRequested=false;linkRunStartedAt=Date.now();
 const totalBefore=targets.filter(hasOriginalLink).length,matchedIds=new Set(),failures=[],sourceStats=[];let linked=0,verified=0,processed=0,indexed=0;
 modal(`<h2>🔗 استعادة ربط كل الصور</h2><p id="restoreAllLinkStatus">تجهيز ${targets.length} سجل صورة وفحص ${sourceList.length} مصدرًا…</p><p class="meta">سيُفحص كل مجلد مسجل ومجلداته الفرعية. لن تُضاف صور جديدة، ولن تُحذف سجلات أو ملفات. الروابط تُحفظ على دفعات أثناء التنفيذ.</p><div class="actions"><button class="btn danger" data-action="stopScan">إيقاف آمن</button></div>`);
 const status=()=>{const el=$('#restoreAllLinkStatus');if(el)el.textContent=`تمت مطابقة ${matchedIds.size}/${targets.length} صورة • ${indexed} ملف صورة في المصادر • ${linked} ربط جديد • ${verified} رابطًا موجودًا تم التحقق منه`};
 try{
  const changed=new Map();
  for(let si=0;si<sourceList.length;si++){
   if(scanStopRequested)break;
   const source=sourceList[si];
   if(!(await ensureSourcePermission(source,true))){sourceStats.push({name:sourceLabel(source),error:'لم يُمنح إذن القراءة'});continue}
   const index=await buildCompleteImageIndex(source.handle,info=>{indexed=sourceStats.reduce((n,x)=>n+(x.filesSeen||0),0)+(info.filesSeen||0);status()});
   indexed+=index.filesSeen;let sourceLinked=0,sourceVerified=0,sourceChecked=0;
   for(let i=0;i<targets.length;i++){
    if(scanStopRequested)break;
    const photo=targets[i];
    const candidates=completeIndexCandidates(photo,index);let hits=[];
    for(const row of candidates){
     try{const file=await row.entry.getFile(),identity=row.__osraIdentity||await verifyExactPhotoCandidate(photo,file);if(identity.matched)hits.push({row,file,identity})}catch{}
    }
    if(hits.length){
     for(const hit of hits){const had=photoLocations(photo).some(l=>String(l.sourceId)===String(source.id)&&String(l.relPath)===String(hit.row.relPath));persistVerifiedPhotoLink(photo,source,hit.row.relPath,hit.file,hit.identity);if(had)sourceVerified++;else sourceLinked++;}
     matchedIds.add(photo.id);changed.set(photo.id,{...photo,sourceLinks:photoLocations(photo).map(l=>({...l}))});
    }
    sourceChecked++;processed++;
    if(changed.size>=40){await putMany('photos',[...changed.values()].map(x=>{const y={...x};delete y.thumbBlob;return y}));changed.clear()}
    if((sourceChecked%25)===0){status();await new Promise(r=>setTimeout(r,0))}
   }
   if(changed.size){await putMany('photos',[...changed.values()].map(x=>{const y={...x};delete y.thumbBlob;return y}));changed.clear()}
   linked+=sourceLinked;verified+=sourceVerified;sourceStats.push({name:sourceLabel(source),filesSeen:index.filesSeen,dirsSeen:index.dirsSeen,linked:sourceLinked,verified:sourceVerified,errors:index.errors||0});
   // Continue across all registered sources to preserve every verified source location.
   processed=matchedIds.size;
   status();
  }
  // Recount actual saved links, not optimistic in-memory attempts.
  const finalLinked=targets.filter(p=>hasOriginalLink(p)).length,stillMissing=targets.length-finalLinked;
  lastLinkReport={createdAt:Date.now(),sourcesCount:sourceList.length,doneSources:sourceStats.filter(x=>!x.error).length,totalPhotos:targets.length,linkedPhotos:finalLinked,newlyLinked:Math.max(0,finalLinked-totalBefore),verified,alreadyLinked:totalBefore,failed:stillMissing,totalTargets:targets.length,sourceErrors:sourceStats.filter(x=>x.error).map(x=>({name:x.name,error:x.error})),sourceSummaries:sourceStats,missing:targets.filter(p=>!hasOriginalLink(p)).map(p=>({id:p.id,name:p.name||'',albums:photoAlbumTitles(p.id),reason:'لم يتم العثور على ملف أصلي مطابق بهوية مؤكدة.'}))};
  await put('library',{key:'lastLinkReport',value:structuredClone(lastLinkReport)});renderNoAnim(true);closeModal();
  modal(`<h2>📋 نتيجة استعادة الربط</h2><div class="cards"><div class="card">إجمالي الصور المسجلة: <b>${targets.length}</b></div><div class="card">صور لها أصل مؤكد الآن: <b>${finalLinked}</b></div><div class="card">روابط جديدة: <b>${Math.max(0,finalLinked-totalBefore)}</b></div><div class="card">صور لم يُعثر على أصل مؤكد لها: <b>${stillMissing}</b></div><div class="card">ملفات صور تم فحصها: <b>${indexed}</b></div></div><p class="meta">لم تُستورد صور ولم تُحذف بيانات. الصور التي لم تُربط بقيت كما هي بدل تخمين رابط خاطئ.</p>${sourceStats.length?`<details open><summary>تفاصيل المصادر</summary><div class="meta">${sourceStats.map(x=>`${esc(x.name)}: ${x.error?esc(x.error):`${x.filesSeen||0} ملف • ${x.linked||0} ربط جديد • ${x.verified||0} تحقق محفوظ • ${x.errors||0} مجلد تعذر فتحه`}`).join('<br>')}</div></details>`:''}<div class="actions"><button class="btn primary" data-action="closeModal">تم</button></div>`);
 }catch(e){console.error('restoreAllPhotoLinks failed',e);closeModal();toast('توقفت استعادة الربط بسبب خطأ. الروابط التي حُفظت على الدفعات السابقة باقية.');}
 finally{scanLock=false;busy=false;scanStopRequested=false;linkRunStartedAt=0;}
}

async function linkAllSources(skipMatch=false){
 if(scanLock||busy){toast('هناك عملية أخرى تعمل حاليًا.');return}
 manualLinkSession={cancelled:false,history:[]};
 if(!skipMatch){const match=await matchAlbumsByName(false,true);if(match.needsReview){albumReviewModal(match);return}}
 const targetMap=buildLinkTargetMap(),workSources=sources.filter(s=>s?.handle&&(targetMap.bySource.get(s.id)||[]).length);
 if(!workSources.length){showManualLinkNext();return}
 scanLock=true;busy=true;linkRunStartedAt=Date.now();const allMissing=[],runDone=new Set();let done=0,totalLinked=0,totalVerified=0,totalAlreadyLinked=0,totalFailed=0,totalTargets=0,sourceErrors=[],sourceSummaries=[];
 linkWakeLockVisibilityHandler=async()=>{if(document.visibilityState==='visible'&&scanLock){try{linkWakeLock=await acquireLinkWakeLock()}catch{}}};document.addEventListener('visibilitychange',linkWakeLockVisibilityHandler);try{linkWakeLock=await acquireLinkWakeLock()}catch{}
 try{
  for(let i=0;i<workSources.length;i++){const source=workSources[i];try{const r=await fastLinkOneSource(source,i+1,workSources.length,targetMap,runDone);if(r.stopped){toast('تم إيقاف الربط بعد حفظ ما تم إنجازه.');break}if(r.ok){done++;totalLinked+=r.linked;totalVerified+=r.verified;totalAlreadyLinked+=r.alreadyLinked||0;totalFailed+=r.failed;totalTargets+=r.total;allMissing.push(...r.missing);sourceSummaries.push({id:source.id,name:sourceLabel(source),targets:r.total||0,matched:(r.linked||0)+(r.verified||0),linked:r.linked||0,verified:r.verified||0,alreadyLinked:r.alreadyLinked||0,failed:r.failed||0,filesScanned:r.indexedFiles||0})}else if(r.permissionDenied){sourceErrors.push({id:source.id,name:sourceLabel(source),error:'لم يُمنح إذن قراءة المصدر.'});sourceSummaries.push({id:source.id,name:sourceLabel(source),targets:0,matched:0,linked:0,verified:0,alreadyLinked:0,failed:0,filesScanned:0,error:'لم يُمنح إذن قراءة المصدر.'})}}catch(e){sourceErrors.push({id:source.id,name:sourceLabel(source),error:String(e?.message||e)});sourceSummaries.push({id:source.id,name:sourceLabel(source),targets:0,matched:0,linked:0,verified:0,alreadyLinked:0,failed:0,filesScanned:0,error:String(e?.message||e)});toast(`⚠️ تعذر «${sourceLabel(source)}»؛ تم تخطيه والانتقال للمصدر التالي.`)}}
  const eligibleIds=new Set(targetMap.eligibleIds.filter(pid=>isPhotoRecord(photos.get(pid))&&!excludedIdSet().has(pid))),missingMap=new Map();for(const x of allMissing)missingMap.set(x.id||`${x.source}|${x.relPath}|${x.folderPath||''}`,x);
  for(const pid of eligibleIds){const p=photos.get(pid);if(isPhotoRecord(p)&&!hasOriginalLink(p)){const loc=photoLocations(p)[0]||{};missingMap.set(pid,{id:pid,name:p.name||'',source:sourceLabel(sources.find(s=>s.id===loc.sourceId)),relPath:p.relPath||loc.relPath||'',albums:photoAlbumTitles(pid),reason:'لم يُربط أصل متاح من الأهداف الحالية.'})}}
  const missing=[...missingMap.values()].filter(x=>{const p=photos.get(x.id);return !p||!hasOriginalLink(p)}),totalPhotos=eligibleIds.size,linkedPhotos=totalPhotos-missing.length;
  lastLinkReport={createdAt:Date.now(),sourcesCount:sources.length,doneSources:done,totalPhotos,linkedPhotos,newlyLinked:totalLinked,verified:totalVerified,alreadyLinked:totalAlreadyLinked,failed:totalFailed,totalTargets,sourceErrors,sourceSummaries,missing};await put('library',{key:'lastLinkReport',value:structuredClone(lastLinkReport)});await persistLinkProgresses();renderNoAnim(true);removeLinkLiveBar();
  if(missing.length){showManualLinkNext();}else{linkReportModal(lastLinkReport)}
 }catch(e){console.error(e);toast('حدث خطأ في تقرير الربط؛ النتائج المحفوظة لا تضيع.');await persistLinkProgresses().catch(()=>{})}
 finally{if(linkWakeLockVisibilityHandler){document.removeEventListener('visibilitychange',linkWakeLockVisibilityHandler);linkWakeLockVisibilityHandler=null}try{await linkWakeLock?.release?.()}catch{}linkWakeLock=null;scanLock=false;busy=false;linkRunStartedAt=0;setTimeout(removeLinkLiveBar,700)}
}

async function commitMemoryOrder(){
 const visible=visibleMemories();
 const selectedIds=[...selectedMemories].map(String);
 const selected=selectedIds.map(idv=>visible.find(m=>String(m.id)===idv)).filter(Boolean);
 if(!selected.length){toast('حدد ألبومًا واحدًا على الأقل لتثبيت الترتيب.');return}
 const selectedSet=new Set(selected.map(m=>m.id));
 const current=visible.slice().sort((a,b)=>(a.order??0)-(b.order??0));
 const arranged=[...selected,...current.filter(m=>!selectedSet.has(m.id))];
 arranged.forEach((m,i)=>m.order=i);
 state.settings.albumOrderMode='manual';
 albumBookIndex=Math.max(0,Math.min(albumBookIndex,Math.max(0,arranged.length-1)));
 await save();selectedMemories.clear();renderNoAnim();toast(`تم تثبيت ترتيب ${selected.length} ألبوم حسب أرقام التحديد.`);
}
async function orderManual(){
 const ms=visibleMemories().slice().sort((a,b)=>(a.order??0)-(b.order??0));
 ms.forEach((m,i)=>m.order=i);
 state.settings.albumOrderMode='manual';albumBookIndex=0;
 await save();renderNoAnim();toast('تم تفعيل الترتيب اليدوي.');
}
async function orderDetails(){
 const ms=visibleMemories().slice().sort((a,b)=>detailScore(b)-detailScore(a));
 ms.forEach((m,i)=>m.order=i);
 state.settings.albumOrderMode='details';albumBookIndex=0;
 await save();renderNoAnim();toast('تم ترتيب الألبومات حسب التفاصيل.');
}
async function moveMemory(i,dir){
 const ms=visibleMemories().slice().sort((a,b)=>(a.order??0)-(b.order??0));
 const at=ms.findIndex(m=>String(m.id)===String(i));if(at<0)return;
 const to=at+(Number(dir)||0);if(to<0||to>=ms.length)return;
 [ms[at].order,ms[to].order]=[ms[to].order,ms[at].order];
 ms.forEach((m,idx)=>{if(m.order==null)m.order=idx});
 state.settings.albumOrderMode='manual';albumBookIndex=Math.max(0,Math.min(to,Math.max(0,ms.length-1)));
 await save();renderNoAnim();
}
async function orderLinked(){const ms=[...visibleMemories()].sort((a,b)=>originalCoverage(b)-originalCoverage(a));ms.forEach((m,i)=>m.order=i);state.settings.albumOrderMode='linked';albumBookIndex=0;await save();renderNoAnim();toast('تم ترتيب الألبومات حسب نسبة الأصول الأصلية المكتشفة.')}
function hasUserWrittenContent(m){return !!(m?.date||m?.endDate||m?.place||m?.description||m?.userEdited||(m?.title&&m?.album&&m.title!==m.album))}
function cleanupEmptyAutoAlbums(){const before=state.memories.length;state.memories=state.memories.filter(m=>{const hasPhoto=(m.photoIds||[]).some(pid=>isPhotoRecord(photos.get(pid))); if(m.autoAlbum===true&&!hasPhoto&&!isCameraAlbumMemory(m)&&!hasUserWrittenContent(m))return false;return true});return before-state.memories.length}

async function hideMemory(i){const m=state.memories.find(x=>x.id===i);if(!m)return;if(!confirm(`إخفاء «${m.title||'هذه الذكرى'}»؟
لن تُحذف الذكرى أو صورها الأصلية.`))return;m.hidden=true;await save();selectedPhotos.clear();currentMemoryId=null;toast('تم إخفاء الذكرى/المجلد دون حذف أي بيانات.');renderNoAnim()}
function selectAllMemories(){const q=(pageMemories.q||'').toLowerCase();for(const m of visibleMemories()){if(!q||[m.title,m.date,m.endDate,m.place,m.description,m.album].join(' ').toLowerCase().includes(q))selectedMemories.add(m.id)}renderNoAnim()}
function clearMemorySelection(){selectedMemories.clear();renderNoAnim()}
async function hideSelectedMemories(){const ms=state.memories.filter(m=>selectedMemories.has(m.id)&&!m.hidden);if(!ms.length){toast('حدد ألبومًا أو ذكرى واحدة على الأقل.');return}if(!confirm(`إخفاء ${ms.length} ألبوم/ذكرى محددة؟\nلن تُحذف أي بيانات أو صور أصلية.`))return;for(const m of ms)m.hidden=true;selectedMemories.clear();await save();toast(`تم إخفاء ${ms.length} ألبوم/ذكرى دون حذفها.`);renderNoAnim()}
async function mergeSelectedMemories(){const ms=state.memories.filter(m=>selectedMemories.has(m.id)&&!m.hidden);if(!ms.length){toast('حدد ألبومًا أو ذكرى واحدة على الأقل.');return}const ids=[...new Set(ms.flatMap(m=>m.photoIds||[]))].filter(pid=>isPhotoRecord(photos.get(pid)));if(!ids.length){toast('الذكريات المحددة لا تحتوي صورًا ظاهرة.');return}const suggested=ms.length===1?(ms[0].album||ms[0].title||'ألبوم جديد'):`ألبوم ${today()}`;const title=prompt('اسم الألبوم الواحد الجديد:',suggested);if(!title?.trim())return;const clean=title.trim();if(state.memories.some(m=>!selectedMemories.has(m.id)&&String(m.title||'').trim()===clean&&!m.hidden)){toast('يوجد ألبوم ظاهر بهذا الاسم بالفعل.');return}const t={id:id('mem'),title:clean,date:'',endDate:'',place:'',description:'',album:clean,autoAlbum:false,photoIds:ids};state.memories.unshift(t);for(const m of ms)m.hidden=true;for(const pid of ids){const p=photos.get(pid);if(p){p.manualAlbum=true;p.autoAlbum=false;p.layoutLocked=true;p.album=clean;await savePhoto(p)}}selectedMemories.clear();await save();toast(`تم جمع ${ids.length} صورة في ألبوم «${clean}». الذكريات الأصلية أُخفيت فقط ولم تُحذف.`);renderNoAnim()}
async function unhideMemory(i){const m=state.memories.find(x=>x.id===i);if(!m)return;m.hidden=false;await save();toast('تم إظهار الذكرى/المجلد مرة أخرى.');renderNoAnim()}
function hiddenMemories(){const hs=state.memories.filter(m=>m.hidden);modal(`<h2>الذكريات والمجلدات المخفية</h2>${hs.length?`<div class="cards">${hs.map(m=>`<div class="card"><h3>${esc(m.title||'ذكرى')}</h3><div class="meta">${esc(rangeLabel(m))}${m.album?' • مجلد: '+esc(m.album):''}</div><div class="actions"><button class="btn small primary" data-action="unhideMemory" data-id="${m.id}">إظهار</button></div></div>`).join('')}</div>`:`<div class="empty">لا توجد ذكريات أو مجلدات مخفية.</div>`}<div class="actions"><button class="btn" data-action="closeModal">إغلاق</button></div>`)}
async function shareMemory(i){const m=state.memories.find(x=>x.id===i);if(!m)return;if(!navigator.share||!navigator.canShare){toast('مشاركة الملفات غير مدعومة في هذا المتصفح. استخدم Chrome على Android.');return}const ids=selectedPhotos.size?[...selectedPhotos]:photoFor(m).map(p=>p.id);if(!ids.length){try{await navigator.share({title:m.title||'ذكرى من OsRa',text:rangeLabel(m)+(m.description?'\n'+m.description:'')})}catch(e){if(e?.name!=='AbortError')toast('تعذر فتح المشاركة.')}return}toast(`جارٍ تجهيز ${ids.length} صورة للمشاركة…`);const files=[];for(const pid of ids){const p=photos.get(pid);if(!p)continue;try{const hit=await findOriginalFile(p,true);if(!hit)continue;const f=hit.file;files.push(new File([f],p.name||f.name,{type:f.type||'application/octet-stream',lastModified:f.lastModified}))}catch(e){console.warn('share file skipped',pid,e)}}if(!files.length){toast('تعذر فتح الصور الأصلية من المجلدات المرتبطة. تحقق من إذن المجلد ثم أعد المحاولة.');return}const data={files,title:m.title||'ذكرى من OsRa',text:rangeLabel(m)};if(!navigator.canShare({files})){toast('الجهاز لا يقبل مشاركة هذه المجموعة كاملة. جرّب تحديد عدد أقل من الصور.');return}try{await navigator.share(data);toast('تم إرسال الصور إلى قائمة المشاركة.')}catch(e){if(e?.name!=='AbortError')toast('تعذر إتمام المشاركة.')}}
function duplicateGroupDraftKey(group){return (group?.items||[]).map(p=>String(p.id)).sort().join('::')}
function loadDuplicateReviewDraft(){try{const value=localStorage.getItem('OsRa_R60_duplicate_review_draft');duplicateReviewDraft=value?JSON.parse(value):null}catch{duplicateReviewDraft=null}}
function saveDuplicateReviewDraft(){if(duplicateDraftRestoring||!duplicateModalGroups.length||!document.querySelector('.dup-keeper-choice'))return;const draft={savedAt:Date.now(),groups:{...(duplicateReviewDraft?.groups||{})}};for(let gi=0;gi<duplicateModalGroups.length;gi++){const group=duplicateModalGroups[gi],key=duplicateGroupDraftKey(group);if(!key)continue;const keeper=document.querySelector(`.dup-keeper-choice:checked[data-group="${gi}"]`)?.value||'';const selected=[...document.querySelectorAll(`.dup-album-target[data-group="${gi}"]:checked`)].map(x=>String(x.dataset.album));draft.groups[key]={keeper:String(keeper),albums:selected}}try{localStorage.setItem('OsRa_R60_duplicate_review_draft',JSON.stringify(draft));duplicateReviewDraft=draft}catch(e){console.warn('duplicate review draft could not be stored',e)}}
function clearDuplicateReviewDraft(){duplicateReviewDraft=null;try{localStorage.removeItem('OsRa_R60_duplicate_review_draft')}catch{}}
function restoreDuplicateReviewDraft(){if(!duplicateReviewDraft?.groups)return;duplicateDraftRestoring=true;try{for(let gi=0;gi<duplicateModalGroups.length;gi++){const group=duplicateModalGroups[gi],saved=duplicateReviewDraft.groups[duplicateGroupDraftKey(group)];if(!saved)continue;if(saved.keeper){const el=[...document.querySelectorAll(`.dup-keeper-choice[data-group="${gi}"]`)].find(x=>x.value===saved.keeper);if(el)el.checked=true}if(Array.isArray(saved.albums)){const allowed=new Set(saved.albums);document.querySelectorAll(`.dup-album-target[data-group="${gi}"]`).forEach(x=>x.checked=allowed.has(String(x.dataset.album)))}}}finally{duplicateDraftRestoring=false}}
function duplicateResultsRender(info){
 duplicateReviewInfo={...info};const groups=duplicateModalGroups;
 const html=groups.map((g,gi)=>{
  const albums=duplicateGroupAlbums(g);
  const initialAlbums=new Set(albums.filter(a=>g.items.some(p=>photoVisibleAlbums(p.id).some(pa=>String(pa.id)===String(a.id)))).map(a=>String(a.id)));
  const items=g.items.map(p=>{
   const al=photoVisibleAlbums(p.id).map(a=>a.title).join('، ');
   return `<div class="duplicate-item"><label class="duplicate-keeper-radio"><input type="radio" class="dup-keeper-choice" name="dup-keeper-${gi}" data-group="${gi}" value="${esc(p.id)}"> <b>⭐ اختيار هذه النسخة للاحتفاظ بها</b></label><div class="duplicate-preview"><img data-thumb="${esc(p.id)}" alt="${esc(p.name||'صورة')}">${hasOriginalLink(p)?'<span class="original-linked">✓</span>':''}</div><b>${esc(p.name||'صورة')}</b><small class="meta">${esc(al||'بدون ألبوم')} • ${Math.round((p.size||0)/1024)} KB • ${originalLinkCount(p)} أصل</small></div>`;
  }).join('');
  const albumChoices=albums.map(a=>`<label class="dup-bulk-album"><input type="checkbox" class="dup-album-target" data-group="${gi}" data-album="${esc(a.id)}" ${initialAlbums.has(String(a.id))?'checked':''}> 📁 ${esc(a.title)}</label>`).join('');
  return `<section class="card duplicate-group"><div class="meta">مجموعة ${gi+1} • ${g.items.length} صور • ${esc(g.evidence)}</div><div class="duplicate-grid">${items}</div>${albums.length?`<details class="dup-bulk-albums" open><summary>الألبومات التي ستبقى فيها النسخة المختارة (افتراضيًا نحافظ على العضويات الحالية)</summary><div class="dup-bulk-album-list">${albumChoices}</div></details>`:'<p class="meta">لا توجد ألبومات ظاهرة لهذه المجموعة؛ ستبقى النسخة المحتفظ بها خارج الألبومات الظاهرة كما هي.</p>'}</section>`;
 }).join('');
 modal(`<h2>🔎 نتيجة مراجعة التكرارات</h2><p>حلّل OsRa <b>${info.total}</b> صورة: <b>${info.exactCount}</b> مجموعة تطابق قوي + <b>${info.visualCount}</b> مجموعة تطابق بصري قوي.${info.missingCount?` لم تتوفر مصغرات لـ <b>${info.missingCount}</b> صورة، لذلك لم تدخل الفحص البصري.`:''}</p><p class="note">قارن الصور في كل مجموعة، ثم اختر نسخة واحدة فقط من كل مجموعة تريد دمجها. يمكن حفظ الاختيارات والمتابعة لاحقًا، وتطبيق مجموعات متعددة دفعة واحدة دون إعادة الفحص بعد كل قرار.</p>${duplicateReviewDraft?.groups&&Object.keys(duplicateReviewDraft.groups).length?`<p class="source-batch-album-count">💾 توجد قرارات مراجعة محفوظة من ${new Date(duplicateReviewDraft.savedAt||Date.now()).toLocaleString('ar-EG')}؛ ستُستعاد تلقائيًا للمجموعات المطابقة.</p>`:''}${groups.length?html:`<div class="empty">لم يجد OsRa تكرارات قوية بالمعايير الحالية.</div>`}<div class="actions"><button class="btn primary" data-action="applyDuplicateBatch">✅ تطبيق القرارات المحددة دفعة واحدة</button><button class="btn" data-action="closeModal">إغلاق دون تعديل</button></div>`);
 restoreDuplicateReviewDraft();hydrate($('#modalBody'));
}
function duplicateChoiceModal(groupIndex,keeperId){const group=duplicateModalGroups[groupIndex],keeper=group?.items?.find(p=>p.id===keeperId);if(!keeper)return;const albums=duplicateGroupAlbums(group),keepIds=new Set(photoVisibleAlbums(keeper.id).map(a=>a.id)),choices=albums.map(a=>`<label class="card" style="display:block;cursor:pointer"><input class="dup-album-target" type="checkbox" data-album="${esc(a.id)}" ${keepIds.has(a.id)?'checked':''}> <b>📁 ${esc(a.title)}</b></label>`).join('');duplicatePendingChoice={groupIndex,keeperId};modal(`<h2>اختيار النسخة والألبوم</h2><p>النسخة المحتفظ بها: <b>${esc(keeper.name||'الصورة')}</b>. لن يُحذف أي أصل من الهاتف.</p><p class="meta">اختر الألبومات الظاهرة التي يجب أن تبقى فيها هذه النسخة. العضويات داخل ألبومات مخفية تُحافظ عليها OsRa.</p><div class="duplicate-choice-grid">${choices||'<div class="empty">لا توجد ألبومات ظاهرة لهذه المجموعة.</div>'}</div><div class="actions"><button class="btn primary" data-action="applyDuplicateChoice">⭐ الاحتفاظ بهذه وتنفيذ الدمج</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
function duplicateGroupAlbums(group){const seen=new Map();for(const p of group.items)for(const a of photoVisibleAlbums(p.id))if(!seen.has(a.id))seen.set(a.id,a);return [...seen.values()]}
function photoVisibleAlbums(pid){const out=[];for(const m of state.memories){if(m.hidden||!Array.isArray(m.photoIds)||!m.photoIds.includes(pid))continue;out.push({id:m.id,title:m.title||m.album||'ألبوم'})}return out}
async function setDuplicateVisibleAlbums(keeperId,albumIds){const allowed=new Set(albumIds);for(const m of state.memories){if(m.hidden||!Array.isArray(m.photoIds))continue;const has=m.photoIds.includes(keeperId),want=allowed.has(m.id);if(want&&!has)m.photoIds.push(keeperId);else if(!want&&has)m.photoIds=m.photoIds.filter(pid=>pid!==keeperId)}}
async function applyDuplicateBatch(){
 if(duplicateScanBusy||busy||scanLock){toast('هناك عملية أخرى تعمل؛ لم يتم تعديل التكرارات.');return}
 const picked=[...document.querySelectorAll('.dup-keeper-choice:checked')].map(el=>({groupIndex:Number(el.dataset.group),keeperId:String(el.value)}));
 if(!picked.length){toast('اختر نسخة واحدة على الأقل من مجموعة تريد دمجها. لم يتم أي تعديل.');return}
 const plan=[];
 for(const item of picked){
  const group=duplicateModalGroups[item.groupIndex];
  const keeper=group?.items?.find(p=>String(p.id)===item.keeperId&&photos.has(p.id));
  const duplicates=(group?.items||[]).map(p=>photos.get(p.id)).filter(p=>p&&String(p.id)!==item.keeperId);
  if(!group||!keeper||!duplicates.length)continue;
  const albums=duplicateGroupAlbums(group);
  const selected=[...document.querySelectorAll(`.dup-album-target[data-group="${item.groupIndex}"]:checked`)].map(x=>String(x.dataset.album)).filter(Boolean);
  if(albums.length&&!selected.length){toast(`مجموعة ${item.groupIndex+1}: اختر ألبومًا واحدًا على الأقل للحفاظ على ظهور الصورة، أو أزل اختيار النسخة من هذه المجموعة.`);return}
  plan.push({groupIndex:item.groupIndex,group,keeper,duplicates,selected});
 }
 if(!plan.length){toast('لم تعد المجموعات المحددة متاحة. أعد الفحص قبل التعديل.');return}
 const total=plan.reduce((n,x)=>n+x.duplicates.length,0);
 if(!confirm(`تطبيق ${plan.length} قرارًا على ${total} سجل صورة مكرر؟
ستُدمج سجلات OsRa فقط؛ لن تُحذف أي ملفات أصلية من الهاتف. المجموعات غير المختارة ستبقى كما هي.`))return;
 const oldBusy=busy,oldLock=scanLock;busy=true;scanLock=true;let merged=0,failed=0,completedGroups=0;
 modal(`<h2>⏳ تطبيق مراجعة التكرارات</h2><p id="dupBatchProgress">سيتم تنفيذ ${plan.length} مجموعة دون إعادة الفحص بين كل مجموعة.</p><p class="meta">لا تغلق OsRa أثناء الدمج. الملفات الأصلية على الهاتف لا تُحذف.</p>`);
 try{
  for(const item of plan){
   let groupMerged=0;
   for(const dup0 of item.duplicates){
    const dup=photos.get(dup0.id),keep=photos.get(item.keeper.id);
    if(!dup||!keep)continue;
    try{await mergeDuplicateRecords([dup],keep);groupMerged++;merged++}
    catch(err){failed++;console.error('OsRa duplicate batch skipped one failed record',dup?.id,err)}
   }
   if(groupMerged){
    try{await setDuplicateVisibleAlbums(item.keeper.id,item.selected);completedGroups++}
    catch(err){failed++;console.error('OsRa duplicate album membership update failed',item.groupIndex,err)}
   }
   const status=$('#dupBatchProgress');if(status)status.textContent=`اكتملت ${completedGroups} مجموعة حتى الآن • تم دمج ${merged} سجل • تعذر ${failed}. يستمر البرنامج مع المجموعات التالية.`;
  }
  try{await save()}catch(err){failed++;console.error('OsRa duplicate batch final state save failed',err)}
 }catch(err){failed++;console.error('OsRa duplicate batch operation recovered from error',err)}
 finally{busy=oldBusy;scanLock=oldLock;duplicatePendingChoice=null}
 clearDuplicateReviewDraft();
 modal(`<h2>🧾 نتيجة مراجعة التكرارات</h2><p>اكتملت محاولة تنفيذ المجموعات المختارة.</p><div class="card"><p>مجموعات اكتمل تطبيقها: <b>${completedGroups}</b></p><p>سجلات دُمجت: <b>${merged}</b></p><p>سجلات تعذر تنفيذها: <b>${failed}</b></p></div>${failed?'<p class="note">حدث خطأ في بعض السجلات؛ لم يوقف ذلك معالجة المجموعات التالية. راجع النتيجة وأعد الفحص قبل أي قرار جديد.</p>':''}<p class="meta">لم تُحذف ملفات الصور الأصلية من الهاتف. تم تعديل سجلات/عضويات OsRa فقط.</p><div class="actions"><button class="btn primary" data-action="duplicateManager">🔄 إعادة فحص التكرارات</button><button class="btn" data-action="closeModal">إغلاق</button></div>`);
}
async function applyDuplicateChoice(){
 const pending=duplicatePendingChoice;if(!pending)return;
 const sel=[...document.querySelectorAll('.dup-album-target:checked')].map(x=>x.dataset.album).filter(Boolean);
 const group=duplicateModalGroups[pending.groupIndex];
 const keep=group?.items?.find(x=>String(x.id)===String(pending.keeperId));
 const live=group?.items?.map(x=>photos.get(x.id)).filter(Boolean).filter(x=>String(x.id)!==String(pending.keeperId))||[];
 if(!keep||!live.length){toast('المجموعة لم تعد كما ظهرت. أعد المراجعة.');return}
 if(duplicateGroupAlbums(group).length&&!sel.length){toast('اختر ألبومًا واحدًا على الأقل، أو ألغِ العملية.');return}
 if(!confirm(`الاحتفاظ بـ «${keep.name||'الصورة'}» ودمج ${live.length} سجل؟\nلن يُحذف أي أصل من الهاتف.`))return;
 await mergeDuplicateRecords(live,keep);await setDuplicateVisibleAlbums(keep.id,sel);await save();duplicatePendingChoice=null;
 duplicateModalGroups=duplicateModalGroups.map(g=>({...g,items:g.items.filter(x=>photos.has(x.id))})).filter(g=>g.items.length>1);saveDuplicateReviewDraft();
 toast(`تم دمج ${live.length} سجل مع النسخة المختارة دون حذف الأصول الأصلية. لم يُعَد فحص المكتبة من البداية.`);
 duplicateResultsRender({...duplicateReviewInfo,total:duplicateVisiblePhotoIds().length,exactCount:duplicateModalGroups.length,visualCount:0,missingCount:0});
}
async function mergeDuplicateRecords(dups,keep){if(!Array.isArray(dups)||!keep)return;for(const dup of dups){const links=[...photoLocations(keep),...photoLocations(dup)],seen=new Set();keep.sourceLinks=links.filter(l=>{const k=`${l.sourceId}::${l.relPath}`;if(seen.has(k))return false;seen.add(k);return true});syncPhotoPrimary(keep,keep.sourceId,keep.relPath);if(!keep.thumbBlob){const dbThumb=await getThumbBlob(dup.id);if(dbThumb){keep.thumbBlob=dbThumb;keep.thumbVersion=dup.thumbVersion||THUMB_VERSION}}keep.capturedAt=keep.capturedAt||dup.capturedAt;keep.fingerprint=keep.fingerprint||dup.fingerprint;keep.contentKey=keep.contentKey||dup.contentKey;keep.manualAlbum=keep.manualAlbum||dup.manualAlbum;keep.autoAlbum=keep.autoAlbum&&dup.autoAlbum;keep.layoutLocked=keep.layoutLocked||dup.layoutLocked;for(const m of state.memories){if(!Array.isArray(m.photoIds)||!m.photoIds.includes(dup.id))continue;const idx=m.photoIds.indexOf(dup.id);if(m.hidden&&!m.photoIds.includes(keep.id))m.photoIds.splice(Math.max(0,Math.min(idx,m.photoIds.length)),0,keep.id);m.photoIds=m.photoIds.filter((pid,i,a)=>pid!==dup.id&&a.indexOf(pid)===i)}await savePhoto(keep);photos.set(keep.id,keep);photos.delete(dup.id);duplicateSignatureCache.delete(dup.id);await deletePhotoRecord(dup.id)}}
async function mergeDuplicate(duplicateId,keeperId){
 const dup=photos.get(duplicateId),keep=photos.get(keeperId);if(!dup||!keep)return;
 if(!confirm(`دمج السجل الزائد في الصورة المحتفظ بها؟\nلن يُحذف الأصل من الهاتف.`))return;
 await mergeDuplicateRecords([dup],keep);await save();duplicateModalGroups=duplicateModalGroups.map(g=>({...g,items:g.items.filter(x=>photos.has(x.id))})).filter(g=>g.items.length>1);saveDuplicateReviewDraft();
 toast('تم دمج السجلين دون حذف الأصل من الهاتف، ولم يبدأ فحص جديد.');if($('#modal')?.open)duplicateResultsRender({...duplicateReviewInfo,total:duplicateVisiblePhotoIds().length});
}
function dailyAlbumsManager(){const ms=visibleMemories().filter(m=>photoFor(m).length>0),current=state.settings.dailyAlbumIds,checked=current===null?new Set(ms.map(m=>m.id)):new Set(current);modal(`<h2>ألبومات صورة اليوم ✨</h2><p class="note">اختر الألبومات الظاهرة التي تأتي منها صورة اليوم العشوائية. المخفي والمستبعد لا يدخلان.</p><div class="actions"><button class="btn small" data-action="dailySelectAll">☑ تحديد الكل</button><button class="btn small" data-action="dailyClearAll">مسح الكل</button></div><div class="cards" style="margin-top:12px">${ms.length?ms.map(m=>`<label class="card" style="display:block;cursor:pointer"><input class="daily-album-select" type="checkbox" data-memory="${m.id}" ${checked.has(m.id)?'checked':''}> <b>${esc(m.title||'ذكرى بدون اسم')}</b><div class="meta">${photoFor(m).length} صورة</div></label>`).join(''):`<div class="empty">لا توجد ألبومات ظاهرة بها صور بعد.</div>`}</div><div class="actions"><button class="btn primary" data-action="saveDailyAlbums">حفظ الاختيار</button><button class="btn" data-action="closeModal">إلغاء</button></div>`)}
function dailySelectAll(){document.querySelectorAll('.daily-album-select').forEach(x=>x.checked=true)}
function dailyClearAll(){document.querySelectorAll('.daily-album-select').forEach(x=>x.checked=false)}
async function saveDailyAlbums(){const ids=[...document.querySelectorAll('.daily-album-select:checked')].map(x=>x.dataset.memory).filter(Boolean);state.settings.dailyAlbumIds=ids;await save();closeModal();toast(ids.length?`تم تحديد ${ids.length} ألبوم لصورة اليوم.`:'تم تعطيل صورة اليوم حتى تختار ألبومات.');renderNoAnim()}
function romanticHeartTransition(kind='open'){
 const layer=document.createElement('div');layer.className='heart-burst heart-gate '+(kind==='close'?'is-closing':'');
 const left=document.createElement('div'),right=document.createElement('div'),spark=document.createElement('div');left.className='heart-half heart-half-left';right.className='heart-half heart-half-right';left.innerHTML='♥';right.innerHTML='♥';spark.className='heart-spark';spark.textContent='✦';layer.append(left,right,spark);
 // Exactly one full-body figure per transition; alternate between Osama and Rania.
 const which=lastHeartCharacter==='osama'?'rania':'osama';lastHeartCharacter=which;
 if(coupleCharactersAreEnabled()){const person=document.createElement('img');person.className=`heart-transition-person heart-transition-person-${which}`;person.src=OSRA_3D_ASSETS[which];person.alt=which==='osama'?'أسامة':'رانيا';person.addEventListener('error',()=>person.remove(),{once:true});layer.appendChild(person)}
 for(let i=0;i<8;i++){const h=document.createElement('span');h.textContent=['·','♥','✦','·'][i%4];h.className='burst-heart side-'+(i%2?'right':'left');h.style.setProperty('--i',i);h.style.setProperty('--delay',`${i*22}ms`);layer.appendChild(h)}
 document.body.appendChild(layer);setTimeout(()=>layer.remove(),1350);
}

async function chooseBackup(){if(!window.showSaveFilePicker){toast('اختيار مكان ثابت غير مدعوم في هذا المتصفح؛ استخدم Chrome حديث على Android وسيظهر التنزيل العادي كبديل.');return false}try{const h=await window.showSaveFilePicker({suggestedName:`OsRa_Backup_${today()}.json`,types:[{description:'OsRa Backup',accept:{'application/json':['.json']}}],excludeAcceptAllOption:false});const text=JSON.stringify(await backupPayloadForExport(),null,2),w=await h.createWritable();try{await w.write(text);await w.close()}catch(error){await w.abort?.().catch(()=>{});throw error}backupFileHandle=h;backupMeta={lastSavedAt:Date.now(),lastAutoFileAt:Date.now()};await put('library',{key:'backup',handle:h,name:h.name,lastSavedAt:backupMeta.lastSavedAt,lastAutoFileAt:backupMeta.lastAutoFileAt});toast('تم تحديد مكان النسخة وحفظها بنجاح.');renderNoAnim();return true}catch(e){if(e?.name==='AbortError')toast('تم إلغاء اختيار مكان النسخة الاحتياطية.');else{console.error(e);toast('تعذر حفظ النسخة في الملف المحدد.')}return false}}
async function replacePhotoSnapshot(manifest){
 const list=Array.isArray(manifest)?manifest:[],old=new Map(photos),rebuilt=new Map(),keepThumbIds=new Set(list.map(x=>x.id));
 await new Promise((resolve,reject)=>{const tx=db.transaction(['photos','thumbs'],'readwrite'),st=tx.objectStore('photos'),ts=tx.objectStore('thumbs');for(const id of old.keys())if(!keepThumbIds.has(id))ts.delete(id);st.clear();for(const p0 of list){const p=old.get(p0.id)||{},blob=p0.thumb?base64ToBlob(p0.thumb):null,merged={...p0,excluded:false,layoutLocked:!!p0.layoutLocked,thumbBlob:null,thumbVersion:p0.thumbVersion||THUMB_VERSION};merged.sourceLinks=Array.isArray(p0.sourceLinks)?p0.sourceLinks:normalizePhotoLinks(merged);delete merged.thumb;delete merged.thumbBlob;st.put(merged);if(blob)ts.put({id:merged.id,blob,version:merged.thumbVersion});rebuilt.set(merged.id,merged)}tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error||new Error('photo snapshot restore failed'));tx.onabort=()=>reject(tx.error||new Error('photo snapshot restore aborted'))});
 photos=rebuilt;
}
function applyBackupPayload(x){const incoming=x||{},arrayKeys=['memories','events','dreams','verses','prayers','messages','excludedPhotos'],next=structuredClone(state);for(const k of arrayKeys)if(Array.isArray(incoming[k]))next[k]=structuredClone(incoming[k]);if(incoming.settings&&typeof incoming.settings==='object')next.settings={...structuredClone(next.settings||DEFAULT.settings),...structuredClone(incoming.settings)};state=next;normalizeState()}
async function restoreLocalRecovery(){if(!recoveryCandidate)return;if(scanLock){toast('أوقف الفحص الحالي قبل الاسترجاع ثم أعد المحاولة.');return}if(!confirm(`استعادة نسخة الأمان المحلية بتاريخ ${recoveryLabel(recoveryCandidate)}؟\nلن تُحذف الصور الأصلية من الجهاز.`))return;try{clearTimeout(safetyTimer);await clearScanProgress();await snapshotBeforeRestore();const x=structuredClone(recoveryCandidate);applyBackupPayload(x);if(Array.isArray(x.photoManifest))await replacePhotoSnapshot(x.photoManifest);await saveMainExact();await del('library','recoveryNoticeHidden');soundOn=!!state.settings.soundEnabled;recoveryCandidate=null;updateSoundButton();toast('تمت استعادة بيانات OsRa من النسخة المحلية.');renderNoAnim()}catch(e){console.error(e);toast('تعذرت استعادة النسخة المحلية.')}}
async function saveMainExact(){await put('state',{key:'main',value:state})}
async function snapshotBeforeRestore(){await put('state',{key:'preRestoreBackup',value:backupPayload(),savedAt:Date.now()})}
async function writeBackupToHandle(forcePrompt=false){if(!backupFileHandle)return false;try{let q=await backupFileHandle.queryPermission({mode:'readwrite'});if(q!=='granted'&&forcePrompt)q=await backupFileHandle.requestPermission({mode:'readwrite'});if(q!=='granted')return false;const text=JSON.stringify(await backupPayloadForExport(),null,2),w=await backupFileHandle.createWritable();try{await w.write(text);await w.close()}catch(error){await w.abort?.().catch(()=>{});throw error}backupMeta.lastSavedAt=Date.now();backupMeta.lastAutoFileAt=Date.now();await put('library',{key:'backup',handle:backupFileHandle,name:backupFileHandle.name,lastSavedAt:backupMeta.lastSavedAt,lastAutoFileAt:backupMeta.lastAutoFileAt});return true}catch(e){console.warn('file backup failed',e);return false}}
async function backup(){if(window.showSaveFilePicker){if(await writeBackupToHandle(true)){toast('تم تحديث النسخة الاحتياطية في مكانها المحفوظ.');renderNoAnim();return}if(await chooseBackup())return}const payload=await backupPayloadForExport(),a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));a.href=u;a.download='OsRa_Backup_'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);toast('تم تنزيل ملف النسخة الاحتياطية.')}
async function maybeAutoFileBackup(){if(!backupFileHandle)return;const week=7*24*60*60*1000;if(Date.now()-(backupMeta.lastAutoFileAt||0)<week)return;const ok=await writeBackupToHandle(false);if(ok){toast('تم تحديث النسخة الاحتياطية الدورية تلقائيًا.')}else{console.info('Automatic file backup skipped: permission needs user action.')}}
async function restoreSafety(){try{if(scanLock){toast('أوقف الفحص الحالي قبل الاسترجاع ثم أعد المحاولة.');return}const s=await get('state','safetyBackup');if(!s?.value){toast('لا توجد نسخة أمان محلية بعد.');return}if(!confirm('استرجاع آخر نسخة أمان محلية؟\nسيعود OsRa إلى تلك اللحظة، ولن تُحذف الصور الأصلية من الجهاز.'))return;clearTimeout(safetyTimer);await clearScanProgress();const x=s.value;if(x.app!=='OsRa')throw 0;await snapshotBeforeRestore();applyBackupPayload(x);if(Array.isArray(x.photoManifest))await replacePhotoSnapshot(x.photoManifest);await saveMainExact();soundOn=!!state.settings.soundEnabled;updateSoundButton();toast('تم استرجاع نسخة الأمان المحلية بالكامل.');renderNoAnim()}catch(e){console.error(e);toast('تعذر استرجاع نسخة الأمان المحلية.')}}
async function mergeBackupPayload(x){
 x=cleanExternalBackupPayload(x);
 if(scanLock){toast('أوقف الفحص الحالي قبل دمج النسخة الاحتياطية ثم أعد المحاولة.');return}
 if(x?.app!=='OsRa'||!Array.isArray(x.memories))throw new Error('invalid backup');
 await clearScanProgress();await snapshotBeforeRestore();
 const mergeArray=(local,incoming)=>{const map=new Map((local||[]).map(v=>[v.id,v]));for(const v of (incoming||[])){if(v?.id)map.set(v.id,structuredClone(v));}return [...map.values()]};
 state.settings={...state.settings,...(x.settings||{})};
 state.memories=mergeArray(state.memories,x.memories);state.events=mergeArray(state.events,x.events);state.dreams=mergeArray(state.dreams,x.dreams);state.verses=mergeArray(state.verses,x.verses);state.prayers=mergeArray(state.prayers,x.prayers);state.messages=mergeArray(state.messages,x.messages);state.excludedPhotos=mergeArray(state.excludedPhotos,x.excludedPhotos);normalizeState();
 const manifest=Array.isArray(x.photoManifest)?x.photoManifest:[],byContent=new Map(),byFingerprint=new Map();
 for(const p of photos.values()){if(p.contentKey){const a=byContent.get(p.contentKey)||[];a.push(p);byContent.set(p.contentKey,a)}if(p.fingerprint){const a=byFingerprint.get(p.fingerprint)||[];a.push(p);byFingerprint.set(p.fingerprint,a)}}
 const idRemap=new Map();
 for(const p0 of manifest){
  let target=photos.get(p0.id)||null;
  if(target&&p0.contentKey&&target.contentKey&&target.contentKey!==p0.contentKey)target=null;
  if(!target&&p0.contentKey){const c=byContent.get(p0.contentKey)||[];target=c.length?pickCanonicalPhoto(c):null}
  if(!target&&p0.fingerprint){const c=(byFingerprint.get(p0.fingerprint)||[]);if(c.length===1)target=c[0]}
  let finalId=target?.id||p0.id;
  if(!target&&photos.has(finalId)){finalId=id('ph')}
  const old=target||{};
  const importedThumb=base64ToBlob(p0.thumb);
  const merged={...p0,...old,id:finalId,excluded:false,layoutLocked:!!(old.layoutLocked||p0.layoutLocked),thumbBlob:old.thumbBlob||importedThumb||p0.thumbBlob||null,thumbVersion:old.thumbVersion||p0.thumbVersion||THUMB_VERSION,name:old.name||p0.name||'',album:old.album||p0.album||'',manualAlbum:!!(old.manualAlbum||p0.manualAlbum),autoAlbum:old.autoAlbum===undefined?(p0.autoAlbum!==false):old.autoAlbum,addedAt:old.addedAt||p0.addedAt||Date.now(),capturedAt:old.capturedAt||p0.capturedAt||'',contentKey:old.contentKey||p0.contentKey||'',fingerprint:old.fingerprint||p0.fingerprint||'',sourceId:old.sourceId||p0.sourceId||'',relPath:old.relPath||p0.relPath||''};
  const links=[...photoLocations(old),...(Array.isArray(p0.sourceLinks)?p0.sourceLinks:normalizePhotoLinks(p0))],seen=new Set();merged.sourceLinks=links.filter(l=>{const k=`${l.sourceId}::${l.relPath}`;if(!l.sourceId||!l.relPath||seen.has(k))return false;seen.add(k);return true});if(!merged.sourceLinks.length)merged.sourceLinks=normalizePhotoLinks(merged);syncPhotoPrimary(merged,merged.sourceId,merged.relPath);delete merged.thumb;
  photos.set(finalId,merged);await savePhoto(merged);idRemap.set(p0.id,finalId);
  if(merged.contentKey){const a=byContent.get(merged.contentKey)||[];if(!a.some(p=>p.id===finalId))a.push(merged);byContent.set(merged.contentKey,a)}
  if(merged.fingerprint){const a=byFingerprint.get(merged.fingerprint)||[];if(!a.some(p=>p.id===finalId))a.push(merged);byFingerprint.set(merged.fingerprint,a)}
 }
 if(idRemap.size){for(const m of state.memories){if(!Array.isArray(m.photoIds))continue;m.photoIds=[...new Set(m.photoIds.map(pid=>idRemap.get(pid)||pid))]}}
 normalizeState();await saveMainExact();toast('تم دمج النسخة الاحتياطية مع حفظ الذكريات والألبومات والمعاينات. اربط/أضف مجلدات الصور ثم استخدم «ربط الأصول في كل المجلدات» لبحث الأصول داخل المجلدات المسموح بها دون إضافة صور جديدة.');renderNoAnim();
}
function cleanExternalBackupPayload(payload){
 if(!payload||typeof payload!=='object')throw new Error('invalid backup');
 const clean=structuredClone(payload);clean.photoLinksOmitted=true;
 if(Array.isArray(clean.memories))clean.memories=clean.memories.map(memory=>{if(!memory||typeof memory!=='object')return memory;const item={...memory};delete item.linkSourceId;delete item.linkFolderPath;delete item.linkFolders;return item;});
 if(Array.isArray(clean.photoManifest))clean.photoManifest=clean.photoManifest.map(photo=>{if(!photo||typeof photo!=='object')return photo;const item={...photo};delete item.sourceId;delete item.sourceLinks;delete item.relPath;delete item.contentKey;delete item.fingerprint;return item;});
 if(Array.isArray(clean.excludedPhotos))clean.excludedPhotos=clean.excludedPhotos.map(photo=>{if(!photo||typeof photo!=='object')return photo;const item={...photo};delete item.sourceLinks;delete item.directFile;delete item.fileHandle;return item;});
 return clean;
}
function restoreMerge(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const f=i.files?.[0];if(!f)return;const x=cleanExternalBackupPayload(JSON.parse(await f.text()));const stamp=x.exportedAt?new Date(x.exportedAt):null;const when=stamp&&!isNaN(stamp)?stamp.toLocaleString('ar-EG'):'وقت غير معروف';const n=Array.isArray(x.photoManifest)?x.photoManifest.length:0;if(!confirm(`دمج نسخة OsRa المحفوظة في:
${when}

سيتم الاحتفاظ بكل ما هو موجود على هذا الجهاز، وإضافة/تحديث بيانات النسخة فقط.
سجلات الصور: ${n}

لن تُحذف الصور الأصلية من الجهاز.`))return;await mergeBackupPayload(x)}catch(e){console.error(e);toast('ملف النسخة الاحتياطية غير صالح أو تالف.')}};i.click()}
function restore(){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const f=i.files?.[0];if(!f)return;const x=cleanExternalBackupPayload(JSON.parse(await f.text()));if(x.app!=='OsRa'||!Array.isArray(x.memories))throw 0;const stamp=x.exportedAt?new Date(x.exportedAt):null;const when=stamp&&!isNaN(stamp)?stamp.toLocaleString('ar-EG'):'وقت غير معروف';const photoCount=Array.isArray(x.photoManifest)?x.photoManifest.length:0;if(!confirm(`استرجاع نسخة OsRa المحفوظة في:\n${when}

الذكريات: ${x.memories.length}
سجلات الصور في تلك اللحظة: ${photoCount}

سيتم إعادة OsRa إلى هذه اللحظة فقط. سجلات الصور التي أُضيفت بعد النسخة ستختفي من فهرس OsRa، لكن الصور الأصلية نفسها لن تُحذف من الجهاز.
ستُحفظ نسخة أمان من الحالة الحالية قبل الاسترجاع.`))return;if(scanLock){toast('أوقف الفحص الحالي قبل الاسترجاع ثم أعد المحاولة.');return}clearTimeout(safetyTimer);await clearScanProgress();await snapshotBeforeRestore();applyBackupPayload(x);if(Array.isArray(x.photoManifest))await replacePhotoSnapshot(x.photoManifest);await saveMainExact();soundOn=!!state.settings.soundEnabled;updateSoundButton();selectedMemories.clear();selectedPhotos.clear();toast(`تم الاسترجاع كما كان في ${when}، وتم الحفاظ على ترتيب الألبومات. على الهاتف الآخر اربط مجلد الصور أو مصدر HQ من الإعدادات.`);renderNoAnim()}catch(e){console.error(e);toast('ملف النسخة الاحتياطية غير صالح أو تالف.')}};i.click()}
async function diagnostic(){const secure=!!isSecureContext,picker=!!window.showDirectoryPicker;let activePerm='لا يوجد مجلد';const active=activeSource();if(active)try{activePerm=await active.handle.queryPermission({mode:'read'})}catch{}const e=await navigator.storage?.estimate?.();const rows=sources.map((x,i)=>{const cp=scanProgresses[x.id];return `<div class="card"><b>${i===0?'⭐ ':''}${esc(sourceLabel(x))}</b><div class="meta">${i===0?'المكتبة الأساسية':'مكتبة مصدر'}${sourceMergeLabel(x)}${cp?.status==='done'?' • آخر فحص مكتمل':''}${cp?.status==='paused'?' • فحص متوقف':''}</div><div class="actions"><button class="btn small" data-action="activateSource" data-id="${x.id}">تحديد</button><button class="btn small" data-action="grantSourcePermission" data-id="${x.id}">منح الإذن</button><button class="btn small" data-action="scanSource" data-id="${x.id}">↻ فحص هذا المجلد</button></div></div>`}).join('');modal(`<h2>تشخيص OsRa</h2><div class="cards"><div class="card">HTTPS/secure: <b>${secure?'نعم':'لا'}</b></div><div class="card">اختيار المجلد: <b>${picker?'متاح':'غير متاح'}</b></div><div class="card">المصادر المرتبطة: <b>${sources.length}</b></div><div class="card">المصدر النشط: <b>${esc(sourceLabel(active))}</b></div><div class="card">إذن المصدر النشط: <b>${esc(activePerm)}</b></div>${rows||'<div class="empty">لا توجد مكتبات مرتبطة.</div>'}<div class="card">الصور داخل الألبومات الظاهرة: <b>${visiblePhotoCount()}</b></div><div class="card">سجلات الصور الكلية: <b>${allPhotos().length}</b></div><div class="card">الذكريات الظاهرة: <b>${visibleMemories().length}</b></div><div class="card">الذكريات المخفية: <b>${state.memories.length-visibleMemories().length}</b></div><div class="card">التخزين المستخدم: <b>${e?.usage?Math.round(e.usage/1024/1024)+' MB':'غير معروف'}</b></div><div class="actions">${active?`<button class="btn" data-action="grantPermission">منح إذن المصدر النشط</button>`:''}<button class="btn primary" data-action="folder">＋ إضافة مجلد / ألبوم</button></div></div>`)}
function paperSound(duration=720){if(!soundOn)return;try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const dur=Math.max(.32,Math.min(1.05,Number(duration)/1000)),sr=audioCtx.sampleRate,len=Math.floor(sr*dur),buf=audioCtx.createBuffer(1,len,sr),data=buf.getChannelData(0);for(let i=0;i<len;i++){const x=i/len,a=Math.min(1,x/.11),r=Math.max(0,1-(x-.54)/.46),s=Math.sin(Math.PI*Math.min(1,x/.82));data[i]=(Math.random()*2-1)*(0.026+0.17*a*r*s)}const src=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();src.buffer=buf;filter.type='bandpass';filter.frequency.setValueAtTime(1500,audioCtx.currentTime);filter.frequency.exponentialRampToValueAtTime(3600,audioCtx.currentTime+dur*.56);filter.frequency.exponentialRampToValueAtTime(2000,audioCtx.currentTime+dur);filter.Q.value=.65;gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.05,audioCtx.currentTime+dur*.12);gain.gain.exponentialRampToValueAtTime(.16,audioCtx.currentTime+dur*.48);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+dur*.98);src.connect(filter).connect(gain).connect(audioCtx.destination);src.start();src.stop(audioCtx.currentTime+dur+.02)}catch{}}
async function setSound(){soundOn=!soundOn;state.settings.soundEnabled=soundOn;await save();updateSoundButton();if(soundOn)paperSound()}
$('#nav')?.addEventListener('click',e=>{const b=e.target.closest('[data-section]');if(b)go(b.dataset.section)});
document.addEventListener('change',e=>{const x=e.target.closest('.photo-select');if(x){if(x.checked)selectedPhotos.add(x.dataset.photo);else selectedPhotos.delete(x.dataset.photo);if(!dragSelectMode||!dragSelecting)rerenderCurrentMemory();return}const m=e.target.closest('.memory-select');if(m){const mid=m.dataset.memory;if(m.checked)selectedMemories.add(mid);else selectedMemories.delete(mid);renderNoAnim(true);return}if(e.target.matches('.source-batch-extra-choice')){if(e.target.checked)sourceBatchSelectedExtraIds.add(e.target.dataset.sourceBatchExtra);else sourceBatchSelectedExtraIds.delete(e.target.dataset.sourceBatchExtra);syncSourceBatchExtraSelection();return}if(e.target.matches('.dup-keeper-choice,.dup-album-target'))saveDuplicateReviewDraft()});document.addEventListener('pointerdown',e=>{
 if(!dragSelectMode||e.pointerType==='mouse'&&e.button!==0)return;
 const item=e.target.closest('.photo-item');if(!item||e.target.closest('.photo-check'))return;
 const cb=item.querySelector('.photo-select');if(!cb?.dataset.photo)return;
 clearDragLongPress();dragPointerId=e.pointerId;dragLastX=e.clientX;dragLastY=e.clientY;dragPending=true;dragPendingPhoto=cb.dataset.photo;dragPendingItem=item;dragPendingX=e.clientX;dragPendingY=e.clientY;
 dragLongPressTimer=setTimeout(()=>{if(!dragPending||dragPendingPhoto!==cb.dataset.photo)return;dragPending=false;dragSelecting=true;dragSelectValue=!selectedPhotos.has(cb.dataset.photo);dragVisited.clear();dragVisited.add(cb.dataset.photo);if(dragSelectValue)selectedPhotos.add(cb.dataset.photo);else selectedPhotos.delete(cb.dataset.photo);cb.checked=selectedPhotos.has(cb.dataset.photo);item.setPointerCapture?.(e.pointerId);updateDragAutoScroll(e.clientX,e.clientY)},400);
},{passive:true});
document.addEventListener('pointermove',e=>{
 if(!dragSelectMode||e.pointerId!==dragPointerId)return;
 const dx=e.clientX-dragPendingX,dy=e.clientY-dragPendingY;
 if(dragPending&&Math.hypot(dx,dy)>12){clearDragLongPress();dragPointerId=null;return}
 if(!dragSelecting)return;e.preventDefault();dragLastX=e.clientX;dragLastY=e.clientY;dragSelectAtPoint(e.clientX,e.clientY);updateDragAutoScroll(e.clientX,e.clientY)
},{passive:false});
document.addEventListener('pointerup',e=>{
 if(!dragSelectMode||e.pointerId!==dragPointerId)return;
 const pending=dragPending,item=dragPendingItem;clearDragLongPress();
 if(dragSelecting){dragSelecting=false;dragPointerId=null;clearDragAutoScroll();dragVisited.clear();toast(`تم تحديد ${selectedPhotos.size} صورة.`);return}
 dragPointerId=null;if(pending&&item&&!e.target.closest('.photo-check')){quickTapSelect(item);quickTapHandledUntil=Date.now()+450}
},{passive:true});
document.addEventListener('pointercancel',e=>{if(e.pointerId!==dragPointerId)return;clearDragLongPress();dragSelecting=false;dragPointerId=null;clearDragAutoScroll();dragVisited.clear()},{passive:true});

document.addEventListener('change',e=>{const t=e.target;if(t?.matches?.('.hq-album-select')){const r=document.querySelector('input[name="hqScope"][value="selected"]');if(r)r.checked=true}});
document.addEventListener('click',async e=>{if(dragSelectMode&&quickTapHandledUntil>Date.now()&&e.target.closest('.photo-item')&&!e.target.closest('.photo-check')){e.preventDefault();e.stopPropagation();return}const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action,i=b.dataset.id;try{
 if(a==='searchResult'){const type=b.dataset.type,rid=b.dataset.id,q=b.dataset.query||searchState.query||'';closeModal();searchState={query:q,messageId:type==='message'?rid:'',fromSection:'home'};if(type==='memory'){searchState.messageId='';section='memories';renderNoAnim();setTimeout(()=>{const mm=state.memories.find(x=>x.id===rid);if(mm){currentMemoryId=mm.id;$('#currentPage').innerHTML=pageMemory(mm);hydrate()}},20)}else if(type==='message'){section='messages';renderNoAnim();setTimeout(()=>{const el=document.getElementById('message-card-'+rid);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.remove('search-focus-pulse');void el.offsetWidth;el.classList.add('search-focus-pulse')}},40)}else go(type==='dream'?'dreams':'spiritual');return}
 if(a==='go')go(b.dataset.section);else if(a==='addSurpriseMessage')surpriseMessageForm();else if(a==='editSurpriseMessage')surpriseMessageForm(Number(i));else if(a==='saveSurpriseMessage')await saveSurpriseMessage(i);else if(a==='editBuiltinSurpriseMessage')surpriseBuiltinMessageForm(i);else if(a==='saveBuiltinSurpriseMessage')await saveBuiltinSurpriseMessage(i);else if(a==='deleteSurpriseMessage')await deleteSurpriseMessage(i);else if(a==='folder')await chooseFolder();else if(a==='pickAlbumLinkSource')await pickAlbumLinkSource(i);else if(a==='chooseManualLinkSource')await pickAlbumLinkSource(i);else if(a==='retryManualLink')openQuickLinkSourceChooser(i,b.dataset.photoId||null,b.dataset.origin||'album');else if(a==='quickLinkMissingPhoto')quickLinkMissingPhoto(i);else if(a==='quickLinkMissingPhotoFromAlbum')openQuickLinkSourceChooser(b.dataset.memoryId,i,'album');else if(a==='quickVisualMissingPhoto')quickVisualMissingPhoto(i);else if(a==='quickLinkMissingPhotoAlbum')openQuickLinkSourceChooser(i,b.dataset.photoId||null,'report');else if(a==='quickLinkFromSource')await quickLinkFromSource(i,b.dataset.sourceId,b.dataset.photoId||null,b.dataset.origin||'album');else if(a==='pickNewQuickLinkSource')await linkSourceAutoAlbum(b.dataset.photoId||null,null);else if(a==='cancelManualLink'){if(manualLinkSession)manualLinkSession.cancelled=true;closeModal();toast('تم إلغاء فحص المصدر دون حفظه.')}else if(a==='finishManualSources')await finishManualSources();else if(a==='albumLinkFinalReport')showAlbumLinkFinalReport(i);else if(a==='startVisualFallback'){if(visualLinkSession?.albumId===i)await openVisualFallbackChooser();else await openVisualFallbackForAlbum(i,b.dataset.exhausted==='1'?'manual-exhausted':'album')}else if(a==='visualAddRoot')await visualAddRoot();else if(a==='visualCancelRoot')visualCancelRoot(i);else if(a==='visualRun')await runVisualFallback();else if(a==='applyVisualLinks')await applyVisualLinks();else if(a==='visualCancel')visualCancelFallback();else if(a==='activateSource'){const x=sources.find(x=>x.id===b.dataset.id);if(x){await setActiveSource(x);renderNoAnim();toast(`تم تحديد «${sourceLabel(x)}».`)}}else if(a==='scanSource'){const x=sources.find(x=>x.id===b.dataset.id);if(x){await setActiveSource(x);await scan(x.handle,false,{source:x})}}else if(a==='resumeSource'){const x=sources.find(x=>x.id===b.dataset.id);if(x){await setActiveSource(x);await scan(x.handle,false,{source:x,resume:true})}}else if(a==='grantSourcePermission'){const x=sources.find(x=>x.id===b.dataset.id);if(x){permissionDeniedCache.delete(x.id);const ok=await ensureSourcePermission(x,true);toast(ok?'تم منح إذن هذا المجلد.':'لم يتم منح الإذن.')}}else if(a==='grantPermission'){const ok=await permission();toast(ok?'تم منح إذن قراءة المجلد المحدد.':'لم يتم منح الإذن.');await diagnostic()}else if(a==='mergeFolder')await addPendingFolder('merge');else if(a==='separateFolder')await addPendingFolder('separate');else if(a==='cancelFolderChoice'){pendingFolderRoot=null;pendingFolderMatch=null;pendingFolderName='';closeModal()}else if(a==='birthdayRania'){if(isBirthdayRaniaToday())birthdayRaniaGreeting();else toast('رسالة عيد الميلاد تظهر في يوم عيد ميلاد رانيا فقط.')}else if(a==='countdown')countdownForm();else if(a==='editCountdown')editCountdown(i);else if(a==='saveCountdown')await saveCountdown(i);else if(a==='deleteCountdown')await deleteCountdown(i);else if(a==='toggleCountdownCelebrate')await toggleCountdownCelebrate(i);else if(a==='scan')await scan();else if(a==='linkAllSources')await restoreAllPhotoLinks();else if(a==='matchAlbumsByName')await matchAlbumsByName(true,true);else if(a==='confirmAlbumReviews')await confirmAlbumReviews();else if(a==='hideScanProgressCard'){state.settings.hideScanProgressCard=true;await save();renderNoAnim();toast('تم إخفاء قائمة استمرار الفحص دون حذف التقدم المحفوظ.')}else if(a==='showScanProgressCard'){state.settings.hideScanProgressCard=false;await save();renderNoAnim();toast('تم إظهار قائمة متابعة الفحص.')}else if(a==='linkReport'){if(lastLinkReport)linkReportModal(lastLinkReport);else toast('لا يوجد تقرير ربط محفوظ بعد.');}else if(a==='stopScan')await stopScan();else if(a==='cancelScan')await cancelScan();else if(a==='resumeScan')await scan(libraryHandle,false,{resume:true,source:activeSource()});else if(a==='scanFresh')await scan(libraryHandle,false,{fresh:true,source:activeSource()});else if(a==='retrySkippedScan')await retrySkippedScan(i||activeSourceId);else if(a==='albumPrev'){turnAlbumPage(-1)}else if(a==='albumNext'){turnAlbumPage(1)}else if(a==='toggleAlbumMiniView'){toggleAlbumMiniView()}else if(a==='search'){pageMemories.q=$('#searchMem').value;albumBookIndex=0;renderNoAnim()}else if(a==='addMemory')addMemory();else if(a==='newAlbum')newAlbum();else if(a==='saveAlbum')await saveAlbum();else if(a==='memory'){const m=state.memories.find(x=>x.id===i);if(m){currentMemoryId=m.id;section='memories';romanticHeartTransition('open');$('#currentPage').innerHTML=pageMemory(m);hydrate();setNav()}}else if(a==='shareMemory')await shareMemory(i);else if(a==='hideMemory')await hideMemory(i);else if(a==='unhideMemory')await unhideMemory(i);else if(a==='hiddenMemories')hiddenMemories();else if(a==='dailyAlbums')dailyAlbumsManager();else if(a==='dailySelectAll')dailySelectAll();else if(a==='dailyClearAll')dailyClearAll();else if(a==='saveDailyAlbums')await saveDailyAlbums();else if(a==='selectAllMemories')selectAllMemories();else if(a==='clearMemorySelection')clearMemorySelection();else if(a==='commitMemoryOrder')await commitMemoryOrder();else if(a==='orderManual')await orderManual();else if(a==='orderDetails')await orderDetails();else if(a==='orderLinked')await orderLinked();else if(a==='moveMemoryUp')await moveMemory(i,-1);else if(a==='moveMemoryDown')await moveMemory(i,1);else if(a==='hideSelectedMemories')await hideSelectedMemories();else if(a==='mergeSelectedMemories')await mergeSelectedMemories();else if(a==='backMemories'){currentMemoryId=null;selectedPhotos.clear();dragSelectMode=false;dragSelecting=false;clearDragAutoScroll();clearDragLongPress();dragVisited.clear();romanticHeartTransition('close');renderNoAnim()}else if(a==='editMemory')editMemory(i);else if(a==='saveMemory')await saveMemory(i);else if(a==='photo')await openPhoto(i);else if(a==='selectAllPhotos')selectAllPhotos();else if(a==='toggleDragSelect')toggleDragSelect();else if(a==='commitPhotoOrder')await commitPhotoOrder();else if(a==='clearPhotoSelection')clearPhotoSelection();else if(a==='removeFromAlbum')await removeFromAlbum();else if(a==='moveSelected')moveSelected();else if(a==='moveToAlbum')await moveToAlbum(i);else if(a==='createAlbumAndMove')createAlbumAndMove();else if(a==='saveAlbumMove')await saveAlbumMove(b.dataset.from,JSON.parse(b.dataset.ids||'[]'));else if(a==='excludeSelected')await excludeSelected();else if(a==='movePhotoUp')await reorderPhoto(i,-1);else if(a==='movePhotoDown')await reorderPhoto(i,1);else if(a==='restoreExcluded')confirmRestoreExcludedStep1();else if(a==='restoreExcludedWarningContinue')confirmRestoreExcludedStep2();else if(a==='restoreExcludedConfirmFinal')await restoreExcluded(true);else if(a==='toggleSurpriseMessagesList'){showSurpriseMessagesList=!showSurpriseMessagesList;renderNoAnim();}else if(a==='toggleSurpriseMethodsList'){showSurpriseMethodsList=!showSurpriseMethodsList;renderNoAnim();}else if(a==='toggleSurpriseHistoryList'){showSurpriseHistoryList=!showSurpriseHistoryList;renderNoAnim();}else if(a==='deleteSurpriseHistoryItem')await deleteSurpriseHistoryItem(i);else if(a==='clearSurpriseHistory')await clearSurpriseHistory();else if(a==='toggleCouple')await toggleCoupleCharacters();else if(a==='toggleMascotParade')await toggleMascotParade();else if(a==='toggleBootRibbon')await toggleBootRibbon();else if(a==='toggleHighResBrand')await toggleHighResBrand();else if(a==='linkSourceAutoAlbum')await linkSourceAutoAlbum(b.dataset.photoId||null,b.dataset.sourceId||null);else if(a==='linkSourceBatchAutoAlbums')await linkSourceBatchAutoAlbums();else if(a==='cancelSourceBatch')cancelSourceBatch();else if(a==='confirmSourceBatchMatches')await confirmSourceBatchMatches();else if(a==='reviewSourceBatchExtras')await openSourceBatchExtrasReview();else if(a==='returnSourceBatchMatches')await openSourceBatchMatchReview();else if(a==='sourceBatchPagePrev')sourceBatchPageMove(-1);else if(a==='sourceBatchPageNext')sourceBatchPageMove(1);else if(a==='sourceBatchSelectPage')sourceBatchSelectCurrentPage();else if(a==='sourceBatchClearSelection')sourceBatchClearSelection();else if(a==='ignoreSourceBatchExtras')ignoreSourceBatchExtras();else if(a==='discardSourceBatch')discardSourceBatch();else if(a==='sourceBatchCreateAlbum')sourceBatchCreateAlbum();else if(a==='sourceBatchExistingAlbum')sourceBatchExistingAlbum();else if(a==='sourceBatchSaveNewAlbum')await sourceBatchSaveNewAlbum();else if(a==='sourceBatchImportToAlbum')await sourceBatchImportToAlbum(i);else if(a==='confirmAutoSourceAlbum')await confirmAutoSourceAlbum(i);else if(a==='calendarDay'){calendarDate=b.dataset.date;calendarCursor=new Date(calendarDate+'T00:00:00');calendarCursor.setDate(1);renderNoAnim()}else if(a==='calendarPrev'){calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()-1,1);renderNoAnim()}else if(a==='calendarNext'){calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,1);renderNoAnim()}else if(a==='dream')dreamForm();else if(a==='editDream')dreamForm(state.dreams.find(x=>x.id===i));else if(a==='saveDream')await saveDream(i);else if(a==='verse')verseForm();else if(a==='saveVerse')await saveVerse();else if(a==='favVerse'){const x=state.verses.find(v=>v.id===i);if(x){x.favorite=!x.favorite;await save();renderNoAnim()}}else if(a==='delVerse'){state.verses=state.verses.filter(v=>v.id!==i);await save();renderNoAnim()}else if(a==='prayer')prayerForm();else if(a==='editPrayer')editPrayer(i);else if(a==='deletePrayer')await deletePrayer(i);else if(a==='savePrayer')await savePrayer(i);else if(a==='togglePrayer'){const x=state.prayers.find(v=>v.id===i);if(x){x.done=!x.done;await save();renderNoAnim()}}else if(a==='message')msgForm();else if(a==='editMessage'){const mm=state.messages.find(v=>v.id===i);if(mm)msgForm(mm)}else if(a==='saveMessage')await saveMessage(i);else if(a==='messagesSortDesc'){state.settings.messagesOrder='desc';await save();renderNoAnim()}else if(a==='messagesSortAsc'){state.settings.messagesOrder='asc';await save();renderNoAnim()}else if(a==='toggleMessage'){const x=state.messages.find(v=>v.id===i);if(x){x.starred=!x.starred;await save();renderNoAnim()}}else if(a==='delMessage'){state.messages=state.messages.filter(v=>v.id!==i);await save();renderNoAnim()}else if(a==='event')eventForm();else if(a==='saveEvent')await saveEvent();else if(a==='settingsSave')await saveSettings();else if(a==='driveConfigure')osraDriveConfigure();else if(a==='driveSaveConfig')osraDriveSaveConfig();else if(a==='driveChooseAccount')await osraDriveChooseAccountOnly();else if(a==='driveConnect')await osraDriveConnect();else if(a==='driveSyncNow')await osraDriveSyncNow();else if(a==='driveDisconnect'){osraDriveToken='';osraDriveTokenClient=null;osraDriveAccountEmail='';const accountEl=document.getElementById('osraDriveAccount');if(accountEl)accountEl.textContent='سيُطلب منك اختياره عند الاتصال';osraDriveSetStatus('تم فصل رمز الاتصال من الذاكرة.');toast('تم فصل اتصال Drive من هذه الجلسة.')}else if(a==='chooseBackup')await chooseBackup();else if(a==='backup')await backup();else if(a==='buildHQSource'){hqSelectionModal(false)}else if(a==='hqZip'){hqBackupZip()}else if(a==='hqStartBuild'){await startHQBuildFromModal()}else if(a==='hqSelectAllAlbums'){document.querySelectorAll('.hq-album-select').forEach(x=>x.checked=true);const r=document.querySelector('input[name="hqScope"][value="selected"]');if(r)r.checked=true}else if(a==='hqClearAlbums'){document.querySelectorAll('.hq-album-select').forEach(x=>x.checked=false);const r=document.querySelector('input[name="hqScope"][value="selected"]');if(r)r.checked=true}else if(a==='resumeHQBuild'){await resumeHQBuild()}else if(a==='retryHQSkipped'){await retryHQSkipped()}else if(a==='stopHQBuild'){await stopHQBuild()}else if(a==='discardHQBuild'){await discardHQBuild()}else if(a==='linkHQSource'){await linkHQSource()}else if(a==='clearHQSource'){clearHQSource()}else if(a==='closeHQProgress'){closeHQProgress()}else if(a==='restore')restore();else if(a==='restoreMerge')restoreMerge();else if(a==='restoreLocalRecovery')await restoreLocalRecovery();else if(a==='hideRecoveryNotice'){recoveryNoticeHidden=true;recoveryCandidate=null;await put('library',{key:'recoveryNoticeHidden',value:true});renderNoAnim();toast('تم إخفاء تنبيه نسخة الأمان. يمكنك الاستعادة يدويًا من الإعدادات.')} else if(a==='restoreSafety')await restoreSafety();else if(a==='diag')await diagnostic();else if(a==='duplicateManager')duplicateManager();else if(a==='cancelDuplicateScan')cancelDuplicateScan();else if(a==='chooseDuplicateKeeper')duplicateChoiceModal(Number(b.dataset.group),b.dataset.keeper);else if(a==='applyDuplicateBatch')await applyDuplicateBatch();else if(a==='applyDuplicateChoice')await applyDuplicateChoice();else if(a==='mergeDuplicate')await mergeDuplicate(b.dataset.id,b.dataset.keeper);else if(a==='closeModal')closeModal();
 }catch(err){console.error(err);toast('حدث خطأ. استخدم التشخيص إذا استمر.')}});
$('#modalClose')?.addEventListener('click',closeModal);$('#lbClose')?.addEventListener('click',closeLB);$('#lbPrev')?.addEventListener('click',async()=>{if(lb.i>0)await playLbFlip(lb.i-1,-1)});$('#lbNext')?.addEventListener('click',async()=>{if(lb.i<lb.ids.length-1)await playLbFlip(lb.i+1,1)});$('#lbPlay')?.addEventListener('click',toggleSlideshow);document.addEventListener('click',async e=>{const b=e.target.closest('[data-lb-index]');if(!b)return;const n=Number(b.dataset.lbIndex);if(!Number.isInteger(n)||n<0||n>=lb.ids.length)return;if(n===lb.i)return;await playLbFlip(n,n<lb.i?-1:1)});
const lbImage=$('#lbImage');
lbImage?.addEventListener('touchstart',e=>{const ts=e.touches;if(ts.length===2){e.preventDefault();const dx=ts[0].clientX-ts[1].clientX,dy=ts[0].clientY-ts[1].clientY;lb.pinchStart=Math.hypot(dx,dy);lb.pinchBase=lb.zoom;lb.dragX=null;lb.dragY=null}else if(ts.length===1&&lb.zoom>1){lb.dragX=ts[0].clientX;lb.dragY=ts[0].clientY;lb.dragPanX=lb.panX;lb.dragPanY=lb.panY}}, {passive:false});
lbImage?.addEventListener('touchmove',e=>{const ts=e.touches;if(ts.length===2&&lb.pinchStart>0){e.preventDefault();const dx=ts[0].clientX-ts[1].clientX,dy=ts[0].clientY-ts[1].clientY;setLbZoom(lb.pinchBase*(Math.hypot(dx,dy)/lb.pinchStart))}else if(ts.length===1&&lb.zoom>1&&lb.dragX!==null){e.preventDefault();lb.panX=lb.dragPanX+(ts[0].clientX-lb.dragX);lb.panY=lb.dragPanY+(ts[0].clientY-lb.dragY);applyLbZoom()}}, {passive:false});
lbImage?.addEventListener('touchend',e=>{const now=Date.now();if(e.touches.length===0){lb.pinchStart=0;lb.dragX=null;lb.dragY=null;const touch=e.changedTouches[0];if(touch){const moved=Math.hypot((touch.clientX-(lb.lastTapX||touch.clientX)),(touch.clientY-(lb.lastTapY||touch.clientY)));if(now-lb.lastTap<320&&moved<28){setLbZoom(lb.zoom>1?1:2);lb.lastTap=0}else{lb.lastTap=now;lb.lastTapX=touch.clientX;lb.lastTapY=touch.clientY}}}}, {passive:false});
lbImage?.addEventListener('dblclick',()=>setLbZoom(lb.zoom>1?1:2));
$('#lbZoomIn')?.addEventListener('click',zoomIn);$('#lbZoomOut')?.addEventListener('click',zoomOut);$('#lbZoomReset')?.addEventListener('click',resetLbZoom);$('#lightbox')?.addEventListener('close',()=>{cleanupLbFlip();resetLbZoom();lb.loadToken++;if(lb.url)URL.revokeObjectURL(lb.url);if(lb.thumbUrl)URL.revokeObjectURL(lb.thumbUrl);lb.url=null;lb.thumbUrl=null;});
$('#lightbox')?.addEventListener('touchstart',e=>{if(lb.zoom>1)return;const t=e.changedTouches[0];lb.touchX=t.clientX;lb.touchY=t.clientY},{passive:true});$('#lightbox')?.addEventListener('touchend',async e=>{if(lb.zoom>1)return;const t=e.changedTouches[0];if(lb.touchX==null)return;const dx=t.clientX-lb.touchX,dy=t.clientY-(lb.touchY||t.clientY);lb.touchX=null;lb.touchY=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.15){if(dx<0&&lb.i<lb.ids.length-1){await playLbFlip(lb.i+1,1)}else if(dx>0&&lb.i>0){await playLbFlip(lb.i-1,-1)}}},{passive:true});
$('#book')?.addEventListener('touchstart',e=>{const t=e.changedTouches[0];$('#book').dataset.x=t.clientX;$('#book').dataset.y=t.clientY;$('#book').dataset.albumSwipe=!!e.target.closest('.album-book-stage')},{passive:true});$('#book')?.addEventListener('touchend',e=>{const t=e.changedTouches[0],x=+( $('#book').dataset.x||t.clientX),y=+( $('#book').dataset.y||t.clientY),dx=t.clientX-x,dy=t.clientY-y,isAlbum=$('#book').dataset.albumSwipe==='true';$('#book').dataset.albumSwipe='';if(isAlbum){if(Math.abs(dx)>52&&Math.abs(dx)>Math.abs(dy)*1.15){turnAlbumPage(dx<0?1:-1)}return}if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.2){const order=['home','memories','calendar','story','dreams','spiritual','messages','settings','about'],j=order.indexOf(section)+(dx<0?1:-1);if(j>=0&&j<order.length)navigate(order[j],dx<0?1:-1)}},{passive:true});
$('#searchBtn')?.addEventListener('click',()=>modal(`<h2>بحث في OsRa</h2><div class="field"><label>كلمة البحث</label><input id="globalQ"></div><button class="btn primary" id="runGlobal">بحث</button><div id="globalOut" style="margin-top:12px"></div>`));

document.addEventListener('click',e=>{if(e.target.id==='runGlobal'){
 const raw=($('#globalQ').value||'').trim(),q=raw.toLocaleLowerCase();searchState={query:raw,messageId:'',fromSection:section};const o=[];if(!q){$('#globalOut').innerHTML='<div class="empty">اكتب كلمة للبحث.</div>';return}
 const albumSeen=new Set();
 for(const mm of visibleMemories()){
  const ps=photoFor(mm),nameHit=ps.some(pp=>String(pp.name||'').toLocaleLowerCase().includes(q)),metaHit=[mm.title,mm.album,mm.date,mm.endDate,mm.place,mm.description].join(' ').toLocaleLowerCase().includes(q);
  if((nameHit||metaHit)&&!albumSeen.has(mm.id)){albumSeen.add(mm.id);o.push({type:'memory',id:mm.id,icon:'📁',label:mm.title||mm.album||'ألبوم',meta:`${ps.length} صورة${nameHit?' • تطابق داخل اسم صورة':''}`})}
 }
 for(const mm of state.messages.filter(x=>x.starred&& (String(x.text||'').toLocaleLowerCase().includes(q)||String(x.sender||'').toLocaleLowerCase().includes(q))))o.push({type:'message',id:mm.id,query:raw,icon:'✉',label:'رسالة'+(mm.sender?' من '+mm.sender:''),meta:fmt(mm.date),snippet:highlightSearchText(mm.text,raw)});
 for(const d of state.dreams.filter(x=>[x.title,x.note,x.targetDate].join(' ').toLocaleLowerCase().includes(q)))o.push({type:'dream',id:d.id,icon:'🌱',label:d.title||'حلم',meta:''});
 for(const v of state.verses.filter(x=>[x.text,x.ref].join(' ').toLocaleLowerCase().includes(q)))o.push({type:'verse',id:v.id,icon:'☼',label:v.ref||'آية',meta:''});
 $('#globalOut').innerHTML=o.length?o.map(x=>`<button class="card search-result" data-action="searchResult" data-type="${x.type}" data-id="${x.id}" data-query="${esc(x.query||raw)}" style="width:100%;text-align:right;border:0;cursor:pointer"><b>${x.icon} ${esc(x.label)}</b>${x.meta?`<small class="meta">${esc(x.meta)}</small>`:''}${x.snippet?`<div class="search-snippet">${x.snippet}</div>`:''}<div class="meta">اضغط لفتح النتيجة</div></button>`).join(''):`<div class="empty">لا توجد نتائج.</div>`
 }});
document.addEventListener('change',e=>{
 const target=e.target;
 if(target?.id==='dancePickAll'){
  document.querySelectorAll('.dance-model-pick').forEach(cb=>{cb.checked=target.checked});
  const hide=document.getElementById('danceHideAll');if(hide)hide.checked=false;return;
 }
 if(target?.matches?.('.dance-model-pick')){
  const picks=[...document.querySelectorAll('.dance-model-pick')],all=document.getElementById('dancePickAll'),hide=document.getElementById('danceHideAll');
  if(all)all.checked=picks.length>0&&picks.every(cb=>cb.checked);if(hide)hide.checked=false;
 }
 if(target?.id==='danceHideAll'&&target.checked){
  document.querySelectorAll('.dance-model-pick').forEach(cb=>{cb.checked=false});
  const all=document.getElementById('dancePickAll');if(all)all.checked=false;
 }
});
document.addEventListener('change',async e=>{
 if(e.target?.id==='surpriseTimingSetting'||e.target?.id==='surpriseSpeedSetting'){
  if(e.target.id==='surpriseTimingSetting')state.settings.surpriseTiming=e.target.value;
  if(e.target.id==='surpriseSpeedSetting')state.settings.surpriseSpeed=e.target.value;
  normalizeState();await save();if(surprisesAreEnabled())startRomanticTicker();
  const h=document.getElementById('surpriseTimingHint');if(h)h.textContent='الفاصل: '+surpriseTimingLabel()+' • الحركة: '+surpriseSpeedLabel();
  toast('تم ضبط الرسائل الرومانسية: '+surpriseTimingLabel()+' • '+surpriseSpeedLabel());
 }
});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;$('#installBtn').hidden=false});window.addEventListener('appinstalled',()=>{installEvent=null;$('#installBtn').hidden=true});$('#installBtn').onclick=async()=>{if(!installEvent){toast('التثبيت غير متاح حاليًا من هذا المتصفح.');return}const e=installEvent;installEvent=null;await e.prompt();try{const r=await e.userChoice;$('#installBtn').hidden=r.outcome==='accepted'}catch{$('#installBtn').hidden=false}};
$('#soundBtn')?.addEventListener('click',setSound);
$('#surpriseBtn')?.addEventListener('click',toggleSurprises);
async function shareTarget(){const q=new URLSearchParams(location.search),text=(q.get('text')||'').trim(),title=(q.get('title')||'').trim(),url=(q.get('url')||'').trim();if(!(text||title||url))return;history.replaceState({},document.title,location.pathname);const body=[text,url].filter(Boolean).join('\n')||title;setTimeout(()=>{msgForm();setTimeout(()=>{if($('#msgText'))$('#msgText').value=body;if($('#msgSender'))$('#msgSender').value='واتساب'},30)},250)}
async function runDeferredStartupMaintenance(){
 if(!window.__osraStartupMaintenanceNeeded||busy||scanLock)return;
 window.__osraStartupMaintenanceNeeded=false;
 try{
  const legacyIds=Array.isArray(window.__osraLegacyExcludedIds)?window.__osraLegacyExcludedIds:[];
  if(legacyIds.length){
   const tx=db.transaction('photos','readwrite'),stx=tx.objectStore('photos');
   for(const pid of legacyIds)stx.delete(pid);
   await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('legacy excluded cleanup aborted'))});
   window.__osraLegacyExcludedIds=[];
  }
  if(sources.length>1){const changed=await consolidateNestedSources();if(changed)renderNoAnim(true)}
 }catch(e){console.warn('deferred startup maintenance failed',e)}
}
async function maybeResumeInterruptedScan(){if(scanLock)return;for(const source of sources){const cp=scanProgresses[source.id];if(!cp||cp.status!=='running')continue;try{const q=await source.handle.queryPermission({mode:'read'});if(q==='granted'){permissionCache.add(source.id);await setActiveSource(source,false);toast(`استكمال «${sourceLabel(source)}» من: ${cp.lastRelPath||'البداية'}`);await scan(source.handle,false,{resume:true,source});return}}catch(e){console.warn('resume scan check failed',e)}}}
async function ensureLatestOsRa(){
  if(!('serviceWorker' in navigator)) return;
  let reloading=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(reloading) return;
    reloading=true;
    location.reload();
  },{once:true});
  try{
    const reg=await navigator.serviceWorker.register('./sw.js?build=osra122-20261207-r114-hq-integrity-link-safety',{updateViaCache:'none'});
    await reg.update().catch(()=>{});
    if(reg.waiting) reg.waiting.postMessage({type:'SKIP_WAITING'});
  }catch(e){console.warn('OsRa service worker update skipped',e)}
}
(async()=>{try{ensureLatestOsRa().catch(()=>{});loadDuplicateReviewDraft();await dbOpen();await load();applyOsRaBranding();/* R83 safety: no automatic album-membership reconciliation; preserve existing photo IDs and links. */initBootRibbon();renderNoAnim();updateSoundButton();updateSurpriseButton();initBirthdayUi();await hideBootSplash();runPostOpenCelebration();if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});setTimeout(async()=>{await shareTarget();await maybeAutoFileBackup();},500);setInterval(()=>{maybeAutoFileBackup().catch(()=>{})},6*60*60*1000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&scanCheckpoint?.status==='running')persistScanProgress();if(document.visibilityState==='visible'){refreshPhotoDayIfNeeded();setTimeout(()=>{maybeAutoFileBackup().catch(()=>{})},120)}});if(!dailyPhotoClockTimer)dailyPhotoClockTimer=setInterval(refreshPhotoDayIfNeeded,60000)}catch(e){console.error(e);hideBootSplash();toast('تعذر تشغيل OsRa.')}})();
