import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownloadPdf: () => void;
}

export function ResumeModal({ open, onClose, onDownloadPdf }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#08090D]/88 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101116]"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#15171F] px-5 py-4 sm:px-6">
              <div>
                <p className="font-display text-sm font-semibold text-[#F5F5F7]">
                  Resume Preview
                </p>
                <p className="text-xs text-[#9295A1]">
                  {PROFILE.resumeDownloadName} · Updated {PROFILE.resumeUpdated}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:bg-white/[0.08]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#477BFF] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#3A6DF0]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] text-[#9295A1] transition-colors hover:text-[#F5F5F7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded Actual PDF */}
            <div className="flex-1 bg-[#0B0D12] p-3 sm:p-4">
              <iframe
                src={`${PROFILE.resumePdfUrl}#view=FitH`}
                title={`${PROFILE.fullName} Resume PDF`}
                className="h-[74vh] w-full rounded-xl border border-white/[0.08] bg-white"
              />
              <p className="mt-2.5 text-center text-[11px] text-[#9295A1]">
                If the preview does not appear on your device, use{' '}
                <a
                  href={PROFILE.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F5F5F7] underline decoration-white/30 underline-offset-2 hover:decoration-[#477BFF]"
                >
                  Open PDF
                </a>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={onDownloadPdf}
                  className="text-[#F5F5F7] underline decoration-white/30 underline-offset-2 hover:decoration-[#477BFF]"
                >
                  Download
                </button>
                .
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
