import React, { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Flame, MapPin, ShoppingBag, Users, X } from 'lucide-react';
import { CHARACTERS_DATA } from '../data/authorData';
import { BookLore } from '../types';

interface BookDetailModalProps {
  book: BookLore | null;
  onClose: () => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({ book, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'characters' | 'magic' | 'map'>('overview');
  const [coverError, setCoverError] = useState(false);

  useEffect(() => {
    setActiveTab('overview');
    setCoverError(false);
  }, [book]);

  useEffect(() => {
    if (!book) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [book, onClose]);

  if (!book) return null;

  const bookCharacters = CHARACTERS_DATA.filter(
    (c) =>
      c.bookTitle === book.title ||
      (book.title.includes('Throne') && c.bookTitle.includes('Throne'))
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={book.title}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#0d0d12] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-2xl my-auto overflow-y-auto"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
          aria-label="Close book details"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row gap-6 items-start mb-8 pr-10">
          {!coverError ? (
            <img
              src={book.coverImage}
              alt={book.title}
              referrerPolicy="no-referrer"
              onError={() => setCoverError(true)}
              className="w-32 sm:w-40 aspect-[3/4] rounded-xl object-cover border border-zinc-800 shrink-0"
            />
          ) : (
            <div className="w-32 sm:w-40 aspect-[3/4] rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
              <BookOpen className="w-7 h-7 text-violet-400" />
            </div>
          )}

          <div>
            <p className="text-xs text-zinc-400 mb-2">
              <span>{book.genre}</span>
              <span aria-hidden="true" className="mx-2 text-zinc-600">·</span>
              <span className="text-violet-300 font-medium">{book.status}</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-white mb-2">
              {book.title}
            </h2>
            <p className="font-serif italic text-violet-300 text-sm mb-3">
              "{book.tagline}"
            </p>
            <p className="text-sm text-zinc-300 leading-relaxed">{book.description}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Book details sections"
          className="flex flex-wrap items-center gap-1.5 border-b border-zinc-800 pb-4 mb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'bg-violet-600 text-white'
                : 'bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'characters'}
            onClick={() => setActiveTab('characters')}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
              activeTab === 'characters'
                ? 'bg-violet-600 text-white'
                : 'bg-zinc-900 text-zinc-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Characters ({bookCharacters.length})</span>
          </button>

          {book.magicSystem && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'magic'}
              onClick={() => setActiveTab('magic')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                activeTab === 'magic'
                  ? 'bg-violet-600 text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Magic System</span>
            </button>
          )}

          {book.kingdomMap && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'map'}
              onClick={() => setActiveTab('map')}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors inline-flex items-center gap-1.5 ${
                activeTab === 'map'
                  ? 'bg-violet-600 text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Realms</span>
            </button>
          )}
        </div>

        {/* Tab Panel */}
        <div className="min-h-[180px]">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {book.releaseAnnouncement && (
                <div className="p-5 rounded-xl bg-[#14131c] border border-violet-500/30">
                  <p className="text-xs text-violet-300 font-medium mb-1">
                    {book.releaseAnnouncement.format} · {book.releaseAnnouncement.releaseDate}
                  </p>
                  <p className="text-sm text-zinc-200 mb-4">{book.releaseAnnouncement.details}</p>
                  <a
                    href={book.amazonUrl || 'https://www.amazon.com'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition-colors"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Order on Amazon</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div>
                <h3 className="text-xs font-medium text-zinc-400 mb-3">Key Elements</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {book.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="p-3 rounded-lg bg-[#14141a] border border-zinc-800/80 text-xs text-zinc-200"
                    >
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>

              {book.familyTrees && (
                <div>
                  <h3 className="text-xs font-medium text-zinc-400 mb-3">Houses &amp; Dynasties</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {book.familyTrees.map((house) => (
                      <div
                        key={house.houseName}
                        className="p-4 rounded-xl bg-[#14141a] border border-zinc-800/80"
                      >
                        <h4 className="font-serif text-lg font-semibold text-white">
                          {house.houseName}
                        </h4>
                        <p className="text-xs italic text-violet-300 mb-2">"{house.motto}"</p>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {house.members.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'characters' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bookCharacters.map((char) => (
                <div
                  key={char.id}
                  className="p-4 rounded-xl bg-[#14141a] border border-zinc-800/80 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-violet-300 mb-1">
                      {char.role} · {char.affinity}
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-white mb-2">
                      {char.name}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                      {char.description}
                    </p>
                  </div>
                  <p className="text-xs italic text-zinc-300 border-t border-zinc-800 pt-2.5">
                    "{char.quote}"
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'magic' && book.magicSystem && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#14141a] border border-zinc-800/80">
                <h4 className="font-serif text-xl font-semibold text-white mb-1.5">
                  {book.magicSystem.name}
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {book.magicSystem.description}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {book.magicSystem.elements.map((elem) => (
                  <div
                    key={elem.name}
                    className="p-4 rounded-xl bg-[#14141a] border border-zinc-800/80"
                  >
                    <h5 className="font-semibold text-sm text-white mb-1">{elem.name}</h5>
                    <p className="text-xs text-zinc-400 leading-relaxed">{elem.power}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'map' && book.kingdomMap && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {book.kingdomMap.regions.map((region) => (
                <div
                  key={region.name}
                  className="p-4 rounded-xl bg-[#14141a] border border-zinc-800/80"
                >
                  <h4 className="font-serif text-lg font-semibold text-white mb-1">
                    {region.name}
                  </h4>
                  <p className="text-xs text-violet-300 mb-1">
                    {region.ruler} · {region.climate}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">{region.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
