'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Code2, Palette, Globe, GitBranch, Github, Cpu, Layout, Layers,
  Brain, Lightbulb, Sparkles, Zap, BookOpen, SearchCode, Monitor
} from 'lucide-react';

const SKILLS = [
  { name: 'HTML5', icon: Code2, color: '#e44d26', level: 90 },
  { name: 'CSS3', icon: Palette, color: '#264de4', level: 85 },
  { name: 'JavaScript', icon: Zap, color: '#f7df1e', level: 80 },
  { name: 'Responsive Design', icon: Monitor, color: '#00d4ff', level: 88 },
  { name: 'Git', icon: GitBranch, color: '#f05032', level: 75 },
  { name: 'GitHub', icon: Github, color: '#ffffff', level: 80 },
  { name: 'VS Code', icon: Cpu, color: '#007acc', level: 90 },
  { name: 'Frontend Dev', icon: Layout, color: '#00d4ff', level: 82 },
  { name: 'DSA', icon: Brain, color: '#f5c518', level: 65 },
  { name: 'Problem Solving', icon: Lightbulb, color: '#f5c518', level: 78 },
  { name: 'Animations', icon: Sparkles, color: '#a855f7', level: 75 },
  { name: 'UI Design', icon: Globe, color: '#ec4899', level: 70 },
  { name: 'Creative Thinking', icon: Layers, color: '#10b981', level: 85 },
  { name: 'Quick Learner', icon: BookOpen, color: '#00d4ff', level: 92 },
  { name: 'Web Dev Tools', icon: SearchCode, color: '#f5c518', level: 80 },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #02020f 50%, #000000 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #f5c518, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">What I work with</p>
          <h2 className="section-title text-white mb-4">
            My <span className="gradient-text-gold">Skills</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="skill-card group"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${skill.color}18`, border: `1px solid ${skill.color}30` }}>
                    <skill.icon size={22} style={{ color: skill.color }} />
                  </div>
                </div>
                <span className="text-white/80 text-sm font-medium text-center leading-tight group-hover:text-white transition-colors">
                  {skill.name}
                </span>
                {/* Skill level bar */}
                <div className="w-full h-[3px] rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)` }}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.5 + i * 0.05 }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
