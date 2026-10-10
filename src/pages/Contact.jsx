import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { profile } from '../data/profile';

export const Contact = () => {
  useScrollReveal();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formName, setFormName] = useState('');
  const [formSubject, setFormSubject] = useState('');
  const [formMessage, setFormMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleMailtoSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formSubject ? `[Portfolio Inquiry] ${formSubject}` : `[Portfolio Inquiry] From ${formName || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `Hi Nil,\n\n${formMessage}\n\nBest regards,\n${formName}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const contactCards = [
    {
      id: 'email',
      name: 'Primary Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      badge: 'DIRECT INBOX',
      badgeBg: 'var(--coral)',
      badgeColor: '#fff',
      actionLabel: 'Send Email ↗',
      icon: '✉️',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn Profile',
      value: 'linkedin.com/in/nil-lad',
      href: profile.social.linkedin,
      badge: 'CAREER & NETWORK',
      badgeBg: 'var(--sky-blue)',
      badgeColor: '#000',
      actionLabel: 'Connect ↗',
      icon: '💼',
    },
    {
      id: 'github',
      name: 'GitHub Profile',
      value: 'github.com/Ladnil03',
      href: profile.social.github,
      badge: 'CODE REPOSITORIES',
      badgeBg: 'var(--yellow)',
      badgeColor: '#000',
      actionLabel: 'View Repos ↗',
      icon: '🐙',
    },
    {
      id: 'kaggle',
      name: 'Kaggle Profile',
      value: 'kaggle.com',
      href: profile.social.kaggle,
      badge: 'DATA SCIENCE & ML',
      badgeBg: 'var(--sky-blue)',
      badgeColor: '#000',
      actionLabel: 'View Kaggle ↗',
      icon: '📊',
    },
  ];

  return (
    <div className="overflow-x-hidden py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* ─── PAGE HEADER ─── */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="section-number">DISPATCH // 03</span>
            <span className="brutal-label bg-[var(--yellow)]">LET'S CONNECT</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-4">
            INITIATE
            <br />
            <span className="relative inline-block">
              COMMUNICATION
              <span className="absolute -bottom-2 left-0 w-full h-3 bg-[var(--coral)] -z-10" />
            </span>
          </h1>

          <p className="font-body text-base md:text-lg max-w-2xl opacity-80 leading-relaxed mb-6">
            Looking for an engineer who builds robust backend architectures, RAG pipelines, or
            multi-agent security systems? Have an interesting hackathon or engineering challenge?
            Reach out through any of these verified channels.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCopyEmail}
              className="brutal-btn px-4 py-2 bg-[var(--yellow)] font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5"
              style={{ borderRadius: 0 }}
            >
              <span>{copiedEmail ? 'Copied to Clipboard! ✓' : 'Copy Email Address'}</span>
            </button>
            <span className="font-mono text-xs opacity-60">
              Location: {profile.location} • Typically responds within 24h
            </span>
          </div>
        </div>

        {/* ─── CONTACT CARDS GRID ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {contactCards.map((card) => (
            <div
              key={card.id}
              className="scroll-reveal brutal-card p-6 flex flex-col justify-between"
              style={{ borderRadius: '2px' }}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{card.icon}</span>
                  <span
                    className="brutal-label"
                    style={{ background: card.badgeBg, color: card.badgeColor }}
                  >
                    {card.badge}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold mb-1">{card.name}</h3>
                <p className="font-mono text-sm opacity-80 break-all mb-4">{card.value}</p>
              </div>

              <div className="pt-3 border-t-2 border-black">
                <a
                  href={card.href}
                  target={card.href.startsWith('mailto:') || card.href.startsWith('tel:') ? undefined : '_blank'}
                  rel={card.href.startsWith('mailto:') || card.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                  className="brutal-btn w-full block text-center py-2 px-3 bg-[var(--background)] font-mono text-xs font-bold uppercase"
                  style={{ borderRadius: 0 }}
                >
                  {card.actionLabel}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ─── DIRECT MESSAGE COMPOSER ─── */}
        <section className="scroll-reveal mb-16 pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <span className="section-number mb-2 block">QUICK COMPOSER</span>
              <h2 className="font-display text-3xl sm:text-4xl font-black mb-3">
                Send a Direct Message
              </h2>
              <p className="font-body text-sm opacity-80 leading-relaxed mb-6">
                This form prepares a direct draft to <strong>{profile.email}</strong> using your default
                email client. Honest, zero tracking, and immediate.
              </p>

              <div className="brutal-card p-4 bg-[rgba(116,185,255,0.15)] mb-4">
                <div className="font-mono text-xs font-bold uppercase tracking-wider mb-1">
                  Availability Notice
                </div>
                <p className="font-body text-xs opacity-80 leading-relaxed">
                  Open for full-time engineering opportunities, summer & winter internships, research
                  fellowships, and high-impact freelance consulting.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form onSubmit={handleMailtoSubmit} className="brutal-card p-6 sm:p-8 space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5">
                    Your Name / Organization
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Alex Smith, Tech Lead @ Acme Corp"
                    className="w-full px-3 py-2.5 font-body text-sm brutal-border bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--coral)]"
                    style={{ borderRadius: 0 }}
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5">
                    Subject / Topic
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    placeholder="e.g. Backend Role / RAG System Project"
                    className="w-full px-3 py-2.5 font-body text-sm brutal-border bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--coral)]"
                    style={{ borderRadius: 0 }}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs font-bold uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Describe your project, timeline, role details, or question..."
                    className="w-full px-3 py-2.5 font-body text-sm brutal-border bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--coral)]"
                    style={{ borderRadius: 0 }}
                  />
                </div>

                <button
                  type="submit"
                  className="brutal-btn w-full py-3.5 px-6 bg-[var(--coral)] text-white font-display text-base font-bold uppercase tracking-wider"
                  style={{ borderRadius: 0 }}
                >
                  Draft in Email Client ✉️
                </button>
                <p className="font-mono text-[0.65rem] opacity-50 text-center">
                  Will trigger mailto:ladnil03@gmail.com with your prefilled subject & message.
                </p>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};