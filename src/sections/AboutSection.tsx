import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const timelineData = [
  {
    days: 'Days 1\u20133',
    city: 'Osaka',
    rotation: -2,
    photos: ['/images/osaka-castle.jpg', '/images/osaka-skyline.jpg'],
  },
  {
    days: 'Days 4\u20136',
    city: 'Kyoto',
    rotation: 3,
    photos: ['/images/kyoto-pagoda.jpg', '/images/kyoto-shrine.jpg'],
  },
  {
    days: 'Days 7\u201310',
    city: 'Tokyo',
    rotation: -3,
    photos: ['/images/tokyo-shibuya.jpg', '/images/tokyo-street.jpg'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

function TimelineNode({
  data,
  index,
}: {
  data: (typeof timelineData)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="relative flex items-start gap-6"
      variants={itemVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay: index * 0.2 }}
    >
      {/* Node dot */}
      <div className="relative flex flex-col items-center">
        <div
          className="w-3 h-3 rounded-full bg-[#FAFAFA] border-2 border-[#0A0A0A] flex-shrink-0"
          style={{ boxShadow: '0 0 0 2px rgba(255,255,255,0.2)' }}
        />
        {/* Vertical line */}
        {index < timelineData.length - 1 && (
          <div
            className="w-px bg-[rgba(255,255,255,0.2)] mt-2"
            style={{ height: 140 }}
          />
        )}
      </div>

      {/* Label */}
      <div className="flex-1 pt-0">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div>
            <p className="font-body text-[13px] text-[#888]" style={{ letterSpacing: '0.08em' }}>
              {data.days}
            </p>
            <p className="font-body text-[13px] font-medium text-[#FAFAFA] mt-1" style={{ letterSpacing: '0.05em' }}>
              {data.city}
            </p>
          </div>

          {/* Photo cluster */}
          <div
            className="relative group"
            style={{
              transform: `rotate(${data.rotation}deg)`,
              width: 200,
              height: 130,
            }}
          >
            {data.photos.map((photo, pi) => (
              <div
                key={pi}
                className="absolute w-[160px] h-[120px] rounded-sm overflow-hidden transition-all duration-300 ease-smooth"
                style={{
                  border: '2px solid #FAFAFA',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                  top: pi === 0 ? 0 : 20,
                  left: pi === 0 ? 0 : 30,
                  zIndex: pi === 0 ? 2 : 1,
                }}
              >
                <div
                  className="w-full h-full transition-transform duration-300 ease-smooth group-hover:scale-105"
                  style={{
                    transform: `rotate(${pi === 0 ? -4 : 4}deg)`,
                  }}
                >
                  <img
                    src={photo}
                    alt={`${data.city} photo ${pi + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.3 });
  const isTextInView = useInView(textRef, { once: true, amount: 0.3 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#0A0A0A] py-20 md:py-32"
    >
      {/* Section Heading with hairline rules */}
      <motion.div
        ref={headingRef}
        className="flex items-center justify-center gap-4 mb-16 md:mb-24 px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex-1 hairline max-w-[200px] md:max-w-[300px]" />
        <h2
          className="font-display text-[#FAFAFA] text-center"
          style={{
            fontSize: 'clamp(48px, 8vw, 96px)',
            letterSpacing: '0.05em',
            lineHeight: 1,
          }}
        >
          ABOUT THE TOUR
        </h2>
        <div className="flex-1 hairline max-w-[200px] md:max-w-[300px]" />
      </motion.div>

      {/* Two-column layout */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16">
        {/* Left: Text */}
        <motion.div
          ref={textRef}
          className="flex flex-col gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isTextInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p
            className="font-serif text-[#FAFAFA] text-lg md:text-xl"
            style={{ fontWeight: 300, lineHeight: 1.7 }}
          >
            We&apos;ve planned a simple and convenient 10-day itinerary for your trip
            to Japan. You&apos;ll visit three cities:{" "}
            <motion.span
              className="text-[#D4F87A]"
              initial={{ opacity: 0 }}
              animate={isTextInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Osaka, Kyoto, and Tokyo
            </motion.span>
            .
          </p>
          <p
            className="font-serif text-[#FAFAFA] text-lg md:text-xl"
            style={{ fontWeight: 300, lineHeight: 1.7 }}
          >
            No need to worry about routes, schedules, or finding places —
            everything is already organized. We&apos;ll show you where to go, what to
            see, and where to eat, so you can simply{" "}
            <motion.span
              className="text-[#D4F87A]"
              initial={{ opacity: 0 }}
              animate={isTextInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              enjoy the journey
            </motion.span>
            .
          </p>
        </motion.div>

        {/* Right: Timeline */}
        <motion.div
          className="flex flex-col gap-0 pl-4 lg:pl-8"
          variants={containerVariants}
          initial="hidden"
          animate={isTextInView ? 'visible' : 'hidden'}
        >
          {timelineData.map((item, i) => (
            <TimelineNode key={i} data={item} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
