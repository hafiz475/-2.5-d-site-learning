import { FadeUp } from './FadeUp';

interface ExperienceRole {
  company: string;
  type: string;
  role: string;
  period: string;
  projects: {
    name: string;
    period?: string;
    bullets: string[];
  }[];
}

const EXPERIENCE: ExperienceRole[] = [
  {
    company: 'BizMagnets',
    type: 'Product Company',
    role: 'Senior Frontend Engineer',
    period: 'Feb 2024 — Present',
    projects: [
      {
        name: 'BizMagnets Core SaaS Platform',
        bullets: [
          'Owned architecture of the core SaaS platform using React, TypeScript, Vite, and Redux Thunk — powering 100+ business clients and 8K+ end-user interactions monthly.',
          'Defined scalable frontend architecture patterns, reusable component library, and Redux-based state management conventions adopted across product modules.',
          'Built drag-and-drop no-code chatbot workflow builder from scratch, reducing manual bot configuration time by 60%.',
          'Engineered real-time chat and notification systems using Socket.IO, supporting 2,000+ live connections daily.',
          'Cut component re-render latency by 35% through code splitting, bundle optimization, and memoization.',
          'Established testing standards using Jest and @testing-library/react for critical workflows.',
        ],
      },
      {
        name: 'ChatsOps Health — Healthcare Workflow System',
        period: 'Nov 2024 — Present',
        bullets: [
          'Owned delivery of real-time workflow systems for 80+ hospitals covering patient discharge, escalations, and handoff processes.',
          'Reduced discharge coordination delays by 30%.',
          'Delivered 70% of the core production frontend modules as part of the founding engineering team.',
          'Managed CI/CD pipelines and cloud deployments using GitLab, Jenkins, DigitalOcean, and Nginx.',
        ],
      },
    ],
  },
  {
    company: 'Ideassion Technology Solutions',
    type: 'Services Company',
    role: 'Frontend Developer',
    period: 'Dec 2021 — Jul 2023',
    projects: [
      {
        name: 'Nippon Paints — Enterprise E-commerce Platform',
        period: 'Dec 2021 — Dec 2022',
        bullets: [
          'Managed development of complete checkout, cart, payment, and order management flows using React, Redux, Kendo React, JavaScript, and SCSS.',
          'Streamlined checkout journey contributing to an estimated 20% increase in transaction completion rate.',
          'Integrated Razorpay payment gateway with seamless transaction flows and robust error handling.',
        ],
      },
      {
        name: 'Buckman Chemical — Ackumen™ Cooling Management System',
        period: 'Jan 2023 — Jul 2023',
        bullets: [
          'Owned architecture of real-time industrial monitoring dashboards for cooling towers and predictive maintenance using React, Redux-Saga, Material UI.',
          'Enhanced asynchronous data flows with Redux-Saga, improving dashboard response time by 40%.',
          'Designed sensor-driven interfaces to support critical operational decision-making in industrial environments.',
        ],
      },
    ],
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-[#f5f5f3] text-neutral-900 py-24"
    >
      <div className="max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Section header */}
        <FadeUp>
          <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-400 mb-4 block">
            EXPERIENCE
          </span>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-[1.05] tracking-tight uppercase mb-16">
            WHERE I'VE
            <br />
            BUILT THINGS
          </h2>
        </FadeUp>

        {/* Experience timeline */}
        <div className="space-y-16">
          {EXPERIENCE.map((role, ri) => (
            <FadeUp key={role.company} delay={0.1 + ri * 0.15}>
              <div className="border-l-2 border-neutral-300 pl-8 md:pl-12 relative">
                {/* Timeline dot */}
                <div className="absolute left-[-7px] top-1 w-3 h-3 rounded-full bg-neutral-900" />

                {/* Role header */}
                <div className="mb-6">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-1">
                    <h3 className="text-lg font-bold tracking-tight">
                      {role.role}
                    </h3>
                    <span className="text-xs text-neutral-400 font-medium">
                      {role.period}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-500">
                    {role.company}{' '}
                    <span className="text-neutral-400">| {role.type}</span>
                  </p>
                </div>

                {/* Projects */}
                <div className="space-y-8">
                  {role.projects.map((proj) => (
                    <div key={proj.name}>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
                        <h4 className="text-[13px] font-bold tracking-[0.05em] uppercase text-neutral-800">
                          {proj.name}
                        </h4>
                        {proj.period && (
                          <span className="text-[10px] text-neutral-400 tracking-wider">
                            {proj.period}
                          </span>
                        )}
                      </div>
                      <ul className="space-y-2">
                        {proj.bullets.map((bullet, bi) => (
                          <li
                            key={bi}
                            className="text-xs leading-[1.7] text-neutral-600 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[7px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-neutral-300"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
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
