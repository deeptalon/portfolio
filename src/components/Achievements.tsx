import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/profile';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="border-t border-white/[0.06] bg-[#08090D] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <SectionHeading
            eyebrow="Achievements & Recognition"
            title="Milestones & Recognition."
            description="Verified hackathon participation, research appointments, and academic milestones."
          />
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <SectionReveal key={item.id} delay={idx * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#15171F] p-7 transition-colors hover:border-white/[0.16]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-[#9295A1]">
                      {item.category}
                      <span className="mx-2 text-white/20" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.period}</span>
                    </span>
                    <Award className="h-4 w-4 shrink-0 text-[#477BFF]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-[#F5F5F7]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#477BFF]">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9295A1]">
                    {item.description}
                  </p>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
