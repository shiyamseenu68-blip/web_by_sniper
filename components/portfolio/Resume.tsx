'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download, Eye, User, GraduationCap, Code2, FolderOpen, Award } from 'lucide-react';

const SECTIONS = [
  {
    icon: User,
    title: 'Professional Summary',
    content: 'Passionate web developer from India with strong skills in HTML, CSS, JavaScript and responsive design. Self-motivated learner committed to building modern, interactive web experiences and solving real-world problems through code.',
    color: '#00d4ff',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    content: 'Currently pursuing studies while simultaneously self-learning web development, DSA, and modern JavaScript frameworks. Dedicated to continuous improvement through practical projects and online resources.',
    color: '#f5c518',
  },
  {
    icon: Code2,
    title: 'Skills',
    content: 'HTML5 · CSS3 · JavaScript · Responsive Design · Git · GitHub · VS Code · Frontend Development · DSA · Problem Solving · UI Design · Creative Thinking',
    color: '#a855f7',
  },
  {
    icon: FolderOpen,
    title: 'Projects',
    content: '12+ projects including personal portfolios, JavaScript games, code editors, compilers, story hubs, song converters, and developer tools. All projects demonstrate hands-on application of web development skills.',
    color: '#10b981',
  },
  {
    icon: Award,
    title: 'Certifications',
    content: 'Currently working towards certifications in Web Development and JavaScript. Committed to validating skills through recognized credentials.',
    color: '#f97316',
  },
];

export default function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #01010a 50%, #000000 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">My background</p>
          <h2 className="section-title text-white mb-4">
            My <span className="gradient-text-blue">Resume</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            A snapshot of my professional background, education, and accomplishments.
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left: Resume preview */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="featured-card p-8 text-center">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #f5c518)' }}>
                <span className="text-3xl font-black text-black">S</span>
              </div>
              <h3 className="text-white text-xl font-black mb-1">Shiyam</h3>
              <p className="text-[#00d4ff] text-sm mb-1">Web Developer</p>
              <p className="text-white/40 text-xs mb-6">India</p>

              <div className="space-y-2 text-left mb-8">
                {['shiyamdev@gmail.com', 'shiyamseenu66@gmail.com', '+91 8668098302'].map(item => (
                  <div key={item} className="text-xs text-white/40 py-2 px-3 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.04)' }}>
                    {item}
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <a
                  href="https://shiyam-site.vercel.app/#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid flex items-center justify-center gap-2 w-full"
                >
                  <Eye size={16} />
                  View Resume
                </a>
                <a
                  href="https://shiyam-site.vercel.app/#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon flex items-center justify-center gap-2 w-full"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Sections */}
          <div className="lg:col-span-2 space-y-4">
            {SECTIONS.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className="glass-card p-6 flex gap-4"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${section.color}15`, border: `1px solid ${section.color}30` }}>
                  <section.icon size={18} style={{ color: section.color }} />
                </div>
                <div>
                  <h3 className="text-white font-bold mb-2">{section.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{section.content}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
