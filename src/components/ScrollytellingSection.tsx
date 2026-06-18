import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const TOTAL_FRAMES = 240;
const ZOOM_FACTOR = 1.0;

// Story beats that overlay on specific frame ranges
const STORY_BEATS = [
  {
    start: 10,
    end: 60,
    title: 'Cinematic Depth',
    description:
      'Every frame rendered dynamically to capture pure artistic emotion.',
  },
  {
    start: 80,
    end: 130,
    title: 'Unrivaled Performance',
    description:
      'HTML5 canvas buffering yields buttery smooth scrollytelling at 60 FPS.',
  },
  {
    start: 150,
    end: 200,
    title: 'Interactive Parallax',
    description:
      'GSAP-driven displacement translates cursor coordinates into 3D volume.',
  },
  {
    start: 210,
    end: 238,
    title: 'Welcome',
    description:
      'Where visual storytelling meets cutting-edge digital execution.',
  },
];

export function ScrollytellingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const requestRef = useRef<number | null>(null);
  const currentFrameRef = useRef<number>(0);

  const [loaded, setLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);

  // ---------- Preload frames ----------
  useEffect(() => {
    let loadedCount = 0;
    const preloaded: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(3, '0');
      img.src = `/frames/ezgif-frame-${num}.jpg`;

      const onLoad = () => {
        loadedCount++;
        setLoadingProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          setTimeout(() => setLoaded(true), 400);
        }
      };
      const onError = () => {
        console.warn(`Failed to load frame ${num}`);
        onLoad(); // count as loaded to avoid lockup
      };

      img.onload = onLoad;
      img.onerror = onError;
      preloaded.push(img);
    }
    imagesRef.current = preloaded;

    return () => {
      preloaded.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, []);

  // ---------- drawFrame ----------
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index];
    if (!ctx || !img || !img.complete) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, cw, ch);

    const imgR = iw / ih;
    const canR = cw / ch;

    let dw = cw;
    let dh = ch;
    let ox = 0;
    let oy = 0;

    if (canR > imgR) {
      dh = cw / imgR;
      oy = (ch - dh) / 2;
    } else {
      dw = ch * imgR;
      ox = (cw - dw) / 2;
    }

    const zw = dw * ZOOM_FACTOR;
    const zh = dh * ZOOM_FACTOR;
    const zx = ox - (zw - dw) / 2;
    const zy = oy - (zh - dh) / 2;

    ctx.drawImage(img, zx, zy, zw, zh);
  };

  // ---------- Scroll → frame mapping ----------
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !loaded) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const containerTop = window.scrollY + rect.top;
      const scrollable = container.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY - containerTop;

      if (scrollable <= 0) return;

      const fraction = Math.min(1, Math.max(0, scrolled / scrollable));
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(fraction * TOTAL_FRAMES)
      );

      currentFrameRef.current = frameIndex;

      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      requestRef.current = requestAnimationFrame(() => {
        drawFrame(frameIndex);
        setCurrentFrame(frameIndex);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [loaded]);

  // ---------- Resize ----------
  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      // 60 % of viewport
      const w = Math.round(window.innerWidth * 0.6);
      const h = Math.round(window.innerHeight * 0.6);
      canvas.width = w;
      canvas.height = h;
      drawFrame(currentFrameRef.current);
    };

    window.addEventListener('resize', resizeCanvas);
    if (loaded) resizeCanvas();
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [loaded]);

  // ---------- Mouse parallax ----------
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas || !loaded) return;

      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      const maxD = 25;

      gsap.to(canvas, {
        x: -nx * maxD,
        y: -ny * maxD,
        scale: 1.05,
        duration: 0.8,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [loaded]);

  return (
    <section
      ref={containerRef}
      className="relative bg-black"
      style={{ height: '500vh' }}
    >
      {/* Loading overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-black transition-opacity duration-700 ${
          loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="flex flex-col items-center gap-5">
          <div className="relative w-20 h-20 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-white/10" />
            <svg className="absolute w-20 h-20 -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="36"
                stroke="currentColor"
                strokeWidth="2"
                fill="transparent"
                className="text-white/80 transition-all duration-200"
                strokeDasharray={2 * Math.PI * 36}
                strokeDashoffset={
                  2 * Math.PI * 36 * (1 - loadingProgress / 100)
                }
              />
            </svg>
            <span className="text-lg font-medium tracking-wider text-white/90">
              {loadingProgress}%
            </span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-medium">
            Buffering cinematic sequence…
          </p>
        </div>
      </div>

      {/* Sticky canvas wrapper */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center bg-black overflow-hidden select-none pointer-events-none">
        <canvas
          ref={canvasRef}
          className="rounded-lg origin-center"
          style={{ willChange: 'transform' }}
        />

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />

        {/* Story beats */}
        <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
          <div className="relative w-full max-w-xl text-center flex flex-col items-center justify-center min-h-[180px]">
            {STORY_BEATS.map((beat, idx) => {
              const active =
                currentFrame >= beat.start && currentFrame <= beat.end;
              return (
                <div
                  key={idx}
                  className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ${
                    active
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-6 scale-95 pointer-events-none'
                  }`}
                >
                  <h3 className="text-xl sm:text-3xl font-light tracking-[0.15em] text-white/90 uppercase mb-3 drop-shadow-lg">
                    {beat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed drop-shadow-lg">
                    {beat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Frame counter */}
        <div className="absolute bottom-6 right-6 text-[10px] font-mono text-neutral-500 select-none">
          {String(currentFrame + 1).padStart(3, '0')} /{' '}
          {String(TOTAL_FRAMES).padStart(3, '0')}
        </div>
      </div>
    </section>
  );
}
