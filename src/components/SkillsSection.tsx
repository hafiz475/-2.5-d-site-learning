import { FadeUp } from './FadeUp';
import {
  Code2,
  Server,
  Database,
  Cloud,
  Box,
  Zap,
} from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    icon: Code2,
    title: 'Frontend',
    skills:
      'React, Next.js, TypeScript, JavaScript, Redux, Redux-Saga, Redux Thunk, Kendo React, Material UI, Bootstrap, Tailwind CSS, SCSS, Jest, @testing-library/react',
  },
  {
    icon: Server,
    title: 'Backend',
    skills: 'Node.js, Express.js, FastAPI, REST APIs, WebSockets, Socket.IO',
  },
  {
    icon: Database,
    title: 'Database',
    skills: 'MongoDB, PostgreSQL, Firebase',
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    skills:
      'DigitalOcean, Cloudflare S3, PM2, Nginx, Jenkins, GitHub, GitLab, CI/CD',
  },
  {
    icon: Box,
    title: '3D & Creative',
    skills: 'Three.js, React Three Fiber, Drei, Blender',
  },
  {
    icon: Zap,
    title: 'Specialties',
    skills:
      'Scalable UI Architecture, Real-Time Systems, Performance Engineering, Testing, SEO',
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="relative bg-white text-neutral-900 py-24">
      <div className="max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Section header */}
        <div className="flex items-start justify-between mb-16 flex-wrap gap-6">
          <div>
            <FadeUp>
              <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-400 mb-4 block">
                003 / 005
              </span>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-[1.05] tracking-tight uppercase">
                EXPLORE WHAT
                <br />
                WE OFFER
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <p className="text-sm leading-[1.8] text-neutral-500 max-w-sm">
              We provide all-in-one AI automation services in one place.
            </p>
          </FadeUp>
        </div>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] bg-neutral-200 border border-neutral-200 rounded-xl overflow-hidden">
          {SKILL_CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <FadeUp key={cat.title} delay={0.1 + i * 0.08}>
                <div className="bg-white p-8 hover:bg-neutral-50 transition-colors duration-300 group h-full">
                  <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center mb-5 group-hover:bg-neutral-900 group-hover:text-white transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[13px] font-bold tracking-[0.1em] uppercase text-neutral-900 mb-3">
                    {cat.title}
                  </h3>
                  <p className="text-xs leading-[1.7] text-neutral-500">
                    {cat.skills}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
