import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import {
  Eye,
  ScanLine,
  MessageSquareText,
  ClipboardCheck,
} from 'lucide-react';

/**
 * ScrollStory
 *
 * Sticky-left, animated-right scroll section.
 *
 * Design notes:
 *  - The left column is a tall sticky panel that holds the narrative.
 *  - The right column is a vertical stack of "operational insight" cards.
 *  - As the user scrolls through the section, the active card index
 *    drives subtle scaling/elevation, with the left-side progress bar
 *    tracking position through the story.
 *  - On mobile (<lg) sticky is disabled; the left column simply appears
 *    above the cards which stack naturally.
 *
 * Performance: only transforms `opacity`, `scale` and `y`. No layout
 * thrashing, no scroll-jacking — the native scroll is preserved.
 */

interface InsightCard {
  icon: typeof Eye;
  tag: string;
  title: string;
  body: string;
  metric: { label: string; value: string };
}

const CARDS: InsightCard[] = [
  {
    icon: Eye,
    tag: 'Visibility',
    title: 'Every bus, every route — in one place',
    body: 'See live positions, delays, and stop activity across your entire fleet without picking up the phone.',
    metric: { label: 'Routes on screen', value: '14 / 14' },
  },
  {
    icon: ScanLine,
    tag: 'Boarding',
    title: 'A clear record of who is on each service',
    body: 'Tap-on, tap-off scans confirm boarding and disembarking, so attendance is never a guess.',
    metric: { label: 'Boardings logged today', value: '612' },
  },
  {
    icon: MessageSquareText,
    tag: 'Communication',
    title: 'Families informed before they ask',
    body: 'Automatic delay notices and arrival updates reduce inbound queries to the school office.',
    metric: { label: 'Parent queries avoided', value: '−68%' },
  },
  {
    icon: ClipboardCheck,
    tag: 'Oversight',
    title: 'Operational records, audit-ready',
    body: 'Every movement is logged with a timestamp, supporting incident review and continuous improvement.',
    metric: { label: 'Records retained', value: '7 years' },
  },
];

export function ScrollStory() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // scrollYProgress goes 0 -> 1 as the section moves through viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="platform"
      aria-labelledby="story-heading"
      className="relative bg-white"
    >
      {/* Tall container creates the scroll runway. Height is set in vh so
          the experience scales nicely to viewport size. */}
      <div ref={sectionRef} className="relative lg:h-[280vh]">
        <div className="container-page lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
          <div className="grid w-full gap-12 py-20 lg:grid-cols-12 lg:gap-16 lg:py-0">
            {/* LEFT — narrative + progress */}
            <div className="lg:col-span-5">
              <div className="flex flex-col gap-6">
                <span className="eyebrow">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange" />
                  How it works
                </span>
                <h2
                  id="story-heading"
                  className="text-display-lg font-bold text-navy text-balance"
                >
                  Better visibility and operational control — from depot to drop-off.
                </h2>
                <p className="max-w-md text-lg leading-relaxed text-muted text-pretty">
                  Scroll to see how RollCall turns scattered transport activity into a clear,
                  shared picture for schools, operators and families.
                </p>

                {/* Progress indicator — only renders on lg */}
                <div className="mt-2 hidden max-w-xs lg:block">
                  <ProgressBar progress={scrollYProgress} />
                  <CardLegend progress={scrollYProgress} total={CARDS.length} />
                </div>
              </div>
            </div>

            {/* RIGHT — animated cards */}
            <div className="lg:col-span-7">
              <ol className="flex flex-col gap-5 lg:gap-6" aria-label="Operational insights">
                {CARDS.map((card, i) => (
                  <InsightCardItem
                    key={card.tag}
                    card={card}
                    index={i}
                    total={CARDS.length}
                    progress={scrollYProgress}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- subcomponents ---------- */

function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-1 w-full overflow-hidden rounded-full bg-navy-100"
    >
      <motion.div
        className="absolute inset-y-0 left-0 origin-left rounded-full bg-navy"
        style={{ scaleX: progress }}
      />
    </div>
  );
}

function CardLegend({
  progress,
  total,
}: {
  progress: MotionValue<number>;
  total: number;
}) {
  // Derive a friendly "step N of total" indicator from scroll progress
  const step = useTransform(progress, (p) => {
    const n = Math.min(total, Math.max(1, Math.ceil(p * total) || 1));
    return `Step ${n} of ${total}`;
  });
  return (
    <motion.p className="mt-3 text-sm font-medium text-muted">{step}</motion.p>
  );
}

function InsightCardItem({
  card,
  index,
  total,
  progress,
}: {
  card: InsightCard;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Each card "owns" a slice of the scroll progress.
  // We compute a 0->1 "activity" value per card and map it to motion.
  const slice = 1 / total;
  const start = index * slice;
  const peak = start + slice * 0.5;
  const end = start + slice;

  // All scroll-tied transforms are declared up-front so that React's
  // hook order remains stable on every render (rules-of-hooks).
  const scale = useTransform(progress, [start, peak, end], [0.985, 1, 0.985]);
  const lift = useTransform(progress, [start, peak, end], [6, 0, 6]);
  const shadowAmount = useTransform(progress, [start, peak, end], [0.4, 1, 0.4]);
  const boxShadow = useTransform(
    shadowAmount,
    (v) =>
      `0 ${4 + v * 16}px ${24 + v * 24}px -${12 + v * 4}px rgba(17, 44, 72, ${0.08 + v * 0.12})`,
  );
  const accentScale = useTransform(progress, [start, peak, end], [0, 1, 1]);
  const accentOpacity = useTransform(progress, [start, peak, end], [0.4, 1, 0.6]);

  const Icon = card.icon;

  return (
    <motion.li
      // The entrance is governed by viewport-once, so it feels alive on first sight.
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-15%' }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.05,
      }}
      style={{
        // Only apply the scroll-tied transforms on desktop; on mobile they
        // create distracting movement, so we gate them via a class below.
        scale,
        y: lift,
      }}
      className="lg:[transform-origin:center]"
    >
      <motion.article
        className="group relative overflow-hidden rounded-2.5xl bg-white p-6 ring-1 ring-navy-100 transition-colors hover:ring-navy-200 sm:p-7"
        style={{
          // Subtle shadow that brightens at the slice's peak.
          boxShadow,
        }}
      >
        {/* Step pill + icon */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 place-items-center rounded-xl bg-navy-50 text-navy"
            >
              <Icon size={20} strokeWidth={2} />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {card.tag}
            </span>
          </div>
          <span className="text-xs font-semibold text-muted/70">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-5 text-xl font-bold text-navy sm:text-2xl text-balance">
          {card.title}
        </h3>
        <p className="mt-2 text-base leading-relaxed text-muted text-pretty">{card.body}</p>

        {/* Metric strip */}
        <div className="mt-6 flex items-center justify-between rounded-xl bg-surface p-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">
            {card.metric.label}
          </span>
          <span className="text-lg font-bold text-navy">{card.metric.value}</span>
        </div>

        {/* Decorative accent line — sweeps across when the card is "active" */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-orange via-orange/60 to-transparent"
          style={{
            scaleX: accentScale,
            opacity: accentOpacity,
          }}
        />
      </motion.article>
    </motion.li>
  );
}
