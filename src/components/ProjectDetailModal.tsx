import React, { useEffect } from 'react';
import { CheckCircle2, Clock, FlaskConical, Layers, X } from 'lucide-react';
import { AIProject, SphereProduct } from '../types';

interface ProjectDetailModalProps {
  aiProject: AIProject | null;
  sphereProduct: SphereProduct | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  aiProject,
  sphereProduct,
  onClose,
}) => {
  const item = aiProject || sphereProduct;

  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#0d0d12] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl my-auto"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
          aria-label="Close project details"
        >
          <X className="w-4 h-4" />
        </button>

        {aiProject && (
          <div className="space-y-6">
            <div className="pr-10">
              <p className="text-xs font-mono text-violet-400 mb-2">
                {aiProject.code} · {aiProject.category} · {aiProject.status}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-white mb-3">
                {aiProject.name}
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">{aiProject.description}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-800">
              {aiProject.completedFeatures.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 mb-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Completed Foundation</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm text-zinc-300">
                    {aiProject.completedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-zinc-500">—</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {aiProject.prototypeFeatures.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-violet-300 flex items-center gap-1.5 mb-2">
                    <FlaskConical className="w-3.5 h-3.5" />
                    <span>Current Prototype / Active Work</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm text-zinc-300">
                    {aiProject.prototypeFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-zinc-500">—</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {aiProject.plannedFeatures.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5 mb-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Planned Capabilities</span>
                  </h3>
                  <ul className="space-y-1.5 text-sm text-zinc-400">
                    {aiProject.plannedFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-zinc-600">—</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {aiProject.linkedSectionId && (
              <div className="pt-4 border-t border-zinc-800">
                <a
                  href={`#${aiProject.linkedSectionId}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors"
                >
                  Explore Full Sphere Ecosystem
                </a>
              </div>
            )}
          </div>
        )}

        {sphereProduct && (
          <div className="space-y-6">
            <div className="pr-10">
              <p className="text-xs font-mono text-violet-400 mb-2">
                Sphere Ecosystem · {sphereProduct.domain} · {sphereProduct.status}
              </p>
              <h2 className="font-serif text-3xl font-semibold text-white mb-2">
                {sphereProduct.name}
              </h2>
              <p className="text-sm text-violet-300 mb-3">{sphereProduct.tagline}</p>
              <p className="text-sm text-zinc-300 leading-relaxed">{sphereProduct.description}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-zinc-800">
              <div>
                <h3 className="text-xs font-semibold text-sky-300 flex items-center gap-1.5 mb-2">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Current Status ({sphereProduct.status})</span>
                </h3>
                <ul className="space-y-1.5 text-sm text-zinc-300">
                  {sphereProduct.currentProgress.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-zinc-500">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5 mb-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Planned Scope</span>
                </h3>
                <ul className="space-y-1.5 text-sm text-zinc-400">
                  {sphereProduct.plannedCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-zinc-600">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
