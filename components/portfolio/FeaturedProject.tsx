'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Star, Globe, Layers, Zap } from 'lucide-react';

export default function FeaturedProject() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(ellipse, #00d4ff, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">Highlighted Work</p>
          <h2 className="section-title text-white mb-4">
            Featured <span className="gradient-text-blue">Project</span>
          </h2>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="featured-card p-8 md:p-12 relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left: Details */}
            <div>
              {/* Badge */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold"
                  style={{ background: 'linear-gradient(135deg, rgba(245,197,24,0.15), rgba(245,197,24,0.05))', border: '1px solid rgba(245,197,24,0.3)', color: '#f5c518' }}>
                  <Star size={14} fill="#f5c518" />
                  Featured Project
                </div>
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">
                Shiyam Premium
                <br />
                <span className="gradient-text-mixed">Portfolio</span>
              </h3>

              <p className="text-white/55 leading-relaxed mb-6 text-[15px]">
                My latest premium developer portfolio showcasing my skills, projects, achievements, and creative web development experience. Built with modern technologies and cutting-edge design principles.
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'].map(tech => (
                  <span key={tech} className="px-3 py-1 rounded-full text-xs font-medium text-[#00d4ff]"
                    style={{ background: 'rgba(0,212,255,0.08)', border: '1px solid rgba(0,212,255,0.15)' }}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://shiyam-site.vercel.app/#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid flex items-center gap-2"
                >
                  <ExternalLink size={16} />
                  Visit Live Site
                </a>
                <a
                  href="https://github.com/shiyamseenu68-blip/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon flex items-center gap-2"
                >
                  <Github size={16} />
                  Source Code
                </a>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Browser mockup */}
                <div className="rounded-2xl overflow-hidden border border-white/10"
                  style={{ background: 'rgba(10,15,35,0.8)', backdropFilter: 'blur(10px)' }}>
                  {/* Browser bar */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
                    <div className="w-3 h-3 rounded-full bg-red-400/60" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                    <div className="w-3 h-3 rounded-full bg-green-400/60" />
                    <div className="flex-1 mx-4 px-3 py-1 rounded-md text-xs text-white/30 text-center"
                      style={{ background: 'rgba(255,255,255,0.04)' }}>
                      shiyam-site.vercel.app
                    </div>
                  </div>
                  {/* Content preview */}
                  <div className="p-6 space-y-3">
                    <div className="h-8 rounded-lg w-3/4"
                      style={{ background: 'linear-gradient(90deg, rgba(0,212,255,0.15), rgba(245,197,24,0.08))' }} />
                    <div className="h-4 rounded w-full bg-white/5" />
                    <div className="h-4 rounded w-5/6 bg-white/5" />
                    <div className="h-4 rounded w-4/6 bg-white/5" />
                    <div className="mt-4 flex gap-2">
                      <div className="h-8 rounded-lg w-24 bg-[#00d4ff]/20" />
                      <div className="h-8 rounded-lg w-24 bg-white/[0.06]" />
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {[1,2,3].map(k => (
                        <div key={k} className="h-16 rounded-xl"
                          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(0,212,255,0.08)' }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating stats */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -right-4 glass-card px-4 py-3 flex items-center gap-2"
                >
                  <Globe size={16} className="text-[#00d4ff]" />
                  <div>
                    <div className="text-xs font-bold text-white">Live on Vercel</div>
                    <div className="text-[10px] text-white/40">Production</div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-4 -left-4 glass-card px-4 py-3 flex items-center gap-2"
                >
                  <Zap size={16} className="text-[#f5c518]" />
                  <div>
                    <div className="text-xs font-bold text-white">Premium UI</div>
                    <div className="text-[10px] text-white/40">Framer Motion</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
