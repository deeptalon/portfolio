import { Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading, SectionReveal } from './MotionPrimitives';

interface AboutProps {
  onDownloadResume: () => void;
  onPreviewResume: () => void;
}

export function About({ onDownloadResume, onPreviewResume }: AboutProps) {
  return (
    <section
      id="about"
      className="border-t border-white/[0.06] bg-[#101116]/60 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionReveal className="lg:col-span-7">
            <SectionHeading eyebrow="About" title="Beyond the Code." />

            <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#9295A1] sm:text-base">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-xs text-[#477BFF]">Career Objective</p>
              <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-[#F5F5F7] sm:text-base">
                {PROFILE.careerObjective}
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1} className="lg:col-span-5 lg:flex lg:flex-col lg:justify-end">
            <div className="rounded-2xl border border-white/[0.08] bg-[#15171F] p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-[#9295A1]">PROFESSIONAL PROFILE</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F5F7]">
                    My Resume
                  </h3>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#101116] text-[#477BFF]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#9295A1]">
                Explore my academic journey at IIT Patna, research experience, technical projects, and expertise in Data Science, Machine Learning, and AI. A concise overview of my skills, experience, and technical contributions.
              </p>

              <div className="mt-6 flex items-center gap-3 text-xs text-[#9295A1] border-t border-white/[0.06] pt-4">
                <span>PDF Document</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>A4 Print-Ready</span>
                <span aria-hidden="true" className="text-white/20">·</span>
                <span>{PROFILE.resumeUpdated}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#477BFF] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3A6DF0]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onPreviewResume}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.03] px-5 text-sm font-medium text-[#F5F5F7] whitespace-nowrap transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
