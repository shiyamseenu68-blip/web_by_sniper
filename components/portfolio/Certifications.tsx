'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Clock } from 'lucide-react';

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Achievements</p>
          <h2 className="section-title text-white mb-4">
            <span className="gradient-text-gold">Certifications</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            Validating skills through recognized certifications and continuous learning.
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <div className="featured-card p-10 text-center">
            {/* Animated icon */}
            <div className="relative inline-flex items-center justify-center mb-6">
              <div className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: 'rgba(245,197,24,0.1)', border: '2px solid rgba(245,197,24,0.2)' }}>
                <Award size={36} className="text-[#f5c518]" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-[#f5c518]/20 animate-ping"
                style={{ animationDuration: '2s' }} />
            </div>

            <div className="flex items-center justify-center gap-2 mb-3">
              <Clock size={14} className="text-[#00d4ff]" />
              <span className="text-[#00d4ff] text-sm font-semibold">Coming Soon</span>
            </div>

            <h3 className="text-white text-2xl font-black mb-3">
              More Certifications
              <br />
              <span className="gradient-text-gold">Coming Soon...</span>
            </h3>

            <p className="text-white/45 text-sm leading-relaxed max-w-sm mx-auto">
              Currently working towards obtaining certifications in Web Development, JavaScript, and related technologies. Stay tuned for updates!
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {['HTML/CSS', 'JavaScript', 'React', 'Frontend Dev', 'Problem Solving'].map(cert => (
                <span key={cert} className="px-3 py-1.5 rounded-full text-xs font-medium text-white/40 border border-white/10">
                  {cert} — In Progress
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
