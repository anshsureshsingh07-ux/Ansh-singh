import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { WRITING_MILESTONES } from '../data/authorData';

export const AuthorSection: React.FC = () => {
  return (
    <section id="author" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900 bg-[#09090d]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-violet-400 tracking-wide mb-3">02. Author</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
              Writing worlds meant to endure.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Before building software systems, storytelling was my first medium. My writing spans multi-volume high fantasy—exploring kingdoms, magic systems, and political conflict—as well as intimate character-driven drama across lifetimes.
            </p>
          </div>

          <a
            href="#books"
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-violet-200 transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4" />
            <span>View All Literary Works</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Writing Journey Milestones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WRITING_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-xl bg-[#111116] border border-zinc-800/90 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs text-violet-400 mb-3 tabular-nums">
                  {String(idx + 1).padStart(2, '0')} · {item.era}
                </p>
                <h3 className="font-serif text-xl font-semibold text-white mb-2.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
