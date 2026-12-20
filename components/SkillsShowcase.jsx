import { techStackGroups } from '@/data/portfolioData';

export default function SkillsShowcase() {
  return (
    <div id="skills" className="scroll-mt-24 pt-12">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg3)]">
          Technical Skills
        </p>
        <span className="font-mono text-[11px] text-[var(--fg3)]">
          5 core domains
        </span>
      </div>

      {/* 5-Column Editorial Skills Matrix */}
      <div className="grid divide-y divide-[var(--line)] overflow-hidden rounded-2xl border border-[var(--line2)] bg-[var(--card)]/75 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
        {techStackGroups.map((group) => (
          <div
            key={group.category}
            className="flex flex-col p-5 transition-colors duration-300 hover:bg-[var(--card2)]/50 sm:p-6"
          >
            <h3 className="border-b border-[var(--line)] pb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent)]">
              {group.category}
            </h3>

            <ul className="mt-4 space-y-2.5 text-[13.5px] text-[var(--fg2)]">
              {group.items.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-2 transition-colors duration-200 hover:text-[var(--fg)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]/60"
                  />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
