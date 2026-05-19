import { motion } from 'framer-motion';
import { Activity, ShieldCheck, MessagesSquare } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const BENEFITS = [
  {
    icon: Activity,
    title: 'Real-time visibility',
    description:
      'Track buses, students, and route activity as transport is happening.',
    accent: 'navy',
  },
  {
    icon: ShieldCheck,
    title: 'Safer student movements',
    description:
      'Support safer boarding and disembarking with clear records of who is on each service.',
    accent: 'green',
  },
  {
    icon: MessagesSquare,
    title: 'Clearer parent communication',
    description:
      'Give families better visibility and reduce inbound transport queries.',
    accent: 'orange',
  },
] as const;

const accentMap = {
  navy: 'bg-navy-50 text-navy',
  green: 'bg-green-50 text-green-600',
  orange: 'bg-orange-50 text-orange-500',
} as const;

export function Benefits() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="bg-surface py-24 sm:py-32"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Why schools choose RollCall"
          title={
            <>
              Built for the realities of{' '}
              <span className="text-navy/70">school transport.</span>
            </>
          }
          description="Three outcomes that matter most to schools, operators and families — delivered through one calm, reliable system."
        />

        <ul
          className="mt-16 grid gap-6 sm:gap-7 md:grid-cols-2 lg:grid-cols-3"
          aria-label="Key benefits"
        >
          {BENEFITS.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <motion.li
                key={benefit.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <article className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2.5xl bg-white p-7 ring-1 ring-navy-100 shadow-soft transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-lift hover:ring-navy-200 sm:p-8">
                  <span
                    aria-hidden="true"
                    className={`grid h-12 w-12 place-items-center rounded-xl ${accentMap[benefit.accent]}`}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-bold text-navy">{benefit.title}</h3>
                    <p className="text-base leading-relaxed text-muted text-pretty">
                      {benefit.description}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-navy-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
