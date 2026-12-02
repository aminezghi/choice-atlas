import React, { useState } from 'react';
import { TheoryModule as Theory } from '../types';
import { CATEGORIES } from '../data/categories';
import {
  Compass,
  Leaf,
  Megaphone,
  Repeat,
  Scale,
  Sparkles,
  Clock,
  CheckCircle2,
  Search,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarProps {
  theories: Theory[];
  activeTheoryId: string;
  onSelectTheory: (id: string) => void;
  completedExperiments: Record<string, any>;
  completedQuizzes: Record<string, any>;
}

export const Sidebar: React.FC<SidebarProps> = ({
  theories,
  activeTheoryId,
  onSelectTheory,
  completedExperiments,
  completedQuizzes
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (catId: string) => {
    setCollapsedCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Leaf':
        return <Leaf className="w-4 h-4 text-teal shrink-0" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-brand shrink-0" />;
      case 'Radio':
        return <Megaphone className="w-4 h-4 text-amber shrink-0" />;
      case 'Repeat':
        return <Repeat className="w-4 h-4 text-teal shrink-0" />;
      case 'TrendingUp':
        return <Scale className="w-4 h-4 text-brand shrink-0" />;
      case 'Layers':
        return <Sparkles className="w-4 h-4 text-teal shrink-0" />;
      case 'Users':
        return <Clock className="w-4 h-4 text-amber shrink-0" />;
      default:
        return <Compass className="w-4 h-4 text-brand shrink-0" />;
    }
  };

  const filteredTheories = theories.filter((t) => {
    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;
    return (
      t.title.toLowerCase().includes(q) ||
      t.tagline.toLowerCase().includes(q) ||
      t.pioneers.join(' ').toLowerCase().includes(q)
    );
  });

  return (
    <aside className="w-full md:w-72 xl:w-80 shrink-0 min-h-0 max-h-72 md:max-h-none md:h-full bg-surface border-b md:border-b-0 md:border-r border-hairline flex flex-col overflow-hidden select-none transition-colors">
      {/* Filter Input */}
      <div className="p-4 border-b border-hairline shrink-0">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-muted" />
          <input
            type="text"
            placeholder={`Filter ${theories.length} behavioral theories...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-canvas border border-hairline rounded-xl pl-9 pr-3 py-2 text-xs text-ink placeholder-muted focus:outline-none focus:border-brand transition-colors"
          />
        </div>
      </div>

      {/* Category Tracks */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 space-y-4">
        {CATEGORIES.map((category) => {
          const categoryTheories = filteredTheories.filter((t) => t.category === category.id);
          if (categoryTheories.length === 0) return null;

          const isCollapsed = collapsedCategories[category.id];

          return (
            <div key={category.id} className="space-y-1.5">
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full flex items-center justify-between px-2.5 py-1.5 text-left rounded-lg hover:bg-elevated transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {getCategoryIcon(category.iconName)}
                  <div className="truncate">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-muted">
                      {category.discipline}
                    </div>
                    <div className="text-xs font-semibold text-ink truncate">
                      {category.name}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                  <span className="text-[10px] font-mono text-secondary bg-canvas px-1.5 py-0.5 rounded border border-hairline">
                    {categoryTheories.length}
                  </span>
                  {isCollapsed ? (
                    <ChevronRight className="w-3.5 h-3.5 text-muted" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-muted" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {!isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-1 pl-2.5 border-l border-hairline ml-2.5 overflow-hidden"
                  >
                    {categoryTheories.map((theory) => {
                      const isActive = activeTheoryId === theory.id;
                      const isExpDone = !!completedExperiments[theory.id];
                      const isQuizDone = !!completedQuizzes[theory.id];

                      return (
                        <button
                          key={theory.id}
                          onClick={() => onSelectTheory(theory.id)}
                          className={`w-full text-left px-3 py-2.5 rounded-xl text-xs transition-all flex items-center justify-between gap-2 ${
                            isActive
                              ? 'bg-brand/10 text-ink font-semibold border border-brand/35 shadow-sm'
                              : 'text-secondary hover:text-ink hover:bg-elevated border border-transparent'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className={`truncate ${isActive ? 'text-brand font-semibold' : 'text-ink'}`}>
                              {theory.shortTitle}
                            </div>
                            <div className="text-[10px] text-muted font-mono truncate mt-0.5">
                              {theory.pioneers[0]} ({theory.year})
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {isExpDone && (
                              <span title="Experiment Completed">
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal" />
                              </span>
                            )}
                            {isQuizDone && (
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-brand/15 text-brand font-bold border border-brand/25">
                                Q
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </aside>
  );
};
