'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return p + Math.random() * 12 + 3;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#000000' }}
        >
          {/* Animated background circles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
              style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #f5c518, transparent)' }} />
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 flex flex-col items-center gap-8"
          >
            {/* Spinning ring */}
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 rounded-full border-2 border-transparent"
                style={{ borderTopColor: '#00d4ff', animation: 'loading-spin 1s linear infinite' }} />
              <div className="absolute inset-2 rounded-full border-2 border-transparent"
                style={{ borderTopColor: '#f5c518', animation: 'loading-spin 1.5s linear infinite reverse' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-black gradient-text-blue">S</span>
              </div>
            </div>

            {/* Name */}
            <div className="text-center">
              <motion.h1
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-3xl font-black tracking-widest text-white mb-1"
                style={{ letterSpacing: '0.3em' }}
              >
                SHIYAM
              </motion.h1>
              <p className="text-xs tracking-widest text-white/40 uppercase">Portfolio Loading</p>
            </div>

            {/* Progress bar */}
            <div className="w-64">
              <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, #00d4ff, #f5c518)' }}
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <div className="mt-2 text-right text-xs text-white/30">{Math.min(Math.round(progress), 100)}%</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
