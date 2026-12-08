import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CalendarDays,
  Code,
  Cpu,
  Globe,
  Landmark,
  MessagesSquare,
  Newspaper,
  Stethoscope,
  Users,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  SiCss,
  SiFigma,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import SectionWrapper from './SectionWrapper';
import { certificates, projects, skills } from '../data/profile';

const TABS = [
  { id: 'projects', label: 'Projects', Icon: Code },
  { id: 'certificates', label: 'Certificates', Icon: Award },
  { id: 'stack', label: 'Tech Stack', Icon: Cpu },
];

const PROJECT_ICONS = {
  globe: Globe,
  message: MessagesSquare,
  newspaper: Newspaper,
  users: Users,
  calendar: CalendarDays,
  hospital: Stethoscope,
  community: MessagesSquare,
  landmark: Landmark,
};

const TECH_ICONS = {
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: SiCss, color: '#1572B6' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E' },
  react: { Icon: SiReact, color: '#61DAFB' },
  node: { Icon: SiNodedotjs, color: '#5FA04E' },
  tailwind: { Icon: SiTailwindcss, color: '#06B6D4' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  php: { Icon: SiPhp, color: '#777BB4' },
  laravel: { Icon: SiLaravel, color: '#FF2D20' },
  vite: { Icon: SiVite, color: '#646CFF' },
  github: { Icon: SiGithub, color: '#FFFFFF' },
  figma: { Icon: SiFigma, color: '#F24E1E' },
};

const TAG_TECH_KEYS = {
  'react js': 'react',
  'laravel': 'laravel',
  'mysql': 'mysql',
  'tailwind css': 'tailwind',
  'html': 'html',
  'css': 'css',
  'javascript': 'javascript',
  'vite': 'vite',
};

function ProjectTechIcons({ tags, size = 20 }) {
  const uniqueKeys = [...new Set(tags.map((tag) => TAG_TECH_KEYS[tag.toLowerCase()]).filter(Boolean))];

  return (
    <ul className="flex items-center gap-3" aria-label="Tech stack">
      {uniqueKeys.map((key) => {
        const tech = TECH_ICONS[key];
        if (!tech) return null;
        const { Icon, color } = tech;
        return (
          <li key={key} title={tags.find((tag) => TAG_TECH_KEYS[tag.toLowerCase()] === key)}>
            <Icon size={size} style={{ color }} aria-label={tags.find((tag) => TAG_TECH_KEYS[tag.toLowerCase()] === key)} />
          </li>
        );
      })}
    </ul>
  );
}

const card = 'rounded-2xl border border-white/10 bg-[#0b1020]/70 backdrop-blur-sm';

export default function Projects() {
  const [tab, setTab] = useState('projects');
  const [selected, setSelected] = useState(null);

  return (
    <SectionWrapper id="projects">
      <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-white md:mb-10 md:text-6xl">Portfolio</h2>

      <div className="mb-12 flex justify-center">
        <div
          role="tablist"
          aria-label="Kategori portofolio"
          className="flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-sm"
        >
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-3 text-[13px] font-semibold transition-colors sm:gap-2 sm:px-6 sm:text-sm ${
                tab === id
                  ? 'bg-blue-600 text-white shadow-[0_0_24px_-6px_rgba(124,58,237,0.75)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'projects' && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} onOpen={() => setSelected(project)} />
          ))}
        </div>
      )}

      {tab === 'certificates' && <Certificates />}
      {tab === 'stack' && <TechStack />}

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </SectionWrapper>
  );
}

