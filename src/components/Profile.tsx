import { PROFILE } from '../data/profile';
import { PortraitFrame } from './PortraitFrame';
import { SectionReveal } from './MotionPrimitives';

interface ProfileProps {
  photoSrc: string | null;
  onUploadPhoto: (file: File | null) => void;
  onClearPhoto: () => void;
}

const IDENTITY_POINTS = [
  { label: 'Institution', value: PROFILE.institution },
  { label: 'Program', value: PROFILE.degree },
  { label: 'Current Status', value: `${PROFILE.academicStatus} · Expected ${PROFILE.expectedGraduation}` },
  { label: 'Primary Interests', value: 'Data Science, Data Analytics, AI, Machine Learning & Research' },
];

export function Profile({ photoSrc, onUploadPhoto, onClearPhoto }: ProfileProps) {
  return (
    <section className="border-t border-white/[0.06] bg-[#08090D] py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <SectionReveal className="lg:col-span-5">
            <PortraitFrame
              photoSrc={photoSrc}
              onUpload={onUploadPhoto}
              onClear={onClearPhoto}
              variant="editorial"
            />
          </SectionReveal>

          <SectionReveal delay={0.08} className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-[#477BFF]">Profile</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl">
              Data-Driven Thinking. AI-Powered Innovation.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#9295A1] sm:text-base">
              I’m passionate about transforming complex data into meaningful insights and building intelligent solutions. Through academic learning, research, and hands-on projects, I explore data science, machine learning, and AI while developing a strong foundation in analytical thinking and problem-solving.
            </p>

            <dl className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {IDENTITY_POINTS.map((point) => (
                <div
                  key={point.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-medium text-[#9295A1] sm:col-span-4">
                    {point.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#F5F5F7] sm:col-span-8">
                    {point.value}
                  </dd>
                </div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
