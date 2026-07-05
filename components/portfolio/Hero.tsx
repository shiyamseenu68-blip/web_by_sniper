'use client';
import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, MessageCircle, Briefcase, ChevronDown, Github, Linkedin, Instagram } from 'lucide-react';
import Image from 'next/image';

const TITLES = [
  'Web Developer',
  'Frontend Developer',
  'JavaScript Developer',
  'Creative Programmer',
  'Problem Solver',
  'AI Enthusiast',
  'Future Full Stack Developer',
  'DSA Learner',
  'GitHub Explorer',
  'Always Learning',
];

function useTypewriter(words: string[], speed = 80, deleteSpeed = 40, pause = 1800) {
  const [text, setText] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout: NodeJS.Timeout;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }, deleting ? deleteSpeed : speed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIdx, words, speed, deleteSpeed, pause]);

  return text;
}

function Particle({ style }: { style: React.CSSProperties }) {
  return <div className="particle" style={style} />;
}

export default function Hero() {
  const typedText = useTypewriter(TITLES);
  const mouseRef = useRef({ x: 0, y: 0 });
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(600px circle at ${e.clientX}px ${e.clientY}px, rgba(0,212,255,0.04), transparent 60%)`;
      }
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  const particles = Array.from({ length: 20 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    width: `${Math.random() * 4 + 2}px`,
    height: `${Math.random() * 4 + 2}px`,
    background: i % 3 === 0 ? '#00d4ff' : i % 3 === 1 ? '#f5c518' : '#ffffff',
    animationDuration: `${Math.random() * 10 + 8}s`,
    animationDelay: `${Math.random() * 10}s`,
    opacity: Math.random() * 0.5 + 0.2,
  }));

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 20% 50%, #050520 0%, #000000 50%, #000510 100%)' }}
    >
      {/* Mouse spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 pointer-events-none transition-all duration-300" />

      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(circle, #00d4ff, transparent)', animation: 'glow-pulse 6s ease-in-out infinite' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: 'radial-gradient(circle, #f5c518, transparent)', animation: 'glow-pulse 8s ease-in-out infinite 2s' }} />
        {/* Star grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          opacity: 0.1,
        }} />
        {/* Particles */}
        {particles.map((p, i) => (
          <Particle key={i} style={p} />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 pt-24 pb-16">

          {/* Left: Text content */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="section-label mb-4"
            >
              Welcome to my portfolio
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl sm:text-2xl text-white/60 font-light mb-2"
            >
              Hello, I&apos;m
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-6"
              style={{ letterSpacing: '-0.03em' }}
            >
              <span className="gradient-text-mixed">SHIYAM</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-2 mb-6 h-10"
            >
              <span className="text-lg sm:text-2xl font-semibold text-white/80">{typedText}</span>
              <span className="typewriter-cursor" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-white/50 text-sm sm:text-base max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Passionate developer from India building modern websites, applications, games, and creative tools.
              Always learning. Always building.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
            >
              <button
                className="btn-solid flex items-center gap-2"
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Eye size={16} />
                Explore Projects
              </button>
              <a
                href="https://shiyam-site.vercel.app/#"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon flex items-center gap-2"
              >
                <Download size={16} />
                Download Resume
              </a>
              <button
                className="btn-gold flex items-center gap-2"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Briefcase size={16} />
                Hire Me
              </button>
              <button
                className="btn-neon flex items-center gap-2"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <MessageCircle size={16} />
                Contact Me
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              <a href="https://github.com/shiyamseenu68-blip/" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/40 transition-all duration-300 hover:-translate-y-1">
                <Github size={18} />
              </a>
              <a href="http://www.linkedin.com/in/shiyam-s/" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/40 transition-all duration-300 hover:-translate-y-1">
                <Linkedin size={18} />
              </a>
              <a href="https://www.instagram.com/the_invisible_paradox?igsh=dHV6dHNxdHlhdnF2" target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-white/50 hover:text-[#00d4ff] hover:border-[#00d4ff]/40 transition-all duration-300 hover:-translate-y-1">
                <Instagram size={18} />
              </a>
            </motion.div>
          </div>

          {/* Right: Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex-shrink-0 flex items-center justify-center"
          >
            <div className="relative">
              {/* Orbiting elements */}
              <div className="absolute inset-0 pointer-events-none">
                {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      width: '8px',
                      height: '8px',
                      marginLeft: '-4px',
                      marginTop: '-4px',
                      background: i % 2 === 0 ? '#00d4ff' : '#f5c518',
                      borderRadius: '50%',
                      boxShadow: `0 0 8px ${i % 2 === 0 ? '#00d4ff' : '#f5c518'}`,
                      animation: `orbit ${6 + i}s linear infinite`,
                      animationDelay: `${deg / 60}s`,
                      transformOrigin: '50% 50%',
                    }}
                  />
                ))}
              </div>

              {/* Outer ring */}
              <div className="absolute inset-[-20px] rounded-full border border-[#00d4ff]/10 animate-spin"
                style={{ animationDuration: '20s' }} />
              <div className="absolute inset-[-40px] rounded-full border border-[#f5c518]/10 animate-spin"
                style={{ animationDuration: '30s', animationDirection: 'reverse' }} />

              {/* Profile container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full profile-glow">
                {/* Gradient border */}
                <div className="absolute inset-0 rounded-full p-[3px]"
                  style={{ background: 'linear-gradient(135deg, #00d4ff, #f5c518, #00d4ff)' }}>
                  <div className="w-full h-full rounded-full overflow-hidden bg-black">
                    <Image
                      src="/images/ChatGPT_Image_Jun_26,_2026,_05_08_06_PM.png"
                      alt="Shiyam - Web Developer"
                      fill
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>
                {/* Spotlight sweep */}
                <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                  <div className="absolute top-0 left-0 w-[30px] h-full bg-white/10 -skew-x-12"
                    style={{ animation: 'sweep 4s ease-in-out infinite 2s' }} />
                </div>
              </div>

              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)', backdropFilter: 'blur(10px)' }}
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white">Available for hire</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center gap-2 pb-8"
        >
          <span className="text-xs text-white/30 tracking-widest uppercase">Scroll to explore</span>
          <ChevronDown size={20} className="text-[#00d4ff] animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
