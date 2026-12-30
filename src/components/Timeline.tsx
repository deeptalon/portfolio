import { JOURNEY_TIMELINE } from '../data/profile';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function Timeline() {
  return (
    <section
      id="journey"
      className="border-t border-white/[0.06] bg-[#101116]/60 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <SectionHeading
            eyebrow="Timeline"
            title="The Journey So Far."
            description="A chronological view of my academic progression, research milestones, and transition into applied AI and data science."
          />
        </SectionReveal>

        <ol className="relative mt-14 space-y-10 border-l border-white/[0.1] pl-7 sm:pl-10">
          {JOURNEY_TIMELINE.map((entry, idx) => (
            <SectionReveal key={`${entry.year}-${idx}`} delay={idx * 0.04}>
              <li className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[2.1rem] top-1.5 h-2.5 w-2.5 rounded-full border sm:-left-[2.85rem] ${
                    idx === JOURNEY_TIMELINE.length - 2
                      ? 'border-[#477BFF] bg-[#477BFF] shadow-[0_0_16px_rgba(71,123,255,0.6)]'
                      : 'border-white/25 bg-[#08090D]'
                  }`}
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-6">
                  <div className="sm:col-span-3">
                    <p className="font-mono text-xs font-medium tabular-nums text-[#477BFF]">
                      {entry.year}
                    </p>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                      {entry.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9295A1] sm:text-[15px]">
                      {entry.description}
                    </p>
                    {entry.detail && (
                      <p className="mt-2 font-mono text-xs tabular-nums text-[#9295A1]/80">
                        {entry.detail}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            </SectionReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
