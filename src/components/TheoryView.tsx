import React, { useState } from 'react';
import { TheoryModule } from '../types';
import { CATEGORIES } from '../data/categories';
import { ExperimentTab } from './TheoryTabs/ExperimentTab';
import { CaseStudyTab } from './TheoryTabs/CaseStudyTab';
import { SandboxTab } from './TheoryTabs/SandboxTab';
import { QuizTab } from './TheoryTabs/QuizTab';
import {
  FlaskConical,
  BookOpen,
  Sliders,
  CheckSquare,
  Sparkles,
  User,
  Brain,
  Users2,
  ChevronDown,
  ChevronUp,
  Code2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TheoryViewProps {
  theory: TheoryModule;
  savedExperimentResult?: any;
  savedQuizResult?: { score: number; total: number; passed: boolean };
  onCompleteExperiment: (result: any) => void;
  onSaveQuizResult: (score: number, total: number, passed: boolean) => void;
}

export type TabType = 'sandbox' | 'experiment' | 'case-study' | 'quiz';

export const TheoryView: React.FC<TheoryViewProps> = ({
  theory,
  savedExperimentResult,
  savedQuizResult,
  onCompleteExperiment,
  onSaveQuizResult
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('sandbox');
  const [showDebate, setShowDebate] = useState(false);
  const categoryMeta = CATEGORIES.find((c) => c.id === theory.category);

  const tabs: { id: TabType; label: string; icon: any; badge?: string }[] = [
    { id: 'sandbox', label: 'Interactive Model Sandbox', icon: Sliders },
    { id: 'experiment', label: 'Behavioral Trial Lab', icon: FlaskConical, badge: savedExperimentResult ? 'Done' : undefined },
    { id: 'case-study', label: 'Real-World Case', icon: BookOpen },
    { id: 'quiz', label: 'Mastery Check', icon: CheckSquare, badge: savedQuizResult ? `${savedQuizResult.score}/${savedQuizResult.total}` : undefined }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="card-surface p-6 sm:p-8 space-y-5 relative overflow-hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="font-mono text-brand font-semibold bg-brand/10 border border-brand/25 px-2.5 py-1 rounded-lg">
              Est. {theory.year}
            </span>
            <span className="text-secondary">
              Foundation: <strong className="text-ink font-semibold">{theory.pioneers.join(' · ')}</strong>
            </span>
          </div>
          {categoryMeta && (
            <span className="text-[11px] font-mono uppercase tracking-wider text-secondary bg-elevated px-3 py-1 rounded-lg border border-hairline">
              {categoryMeta.discipline} • {categoryMeta.name}
            </span>
          )}
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl font-display text-ink tracking-tight leading-tight">{theory.title}</h1>
          <p className="text-sm sm:text-base text-secondary mt-3 leading-relaxed">{theory.tagline}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-canvas border border-hairline p-4 rounded-xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-secondary">
              <User className="w-3.5 h-3.5" /> Classical / Rational View
            </div>
            <p className="text-xs text-secondary leading-relaxed">{theory.homoEconomicusView}</p>
          </div>
          <div className="bg-brand/5 border border-brand/25 p-4 rounded-xl space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand">
              <Brain className="w-3.5 h-3.5" /> Behavioral Reality
            </div>
            <p className="text-xs text-ink leading-relaxed">{theory.humanRealityView}</p>
          </div>
        </div>

        {theory.coreEquation && (
          <div className="bg-canvas border border-hairline p-4 rounded-xl space-y-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-secondary">Formal Model</span>
            <code className="block font-mono text-sm sm:text-base font-bold text-brand">{theory.coreEquation}</code>
            {theory.coreEquationExplanation && (
              <p className="text-xs text-secondary leading-relaxed">{theory.coreEquationExplanation}</p>
            )}
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-secondary">
            <Sparkles className="w-3.5 h-3.5 text-brand" /> Key Concepts
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {theory.keyConcepts.map((k, i) => (
              <motion.div
                key={k}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
                className="bg-canvas border border-hairline px-3 py-2.5 rounded-xl text-xs text-ink flex gap-2"
              >
                <span className="font-mono text-brand font-bold">{String(i + 1).padStart(2, '0')}</span>
                <span>{k}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {theory.scientistDebate && (
          <div className="border border-hairline rounded-xl overflow-hidden bg-canvas">
            <button
              onClick={() => setShowDebate(!showDebate)}
              className="w-full px-4 py-3 flex items-center justify-between text-xs font-semibold text-ink hover:bg-elevated transition-colors text-left"
            >
              <span className="flex items-center gap-2">
                <Users2 className="w-4 h-4 text-amber shrink-0" />
                Scientific Debate: {theory.scientistDebate.coreDebateQuestion}
              </span>
              {showDebate ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <AnimatePresence>
              {showDebate && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-4 border-t border-hairline space-y-3 text-xs"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[theory.scientistDebate.scientistA, theory.scientistDebate.scientistB].map((s) => (
                      <div key={s.name} className="bg-surface p-3 rounded-lg border border-hairline">
                        <span className="font-bold text-ink block">{s.name}</span>
                        <span className="font-mono text-[10px] text-muted">{s.affiliation}</span>
                        <p className="text-secondary mt-1.5 leading-relaxed">{s.stance}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-teal/10 border border-teal/30 p-3 rounded-lg text-ink">
                    <strong className="text-teal">Consensus:</strong> {theory.scientistDebate.empiricalConsensus}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {theory.developerTakeaway && (
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-elevated border border-hairline text-xs text-ink">
            <Code2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
            <div>
              <strong className="text-brand">Applied Design Insight: </strong>
              {theory.developerTakeaway}
            </div>
          </div>
        )}
      </motion.div>

      <div className="flex border-b border-hairline gap-1.5 overflow-x-auto pb-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                isActive ? 'text-ink font-semibold' : 'text-secondary hover:text-ink'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute inset-0 bg-elevated border border-brand/40 rounded-xl"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
                />
              )}
              <Icon className={`w-4 h-4 relative z-10 ${isActive ? 'text-brand' : 'text-muted'}`} />
              <span className="relative z-10">{tab.label}</span>
              {tab.badge && (
                <span className="relative z-10 text-[10px] font-mono px-1.5 py-0.5 rounded bg-teal/15 text-teal font-bold border border-teal/30">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'sandbox' && <SandboxTab theory={theory} />}
          {activeTab === 'experiment' && (
            <ExperimentTab theory={theory} savedResult={savedExperimentResult} onCompleteExperiment={onCompleteExperiment} />
          )}
          {activeTab === 'case-study' && <CaseStudyTab theory={theory} />}
          {activeTab === 'quiz' && <QuizTab theory={theory} savedQuiz={savedQuizResult} onSaveQuizResult={onSaveQuizResult} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
