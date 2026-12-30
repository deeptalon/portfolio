/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Profile } from './components/Profile';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { Timeline } from './components/Timeline';
import { BeyondCoding } from './components/BeyondCoding';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { useProfilePhoto } from './hooks/useLocalMedia';
import { PROFILE } from './data/profile';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const { photoSrc, handleUpload, clearPhoto } = useProfilePhoto();

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleDownloadResume = useCallback(() => {
    const link = document.createElement('a');
    link.href = PROFILE.resumePdfUrl;
    link.download = PROFILE.resumeDownloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#08090D] text-[#F5F5F7]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-[#477BFF] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Preloader onComplete={handleIntroComplete} />

        <Navbar onDownloadResume={handleDownloadResume} />

        <main id="main-content">
          <Hero
            introDone={introDone}
            photoSrc={photoSrc}
            onUploadPhoto={handleUpload}
            onClearPhoto={clearPhoto}
            onDownloadResume={handleDownloadResume}
          />

          <About
            onDownloadResume={handleDownloadResume}
            onPreviewResume={() => setResumeOpen(true)}
          />

          <Profile
            photoSrc={photoSrc}
            onUploadPhoto={handleUpload}
            onClearPhoto={clearPhoto}
          />

          <Education />

          <Experience />

          <Projects />

          <Skills />

          <Achievements />

          <Timeline />

          <BeyondCoding />

          <Contact />
        </main>

        <Footer />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onDownloadPdf={handleDownloadResume}
        />
      </div>
    </MotionConfig>
  );
}
