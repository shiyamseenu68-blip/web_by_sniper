'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Phone, MessageSquare, Send, Github, Linkedin, Instagram, CheckCircle } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  const CONTACT_INFO = [
    { icon: Mail, label: 'Primary Email', value: 'shiyamdev@gmail.com', href: 'mailto:shiyamdev@gmail.com', color: '#00d4ff' },
    { icon: Mail, label: 'Alt Email', value: 'shiyamseenu66@gmail.com', href: 'mailto:shiyamseenu66@gmail.com', color: '#f5c518' },
    { icon: Phone, label: 'Phone', value: '+91 8668098302', href: 'tel:+918668098302', color: '#10b981' },
  ];

  const SOCIALS = [
    { icon: Github, label: 'GitHub', href: 'https://github.com/shiyamseenu68-blip/', color: '#ffffff' },
    { icon: Linkedin, label: 'LinkedIn', href: 'http://www.linkedin.com/in/shiyam-s/', color: '#0077b5' },
    { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/the_invisible_paradox?igsh=dHV6dHNxdHlhdnF2', color: '#e1306c' },
  ];

  return (
    <section id="contact" className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #000000 0%, #020215 50%, #000000 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-[0.04]"
          style={{ background: 'radial-gradient(ellipse, #00d4ff, transparent)' }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-3">Get in touch</p>
          <h2 className="section-title text-white mb-4">
            Let&apos;s <span className="gradient-text-blue">Connect</span>
          </h2>
          <p className="section-subtitle max-w-lg mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you. Reach out through any channel below.
          </p>
          <div className="neon-divider w-24 mt-6 mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-white text-2xl font-black mb-2">Say Hello 👋</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                I&apos;m always open to new opportunities, collaborations, or just a friendly chat about tech. Drop me a message!
              </p>
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              {CONTACT_INFO.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 glass-card p-4 group"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${info.color}15`, border: `1px solid ${info.color}30` }}>
                    <info.icon size={18} style={{ color: info.color }} />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs mb-0.5">{info.label}</div>
                    <div className="text-white text-sm font-medium">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social */}
            <div>
              <h4 className="text-white/50 text-xs font-semibold tracking-widest uppercase mb-4">Follow Me</h4>
              <div className="flex gap-3">
                {SOCIALS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 text-white/40 transition-all duration-300 hover:-translate-y-1 hover:border-opacity-50"
                    style={{ '--hover-color': social.color } as React.CSSProperties}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.color = social.color;
                      (e.currentTarget as HTMLElement).style.borderColor = `${social.color}50`;
                      (e.currentTarget as HTMLElement).style.background = `${social.color}10`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.color = '';
                      (e.currentTarget as HTMLElement).style.borderColor = '';
                      (e.currentTarget as HTMLElement).style.background = '';
                    }}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="featured-card p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse block" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Available for Opportunities</div>
                <div className="text-white/40 text-xs">Open to freelance, internships & full-time roles</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="glass-card p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.2)' }}>
                  <MessageSquare size={18} className="text-[#00d4ff]" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Send a Message</h3>
                  <p className="text-white/40 text-xs">I&apos;ll reply within 24 hours</p>
                </div>
              </div>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle size={48} className="text-green-400 mx-auto mb-4" />
                  <h3 className="text-white text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-white/50 text-sm">Thank you for reaching out. I&apos;ll get back to you soon!</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-white/50 text-xs font-medium mb-1.5 block">Your Name</label>
                    <input
                      className="form-input"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs font-medium mb-1.5 block">Email Address</label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs font-medium mb-1.5 block">Message</label>
                    <textarea
                      className="form-input resize-none"
                      placeholder="Tell me about your project or just say hello..."
                      rows={5}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-solid w-full flex items-center justify-center gap-2 py-3"
                  >
                    {loading ? (
                      <><span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />Sending...</>
                    ) : (
                      <><Send size={16} />Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
