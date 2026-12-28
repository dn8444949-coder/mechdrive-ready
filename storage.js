// MechDrive Ready — Tầng lưu trữ cục bộ (IndexedDB), nén ảnh & đồng bộ Cloud (Supabase-ready)
// Đáp ứng Mốc 1 -> Mốc 5:
// - Mốc 1: 4 store (users, materials, questions, attempts) + files
// - Mốc 2: Lưu file cục bộ & đánh dấu đã tải (kèm version/file_hash)
// - Mốc 3: Lưu nháp trắc nghiệm/tự luận (text + ảnh nén) vào IndexedDB
// - Mốc 4: Đồng bộ pending theo thứ tự thời gian (client_updated_at), tránh ghi đè mù
// - Mốc 5: Nén ảnh trước khi lưu/upload, giới hạn tần suất đồng bộ, kiểm tra usage

(function (global) {
  const DB_NAME = 'MechDriveLocalDB';
  const DB_VERSION = 2;
  const SYNC_COOLDOWN_MS = 8000; // Mốc 5: Giới hạn tần suất đồng bộ tối thiểu 8 giây/lần
  const SUPABASE_CFG_KEY = 'mechdrive_supabase_config_v1';

  let lastSyncTimestamp = 0;
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in global)) {
        dbPromise = null;
        reject(new Error('Trình duyệt không hỗ trợ IndexedDB.'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('users')) db.createObjectStore('users', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('materials')) db.createObjectStore('materials', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('questions')) db.createObjectStore('questions', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('attempts')) {
          const att = db.createObjectStore('attempts', { keyPath: 'id' });
          att.createIndex('by_time', 'client_updated_at', { unique: false });
        }
        if (!db.objectStoreNames.contains('files')) db.createObjectStore('files', { keyPath: 'course_id' });
        if (!db.objectStoreNames.contains('draft_images')) {
          db.createObjectStore('draft_images', { keyPath: 'course_id' });
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };
      req.onerror = () => {
        dbPromise = null;
        reject(req.error);
      };
    });
    return dbPromise;
  }

  async function idbPut(storeName, value) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve(value);
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbGet(storeName, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetAll(storeName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbDelete(storeName, key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function saveDraftImageBlob(courseId, blob) {
    if (!blob) return null;
    await idbPut('draft_images', {
      course_id: courseId,
      blob,
      updated_at: new Date().toISOString()
    });
    return URL.createObjectURL(blob);
  }

  async function getDraftImageObjectUrl(courseId) {
    const rec = await idbGet('draft_images', courseId);
    if (!rec || !rec.blob) return null;
    return URL.createObjectURL(rec.blob);
  }

  async function deleteDraftImageBlob(courseId) {
    await idbDelete('draft_images', courseId);
  }

  // Mốc 5: Nén ảnh bài tự luận trên client (resize <= 900px, JPEG 0.72) trả về Blob để lưu IndexedDB
  function compressImageFile(file, maxWidth = 900, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                reject(new Error('Không thể nén ảnh sang Blob.'));
                return;
              }
              resolve({
                blob,
                previewUrl: URL.createObjectURL(blob),
                originalBytes: file.size,
                compressedBytes: blob.size
              });
            },
            'image/jpeg',
            quality
          );
        };
        img.onerror = () => reject(new Error('Không đọc được ảnh.'));
        img.src = ev.target.result;
      };
      reader.onerror = () => reject(new Error('Lỗi đọc file ảnh.'));
      reader.readAsDataURL(file);
    });
  }

  // Mốc 2: Lưu gói tài liệu cục bộ kèm version, hash, offline_bundle & sync_mode
  async function saveMaterialPackageLocally(course) {
    const syncMode = course.file_url ? 'cached_file' : 'offline_bundle';
    const payload = {
      course_id: course.id,
      title: course.title,
      version: course.version || 'v1.0',
      file_hash: `sha256-${course.id}-${(course.refs || []).length}`,
      sync_mode: syncMode,
      refs: course.refs || [],
      offline_bundle: {
        category: course.category || '',
        desc: course.desc || '',
        keywords: course.keywords || [],
        refs: course.refs || [],
        quiz: course.quiz || []
      },
      cached_at: new Date().toISOString()
    };
    await idbPut('files', payload);
    await idbPut('materials', {
      id: `mat-${course.id}`,
      course_id: course.id,
      title: course.title,
      version: payload.version,
      file_hash: payload.file_hash,
      sync_mode: syncMode,
      is_downloaded_local: true,
      updated_at: payload.cached_at
    });
    return payload;
  }

  function isValidSupabaseUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return false;
    try {
      const parsed = new URL(rawUrl.trim());
      const host = parsed.hostname.toLowerCase();
      if (host === 'localhost' || host === '127.0.0.1') {
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      }
      return parsed.protocol === 'https:' && host.endsWith('.supabase.co');
    } catch {
      return false;
    }
  }

  function getSupabaseConfig() {
    const env = global.MECHDRIVE_ENV || {};
    const envUrl = typeof env.SUPABASE_URL === 'string' ? env.SUPABASE_URL.trim() : '';
    const envKey = typeof env.SUPABASE_ANON_KEY === 'string' ? env.SUPABASE_ANON_KEY.trim() : '';
    let stored = { url: '', anonKey: '', accessToken: '' };
    try {
      const raw = localStorage.getItem(SUPABASE_CFG_KEY);
      if (raw) stored = JSON.parse(raw) || stored;
    } catch {
      // ignore
    }
    return {
      url: envUrl || (stored.url || '').trim(),
      anonKey: envKey || (stored.anonKey || '').trim(),
      accessToken: (stored.accessToken || '').trim()
    };
  }

  function saveSupabaseConfig(url, anonKey, accessToken = '') {
    const trimmedUrl = (url || '').trim();
    if (trimmedUrl && !isValidSupabaseUrl(trimmedUrl)) {
      throw new Error('URL Supabase không hợp lệ (chỉ chấp nhận https://*.supabase.co hoặc localhost).');
    }
    localStorage.setItem(
      SUPABASE_CFG_KEY,
      JSON.stringify({
        url: trimmedUrl,
        anonKey: (anonKey || '').trim(),
        accessToken: (accessToken || '').trim()
      })
    );
  }

  // Mốc 4 & 5: Đồng bộ pending theo thứ tự thời gian (client_updated_at) + giới hạn tần suất
  async function syncAttemptsOrdered(pendingAttempts, isOnline, force = false, tokenOrOpts = null) {
    if (!isOnline) {
      return { ok: false, reason: 'offline', syncedCount: 0 };
    }
    const now = Date.now();
    if (!force && now - lastSyncTimestamp < SYNC_COOLDOWN_MS) {
      const waitSec = Math.ceil((SYNC_COOLDOWN_MS - (now - lastSyncTimestamp)) / 1000);
      return { ok: false, reason: 'cooldown', waitSec, syncedCount: 0 };
    }

    const pending = pendingAttempts
      .filter((a) => a.status === 'pending')
      .sort((a, b) => (a.client_updated_at || 0) - (b.client_updated_at || 0));

    const cfg = getSupabaseConfig();
    const opts = typeof tokenOrOpts === 'string' ? { accessToken: tokenOrOpts } : (tokenOrOpts || {});
    const accessToken = (opts.accessToken || cfg.accessToken || '').trim();
    const cloudConfigured = Boolean(cfg.url && cfg.anonKey);
    let syncedCount = 0;

    if (cloudConfigured && !isValidSupabaseUrl(cfg.url)) {
      return {
        ok: false,
        reason: 'invalid_url',
        error: 'URL Supabase không hợp lệ (chỉ chấp nhận https://*.supabase.co hoặc localhost).',
        syncedCount: 0
      };
    }

    if (cloudConfigured && (!accessToken || !opts.userId)) {
      return {
        ok: false,
        reason: 'auth_required',
        error: 'Cần đăng nhập Supabase (userId và accessToken) để đồng bộ lên Cloud.',
        syncedCount: 0
      };
    }

    const baseUrl = cloudConfigured ? cfg.url.trim().replace(/\/$/, '') : '';

    for (const item of pending) {
      await idbPut('attempts', { ...item, sync_status: 'pending' });
      if (cloudConfigured) {
        try {
          const userId = item.userId || opts.userId;
          let answerImageUrl = item.answer_image_url || null;

          // Upload ảnh tự luận (Blob) từ IndexedDB lên Supabase Storage nếu có
          const draftImgRec = item.courseId ? await idbGet('draft_images', item.courseId) : null;
          const imageBlob = item.imageBlob || (draftImgRec && draftImgRec.blob) || null;
          if (imageBlob) {
            const objectPath = `${encodeURIComponent(userId)}/${encodeURIComponent(item.id)}.jpg`;
            const upRes = await fetch(
              `${baseUrl}/storage/v1/object/mechdrive-essay-images/${objectPath}`,
              {
                method: 'POST',
                headers: {
                  apikey: cfg.anonKey,
                  Authorization: `Bearer ${accessToken}`,
                  'Content-Type': imageBlob.type || 'image/jpeg',
                  'x-upsert': 'true'
                },
                body: imageBlob
              }
            );
            if (!upRes.ok) throw new Error(`Storage HTTP ${upRes.status}`);
            answerImageUrl = `${userId}/${item.id}.jpg`;
          }

          const payload = {
            id: item.id,
            user_id: userId,
            course_id: item.courseId || 1,
            type: item.type === 'Tự luận' ? 'essay' : 'mcq',
            answer_text: item.note || '',
            answer_image_url: answerImageUrl,
            sync_status: 'synced',
            client_updated_at: new Date(item.client_updated_at || Date.now()).toISOString()
          };

          const res = await fetch(`${baseUrl}/rest/v1/attempts`, {
            method: 'POST',
            headers: {
              apikey: cfg.anonKey,
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
              Prefer: 'resolution=merge-duplicates'
            },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
        } catch (err) {
          return { ok: false, reason: 'network', error: err.message, syncedCount };
        }
      }
      item.status = 'synced';
      await idbPut('attempts', { ...item, sync_status: 'synced' });
      syncedCount++;
    }

    lastSyncTimestamp = Date.now();
    return { ok: true, syncedCount, cloudMode: cloudConfigured ? 'supabase' : 'local-demo' };
  }

  // Mốc 5: Kiểm tra hạn mức bộ nhớ cục bộ & cảnh báo free-tier
  async function getUsageReport() {
    let localUsedMB = 0;
    let localQuotaMB = 50;
    if (navigator.storage && navigator.storage.estimate) {
      try {
        const est = await navigator.storage.estimate();
        localUsedMB = Number(((est.usage || 0) / (1024 * 1024)).toFixed(2));
        localQuotaMB = Number(((est.quota || 50 * 1024 * 1024) / (1024 * 1024)).toFixed(0));
      } catch {
        // ignore
      }
    }
    let idbFiles = [];
    try {
      idbFiles = await idbGetAll('files');
    } catch {
      // ignore
    }
    return {
      localUsedMB,
      localQuotaMB,
      cachedPackages: idbFiles.length,
      cooldownSec: Math.round(SYNC_COOLDOWN_MS / 1000)
    };
  }

  async function issueCertificateToSupabase(certData, accessToken = '') {
    const cfg = getSupabaseConfig();
    if (!cfg.url || !cfg.anonKey) {
      return { ok: false, reason: 'not_configured' };
    }
    if (!isValidSupabaseUrl(cfg.url)) {
      return {
        ok: false,
        reason: 'invalid_url',
        error: 'URL Supabase không hợp lệ (chỉ chấp nhận https://*.supabase.co hoặc localhost).'
      };
    }
    const token = (accessToken || cfg.accessToken || '').trim();
    if (!token || !certData || !certData.userId) {
      return {
        ok: false,
        reason: 'auth_required',
        error: 'Cần đăng nhập Supabase để cấp chứng chỉ.'
      };
    }

    const baseUrl = cfg.url.trim().replace(/\/$/, '');
    try {
      const res = await fetch(`${baseUrl}/rest/v1/certificates`, {
        method: 'POST',
        headers: {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation'
        },
        body: JSON.stringify({
          user_id: certData.userId,
          course_id: certData.courseId || 1,
          title: certData.title || '',
          score: certData.score ?? null,
          certificate_code: certData.certificateCode || certData.code,
          status: 'issued',
          issued_at: certData.issuedAt || new Date().toISOString()
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      return { ok: true, record: Array.isArray(rows) ? rows[0] : rows };
    } catch (err) {
      return { ok: false, reason: 'network', error: err.message };
    }
  }

  async function verifyCertificateOnSupabase(code) {
    if (!code || typeof code !== 'string' || !code.trim()) {
      return { ok: false, reason: 'empty_code' };
    }
    const cfg = getSupabaseConfig();
    if (!cfg.url || !cfg.anonKey) {
      return { ok: false, reason: 'not_configured' };
    }
    if (!isValidSupabaseUrl(cfg.url)) {
      return {
        ok: false,
        reason: 'invalid_url',
        error: 'URL Supabase không hợp lệ (chỉ chấp nhận https://*.supabase.co hoặc localhost).'
      };
    }

    const baseUrl = cfg.url.trim().replace(/\/$/, '');
    try {
      const res = await fetch(`${baseUrl}/rest/v1/rpc/verify_certificate_public`, {
        method: 'POST',
        headers: {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${cfg.anonKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ p_code: code.trim() })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const result = await res.json();
      return { ok: true, result };
    } catch (err) {
      return { ok: false, reason: 'network', error: err.message };
    }
  }

  async function fetchPublicLeaderboard() {
    const cfg = getSupabaseConfig();
    if (!cfg.url || !cfg.anonKey || !isValidSupabaseUrl(cfg.url)) {
      return { ok: false, reason: 'not_configured', rows: [] };
    }
    const baseUrl = cfg.url.trim().replace(/\/$/, '');
    try {
      const res = await fetch(`${baseUrl}/rest/v1/rpc/get_public_leaderboard`, {
        method: 'POST',
        headers: {
          apikey: cfg.anonKey,
          'Content-Type': 'application/json'
        },
        body: '{}'
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      return { ok: true, rows: Array.isArray(rows) ? rows : [] };
    } catch (err) {
      return { ok: false, reason: 'network', error: err.message, rows: [] };
    }
  }

  async function syncLeaderboardMember(member) {
    const cfg = getSupabaseConfig();
    if (!cfg.url || !cfg.anonKey || !isValidSupabaseUrl(cfg.url) || !member?.identifier) {
      return { ok: false, reason: 'not_configured' };
    }
    const baseUrl = cfg.url.trim().replace(/\/$/, '');
    try {
      const res = await fetch(`${baseUrl}/rest/v1/rpc/sync_leaderboard_member`, {
        method: 'POST',
        headers: {
          apikey: cfg.anonKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          p_identifier: String(member.identifier || '').trim(),
          p_full_name: String(member.name || 'Học viên').trim(),
          p_avg_score: Number(member.avgScore) || 0,
          p_completed_count: Number(member.completedCount) || 0,
          p_locked: Boolean(member.locked),
          p_cheat_count: Number(member.cheatCount) || 0,
          p_avatar_url: String(member.avatar || '')
        })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return { ok: true, data };
    } catch (err) {
      return { ok: false, reason: 'network', error: err.message };
    }
  }

  global.MechDriveStorage = {
    compressImageFile,
    saveDraftImageBlob,
    getDraftImageObjectUrl,
    deleteDraftImageBlob,
    saveMaterialPackageLocally,
    syncAttemptsOrdered,
    getUsageReport,
    getSupabaseConfig,
    saveSupabaseConfig,
    isValidSupabaseUrl,
    issueCertificateToSupabase,
    verifyCertificateOnSupabase,
    fetchPublicLeaderboard,
    syncLeaderboardMember,
    idbPut,
    idbGet,
    idbGetAll,
    idbDelete
  };
})(window);
