import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import GrainCanvas from '../components/GrainCanvas';

const polaroids = [
  { img: '/images/polaroid-1.jpg', caption: '3 cities in Japan' },
  { img: '/images/polaroid-2.jpg', caption: '10 days' },
  { img: '/images/polaroid-3.jpg', caption: 'gigabytes of photos' },
  { img: '/images/polaroid-4.jpg', caption: 'eat ramen' },
  { img: '/images/polaroid-5.jpg', caption: 'enjoy the vibe' },
];

interface HeroSectionProps {
  onBookClick: () => void;
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const polaroidX = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Background Plane — Misty Mountains (z-1) */}
      <motion.div
        className="absolute inset-0 z-[1]"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
        />
        {/* Subtle vignette overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 0%, rgba(10,10,10,0.15) 100%)',
          }}
        />
      </motion.div>

      {/* Mid-Ground Typography Plane — "JAPAN" (z-2) */}
      <motion.div
        className="absolute z-[2] pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          y: textY,
          x: '-50%',
          translateY: '-60%',
        }}
      >
        <h1
          className="font-display text-stroke whitespace-nowrap select-none"
          style={{
            fontSize: 'clamp(120px, 22vw, 380px)',
            letterSpacing: '0.02em',
            lineHeight: 0.85,
          }}
        >
          JAPAN
        </h1>
      </motion.div>

      {/* Foreground Plane — Kimono Figure (z-3) */}
      <div className="absolute z-[3] pointer-events-none" style={{ right: '5%', bottom: 0, height: '75vh' }}>
        <img
          src="/images/kimono-figure.png"
          alt="Woman in kimono"
          className="h-full w-auto object-contain"
          style={{ filter: 'drop-shadow(0 4px 24px rgba(0,0,0,0.3))' }}
        />
      </div>

      {/* Cherry Blossom Branches — right edge framing (z-3) */}
      <div className="absolute z-[3] pointer-events-none top-0 right-0 h-full w-auto opacity-80">
        <img
          src="/images/cherry-branch.png"
          alt="Cherry blossoms"
          className="h-full w-auto object-contain"
          style={{
            transform: 'scale(1.3) translateX(20%)',
            filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.2))',
          }}
        />
      </div>

      {/* Polaroid Card Strip (z-4) */}
      <motion.div
        className="absolute z-[4] bottom-10 left-6 md:left-10 flex gap-3"
        style={{ x: polaroidX }}
      >
        {polaroids.map((p, i) => (
          <motion.div
            key={i}
            className="group relative flex-shrink-0 bg-[#0A0A0A] rounded overflow-hidden cursor-pointer"
            style={{
              width: 140,
              height: 180,
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
            }}
            whileHover={{
              y: -6,
              boxShadow: '0 8px 32px rgba(212,248,122,0.15)',
            }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            data-cursor="pointer"
          >
            <div className="p-1 pt-1">
              <div
                className="w-full overflow-hidden rounded-sm"
                style={{ height: 100 }}
              >
                <img
                  src={p.img}
                  alt={p.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="absolute bottom-2 left-2">
              <span
                className="font-body text-[11px] text-[#888]"
                style={{ letterSpacing: '0.05em', lineHeight: 1.4 }}
              >
                {p.caption}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Book Floating Button (z-5) */}
      <motion.button
        className="absolute z-[5] tracked-caps hidden md:block"
        style={{
          bottom: 80,
          right: '8%',
          padding: '16px 48px',
          borderRadius: 9999,
          background: '#F5E8D3',
          color: '#0A0A0A',
          fontSize: 14,
          letterSpacing: '0.12em',
          backdropFilter: 'blur(8px)',
        }}
        whileHover={{
          background: 'linear-gradient(to top, #D4F87A 0%, #F5E8D3 100%)',
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={onBookClick}
        data-cursor="pointer"
      >
        Book
      </motion.button>

      {/* Hero Grain Canvas (z-10) */}
      <GrainCanvas />
    </section>
  );
}
