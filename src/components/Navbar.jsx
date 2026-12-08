import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

function playClickSound(context) {
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(1050, now);
  oscillator.frequency.exponentialRampToValueAtTime(520, now + 0.025);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.002);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.04);
}

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Portfolio', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [muted, setMuted] = useState(true);
  const audioContextRef = useRef(null);
  const supportsAudio = typeof window !== 'undefined' && typeof window.AudioContext === 'function';

  useEffect(() => {
    const onScroll = () => {
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = links[0].id;
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (muted || !supportsAudio) return undefined;

    const onDocumentClick = (event) => {
      if (!(event.target instanceof Element) || event.target.closest('[data-sound-toggle]')) return;

      const context = audioContextRef.current;
      if (!context || context.state === 'closed') return;

      if (context.state === 'suspended') {
        context.resume()
          .then(() => playClickSound(context))
          .catch((error) => console.error('Gagal melanjutkan efek suara klik:', error));
        return;
      }

      playClickSound(context);
    };

    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, [muted, supportsAudio]);

  useEffect(
    () => () => {
      const context = audioContextRef.current;
      if (context && context.state !== 'closed') {
        context.close().catch((error) => console.error('Gagal menutup audio context:', error));
      }
    },
    [],
  );

  const toggleSound = () => {
    if (!supportsAudio) return;

    if (muted) {
      if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
        audioContextRef.current = new window.AudioContext();
      }
      audioContextRef.current.resume().catch((error) => {
        console.error('Gagal mengaktifkan efek suara klik:', error);
        setMuted(true);
      });
    }

    setMuted((isMuted) => !isMuted);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-2 sm:top-4 sm:px-4">
      <nav
        aria-label="Navigasi utama"
        className="pointer-events-auto flex max-w-full items-center overflow-hidden rounded-full border border-white/15 bg-white/5 p-1 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-1.5"
      >
        {links.map(({ label, id }) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={isActive ? 'page' : undefined}
              className={`relative shrink-0 rounded-full px-2 py-2 text-[11px] font-semibold transition-colors sm:px-5 sm:text-sm ${
                isActive ? 'text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full border border-white/10 bg-white/10"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{label}</span>
            </a>
          );
        })}

        <span className="mx-1 h-6 w-px bg-white/15 sm:mx-1.5" aria-hidden="true" />

        <button
          type="button"
          onClick={toggleSound}
          data-sound-toggle
          disabled={!supportsAudio}
          aria-pressed={!muted}
          aria-label={supportsAudio ? (muted ? 'Nyalakan suara klik' : 'Matikan suara klik') : 'Browser tidak mendukung efek suara'}
          title={supportsAudio ? (muted ? 'Nyalakan suara klik' : 'Matikan suara klik') : 'Browser tidak mendukung efek suara'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-200 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:h-9 sm:w-9"
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </nav>
    </div>
  );
}