import { FadeUp } from './FadeUp';
import { ExternalLink } from 'lucide-react';
import { Github } from './SocialIcons';

interface Project {
  title: string;
  tag: string;
  stack: string;
  description: string[];
  live?: string;
  github?: string;
}

const PROJECTS: Project[] = [
  {
    title: 'Direction7',
    tag: 'Founder Project',
    stack: 'MERN Stack, Firebase, DigitalOcean, Cloudflare S3, PM2, Nginx',
    description: [
      'Designed and deployed a scalable B2B/B2C platform with secure authentication and production cloud infrastructure.',
      'Built real-time customization workflows and interactive 3D user experiences.',
    ],
    live: 'https://www.direction7.com',
    github: 'https://github.com/hafiz475/crazMotors',
  },
  {
    title: 'AI Job Recommendation Platform',
    tag: 'AI / ML',
    stack: 'React, TypeScript, FastAPI, PostgreSQL, OpenAI / Gemini',
    description: [
      'Built a full-stack AI-powered resume-to-role recommendation engine.',
      'Designed intelligent matching logic for explainable role relevance.',
    ],
    live: 'https://ai-job-recommendation-system-omega.vercel.app/',
    github: 'https://github.com/hafiz475/AI-Job-Recommendation-System',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative bg-white text-neutral-900 py-24">
      <div className="max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Section header */}
        <FadeUp>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-400 mb-4 block">
            PROJECTS
          </span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-[1.05] tracking-tight uppercase mb-16">
            THINGS I'VE
            <br />
            SHIPPED
          </h2>
        </FadeUp>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((proj, i) => (
            <FadeUp key={proj.title} delay={0.15 + i * 0.12}>
              <div className="group border border-neutral-200 rounded-2xl p-8 md:p-10 hover:border-neutral-400 hover:shadow-lg transition-all duration-400 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <span className="text-[9px] font-semibold tracking-[0.2em] uppercase text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-full">
                      {proj.tag}
                    </span>
                    <h3 className="text-xl font-bold tracking-tight mt-3">
                      {proj.title}
                    </h3>
                  </div>

                  {/* Links */}
                  <div className="flex gap-2 shrink-0">
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
                        aria-label={`View ${proj.title} live`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-all duration-300"
                        aria-label={`View ${proj.title} on GitHub`}
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="flex-1 space-y-2 mb-6">
                  {proj.description.map((d, di) => (
                    <p
                      key={di}
                      className="text-xs leading-[1.7] text-neutral-500"
                    >
                      {d}
                    </p>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-neutral-100">
                  {proj.stack.split(', ').map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-medium tracking-wider uppercase text-neutral-400 bg-neutral-50 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
