import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import { SectionHeading, SectionReveal, EASE_OUT_EXPO } from './MotionPrimitives';

export function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCES[0]?.id ?? null);

  return (
    <section
      id="experience"
      className="border-t border-white/[0.06] bg-[#08090D] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <SectionHeading
            eyebrow="Experience & Research"
            title="Experience That Builds Perspective."
            description="Exploring research and applied problem-solving across AI/LLM reliability, and data analytics through hands-on experience and technical learning."
          />
        </SectionReveal>

        <div className="mt-12 space-y-5">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <SectionReveal key={exp.id} delay={idx * 0.06}>
                <article
                  className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-white/[0.16] bg-[#15171F]'
                      : 'border-white/[0.08] bg-[#101116] hover:border-white/[0.14]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : exp.id)}
                    aria-expanded={isOpen}
                    className="flex w-full flex-col gap-4 p-6 text-left sm:flex-row sm:items-start sm:justify-between sm:p-8"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#9295A1]">
                        <span className="font-mono tabular-nums">{exp.period}</span>
                        <span aria-hidden="true" className="text-white/20">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {exp.location}
                        </span>
                        {exp.current && (
                          <>
                            <span aria-hidden="true" className="text-white/20">·</span>
                            <span className="font-medium text-[#22C55E]">Current</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#F5F5F7] sm:text-[1.35rem]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#477BFF]">
                        {exp.organization}
                        {exp.department ? `, ${exp.department}` : ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-start text-xs font-medium text-[#9295A1] sm:pt-1">
                      <span>{isOpen ? 'Hide details' : 'View details'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#F5F5F7]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/[0.06] px-6 pb-8 pt-6 sm:px-8">
                          <p className="max-w-3xl text-[15px] leading-relaxed text-[#9295A1]">
                            {exp.summary}
                          </p>

                          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
                            <div className="md:col-span-8">
                              <p className="font-mono text-xs text-[#9295A1]">
                                Focus Areas
                              </p>
                              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#F5F5F7]/90">
                                {exp.focusAreas.map((item, i) => (
                                  <li key={i} className="flex gap-3">
                                    <span
                                      aria-hidden="true"
                                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#477BFF]"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="md:col-span-4">
                              <p className="font-mono text-xs text-[#9295A1]">
                                Domains &amp; Tools
                              </p>
                              <p className="mt-3 text-sm leading-relaxed text-[#9295A1]">
                                {exp.technologies.join(' · ')}
                              </p>
                            </div>
                          </div>

                          {exp.note && (
                            <p className="mt-6 border-t border-white/[0.06] pt-4 text-xs text-[#9295A1]/85">
                              {exp.note}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
