import React from 'react';
import { motion } from 'motion/react';
import { AUTHOR_INFO } from '../data/authorData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Biography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-mono text-violet-400 tracking-wide mb-3">01. About</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-8">
              Literature meets systems engineering.
            </h2>

            <div className="space-y-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {AUTHOR_INFO.biographyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-xl bg-[#111116] border border-zinc-800/90">
              <p className="font-serif italic text-lg sm:text-xl text-zinc-100 leading-relaxed">
                "{AUTHOR_INFO.philosophy}"
              </p>
              <p className="text-xs text-zinc-400 mt-3">
                — {AUTHOR_INFO.name} · {AUTHOR_INFO.location}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Four Core Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="rounded-2xl bg-[#111116] border border-zinc-800/90 divide-y divide-zinc-800/80">
              {AUTHOR_INFO.pillars.map((pillar) => (
                <div key={pillar.index} className="p-6 sm:p-7">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-mono text-xs text-violet-400 tabular-nums">
                      {pillar.index}.
                    </span>
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed pl-7">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
