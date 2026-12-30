import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { EASE_OUT_EXPO } from './MotionPrimitives';

const SESSION_KEY = 'dp_portfolio_intro_seen_v1';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [stage, setStage] = useState<'glow' | 'name' | 'tagline' | 'exit'>('glow');
  const [isReturning] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const finish = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
    onComplete();
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      finish();
      return;
    }

    if (isReturning) {
      const t1 = window.setTimeout(() => setStage('exit'), 280);
      const t2 = window.setTimeout(finish, 680);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const tName = window.setTimeout(() => setStage('name'), 420);
    const tTagline = window.setTimeout(() => setStage('tagline'), 1450);
    const tExit = window.setTimeout(() => setStage('exit'), 2700);
    const tDone = window.setTimeout(finish, 3380);

    return () => {
      window.clearTimeout(tName);
      window.clearTimeout(tTagline);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, isReturning]);

  useEffect(() => {
    if (!visible) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finish();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const letters = PROFILE.fullName.split('');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: stage === 'exit' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: isReturning ? 0.38 : 0.65, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#08090D]"
        >
          {/* Ambient radial glow emerging from center */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{
              opacity: stage === 'glow' ? 0.45 : stage === 'exit' ? 0.9 : 0.6,
              scale: stage === 'exit' ? 1.8 : 1,
            }}
            transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(71,123,255,0.22)_0%,rgba(139,92,246,0.08)_38%,rgba(8,9,13,0)_70%)] blur-2xl"
          />

          {/* Fine horizon sweep line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: stage === 'glow' ? 0.25 : stage === 'exit' ? 1.2 : 0.72,
              opacity: stage === 'exit' ? 0 : 0.55,
            }}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
            className="pointer-events-none mb-8 h-px w-64 origin-center bg-gradient-to-r from-transparent via-[#477BFF] to-transparent sm:w-96"
          />

          {isReturning ? (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="relative font-display text-2xl font-bold tracking-tight text-[#F5F5F7]"
            >
              DP<span className="text-[#477BFF]">.</span>
            </motion.p>
          ) : (
            <div className="relative px-6 text-center">
              <div
                aria-label={PROFILE.fullName}
                className="flex flex-wrap justify-center font-display text-2xl font-semibold tracking-[0.06em] text-[#F5F5F7] sm:text-4xl md:text-5xl"
              >
                {letters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                    animate={
                      stage === 'name' || stage === 'tagline' || stage === 'exit'
                        ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                        : { opacity: 0, y: 14, filter: 'blur(6px)' }
                    }
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.032,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={char === ' ' ? 'w-2.5 sm:w-3.5' : 'inline-block'}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={
                  stage === 'tagline' || stage === 'exit'
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="mt-5 font-mono text-xs tracking-[0.18em] text-[#9295A1] sm:text-[13px]"
              >
                {PROFILE.tagline}
              </motion.p>
            </div>
          )}

          {/* Skip Intro button */}
          <button
            type="button"
            onClick={finish}
            className="absolute bottom-8 right-6 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#9295A1] transition-colors hover:border-white/25 hover:text-[#F5F5F7] sm:bottom-10 sm:right-10"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
