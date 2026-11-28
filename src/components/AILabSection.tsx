import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Clock, FlaskConical, Layers } from 'lucide-react';
import { AI_LAB_PROJECTS } from '../data/authorData';
import { AIProject, ProjectStatus } from '../types';

interface AILabSectionProps {
  onSelectProject: (project: AIProject) => void;
}

const STATUS_FILTERS: Array<'All' | ProjectStatus> = [
  'All',
  'Prototype',
  'In Development',
  'Planned',
];

function getStatusDisplay(status: ProjectStatus) {
  switch (status) {
    case 'Implemented':
      return { icon: CheckCircle2, label: 'Implemented', colorClass: 'text-emerald-400' };
    case 'Prototype':
      return { icon: FlaskConical, label: 'Prototype', colorClass: 'text-violet-300' };
    case 'In Development':
      return { icon: Layers, label: 'In Development', colorClass: 'text-sky-300' };
    case 'Planned':
      return { icon: Clock, label: 'Planned / R&D', colorClass: 'text-zinc-400' };
  }
}

export const AILabSection: React.FC<AILabSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<'All' | ProjectStatus>('All');

  const filteredProjects =
    filter === 'All'
      ? AI_LAB_PROJECTS
      : AI_LAB_PROJECTS.filter((project) => project.status === filter);

  return (
    <section id="ai-development" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-violet-400 tracking-wide mb-3">
              03. AI Development
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
              AI LAB | Research &amp; Development
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Active assistant prototypes, ecosystem intelligence initiatives, and exploratory R&amp;D. Each project explicitly distinguishes implemented groundwork, prototypes, and planned capabilities.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter AI Lab projects by stage"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111116] border border-zinc-800/90 self-start lg:self-auto"
          >
            {STATUS_FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* AI Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const statusMeta = getStatusDisplay(project.status);
            const StatusIcon = statusMeta.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-2xl bg-[#111116] border border-zinc-800/90 hover:border-violet-500/50 transition-colors p-6 sm:p-7 flex flex-col justify-between ${
                  project.id === 'other-experiments' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  {/* Clean unboxed metadata header */}
                  <div className="flex items-center justify-between gap-4 text-xs mb-4">
                    <span className="font-mono text-zinc-500 tabular-nums">
                      {project.code} · {project.category}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 font-medium ${statusMeta.colorClass}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      <span>{statusMeta.label}</span>
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2.5 group-hover:text-violet-300 transition-colors">
                    {project.name}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  {/* Transparent stage breakdown */}
                  <div className="space-y-3 pt-4 border-t border-zinc-800/80 text-xs">
                    {project.prototypeFeatures.length > 0 && (
                      <div>
                        <p className="text-zinc-500 font-medium mb-1">Active Prototype Focus</p>
                        <p className="text-zinc-300 leading-relaxed">
                          {project.prototypeFeatures[0]}
                        </p>
                      </div>
                    )}
                    {project.plannedFeatures.length > 0 && (
                      <div>
                        <p className="text-zinc-500 font-medium mb-1">Planned Next</p>
                        <p className="text-zinc-400 leading-relaxed">
                          {project.plannedFeatures[0]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                  <span className="text-xs text-zinc-500 truncate">
                    {project.architectureFocus.join(' · ')}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-violet-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Inspect Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
