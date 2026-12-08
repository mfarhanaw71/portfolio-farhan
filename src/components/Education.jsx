import { Briefcase, Flag, GraduationCap } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import { education, experience } from '../data/profile';

const card = 'rounded-2xl border border-white/10 bg-[#0b1020]/60 backdrop-blur-sm';

export default function Education() {
  return (
    <SectionWrapper id="experience">
      <h2 className="mb-10 text-center text-4xl font-extrabold tracking-tight text-white md:mb-12 md:text-6xl">Experience</h2>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-14">
        {/* Pendidikan */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className={`${card} p-6`}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/15 text-blue-400">
              <GraduationCap size={24} />
            </div>
            <p className="mb-1 text-sm font-semibold text-blue-400">Pendidikan</p>
            <h3 className="text-2xl font-bold text-white">{education.Major}</h3>
            <p className="mt-1 text-slate-400">{education.faculty}</p>
            <p className="mt-4 font-semibold text-slate-200">{education.program}</p>
            <p className="mt-4 inline-flex items-baseline gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              <span className="text-sm text-slate-400">IPK</span>
              <span className="text-xl font-extrabold text-white">{education.gpa}</span>
            </p>
          </div>
        </div>

        {/* Pengalaman */}
        <ol className="relative space-y-5 border-l border-white/10 pl-5 sm:space-y-6 sm:pl-8">
          {experience.map((item) => {
            const Icon = item.kind === 'org' ? Flag : Briefcase;
            return (
              <li key={`${item.org}-${item.role}`} className="relative">
                <span
                  className="absolute -left-[27px] top-7 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-[#050510] sm:-left-[39px]"
                  aria-hidden="true"
                />
                <article className={`${card} p-6 transition-colors hover:border-blue-400/30`}>
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600/15 text-blue-400">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold leading-snug text-white">{item.role}</h3>
                        <p className="text-sm text-slate-400">{item.org}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                      {item.period}
                    </span>
                  </div>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-400 marker:text-blue-500">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </SectionWrapper>
  );
}