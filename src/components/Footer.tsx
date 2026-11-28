import React from 'react';
import { Github, Instagram, Mail, Twitter } from 'lucide-react';
import { AUTHOR_INFO } from '../data/authorData';

const FOOTER_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Author', href: '#author' },
  { name: 'AI Development', href: '#ai-development' },
  { name: 'Projects', href: '#projects' },
  { name: 'Books', href: '#books' },
  { name: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-zinc-900 bg-[#070709] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl font-semibold text-white">{AUTHOR_INFO.name}</p>
            <p className="text-xs text-zinc-500 mt-1">{AUTHOR_INFO.roleHeadline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-zinc-400">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} Ansh Singh. All rights reserved.</span>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              Sitemap
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={AUTHOR_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={AUTHOR_INFO.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
              className="hover:text-white transition-colors"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href={AUTHOR_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${AUTHOR_INFO.socials.email}`}
              aria-label="Email"
              className="hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
