// Penyimpanan komentar.
// - Kalau VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY diisi (file .env): komentar disimpan di Supabase
//   dan tampil untuk semua pengunjung. Memakai fetch biasa, tanpa paket tambahan.
// - Kalau belum diisi: mode demo, komentar hanya tersimpan di browser ini (localStorage).

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
// Kunci baru Supabase: "Publishable key" (sb_publishable_...). Kunci lama "anon" juga masih bisa dipakai.
const SUPABASE_KEY = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  ''
).trim();

export const isRemote = Boolean(SUPABASE_URL && SUPABASE_KEY);
export const NAME_MAX = 40;
export const MESSAGE_MAX = 500;

const LIMIT = 50; // jumlah komentar terbaru yang ditampilkan
const LOCAL_KEY = 'portfolio-comments-v1';
const AVATAR_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/avatars/`;

// Kunci publishable cukup dikirim lewat header "apikey". Header Authorization hanya dipakai
// untuk kunci lama (anon) yang berbentuk JWT (diawali "eyJ").
const authHeaders = (extra = {}) => ({
  apikey: SUPABASE_KEY,
  ...(SUPABASE_KEY.startsWith('eyJ') ? { Authorization: `Bearer ${SUPABASE_KEY}` } : {}),
  ...extra,
});

// ---------- util ----------

// Foto profil dipotong persegi dan dikecilkan (128px) sebelum disimpan.
export function resizeImage(file, size = 128) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      canvas.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, size, size);
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error('Gagal memproses foto.'))),
        'image/jpeg',
        0.85,
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('File itu bukan gambar yang valid.'));
    };
    img.src = url;
  });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Gagal membaca foto.'));
    reader.readAsDataURL(blob);
  });
}

// Hanya tampilkan foto dari sumber yang kita kenal (cegah gambar dari URL sembarangan).
export function safeAvatarUrl(url) {
  if (typeof url !== 'string') return '';
  if (isRemote) return url.startsWith(AVATAR_PREFIX) ? url : '';
  return url.startsWith('data:image/') ? url : '';
}

function readLocal() {
  try {
    const data = JSON.parse(localStorage.getItem(LOCAL_KEY) ?? '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// ---------- API ----------

export async function listComments() {
  if (!isRemote) {
    const items = readLocal();
    return { items, total: items.length };
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/comments?select=id,name,message,avatar_url,created_at&order=created_at.desc&limit=${LIMIT}`,
    { headers: authHeaders({ Prefer: 'count=exact' }) },
  );
  if (!res.ok) throw new Error(`Gagal memuat komentar (${res.status}).`);

  const items = await res.json();
  const total = Number((res.headers.get('content-range') ?? '').split('/')[1]);
  return { items, total: Number.isFinite(total) ? total : items.length };
}

export async function addComment({ name, message, photo }) {
  const cleanName = name.trim().slice(0, NAME_MAX);
  const cleanMessage = message.trim().slice(0, MESSAGE_MAX);

  const avatarBlob = photo ? await resizeImage(photo) : null;

  if (!isRemote) {
    const comment = {
      id: crypto.randomUUID(),
      name: cleanName,
      message: cleanMessage,
      avatar_url: avatarBlob ? await blobToDataUrl(avatarBlob) : null,
      created_at: new Date().toISOString(),
    };
    const items = [comment, ...readLocal()].slice(0, LIMIT);
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
    } catch {
      throw new Error('Penyimpanan browser penuh.');
    }
    return comment;
  }

  let avatarUrl = null;
  if (avatarBlob) {
    const path = `${crypto.randomUUID()}.jpg`;
    const up = await fetch(`${SUPABASE_URL}/storage/v1/object/avatars/${path}`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'image/jpeg', 'x-upsert': 'false' }),
      body: avatarBlob,
    });
    if (!up.ok) throw new Error('Gagal mengunggah foto profil.');
    avatarUrl = `${AVATAR_PREFIX}${path}`;
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/comments`, {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json', Prefer: 'return=representation' }),
    body: JSON.stringify({ name: cleanName, message: cleanMessage, avatar_url: avatarUrl }),
  });
  if (!res.ok) throw new Error('Gagal mengirim komentar.');

  const rows = await res.json();
  return rows[0];
}