import { Award, GraduationCap } from 'lucide-react';
import { aboutData } from '@/data/portfolioData';

export default function CredentialsShowcase() {
  return (
    <div className="mt-8 space-y-10 border-b border-white/[0.08] pb-10">
      {/* Education — Contained Inner Hover Lift (Never Crosses Dividers) */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9CE231]">
          Education
        </p>
        <ul className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {aboutData.education.map((edu) => (
            <li
              key={edu.institution}
              className="group overflow-hidden px-2 py-5 transition-colors duration-300 hover:bg-white/[0.03] sm:px-3"
            >
              <div className="flex items-start gap-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1e1c1a] text-[#9CE231] transition-colors duration-300 group-hover:bg-[#9CE231] group-hover:text-[#151312]">
                  <GraduationCap className="h-4 w-4" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-white transition-colors group-hover:text-[#9CE231] sm:text-base">
                      {edu.degree}
                    </p>
                    <span className="shrink-0 text-xs font-medium text-zinc-400">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-zinc-400 sm:text-sm">
                    <span>{edu.institution}</span>
                    {edu.grade && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`whitespace-nowrap ${
                            edu.inProgress ? 'font-semibold text-[#9CE231]' : ''
                          }`}
                        >
                          {edu.grade}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Certifications — Contained Inner Hover Lift (Never Crosses Dividers) */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9CE231]">
          Certifications
        </p>
        <ul className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {aboutData.certifications.map((cert) => (
            <li
              key={cert.title}
              className="group overflow-hidden px-2 py-5 transition-colors duration-300 hover:bg-white/[0.03] sm:px-3"
            >
              <div className="flex items-start gap-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1e1c1a] text-[#9CE231] transition-colors duration-300 group-hover:bg-[#9CE231] group-hover:text-[#151312]">
                  <Award className="h-4 w-4" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-white transition-colors group-hover:text-[#9CE231] sm:text-base">
                      {cert.title}
                    </p>
                    <span className="mt-0.5 shrink-0 text-xs font-semibold text-[#9CE231]">
                      Verified
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400 sm:text-sm">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
