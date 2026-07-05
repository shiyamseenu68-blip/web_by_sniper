'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, Star, GitFork, Users, BookOpen, ExternalLink, GitCommit } from 'lucide-react';

const REPOS = [
  { name: 'Pen-code.shiyam', desc: 'Online HTML CSS JavaScript editor', lang: 'JavaScript', color: '#f7df1e', stars: 3, forks: 1 },
  { name: 'Fruit-Frenzy', desc: 'Browser game built with JavaScript', lang: 'JavaScript', color: '#f7df1e', stars: 2, forks: 0 },
  { name: 'shiyam-portfolio', desc: 'Premium personal developer portfolio', lang: 'TypeScript', color: '#3178c6', stars: 5, forks: 1 },
  { name: 'js-compiler', desc: 'JavaScript code compiler for browser', lang: 'JavaScript', color: '#f7df1e', stars: 4, forks: 2 },
  { name: 'story-hub', desc: 'Creative story reading platform', lang: 'HTML', color: '#e44d26', stars: 1, forks: 0 },
  { name: 'personal-portfolio-v1', desc: 'First personal developer portfolio', lang: 'HTML', color: '#e44d26', stars: 2, forks: 0 },
];

const STATS = [
  { icon: BookOpen, label: 'Repositories', value: '12+', color: '#00d4ff' },
  { icon: Star, label: 'Total Stars', value: '20+', color: '#f5c518' },
  { icon: GitFork, label: 'Forks', value: '5+', color: '#10b981' },
  { icon: Users, label: 'Followers', value: 'Growing', color: '#a855f7' },
];

export default function GitHubSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="github" className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #010108 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #f5c518, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Open Source</p>
          <h2 className="section-title text-white mb-4">
            GitHub <span className="gradient-text-gold">Profile</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            Explore my repositories, contributions, and open source projects on GitHub.
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="featured-card p-8 mb-10"
        >
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #24292e, #444d56)', border: '2px solid rgba(255,255,255,0.1)' }}>
                <Github size={36} className="text-white" />
              </div>
              <div>
                <h3 className="text-white text-xl font-black">Shiyam</h3>
                <p className="text-white/40 text-sm">@shiyamseenu68-blip</p>
                <p className="text-white/60 text-sm mt-1">Web Developer · Problem Solver · Always Learning</p>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map((stat) => (
                <div key={stat.label} className="glass-card p-4 text-center">
                  <stat.icon size={18} style={{ color: stat.color }} className="mx-auto mb-2" />
                  <div className="text-xl font-black text-white">{stat.value}</div>
                  <div className="text-xs text-white/40">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contribution graph placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="glass-card p-6 mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <GitCommit size={18} className="text-[#00d4ff]" />
            <h3 className="text-white font-bold">Contribution Activity</h3>
          </div>
          {/* Contribution grid */}
          <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(52, 1fr)' }}>
            {Array.from({ length: 364 }, (_, i) => {
              const level = Math.random();
              const opacity = level < 0.6 ? 0.05 : level < 0.75 ? 0.25 : level < 0.88 ? 0.5 : level < 0.95 ? 0.75 : 1;
              return (
                <div
                  key={i}
                  className="aspect-square rounded-sm"
                  style={{ background: `rgba(0,212,255,${opacity})` }}
                />
              );
            })}
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-white/30">Less</span>
            <div className="flex gap-1">
              {[0.05, 0.25, 0.5, 0.75, 1].map((o, i) => (
                <div key={i} className="w-3 h-3 rounded-sm" style={{ background: `rgba(0,212,255,${o})` }} />
              ))}
            </div>
            <span className="text-xs text-white/30">More</span>
          </div>
        </motion.div>

        {/* Repos grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {REPOS.map((repo, i) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
              className="glass-card p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <BookOpen size={15} className="text-[#00d4ff]" />
                  <span className="text-white font-bold text-sm">{repo.name}</span>
                </div>
              </div>
              <p className="text-white/40 text-xs mb-4 leading-relaxed">{repo.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-white/30">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: repo.color }} />
                    {repo.lang}
                  </span>
                  <span className="flex items-center gap-1"><Star size={11} />{repo.stars}</span>
                  <span className="flex items-center gap-1"><GitFork size={11} />{repo.forks}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center"
        >
          <a
            href="https://github.com/shiyamseenu68-blip/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon inline-flex items-center gap-2"
          >
            <Github size={16} />
            View All Repositories
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
