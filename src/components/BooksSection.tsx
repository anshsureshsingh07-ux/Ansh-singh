import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Calendar, ChevronRight, ExternalLink, ShoppingBag } from 'lucide-react';
import { BOOKS_DATA } from '../data/authorData';
import { BookLore } from '../types';
import { BookDetailModal } from './BookDetailModal';

interface CoverFrameProps {
  src: string;
  alt: string;
  title: string;
}

const CoverFrame: React.FC<CoverFrameProps> = ({ src, alt, title }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full aspect-[3/4] rounded-xl bg-gradient-to-br from-zinc-900 to-[#14111d] border border-zinc-800 flex flex-col items-center justify-center p-5 text-center">
        <BookOpen className="w-7 h-7 text-violet-400 mb-3" />
        <p className="font-serif text-base font-semibold text-white leading-snug">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full aspect-[3/4] rounded-xl object-cover border border-zinc-800"
    />
  );
};

export const BooksSection: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<BookLore | null>(null);

  const lostSoul = BOOKS_DATA.lostSoul;
  const lostSoulVol2 = BOOKS_DATA.lostSoulVol2;
  const untilDeath = BOOKS_DATA.untilDeath;

  return (
    <section id="books" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-mono text-violet-400 tracking-wide mb-3">05. Books</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
            Literary Works &amp; Publications
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Published novels, ongoing manuscripts, and upcoming volume announcements. Select any title to inspect its premise, characters, and world-building architecture.
          </p>
        </div>

        {/* Current Works Grid: The Lost Soul of Throne (Vol 1) & Until Death Found Us Again */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {/* Card 1: The Lost Soul of Throne (Volume 1) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#111116] border border-zinc-800/90 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 max-w-[200px] sm:max-w-none">
                <CoverFrame
                  src={lostSoul.coverImage}
                  alt={lostSoul.title}
                  title={lostSoul.title}
                />
              </div>

              <div className="sm:col-span-7 flex flex-col">
                <p className="text-xs text-zinc-400 mb-2">
                  <span>{lostSoul.genre}</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-600">·</span>
                  <span className="text-emerald-400 font-medium">{lostSoul.status}</span>
                </p>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight mb-2">
                  {lostSoul.title}
                </h3>

                <p className="font-serif italic text-sm text-violet-300 mb-3">
                  "{lostSoul.tagline}"
                </p>

                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {lostSoul.description}
                </p>

                {lostSoul.releaseNote && (
                  <p className="text-xs text-zinc-400">
                    Paperback Edition · {lostSoul.releaseNote}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-800/80 flex flex-wrap items-center gap-3">
              <a
                href={lostSoul.amazonUrl || 'https://www.amazon.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Order Paperback on Amazon</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setSelectedBook(lostSoul)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Lore &amp; Details</span>
                <ChevronRight className="w-3.5 h-3.5 text-violet-400" />
              </button>
            </div>
          </motion.article>

          {/* Card 2: Until Death Found Us Again */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl bg-[#111116] border border-zinc-800/90 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-5 max-w-[200px] sm:max-w-none">
                <CoverFrame
                  src={untilDeath.coverImage}
                  alt={untilDeath.title}
                  title={untilDeath.title}
                />
              </div>

              <div className="sm:col-span-7 flex flex-col">
                <p className="text-xs text-zinc-400 mb-2">
                  <span>{untilDeath.genre}</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-600">·</span>
                  <span className="text-violet-300 font-medium">{untilDeath.status}</span>
                </p>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight mb-2">
                  {untilDeath.title}
                </h3>

                <p className="font-serif italic text-sm text-violet-300 mb-3">
                  "{untilDeath.tagline}"
                </p>

                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {untilDeath.description}
                </p>

                <p className="text-xs text-zinc-500">
                  Protagonists: Ren Takahashi &amp; Yuki Aizawa
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-800/80 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedBook(untilDeath)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Story Premise &amp; Characters</span>
                <ChevronRight className="w-3.5 h-3.5 text-violet-400" />
              </button>
            </div>
          </motion.article>
        </div>

        {/* Dedicated Coming Soon Section: The Lost Soul of Throne — Volume 2 (March 2027) */}
        <motion.div
          id="volume-2"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl bg-gradient-to-b from-[#13101d] to-[#0b0a10] border border-violet-500/35 p-6 sm:p-10 overflow-hidden"
        >
          {/* Subtle atmospheric fantasy crest motif (SVG hairline) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 240"
            className="hidden md:block absolute -right-10 -top-10 w-64 h-64 text-violet-500/10 pointer-events-none"
            fill="none"
          >
            <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1" />
            <circle cx="120" cy="120" r="72" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
            <path d="M120 14L134 106L226 120L134 134L120 226L106 134L14 120L106 106L120 14Z" stroke="currentColor" strokeWidth="1" />
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            <div className="lg:col-span-4 max-w-[240px] lg:max-w-none mx-auto lg:mx-0 w-full">
              <CoverFrame
                src={lostSoulVol2.coverImage}
                alt={lostSoulVol2.title}
                title={lostSoulVol2.title}
              />
            </div>

            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-violet-300 font-medium mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-violet-400" />
                  <span>Coming March 2027</span>
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <span className="text-zinc-400">{lostSoulVol2.genre}</span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight mb-3">
                {lostSoulVol2.title}
              </h3>

              <p className="font-serif italic text-base sm:text-lg text-violet-300 mb-4">
                "{lostSoulVol2.tagline}"
              </p>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl mb-6">
                {lostSoulVol2.description}
              </p>

              {/* Editorial Key Lore Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-violet-500/20 mb-6 text-xs text-zinc-300">
                {lostSoulVol2.highlights.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedBook(lostSoulVol2)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Volume 2 World &amp; Lore</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-zinc-400">
                  Scheduled Release: <strong className="text-zinc-200 font-medium">March 2027</strong>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Book Detail Modal */}
      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </section>
  );
};
