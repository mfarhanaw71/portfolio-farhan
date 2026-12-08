import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Loader2, MessageSquare, Send, User, X } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

const MAX_FILE = 5 * 1024 * 1024; // 5 MB
const COOLDOWN_MS = 30_000; // jeda antar komentar dari browser yang sama
const COOLDOWN_KEY = 'comment-last-post';
const FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const NAME_MAX = 50;
const MESSAGE_MAX = 500;

const field =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/30';

function timeAgo(iso) {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (seconds < 60) return 'baru saja';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} hari lalu`;
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function Avatar({ url, name }) {
  // Validasi url sederhana
  const src = url && url.startsWith('http') ? url : null;
  
  return src ? (
    <img src={src} alt={`Foto ${name}`} loading="lazy" className="h-9 w-9 shrink-0 rounded-full object-cover" />
  ) : (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-300"
      aria-hidden="true"
    >
      <User size={16} />
    </span>
  );
}

export default function Comments() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState(supabase ? 'loading' : 'error'); // loading | ready | error

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState('');
  const [trap, setTrap] = useState(''); // kolom jebakan untuk bot (disembunyikan)
  const [posting, setPosting] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'ok' | 'error', text }
  const fileRef = useRef(null);

  // FETCH DATA DARI SUPABASE
  useEffect(() => {
    if (!supabase) return;

    const fetchComments = async () => {
      const { data, error, count } = await supabase
        .from('comments')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Error fetching:", error);
        setStatus('error');
      } else {
        setItems(data || []);
        setTotal(count || 0);
        setStatus('ready');
      }
    };

    fetchComments();
  }, []);

  useEffect(() => {
    if (!photo) {
      setPreview('');
      return undefined;
    }
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  const clearPhoto = () => {
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const onPickFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!FILE_TYPES.includes(file.type)) {
      setFeedback({ type: 'error', text: 'Foto harus berformat JPG, PNG, atau WebP.' });
      clearPhoto();
      return;
    }
    if (file.size > MAX_FILE) {
      setFeedback({ type: 'error', text: 'Ukuran foto maksimal 5 MB.' });
      clearPhoto();
      return;
    }
    setFeedback(null);
    setPhoto(file);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (posting) return;
    if (!supabase) {
      setFeedback({ type: 'error', text: 'Komentar belum dikonfigurasi untuk deployment ini.' });
      return;
    }

    // Bot biasanya mengisi semua kolom, termasuk yang tersembunyi.
    if (trap) {
      setFeedback({ type: 'ok', text: 'Komentar terkirim. Terima kasih!' });
      return;
    }

    // Cek Cooldown
    let last = 0;
    try {
      last = Number(localStorage.getItem(COOLDOWN_KEY)) || 0;
    } catch { /* abaikan */ }
    const wait = COOLDOWN_MS - (Date.now() - last);
    if (wait > 0) {
      setFeedback({ type: 'error', text: `Tunggu ${Math.ceil(wait / 1000)} detik sebelum mengirim komentar lagi.` });
      return;
    }

    setPosting(true);
    setFeedback(null);

    try {
      let imageUrl = null;

      // 1. UPLOAD FOTO KE SUPABASE STORAGE (Jika ada)
      if (photo) {
        const fileExt = photo.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('avatars') // Pastikan nama bucket ini sesuai dengan yang kamu buat di Supabase
          .upload(fileName, photo);

        if (uploadError) throw new Error('Gagal mengunggah foto profil.');

        // Ambil URL publik dari foto yang diupload
        const { data: { publicUrl } } = supabase.storage
          .from('avatars')
          .getPublicUrl(fileName);
          
        imageUrl = publicUrl;
      }

      // 2. INSERT KOMENTAR KE TABEL DATABASE
      const { data: newComment, error: insertError } = await supabase
        .from('comments')
        .insert([{ 
          name: name, 
          message: message, 
          image_url: imageUrl 
        }])
        .select()
        .single();

      if (insertError) throw new Error('Gagal mengirim komentar.');

      // 3. UPDATE UI JIKA BERHASIL
      setItems((list) => [newComment, ...list]);
      setTotal((n) => n + 1);
      setName('');
      setMessage('');
      clearPhoto();
      
      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch { /* abaikan */ }
      
      setFeedback({ type: 'ok', text: 'Komentar terkirim. Terima kasih!' });

    } catch (err) {
      console.error(err);
      setFeedback({ type: 'error', text: err.message || 'Gagal mengirim komentar. Coba lagi.' });
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0b1020]/70 p-6 backdrop-blur-sm md:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-white/10 pb-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-300">
          <MessageSquare size={18} />
        </span>
        <h3 className="text-xl font-bold text-white">
          Komentar <span className="font-semibold text-slate-400">({total})</span>
        </h3>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div>
          <label htmlFor="comment-name" className="mb-2 block text-sm font-semibold text-white">
            Nama
          </label>
          <input
            id="comment-name"
            type="text"
            required
            maxLength={NAME_MAX}
            autoComplete="nickname"
            placeholder="Masukkan nama kamu"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>

        <div>
          <label htmlFor="comment-message" className="mb-2 block text-sm font-semibold text-white">
            Komentar
          </label>
          <textarea
            id="comment-message"
            required
            rows={4}
            maxLength={MESSAGE_MAX}
            placeholder="Tulis komentar kamu di sini..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`${field} resize-y`}
          />
          <p className="mt-1 text-right text-xs text-slate-500">
            {message.length}/{MESSAGE_MAX}
          </p>
        </div>

        <div>
          <span className="mb-2 block text-sm font-semibold text-white">Foto Profil (opsional)</span>
          <input
            ref={fileRef}
            id="comment-photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={onPickFile}
            className="sr-only"
          />
          {photo ? (
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <img src={preview} alt="Pratinjau foto profil" className="h-10 w-10 rounded-full object-cover" />
              <span className="min-w-0 flex-1 truncate text-sm text-slate-300">{photo.name}</span>
              <button
                type="button"
                onClick={clearPhoto}
                aria-label="Hapus foto"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <label
              htmlFor="comment-photo"
              className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-3 text-sm font-semibold text-slate-200 transition-colors focus-within:border-blue-400/60 hover:border-blue-400/50 hover:bg-white/[0.05]"
            >
              <ImagePlus size={16} /> Pilih Foto Profil
            </label>
          )}
          <p className="mt-2 text-center text-xs text-slate-500">Ukuran file maksimal 5 MB</p>
        </div>

        {/* Kolom jebakan bot: tidak terlihat oleh manusia */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="comment-website">Website</label>
          <input
            id="comment-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={posting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-[0_0_30px_-8px_rgba(37,99,235,0.8)] transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {posting ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
          {posting ? 'Mengirim...' : 'Kirim Komentar'}
        </button>

        <p
          role="status"
          className={`min-h-4 text-sm ${feedback?.type === 'error' ? 'text-red-400' : 'text-green-400'}`}
        >
          {feedback?.text}
        </p>
      </form>

      <div
        role="region"
        aria-label="Daftar komentar"
        tabIndex={0}
        className="max-h-[380px] overflow-y-auto pr-2 focus-visible:outline-2 focus-visible:outline-blue-400 mt-6"
      >
        {status === 'loading' && <p className="py-8 text-center text-sm text-slate-500">Memuat komentar...</p>}
        {status === 'error' && (
          <p className="py-8 text-center text-sm text-red-400">
            {supabase
              ? 'Komentar belum bisa dimuat. Coba muat ulang halaman.'
              : 'Komentar belum dikonfigurasi untuk deployment ini.'}
          </p>
        )}
        {status === 'ready' && items.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-500">Belum ada komentar. Jadilah yang pertama!</p>
        )}
        {status === 'ready' && items.length > 0 && (
          <ul className="divide-y divide-white/10">
            {items.map((c) => (
              <li key={c.id} className="flex gap-3 py-4 first:pt-0">
                {/* Menggunakan c.image_url dari database */}
                <Avatar url={c.image_url} name={c.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-sm font-bold text-white">{c.name}</span>
                    <time dateTime={c.created_at} className="shrink-0 text-xs text-slate-500">
                      {timeAgo(c.created_at)}
                    </time>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-300">
                    {c.message}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}