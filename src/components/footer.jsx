import { ArrowUp, Mail, Terminal } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { profile } from '../data/profile';

const navLinks = [
  { label: 'Beranda', href: '#home' },
  { label: 'Tentang Saya', href: '#about' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Portofolio', href: '#projects' },
  { label: 'Kontak', href: '#contact' },
];

const socials = [
  { label: 'GitHub', href: profile.github, Icon: SiGithub, external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/m-farhan-arta-wibowo-71b8b820a/', Icon: FaLinkedin, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail, external: false },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050510]/80 backdrop-blur-sm">
      <div className="mx-auto w-full max-w-[1350px] px-5 py-12 sm:px-6 md:px-10 md:py-16">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr] md:gap-12">
          <div>
            <a href="#home" className="mb-4 inline-flex items-center gap-2.5 text-2xl font-extrabold text-white">
              <Terminal size={24} /> {profile.firstLine}
            </a>
            <p className="max-w-md leading-relaxed text-slate-400">
              Mahasiswa Manajemen Informatika Universitas Sriwijaya yang membangun website dengan Technology Modern
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h3 className="mb-5 text-xs font-bold tracking-widest text-blue-400">NAVIGASI</h3>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-slate-300 transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-xs font-bold tracking-widest text-blue-400">TERHUBUNG</h3>
            <ul className="flex gap-3">
              {socials.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center text-slate-400 transition-all duration-200 hover:-translate-y-1 hover:text-blue-400"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
          >
            Kembali ke Atas <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}