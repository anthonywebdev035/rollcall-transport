import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: i * 0.08,
    },
  }),
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as = 'h2',
}: SectionHeadingProps) {
  const Title = as;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`flex max-w-2xl flex-col gap-5 ${align === 'center' ? 'mx-auto text-center items-center' : ''}`}
    >
      {eyebrow && (
        <motion.span variants={fadeUp} custom={0} className="eyebrow">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange" />
          {eyebrow}
        </motion.span>
      )}
      <motion.div variants={fadeUp} custom={1}>
        <Title className="text-display-lg font-bold text-navy text-balance">{title}</Title>
      </motion.div>
      {description && (
        <motion.p
          variants={fadeUp}
          custom={2}
          className="text-lg leading-relaxed text-muted text-pretty"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
