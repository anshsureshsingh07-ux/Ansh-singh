import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Cpu, User } from 'lucide-react';
import { AUTHOR_INFO } from '../data/authorData';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Identity & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-violet-400 tracking-wide mb-4">
              {AUTHOR_INFO.roleHeadline}
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.05] mb-6">
              ANSH SINGH
            </h1>

            <p className="text-lg sm:text-2xl text-zinc-200 font-normal leading-relaxed max-w-2xl mb-6">
              "{AUTHOR_INFO.heroStatement}"
            </p>

            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl mb-10">
              {AUTHOR_INFO.shortBio}
            </p>

            {/* Two Primary Navigation Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#books"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore My Works</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#ai-development"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Cpu className="w-4 h-4 text-violet-400" />
                <span>Explore AI Projects</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#111116] border border-zinc-800/90 min-h-[340px] sm:min-h-[420px]">
              {!imgError ? (
                <img
                  src={AUTHOR_INFO.authorImage}
                  alt="Ansh Singh — Author, Founder, and AI Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-900 to-[#0b0b10]">
                  <div className="w-16 h-16 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-4">
                    <User className="w-7 h-7 text-violet-400" />
                  </div>
                  <p className="font-serif text-2xl font-semibold text-white">Ansh Singh</p>
                  <p className="text-xs text-zinc-400 mt-1">{AUTHOR_INFO.location}</p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070709]/95 via-[#070709]/60 to-transparent p-5">
                <p className="text-sm font-medium text-white">{AUTHOR_INFO.name}</p>
                <p className="text-xs text-zinc-400 mt-0.5">{AUTHOR_INFO.location}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Discipline Summary Strip */}
        <div className="mt-14 pt-8 border-t border-zinc-900 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-zinc-500 mb-1">Published Fiction</p>
            <p className="text-sm font-semibold text-zinc-100">The Lost Soul of Throne (Vol. 1)</p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 mb-1">Upcoming Release</p>
            <p className="text-sm font-semibold text-violet-300">Volume 2 · March 2027</p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 mb-1">AI Initiatives</p>
            <p className="text-sm font-semibold text-zinc-100">Arthur · Syra · Loopin AI</p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 mb-1">Platform Vision</p>
            <p className="text-sm font-semibold text-zinc-100">Sphere Ecosystem</p>
          </div>
        </div>
      </div>
    </section>
  );
};
