import { techStackGroups } from '@/data/portfolioData';

export default function SkillsShowcase() {
  return (
    <div id="skills" className="scroll-mt-24 pt-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#9CE231]">
        Skills &amp; Tech Stack
      </p>

      <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {techStackGroups.map((group) => (
          <div
            key={group.category}
            className="group overflow-hidden px-2 py-4 transition-colors duration-300 hover:bg-white/[0.03] sm:px-3"
          >
            <div className="grid min-h-[44px] gap-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:grid-cols-[145px_1fr] sm:items-center sm:gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300 transition-colors group-hover:text-[#9CE231]">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#1e1c1a] px-2.5 py-1 text-xs font-medium text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
