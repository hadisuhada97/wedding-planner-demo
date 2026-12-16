// Photos uploaded to the Mood Board are compressed and kept in the browser's IndexedDB
// (much larger quota than localStorage). Only metadata lives in the main app state.
const DB = "berdua-media";
const STORE = "images";
const cache = new Map();

let dbPromise = null;
// One cached connection: transactions run in the order they are created.
const open = () => {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => { dbPromise = null; reject(req.error); };
    });
  }
  return dbPromise;
};

const tx = async (mode, fn) => {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const r = fn(t.objectStore(STORE));
    t.oncomplete = () => resolve(r?.result);
    t.onerror = () => reject(t.error);
  });
};

export const putImage = async (id, dataUrl) => {
  cache.set(id, dataUrl);
  await tx("readwrite", (s) => s.put(dataUrl, id));
};
export const getImage = async (id) => {
  if (cache.has(id)) return cache.get(id);
  const v = await tx("readonly", (s) => s.get(id));
  if (v) cache.set(id, v);
  return v;
};
export const getCachedImage = (id) => cache.get(id);
export const deleteImage = async (id) => {
  cache.delete(id);
  await tx("readwrite", (s) => s.delete(id));
};
export const clearImages = async () => {
  cache.clear();
  try {
    await tx("readwrite", (s) => s.clear());
  } catch {
    /* ignore */
  }
};

// Size of all uploaded photos (data URL length ≈ bytes stored).
export const storageUsage = async () => {
  try {
    const all = await tx("readonly", (s) => s.getAll());
    return { used: (all || []).reduce((a, v) => a + (v?.length || 0), 0), count: (all || []).length };
  } catch {
    return null;
  }
};

const loadImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Format foto tidak didukung")); };
    img.src = url;
  });

// Resize to max side `max` px and re-encode as JPEG.
export const compressImage = async (file, max = 1280, quality = 0.8) => {
  const img = await loadImage(file);
  const scale = Math.min(1, max / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  return { dataUrl: canvas.toDataURL("image/jpeg", quality), w, h };
};

export const fmtBytes = (n) => (n >= 1e6 ? `${(n / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 })} MB` : `${Math.round(n / 1e3)} KB`);
