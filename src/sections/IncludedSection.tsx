import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Plane, Bus, Hotel } from 'lucide-react';

const cards = [
  {
    icon: Users,
    title: 'Guides',
    description: '2 awesome guides who know everything about Japan!',
  },
  {
    icon: Plane,
    title: 'Flights',
    description: 'Routes: Moscow \u2014 Osaka, Tokyo \u2014 Moscow',
  },
  {
    icon: Bus,
    title: 'Transfers',
    description: 'From the airport to the hotels',
  },
  {
    icon: Hotel,
    title: 'Hotels',
    description:
      'Comfortable accommodation, 2 people per room (breakfasts included)',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

export default function IncludedSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.3 });
  const isGridInView = useInView(gridRef, { once: true, amount: 0.2 });

  return (
    <section
      id="included"
      ref={sectionRef}
      className="relative bg-[#0A0A0A] py-20 md:py-32"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Section Heading with right hairline */}
        <motion.div
          ref={headingRef}
          className="flex items-center gap-4 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="font-display text-[#FAFAFA]"
            style={{
              fontSize: 'clamp(48px, 8vw, 96px)',
              letterSpacing: '0.05em',
              lineHeight: 1,
            }}
          >
            WHAT&apos;S INCLUDED
          </h2>
          <div className="flex-1 hairline" />
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isGridInView ? 'visible' : 'hidden'}
        >
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="group glass-panel p-8 cursor-pointer transition-all duration-300 ease-smooth"
                whileHover={{
                  y: -4,
                  borderColor: 'rgba(212,248,122,0.4)',
                  boxShadow: '0 8px 32px rgba(212,248,122,0.08)',
                }}
                data-cursor="pointer"
              >
                <Icon
                  size={24}
                  strokeWidth={1.5}
                  className="text-[#D4F87A] transition-transform duration-300 group-hover:scale-110"
                />
                <h3
                  className="tracked-caps text-[#FAFAFA] mt-5"
                >
                  {card.title}
                </h3>
                <p
                  className="font-body text-sm text-[#888] mt-3"
                  style={{ lineHeight: 1.6 }}
                >
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
