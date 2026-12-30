import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/education';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

export function Education() {
  const [featured, ...others] = EDUCATION;

  return (
    <section
      id="education"
      className="border-t border-white/[0.06] bg-[#101116]/60 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic Foundations."
            description="Structured grounding in computer science, data analytics, mathematics, and quantitative reasoning."
          />
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Prominent IIT Patna Card */}
          <SectionReveal className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#477BFF]/30 bg-[#15171F] p-8 shadow-[0_0_80px_rgba(71,123,255,0.06)]">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#477BFF]/30 bg-[#477BFF]/10 text-[#477BFF]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs tabular-nums text-[#9295A1]">
                    {featured.period}
                  </p>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-[#F5F5F7] sm:text-[1.65rem]">
                  {featured.institution}
                </h3>
                <p className="mt-2 text-base font-medium text-[#477BFF]">
                  {featured.degree}
                </p>
                <p className="mt-1 text-xs text-[#9295A1]">
                  {featured.status}
                  <span className="mx-2 text-white/20" aria-hidden="true">·</span>
                  {featured.location}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-[#9295A1]">
                  {featured.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#477BFF]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/[0.08] pt-5">
                <span className="text-xs font-medium text-[#9295A1]">
                  {featured.scoreLabel}
                </span>
                <span className="font-display text-3xl font-bold tabular-nums text-[#F5F5F7]">
                  {featured.scoreValue}
                </span>
              </div>
            </article>
          </SectionReveal>

          {/* Secondary Academic Records */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {others.map((edu, index) => (
              <SectionReveal key={edu.id} delay={0.08 * (index + 1)} className="flex-1">
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#15171F] p-7 transition-colors hover:border-white/[0.16]">
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#9295A1]">
                      <span className="font-mono tabular-nums">{edu.period}</span>
                      <span>{edu.status}</span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#F5F5F7]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#9295A1]">{edu.degree}</p>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-xs text-[#9295A1]">{edu.scoreLabel}</span>
                    <span className="font-display text-2xl font-semibold tabular-nums text-[#F5F5F7]">
                      {edu.scoreValue}
                    </span>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
