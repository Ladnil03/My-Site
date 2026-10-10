import { useState, useMemo } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { projects, categories } from '../data/projects';
import { profile } from '../data/profile';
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
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { SkiperUnderlineLink } from '../components/ui/skiper-link';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../components/ui/dialog';

export const Projects = () => {
  useScrollReveal();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const matchesSearch =
        project.title.toLowerCase().includes(query) ||
        (project.subtitle && project.subtitle.toLowerCase().includes(query)) ||
        project.shortDescription.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredList = useMemo(
    () => filteredProjects.filter((p) => p.featured),
    [filteredProjects]
  );
  const otherList = useMemo(
    () => filteredProjects.filter((p) => !p.featured),
    [filteredProjects]
  );

  return (
    <div className="overflow-x-hidden py-10 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* ─── PAGE HEADER ─── */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="section-number">ARCHIVE // 02</span>
            <Badge variant="yellow">VERIFIED REPOSITORIES</Badge>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95] mb-4">
            THINGS I'VE
            <br />
            <span className="relative inline-block">
              BUILT & DEPLOYED
              <span className="absolute -bottom-2 left-0 w-full h-3 bg-[var(--sky-blue)] -z-10" />
            </span>
          </h1>

          <p className="font-body text-base md:text-lg max-w-2xl opacity-80 leading-relaxed mb-6">
            A curated showcase of production backends, multi-agent architectures, zero-trust
            security fabrics, and full-stack applications. Backed by verified source repositories,
            direct commit histories, and live deployments.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                Explore github.com/Ladnil03 ↗
              </Button>
            </a>
            <span className="font-mono text-xs opacity-60">
              Showing {filteredProjects.length} of {projects.length} verified projects
            </span>
          </div>
        </div>

        {/* ─── SEARCH & FILTER CONTROLS (SHADCN TABS INTEGRATION) ─── */}
        <div className="mb-12 p-5 brutal-border brutal-shadow-sm bg-[var(--background)]">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* shadcn TabsList */}
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList>
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            {/* Keyword search input */}
            <div className="relative md:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by tech or keyword..."
                className="w-full px-3 py-2 font-mono text-xs font-medium brutal-border bg-[var(--background)] placeholder:opacity-40 focus:outline-none focus:ring-2 focus:ring-[var(--coral)]"
                style={{ borderRadius: 0 }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-xs font-bold px-1.5 py-0.5 hover:bg-[var(--coral)] hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ─── ZERO RESULTS FALLBACK ─── */}
        {filteredProjects.length === 0 && (
          <Card className="p-12 text-center my-12">
            <span className="text-4xl mb-3 block">🔍</span>
            <h3 className="font-display text-2xl font-bold mb-2">No Matching Projects Found</h3>
            <p className="font-body text-sm opacity-70 mb-4">
              Try adjusting your search query or reset category filter.
            </p>
            <Button
              variant="yellow"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </Button>
          </Card>
        )}

        {/* ─── FEATURED PROJECTS SECTION (FLAGSHIP CARDS) ─── */}
        {featuredList.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <span className="section-number">SHOWCASE</span>
              <Badge variant="coral">FLAGSHIP SYSTEMS</Badge>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {featuredList.map((project, idx) => (
                <Card key={project.id} className="scroll-reveal p-6 sm:p-8">
                  {/* Decorative index indicator */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl sm:text-3xl font-black opacity-30">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <Badge variant="yellow">{project.category}</Badge>
                      {project.period && (
                        <span className="font-mono text-xs opacity-60 font-bold hidden sm:inline-block">
                          {project.period}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.contribution && (
                        <Badge variant="subtle">{project.contribution}</Badge>
                      )}
                      <Badge variant="sky">
                        {project.status === 'completed' ? 'DELIVERED' : 'IN PROGRESS'}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left details */}
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-black mb-1">
                          {project.title}
                        </h2>
                        {project.subtitle && (
                          <div className="font-mono text-xs sm:text-sm font-bold text-[var(--coral)] mb-2">
                            {project.subtitle}
                          </div>
                        )}
                        <p className="font-body text-sm sm:text-base opacity-85 leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>

                      {project.problem && (
                        <div className="brutal-border-2 p-3.5 bg-[rgba(255,107,107,0.06)]">
                          <div className="font-mono text-[0.65rem] font-bold uppercase tracking-wider text-[var(--coral)] mb-1">
                            The Engineering Challenge:
                          </div>
                          <p className="font-body text-xs sm:text-sm opacity-80 leading-relaxed">
                            {project.problem}
                          </p>
                        </div>
                      )}

                      {/* Key features checklist */}
                      <div>
                        <div className="font-mono text-[0.68rem] font-bold uppercase tracking-wider opacity-60 mb-2">
                          Core Architecture & Deliverables:
                        </div>
                        <ul className="space-y-1.5">
                          {project.keyFeatures.map((feat, fi) => (
                            <li key={fi} className="font-body text-xs sm:text-sm opacity-85 flex gap-2">
                              <span className="text-[var(--coral)] font-bold mt-0.5">✔</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right column: tech specs & actions */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-6 pt-4 lg:pt-0 lg:border-l-2 lg:border-black lg:pl-8">
                      <div>
                        <div className="font-mono text-[0.68rem] font-bold uppercase tracking-wider opacity-60 mb-2.5">
                          Verified Technology Stack:
                        </div>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="outline">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Action Links */}
                      <div className="space-y-3 pt-4 border-t-2 border-black">
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="yellow"
                            size="sm"
                            className="flex-1"
                            onClick={() => setActiveProjectModal(project)}
                          >
                            Inspect Specs ⚡
                          </Button>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1"
                          >
                            <Button variant="outline" size="sm" className="w-full">
                              Source Code ↗
                            </Button>
                          </a>
                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1"
                            >
                              <Button variant="coral" size="sm" className="w-full">
                                Live App ↗
                              </Button>
                            </a>
                          )}
                        </div>
                        <div className="font-mono text-[0.62rem] opacity-50 text-center">
                          Direct repo: {project.githubUrl.replace('https://github.com/', '')}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ─── STANDARD PROJECTS GRID ─── */}
        {otherList.length > 0 && (
          <div className="mb-20">
            <div className="flex items-center gap-2 mb-6">
              <span className="section-number">CATALOGUE</span>
              <h2 className="font-display text-2xl sm:text-3xl font-black">
                Additional Systems & Projects
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherList.map((project, idx) => (
                <Card key={project.id} className="scroll-reveal flex flex-col justify-between">
                  <div>
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-bold opacity-40">
                          #{String(featuredList.length + idx + 1).padStart(2, '0')}
                        </span>
                        <Badge variant="yellow">{project.category}</Badge>
                      </div>
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      {project.subtitle && (
                        <div className="font-mono text-[0.7rem] font-bold text-[var(--coral)] mt-1">
                          {project.subtitle}
                        </div>
                      )}
                      <CardDescription className="mt-2">
                        {project.shortDescription}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 5).map((tech) => (
                          <Badge key={tech} variant="outline" className="text-[0.6rem]">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="font-mono text-[0.6rem] font-bold px-1 py-0.5 opacity-50">
                            +{project.technologies.length - 5}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </div>

                  <CardFooter className="flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setActiveProjectModal(project)}
                      >
                        Details
                      </Button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button variant="ghost" size="sm">
                          Code ↗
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
                          Live ↗
                        </Button>
                      </a>
                    )}
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ─── FOOTER BANNER ─── */}
        <section className="pt-8 border-t-3 border-[var(--foreground)]" style={{ borderTop: '3px solid #000' }}>
          <Card className="p-6 md:p-8 bg-[var(--yellow)]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider opacity-70">
                  CONTINUOUS EXPERIMENTATION
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-black mt-1">
                  Looking for More Repositories & Prototypes?
                </h3>
                <p className="font-body text-xs sm:text-sm opacity-80 max-w-xl mt-1 leading-relaxed">
                  I regularly publish open-source utilities, experimental RAG spikes, and model fine-tuning
                  scripts on my GitHub profile.
                </p>
              </div>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg">
                  Follow on GitHub ↗
                </Button>
              </a>
            </div>
          </Card>
        </section>
      </div>

      {/* ─── SHADCN DIALOG: PROJECT DETAILS MODAL ─── */}
      <Dialog
        open={Boolean(activeProjectModal)}
        onOpenChange={(open) => !open && setActiveProjectModal(null)}
      >
        {activeProjectModal && (
          <DialogContent onClose={() => setActiveProjectModal(null)}>
            <DialogHeader>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="yellow">{activeProjectModal.category}</Badge>
                {activeProjectModal.status === 'completed' && (
                  <Badge variant="sky">VERIFIED</Badge>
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
              <div className="brutal-border-2 p-3.5 bg-[rgba(255,107,107,0.06)] mb-4">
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
