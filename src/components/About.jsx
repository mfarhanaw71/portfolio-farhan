import { ArrowUpRight, Code, Send } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

export default function About() {
  return (
    <SectionWrapper id="about">
      <h2 className="mb-14 text-center text-5xl font-extrabold tracking-tight text-white md:text-7xl">About Me</h2>

      <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-14">
        {/* Kiri: nama */}
        <div className="order-1 text-center lg:text-left">
          <h3 className="text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl xl:text-7xl">
            <span className="text-blue-500">Hi, I&apos;m</span>
            <br />
            <span className="text-white">Muhammad</span>
            <br />
            <span className="bg-linear-to-r from-white to-slate-500 bg-clip-text text-transparent">Farhan Arta WIbowo</span>
          </h3>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-[0_0_30px_-8px_rgba(37,99,235,0.8)] transition-colors hover:bg-blue-500"
          >
            <Send size={17} /> Hubungi Saya
          </a>
        </div>

        {/* Tengah: foto */}
        <div className="relative order-2 mx-auto w-64 sm:w-72 lg:w-80">
          <div className="absolute -inset-10 rounded-full border border-white/5" aria-hidden="true" />
          <div className="absolute -inset-20 rounded-full border border-white/[0.03]" aria-hidden="true" />
          <img
            src="/farhanboy.jpeg"
            alt="M Farhan Arta Wibowo"
            className="relative aspect-[4/5] w-full rounded-3xl border border-white/10 object-cover object-top"
            style={{ maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }}
          />
        </div>

        {/* Kanan: deskripsi */}
        <div className="order-3 text-center text-base leading-relaxed text-slate-300 md:text-lg lg:text-left">
          <p className="mb-5">
            Sebagai Mahasiswa <strong className="text-white">Manajemen Informatika,</strong> yang berfokus mendalami web development. Saya menikmati proses merangkai ide random menjadi karya nyata, dan secara aktif terus mengembangkan diri di bidang teknologi untuk menciptakan website yang fungsional sekaligus estetis.

Berbekal pola pikir analitis, kemampuan pemecahan masalah, dan adaptasi cepat, saya terbiasa menerjemahkan setiap ide ke dalam kode secara presisi. Menggunakan React, Three.js, dan teknologi web modern, saya siap merancang pengalaman digital yang mulus, responsif, dan memberikan dampak nyata.
          </p>
          <p className="mb-8">
            Dengan React, Three.js, dan teknologi web modern, saya mengubah ide menjadi pengalaman digital yang
            intuitif, responsif, dan berdampak.
          </p>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-blue-400/60 hover:bg-white/10"
          >
            <Code size={16} /> Lihat Projek <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}