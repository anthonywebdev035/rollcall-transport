import { motion, useScroll, useTransform } from 'framer-motion';
import { Logo } from './Logo';

const NAV_ITEMS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Briefing', href: '#briefing' },
  { label: 'Why RollCall', href: '#benefits' },
];

export function Header() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  return (
    <motion.header
      className="sticky top-0 z-40 backdrop-blur-md"
      style={{
        backgroundColor: 'rgba(255,255,255,0)',
      }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-white/80 backdrop-blur-md"
        style={{ opacity: bgOpacity }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-px bg-navy-100"
        style={{ opacity: borderOpacity }}
      />
      <nav
        aria-label="Primary"
        className="container-page flex h-16 items-center justify-between sm:h-20"
      >
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-navy-50 hover:text-navy"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href="#briefing" className="btn-secondary hidden sm:inline-flex">
            Register interest
          </a>
          <a
            href="#briefing"
            className="btn-primary sm:hidden"
            aria-label="Register interest in the briefing"
          >
            Register
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
