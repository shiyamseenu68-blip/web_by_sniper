'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Volume2, VolumeX } from 'lucide-react';

export default function VideoIntro({ onComplete }: { onComplete: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    // Show skip button after 1.5s
    const t = setTimeout(() => setShowSkip(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      if (video.duration) setProgress((video.currentTime / video.duration) * 100);
    };
    const onEnded = () => handleDismiss();

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);
    video.play().catch(() => {});

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(onComplete, 700);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[99999] bg-black flex items-center justify-center overflow-hidden"
        >
          {/* Video */}
          <video
            ref={videoRef}
            src="https://www.image2url.com/r2/default/videos/1783227111015-fae8b7c4-a380-40a3-be43-b98c8262e485.mp4"
            className="absolute inset-0 w-full h-full object-cover"
            muted
            playsInline
            autoPlay
            preload="auto"
          />

          {/* Dark overlay gradient */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.7) 100%)',
            }}
          />

          {/* Vignette */}
          <div className="absolute inset-0 pointer-events-none rounded-none"
            style={{ boxShadow: 'inset 0 0 120px rgba(0,0,0,0.5)' }} />

          {/* Top: Logo / branding */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute top-6 left-6 flex items-center gap-2"
          >
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #00d4ff, #0099cc)' }}>
              <span className="text-black font-black text-sm">S</span>
            </div>
            <span className="text-white font-black tracking-wider text-base"
              style={{ textShadow: '0 0 20px rgba(0,212,255,0.6)' }}>
              SHIYAM
            </span>
          </motion.div>

          {/* Top right: Mute toggle */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            onClick={toggleMute}
            className="absolute top-6 right-6 w-9 h-9 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}
            aria-label={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </motion.button>

          {/* Center text overlay — cinematic name reveal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center pointer-events-none select-none px-4"
          >
            <p className="text-xs font-semibold tracking-[0.4em] text-white/50 uppercase mb-3">
              Portfolio of
            </p>
            <h1
              className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tight text-white leading-none"
              style={{
                textShadow: '0 0 60px rgba(0,212,255,0.3), 0 0 120px rgba(0,212,255,0.1)',
                letterSpacing: '-0.03em',
              }}
            >
              SHIYAM
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.7 }}
              className="mt-4 text-sm sm:text-base font-medium tracking-[0.25em] uppercase"
              style={{ color: '#00d4ff', textShadow: '0 0 20px rgba(0,212,255,0.8)' }}
            >
              Web Developer &nbsp;&bull;&nbsp; Creative Programmer
            </motion.p>
          </motion.div>

          {/* Bottom bar: progress + skip */}
          <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between gap-4">
            {/* Progress bar */}
            <div className="flex-1 max-w-xs">
              <div className="h-[2px] rounded-full overflow-hidden bg-white/10">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #00d4ff, #f5c518)',
                    transition: 'width 0.3s linear',
                  }}
                />
              </div>
            </div>

            {/* Skip button */}
            <AnimatePresence>
              {showSkip && (
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  onClick={handleDismiss}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white hover:text-[#00d4ff] transition-all duration-200 hover:gap-2.5"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  Skip intro
                  <ChevronRight size={15} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
