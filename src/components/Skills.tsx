import { Code2, BarChart3, BrainCircuit, Cpu, Wrench, Compass } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

const CATEGORY_ICONS = [
  Code2,
  BarChart3,
  BrainCircuit,
  Cpu,
  Wrench,
  Compass,
];

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/[0.06] bg-[#08090D] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="My Technical Arsenal."
            description="Tools, frameworks, and theoretical foundations I use across analysis, modeling, deep learning, and software development."
          />
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            return (
              <SectionReveal key={category.id} delay={idx * 0.05}>
                <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#15171F] p-7 transition-colors duration-200 hover:border-white/[0.16]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tabular-nums text-[#477BFF]">
                      {category.index}
                    </span>
                    <Icon className="h-4.5 w-4.5 text-[#9295A1]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F5F7]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9295A1]">
                    {category.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-x-2.5 gap-y-2 border-t border-white/[0.06] pt-5 text-sm text-[#F5F5F7]/90">
                    {category.skills.map((skill, sIdx) => (
                      <li key={skill} className="inline-flex items-center gap-2.5">
                        <span>{skill}</span>
                        {sIdx < category.skills.length - 1 && (
                          <span aria-hidden="true" className="text-white/20">
                            ·
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
