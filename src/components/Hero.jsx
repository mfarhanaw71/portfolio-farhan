import { useEffect, useState } from 'react';
import { ArrowRight, Github, Instagram, Linkedin, Send } from 'lucide-react';
import IdCard from './IdCard';

// Ganti dengan link akunmu sendiri.
const socials = [
  { label: 'GitHub', href: 'https://github.com/mfarhanaw71', Icon: Github },
  { label: 'Instagram', href: 'https://www.instagram.com/farharnn_?avpt=a3Jidjd5N2Jsb3l3', Icon: Instagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/m-farhan-arta-wibowo-71b8b820a/', Icon: Linkedin },
];

// Harus di luar komponen supaya referensinya stabil.
const ROLES = ['Web Development', '3D Creative Developer', 'Fullstack Learner'];

function useTypewriter(words, speed = 80, pause = 1600) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timer;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timer = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed,
      );
    }

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

export default function Hero() {
  const role = useTypewriter(ROLES);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-[1350px] items-center gap-10 px-6 md:px-10 lg:grid-cols-2 lg:gap-8">
        {/* Kiri: teks */}
        <div className="text-left">
          <h1 className="mb-5 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="bg-linear-to-r from-blue-500 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Welcome to
            </span>
            <br />
            <span className="text-white">My Portfolio</span>
          </h1>

          <h2 className="mb-6 h-8 text-xl font-semibold text-blue-400 md:text-2xl">
            {role}
            <span className="ml-0.5 inline-block w-px animate-pulse bg-blue-400 align-middle">&nbsp;</span>
          </h2>

          <p className="mb-9 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
            Menjelajah dunia web ibarat menembus ruang tanpa batas. Saya menikmati proses merangkai ide abstrak menjadi interaksi digital yang hidup melalui baris kode. Bagi saya, setiap error dan rintangan bukanlah penghalang, melainkan pemicu untuk melampaui batas kemampuan. Berbekal tekad pantang menyerah, saya akan terus bereksplorasi dan menciptakan karya nyata, apa pun yang terjadi.
          </p>

          <div className="mb-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-[0_0_30px_-8px_rgba(37,99,235,0.8)] transition-colors hover:bg-blue-500"
            >
              Lihat Projek <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-colors hover:border-blue-400/60 hover:bg-white/10"
            >
              Hubungi Saya <Send size={17} />
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-1 text-xs font-bold tracking-widest text-blue-400">FIND ME</span>
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Kanan: ID card tergantung dari atas layar */}
        <div className="relative flex justify-center lg:-mt-28 lg:justify-end lg:self-start lg:pr-8">
          <IdCard />
        </div>
      </div>
    </section>
  );
}