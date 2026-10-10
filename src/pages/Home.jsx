import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { experience, achievements } from '../data/experience';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../components/ui/card';
import { NeoMarquee } from '../components/ui/marquee';
import {
  SkiperUnderlineLink,
  SkiperHighlightPill,
} from '../components/ui/skiper-link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../components/ui/dialog';
import nilPhoto from '../assets/nil.jpg';
import motivationVideo from '../assets/motivation.mp4';

const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

const marqueeSkills = [
  'FastAPI',
  'LangGraph',
  'RAG Pipelines',
  'OpenTelemetry',
  'Zero-Trust AI Security',
  'Docker Compose',
  'PostgreSQL + pgvector',
  'ChromaDB',
  'PyTorch',
  'Sentence-Transformers',
  'CHARUSAT AIML',
];

export const Home = () => {
  useScrollReveal();
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  return (
    <div className="overflow-x-hidden">
      {/* ─── HERO SECTION ─── */}
      <section className="min-h-[82vh] flex items-center relative px-6 md:px-12 lg:px-20 py-14">
        {/* Decorative Geometric Neo-Brutalist Shapes */}
        <div
          className="absolute top-12 right-8 md:right-16 w-24 h-24 md:w-36 md:h-36 bg-[var(--yellow)] -rotate-12 opacity-60 pointer-events-none"
          style={{ border: '3px solid #000', zIndex: 0 }}
        />
        <div
          className="absolute bottom-16 left-4 md:left-12 w-16 h-16 md:w-24 md:h-24 bg-[var(--sky-blue)] rotate-6 opacity-60 pointer-events-none"
          style={{ border: '3px solid #000', zIndex: 0 }}
        />
        <div
          className="absolute top-1/2 right-1/4 w-7 h-7 bg-[var(--coral)] rotate-45 pointer-events-none"
          style={{ zIndex: 0 }}
        />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Text column */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex items-center gap-2 mb-4">
                <span className="section-number">01 // IDENTITY</span>
                <Badge variant="yellow">AVAILABLE FOR ROLES</Badge>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-5 tracking-tighter">
                NIL
                <br />
                <span className="relative inline-block">
                  LAD
                  <span className="absolute -bottom-2 left-0 w-full h-3 bg-[var(--coral)] -z-10" />
                </span>
              </h1>

              <div className="inline-block mb-6">
                <SkiperHighlightPill color="yellow">
                  {profile.headline}
                </SkiperHighlightPill>
              </div>

              <p className="font-body text-base md:text-lg max-w-xl mb-8 leading-relaxed opacity-85">
                {profile.summary}
              </p>

              {/* Action Buttons using shadcn Button + Skiper styling */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <Link to="/projects">
                  <Button variant="coral" size="lg">
                    Explore Projects →
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg">
                    Contact Me
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="sky" size="lg">
                    My Story 📖
                  </Button>
                </Link>
              </div>

              {/* Verified Shortcuts */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <SkiperUnderlineLink href={profile.social.github} external>
                  GitHub
                </SkiperUnderlineLink>
                <span className="opacity-30">•</span>
                <SkiperUnderlineLink href={profile.social.linkedin} external>
                  LinkedIn
                </SkiperUnderlineLink>
                <span className="opacity-30">•</span>
                <SkiperUnderlineLink href={`mailto:${profile.email}`}>
                  {profile.email}
                </SkiperUnderlineLink>
              </div>
            </div>

            {/* Profile Photo Composition */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative">
                <div
                  className="w-60 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96 brutal-border brutal-shadow-lg overflow-hidden bg-[var(--background)]"
                  style={{ borderRadius: '2px' }}
                >
                  <img
                    src={nilPhoto}
                    alt="Nil Lad — AI & Backend Engineer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="eager"
                  />
                </div>
                {/* Physical Stickers */}
                <div className="absolute -bottom-4 -right-3 sticker bg-[var(--yellow)] shadow-sm">
                  CHARUSAT AIML
                </div>
                <div className="absolute -top-3 -left-3 sticker bg-[var(--sky-blue)] shadow-sm">
                  Gujarat, India
                </div>
                <div className="absolute top-1/2 -right-6 sticker bg-[var(--coral)] text-white shadow-sm rotate-6 hidden sm:inline-block">
                  2 Internships
                </div>
              </div>
            </div>
          </div>

          {/* Quick Credential Strip */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 scroll-reveal">
            {[
              { label: 'Degree', value: 'B.Tech AIML (7.8 CGPA)' },
              { label: 'Institution', value: 'CHARUSAT University' },
              { label: 'Focus Domains', value: 'RAG, Agents & Security' },
              { label: 'Internships', value: 'Dezai + Esparse Matrix' },
            ].map(({ label, value }) => (
              <div key={label} className="brutal-border-2 px-4 py-3 bg-[var(--background)]">
                <div className="font-mono text-[0.65rem] font-bold uppercase tracking-widest opacity-50 mb-1">
                  {label}
                </div>
                <div className="font-body text-xs sm:text-sm font-bold">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CREATIVE MARQUEE TICKER (SKIPER / NEO-BRUTALIST EFFECT) ─── */}
      <NeoMarquee items={marqueeSkills} bgColor="var(--yellow)" />

      {/* ─── FEATURED PROJECTS SHOWCASE (SHADCN CARD INTEGRATION) ─── */}
      <section className="px-6 md:px-12 lg:px-20 py-20" style={{ borderTop: '3px solid #000' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
            <div>
              <div className="section-number mb-2">02 // VERIFIED WORK</div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
                Featured
                <br />
                <span className="relative inline-block">
                  Engineering Systems
                  <span className="absolute -bottom-1 left-0 w-full h-2 bg-[var(--sky-blue)] -z-10" />
                </span>
              </h2>
            </div>
            <Link to="/projects">
              <Button variant="outline" size="sm">
                Full Archive ({projects.length}) →
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, i) => (
              <Card key={project.id} className="scroll-reveal flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="font-mono text-xs font-bold opacity-40">
                        #{String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="flex flex-wrap gap-1.5 justify-end">
                        <Badge variant="yellow">{project.category}</Badge>
                        <Badge variant="sky">VERIFIED</Badge>
                      </div>
                    </div>
                    <CardTitle>{project.title}</CardTitle>
                    {project.subtitle && (
                      <div className="font-mono text-xs font-bold text-[var(--coral)] mt-1">
                        {project.subtitle}
                      </div>
                    )}
                    <CardDescription className="mt-2">
                      {project.shortDescription}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    {/* Key highlights box */}
                    <div className="space-y-1.5 mb-4 bg-[rgba(0,0,0,0.02)] brutal-border-2 p-3">
                      <div className="font-mono text-[0.65rem] font-bold uppercase tracking-wider opacity-60 mb-1">
                        Key Architecture:
                      </div>
                      {project.keyFeatures.slice(0, 2).map((feat, fi) => (
                        <div key={fi} className="font-body text-xs flex gap-2 opacity-85">
                          <span className="text-[var(--coral)] font-bold">▪</span>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <Badge key={tech} variant="outline" className="text-[0.62rem]">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="font-mono text-[0.62rem] font-bold px-1.5 py-0.5 opacity-50">
                          +{project.technologies.length - 5}
                        </span>
                      )}
                    </div>
                  </CardContent>
                </div>

                <CardFooter className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveProjectModal(project)}
                    >
                      Deep Dive ⚡
                    </Button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="ghost" size="sm">
                        GitHub ↗
                      </Button>
                    </a>
                  </div>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="coral" size="sm">
                        Live Demo ↗
                      </Button>
                    </a>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INDUSTRY INTERNSHIPS (SHADCN CARD) ─── */}
      <section className="px-6 md:px-12 lg:px-20 py-20" style={{ borderTop: '3px solid #000' }}>
        <div className="max-w-7xl mx-auto">
          <div className="section-number mb-2">03 // PRODUCTION EXPERIENCE</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-12">
            Industry
            <br />
            <span className="relative inline-block">
              Internships
              <span className="absolute -bottom-1 left-0 w-full h-2 bg-[var(--coral)] -z-10" />
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.map((exp) => (
              <Card key={exp.id} className="scroll-reveal flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="sky">{exp.type}</Badge>
                      <span className="font-mono text-xs font-bold opacity-60">{exp.period}</span>
                    </div>
                    <CardTitle>{exp.role}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-body text-base font-bold text-[var(--coral)]">
                        {exp.company}
                      </span>
                      {exp.teamContext && (
                        <span className="font-mono text-[0.65rem] opacity-70 bg-[var(--yellow)] px-1.5 py-0.5 border border-black font-bold">
                          {exp.teamContext}
                        </span>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      {exp.highlights.map((h, i) => (
                        <li key={i} className="font-body text-xs sm:text-sm opacity-80 flex gap-2">
                          <span className="text-[var(--coral)] font-bold mt-0.5">→</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                <CardFooter className="flex-col items-start">
                  <div className="font-mono text-[0.65rem] font-bold uppercase tracking-wider opacity-60 mb-2">
                    Technologies Deployed:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-[0.62rem]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RESEARCH & ACHIEVEMENTS ─── */}
      <section className="px-6 md:px-12 lg:px-20 py-20" style={{ borderTop: '3px solid #000' }}>
        <div className="max-w-7xl mx-auto">
          <div className="section-number mb-2">04 // VALIDATED MILESTONES</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-12">
            Research &
            <br />
            <span className="relative inline-block">
              Recognition
              <span className="absolute -bottom-1 left-0 w-full h-2 bg-[var(--yellow)] -z-10" />
            </span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievements.map((a) => (
              <Card key={a.id} className="scroll-reveal flex flex-col justify-between">
                <div>
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-3xl">{a.icon}</span>
                      <Badge variant={a.color === 'coral' ? 'coral' : a.color === 'sky' ? 'sky' : 'yellow'}>
                        {a.badge || a.date}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{a.title}</CardTitle>
                    <p className="font-body text-xs sm:text-sm font-semibold text-[var(--coral)] mt-1">
                      {a.subtitle}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="font-body text-xs opacity-75 leading-relaxed">
                      {a.description}
                    </p>
                  </CardContent>
                </div>

                <CardFooter className="flex-col items-start gap-1">
                  <p className="font-mono text-[0.68rem] opacity-60">
                    {a.organization} • {a.date}
                  </p>
                  {a.reportedMetrics && (
                    <span className="font-mono text-[0.65rem] font-bold bg-[var(--yellow)] px-2 py-0.5 border border-black inline-block mt-1">
                      {a.reportedMetrics}
                    </span>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MOTIVATIONAL DRIVE SECTION ─── */}
      <section className="px-6 md:px-12 lg:px-20 py-20 bg-[rgba(0,0,0,0.02)]" style={{ borderTop: '3px solid #000' }}>
        <div className="max-w-4xl mx-auto">
          <div className="section-number mb-2">05 // MINDSET & INSPIRATION</div>
          <Card className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6">
                <Badge variant="coral" className="mb-3">DRIVE</Badge>
                <h3 className="font-display text-2xl sm:text-3xl font-black mb-3">
                  "Continuous Learning, Relentless Execution"
                </h3>
                <p className="font-body text-sm opacity-80 leading-relaxed mb-4">
                  From cricket discipline to engineering production AI pipelines: persistence,
                  focus under pressure, and continuous iteration define every system I build.
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="yellow"
                    size="sm"
                    onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                  >
                    {isPlayingVideo ? 'Hide Clip ✕' : 'Watch Short Clip ▶'}
                  </Button>
                  <Link to="/about">
                    <Button variant="outline" size="sm">
                      Read Story →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="md:col-span-6">
                {isPlayingVideo ? (
                  <div className="brutal-border overflow-hidden bg-black aspect-video">
                    <video
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                      src={motivationVideo}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : (
                  <div
                    onClick={() => setIsPlayingVideo(true)}
                    className="brutal-border brutal-shadow-sm aspect-video bg-[var(--yellow)] flex flex-col items-center justify-center p-6 cursor-pointer hover:bg-[var(--sky-blue)] transition-colors group"
                  >
                    <span className="text-4xl group-hover:scale-110 transition-transform">▶</span>
                    <span className="font-mono text-xs font-bold mt-2 uppercase tracking-wider">
                      Play Motivational Clip
                    </span>
                    <span className="font-mono text-[0.65rem] opacity-60 mt-1">
                      (Click to open • No autoplay)
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="px-6 md:px-12 lg:px-20 py-20" style={{ borderTop: '3px solid #000' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="section-number mb-3">06 // CONNECT</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-6">
            Let's Build Something
            <br />
            <span className="relative inline-block">
              Serious & Scalable
              <span className="absolute -bottom-1 left-0 w-full h-2 bg-[var(--coral)] -z-10" />
            </span>
          </h2>
          <p className="font-body text-base sm:text-lg opacity-80 mb-8 max-w-xl mx-auto leading-relaxed">
            Whether you are building high-throughput backend services, RAG architectures, or agentic
            systems, I would love to connect.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button variant="coral" size="lg">
                Get In Touch →
              </Button>
            </Link>
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="yellow" size="lg">
                View GitHub ↗
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ─── SHADCN DIALOG: PROJECT DEEP DIVE MODAL ─── */}
      <Dialog
        open={Boolean(activeProjectModal)}
        onOpenChange={(open) => !open && setActiveProjectModal(null)}
      >
        {activeProjectModal && (
          <DialogContent onClose={() => setActiveProjectModal(null)}>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="yellow">{activeProjectModal.category}</Badge>
                {activeProjectModal.period && (
                  <span className="font-mono text-xs opacity-60 font-bold">
                    {activeProjectModal.period}
                  </span>
                )}
              </div>
              <DialogTitle>{activeProjectModal.title}</DialogTitle>
              {activeProjectModal.subtitle && (
                <div className="font-mono text-xs font-bold text-[var(--coral)]">
                  {activeProjectModal.subtitle}
                </div>
              )}
              <DialogDescription className="mt-2">
                {activeProjectModal.shortDescription}
              </DialogDescription>
            </DialogHeader>

            {activeProjectModal.problem && (
              <div className="brutal-border-2 p-3 bg-[rgba(255,107,107,0.06)] mb-4">
                <div className="font-mono text-[0.68rem] font-bold uppercase text-[var(--coral)] mb-1">
                  The Problem Solved:
                </div>
                <p className="font-body text-xs sm:text-sm opacity-85 leading-relaxed">
                  {activeProjectModal.problem}
                </p>
              </div>
            )}

            <div className="mb-5">
              <div className="font-mono text-[0.68rem] font-bold uppercase tracking-wider opacity-60 mb-2">
                Core Deliverables & Architecture:
              </div>
              <ul className="space-y-1.5">
                {activeProjectModal.keyFeatures.map((feat, fi) => (
                  <li key={fi} className="font-body text-xs sm:text-sm opacity-85 flex gap-2">
                    <span className="text-[var(--coral)] font-bold">✔</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <div className="font-mono text-[0.68rem] font-bold uppercase tracking-wider opacity-60 mb-2">
                Technologies:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeProjectModal.technologies.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-3 border-t-2 border-black">
              <a
                href={activeProjectModal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm">
                  View Repository ↗
                </Button>
              </a>
              {activeProjectModal.liveDemoUrl && (
                <a
                  href={activeProjectModal.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="coral" size="sm">
                    Open Live App ↗
                  </Button>
                </a>
              )}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
};
