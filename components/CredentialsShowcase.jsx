import { aboutData } from '@/data/portfolioData';

export default function CredentialsShowcase() {
  return (
    <div className="mt-12 space-y-10">
      {/* Education Cards Grid */}
      <div className="grid gap-5 md:grid-cols-3">
        {aboutData.education.map((edu) => (
          <article
            key={edu.institution}
            className="flex flex-col justify-between rounded-2xl border border-[var(--line2)] bg-[var(--card)] p-6 transition-colors duration-300 hover:border-[var(--accent)]/50"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[var(--fg3)]">
                  {edu.period}
                </span>
                {edu.inProgress ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line2)] bg-[var(--chip)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg2)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--leaf)]" />
                    In Progress
                  </span>
                ) : (
                  edu.grade && (
                    <span className="rounded-full border border-[var(--line)] bg-[var(--card2)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg2)]">
                      {edu.grade}
                    </span>
                  )
                )}
              </div>

              <h3 className="mt-4 font-sans text-lg font-medium leading-snug tracking-[-0.015em] text-[var(--fg)]">
                {edu.institution}
              </h3>

              <p className="mt-1.5 font-serif text-base italic text-[var(--accent)]">
                {edu.degree}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Collapsible Certifications Accordion */}
      <details className="group rounded-2xl border border-[var(--line)] bg-[var(--card)]/50 px-6 py-4 transition-colors open:border-[var(--line2)] open:bg-[var(--card)]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em] text-[var(--fg2)]">
          <span>Certifications ({aboutData.certifications.length})</span>
          <span
            aria-hidden="true"
            className="text-base leading-none text-[var(--accent)] transition-transform duration-300 group-open:rotate-45"
          >
            +
          </span>
        </summary>

        <ul className="mt-5 divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {aboutData.certifications.map((cert) => (
            <li
              key={cert.title}
              className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 text-sm"
            >
              <span className="font-medium text-[var(--fg)]">{cert.title}</span>
              <span className="font-mono text-xs text-[var(--fg3)]">{cert.issuer}</span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
