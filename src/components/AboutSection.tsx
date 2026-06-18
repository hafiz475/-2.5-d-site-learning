import { FadeUp } from './FadeUp';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#f5f5f3] text-neutral-900 overflow-hidden"
    >
      {/* Top row — split layout */}
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-2 gap-0 min-h-[70vh]">
        {/* Left — heading */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-20">
          <FadeUp>
            <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-400 mb-6 block">
              017 / 020
            </span>
          </FadeUp>

          <FadeUp delay={0.15}>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-[1.05] tracking-tight uppercase mb-8">
              SCALING
              <br />
              FASTER USING AI
            </h2>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:rahmanhafiz.mohammed@gmail.com"
                className="inline-flex items-center px-6 py-2.5 text-[11px] font-semibold tracking-[0.15em] uppercase border-2 border-neutral-900 rounded-full hover:bg-neutral-900 hover:text-white transition-all duration-300"
              >
                BOOK A CALL
              </a>
              <a
                href="#projects"
                className="inline-flex items-center px-6 py-2.5 text-[11px] font-semibold tracking-[0.15em] uppercase bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-all duration-300"
              >
                OUR PRODUCTS
              </a>
            </div>
          </FadeUp>
        </div>

        {/* Right — description */}
        <div className="flex flex-col justify-center px-8 md:px-16 py-20 border-l border-neutral-200">
          <FadeUp delay={0.2}>
            <p className="text-sm leading-[1.8] text-neutral-600 max-w-md">
              We engineer custom automation flows and personalized AI products
              for ambitious modern businesses.
            </p>
          </FadeUp>

          <FadeUp delay={0.35}>
            <p className="text-sm leading-[1.8] text-neutral-600 max-w-md mt-6">
              Senior Product Engineer / Full Stack MERN Developer with{' '}
              <strong className="text-neutral-900">4+ years</strong> of
              experience designing and shipping end-to-end SaaS products,
              real-time communication systems, and enterprise-grade dashboards
              using MongoDB, Express.js, React, Node.js, TypeScript, and
              Next.js.
            </p>
          </FadeUp>

          <FadeUp delay={0.5}>
            <p className="text-xs leading-[1.7] text-neutral-400 max-w-md mt-6">
              Scaling future-minded companies forward with bespoke AI products
              and streamlined workflows.
            </p>
          </FadeUp>
        </div>
      </div>

      {/* Stats row */}
      <div className="border-t border-neutral-200">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4">
          {[
            { value: '4+', label: 'Years Experience' },
            { value: '100+', label: 'Business Clients' },
            { value: '8K+', label: 'Monthly Interactions' },
            { value: '60%', label: 'Efficiency Gains' },
          ].map((stat, i) => (
            <FadeUp key={stat.label} delay={0.15 + i * 0.1}>
              <div className="flex flex-col items-center justify-center py-10 px-4 border-r border-neutral-200 last:border-r-0">
                <span className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900">
                  {stat.value}
                </span>
                <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-neutral-400 mt-2">
                  {stat.label}
                </span>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
