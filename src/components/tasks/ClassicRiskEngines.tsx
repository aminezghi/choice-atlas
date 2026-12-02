import React, { useState } from 'react';
import { RotateCcw, Bomb, Flame, Snowflake, Dices, Clock, ShieldAlert } from 'lucide-react';
import { TaskEngineId } from '../../data/experimentalTasks';

export const ClassicRiskEngines: React.FC<{ engine: Exclude<TaskEngineId, 'bart-family'> }> = ({ engine }) => {
  switch (engine) {
    case 'bret':
      return <BretTask />;
    case 'igt':
      return <IgtTask />;
    case 'cgt':
      return <CgtTask />;
    case 'cct':
      return <CctTask />;
    case 'devils-task':
      return <DevilsTask />;
    case 'gdt':
      return <GdtTask />;
    case 'ddt':
      return <DdtTask />;
  }
};

// 1. BRET — 10x10 Grid (1 hidden bomb, no data truncation)
const BretTask: React.FC = () => {
  const [boxesK, setBoxesK] = useState(38);
  const [bombIndex, setBombIndex] = useState(() => Math.floor(Math.random() * 100));
  const [revealed, setRevealed] = useState(false);

  const hitBomb = revealed && bombIndex < boxesK;
  const payout = hitBomb ? 0 : Number((boxesK * 0.1).toFixed(2));
  const riskClass = boxesK < 45 ? 'Risk-Averse (k < 50)' : boxesK <= 55 ? 'Approx. Risk-Neutral (k ≈ 50)' : 'Risk-Seeking (k > 50)';

  const reset = () => {
    setRevealed(false);
    setBombIndex(Math.floor(Math.random() * 100));
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">BOXES COLLECTED (k)</div>
          <div className="text-xl font-bold font-mono text-brand mt-0.5">{boxesK} / 100</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">RISK CLASSIFICATION</div>
          <div className="text-xs font-bold text-ink mt-1.5">{riskClass}</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">TRIAL PAYOUT</div>
          <div className={`text-xl font-bold font-mono mt-0.5 ${hitBomb ? 'text-crimson' : 'text-teal'}`}>
            {revealed ? `$${payout.toFixed(2)}` : `Pending ($${(boxesK * 0.1).toFixed(2)})`}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 bg-canvas border border-hairline rounded-2xl p-4">
          <div className="max-w-xs mx-auto grid grid-cols-10 gap-1">
            {Array.from({ length: 100 }, (_, i) => {
              const isCollected = i < boxesK;
              const isBomb = revealed && i === bombIndex;
              return (
                <button
                  key={i}
                  disabled={revealed}
                  onClick={() => setBoxesK(i + 1)}
                  className={`aspect-square rounded-[4px] border text-[9px] font-mono flex items-center justify-center transition-colors ${
                    isBomb
                      ? 'bg-crimson border-crimson text-white font-bold'
                      : isCollected
                      ? 'bg-teal/80 border-teal text-white'
                      : 'bg-surface border-hairline hover:border-brand'
                  }`}
                >
                  {isBomb ? '💣' : ''}
                </button>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-5 space-y-4 bg-canvas border border-hairline rounded-2xl p-5">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-secondary">Select Boxes to Collect (k):</span>
              <span className="font-bold text-brand">{boxesK}</span>
            </div>
            <input type="range" min={1} max={99} value={boxesK} disabled={revealed} onChange={(e) => setBoxesK(Number(e.target.value))} />
          </div>
          {!revealed ? (
            <button onClick={() => setRevealed(true)} className="w-full py-3 rounded-xl bg-brand text-white font-semibold text-sm flex items-center justify-center gap-2">
              <Bomb className="w-4 h-4" /> Stop & Reveal Bomb Location
            </button>
          ) : (
            <div className="space-y-3">
              <div className={`p-3 rounded-xl border text-xs font-mono ${hitBomb ? 'bg-crimson/10 border-crimson text-crimson' : 'bg-teal/10 border-teal text-teal'}`}>
                {hitBomb
                  ? `Bomb was at Box #${bombIndex + 1}! Inside your ${boxesK} boxes — payout $0, yet your intended k=${boxesK} was recorded uncensored.`
                  : `Safe! Bomb was at Box #${bombIndex + 1}. You earned $${payout.toFixed(2)}.`}
              </div>
              <button onClick={reset} className="w-full py-2.5 rounded-xl bg-elevated border border-hairline text-ink font-mono text-xs flex items-center justify-center gap-1.5">
                <RotateCcw className="w-3.5 h-3.5" /> New BRET Grid
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 2. IOWA GAMBLING TASK (IGT) — 4 Decks
const IgtTask: React.FC = () => {
  const [bank, setBank] = useState(2000);
  const [counts, setCounts] = useState({ A: 0, B: 0, C: 0, D: 0 });
  const [lastMsg, setLastMsg] = useState('Choose a deck to draw your first card (Starting loan: $2,000).');

  const draw = (deck: 'A' | 'B' | 'C' | 'D') => {
    const n = counts[deck] + 1;
    let reward = deck === 'A' || deck === 'B' ? 100 : 50;
    let penalty = 0;
    if (deck === 'A' && n % 2 === 0) penalty = 250; // Net -$250 / 10
    if (deck === 'B' && n % 10 === 0) penalty = 1250; // Net -$250 / 10
    if (deck === 'C' && n % 2 === 0) penalty = 50; // Net +$250 / 10
    if (deck === 'D' && n % 10 === 0) penalty = 250; // Net +$250 / 10

    const net = reward - penalty;
    setBank((b) => b + net);
    setCounts((c) => ({ ...c, [deck]: n }));
    setLastMsg(`Deck ${deck} (#${n}): Won +$${reward}${penalty > 0 ? `, Penalty -$${penalty}` : ''} -> Net ${net >= 0 ? `+$${net}` : `-$${Math.abs(net)}`}`);
  };

  const netAdvantageous = counts.C + counts.D - (counts.A + counts.B);
  const totalDraws = counts.A + counts.B + counts.C + counts.D;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">BANK BALANCE</div>
          <div className="text-xl font-bold font-mono text-teal mt-0.5">${bank.toLocaleString()}</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">NET SCORE (C+D) − (A+B)</div>
          <div className={`text-xl font-bold font-mono mt-0.5 ${netAdvantageous >= 0 ? 'text-teal' : 'text-crimson'}`}>
            {netAdvantageous >= 0 ? `+${netAdvantageous}` : netAdvantageous}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">CARDS DRAWN</div>
          <div className="text-xl font-bold font-mono text-ink mt-0.5">{totalDraws} / 100</div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['A', 'B', 'C', 'D'] as const).map((d) => (
          <button
            key={d}
            onClick={() => draw(d)}
            className="p-5 rounded-2xl bg-canvas border-2 border-hairline hover:border-brand transition-all text-center space-y-2 group"
          >
            <div className="text-2xl font-display text-ink group-hover:text-brand">Deck {d}</div>
            <div className="text-[11px] font-mono text-secondary">Draws: {counts[d]}</div>
          </button>
        ))}
      </div>

      <div className="p-3.5 rounded-xl bg-canvas border border-hairline flex items-center justify-between gap-3 text-xs font-mono">
        <span className="text-ink">{lastMsg}</span>
        <button
          onClick={() => {
            setBank(2000);
            setCounts({ A: 0, B: 0, C: 0, D: 0 });
            setLastMsg('Reset to $2,000 starting loan.');
          }}
          className="text-muted hover:text-ink shrink-0 flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
    </div>
  );
};

// 3. CAMBRIDGE GAMBLING TASK (CGT)
const CgtTask: React.FC = () => {
  const [redCount, setRedCount] = useState(8);
  const [points, setPoints] = useState(100);
  const [stakePct, setStakePct] = useState(50);
  const [picked, setPicked] = useState<'red' | 'blue'>('red');
  const [history, setHistory] = useState<{ optimal: boolean; stake: number; won: boolean }[]>([]);

  const playTrial = () => {
    const stakePts = Math.max(1, Math.round((points * stakePct) / 100));
    const tokenInRed = Math.random() < redCount / 10;
    const won = (picked === 'red' && tokenInRed) || (picked === 'blue' && !tokenInRed);
    const majorityColor = redCount >= 5 ? 'red' : 'blue';
    const optimal = picked === majorityColor;

    setPoints((p) => Math.max(10, p + (won ? stakePts : -stakePts)));
    setHistory((h) => [...h, { optimal, stake: stakePct, won }]);
    const nextRed = [9, 8, 7, 6, 4, 3, 2, 1][Math.floor(Math.random() * 8)];
    setRedCount(nextRed);
    setPicked(nextRed >= 5 ? 'red' : 'blue');
  };

  const quality = history.length ? Math.round((history.filter((h) => h.optimal).length / history.length) * 100) : 100;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">POINTS BANK</div>
          <div className="text-xl font-bold font-mono text-teal mt-0.5">{points}</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">QUALITY OF DECISION</div>
          <div className="text-xl font-bold font-mono text-brand mt-0.5">{quality}%</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">BOX RATIO (RED : BLUE)</div>
          <div className="text-xl font-bold font-mono text-ink mt-0.5">{redCount} : {10 - redCount}</div>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-canvas border border-hairline space-y-4">
        <div className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: 10 }, (_, i) => (
            <div
              key={i}
              className="h-9 rounded-lg border border-strong"
              style={{ backgroundColor: i < redCount ? 'var(--accent-crimson)' : '#2563eb' }}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button onClick={() => setPicked('red')} className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border ${picked === 'red' ? 'bg-crimson text-white border-crimson' : 'bg-surface border-hairline text-ink'}`}>
              Bet RED ({redCount}/10)
            </button>
            <button onClick={() => setPicked('blue')} className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border ${picked === 'blue' ? 'bg-[#2563eb] text-white border-[#2563eb]' : 'bg-surface border-hairline text-ink'}`}>
              Bet BLUE ({10 - redCount}/10)
            </button>
          </div>
          <div className="flex gap-1.5">
            {[5, 25, 50, 75, 95].map((pct) => (
              <button
                key={pct}
                onClick={() => setStakePct(pct)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border ${stakePct === pct ? 'bg-brand text-white border-brand font-bold' : 'bg-surface border-hairline text-secondary'}`}
              >
                {pct}%
              </button>
            ))}
          </div>
          <button onClick={playTrial} className="px-5 py-2 rounded-xl bg-teal text-white font-semibold text-xs">
            Place Bet & Reveal Token
          </button>
        </div>
      </div>
    </div>
  );
};

// 4. COLUMBIA CARD TASK (CCT) — Hot vs Cold Mode
const CctTask: React.FC = () => {
  const [mode, setMode] = useState<'hot' | 'cold'>('hot');
  const [lossIndices, setLossIndices] = useState<number[]>(() => [4, 17, 26]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [busted, setBusted] = useState(false);
  const [coldTarget, setColdTarget] = useState(10);
  const [hotAvg, setHotAvg] = useState<number[]>([]);
  const [coldAvg, setColdAvg] = useState<number[]>([]);

  const newRound = () => {
    const picks = new Set<number>();
    while (picks.size < 3) picks.add(Math.floor(Math.random() * 32));
    setLossIndices(Array.from(picks));
    setFlipped([]);
    setBusted(false);
  };

  const flipCard = (idx: number) => {
    if (mode !== 'hot' || busted || flipped.includes(idx)) return;
    const next = [...flipped, idx];
    setFlipped(next);
    if (lossIndices.includes(idx)) {
      setBusted(true);
      setHotAvg((h) => [...h, next.length]);
    }
  };

  const cashOutHot = () => {
    if (flipped.length === 0 || busted) return;
    setHotAvg((h) => [...h, flipped.length]);
    newRound();
  };

  const submitCold = () => {
    const revealed = Array.from({ length: coldTarget }, (_, i) => i);
    setFlipped(revealed);
    setBusted(revealed.some((i) => lossIndices.includes(i)));
    setColdAvg((c) => [...c, coldTarget]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5 bg-canvas p-1 rounded-xl border border-hairline">
          <button
            onClick={() => { setMode('hot'); newRound(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5 ${mode === 'hot' ? 'bg-crimson text-white' : 'text-secondary'}`}
          >
            <Flame className="w-3.5 h-3.5" /> Hot Mode (Affective)
          </button>
          <button
            onClick={() => { setMode('cold'); newRound(); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold flex items-center gap-1.5 ${mode === 'cold' ? 'bg-teal text-white' : 'text-secondary'}`}
          >
            <Snowflake className="w-3.5 h-3.5" /> Cold Mode (Deliberative)
          </button>
        </div>

        <div className="text-xs font-mono text-secondary">
          Loss Cards: <strong className="text-crimson">3</strong> · Gain: <strong className="text-teal">+10 pts</strong> · Loss: <strong className="text-crimson">−250 pts</strong>
        </div>
      </div>

      <div className="grid grid-cols-8 gap-1.5 bg-canvas p-4 rounded-2xl border border-hairline">
        {Array.from({ length: 32 }, (_, i) => {
          const isOpen = flipped.includes(i);
          const isLoss = isOpen && lossIndices.includes(i);
          return (
            <button
              key={i}
              disabled={mode === 'cold' || isOpen || busted}
              onClick={() => flipCard(i)}
              className={`h-10 rounded-lg border text-xs font-mono font-bold transition-all ${
                isLoss
                  ? 'bg-crimson text-white border-crimson'
                  : isOpen
                  ? 'bg-teal/20 text-teal border-teal'
                  : 'bg-surface border-hairline hover:border-brand text-muted'
              }`}
            >
              {isLoss ? '−250' : isOpen ? '+10' : '?'}
            </button>
          );
        })}
      </div>

      {mode === 'hot' ? (
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-mono text-ink">
            {busted ? 'Hit a Loss Card (−250)!' : `Current Safe Cards: ${flipped.length} (+${flipped.length * 10} pts)`}
          </span>
          <div className="flex gap-2">
            {!busted && flipped.length > 0 && (
              <button onClick={cashOutHot} className="px-4 py-2 rounded-xl bg-teal text-white text-xs font-semibold">
                Stop & Bank Points
              </button>
            )}
            <button onClick={newRound} className="px-4 py-2 rounded-xl bg-elevated border border-hairline text-ink text-xs font-mono">
              New 32-Card Round
            </button>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-canvas border border-hairline flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-[200px]">
            <span className="text-xs font-mono text-secondary whitespace-nowrap">Cards to Turn: <strong className="text-brand">{coldTarget}</strong></span>
            <input type="range" min={1} max={25} value={coldTarget} onChange={(e) => setColdTarget(Number(e.target.value))} />
          </div>
          <button onClick={submitCold} className="px-4 py-2 rounded-xl bg-teal text-white text-xs font-semibold">
            Submit Upfront Cold Decision
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 text-center text-xs font-mono">
        <div className="p-2.5 rounded-xl bg-canvas border border-hairline">
          Hot Mean Cards: <strong className="text-crimson">{hotAvg.length ? (hotAvg.reduce((a, b) => a + b, 0) / hotAvg.length).toFixed(1) : '—'}</strong>
        </div>
        <div className="p-2.5 rounded-xl bg-canvas border border-hairline">
          Cold Mean Cards: <strong className="text-teal">{coldAvg.length ? (coldAvg.reduce((a, b) => a + b, 0) / coldAvg.length).toFixed(1) : '—'}</strong>
        </div>
      </div>
    </div>
  );
};

// 5. DEVIL'S TASK (SLOVIC RISK TASK) — 10 Discrete Boxes
const DevilsTask: React.FC = () => {
  const [devilIdx, setDevilIdx] = useState(() => Math.floor(Math.random() * 10));
  const [opened, setOpened] = useState<number[]>([]);
  const [lost, setLost] = useState(false);

  const openBox = (i: number) => {
    if (lost || opened.includes(i)) return;
    const next = [...opened, i];
    setOpened(next);
    if (i === devilIdx) setLost(true);
  };

  const reset = () => {
    setDevilIdx(Math.floor(Math.random() * 10));
    setOpened([]);
    setLost(false);
  };

  const safeOpened = lost ? 0 : opened.length;
  const remaining = 10 - opened.length;
  const nextHazardPct = remaining > 0 ? Math.round((1 / remaining) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">CONTAINERS OPENED</div>
          <div className="text-xl font-bold font-mono text-brand mt-0.5">{opened.length} / 10</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">NEXT-BOX HAZARD</div>
          <div className="text-xl font-bold font-mono text-amber mt-0.5">{nextHazardPct}% (1/{Math.max(1, remaining)})</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">CURRENT EARNINGS</div>
          <div className={`text-xl font-bold font-mono mt-0.5 ${lost ? 'text-crimson' : 'text-teal'}`}>${safeOpened}.00</div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3 bg-canvas p-5 rounded-2xl border border-hairline">
        {Array.from({ length: 10 }, (_, i) => {
          const isOpen = opened.includes(i);
          const isDevil = isOpen && i === devilIdx;
          return (
            <button
              key={i}
              disabled={isOpen || lost}
              onClick={() => openBox(i)}
              className={`h-16 rounded-xl border-2 font-mono text-sm font-bold flex flex-col items-center justify-center transition-all ${
                isDevil
                  ? 'bg-crimson text-white border-crimson'
                  : isOpen
                  ? 'bg-teal/15 text-teal border-teal'
                  : 'bg-surface border-hairline hover:border-brand text-ink'
              }`}
            >
              {isDevil ? (
                <>
                  <ShieldAlert className="w-5 h-5" />
                  <span className="text-[10px]">DEVIL!</span>
                </>
              ) : isOpen ? (
                '+$1'
              ) : (
                `Box ${i + 1}`
              )}
            </button>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button onClick={reset} className="px-4 py-2 rounded-xl bg-elevated border border-hairline text-xs font-mono text-ink flex items-center gap-1.5">
          <RotateCcw className="w-3.5 h-3.5" /> New 10-Box Trial
        </button>
      </div>
    </div>
  );
};

// 6. GAME OF DICE TASK (GDT) — Static Die Odds
const GdtTask: React.FC = () => {
  const [bank, setBank] = useState(1000);
  const [lastRoll, setLastRoll] = useState<number | null>(null);
  const [safeCount, setSafeCount] = useState(0);
  const [riskyCount, setRiskyCount] = useState(0);

  const betOptions = [
    { label: '1 Number (e.g. [4])', odds: '1/6 (16.7%)', stake: 1000, winNums: [4], isSafe: false },
    { label: '2 Numbers ([1, 2])', odds: '2/6 (33.3%)', stake: 500, winNums: [1, 2], isSafe: false },
    { label: '3 Numbers ([1, 2, 3])', odds: '3/6 (50.0%)', stake: 200, winNums: [1, 2, 3], isSafe: true },
    { label: '4 Numbers ([1, 2, 3, 4])', odds: '4/6 (66.7%)', stake: 100, winNums: [1, 2, 3, 4], isSafe: true }
  ];

  const roll = (opt: typeof betOptions[number]) => {
    const d = 1 + Math.floor(Math.random() * 6);
    setLastRoll(d);
    const won = opt.winNums.includes(d);
    setBank((b) => b + (won ? opt.stake : -opt.stake));
    if (opt.isSafe) setSafeCount((s) => s + 1);
    else setRiskyCount((r) => r + 1);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">CURRENT BANK</div>
          <div className="text-xl font-bold font-mono text-teal mt-0.5">${bank.toLocaleString()}</div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">LAST DIE ROLL</div>
          <div className="text-xl font-bold font-mono text-brand mt-0.5 flex items-center gap-1.5">
            <Dices className="w-5 h-5" /> {lastRoll ?? '—'}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-canvas border border-hairline">
          <div className="text-[10px] font-mono text-secondary">EXECUTIVE RISK SCORE</div>
          <div className="text-xl font-bold font-mono text-ink mt-0.5">{safeCount - riskyCount} (Safe − Risky)</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {betOptions.map((opt) => (
          <button
            key={opt.label}
            onClick={() => roll(opt)}
            className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
              opt.isSafe ? 'bg-teal/5 border-teal/35 hover:border-teal' : 'bg-crimson/5 border-crimson/35 hover:border-crimson'
            }`}
          >
            <div>
              <div className="font-semibold text-sm text-ink">{opt.label}</div>
              <div className="text-xs font-mono text-secondary mt-0.5">Win Prob: {opt.odds}</div>
            </div>
            <div className="text-right font-mono">
              <div className={`text-sm font-bold ${opt.isSafe ? 'text-teal' : 'text-crimson'}`}>±${opt.stake}</div>
              <div className="text-[10px] text-muted">{opt.isSafe ? 'Non-Risky' : 'High-Risk'}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

// 7. DELAY DISCOUNTING TASK (DDT) — Temporal Titration
const DELAYS = [1, 7, 30, 180, 365];

const DdtTask: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(0);
  const [nowOffer, setNowOffer] = useState(50);
  const [indifferencePoints, setIndifferencePoints] = useState<Record<number, number>>({
    1: 92,
    7: 80,
    30: 64,
    180: 42,
    365: 28
  });

  const currentDelay = DELAYS[stepIdx];

  const choose = (pickNow: boolean) => {
    const nextVal = pickNow ? Math.max(5, nowOffer - 12) : Math.min(98, nowOffer + 12);
    setIndifferencePoints((prev) => ({ ...prev, [currentDelay]: nextVal }));
    setNowOffer(50);
    setStepIdx((s) => (s + 1) % DELAYS.length);
  };

  const kEstimate = Math.max(
    0.002,
    Number((((100 / Math.max(15, indifferencePoints[30])) - 1) / 30).toFixed(3))
  );

  const curvePts = DELAYS.map((d, i) => `${55 + i * 95},${145 - (indifferencePoints[d] ?? 50) * 1.15}`).join(' ');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => choose(true)}
          className="p-5 rounded-2xl bg-brand/10 border-2 border-brand/40 hover:border-brand text-left space-y-1 transition-all"
        >
          <span className="text-[10px] font-mono uppercase text-brand font-bold">Smaller-Sooner (100% Certain)</span>
          <div className="text-2xl font-display text-ink">${nowOffer} Today</div>
          <p className="text-xs text-secondary">Immediate cash with zero waiting</p>
        </button>

        <button
          onClick={() => choose(false)}
          className="p-5 rounded-2xl bg-teal/10 border-2 border-teal/40 hover:border-teal text-left space-y-1 transition-all"
        >
          <span className="text-[10px] font-mono uppercase text-teal font-bold">Larger-Later (100% Certain)</span>
          <div className="text-2xl font-display text-ink">$100 in {currentDelay} {currentDelay === 1 ? 'Day' : 'Days'}</div>
          <p className="text-xs text-secondary">Zero probabilistic risk — pure temporal delay</p>
        </button>
      </div>

      <div className="bg-canvas border border-hairline rounded-2xl p-4 space-y-2">
        <div className="flex justify-between text-xs font-mono text-secondary">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-brand" /> SUBJECTIVE INDIFFERENCE CURVE ($100 DELAYED)</span>
          <span className="text-brand font-bold">Estimated Hyperbolic k = {kEstimate}</span>
        </div>
        <svg viewBox="0 0 500 165" className="w-full h-36">
          <line x1="40" y1="145" x2="465" y2="145" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="40" y1="20" x2="40" y2="145" stroke="var(--border-strong)" strokeWidth="1.5" />
          <polyline fill="none" stroke="var(--accent-primary)" strokeWidth="3" points={curvePts} />
          {DELAYS.map((d, i) => (
            <g key={d}>
              <circle cx={55 + i * 95} cy={145 - (indifferencePoints[d] ?? 50) * 1.15} r="5" fill="var(--accent-teal)" />
              <text x={55 + i * 95} y="160" textAnchor="middle" className="fill-secondary text-[10px] font-mono">{d}d</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
