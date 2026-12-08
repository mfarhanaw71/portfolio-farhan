import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin, MessageSquare, Send, User } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import Comments from './Comments.jsx';
import { profile } from '../data/profile';

const card = 'rounded-3xl border border-white/10 bg-[#0b1020]/70 backdrop-blur-sm';
const input =
  'w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/30';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  // Tanpa backend: form membuka aplikasi email dengan isi yang sudah terisi.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Pesan dari ${form.name} (via portofolio)`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard bisa diblokir browser; abaikan */
    }
  };

  return (
    <SectionWrapper id="contact">
      <h2 className="mb-10 text-center text-4xl font-extrabold tracking-tight text-white md:mb-12 md:text-6xl">Contact</h2>

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        {/* Form */}
        <div className={`${card} p-5 sm:p-6 md:p-8`}>
          <h3 className="mb-2 text-3xl font-extrabold text-blue-500">Hubungi</h3>
          <p className="mb-8 text-slate-400">
            Punya pertanyaan, tawaran kerja sama, atau sekadar mau menyapa? Kirim pesan lewat form ini.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-white">
                Nama
              </label>
              <div className="relative">
                <User size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Nama kamu"
                  value={form.name}
                  onChange={update('name')}
                  className={input}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-white">
                Email
              </label>
              <div className="relative">
                <Mail size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="email@kamu.com"
                  value={form.email}
                  onChange={update('email')}
                  className={input}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-white">
                Pesan
              </label>
              <div className="relative">
                <MessageSquare size={17} className="pointer-events-none absolute left-4 top-4 text-slate-500" />
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Tulis pesan kamu di sini..."
                  value={form.message}
                  onChange={update('message')}
                  className={`${input} resize-y`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-[0_0_30px_-8px_rgba(124,58,237,0.7)] transition-colors hover:bg-blue-500"
            >
              <Send size={17} /> Kirim Pesan
            </button>

            <p className="text-xs leading-relaxed text-slate-500" role="status">
              {sent
                ? `Aplikasi email kamu seharusnya terbuka dengan pesan yang sudah terisi. Kalau tidak terbuka, kirim langsung ke ${profile.email}.`
                : 'Tombol ini membuka aplikasi email kamu dengan pesan yang sudah terisi, lalu kamu tinggal menekan kirim.'}
            </p>
          </form>

          <div className="mt-8 border-t border-white/10 pt-8">
            <h3 className="mb-5 text-xl font-extrabold tracking-tight text-white">FIND ME</h3>
            <ul className="space-y-4">
              <li className="flex items-stretch gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-blue-400/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                    <Mail size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-white">Email</span>
                    <span className="block truncate text-sm text-slate-400">{profile.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Salin alamat email"
                  className="flex w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                >
                  {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                </button>
              </li>

              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-blue-400/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                    <Github size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-white">GitHub</span>
                    <span className="block truncate text-sm text-slate-400">@{profile.githubHandle}</span>
                  </span>
                  <ArrowUpRight size={18} className="text-slate-500 transition-colors group-hover:text-white" />
                </a>
              </li>

              <li className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
                  <MapPin size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-white">Lokasi</span>
                  <span className="block text-sm text-slate-400">{profile.location}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Komentar */}
        <Comments />
      </div>
    </SectionWrapper>
  );
}