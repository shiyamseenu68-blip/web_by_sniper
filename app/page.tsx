'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import VideoIntro from '@/components/portfolio/VideoIntro';
import ScrollProgress from '@/components/portfolio/ScrollProgress';
import Navbar from '@/components/portfolio/Navbar';
import Hero from '@/components/portfolio/Hero';
import About from '@/components/portfolio/About';
import Skills from '@/components/portfolio/Skills';
import FeaturedProject from '@/components/portfolio/FeaturedProject';
import Projects from '@/components/portfolio/Projects';
import Features from '@/components/portfolio/Features';
import Journey from '@/components/portfolio/Journey';
import Certifications from '@/components/portfolio/Certifications';
import Resume from '@/components/portfolio/Resume';
import GitHubSection from '@/components/portfolio/GitHubSection';
import Contact from '@/components/portfolio/Contact';
import Footer from '@/components/portfolio/Footer';

const CustomCursor = dynamic(() => import('@/components/portfolio/CustomCursor'), { ssr: false });
const BackToTop = dynamic(() => import('@/components/portfolio/BackToTop'), { ssr: false });

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      <VideoIntro onComplete={() => setIntroComplete(true)} />

      <AnimatePresence>
        {introComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <CustomCursor />
            <ScrollProgress />
            <Navbar />
            <main>
              <Hero />
              <About />
              <Skills />
              <FeaturedProject />
              <Projects />
              <Features />
              <Journey />
              <Certifications />
              <Resume />
              <GitHubSection />
              <Contact />
            </main>
            <Footer />
            <BackToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
