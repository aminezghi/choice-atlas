import React, { useState } from 'react';
import { TheoryModule } from '../../types';
import { RotateCcw, Award, CheckCircle2, AlertCircle, ArrowRight, FlaskConical } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

interface ExperimentTabProps {
  theory: TheoryModule;
  savedResult?: any;
  onCompleteExperiment: (result: any) => void;
}

export const ExperimentTab: React.FC<ExperimentTabProps> = ({ theory, savedResult, onCompleteExperiment }) => {
  const { experiment } = theory;
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [result, setResult] = useState<any>(savedResult || null);

  const step = experiment.steps[stepIdx];

  const advance = (value: any) => {
    const updated = { ...answers, [step.id]: value };
    setAnswers(updated);
    if (stepIdx + 1 < experiment.steps.length) {
      setStepIdx(stepIdx + 1);
    } else {
      const calc = experiment.calculateResult(updated);
      setResult(calc);
      onCompleteExperiment(calc);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      } catch {}
    }
  };

  const restart = () => {
    setAnswers({});
    setStepIdx(0);
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div className="card-surface p-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-brand mb-1">
          <FlaskConical className="w-4 h-4" /> Behavioral Replication Trial
        </div>
        <h3 className="text-2xl font-display text-ink">{experiment.title}</h3>
        <p className="text-sm text-secondary mt-1 leading-relaxed">
          <strong className="text-ink">Hypothesis:</strong> {experiment.hypothesis}
        </p>
      </div>

      {!result ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIdx}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.25 }}
            className="card-surface p-6 space-y-5"
          >
            <div className="flex items-center justify-between text-xs font-mono text-secondary border-b border-hairline pb-3">
              <span>
                Phase <strong className="text-brand">{stepIdx + 1}</strong> of {experiment.steps.length}
              </span>
              <div className="flex gap-1.5">
                {experiment.steps.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 rounded-full transition-all ${i <= stepIdx ? 'bg-brand' : 'bg-elevated'} ${
                      i === stepIdx ? 'w-6' : 'w-3'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-lg font-semibold text-ink leading-snug">{step.prompt}</h4>
              {step.contextText && (
                <p className="text-xs text-secondary bg-canvas p-3 rounded-xl border border-hairline">{step.contextText}</p>
              )}
            </div>

            {step.type === 'slider-estimate' && step.sliderConfig ? (
              <SliderStep config={step.sliderConfig} onConfirm={advance} />
            ) : (
              <div className="grid gap-3">
                {step.options?.map((opt) => (
                  <motion.button
                    key={opt.id}
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => advance(opt.id)}
                    className="w-full text-left p-4 rounded-xl border border-hairline bg-canvas hover:bg-elevated hover:border-brand transition-all group flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-ink group-hover:text-brand flex items-center gap-2 flex-wrap">
                        {opt.label}
                        {opt.badge && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-brand/10 text-brand border border-brand/25">
                            {opt.badge}
                          </span>
                        )}
                      </div>
                      {opt.detail && <p className="text-xs text-secondary leading-relaxed">{opt.detail}</p>}
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted group-hover:text-brand shrink-0 mt-1" />
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="card-surface p-6 space-y-5">
          <div className="flex items-center justify-between pb-4 border-b border-hairline gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal/15 border border-teal/30 flex items-center justify-center text-teal">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-teal">Trial Complete</div>
                <h4 className="text-lg font-display text-ink">{result.userClassification}</h4>
              </div>
            </div>
            <button
              onClick={restart}
              className="flex items-center gap-1.5 text-xs font-mono text-secondary hover:text-ink px-3 py-1.5 rounded-lg bg-elevated border border-hairline"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Re-Run
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="bg-brand/10 border border-brand/30 p-4 rounded-xl">
              <div className="text-[11px] font-mono uppercase text-brand">Your Result</div>
              <div className="text-lg font-bold text-ink mt-1">{result.userMetric}</div>
              <div className="text-[11px] text-secondary">{result.metricName}</div>
            </div>
            <div className="bg-canvas border border-hairline p-4 rounded-xl">
              <div className="text-[11px] font-mono uppercase text-secondary">Rational Benchmark</div>
              <div className="text-sm font-semibold text-ink mt-1">{result.rationalBenchmark}</div>
            </div>
            <div className="bg-canvas border border-hairline p-4 rounded-xl">
              <div className="text-[11px] font-mono uppercase text-secondary">Empirical Humans</div>
              <div className="text-sm font-semibold text-amber mt-1">{result.empiricalHumanBenchmark}</div>
            </div>
          </div>

          <div className="bg-elevated border border-hairline rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand">
              <Award className="w-4 h-4" /> Analysis
            </div>
            <p className="text-sm text-ink leading-relaxed">{result.verdict}</p>
            {result.psychologicalAnalysis && (
              <p className="text-xs text-secondary leading-relaxed">{result.psychologicalAnalysis}</p>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

const SliderStep: React.FC<{
  config: { min: number; max: number; step: number; defaultVal: number; unit: string; anchorPrompt?: string };
  onConfirm: (v: number) => void;
}> = ({ config, onConfirm }) => {
  const [val, setVal] = useState(config.defaultVal);
  const fmt = (v: number) => (config.unit === '$' ? `$${v}` : `${v}${config.unit === '%' ? '%' : ` ${config.unit}`}`);
  return (
    <div className="space-y-5 bg-canvas border border-hairline p-5 rounded-xl">
      {config.anchorPrompt && (
        <div className="text-xs text-amber bg-amber/10 border border-amber/25 p-2.5 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> {config.anchorPrompt}
        </div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-xs text-secondary">Your value:</span>
        <span className="text-2xl font-mono font-bold text-brand">{fmt(val)}</span>
      </div>
      <input type="range" min={config.min} max={config.max} step={config.step} value={val} onChange={(e) => setVal(Number(e.target.value))} />
      <div className="flex justify-between text-[11px] font-mono text-muted">
        <span>{fmt(config.min)}</span>
        <span>{fmt(config.max)}</span>
      </div>
      <button
        onClick={() => onConfirm(val)}
        className="w-full py-3 rounded-xl bg-brand text-white font-semibold text-sm hover:opacity-95 flex items-center justify-center gap-2"
      >
        Lock In & Continue <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
};
