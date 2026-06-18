import { FadeUp } from './FadeUp';
import { motion } from 'framer-motion';

const HEADING_TEXT = 'WE BUILD END-TO-END AI AUTOMATION SYSTEMS.';
const WORDS = HEADING_TEXT.split(' ');

export function HeroSection() {
  return (
    <>
      {/* Fixed background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100vh',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260514_135830_bb6491d1-9b66-4aec-9722-13b4dfe3fb46.mp4"
          type="video/mp4"
        />
      </video>

      {/* Hero section — transparent, sits over the fixed video */}
      <section
        id="hero"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          height: '100vh',
          padding: '70px 32px 32px 32px',
        }}
        className="hero-section"
      >
        {/* Content block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            maxWidth: 720,
          }}
        >
          {/* Heading — each word animated individually */}
          <h2
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.25em',
              fontSize: 'clamp(26px, 3vw, 42px)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.01em',
              textTransform: 'uppercase',
              color: '#fff',
              margin: 0,
            }}
          >
            {WORDS.map((word, i) => (
              <FadeUp
                key={i}
                as="span"
                delay={0.15 + i * 0.08}
                duration={0.7}
                y={32}
              >
                {word}
              </FadeUp>
            ))}
          </h2>

          {/* Subtext */}
          <FadeUp
            as="p"
            delay={0.9}
            y={24}
            style={{
              marginTop: 24,
              fontSize: 14,
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.85)',
              maxWidth: 260,
            }}
          >
            We provide all-in-one AI automation services in one place.
          </FadeUp>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <div className="w-[22px] h-[34px] rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
            <motion.div
              className="w-[3px] h-[8px] rounded-full bg-white/70"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </section>
    </>
  );
}
