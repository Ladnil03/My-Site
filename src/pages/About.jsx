import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import nilPhoto from '../assets/nil.jpg';
import childhood from '../assets/childhood.jpg';
import mom from '../assets/mom.jpg';
import momdada from '../assets/momdada.jpg';
import lad_family from '../assets/ladfamily.jpg';
import mountain from '../assets/mountain.jpg';
import river from '../assets/river.jpg';
import bridge from '../assets/bridge.jpg';
import night from '../assets/night.jpg';
import mahirat from '../assets/Mahirat.jpeg';
import rcb from '../assets/RCB .jpeg';
import rohirat from '../assets/ROHIRAT.jpeg';
import t20wc from '../assets/t20wc.jpeg';

export const About = () => {
  useScrollReveal();

  const [typedText, setTypedText] = useState('');
  const fullText = 'AI & Backend Engineer • Storyteller • Lifelong Learner';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 60);
    return () => clearInterval(timer);
  }, [fullText]);

  return (
    <div className="overflow-x-hidden py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* ─── PAGE HEADER ─── */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="section-number">SCRAPBOOK // 01</span>
            <span className="brutal-label bg-[var(--yellow)]">PERSONAL STORY</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-4">
            THE STORY BEHIND
            <br />
            <span className="relative inline-block">
              THE CODE
              <span className="absolute -bottom-2 left-0 w-full h-3 bg-[var(--coral)] -z-10" />
            </span>
          </h1>

          <div className="inline-block brutal-border-2 px-3 py-1.5 bg-[var(--background)] mb-4">
            <span className="font-mono text-xs sm:text-sm font-bold text-[var(--coral)]">
              &gt; {typedText}
              <span className="animate-pulse">_</span>
            </span>
          </div>

          <p className="font-body text-base md:text-lg max-w-2xl opacity-80 leading-relaxed">
            Beyond pull requests and backend architectures lies the journey that shaped my values:
            a village upbringing in Rumla, the independence of hostel life, a deep love for cricket,
            and an eye for nature photography.
          </p>
        </div>

        {/* ─── SECTION 1: ROOTS & JOURNEY ─── */}
        <section className="scroll-reveal mb-24 pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <div className="flex items-center gap-2 mb-8">
            <span className="section-number">CHAPTER 01</span>
            <span className="brutal-label bg-[var(--sky-blue)]">ORIGINS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Polaroid image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="polaroid-brutal -rotate-2 hover:rotate-0 transition-transform duration-300 max-w-sm w-full">
                <div className="aspect-[4/5] overflow-hidden brutal-border-2 bg-[var(--background)]">
                  <img
                    src={nilPhoto}
                    alt="Nil Lad portrait"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="polaroid-brutal-caption">Nil Lad — CHARUSAT AIML Undergrad</div>
                <div className="absolute -top-3 -right-3 sticker bg-[var(--yellow)]">Rumla to Hostel</div>
              </div>
            </div>

            {/* Narrative Cards */}
            <div className="lg:col-span-7 space-y-6">
              <div className="brutal-card p-6 md:p-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-3 h-3 bg-[var(--coral)] border border-black inline-block" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold">
                    Roots in Rumla & The Drive to Grow
                  </h3>
                </div>
                <p className="font-body text-sm sm:text-base opacity-85 leading-relaxed mb-4">
                  I come from <strong>Rumla</strong>, a peaceful village in Gujarat that instilled in me
                  the grounding values of humility, respect, and quiet perseverance. Growing up there
                  taught me that big ambitions don't need fancy beginnings—they just need relentless work.
                </p>
                <p className="font-body text-sm sm:text-base opacity-85 leading-relaxed">
                  I am currently in my undergraduate studies in <strong>Artificial Intelligence and Machine Learning (AIML)</strong> at{' '}
                  <strong>CHARUSAT University</strong>. Every semester is an opportunity to push past
                  theoretical bounds and build systems that solve real problems.
                </p>
              </div>

              <div className="brutal-card p-6 md:p-8 bg-[rgba(255,210,63,0.15)]">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-3 h-3 bg-[var(--yellow)] border border-black inline-block" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold">
                    The Turning Point: Hostel Life & Independence
                  </h3>
                </div>
                <p className="font-body text-sm sm:text-base opacity-85 leading-relaxed">
                  Moving away from the comfort of home to live independently in a hostel was a formative
                  milestone. It demanded real discipline: managing time, debugging life on the fly,
                  adapting to diverse perspectives, and cultivating self-reliance. That adaptability
                  transfers directly into how I navigate unpredictable production systems and rapid
                  hackathon environments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 2: FAMILY FOUNDATION ─── */}
        <section className="scroll-reveal mb-24 pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <div className="flex items-center gap-2 mb-4">
            <span className="section-number">CHAPTER 02</span>
            <span className="brutal-label bg-[var(--coral)] text-white">THE ANCHOR</span>
          </div>

          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-3">
              Family: My Foundation of Strength
            </h2>
            <p className="font-body text-sm sm:text-base opacity-80 leading-relaxed">
              Family is everything. Their unconditional faith and constant encouragement gave me
              the courage to venture out, embrace challenging engineering paths, and never back down.
            </p>
          </div>

          {/* Scrapbook Polaroid Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {/* The Lad Family */}
            <div className="polaroid-brutal rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={lad_family}
                  alt="The Lad Family portrait"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">The Lad Family</div>
              <div className="absolute -top-2.5 left-4 sticker bg-[var(--yellow)]">Core Bond</div>
            </div>

            {/* Parents */}
            <div className="polaroid-brutal -rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={momdada}
                  alt="My Parents"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">My Parents</div>
              <div className="absolute -top-2.5 right-4 sticker bg-[var(--coral)] text-white">Guiding Light</div>
            </div>

            {/* With Mom */}
            <div className="polaroid-brutal rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={mom}
                  alt="With Mom"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">With Mom</div>
              <div className="absolute -top-2.5 left-4 sticker bg-[var(--sky-blue)]">Warmth</div>
            </div>

            {/* Childhood Memories */}
            <div className="polaroid-brutal -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={childhood}
                  alt="Childhood Memories"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">Childhood Memories</div>
              <div className="absolute -top-2.5 right-4 sticker bg-[var(--yellow)]">Roots</div>
            </div>
          </div>

          {/* Family Values Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Unconditional Love', desc: 'The safe haven to return to, always', icon: '❤️' },
              { label: 'Sacrifice & Grit', desc: 'Watching them work hard inspired my work ethic', icon: '🌱' },
              { label: 'Shared Dreams', desc: 'Every win is dedicated to their blessings', icon: '✨' },
              { label: 'Lifelong Anchor', desc: 'Keeping me humble through every milestone', icon: '⚓' },
            ].map((v) => (
              <div key={v.label} className="brutal-card p-4">
                <span className="text-2xl mb-1 block">{v.icon}</span>
                <h4 className="font-display text-sm font-bold mb-1">{v.label}</h4>
                <p className="font-body text-xs opacity-70 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── SECTION 3: PHOTOGRAPHY & NATURE ─── */}
        <section className="scroll-reveal mb-24 pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <div className="flex items-center gap-2 mb-4">
            <span className="section-number">CHAPTER 03</span>
            <span className="brutal-label bg-[var(--yellow)]">CREATIVE LENS</span>
          </div>

          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-3">
              Through The Lens: Nature & Perspective
            </h2>
            <p className="font-body text-sm sm:text-base opacity-80 leading-relaxed">
              Photography is more than an aesthetic hobby—it is where I practice patience, composition,
              and seeing nuance. Nature never rushes, yet everything is accomplished.
            </p>
          </div>

          {/* Photo Gallery Polaroids */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="polaroid-brutal -rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={mountain}
                  alt="Mountain Vista photograph"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">Mountain Vista</div>
              <div className="absolute -top-2.5 left-4 sticker bg-[var(--yellow)]">Serenity</div>
            </div>

            <div className="polaroid-brutal rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={river}
                  alt="River Flow photograph"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">River Flow</div>
              <div className="absolute -top-2.5 right-4 sticker bg-[var(--sky-blue)]">Fluidity</div>
            </div>

            <div className="polaroid-brutal -rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={bridge}
                  alt="Bridge View photograph"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">Bridge View</div>
              <div className="absolute -top-2.5 left-4 sticker bg-[var(--coral)] text-white">Structure</div>
            </div>

            <div className="polaroid-brutal rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={night}
                  alt="Starry Night photograph"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">Starry Night</div>
              <div className="absolute -top-2.5 right-4 sticker bg-[var(--yellow)]">Infinity</div>
            </div>
          </div>

          <div className="brutal-card p-6 bg-[rgba(116,185,255,0.1)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h4 className="font-display text-lg font-bold">Explore My Full Photography Portfolio</h4>
              <p className="font-body text-xs sm:text-sm opacity-75">
                A dedicated web showcase featuring high-res landscapes and visual memories.
              </p>
            </div>
            <a
              href="https://photography-portfolio-nu-opal.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-btn px-5 py-2.5 bg-[var(--background)] font-mono text-xs font-bold whitespace-nowrap"
              style={{ borderRadius: 0 }}
            >
              Open Gallery ↗
            </a>
          </div>
        </section>

        {/* ─── SECTION 4: CRICKET PASSION ─── */}
        <section className="scroll-reveal mb-24 pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <div className="flex items-center gap-2 mb-4">
            <span className="section-number">CHAPTER 04</span>
            <span className="brutal-label bg-[var(--coral)] text-white">THE GENTLEMAN'S GAME</span>
          </div>

          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-3">
              Cricket: Strategy, Grit & Passion
            </h2>
            <p className="font-body text-sm sm:text-base opacity-80 leading-relaxed">
              Cricket was my childhood dream and remains my deepest sporting passion. It is a live
              masterclass in game theory, composure under pressure, and collective teamwork.
            </p>
          </div>

          {/* Cricket Polaroids Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div className="polaroid-brutal -rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={t20wc}
                  alt="T20 World Cup Triumph"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">T20 World Cup Triumph</div>
              <div className="absolute -top-2.5 left-4 sticker bg-[var(--yellow)]">Glory</div>
            </div>

            <div className="polaroid-brutal rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={mahirat}
                  alt="Mahi and Virat"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">Mahi & Virat (MahiRat)</div>
              <div className="absolute -top-2.5 right-4 sticker bg-[var(--sky-blue)]">Iconic Duo</div>
            </div>

            <div className="polaroid-brutal -rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={rohirat}
                  alt="Rohit and Virat"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">Rohit & Virat (RO-KO)</div>
              <div className="absolute -top-2.5 left-4 sticker bg-[var(--coral)] text-white">Legends</div>
            </div>

            <div className="polaroid-brutal rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="aspect-square overflow-hidden brutal-border-2 bg-[var(--background)]">
                <img
                  src={rcb}
                  alt="RCB Team celebration"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="polaroid-brutal-caption">RCB — Pure Emotion</div>
              <div className="absolute -top-2.5 right-4 sticker bg-[var(--yellow)]">Belief</div>
            </div>
          </div>

          {/* Cricket Lessons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="brutal-card p-6">
              <div className="font-mono text-xs font-bold text-[var(--coral)] mb-1">LESSON 01</div>
              <h4 className="font-display text-lg font-bold mb-2">Virat Kohli's Mentality</h4>
              <p className="font-body text-xs sm:text-sm opacity-80 leading-relaxed">
                Relentless fitness, fierce focus, and intense desire to win from any match situation.
                Whenever code fails or deadlines tighten, that same intensity keeps me locked in.
              </p>
            </div>

            <div className="brutal-card p-6">
              <div className="font-mono text-xs font-bold text-[var(--coral)] mb-1">LESSON 02</div>
              <h4 className="font-display text-lg font-bold mb-2">Strategic Patience</h4>
              <p className="font-body text-xs sm:text-sm opacity-80 leading-relaxed">
                Test matches aren't won in an over; complex distributed systems aren't built in an hour.
                Cricket taught me the quiet art of building partnerships ball by ball.
              </p>
            </div>

            <div className="brutal-card p-6">
              <div className="font-mono text-xs font-bold text-[var(--coral)] mb-1">LESSON 03</div>
              <h4 className="font-display text-lg font-bold mb-2">Composure Under Pressure</h4>
              <p className="font-body text-xs sm:text-sm opacity-80 leading-relaxed">
                Handling a tense run-chase is remarkably similar to resolving a critical production incident.
                Keep your head cool, rely on prepared fundamentals, and execute cleanly.
              </p>
            </div>
          </div>
        </section>

        {/* ─── SECTION 5: MILESTONE TIMELINE ─── */}
        <section className="scroll-reveal mb-24 pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <div className="flex items-center gap-2 mb-4">
            <span className="section-number">CHAPTER 05</span>
            <span className="brutal-label bg-[var(--yellow)]">JOURNEY IN DATES</span>
          </div>

          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-3">
              Chronology & Milestones
            </h2>
            <p className="font-body text-sm sm:text-base opacity-80 leading-relaxed">
              Every stage has added a new layer of knowledge, responsibility, and engineering depth.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                period: 'Sep 2026',
                title: 'PharmaVision Research Publication & ISBM Presentation',
                desc: 'Co-authored YOLOv8 defect detection research presented at ISBM 2026 Bangkok (Springer Nature partner), reporting 87.71% precision & 89.35% mAP@0.5.',
                tag: 'Research',
                tagBg: 'var(--coral)',
                tagColor: '#fff',
              },
              {
                period: 'Sep 2026',
                title: 'Chaos2Commit Hackathon — 2nd Runner-Up',
                desc: 'Awarded 2nd runner-up at CHARUSAT university hackathon building competitive solutions under intense time constraints.',
                tag: 'Hackathon',
                tagBg: 'var(--yellow)',
                tagColor: '#000',
              },
              {
                period: 'Jun – Oct 2026',
                title: 'Full-Stack Developer Intern @ Dezai',
                desc: 'Delivered faculty onboarding, role-based guards, Faculty Dashboard 2.0, and Enterprise Admin module with NestJS, Prisma, and PostgreSQL (14 commits in 13-member team).',
                tag: 'Internship',
                tagBg: 'var(--sky-blue)',
                tagColor: '#000',
              },
              {
                period: 'Jun – Sep 2026',
                title: 'Contributed to A2A Firewall Governance Mesh',
                desc: 'Engineered telemetry & observability module for zero-trust multi-agent security pipeline with OpenTelemetry, Jaeger, and async SQLAlchemy (serving 1,200 users).',
                tag: 'Open Source / Team',
                tagBg: 'var(--yellow)',
                tagColor: '#000',
              },
              {
                period: 'May – Jun 2026',
                title: 'Backend Developer Intern @ Esparse Matrix Solutions',
                desc: 'Architected Vidsnap AI reel platform as FastAPI modular monolith (8 domain modules), ARQ background queue, FFmpeg/Edge-TTS pipeline, and LiveKit watch rooms.',
                tag: 'Internship',
                tagBg: 'var(--sky-blue)',
                tagColor: '#000',
              },
              {
                period: 'Feb 2026',
                title: 'Codeversity National Hackathon & AI Workshop @ IIT Gandhinagar',
                desc: 'Competed nationally and attended intensive AI systems training on advanced architectures.',
                tag: 'Competition',
                tagBg: 'var(--coral)',
                tagColor: '#fff',
              },
              {
                period: 'Jan 2026',
                title: 'NVIDIA Certified: Getting Started with AI on Jetson Nano',
                desc: 'Official technical certification in edge computer vision inference and embedded model deployment.',
                tag: 'Certification',
                tagBg: 'var(--sky-blue)',
                tagColor: '#000',
              },
              {
                period: '2024 – Present',
                title: 'B.Tech in AIML @ CHARUSAT University',
                desc: 'Undergraduate engineering studies in Artificial Intelligence and Machine Learning with 7.8 CGPA.',
                tag: 'Academics',
                tagBg: 'var(--yellow)',
                tagColor: '#000',
              },
              {
                period: '2024',
                title: 'Class XII (GSEB Higher Secondary)',
                desc: 'Completed Higher Secondary schooling with 86.97% score.',
                tag: 'Education',
                tagBg: 'var(--background)',
                tagColor: '#000',
              },
              {
                period: '2022',
                title: 'Class X (GSEB Secondary Certificate)',
                desc: 'Graduated Secondary Schooling with 85.66% score.',
                tag: 'Education',
                tagBg: 'var(--background)',
                tagColor: '#000',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="brutal-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="brutal-label"
                      style={{ background: item.tagBg, color: item.tagColor }}
                    >
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs font-bold opacity-60">{item.period}</span>
                  </div>
                  <h4 className="font-display text-base sm:text-lg font-bold mb-1">
                    {item.title}
                  </h4>
                  <p className="font-body text-xs sm:text-sm opacity-80 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── NEXT ACTIONS ─── */}
        <section className="scroll-reveal pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display text-2xl sm:text-3xl font-black mb-4">
              Explore What I Build
            </h3>
            <p className="font-body text-sm sm:text-base opacity-80 mb-6">
              Now that you know the story, explore the engineering systems and open-source projects
              I have delivered.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/projects"
                className="brutal-btn px-6 py-3 bg-[var(--coral)] text-white font-display text-sm font-bold uppercase tracking-wider"
                style={{ borderRadius: 0 }}
              >
                Browse Projects →
              </Link>
              <Link
                to="/contact"
                className="brutal-btn px-6 py-3 bg-[var(--yellow)] font-display text-sm font-bold uppercase tracking-wider"
                style={{ borderRadius: 0 }}
              >
                Say Hello
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};