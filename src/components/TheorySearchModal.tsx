import React, { useState, useEffect } from 'react';
import { TheoryModule as Theory } from '../types';
import { Search, X, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface TheorySearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  theories: Theory[];
  onSelectTheory: (id: string) => void;
}

export const TheorySearchModal: React.FC<TheorySearchModalProps> = ({
  isOpen,
  onClose,
  theories,
  onSelectTheory
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();
  const results = theories.filter((t) => {
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.tagline.toLowerCase().includes(q) ||
      t.keyConcepts.some((k) => k.toLowerCase().includes(q)) ||
      t.pioneers.join(' ').toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="card-surface max-w-xl w-full overflow-hidden shadow-2xl"
      >
        <div className="p-4 border-b border-hairline flex items-center gap-3 bg-elevated">
          <Search className="w-4 h-4 text-secondary shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder={`Search ${theories.length} theories (Big Data Diets, Nutri-Score, TPB, SDT, Prospect...)`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-ink placeholder-muted focus:outline-none"
          />
          <button onClick={onClose} className="text-secondary hover:text-ink p-1 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-3 space-y-1 bg-surface">
          {results.length === 0 ? (
            <div className="text-center py-8 text-xs text-muted">
              No matching theories or scholars found.
            </div>
          ) : (
            results.map((theory) => (
              <button
                key={theory.id}
                onClick={() => {
                  onSelectTheory(theory.id);
                  onClose();
                }}
                className="w-full text-left p-3 rounded-xl hover:bg-elevated transition-colors flex items-center justify-between group"
              >
                <div className="space-y-0.5 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-ink group-hover:text-brand">
                      {theory.title}
                    </span>
                    <span className="text-[10px] font-mono text-muted">({theory.year})</span>
                  </div>
                  <p className="text-[11px] text-secondary line-clamp-1">{theory.tagline}</p>
                  <div className="text-[10px] text-muted font-mono">{theory.pioneers.join(' · ')}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-muted group-hover:text-brand shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
            ))
          )}
        </div>

        <div className="p-3 bg-canvas border-t border-hairline flex items-center justify-between text-[11px] font-mono text-muted">
          <span>{results.length} theories indexed across 7 interdisciplinary tracks</span>
          <span>Press ESC to close</span>
        </div>
      </motion.div>
    </div>
  );
};
