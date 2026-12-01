import React from 'react';
import { TheoryModule as Theory } from '../types';
import { X, Download, Compass, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

interface BehavioralProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  theories: Theory[];
  completedExperiments: Record<string, any>;
  completedQuizzes: Record<string, any>;
  onResetAllData: () => void;
}

export const BehavioralProfileModal: React.FC<BehavioralProfileModalProps> = ({
  isOpen,
  onClose,
  theories,
  completedExperiments,
  completedQuizzes,
  onResetAllData
}) => {
  if (!isOpen) return null;

  const totalTheories = theories.length;
  const completedExpCount = Object.keys(completedExperiments).length;
  const completedQuizCount = Object.keys(completedQuizzes).length;
  const masteryPct = Math.round(
    ((completedExpCount + completedQuizCount) / Math.max(1, totalTheories * 2)) * 100
  );

  const handleExportReport = () => {
    let report = `# ChoiceAtlas — Consumer, Economic & Sustainability Lab Passport\n`;
    report += `Generated: ${new Date().toLocaleString()}\n`;
    report += `Curriculum Breadth: ${totalTheories} Landmark Theories\n`;
    report += `Completed Lab Trials: ${completedExpCount} / ${totalTheories}\n`;
    report += `Completed Mastery Checks: ${completedQuizCount} / ${totalTheories}\n\n`;
    report += `## Individual Laboratory Classifications:\n\n`;

    Object.entries(completedExperiments).forEach(([theoryId, res]) => {
      const theory = theories.find((t) => t.id === theoryId);
      report += `### ${theory?.title || theoryId}\n`;
      report += `- Phenomenon Exposed: ${res.userClassification}\n`;
      report += `- Cohort Match: ${res.userMetric} (${res.metricName})\n`;
      report += `- Rational Benchmark: ${res.rationalBenchmark}\n`;
      report += `- Analysis: ${res.verdict}\n\n`;
    });

    const blob = new Blob([report], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'ChoiceAtlas_Lab_Passport.md');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="card-surface max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
      >
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between bg-elevated">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand/15 text-brand border border-brand/30 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-display text-ink">Research & Study Lab Passport</h3>
              <p className="text-xs text-secondary">
                Empirical synthesis across all 7 interdisciplinary research tracks
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-secondary hover:text-ink p-1.5 rounded-lg hover:bg-canvas transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 bg-surface">
          <div className="bg-canvas border border-hairline p-4 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-secondary">TOTAL CURRICULUM MASTERY</span>
              <span className="text-brand font-bold">{masteryPct}%</span>
            </div>
            <div className="h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
              <div
                className="h-full bg-brand transition-all duration-500"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono text-muted pt-1">
              <span>{completedExpCount} / {totalTheories} Lab Trials Completed</span>
              <span>{completedQuizCount} / {totalTheories} Mastery Checks Passed</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-secondary">
              Completed Laboratory Replications ({completedExpCount})
            </h4>
            {completedExpCount === 0 ? (
              <p className="text-xs text-muted italic p-4 rounded-xl bg-canvas border border-hairline">
                No experiments completed yet. Visit the "Behavioral Trial Lab" tab in any theory to record your empirical profile!
              </p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {Object.entries(completedExperiments).map(([id, res]) => {
                  const t = theories.find((th) => th.id === id);
                  return (
                    <div
                      key={id}
                      className="bg-canvas border border-hairline p-3 rounded-xl flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-semibold text-ink">{t?.title || id}</div>
                        <div className="text-[11px] text-secondary">{res.userClassification}</div>
                      </div>
                      <span className="text-[11px] font-mono text-teal font-bold">
                        {res.userMetric}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-hairline bg-canvas flex items-center justify-between gap-3">
          <button
            onClick={onResetAllData}
            className="flex items-center gap-1.5 text-xs font-mono text-crimson hover:opacity-80 transition-opacity"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset Progress
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportReport}
              disabled={completedExpCount === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand text-white disabled:opacity-40 font-semibold text-xs transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              Export Markdown Report
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-elevated hover:bg-surface text-ink border border-hairline font-semibold text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
