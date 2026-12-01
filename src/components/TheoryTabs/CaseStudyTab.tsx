import React, { useState } from 'react';
import { TheoryModule } from '../../types';
import { Building2, AlertTriangle, ShieldCheck, HelpCircle, FlaskConical } from 'lucide-react';
import { motion } from 'framer-motion';

export const CaseStudyTab: React.FC<{ theory: TheoryModule }> = ({ theory }) => {
  const cs = theory.caseStudy;
  const [picked, setPicked] = useState<'A' | 'B' | null>(null);

  return (
    <div className="space-y-5">
      <div className="card-surface p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-teal">
          <Building2 className="w-4 h-4" /> Real-World Application
        </div>
        <div>
          <span className="text-[11px] font-mono text-secondary bg-elevated border border-hairline px-2.5 py-1 rounded-md">
            {cs.brandOrContext.trim()}
          </span>
          <h3 className="text-2xl font-display text-ink mt-3">{cs.headline}</h3>
        </div>
        <p className="text-sm text-secondary leading-relaxed">{cs.problemSummary}</p>
        <div className="bg-canvas border border-hairline p-4 rounded-xl space-y-1.5">
          <h4 className="text-xs font-mono uppercase text-brand">Psychological Mechanism</h4>
          <p className="text-sm text-ink leading-relaxed">{cs.behavioralMechanism}</p>
        </div>
        <div className="flex items-start gap-2 text-xs text-secondary">
          <FlaskConical className="w-4 h-4 text-muted shrink-0" /> {cs.experimentSetup}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card-surface p-5">
          <div className="text-xs font-mono text-secondary">{cs.empiricalData.labelA}</div>
          <div className="text-2xl font-display text-ink mt-1">{cs.empiricalData.valueA}</div>
        </div>
        <div className="p-5 rounded-2xl bg-teal/10 border border-teal/30">
          <div className="text-xs font-mono text-teal">{cs.empiricalData.labelB}</div>
          <div className="text-2xl font-display text-ink mt-1">{cs.empiricalData.valueB}</div>
          <div className="text-[11px] text-secondary mt-1">{cs.empiricalData.metricDescription}</div>
        </div>
      </div>

      {cs.interactiveComparison && (
        <div className="card-surface p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber">
            <HelpCircle className="w-4 h-4" /> Interactive Dilemma
          </div>
          <p className="text-base font-semibold text-ink">{cs.interactiveComparison.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['A', 'B'] as const).map((k) => {
              const opt = k === 'A' ? cs.interactiveComparison!.optionA : cs.interactiveComparison!.optionB;
              return (
                <button
                  key={k}
                  onClick={() => setPicked(k)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    picked === k ? 'bg-brand/10 border-brand' : 'bg-canvas border-hairline hover:border-strong'
                  }`}
                >
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-elevated border border-hairline text-secondary">
                    {opt.tag}
                  </span>
                  <h5 className="text-sm font-bold text-ink mt-2">{opt.title}</h5>
                  <p className="text-xs text-secondary mt-1">{opt.subtitle}</p>
                </button>
              );
            })}
          </div>
          {picked && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-canvas border border-hairline p-4 rounded-xl text-sm text-ink flex items-start gap-2.5"
            >
              <ShieldCheck className="w-5 h-5 text-teal shrink-0" />
              <span>{cs.interactiveComparison.answerExplanation}</span>
            </motion.div>
          )}
        </div>
      )}

      <div className="p-5 rounded-2xl bg-amber/10 border border-amber/30 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber shrink-0" />
        <div>
          <h4 className="text-xs font-mono uppercase text-amber">Ethics Lens</h4>
          <p className="text-sm text-ink mt-1 leading-relaxed">{cs.ethicalTakeaway}</p>
        </div>
      </div>
    </div>
  );
};
