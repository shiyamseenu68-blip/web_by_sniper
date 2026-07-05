'use client';
import { Github, Linkedin, Instagram, Code2, Heart } from 'lucide-react';

export default function Footer() {
  const LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Journey', href: '#journey' },
    { label: 'GitHub', href: '#github' },
    { label: 'Contact', href: '#contact' },
  ];

  const SOCIALS = [
    { icon: Github, href: 'https://github.com/shiyamseenu68-blip/', label: 'GitHub' },
    { icon: Linkedin, href: 'http://www.linkedin.com/in/shiyam-s/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/the_invisible_paradox?igsh=dHV6dHNxdHlhdnF2', label: 'Instagram' },
  ];

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.04] overflow-hidden"
      style={{ background: '#000000' }}>
      {/* Top gradient */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, #00d4ff40, #f5c51840, transparent)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10 mb-12">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #0099cc)' }}>
                <Code2 size={16} className="text-black" />
              </div>
              <span className="text-white font-black text-xl tracking-wider">
                SHI<span className="gradient-text-blue">YAM</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-4">
              Passionate web developer from India building modern, creative, and impactful web experiences.
            </p>
            <div className="flex gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/10 text-white/40 hover:text-[#00d4ff] hover:border-[#00d4ff]/30 hover:bg-[#00d4ff]/05 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-4">Navigation</h4>
            <div className="grid grid-cols-2 gap-x-12 gap-y-2">
              {LINKS.map(link => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-white/50 text-sm hover:text-[#00d4ff] transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact quick */}
          <div>
            <h4 className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-4">Contact</h4>
            <div className="space-y-2">
              <a href="mailto:shiyamdev@gmail.com" className="block text-white/50 text-sm hover:text-[#00d4ff] transition-colors">
                shiyamdev@gmail.com
              </a>
              <a href="mailto:shiyamseenu66@gmail.com" className="block text-white/50 text-sm hover:text-[#00d4ff] transition-colors">
                shiyamseenu66@gmail.com
              </a>
              <a href="tel:+918668098302" className="block text-white/50 text-sm hover:text-[#00d4ff] transition-colors">
                +91 8668098302
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="neon-divider mb-8" />

        {/* Quote */}
        <div className="text-center mb-6">
          <p className="text-white/20 text-sm font-medium tracking-wider">
            Always Learning. &nbsp; Always Building. &nbsp; Keep Improving.
          </p>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-white/25 text-xs">
          <div className="flex items-center gap-1">
            Made with <Heart size={12} className="text-red-400 mx-1" fill="currentColor" /> by
            <span className="text-[#00d4ff] ml-1 font-semibold">Shiyam</span>
          </div>
          <div>&copy; 2026 Shiyam. All rights reserved.</div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
