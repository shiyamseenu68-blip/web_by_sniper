'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Layers, Monitor, Sparkles, Code2, Gamepad2, Wrench, Brain, Lightbulb, TrendingUp } from 'lucide-react';

const FEATURES = [
  { icon: Code2, title: '20+ Personal Projects', desc: 'Built and deployed numerous projects across various domains', color: '#00d4ff' },
  { icon: Monitor, title: 'Responsive Websites', desc: 'Mobile-first designs that work perfectly on all screen sizes', color: '#f5c518' },
  { icon: Sparkles, title: 'Interactive UI', desc: 'Smooth animations and micro-interactions for enhanced UX', color: '#a855f7' },
  { icon: Layers, title: 'Creative Designs', desc: 'Unique, modern visual designs inspired by top-tier products', color: '#10b981' },
  { icon: Code2, title: 'JavaScript Apps', desc: 'Feature-rich JavaScript applications and utilities', color: '#f97316' },
  { icon: Gamepad2, title: 'Games', desc: 'Fun browser-based games built with pure JavaScript', color: '#ec4899' },
  { icon: Wrench, title: 'Developer Tools', desc: 'Code editors, compilers, and productivity utilities', color: '#00d4ff' },
  { icon: Brain, title: 'AI Learning', desc: 'Actively exploring artificial intelligence and machine learning', color: '#f5c518' },
  { icon: Lightbulb, title: 'Problem Solving', desc: 'Analytical approach to breaking down complex challenges', color: '#10b981' },
  { icon: TrendingUp, title: 'Continuous Improvement', desc: 'Dedicated to daily growth and skill development', color: '#a855f7' },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">What I offer</p>
          <h2 className="section-title text-white mb-4">
            Core <span className="gradient-text-gold">Features</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            Areas where I bring value and expertise to every project I work on.
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass-card p-6 group"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${feature.color}18`, border: `1px solid ${feature.color}30` }}>
                <feature.icon size={20} style={{ color: feature.color }} />
              </div>
              <h3 className="text-white font-bold text-sm mb-2 leading-snug">{feature.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
