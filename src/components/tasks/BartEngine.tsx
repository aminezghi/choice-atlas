import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles, Gift, AlertTriangle, TrendingUp } from 'lucide-react';
import { BartVariantId } from '../../data/experimentalTasks';

interface TrialLog {
  trial: number;
  pumps: number;
  popped: boolean;
  earned: number;
  colorName?: string;
}

const MAX_CAPACITY = 32;

const BELT_COLORS = [
  { name: 'Teal (Low Threshold)', hex: 'var(--accent-teal)', threshold: 7 },
  { name: 'Amber (High Threshold)', hex: 'var(--accent-amber)', threshold: 19 },
  { name: 'Crimson (Variable)', hex: 'var(--accent-crimson)', threshold: 0 } // randomized 5..20
];

function drawThreshold(variant: BartVariantId, trialIdx: number): { threshold: number; colorIdx: number } {
  if (variant === 'belt') {
    const colorIdx = (trialIdx - 1) % 3;
    const spec = BELT_COLORS[colorIdx];
    const threshold = spec.threshold > 0 ? spec.threshold : 5 + Math.floor(Math.random() * 16);
    return { threshold, colorIdx };
  }
  const threshold = 2 + Math.floor(Math.random() * (MAX_CAPACITY - 2));
  return { threshold, colorIdx: 0 };
}

