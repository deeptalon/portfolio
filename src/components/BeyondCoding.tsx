import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Compass, BookOpen, Plus, Trash2, X } from 'lucide-react';
import { BEYOND_CODING } from '../data/profile';
import { useGalleryPhotos, type LocalGalleryPhoto } from '../hooks/useLocalMedia';
import { SectionHeading, SectionReveal, EASE_OUT_EXPO } from './MotionPrimitives';

const ICONS = {
  photography: Camera,
  travel: Compass,
  teaching: BookOpen,
};

export function BeyondCoding() {
  const { photos, addPhoto, removePhoto } = useGalleryPhotos();
  const [uploadCategory, setUploadCategory] = useState<'photography' | 'travel'>('photography');
  const [lightbox, setLightbox] = useState<LocalGalleryPhoto | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const triggerUpload = (category: 'photography' | 'travel') => {
    setUploadCategory(category);
    fileInputRef.current?.click();
  };

  return (
    <section
      id="beyond"
      className="border-t border-white/[0.06] bg-[#101116]/60 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionReveal>
          <SectionHeading
            eyebrow="Personal"
            title="Life Beyond Technology."
            description="Perspectives shaped outside the terminal — through visual storytelling, exploration, and teaching."
          />
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BEYOND_CODING.map((item, idx) => {
            const Icon = ICONS[item.id];
            return (
              <SectionReveal key={item.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#15171F] p-7">
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#101116] text-[#477BFF]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-[#F5F5F7]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#477BFF]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#9295A1]">
                      {item.description}
                    </p>
                  </div>

                  {item.id !== 'teaching' && (
                    <button
                      type="button"
                      onClick={() => triggerUpload(item.id === 'photography' ? 'photography' : 'travel')}
                      className="mt-6 inline-flex items-center gap-1.5 self-start text-xs font-medium text-[#F5F5F7] transition-colors hover:text-[#477BFF]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview {item.id === 'photography' ? 'a photograph' : 'a travel shot'}</span>
                    </button>
                  )}
                </article>
              </SectionReveal>
            );
          })}
        </div>

        {/* Hidden local image input for real photography gallery previews */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          aria-label="Add real photography to gallery preview"
          className="sr-only"
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            files.forEach((file) => {
              addPhoto(file, uploadCategory, file.name.replace(/\.[^.]+$/, ''));
            });
            e.target.value = '';
          }}
        />

        {/* Editorial Photography Gallery Strip */}
        <SectionReveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                Photography &amp; Travel Gallery
              </h3>
              <p className="mt-0.5 text-xs text-[#9295A1]">
                Reserved for Deepak&apos;s actual photographs — preview local shots directly in this gallery.
              </p>
            </div>
            <button
              type="button"
              onClick={() => triggerUpload('photography')}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-4 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-white/25 hover:bg-white/[0.07]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Photo</span>
            </button>
          </div>

          {photos.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#15171F]"
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(photo)}
                    className="block aspect-[4/3] w-full overflow-hidden text-left"
                    aria-label={`Open ${photo.caption}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </button>
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#F5F5F7]">
                        {photo.caption}
                      </p>
                      <p className="text-[11px] capitalize text-[#9295A1]">
                        {photo.category}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      aria-label={`Remove ${photo.caption}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#9295A1] transition-colors hover:bg-white/[0.06] hover:text-[#F5F5F7]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { label: 'Photography Frame 01', hint: 'Street, light & perspective' },
                { label: 'Travel Frame 02', hint: 'Places & landscapes' },
                { label: 'Photography Frame 03', hint: 'Moments & details' },
              ].map((slot) => (
                <button
                  key={slot.label}
                  type="button"
                  onClick={() => triggerUpload(slot.label.startsWith('Travel') ? 'travel' : 'photography')}
                  className="group flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-[#08090D]/60 p-6 text-center transition-colors hover:border-[#477BFF]/45 hover:bg-[#15171F]/60"
                >
                  <Camera className="h-5 w-5 text-[#9295A1] transition-colors group-hover:text-[#477BFF]" aria-hidden="true" />
                  <p className="mt-3 text-xs font-medium text-[#F5F5F7]">{slot.label}</p>
                  <p className="mt-1 text-[11px] text-[#9295A1]">{slot.hint}</p>
                </button>
              ))}
            </div>
          )}
        </SectionReveal>
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#08090D]/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photograph viewer"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#101116] text-[#F5F5F7] hover:bg-[#15171F]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
            <motion.figure
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-4xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101116]"
            >
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-auto object-contain"
              />
              <figcaption className="flex items-center justify-between gap-4 border-t border-white/[0.08] px-5 py-3 text-xs text-[#9295A1]">
                <span className="font-medium text-[#F5F5F7]">{lightbox.caption}</span>
                <span className="capitalize">{lightbox.category}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
