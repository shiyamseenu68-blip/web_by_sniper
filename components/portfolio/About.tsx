'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { MapPin, Rocket, Heart, Zap } from 'lucide-react';

const STATS = [
  { value: '12+', label: 'Projects Built' },
  { value: '5+', label: 'Tech Skills' },
  { value: '1+', label: 'Years Coding' },
  { value: '100%', label: 'Dedication' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Get to know me</p>
          <h2 className="section-title text-white mb-4">
            About <span className="gradient-text-blue">Me</span>
          </h2>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={16} className="text-[#00d4ff]" />
              <span className="text-white/50 text-sm">India</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              Hello! I&apos;m <span className="gradient-text-gold">Shiyam</span>
            </h3>
            <div className="space-y-4 text-white/65 leading-relaxed text-[15px]">
              <p>
                A passionate and self-motivated web developer from India. I enjoy building modern websites, web applications, creative tools, games, and developer utilities.
              </p>
              <p>
                My journey started with learning HTML, and today I build responsive websites, JavaScript applications, code editors, and interactive user experiences. Every day I improve my knowledge and continue exploring new technologies.
              </p>
              <p>
                I believe in continuous learning, solving real-world problems, and creating projects that showcase creativity and technical skills.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {['Web Dev', 'JavaScript', 'Frontend', 'DSA', 'Problem Solving', 'AI Learning', 'Open Source'].map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium text-[#00d4ff] border border-[#00d4ff]/20"
                  style={{ background: 'rgba(0,212,255,0.06)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Quote + Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Quote card */}
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-4 left-4 text-6xl font-black text-[#00d4ff]/10 leading-none select-none">&ldquo;</div>
              <div className="relative z-10">
                <p className="text-2xl font-black text-white leading-snug tracking-tight">
                  {['Dream.', 'Learn.', 'Code.', 'Build.', 'Repeat.'].map((word, i) => (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.12 }}
                      className={`block ${i % 2 === 0 ? 'gradient-text-blue' : 'text-white/80'}`}
                    >
                      {word}
                    </motion.span>
                  ))}
                </p>
              </div>
              <div className="absolute bottom-4 right-6 text-6xl font-black text-[#f5c518]/10 leading-none select-none">&rdquo;</div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="glass-card p-5 text-center"
                >
                  <div className="text-3xl font-black gradient-text-mixed mb-1">{stat.value}</div>
                  <div className="text-white/40 text-xs font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Traits */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Rocket, label: 'Fast Learner' },
                { icon: Heart, label: 'Passionate' },
                { icon: Zap, label: 'Creative' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="glass-card p-4 text-center flex flex-col items-center gap-2">
                  <Icon size={20} className="text-[#00d4ff]" />
                  <span className="text-xs text-white/60 font-medium">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