export const BartEngine: React.FC<{ variant: BartVariantId }> = ({ variant }) => {
  const [trialNum, setTrialNum] = useState(1);
  const [pumps, setPumps] = useState(0);
  const [targetAutoPumps, setTargetAutoPumps] = useState(10);
  const [totalBank, setTotalBank] = useState(0);
  const [trialState, setTrialState] = useState<'active' | 'cashed' | 'popped'>('active');
  const [logs, setLogs] = useState<TrialLog[]>([]);
  const [thresholdInfo, setThresholdInfo] = useState(() => drawThreshold(variant, 1));

  const startNextTrial = useCallback(
    (nextTrial: number) => {
      setTrialNum(nextTrial);
      setPumps(0);
      setTrialState('active');
      setThresholdInfo(drawThreshold(variant, nextTrial));
    },
    [variant]
  );

  useEffect(() => {
    setTrialNum(1);
    setPumps(0);
    setTargetAutoPumps(10);
    setTotalBank(0);
    setTrialState('active');
    setLogs([]);
    setThresholdInfo(drawThreshold(variant, 1));
  }, [variant]);

  const perPumpGain = variant === 'bart-y' ? 1 : 0.05;
  const startingLossBank = 1.6;
  const currentTempEarnings =
    variant === 'loss-bart'
      ? Math.max(0, Number((startingLossBank - (MAX_CAPACITY - pumps) * 0.05).toFixed(2)))
      : Number((pumps * perPumpGain).toFixed(2));

  const unpoppedLogs = logs.filter((l) => !l.popped);
  const adjustedMeanPumps =
    unpoppedLogs.length > 0
      ? (unpoppedLogs.reduce((a, b) => a + b.pumps, 0) / unpoppedLogs.length).toFixed(1)
      : '—';
  const intendedMeanPumps =
    logs.length > 0 ? (logs.reduce((a, b) => a + b.pumps, 0) / logs.length).toFixed(1) : '—';
  const popRate = logs.length > 0 ? Math.round((logs.filter((l) => l.popped).length / logs.length) * 100) : 0;

  const nextPumpConditionalOdds = Math.min(100, Math.round((1 / Math.max(1, MAX_CAPACITY - pumps)) * 100));

  const handleManualPump = () => {
    if (trialState !== 'active') return;
    const next = pumps + 1;
    if (next >= thresholdInfo.threshold) {
      setPumps(next);
      setTrialState('popped');
      setLogs((prev) => [
        ...prev,
        {
          trial: trialNum,
          pumps: next,
          popped: true,
          earned: 0,
          colorName: variant === 'belt' ? BELT_COLORS[thresholdInfo.colorIdx].name : undefined
        }
      ]);
    } else {
      setPumps(next);
    }
  };

  const handleCashOut = () => {
    if (trialState !== 'active' || (pumps === 0 && variant !== 'loss-bart')) return;
    const earned = currentTempEarnings;
    setTotalBank((b) => Number((b + earned).toFixed(2)));
    setTrialState('cashed');
    setLogs((prev) => [
      ...prev,
      {
        trial: trialNum,
        pumps,
        popped: false,
        earned,
        colorName: variant === 'belt' ? BELT_COLORS[thresholdInfo.colorIdx].name : undefined
      }
    ]);
  };

  const handleAutoExecute = () => {
    if (trialState !== 'active') return;
    const popped = targetAutoPumps >= thresholdInfo.threshold;
    const actualShown = popped ? thresholdInfo.threshold : targetAutoPumps;
    const earned = popped ? 0 : Number((targetAutoPumps * perPumpGain).toFixed(2));
    setPumps(actualShown);
    setTrialState(popped ? 'popped' : 'cashed');
    if (!popped) {
      setTotalBank((b) => Number((b + earned).toFixed(2)));
    }
    setLogs((prev) => [
      ...prev,
      { trial: trialNum, pumps: targetAutoPumps, popped, earned }
    ]);
  };

  const balloonColor =
    variant === 'belt' ? BELT_COLORS[thresholdInfo.colorIdx].hex : 'var(--accent-primary)';

  const balloonScale = 0.55 + Math.min(1.05, (pumps / MAX_CAPACITY) * 1.1);

  const youthPrizeTier =
    totalBank >= 45 ? 'Grand Prize' : totalBank >= 25 ? 'Large Prize' : totalBank >= 10 ? 'Medium Prize' : 'Small Prize';

  return (
    <div className="space-y-5">
      {/* Top KPI Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono uppercase text-secondary">Trial / Total Bank</div>
          <div className="text-lg font-bold font-mono text-teal mt-0.5">
            #{trialNum} · {variant === 'bart-y' ? `${totalBank} pts` : `$${totalBank.toFixed(2)}`}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono uppercase text-secondary">
            {variant === 'auto-bart' ? 'Intended Mean Pumps' : 'Adjusted Mean Pumps'}
          </div>
          <div className="text-lg font-bold font-mono text-brand mt-0.5">
            {variant === 'auto-bart' ? intendedMeanPumps : adjustedMeanPumps}
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono uppercase text-secondary">Popped Trials</div>
          <div className="text-lg font-bold font-mono text-crimson mt-0.5">{popRate}%</div>
        </div>
        <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono uppercase text-secondary">
            {variant === 'known-bart' ? 'Next-Pump Pop Odds' : variant === 'bart-y' ? 'Prize Tier' : 'At-Risk Trial Value'}
          </div>
          <div className="text-lg font-bold font-mono text-ink mt-0.5">
            {variant === 'known-bart'
              ? `${nextPumpConditionalOdds}%`
              : variant === 'bart-y'
              ? youthPrizeTier
              : `$${currentTempEarnings.toFixed(2)}`}
          </div>
        </div>
      </div>

      {/* Main Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Visual Balloon Canvas */}
        <div className="lg:col-span-6 bg-canvas border border-hairline rounded-2xl p-6 flex flex-col items-center justify-center min-h-[270px] relative lab-grid-bg">
          {variant === 'belt' && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-surface border border-hairline text-[11px] font-mono font-semibold text-ink">
              Balloon Type: {BELT_COLORS[thresholdInfo.colorIdx].name}
            </div>
          )}
          {variant === 'known-bart' && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-brand/10 border border-brand/30 text-[11px] font-mono font-bold text-brand">
              P(Pop on Pump #{pumps + 1}) = 1 / {Math.max(1, MAX_CAPACITY - pumps)} ({nextPumpConditionalOdds}%)
            </div>
          )}
          {variant === 'loss-bart' && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-crimson/10 border border-crimson/30 text-[11px] font-mono font-bold text-crimson">
              Loss Frame: Safe Bank ${currentTempEarnings.toFixed(2)} / $1.60
            </div>
          )}

          {trialState === 'popped' ? (
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-2 py-8"
            >
              <AlertTriangle className="w-14 h-14 text-crimson mx-auto" />
              <div className="text-2xl font-display text-crimson">POPPED at Pump #{pumps}!</div>
              <p className="text-xs font-mono text-secondary">
                {variant === 'auto-bart'
                  ? `Hidden limit was ${thresholdInfo.threshold}; your intended target (${targetAutoPumps}) was still recorded uncensored.`
                  : 'Trial earnings wiped to $0 — popped trial is excluded from Adjusted Mean Pumps.'}
              </p>
            </motion.div>
          ) : (
            <motion.div
              animate={{ scale: balloonScale }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="flex flex-col items-center my-4"
            >
              <svg viewBox="0 0 120 145" className="w-32 h-40">
                <ellipse
                  cx="60"
                  cy="58"
                  rx="44"
                  ry="52"
                  fill={balloonColor}
                  fillOpacity={trialState === 'cashed' ? 0.55 : 0.9}
                  stroke="var(--border-strong)"
                  strokeWidth="2"
                />
                <ellipse cx="44" cy="36" rx="10" ry="16" fill="#ffffff" fillOpacity="0.22" transform="rotate(-20 44 36)" />
                <polygon points="60,109 54,117 66,117" fill={balloonColor} />
                <path d="M 60 117 Q 65 130 57 142" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" />
                <text x="60" y="64" textAnchor="middle" className="fill-white text-lg font-mono font-bold">
                  {pumps}
                </text>
              </svg>
            </motion.div>
          )}

          {variant === 'bart-y' && (
            <div className="w-full mt-2 space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-secondary">
                <span className="flex items-center gap-1"><Gift className="w-3 h-3 text-brand" /> Prize Meter</span>
                <span className="text-brand font-bold">{youthPrizeTier} ({totalBank} / 50 pts)</span>
              </div>
              <div className="w-full h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                <div className="h-full bg-brand transition-all" style={{ width: `${Math.min(100, (totalBank / 50) * 100)}%` }} />
              </div>
            </div>
          )}
        </div>

        {/* Controls & Trial Log */}
        <div className="lg:col-span-6 space-y-4">
          {variant === 'auto-bart' ? (
            <div className="p-5 rounded-2xl bg-canvas border border-hairline space-y-4">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-secondary">SET TARGET PUMPS UPFRONT</span>
                <span className="text-brand font-bold">{targetAutoPumps} pumps (${(targetAutoPumps * 0.05).toFixed(2)})</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={targetAutoPumps}
                disabled={trialState !== 'active'}
                onChange={(e) => setTargetAutoPumps(Number(e.target.value))}
              />
              {trialState === 'active' ? (
                <button
                  onClick={handleAutoExecute}
                  className="w-full py-3 rounded-xl bg-brand text-white font-semibold text-sm hover:opacity-95 transition-opacity"
                >
                  Execute {targetAutoPumps} Pumps Automatically
                </button>
              ) : (
                <button
                  onClick={() => startNextTrial(trialNum + 1)}
                  className="w-full py-3 rounded-xl bg-teal text-white font-semibold text-sm hover:opacity-95 transition-opacity"
                >
                  Start Next Trial (#{trialNum + 1})
                </button>
              )}
            </div>
          ) : (
            <div className="p-5 rounded-2xl bg-canvas border border-hairline space-y-3">
              {trialState === 'active' ? (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleManualPump}
                    className="py-3.5 px-4 rounded-xl bg-brand text-white font-semibold text-sm hover:opacity-95 transition-opacity"
                  >
                    Pump Balloon (+{variant === 'bart-y' ? '1 pt' : '$0.05'})
                  </button>
                  <button
                    onClick={handleCashOut}
                    disabled={pumps === 0 && variant !== 'loss-bart'}
                    className="py-3.5 px-4 rounded-xl bg-teal text-white font-semibold text-sm disabled:opacity-40 hover:opacity-95 transition-opacity"
                  >
                    Cash Out ({variant === 'bart-y' ? `${currentTempEarnings} pts` : `$${currentTempEarnings.toFixed(2)}`})
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => startNextTrial(trialNum + 1)}
                  className="w-full py-3.5 rounded-xl bg-teal text-white font-semibold text-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{trialState === 'cashed' ? `Collected $${currentTempEarnings.toFixed(2)} — Next Balloon` : 'Try Next Balloon'}</span>
                </button>
              )}
            </div>
          )}

          {/* Recent Trials */}
          <div className="p-4 rounded-2xl bg-canvas border border-hairline space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-secondary">
              <span className="flex items-center gap-1.5"><TrendingUp className="w-3.5 h-3.5 text-brand" /> Trial History ({logs.length})</span>
              <button
                onClick={() => {
                  setTotalBank(0);
                  setLogs([]);
                  startNextTrial(1);
                }}
                className="flex items-center gap-1 text-muted hover:text-ink"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
            {logs.length === 0 ? (
              <p className="text-xs text-muted italic">Pump or cash out to record trial telemetry.</p>
            ) : (
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {[...logs].reverse().map((l) => (
                  <div key={l.trial} className="flex items-center justify-between text-xs font-mono px-2.5 py-1.5 rounded-lg bg-surface border border-hairline">
                    <span className="text-ink">
                      Trial #{l.trial} {l.colorName ? `· ${l.colorName.split(' ')[0]}` : ''}
                    </span>
                    <span className={l.popped ? 'text-crimson font-bold' : 'text-teal font-bold'}>
                      {l.pumps} pumps · {l.popped ? 'POPPED' : variant === 'bart-y' ? `+${l.earned} pts` : `+$${l.earned.toFixed(2)}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
