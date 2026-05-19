import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, MapPin, Users } from 'lucide-react';

export function Hero() {
  const fade = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        delay: 0.1 + i * 0.08,
      },
    }),
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-surface"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-spotlight" />

      <div className="container-page relative grid gap-12 py-20 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-32 mb-20">
        <div className="flex flex-col justify-center gap-8 lg:col-span-6">
          <motion.span
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={0}
            className="eyebrow"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange" />
            Online briefing · New Zealand schools
          </motion.span>

          <motion.h1
            id="hero-heading"
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={1}
            className="text-display-xl font-bold text-navy text-balance"
          >
            Smarter school transport management for{' '}
            <span className="relative whitespace-nowrap">
              New&nbsp;Zealand
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-orange/80"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9 C 60 2, 140 2, 278 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>{' '}
            schools
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={2}
            className="max-w-xl text-lg leading-relaxed text-muted text-pretty"
          >
            RollCall helps schools and transport operators manage student transport with real-time
            visibility, safer boarding, clearer communication, and simpler operational oversight.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={3}
            className="flex flex-wrap items-center gap-3"
          >
            <a href="#briefing" className="btn-primary">
              Register interest
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#benefits" className="btn-secondary">
              See how it works
            </a>
          </motion.div>

          {/* Trust row */}
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={4}
            className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
            aria-label="Key reassurance points"
          >
            {[
              { Icon: ShieldCheck, label: 'Privacy-first' },
              { Icon: MapPin, label: 'Built for NZ schools' },
              { Icon: Users, label: 'Trusted by operators' },
            ].map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon size={16} className="text-green-500" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Visual */}
        <div className="relative lg:col-span-6">
          <HeroDashboard />
        </div>
      </div>
    </section>
  );
}

function HeroDashboard() {
  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };
  const item = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="relative mx-auto w-full max-w-xl lg:max-w-none"
    >
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-3 -top-3 hidden w-44 rounded-2xl bg-white p-4 shadow-card ring-1 ring-navy-100 sm:block"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">On board</p>
        <p className="mt-1 text-2xl font-bold text-navy">42 / 48</p>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-navy-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '88%' }}
            transition={{ duration: 1, delay: 1, ease: 'easeOut' }}
            className="h-full rounded-full bg-green"
          />
        </div>
      </motion.div>

      <div className="relative rounded-3xl bg-white p-5 shadow-lift ring-1 ring-navy-100 sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-navy-100" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-navy-100" />
          <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-navy-100" />
          <span className="ml-2 text-xs font-medium text-muted">rollcall · live operations</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold text-green-600">
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green"
            />
            Live
          </span>
        </div>

        <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-navy-50">
          <RouteMap />
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mt-5 grid grid-cols-3 gap-3"
        >
          {[
            { label: 'Routes active', value: '14' },
            { label: 'On-time', value: '98%' },
            { label: 'Students tracked', value: '612' },
          ].map((s) => (
            <motion.div
              key={s.label}
              variants={item}
              className="rounded-xl bg-surface p-3"
            >
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                {s.label}
              </p>
              <p className="mt-0.5 text-lg font-bold text-navy">{s.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

function RouteMap() {
  return (
    <svg
      viewBox="0 0 500 300"
      role="img"
      aria-label="Animated illustration of a school bus route on a map"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <pattern id="map-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(29,74,121,0.07)" strokeWidth="1" />
        </pattern>
        <linearGradient id="route-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#1D4A79" />
          <stop offset="100%" stopColor="#85BF42" />
        </linearGradient>
      </defs>

      <rect width="500" height="300" fill="url(#map-grid)" />

      <g stroke="rgba(29,74,121,0.12)" strokeWidth="14" strokeLinecap="round" fill="none">
        <path d="M-10 220 L 520 220" />
        <path d="M120 -10 L 120 320" />
        <path d="M380 -10 L 380 320" />
      </g>

      <motion.path
        d="M 40 250 Q 120 250 120 180 T 250 120 T 380 80 T 470 60"
        fill="none"
        stroke="url(#route-gradient)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="0 1"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, delay: 0.6, ease: 'easeInOut' }}
      />

      {[
        { x: 40, y: 250, label: 'Depot' },
        { x: 250, y: 120, label: 'School A' },
        { x: 470, y: 60, label: 'School B' },
      ].map((stop, i) => (
        <motion.g
          key={stop.label}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.2 + i * 0.2, ease: 'backOut' }}
          style={{ transformOrigin: `${stop.x}px ${stop.y}px` }}
        >
          <circle cx={stop.x} cy={stop.y} r="8" fill="white" stroke="#1D4A79" strokeWidth="3" />
          <circle cx={stop.x} cy={stop.y} r="3" fill="#1D4A79" />
        </motion.g>
      ))}

      <motion.g
        initial={{ offsetDistance: '0%', opacity: 0 }}
        animate={{ offsetDistance: '100%', opacity: 1 }}
        transition={{
          offsetDistance: { duration: 4, delay: 1.4, ease: 'easeInOut' },
          opacity: { duration: 0.3, delay: 1.4 },
        }}
        style={{
          offsetPath:
            "path('M 40 250 Q 120 250 120 180 T 250 120 T 380 80 T 470 60')",
          offsetRotate: '0deg',
        }}
      >
        <circle r="14" fill="#EB8D2F" />
        <circle r="14" fill="#EB8D2F" opacity="0.25" className="origin-center">
          <animate attributeName="r" from="14" to="22" dur="1.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.35" to="0" dur="1.6s" repeatCount="indefinite" />
        </circle>
        <svg x="-8" y="-7" width="16" height="14" viewBox="0 0 24 20" fill="white">
          <path d="M3 4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1a2 2 0 1 1-4 0H10a2 2 0 1 1-4 0H5a2 2 0 0 1-2-2V4Zm2 1v4h14V5H5Z" />
        </svg>
      </motion.g>
    </svg>
  );
}
