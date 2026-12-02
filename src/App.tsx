import React, { useState, useEffect, useRef } from 'react';
import { THEORIES } from './data/theories';
import { Navbar, AppViewMode } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TheoryView } from './components/TheoryView';
import { ExperimentalTasksLab } from './components/ExperimentalTasksLab';
import { CustomScenarioBuilder } from './components/CustomScenarioBuilder';
import { DarkPatternsInspector } from './components/DarkPatternsInspector';
import { BehavioralProfileModal } from './components/BehavioralProfileModal';
import { TheorySearchModal } from './components/TheorySearchModal';
import { getStoredProgress, saveStoredProgress, SavedLabProgress } from './utils/storage';
import { motion, AnimatePresence } from 'framer-motion';

export const App: React.FC = () => {
  const [progress, setProgress] = useState<SavedLabProgress>(() => getStoredProgress());
  const [activeTheoryId, setActiveTheoryId] = useState<string>(
    progress.activeTheoryId && THEORIES.some((t) => t.id === progress.activeTheoryId)
      ? progress.activeTheoryId
      : 'planned-behavior'
  );
  const [currentView, setCurrentView] = useState<AppViewMode>('theories');
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('behavestudio_theme');
    return savedTheme ? savedTheme === 'dark' : true;
  });
  const mainScrollRef = useRef<HTMLElement | null>(null);

  // Reset scroll position when switching views or theories
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [currentView, activeTheoryId]);

  // Sync progress to localStorage
  useEffect(() => {
    saveStoredProgress({
      ...progress,
      activeTheoryId
    });
  }, [progress, activeTheoryId]);

  // Apply Hallmark data-theme attribute and .dark class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.setAttribute('data-theme', 'dark');
      root.classList.add('dark');
      localStorage.setItem('behavestudio_theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      root.classList.remove('dark');
      localStorage.setItem('behavestudio_theme', 'light');
    }
  }, [isDarkMode]);

  // Cmd+K shortcut for quick search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectTheory = (id: string) => {
    setActiveTheoryId(id);
    setCurrentView('theories');
  };

  const handleCompleteExperiment = (result: any) => {
    setProgress((prev) => ({
      ...prev,
      completedExperiments: {
        ...prev.completedExperiments,
        [activeTheoryId]: result
      }
    }));
  };

  const handleSaveQuizResult = (score: number, total: number, passed: boolean) => {
    setProgress((prev) => ({
      ...prev,
      completedQuizzes: {
        ...prev.completedQuizzes,
        [activeTheoryId]: { score, total, passed }
      }
    }));
  };

  const handleResetAllData = () => {
    const fresh: SavedLabProgress = {
      completedExperiments: {},
      completedQuizzes: {},
      activeTheoryId: 'planned-behavior'
    };
    setProgress(fresh);
    setActiveTheoryId('planned-behavior');
    saveStoredProgress(fresh);
  };

  const activeTheory = THEORIES.find((t) => t.id === activeTheoryId) || THEORIES[0];

  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden bg-canvas text-ink flex flex-col font-sans transition-colors duration-200">
      <Navbar
        currentView={currentView}
        onSelectView={setCurrentView}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        completedLabsCount={Object.keys(progress.completedExperiments).length}
        totalLabs={THEORIES.length}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((prev) => !prev)}
      />

      <div className="flex-1 min-h-0 flex flex-col md:flex-row md:overflow-hidden">
        <AnimatePresence mode="wait">
          {currentView === 'theories' && (
            <div
              key="theories-view"
              className="flex-1 min-h-0 flex flex-col md:flex-row md:overflow-hidden w-full"
            >
              <Sidebar
                theories={THEORIES}
                activeTheoryId={activeTheory.id}
                onSelectTheory={handleSelectTheory}
                completedExperiments={progress.completedExperiments}
                completedQuizzes={progress.completedQuizzes}
              />

              <main ref={mainScrollRef} className="flex-1 min-h-0 h-full overflow-y-auto overscroll-contain px-4 sm:px-8 py-6">
                <TheoryView
                  key={activeTheory.id}
                  theory={activeTheory}
                  savedExperimentResult={progress.completedExperiments[activeTheory.id]}
                  savedQuizResult={progress.completedQuizzes[activeTheory.id]}
                  onCompleteExperiment={handleCompleteExperiment}
                  onSaveQuizResult={handleSaveQuizResult}
                />
              </main>
            </div>
          )}

          {currentView === 'tasks-lab' && (
            <motion.div
              key="tasks-lab-view"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex-1 min-h-0 h-full overflow-hidden w-full"
            >
              <ExperimentalTasksLab />
            </motion.div>
          )}

          {currentView === 'custom-lab' && (
            <motion.main
              ref={mainScrollRef}
              key="custom-lab-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex-1 min-h-0 h-full overflow-y-auto overscroll-contain px-4 sm:px-8 py-6 w-full"
            >
              <div className="max-w-6xl mx-auto">
                <CustomScenarioBuilder />
              </div>
            </motion.main>
          )}

          {currentView === 'dark-patterns' && (
            <motion.main
              ref={mainScrollRef}
              key="dark-patterns-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex-1 min-h-0 h-full overflow-y-auto overscroll-contain px-4 sm:px-8 py-6 w-full"
            >
              <DarkPatternsInspector />
            </motion.main>
          )}
        </AnimatePresence>
      </div>

      <BehavioralProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        theories={THEORIES}
        completedExperiments={progress.completedExperiments}
        completedQuizzes={progress.completedQuizzes}
        onResetAllData={handleResetAllData}
      />

      <TheorySearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        theories={THEORIES}
        onSelectTheory={handleSelectTheory}
      />
    </div>
  );
};

export default App;
