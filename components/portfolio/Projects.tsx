'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Lock, Wrench, Globe, Code2 } from 'lucide-react';

type Project = {
  id: number;
  title: string;
  description: string;
  url?: string;
  status?: 'maintenance' | 'private';
  statusText?: string;
  tags: string[];
  accent: string;
};

const PROJECTS: Project[] = [
  {
    id: 1, title: 'Personal Portfolio', description: 'Personal developer portfolio created using HTML, CSS and JavaScript.',
    url: 'https://shiyam-persnal-webcom.netlify.app/', tags: ['HTML', 'CSS', 'JavaScript'], accent: '#00d4ff',
  },
  {
    id: 2, title: 'Graphic Design Portfolio', description: 'Creative design portfolio showcasing my graphic design work.',
    url: 'https://mr-path.my.canva.site/design-graphic-design-portfolio-website-in-black-white-dark-classic-minimal-style',
    tags: ['Design', 'Canva', 'Portfolio'], accent: '#f5c518',
  },
  {
    id: 3, title: 'Fruit Frenzy Game', description: 'A fun browser game built using JavaScript.',
    url: 'https://huggingface.co/spaces/shiyam09879/fruit-frenzy', tags: ['JavaScript', 'Game', 'HuggingFace'], accent: '#10b981',
  },
  {
    id: 4, title: 'Tic Tac Toe Game', description: 'Classic Tic Tac Toe game developed by me.',
    status: 'private', statusText: 'Contact Shiyam for access.', tags: ['JavaScript', 'Game'], accent: '#a855f7',
  },
  {
    id: 5, title: 'SMS Boom', description: 'An experimental messaging project currently under development.',
    status: 'maintenance', statusText: 'Under Maintenance', tags: ['Experimental', 'Dev'], accent: '#f97316',
  },
  {
    id: 6, title: 'Song Converter', description: 'A simple online song converter.',
    url: 'https://songsconvater.tiiny.site/', tags: ['Audio', 'Tool', 'Web App'], accent: '#ec4899',
  },
  {
    id: 7, title: 'Story Hub', description: 'Website for reading and sharing creative stories.',
    url: 'https://darkstoryworld.tiiny.site/', tags: ['Stories', 'Reading', 'Creative'], accent: '#00d4ff',
  },
  {
    id: 8, title: 'Pen Code', description: 'Online HTML CSS JavaScript editor inspired by CodePen.',
    url: 'https://paradaxexe-commits.github.io/Pen-code.shiyam./', tags: ['Code Editor', 'JavaScript', 'Tool'], accent: '#f5c518',
  },
  {
    id: 9, title: 'JavaScript Compiler', description: 'Run JavaScript code directly inside your browser.',
    url: 'https://compliers.vercel.app/', tags: ['JavaScript', 'Compiler', 'Dev Tool'], accent: '#10b981',
  },
  {
    id: 10, title: 'Advanced JS Compiler', description: 'An advanced JavaScript compiler with enhanced execution capabilities.',
    url: 'https://complier-java.vercel.app/', tags: ['JavaScript', 'Advanced', 'Compiler'], accent: '#a855f7',
  },
  {
    id: 11, title: 'My First HTML Website', description: 'The very first website I built using only HTML. It represents the beginning of my web development journey.',
    url: 'https://firsttime-own-html-jc25.vercel.app/', tags: ['HTML', 'Beginner', 'First Project'], accent: '#e44d26',
  },
  {
    id: 12, title: 'My Second HTML Website', description: 'My second website built from scratch using only HTML, demonstrating improved layout and structure.',
    url: 'https://mysecond-html.vercel.app/', tags: ['HTML', 'Web', 'Project'], accent: '#00d4ff',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="project-card h-full flex flex-col"
    >
      {/* Top color bar */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }} />

      <div className="p-6 flex flex-col flex-1">
        {/* Number + title */}
        <div className="flex items-start justify-between mb-3">
          <span className="text-xs font-bold" style={{ color: `${project.accent}80` }}>
            {String(project.id).padStart(2, '0')}
          </span>
          {project.status === 'maintenance' && (
            <span className="maintenance-badge flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-orange-400"
              style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)' }}>
              <Wrench size={10} />
              Maintenance
            </span>
          )}
          {project.status === 'private' && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold text-purple-400"
              style={{ background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.25)' }}>
              <Lock size={10} />
              Private
            </span>
          )}
        </div>

        <h3 className="text-white font-bold text-lg mb-2 leading-snug group-hover:text-[#00d4ff] transition-colors">
          {project.title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed flex-1 mb-4">
          {project.description}
          {project.statusText && (
            <span className="block mt-1 text-xs font-medium" style={{ color: project.accent }}>
              {project.statusText}
            </span>
          )}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="px-2 py-0.5 rounded-md text-[11px] font-medium text-white/50"
              style={{ background: 'rgba(255,255,255,0.05)' }}>
              {tag}
            </span>
          ))}
        </div>

        {/* Action */}
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold mt-auto transition-all duration-200 hover:gap-3"
            style={{ color: project.accent }}
          >
            <ExternalLink size={14} />
            Visit Project
          </a>
        ) : project.status === 'private' ? (
          <div className="flex items-center gap-2 text-sm font-semibold text-white/25 mt-auto cursor-not-allowed">
            <Lock size={14} />
            Private Access
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm font-semibold text-orange-400/60 mt-auto">
            <Wrench size={14} />
            Under Development
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #010108 50%, #000000 100%)' }}>
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">What I&apos;ve built</p>
          <h2 className="section-title text-white mb-4">
            My <span className="gradient-text-blue">Projects</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            A collection of 12+ projects spanning games, tools, portfolios, and creative applications.
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-8 text-center"
        >
          {[
            { value: '12', label: 'Projects', icon: Code2 },
            { value: '5+', label: 'Live Sites', icon: Globe },
            { value: '3+', label: 'Dev Tools', icon: Code2 },
          ].map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3 glass-card px-6 py-4">
              <Icon size={20} className="text-[#00d4ff]" />
              <div className="text-left">
                <div className="text-2xl font-black gradient-text-mixed">{value}</div>
                <div className="text-xs text-white/40">{label}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
