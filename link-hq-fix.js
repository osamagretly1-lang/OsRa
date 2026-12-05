/* OsRa R113 — HQ relinking repair
 * Add this classic script after app.js and link-fix.js.
 * Does not change layout, styles, photo bytes, albums, or stored photo metadata.
 */
(function installOsraHQRelinkRepair(){
  'use strict';
  if (window.__osraHQRelinkRepair === 'R113-HQ-R3') return;

  window.linkHQSource = async function linkHQSourceR3(){
    if (!window.showDirectoryPicker || !window.isSecureContext) {
      toast('اختيار مجلد HQ يحتاج إلى Chrome حديث وفتح OsRa عبر HTTPS.');
      return false;
    }
    try {
      let root = await window.showDirectoryPicker({mode:'read'});
      let mf = await readHqManifest(root);

      // Allow choosing the parent folder containing OsRa_HQ_Source.
      if (!mf) {
        try {
          const child = await root.getDirectoryHandle('OsRa_HQ_Source', {create:false});
          const childManifest = await readHqManifest(child);
          if (childManifest) { root = child; mf = childManifest; }
        } catch (_) {}
      }

      if (!mf) {
        toast('لم أجد manifest.json صالحًا. اختر مجلد OsRa_HQ_Source أو المجلد الأب الذي يحتويه.');
        return false;
      }
      if (!Array.isArray(mf.items) || mf.items.length === 0) {
        toast('ملف manifest.json موجود لكنه لا يحتوي قائمة صور HQ صالحة.');
        return false;
      }

      const known = new Set([...photos.keys()].map(String));
      const candidates = new Map();
      let unknownIds = 0, invalidRows = 0, duplicateIds = 0;

      for (const raw of mf.items) {
        const photoId = String(raw?.photoId ?? '');
        const hqPath = String(raw?.hqPath ?? '');
        if (!photoId || !hqPath) { invalidRows++; continue; }

        const parts = hqPath.split('/');
        if (hqPath.startsWith('/') || hqPath.includes('\\') ||
            parts.some(part => !part || part === '.' || part === '..' || part.includes(':'))) {
          invalidRows++; continue;
        }
        if (!known.has(photoId)) { unknownIds++; continue; }
        if (candidates.has(photoId)) { duplicateIds++; continue; }
        candidates.set(photoId, {...raw, photoId, hqPath});
      }

      if (!candidates.size) {
        toast(`المصدر مقروء، لكن لا توجد photoId مشتركة مع المكتبة الحالية. غير معروفة: ${unknownIds}؛ مسارات غير صالحة: ${invalidRows}.`);
        return false;
      }

      // Validate every candidate file. Bounded concurrency avoids opening too many handles.
      const entries = [...candidates.values()];
      const verified = new Map();
      let missingFiles = 0, sizeMismatches = 0, cursor = 0;
      async function worker(){
        while (true) {
          const index = cursor++;
          if (index >= entries.length) return;
          const item = entries[index];
          try {
            const handle = await resolve(root, item.hqPath);
            const file = await handle.getFile();
            const expectedHQ = Number(item.hqSize) || 0;
            if (expectedHQ > 0 && Number(file.size) !== expectedHQ) {
              sizeMismatches++;
              continue;
            }
            verified.set(item.photoId, item);
          } catch (_) {
            missingFiles++;
          }
          if (cursor % 100 === 0) await new Promise(resolveYield => setTimeout(resolveYield, 0));
        }
      }
      await Promise.all(Array.from({length:Math.min(8, entries.length)}, worker));

      if (!verified.size) {
        toast(`قرأت manifest لكن لم أتحقق من أي ملف. ملفات غير موجودة/غير قابلة للفتح: ${missingFiles}؛ أحجام غير مطابقة: ${sizeMismatches}.`);
        return false;
      }

      // datasetKey is advisory; photoId intersection and real file checks are authoritative.
      let datasetChanged = false;
      if (mf.datasetKey) {
        try { datasetChanged = mf.datasetKey !== await hqDatasetKey(); }
        catch (_) { datasetChanged = true; }
      }

      hqSourceHandle = root;
      hqSourceMeta = {
        name: root.name || 'OsRa_HQ_Source',
        manifestVersion: Number(mf.version) || 2
      };
      hqIndex = verified;

      await put('library', {
        key:'hqSource',
        handle:root,
        name:hqSourceMeta.name,
        manifestVersion:hqSourceMeta.manifestVersion,
        items:[...verified.values()]
      });

      const note = datasetChanged
        ? '؛ اختلاف بصمة المجموعة لم يمنع الربط بعد التحقق من photoId والملفات'
        : '';
      toast(`تم ربط ${verified.size} صورة HQ. غير موجودة بالمكتبة: ${unknownIds}؛ ملفات مفقودة: ${missingFiles}؛ أحجام غير مطابقة: ${sizeMismatches}؛ مسارات غير صالحة: ${invalidRows}؛ مكررات: ${duplicateIds}${note}.`);
      renderNoAnim();
      return true;
    } catch (error) {
      if (error?.name === 'AbortError') return false;
      console.error('[OsRa HQ relink repair]', error);
      toast('تعذر ربط HQ: ' + (error?.message || 'خطأ غير معروف'));
      return false;
    }
  };

  window.__osraHQRelinkRepair = 'R113-HQ-R3';
  console.info('[OsRa] HQ relink repair loaded: R113-HQ-R3');
})();
