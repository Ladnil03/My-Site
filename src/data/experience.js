export const experience = [
  {
    id: 'dezai',
    company: 'Dezai',
    role: 'Full-Stack Developer Intern',
    period: '06/2026 – 10/2026',
    type: 'Internship',
    teamContext: '14 commits in a 13-member team',
    highlights: [
      'Built faculty registration, institution selection, and verification flow with NestJS, Prisma, and PostgreSQL, enforcing role-based guards on a multi-tenant EdTech platform.',
      'Developed Faculty Dashboard 2.0, in-app notification system, and Faculty Insights & Intervention System on top of assessment data.',
      'Implemented the Enterprise Administration module and applied comprehensive security and validation fixes across the platform.',
    ],
    technologies: ['NestJS', 'Prisma', 'PostgreSQL', 'TypeScript', 'React', 'Role-Based Guards'],
  },
  {
    id: 'esparse',
    company: 'Esparse Matrix Solutions',
    role: 'Backend Developer Intern',
    period: '05/2026 – 06/2026',
    type: 'Summer Internship',
    teamContext: 'Under mentor Mr. Vijay Kotadiya',
    highlights: [
      'Architected the Vidsnap AI reel platform as a FastAPI modular monolith with 8 domain modules, MongoDB Atlas, and Redis.',
      'Implemented JWT refresh-token rotation and reuse detection for resilient user session security.',
      'Built an ARQ background worker pipeline using Edge-TTS, FFmpeg, and Cloudinary to convert text into vertical reels with idempotent job submission and atomic token refunds on failure.',
      'Delivered Next.js 16 / React 19 frontend integration featuring real-time watch rooms (LiveKit + WebSockets), creator campaigns, and gamified streaks and badges.',
    ],
    technologies: [
      'FastAPI',
      'Next.js 16',
      'React 19',
      'MongoDB Atlas',
      'Redis',
      'JWT',
      'ARQ',
      'FFmpeg',
      'Edge-TTS',
      'Cloudinary',
      'LiveKit',
      'WebSockets',
    ],
  },
];

export const achievements = [
  {
    id: 'pharmavision',
    title: 'Publication: PharmaVision',
    subtitle:
      'Real-Time Defect Detection in Pharmaceutical Blister Packs Using YOLOv8',
    organization: 'ISBM 2026, Bangkok (Springer Nature publication partner)',
    date: 'Sep 2026',
    reportedMetrics: 'Reported: 87.71% precision, 86.05% recall, 89.35% mAP@0.5',
    description:
      'Co-authored and digitally presented a YOLOv8 defect-detection paper (4 classes, FastAPI inference service) selected for publication.',
    icon: '📄',
    badge: 'Research Publication',
    color: 'coral',
  },
  {
    id: 'chaos2commit',
    title: 'Chaos2Commit Hackathon',
    subtitle: 'Second Runner-Up',
    organization: 'CHARUSAT University',
    date: 'Sep 2026',
    description:
      'Awarded 2nd runner-up in university-level competitive hackathon developing high-impact engineering solutions under rapid deadlines.',
    icon: '🏆',
    badge: '2nd Runner-Up',
    color: 'yellow',
  },
  {
    id: 'codeversity',
    title: 'Codeversity National Hackathon',
    subtitle: 'National Participant & Competitor',
    organization: 'IIT Gandhinagar',
    date: 'Feb 2026',
    description:
      'Built competitive software solutions competing against top collegiate engineering talent from across the country.',
    icon: '⚡',
    badge: 'National Hackathon',
    color: 'sky',
  },
  {
    id: 'ai-workshop',
    title: 'AI Workshop — Advanced AI Systems',
    subtitle: 'Technical Workshop Attendee',
    organization: 'IIT Gandhinagar',
    date: 'Feb 2026',
    description:
      'Participated in intensive sessions exploring modern machine learning architectures and applied AI methodologies.',
    icon: '🧠',
    badge: 'Technical Workshop',
    color: 'yellow',
  },
  {
    id: 'nvidia-cert',
    title: 'Getting Started with AI on Jetson Nano',
    subtitle: 'Official Technical Certification',
    organization: 'NVIDIA Deep Learning Institute',
    date: 'Jan 2026',
    description:
      'Certified by NVIDIA on embedded edge AI inference, computer vision pipelines, and deep neural network deployment on Jetson Nano hardware.',
    icon: '🎓',
    badge: 'NVIDIA Certified',
    color: 'sky',
  },
];
