import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface HeroProps {
  introDone: boolean;
  photoSrc: string | null;
  onUploadPhoto: (file: File | null) => void;
  onClearPhoto: () => void;
  onDownloadResume: () => void;
}

const SUMMARY_ITEMS = [
  { label: 'Program', value: 'B.Sc. CS & Data Analytics' },
  { label: 'Academic Standing', value: `${PROFILE.cpi} CPI` },
  { label: 'Expected Graduation', value: PROFILE.expectedGraduation },
  { label: 'Research Experience', value: 'IIT Patna' },
];

export function Hero({
  introDone,
  photoSrc,
  onUploadPhoto,
  onClearPhoto,
  onDownloadResume,
}: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-x-clip pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural ambient gradient behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(71,123,255,0.09)_0%,rgba(139,92,246,0.04)_40%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="surface-noise pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Typography, Intro & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="text-xs font-medium tracking-wide text-[#9295A1]"
            >
              <span className="text-[#22C55E]">Open</span> to internship opportunities
              <span className="mx-2 text-white/20" aria-hidden="true">·</span>
              {PROFILE.institutionShort}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mt-6 font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#F5F5F7]"
            >
              {PROFILE.heroHeadline}
              <span className="mt-2 block text-[#9295A1] font-semibold text-[clamp(1.75rem,3.3vw,2.7rem)] leading-[1.16] tracking-[-0.025em]">
                {PROFILE.heroSubheadline}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#9295A1] sm:text-base"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#477BFF] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3A6DF0]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/[0.12] bg-white/[0.03] px-5 text-sm font-medium text-[#F5F5F7] whitespace-nowrap transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex h-11 items-center px-3 text-sm font-medium text-[#9295A1] whitespace-nowrap transition-colors hover:text-[#F5F5F7]"
              >
                Let&apos;s Connect
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={introDone ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-6"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#9295A1] transition-colors hover:text-[#F5F5F7]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#9295A1] transition-colors hover:text-[#F5F5F7]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#9295A1] transition-colors hover:text-[#F5F5F7]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Portrait Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={
              introDone
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.96, y: 18 }
            }
            transition={{ duration: 0.75, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="w-full max-w-[420px] lg:max-w-none">
              <PortraitFrame
                photoSrc={photoSrc}
                onUpload={onUploadPhoto}
                onClear={onClearPhoto}
                variant="hero"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.65, delay: 0.36, ease: EASE_OUT_EXPO }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-8 md:grid-cols-4 lg:mt-16"
        >
          {SUMMARY_ITEMS.map((item) => (
            <div key={item.label}>
              <p className="text-xs text-[#9295A1]">{item.label}</p>
              <p className="mt-1.5 font-display text-sm font-semibold text-[#F5F5F7] tabular-nums sm:text-[15px]">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
