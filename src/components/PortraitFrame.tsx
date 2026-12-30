import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

interface PortraitFrameProps {
  photoSrc: string | null;
  onUpload?: (file: File | null) => void;
  onClear?: () => void;
  variant?: 'hero' | 'editorial';
}

/**
 * Displays Deepak's real portrait permanently with no change/upload overlay controls.
 * Gracefully shows the DP. studio card if /profile.jpg has not been placed in public/ yet.
 */
export function PortraitFrame({
  photoSrc,
  variant = 'hero',
}: PortraitFrameProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [photoSrc]);

  const showImage = Boolean(photoSrc && !imgError);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101116] ${
        variant === 'hero'
          ? 'aspect-square w-full max-w-[460px] lg:max-w-none'
          : 'aspect-square w-full'
      }`}
    >
      {showImage ? (
        <>
          <img
            src={photoSrc as string}
            alt={`Portrait of ${PROFILE.fullName}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090D]/75 via-[#08090D]/25 to-transparent" />
        </>
      ) : (
        <div className="relative flex h-full w-full flex-col justify-between p-7 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_22%,rgba(71,123,255,0.14)_0%,rgba(16,17,22,0)_62%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-xl border border-white/[0.06]"
          />

          <div className="relative flex items-center justify-between text-xs text-[#9295A1]">
            <span className="font-mono tracking-wide">{PROFILE.institutionShort}</span>
            <span className="font-mono tabular-nums">B.Sc. · 2027</span>
          </div>

          <div className="relative my-auto flex flex-col items-center text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/[0.12] bg-[#15171F]/85 shadow-[0_0_60px_rgba(71,123,255,0.12)] sm:h-32 sm:w-32">
              <span className="font-display text-3xl font-bold tracking-tight text-[#F5F5F7] sm:text-4xl">
                DP<span className="text-[#477BFF]">.</span>
              </span>
            </div>

            <p className="mt-6 font-display text-lg font-semibold text-[#F5F5F7]">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-xs text-[#9295A1]">
              {PROFILE.tagline}
            </p>
          </div>

          <div className="relative flex items-center justify-between text-[11px] text-[#9295A1]">
            <span>Data Science · AI · ML</span>
            <span className="font-mono tabular-nums">CPI {PROFILE.cpi}</span>
          </div>
        </div>
      )}
    </div>
  );
}