// Gambar project. Kalau file belum ada / gagal dimuat, tampil ikon cadangan.
function ProjectMedia(props) {
  const { project, className, contain = false } = props;
  const [failed, setFailed] = useState(false);
  const Icon = PROJECT_ICONS[project.icon] ?? Globe;

  return (
    <div
      className={`relative overflow-hidden bg-linear-to-br from-blue-600/25 via-indigo-600/10 to-violet-600/25 ${className}`}
    >
      {project.image && !failed ? (
        <img
          src={project.image}
          alt={`Tampilan ${project.title}`}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full ${contain ? 'object-contain' : 'object-cover'} object-center transition-transform duration-500 group-hover:scale-105`}
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <Icon
            size={46}
            strokeWidth={1.4}
            className="text-blue-300 transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className={`${card} group flex flex-col overflow-hidden transition-colors hover:border-blue-400/40`}>
      <ProjectMedia project={project} className="aspect-video" />
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="mb-2 text-xl font-bold leading-snug text-white">{project.title}</h3>
        <p className="mb-5 text-sm leading-relaxed text-slate-400">{project.summary}</p>
        <div className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-4">
          <ProjectTechIcons tags={project.tags} />
          <button
            type="button"
            onClick={onOpen}
            title={`Lihat detail ${project.title}`}
            aria-label={`Lihat detail ${project.title}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-blue-400/50 hover:bg-blue-600 hover:text-white"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  // Lewat portal supaya tampil di atas navbar.
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/10 bg-[#0b1020] shadow-2xl"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid min-w-0 md:h-[520px] md:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
          <ProjectMedia
            project={project}
            contain
            className="h-[260px] min-w-0 rounded-t-3xl p-3 sm:h-[320px] md:h-full md:rounded-l-3xl md:rounded-tr-none md:p-5"
          />
          <div className="relative flex min-w-0 flex-col p-5 sm:p-6 md:p-8">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup detail proyek"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <X size={18} />
            </button>
            <h3 id="project-modal-title" className="mb-4 pr-12 text-xl font-bold leading-snug text-white sm:text-2xl md:mb-5 md:text-3xl">
              {project.title}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-slate-400">{project.summary}</p>
            <ul className="mb-8 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-300 marker:text-blue-500">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="mt-auto border-t border-white/[0.07] pt-5">
              <p className="mb-3 text-xs font-bold tracking-widest text-blue-400">TECH STACK</p>
              <ProjectTechIcons tags={project.tags} size={24} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => (
          <article key={cert.title} className={`${card} overflow-hidden`}>
            {cert.image ? (
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Lihat sertifikat: ${cert.title}`}
                className="group relative block aspect-video w-full cursor-zoom-in overflow-hidden bg-[#080b14]"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/75 to-transparent px-4 pb-4 pt-10 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  Lihat sertifikat
                </span>
              </button>
            ) : (
              <div className="flex aspect-video items-center justify-center bg-linear-to-br from-blue-600/25 via-indigo-600/10 to-gold-400/15">
                <Award size={46} strokeWidth={1.4} className="text-gold-300" />
              </div>
            )}
            <div className="p-5 sm:p-6">
              <h3 className="mb-3 text-lg font-bold leading-snug text-white sm:text-xl">{cert.title}</h3>
              <p className="text-sm leading-relaxed text-slate-300">
                {cert.role}, {cert.issuer}
              </p>
              <p className="mt-2 text-sm text-slate-500">{cert.date}</p>
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-blue-400/50 hover:bg-blue-600 hover:text-white"
                aria-label={`Lihat sertifikat: ${cert.title}`}
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {selectedCert && <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />}
      </AnimatePresence>
    </>
  );
}

function CertificateModal({ cert, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Sertifikat: ${cert.title}`}
        className="relative flex max-h-[92vh] max-w-[94vw] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#080b14] shadow-2xl"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup sertifikat"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#080b14]/90 text-white shadow-lg transition-colors hover:border-blue-400/50 hover:bg-blue-600"
        >
          <X size={20} />
        </button>
        <img
          src={cert.image}
          alt={cert.title}
          className="block max-h-[92vh] max-w-[94vw] object-contain"
        />
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function TechTile({ item }) {
  const { Icon, color } = TECH_ICONS[item.key];
  return (
    <li className={`${card} flex flex-col items-center justify-center gap-4 px-4 py-8 transition-colors hover:border-blue-400/40`}>
      <Icon size={44} style={{ color }} aria-hidden="true" />
      <span className="text-center text-sm font-bold text-white">{item.label}</span>
    </li>
  );
}

function TechStack() {
  return (
    <div>
      <h3 className="mb-4 text-sm font-bold tracking-widest text-blue-400">HARD SKILL </h3>
      <ul className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {skills.web.map((item) => (
          <TechTile key={item.key} item={item} />
        ))}
      </ul>

      <h3 className="mb-4 text-sm font-bold tracking-widest text-blue-400">UI/UX</h3>
      <ul className="mb-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {skills.design.map((item) => (
          <TechTile key={item.key} item={item} />
        ))}
      </ul>

      <h3 className="mb-4 text-sm font-bold tracking-widest text-blue-400">SOFT SKILL</h3>
      <ul className="flex flex-wrap gap-3">
        {skills.soft.map((skill) => (
          <li key={skill} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}