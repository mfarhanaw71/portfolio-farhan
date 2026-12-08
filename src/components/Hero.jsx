import { useEffect, useState } from 'react';
import { ArrowRight, Send } from 'lucide-react';
import { SiGithub, SiInstagram } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import IdCard from './IdCard';

// Ganti dengan link akunmu sendiri.
const socials = [
  { label: 'GitHub', href: 'https://github.com/mfarhanaw71', Icon: SiGithub },
  { label: 'Instagram', href: 'https://www.instagram.com/farharnn_?avpt=a3Jidjd5N2Jsb3l3', Icon: SiInstagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/m-farhan-arta-wibowo-71b8b820a/', Icon: FaLinkedin },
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
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-12 sm:pt-28 md:pb-16">
      <div className="mx-auto grid w-full max-w-[1350px] items-center gap-6 px-5 sm:px-6 md:px-10 lg:grid-cols-2 lg:gap-8">
        {/* Kiri: teks */}
        <div className="text-left">
          <h1 className="mb-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="bg-linear-to-r from-blue-500 via-blue-400 to-gold-300 bg-clip-text text-transparent">
              Welcome to
            </span>
            <br />
            <span className="text-white">My Portfolio</span>
          </h1>

          <h2 className="mb-6 h-8 text-xl font-semibold text-blue-400 md:text-2xl">
            {role}
            <span className="ml-0.5 inline-block w-px animate-pulse bg-blue-400 align-middle">&nbsp;</span>
          </h2>

          <p className="mb-7 max-w-xl text-[15px] leading-relaxed text-slate-400 md:mb-9 md:text-lg">
            Dunia web ibarat ruang tanpa batas untuk bereksplorasi. Saya menikmati proses merangkai ide menjadi interaksi digital yang hidup melalui kode. Bagi saya, setiap error bukanlah penghalang, melainkan pemicu untuk melampaui batas. Berbekal tekad pantang menyerah, saya akan terus menciptakan karya nyata, apa pun yang terjadi.
          </p>

          <div className="mb-8 flex flex-wrap gap-3 sm:gap-4 md:mb-10">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-[0_0_30px_-8px_rgba(124,58,237,0.7)] transition-colors hover:bg-blue-500"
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

          <div className="flex items-center gap-5">
            <span className="mr-1 text-xs font-bold tracking-widest text-gold-300">FIND ME</span>
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                title={label}
                className="text-slate-400 transition-all duration-200 hover:-translate-y-1 hover:text-blue-400"
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>

        {/* Kanan: ID card tergantung dari atas layar */}
        <div className="relative -mt-4 flex justify-center sm:-mt-2 lg:-mt-28 lg:justify-end lg:self-start lg:pr-8">
          <IdCard />
        </div>
      </div>
    </section>
  );
}