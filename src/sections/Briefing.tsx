import { motion } from 'framer-motion';
import { CalendarDays, Clock, Video, ArrowRight } from 'lucide-react';

export function Briefing() {
  return (
    <section
      id="briefing"
      aria-labelledby="briefing-heading"
      className="bg-white py-24 sm:py-32"
    >
      <div className="container-page">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl bg-navy text-white shadow-lift"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '24px 24px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-green/15 blur-3xl"
          />

          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-orange ring-1 ring-white/15">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange" />
                Online briefing
              </span>

              <h2
                id="briefing-heading"
                className="text-display-lg font-bold text-balance"
              >
                Join the RollCall briefing for New Zealand schools.
              </h2>

              <p className="max-w-xl text-lg leading-relaxed text-white/80 text-pretty">
                Join RollCall for a short online briefing on how modern school transport systems
                can improve safety, visibility, and operational control across school bus
                networks.
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#cta"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all duration-200 ease-out-soft hover:bg-orange-500 hover:shadow-lift active:scale-[0.98]"
                >
                  Register interest
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href="#benefits"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/15"
                >
                  Learn more
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid gap-4 rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur-sm sm:p-7">
                {[
                  {
                    Icon: CalendarDays,
                    label: 'Date',
                    value: 'Thursday, 18 June 2026',
                  },
                  { Icon: Clock, label: 'Time', value: '10:00 – 10:45 NZST' },
                  { Icon: Video, label: 'Format', value: 'Online webinar · Free' },
                ].map(({ Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10 text-white"
                    >
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                        {label}
                      </dt>
                      <dd className="mt-0.5 text-base font-semibold text-white">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
