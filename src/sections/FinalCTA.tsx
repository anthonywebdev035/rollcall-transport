import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="bg-surface py-24 sm:py-32"
    >
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center gap-7 text-center"
        >
          <span className="eyebrow">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-green" />
            Get started
          </span>

          <h2
            id="cta-heading"
            className="text-display-lg font-bold text-navy text-balance"
          >
            Book a demo for your school.
          </h2>

          <p className="max-w-xl text-lg leading-relaxed text-muted text-pretty">
            See a tailored walkthrough of RollCall in action. We&apos;ll show you exactly how
            transport visibility, safer boarding and parent communication work for your school.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:hello@rollcall.example.co.nz?subject=Book%20a%20demo"
              className="btn-primary"
            >
              Book a demo for your school
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#briefing" className="btn-secondary">
              Register for the briefing instead
            </a>
          </div>

          <p className="mt-4 text-sm text-muted">
            No commitment · 30-minute walkthrough · Tailored to your routes
          </p>
        </motion.div>
      </div>
    </section>
  );
}
