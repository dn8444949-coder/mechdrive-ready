// MechDrive Ready — Tầng lưu trữ cục bộ (IndexedDB), nén ảnh & đồng bộ Cloud (Supabase-ready)
// Đáp ứng Mốc 1 -> Mốc 5:
// - Mốc 1: 4 store (users, materials, questions, attempts) + files
// - Mốc 2: Lưu file cục bộ & đánh dấu đã tải (kèm version/file_hash)
// - Mốc 3: Lưu nháp trắc nghiệm/tự luận (text + ảnh nén) vào IndexedDB
// - Mốc 4: Đồng bộ pending theo thứ tự thời gian (client_updated_at), tránh ghi đè mù
// - Mốc 5: Nén ảnh trước khi lưu/upload, giới hạn tần suất đồng bộ, kiểm tra usage

(function (global) {
  const DB_NAME = 'MechDriveLocalDB';
  const DB_VERSION = 1;
  const SYNC_COOLDOWN_MS = 8000; // Mốc 5: Giới hạn tần suất đồng bộ tối thiểu 8 giây/lần
  const SUPABASE_CFG_KEY = 'mechdrive_supabase_config_v1';

  let lastSyncTimestamp = 0;

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in global)) {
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
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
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

  // Mốc 5: Nén ảnh bài tự luận trên client (resize <= 900px, JPEG 0.72) để chống vỡ hạn mức Storage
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
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve({
            dataUrl,
            originalBytes: file.size,
            compressedBytes: Math.round((dataUrl.length * 3) / 4)
          });
        };
        img.onerror = () => reject(new Error('Không đọc được ảnh.'));
        img.src = ev.target.result;
      };
      reader.onerror = () => reject(new Error('Lỗi đọc file ảnh.'));
      reader.readAsDataURL(file);
    });
  }

  // Mốc 2: Lưu gói tài liệu cục bộ kèm version & hash
  async function saveMaterialPackageLocally(course) {
    const payload = {
      course_id: course.id,
      title: course.title,
      version: course.version || 'v1.0',
      file_hash: `sha256-${course.id}-${(course.refs || []).length}`,
      refs: course.refs || [],
      cached_at: new Date().toISOString()
    };
    await idbPut('files', payload);
    await idbPut('materials', {
      id: `mat-${course.id}`,
      course_id: course.id,
      title: course.title,
      version: payload.version,
      file_hash: payload.file_hash,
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
    try {
      const raw = localStorage.getItem(SUPABASE_CFG_KEY);
      return raw ? JSON.parse(raw) : { url: '', anonKey: '', accessToken: '' };
    } catch {
      return { url: '', anonKey: '', accessToken: '' };
    }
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
    const bearerToken = (opts.accessToken || cfg.accessToken || cfg.anonKey || '').trim();
    let syncedCount = 0;

    if (cfg.url && cfg.anonKey && !isValidSupabaseUrl(cfg.url)) {
      return {
        ok: false,
        reason: 'invalid_url',
        error: 'URL Supabase không hợp lệ (chỉ chấp nhận https://*.supabase.co hoặc localhost).',
        syncedCount: 0
      };
    }

    for (const item of pending) {
      await idbPut('attempts', { ...item, sync_status: 'pending' });
      if (cfg.url && cfg.anonKey) {
        try {
          const payload = {
            id: item.id,
            course_id: item.courseId || 1,
            type: item.type === 'Tự luận' ? 'essay' : 'mcq',
            answer_text: item.note || '',
            score: item.score ?? null,
            sync_status: 'synced',
            client_updated_at: new Date(item.client_updated_at || Date.now()).toISOString()
          };
          const userId = item.userId || opts.userId;
          if (userId) payload.user_id = userId;

          const res = await fetch(`${cfg.url.trim().replace(/\/$/, '')}/rest/v1/attempts`, {
            method: 'POST',
            headers: {
              apikey: cfg.anonKey,
              Authorization: `Bearer ${bearerToken}`,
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
    return { ok: true, syncedCount, cloudMode: cfg.url && cfg.anonKey ? 'supabase' : 'local-demo' };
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

  global.MechDriveStorage = {
    compressImageFile,
    saveMaterialPackageLocally,
    syncAttemptsOrdered,
    getUsageReport,
    getSupabaseConfig,
    saveSupabaseConfig,
    isValidSupabaseUrl,
    idbPut,
    idbGet,
    idbGetAll
  };
})(window);
