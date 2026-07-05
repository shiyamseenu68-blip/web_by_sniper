'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Zap, GitBranch, Globe, Gamepad2, FileCode, Wrench, Brain, Rocket } from 'lucide-react';

const MILESTONES = [
  { icon: Code2, title: 'Started Learning HTML', desc: 'The beginning of my coding journey', color: '#e44d26', year: '2023' },
  { icon: Palette, title: 'Learned CSS', desc: 'Discovered the art of styling web pages', color: '#264de4', year: '2023' },
  { icon: Zap, title: 'Learned JavaScript', desc: 'Brought interactivity and logic to my projects', color: '#f7df1e', year: '2023' },
  { icon: GitBranch, title: 'Git & GitHub', desc: 'Version control and open source contributions', color: '#f05032', year: '2024' },
  { icon: Globe, title: 'Built Portfolio', desc: 'Launched my first professional portfolio', color: '#00d4ff', year: '2024' },
  { icon: Gamepad2, title: 'Created Games', desc: 'Built browser-based games with JavaScript', color: '#10b981', year: '2024' },
  { icon: FileCode, title: 'Created Code Editors', desc: 'Built online code editors and compilers', color: '#a855f7', year: '2024' },
  { icon: Wrench, title: 'Developer Tools', desc: 'Built utilities for developers', color: '#f97316', year: '2025' },
  { icon: Brain, title: 'Learning AI', desc: 'Exploring artificial intelligence and ML', color: '#ec4899', year: '2025' },
  { icon: Rocket, title: 'Future Full Stack', desc: 'On the path to becoming a full stack developer', color: '#f5c518', year: 'Soon' },
];

export default function Journey() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="journey" className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #020210 50%, #000000 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/3 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">My story so far</p>
          <h2 className="section-title text-white mb-4">
            My <span className="gradient-text-blue">Journey</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            From writing my first line of HTML to building full applications — every step has been a learning experience.
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, transparent, #00d4ff40, #00d4ff40, transparent)' }} />

          <div className="space-y-8">
            {MILESTONES.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex items-center gap-6 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} flex-row`}
                >
                  {/* Card */}
                  <div className={`flex-1 glass-card p-5 ${isLeft ? 'md:text-right' : 'md:text-left'} text-left`}>
                    <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'} flex-row`}>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{ background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}30` }}>
                        {item.year}
                      </span>
                      <h3 className="text-white font-bold text-sm leading-snug">{item.title}</h3>
                    </div>
                    <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                  </div>

                  {/* Center dot */}
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center z-10 relative"
                      style={{ background: `${item.color}18`, border: `2px solid ${item.color}50`, boxShadow: `0 0 16px ${item.color}30` }}>
                      <item.icon size={16} style={{ color: item.color }} />
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
