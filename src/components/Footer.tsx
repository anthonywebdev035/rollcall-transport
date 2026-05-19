import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-white">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-sm text-sm text-muted">
            Smarter school transport management for New Zealand schools and transport operators.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted sm:items-end">
          <p>© {new Date().getFullYear()} RollCall NZ. Briefing landing page.</p>
          <p className="text-xs">Operational control across school bus networks.</p>
        </div>
      </div>
    </footer>
  );
}
