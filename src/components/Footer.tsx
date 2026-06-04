import { BriefcaseBusiness, GitBranch, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="px-4 pb-8 md:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-slate-950/10 pt-8 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400 md:flex-row">
        <p>© 2026 Hamad. Built with React, Vite, Tailwind CSS, and Framer Motion.</p>
        <div className="flex items-center gap-2">
          <a className="icon-button" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitBranch size={18} />
          </a>
          <a className="icon-button" href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <BriefcaseBusiness size={18} />
          </a>
          <a className="icon-button" href="mailto:hello@hamad.dev" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
