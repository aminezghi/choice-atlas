import React from 'react';
import {
  Compass,
  ShieldAlert,
  UserCheck,
  Search,
  Sun,
  Moon,
  Cpu,
  BookOpen,
  FlaskConical
} from 'lucide-react';
import { motion } from 'framer-motion';

export type AppViewMode = 'theories' | 'tasks-lab' | 'custom-lab' | 'dark-patterns';

interface NavbarProps {
  currentView: AppViewMode;
  onSelectView: (view: AppViewMode) => void;
  onOpenProfile: () => void;
  onOpenSearch: () => void;
  completedLabsCount: number;
  totalLabs: number;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView,
  onOpenProfile,
  onOpenSearch,
  completedLabsCount,
  totalLabs,
  isDarkMode,
  onToggleTheme
}) => {
  return (
    <header className="sticky top-0 z-40 shrink-0 bg-surface/90 backdrop-blur-xl border-b border-hairline transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Identity — Hallmark Editorial Style */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-brand/15 border border-brand/35 flex items-center justify-center text-brand shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl tracking-tight text-ink whitespace-nowrap">
                ChoiceAtlas
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-brand/10 text-brand font-semibold border border-brand/25 whitespace-nowrap">
                {totalLabs} LABS
              </span>
            </div>
            <p className="text-[11px] text-secondary -mt-0.5 hidden xl:block whitespace-nowrap">
              Consumer Science, Food Systems, Economics & Decision Intelligence
            </p>
          </div>
        </div>

        {/* Center Navigation Pills */}
        <nav className="flex items-center gap-1 bg-canvas p-1 rounded-xl border border-hairline relative shrink-0">
          <button
            onClick={() => onSelectView('theories')}
            className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              currentView === 'theories' ? 'text-white' : 'text-secondary hover:text-ink'
            }`}
          >
            {currentView === 'theories' && (
              <motion.div
                layoutId="navbarActiveTab"
                className="absolute inset-0 bg-brand rounded-lg"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
              />
            )}
            <BookOpen className="w-3.5 h-3.5 relative z-10 shrink-0" />
            <span className="relative z-10">Theories ({totalLabs})</span>
          </button>

          <button
            onClick={() => onSelectView('tasks-lab')}
            className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              currentView === 'tasks-lab' ? 'text-white' : 'text-secondary hover:text-ink'
            }`}
          >
            {currentView === 'tasks-lab' && (
              <motion.div
                layoutId="navbarActiveTab"
                className="absolute inset-0 bg-brand rounded-lg"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
              />
            )}
            <FlaskConical className="w-3.5 h-3.5 relative z-10 shrink-0" />
            <span className="relative z-10">Task Lab (13)</span>
          </button>

          <button
            onClick={() => onSelectView('custom-lab')}
            className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              currentView === 'custom-lab' ? 'text-white' : 'text-secondary hover:text-ink'
            }`}
          >
            {currentView === 'custom-lab' && (
              <motion.div
                layoutId="navbarActiveTab"
                className="absolute inset-0 bg-brand rounded-lg"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
              />
            )}
            <Cpu className="w-3.5 h-3.5 relative z-10 shrink-0" />
            <span className="relative z-10">Build Your Lab</span>
          </button>

          <button
            onClick={() => onSelectView('dark-patterns')}
            className={`relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              currentView === 'dark-patterns' ? 'text-white' : 'text-secondary hover:text-ink'
            }`}
          >
            {currentView === 'dark-patterns' && (
              <motion.div
                layoutId="navbarActiveTab"
                className="absolute inset-0 bg-brand rounded-lg"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
              />
            )}
            <ShieldAlert className="w-3.5 h-3.5 relative z-10 shrink-0" />
            <span className="relative z-10 hidden sm:inline">Dark Patterns</span>
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-canvas border border-hairline hover:border-strong text-secondary hover:text-ink text-xs transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="text-[10px] font-mono bg-elevated px-1.5 py-0.5 rounded border border-hairline text-muted">
              ⌘K
            </kbd>
          </button>

          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-canvas border border-hairline hover:border-brand/40 text-xs transition-colors"
          >
            <UserCheck className="w-3.5 h-3.5 text-teal" />
            <span className="text-ink font-medium hidden sm:inline">Passport</span>
            <span className="text-[11px] font-mono text-teal font-bold bg-teal/10 px-1.5 py-0.5 rounded border border-teal/25">
              {completedLabsCount}/{totalLabs}
            </span>
          </button>

          <button
            onClick={onToggleTheme}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-canvas border border-hairline hover:border-strong text-secondary hover:text-ink text-xs font-mono transition-colors"
            title={isDarkMode ? 'Switch to Warm Paper Light Mode' : 'Switch to Carbon Studio Dark Mode'}
          >
            {isDarkMode ? (
              <>
                <Sun className="w-4 h-4 text-amber" />
                <span className="hidden lg:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-brand" />
                <span className="hidden lg:inline">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
