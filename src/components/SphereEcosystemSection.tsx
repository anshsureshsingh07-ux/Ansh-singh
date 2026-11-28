import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Clock,
  Compass,
  HardDrive,
  Layers,
  Mail,
  Search,
  Server,
  Users,
} from 'lucide-react';
import { SPHERE_ECOSYSTEM_PRODUCTS } from '../data/authorData';
import { SphereProduct } from '../types';

interface SphereEcosystemSectionProps {
  onSelectProduct: (product: SphereProduct) => void;
}

const PRODUCT_ICONS: Record<string, React.ElementType> = {
  'sphere-social': Users,
  'sphere-browser': Compass,
  'sphere-mail': Mail,
  'sphere-storage': HardDrive,
  'sphere-hosting': Server,
  'sphere-search': Search,
};

export const SphereEcosystemSection: React.FC<SphereEcosystemSectionProps> = ({
  onSelectProduct,
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | 'In Development' | 'Planned'>('All');

  const filteredProducts =
    statusFilter === 'All'
      ? SPHERE_ECOSYSTEM_PRODUCTS
      : SPHERE_ECOSYSTEM_PRODUCTS.filter((p) => p.status === statusFilter);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-b border-zinc-900 bg-[#09090d]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Unified Ecosystem Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-violet-400 tracking-wide mb-3">
              04. Projects · Sphere Ecosystem
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white tracking-tight mb-4">
              The Sphere Digital Ecosystem
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Sphere is not a single application—it is a planned multi-product digital ecosystem designed around six independent yet interconnected platforms. Products in active development are clearly separated from future planned infrastructure.
            </p>
          </div>

          {/* Interactive Status Filter */}
          <div
            role="tablist"
            aria-label="Filter Sphere products by development stage"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#111116] border border-zinc-800/90 self-start lg:self-auto"
          >
            {(['All', 'In Development', 'Planned'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === tab
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Six Distinct Sphere Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product, idx) => {
            const Icon = PRODUCT_ICONS[product.id] || Layers;
            const isActiveBuild = product.status === 'In Development';

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl bg-[#111116] border border-zinc-800/90 hover:border-violet-500/50 transition-colors p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-violet-400">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                        isActiveBuild ? 'text-sky-300' : 'text-zinc-400'
                      }`}
                    >
                      {isActiveBuild ? (
                        <Layers className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      <span>{product.status}</span>
                    </span>
                  </div>

                  <p className="text-xs font-mono text-zinc-500 mb-1 tabular-nums">
                    {product.index} · {product.domain}
                  </p>
                  <h3 className="text-xl font-semibold text-white mb-2.5 group-hover:text-violet-300 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                  <span className="text-xs text-zinc-500 truncate">{product.tagline}</span>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Details</span>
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
