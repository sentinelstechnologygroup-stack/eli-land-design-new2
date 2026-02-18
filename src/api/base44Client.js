// src/api/base44Client.js
// Robust in-browser compatibility shim for legacy Base44 SDK calls.
// Provides entities.Media, integrations.Core.UploadFile, auth stubs,
// and both applogs and appLogs compatibility objects.

const STORAGE_KEY = "eli_media_library_v2_compat";

/* ---- simple localStorage DB helpers ---- */
function loadDB() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
  catch (e) { return []; }
}
function saveDB(db) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch(e) {} }
function makeId() { return (crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString(36); }

/* ---- Media entity (list/create/update/delete/filter) ---- */
const Media = {
  list: async (opts = {}) => {
    const db = loadDB();
    // return newest-first (UI expects ordering)
    return db.slice().sort((a,b) => {
      const A = a.createdAt ? Date.parse(a.createdAt) : 0;
      const B = b.createdAt ? Date.parse(b.createdAt) : 0;
      return B - A;
    });
  },

  create: async (payload = {}) => {
    const db = loadDB();
    const record = {
      id: makeId(),
      createdAt: new Date().toISOString(),
      status: payload.status || 'published',
      title: payload.title || payload.name || '',
      url: payload.url || payload.mediaUrl || payload.previewUrl || '',
      mimeType: payload.mimeType || '',
      size: payload.size || 0,
      metadata: payload.metadata || {},
      ...payload
    };
    db.unshift(record);
    saveDB(db);
    return record;
  },

  update: async (id, updates = {}) => {
    const db = loadDB();
    const idx = db.findIndex(r => r.id === id);
    if (idx === -1) throw new Error("Media not found");
    db[idx] = { ...db[idx], ...updates, updatedAt: new Date().toISOString() };
    saveDB(db);
    return db[idx];
  },

  delete: async (id) => {
    const db = loadDB().filter(r => r.id !== id);
    saveDB(db);
    return true;
  },

  filter: async (opts = {}) => {
    // simple alias to list for compatibility
    return Media.list(opts);
  }
};

/* ---- Upload shim (object URL + immediate DB record) ---- */
async function UploadFile({ file } = {}) {
  if (!file) {
    return { ok: false, error: "no-file" };
  }
  const url = URL.createObjectURL(file);
  const rec = {
    id: makeId(),
    createdAt: new Date().toISOString(),
    url,
    name: file.name || "",
    mimeType: file.type || "",
    size: file.size || 0,
    status: 'uploaded'
  };
  const db = loadDB();
  db.unshift(rec);
  saveDB(db);

  // emulate common remote upload response shape
  return { ok: true, id: rec.id, url: rec.url, name: rec.name, mimeType: rec.mimeType, size: rec.size };
}

/* ---- Auth shim ---- */
const auth = {
  async me() { return { id: 'local-admin', name: 'Local Admin', role: 'admin' }; },
  logout(redirect) { try { localStorage.removeItem('app_token'); } catch(e){} if (redirect) window.location.href = redirect; },
  redirectToLogin(redirect) { /* no-op for local dev */ }
};

/* ---- applogs compatibility (two alias names: applogs and appLogs) ---- */
async function logUserInApp(payload = {}) {
  // simple local log; extend if you want to capture events in localStorage
  try {
    const sKey = "eli_app_logs_v1";
    const logs = JSON.parse(localStorage.getItem(sKey) || "[]");
    logs.unshift({ ts: new Date().toISOString(), payload });
    localStorage.setItem(sKey, JSON.stringify(logs.slice(0,200)));
  } catch(e) { /* swallow */ }
  return { ok: true };
}

const applogs = { logUserInApp };
const appLogs = applogs; // alias some code uses camelCase

/* ---- compatibility export ---- */
export const base44 = {
  entities: { Media },
  integrations: { Core: { UploadFile } },
  auth,
  applogs,
  appLogs,
  // minimal logging helper used by NavigationTracker in some builds
  appLogsEnabled: true
};

export default base44;
