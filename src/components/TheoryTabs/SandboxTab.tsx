import React, { useState, useEffect } from 'react';
import { Sliders, RotateCcw, Sparkles, Activity } from 'lucide-react';
import { TheoryModule as Theory, SandboxParameter } from '../../types';

interface SandboxTabProps {
  theory: Theory;
}

export const SandboxTab: React.FC<SandboxTabProps> = ({ theory }) => {
  const { sandbox } = theory;

  const [rawValues, setValues] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    sandbox.parameters.forEach((p: SandboxParameter) => {
      initial[p.id] = p.defaultValue;
    });
    return initial;
  });

  useEffect(() => {
    const initial: Record<string, number> = {};
    sandbox.parameters.forEach((p: SandboxParameter) => {
      initial[p.id] = p.defaultValue;
    });
    setValues(initial);
  }, [theory.id, sandbox.parameters]);

  const handleReset = () => {
    const initial: Record<string, number> = {};
    sandbox.parameters.forEach((p: SandboxParameter) => {
      initial[p.id] = p.defaultValue;
    });
    setValues(initial);
  };

  const renderVisualization = () => {
    // Positional resolver: visual model keys are matched to the theory's parameters by name,
    // otherwise by access order (normalized to 0–100), so every slider always drives the visual.
    const accessOrder: string[] = [];
    const values = new Proxy(rawValues, {
      get(target, key: string) {
        if (typeof key !== 'string') return undefined;
        let idx = accessOrder.indexOf(key);
        if (idx < 0) {
          accessOrder.push(key);
          idx = accessOrder.length - 1;
        }
        if (key in target) return target[key];
        const p = sandbox.parameters[idx];
        if (!p) return undefined;
        const v = target[p.id] ?? p.defaultValue;
        return Math.round(((v - p.min) / (p.max - p.min || 1)) * 100);
      }
    }) as Record<string, number>;

    switch (sandbox.type) {
      // =====================================================================
      // TRACK 0: UNIPR & AGRI-FOOD SUSTAINABILITY / BIG DATA TRENDS
      // =====================================================================
      case 'big-data-diet-radar': {
        const searchV = values.searchMomentum ?? 75;
        const nlpSent = values.socialSentiment ?? 80;
        const pricePrem = values.pricePremium ?? 25;
        const habit = values.habitStickiness ?? 65;

        const searchPts: string[] = [];
        const nlpPts: string[] = [];
        const adoptionPts: string[] = [];
        let finalAdoption = 0;

        for (let m = 0; m < 12; m++) {
          const x = 42 + m * 38;
          const janSpike = m === 0 ? 14 : m === 1 ? 8 : Math.sin(m * 0.6) * 4;
          const sVal = Math.min(98, Math.max(8, searchV * (0.72 + m * 0.022) + janSpike));
          const nVal = Math.min(98, Math.max(8, nlpSent * (0.76 + m * 0.018) + Math.cos(m * 0.5) * 3));
          const decayFactor = Math.max(0.2, 1 - (pricePrem / 95) * (1 - habit / 120));
          const aVal = Math.min(
            95,
            Math.max(5, ((sVal * 0.45 + nVal * 0.55) * decayFactor * (0.55 + (habit / 100) * 0.45) * (0.55 + (m / 11) * 0.45)))
          );
          finalAdoption = Math.round(aVal);
          searchPts.push(`${x},${152 - sVal * 1.25}`);
          nlpPts.push(`${x},${152 - nVal * 1.25}`);
          adoptionPts.push(`${x},${152 - aVal * 1.25}`);
        }

        const gapPct = Math.max(0, Math.round((searchV + nlpSent) / 2 - finalAdoption));
        const verdictLabel =
          finalAdoption >= 55 && gapPct <= 24
            ? 'Structural Diet Shift'
            : gapPct > 32
            ? 'Viral Hype Gap'
            : 'Emerging Niche';

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-secondary mb-2">
                <span>12-MONTH DIGITAL TRACE VS. SCANNER ADOPTION</span>
                <span
                  className={`font-bold ${
                    verdictLabel === 'Structural Diet Shift'
                      ? 'text-teal'
                      : verdictLabel === 'Viral Hype Gap'
                      ? 'text-crimson'
                      : 'text-amber'
                  }`}
                >
                  {verdictLabel} (Gap: {gapPct}%)
                </span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="40" y1="152" x2="465" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="40" y1="18" x2="40" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="5 4" points={searchPts.join(' ')} />
                <polyline fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" points={nlpPts.join(' ')} />
                <polyline fill="none" stroke="var(--accent-teal)" strokeWidth="3" points={adoptionPts.join(' ')} />
                <text x="42" y="168" className="fill-secondary text-[10px] font-mono">Jan (Spike)</text>
                <text x="235" y="168" className="fill-secondary text-[10px] font-mono">Jun</text>
                <text x="435" y="168" className="fill-secondary text-[10px] font-mono">Dec</text>
              </svg>
              <div className="flex flex-wrap gap-4 text-[11px] font-mono text-secondary mt-2 pt-2 border-t border-hairline">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-amber inline-block" /> Search Velocity
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-brand inline-block" /> Social NLP Sentiment
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-teal inline-block" /> Retail Scanner Adoption ({finalAdoption}%)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">Revealed Basket Adoption</div>
                <div className="text-lg font-bold font-mono text-teal mt-0.5">{finalAdoption}%</div>
              </div>
              <div className="p-3 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">Attitude–Behavior Gap</div>
                <div className="text-lg font-bold font-mono text-brand mt-0.5">{gapPct}%</div>
              </div>
              <div className="p-3 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">Classification</div>
                <div className="text-xs font-bold text-ink mt-1.5">{verdictLabel}</div>
              </div>
            </div>
          </div>
        );
      }

      case 'fopl-label-simulator': {
        const nutri = values.nutriGrade ?? 4;
        const eco = values.ecoGrade ?? 5;
        const meatAtt = values.meatAttachment ?? 55;
        const rush = values.timePressure ?? 60;

        const grades = [
          { score: 5, letter: 'A', color: 'var(--accent-teal)' },
          { score: 4, letter: 'B', color: '#4d9f6e' },
          { score: 3, letter: 'C', color: 'var(--accent-amber)' },
          { score: 2, letter: 'D', color: '#df7838' },
          { score: 1, letter: 'E', color: 'var(--accent-crimson)' }
        ];

        const gazeMs = Math.round(320 + ((nutri + eco) / 10) * 280 + rush * 2.2);
        const sensoryScore = Math.max(20, Math.min(95, Math.round(78 - meatAtt * 0.35 + (nutri - 3) * 4)));
        const switchProb = Math.max(
          8,
          Math.min(92, Math.round((nutri + eco) * 7.5 + rush * 0.18 - meatAtt * 0.42))
        );

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>FRONT-OF-PACK EYE-TRACKING & CHOICE MODEL</span>
                <span className="text-teal font-bold">Plant-Forward Switch: {switchProb}%</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-surface border border-hairline space-y-2">
                  <div className="text-[11px] font-mono text-secondary uppercase">Nutri-Score A–E</div>
                  <div className="flex gap-1.5">
                    {grades.map((g) => {
                      const active = g.score === nutri;
                      return (
                        <div
                          key={`n-${g.letter}`}
                          className={`flex-1 py-1.5 rounded-lg text-center font-mono text-xs font-bold transition-all ${
                            active ? 'text-white scale-110 shadow-sm' : 'opacity-30 text-ink bg-elevated'
                          }`}
                          style={{ backgroundColor: active ? g.color : undefined }}
                        >
                          {g.letter}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-surface border border-hairline space-y-2">
                  <div className="text-[11px] font-mono text-secondary uppercase">Eco-Score A–E</div>
                  <div className="flex gap-1.5">
                    {grades.map((g) => {
                      const active = g.score === eco;
                      return (
                        <div
                          key={`e-${g.letter}`}
                          className={`flex-1 py-1.5 rounded-lg text-center font-mono text-xs font-bold transition-all ${
                            active ? 'text-white scale-110 shadow-sm' : 'opacity-30 text-ink bg-elevated'
                          }`}
                          style={{ backgroundColor: active ? g.color : undefined }}
                        >
                          {g.letter}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-secondary">Eye-Tracking Gaze Fixation (ms)</span>
                    <span className="font-bold text-ink">{gazeMs} ms</span>
                  </div>
                  <div className="w-full h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                    <div className="h-full bg-amber transition-all" style={{ width: `${Math.min(100, gazeMs / 9)}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-secondary">Expected Sensory Enjoyment</span>
                    <span className="font-bold text-ink">{sensoryScore}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                    <div className="h-full bg-brand transition-all" style={{ width: `${sensoryScore}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-teal font-semibold">Sustainable Switch Probability</span>
                    <span className="font-bold text-teal">{switchProb}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                    <div className="h-full bg-teal transition-all" style={{ width: `${switchProb}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'neophobia-acceptance-curve': {
        const fns = values.neophobiaFNS ?? 38;
        const fam = values.carrierFamiliarity ?? 70;
        const eco = values.sustainabilityFraming ?? 65;

        const wholePts: string[] = [];
        const carrierPts: string[] = [];
        for (let s = 10; s <= 70; s += 3) {
          const x = 40 + ((s - 10) / 60) * 420;
          const wholeVal = Math.max(4, Math.min(95, 78 - (s - 10) * 1.15 + eco * 0.14));
          const carrierVal = Math.max(12, Math.min(97, 84 - (s - 10) * (0.9 - (fam / 100) * 0.45) + fam * 0.12 + eco * 0.1));
          wholePts.push(`${x},${152 - wholeVal * 1.25}`);
          carrierPts.push(`${x},${152 - carrierVal * 1.25}`);
        }

        const markerX = 40 + ((fns - 10) / 60) * 420;
        const tastingIntention = Math.max(
          10,
          Math.min(96, Math.round(84 - (fns - 10) * (0.9 - (fam / 100) * 0.45) + fam * 0.12 + eco * 0.1))
        );
        const repeatRate = Math.max(8, Math.min(92, Math.round(tastingIntention * 0.65 + fam * 0.3)));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>FOOD NEOPHOBIA SCALE (FNS 10–70) ACCEPTANCE CURVE</span>
                <span className="text-teal font-bold">Carrier Tasting Intention: {tastingIntention}%</span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="40" y1="152" x2="465" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="40" y1="18" x2="40" y2="152" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke="var(--accent-crimson)" strokeWidth="2.5" strokeDasharray="5 4" points={wholePts.join(' ')} />
                <polyline fill="none" stroke="var(--accent-teal)" strokeWidth="3" points={carrierPts.join(' ')} />
                <line x1={markerX} y1="18" x2={markerX} y2="152" stroke="var(--accent-primary)" strokeWidth="2" strokeDasharray="3 3" />
                <circle cx={markerX} cy={152 - tastingIntention * 1.25} r="5.5" fill="var(--accent-teal)" stroke="var(--bg-surface)" strokeWidth="2" />
                <text x="40" y="168" className="fill-secondary text-[10px] font-mono">FNS 10 (Adventurous)</text>
                <text x="365" y="168" className="fill-secondary text-[10px] font-mono">FNS 70 (High Disgust)</text>
              </svg>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="p-3 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-[11px] font-mono text-secondary">First-Trial Tasting Intention</div>
                  <div className="text-xl font-bold font-mono text-teal mt-0.5">{tastingIntention}%</div>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-[11px] font-mono text-secondary">Repeat Culinary Adoption</div>
                  <div className="text-xl font-bold font-mono text-brand mt-0.5">{repeatRate}%</div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'canteen-nudge-simulator': {
        const indulgent = values.indulgentFraming ?? 75;
        const positioning = values.defaultPositioning ?? 70;
        const norm = values.socialPeerNorm ?? 60;

        const medShare = Math.min(82, Math.max(15, Math.round(18 + indulgent * 0.25 + positioning * 0.24 + norm * 0.16)));
        const meatShare = 100 - medShare;
        const readiness = Math.round(0.35 * indulgent + 0.35 * positioning + 0.3 * norm);

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>DIGITAL CANTEEN NUDGE CHOICE SHARE</span>
                <span className="text-teal font-bold">Ecological Nudge Readiness: {readiness}/100</span>
              </div>
              <div className="w-full h-10 rounded-xl overflow-hidden flex border border-strong">
                <div
                  className="bg-teal flex items-center justify-center text-xs font-mono font-bold text-white transition-all"
                  style={{ width: `${medShare}%` }}
                >
                  Mediterranean / Plant ({medShare}%)
                </div>
                <div
                  className="bg-crimson/80 flex items-center justify-center text-xs font-mono font-bold text-white transition-all"
                  style={{ width: `${meatShare}%` }}
                >
                  {meatShare > 20 ? `Heavy Meat (${meatShare}%)` : ''}
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-surface border border-hairline">
                  <div className="text-[10px] font-mono text-secondary">SENSORY PULL</div>
                  <div className="text-base font-bold font-mono text-brand mt-0.5">{indulgent}%</div>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-hairline">
                  <div className="text-[10px] font-mono text-secondary">DEFAULT SALIENCE</div>
                  <div className="text-base font-bold font-mono text-teal mt-0.5">{positioning}%</div>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-hairline">
                  <div className="text-[10px] font-mono text-secondary">PEER NORM LIFT</div>
                  <div className="text-base font-bold font-mono text-amber mt-0.5">{norm}%</div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'dce-wtp-conjoint': {
        const bp = rawValues.priceSensitivity ?? 1.4;
        const bOrg = rawValues.organicUtility ?? 2.0;
        const bEco = rawValues.ecoWelfareUtility ?? 2.4;
        const hb = rawValues.hypotheticalBias ?? 25;

        const uConv = Math.exp(-bp * 2.5);
        const uOrg = Math.exp(bOrg - bp * 3.8);
        const uEco = Math.exp(bEco - bp * 4.2);
        const uSum = uConv + uOrg + uEco;

        const sConv = Math.round((uConv / uSum) * 100);
        const sOrg = Math.round((uOrg / uSum) * 100);
        const sEco = Math.max(0, 100 - sConv - sOrg);

        const realOrgWtp = (bOrg / bp).toFixed(2);
        const statedOrgWtp = ((bOrg / bp) * (1 + hb / 100)).toFixed(2);
        const realEcoWtp = (bEco / bp).toFixed(2);
        const statedEcoWtp = ((bEco / bp) * (1 + hb / 100)).toFixed(2);

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>MULTINOMIAL LOGIT SHELF SHARES & MARGINAL WTP</span>
                <span className="text-amber font-bold">Hypothetical Inflation: +{hb}%</span>
              </div>
              <div className="grid grid-cols-3 gap-3 items-end h-36 pt-4">
                <div className="flex flex-col items-center h-full justify-end">
                  <span className="text-xs font-mono font-bold text-ink mb-1">{sConv}%</span>
                  <div className="w-full bg-elevated border border-strong rounded-t-lg transition-all" style={{ height: `${Math.max(8, sConv)}%` }} />
                  <span className="text-[10px] font-mono text-secondary mt-1.5">Conventional (€2.50)</span>
                </div>
                <div className="flex flex-col items-center h-full justify-end">
                  <span className="text-xs font-mono font-bold text-brand mb-1">{sOrg}%</span>
                  <div className="w-full bg-brand rounded-t-lg transition-all" style={{ height: `${Math.max(8, sOrg)}%` }} />
                  <span className="text-[10px] font-mono text-brand mt-1.5">Organic (€3.80)</span>
                </div>
                <div className="flex flex-col items-center h-full justify-end">
                  <span className="text-xs font-mono font-bold text-teal mb-1">{sEco}%</span>
                  <div className="w-full bg-teal rounded-t-lg transition-all" style={{ height: `${Math.max(8, sEco)}%` }} />
                  <span className="text-[10px] font-mono text-teal font-bold mt-1.5">Eco-Welfare (€4.20)</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-hairline">
                <div className="p-3 rounded-xl bg-surface border border-hairline">
                  <div className="text-[10px] font-mono text-secondary">ORGANIC WTP (β_org / β_p)</div>
                  <div className="text-base font-bold font-mono text-teal mt-0.5">
                    €{realOrgWtp} <span className="text-[11px] text-amber font-normal">(Stated: €{statedOrgWtp})</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-surface border border-hairline">
                  <div className="text-[10px] font-mono text-secondary">ECO-WELFARE WTP (β_eco / β_p)</div>
                  <div className="text-base font-bold font-mono text-teal mt-0.5">
                    €{realEcoWtp} <span className="text-[11px] text-amber font-normal">(Stated: €{statedEcoWtp})</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'pdo-origin-valuation': {
        const trust = values.originTrust ?? 75;
        const ethno = values.ethnocentrism ?? 60;
        const taste = values.sensoryQuality ?? 70;
        const objKnow = values.objectiveKnowledge ?? 40;

        const blindEur = (3.5 + (taste / 100) * 3.5).toFixed(2);
        const haloMult = 1 + (trust * 0.28 + ethno * 0.22 + objKnow * 0.08) / 100;
        const informedEur = (Number(blindEur) * haloMult).toFixed(2);
        const originPremium = (Number(informedEur) - Number(blindEur)).toFixed(2);
        const knowledgeGap = Math.max(0, Math.round(trust * 0.85 - objKnow));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>BLIND TASTING VS. PDO/PGI INFORMED VALUATION</span>
                <span className="text-teal font-bold">Origin Halo Premium: +€{originPremium}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-[11px] font-mono text-secondary">BLIND SENSORY WTP</div>
                  <div className="text-2xl font-bold font-mono text-ink mt-1">€{blindEur}</div>
                </div>
                <div className="p-4 rounded-xl bg-elevated border-2 border-teal text-center">
                  <div className="text-[11px] font-mono text-teal">PDO/PGI LABELED WTP</div>
                  <div className="text-2xl font-bold font-mono text-teal mt-1">€{informedEur}</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-surface border border-hairline space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-secondary">Subjective Confidence vs. Objective Legal Knowledge Gap</span>
                  <span className="text-amber font-bold">{knowledgeGap}% Gap</span>
                </div>
                <div className="w-full h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                  <div className="h-full bg-amber transition-all" style={{ width: `${Math.min(100, knowledgeGap)}%` }} />
                </div>
              </div>
            </div>
          </div>
        );
      }

      // =====================================================================
      // TRACK 1: MOTIVATION, INTENTION & SELF-REGULATION
      // =====================================================================
      case 'tpb-structural-flow': {
        const attitude = values.attitude ?? 72;
        const norm = values.subjectiveNorm ?? 58;
        const pbc = values.pbc ?? 65;

        const intention = Math.min(100, Math.round(0.38 * attitude + 0.27 * norm + 0.35 * pbc));
        const actualAction = Math.min(100, Math.round(0.55 * intention + 0.45 * pbc));
        const intentionBehaviorGap = Math.max(0, intention - actualAction);

        return (
          <div className="space-y-5">
            <div className="relative bg-canvas border border-hairline rounded-xl p-5 overflow-hidden lab-grid-bg">
              <div className="flex items-center justify-between text-xs font-mono text-secondary mb-3">
                <span>AJZEN (1991) STRUCTURAL EQUATION PATH</span>
                <span className="text-brand font-semibold">
                  Intention-Behavior Gap: {intentionBehaviorGap}%
                </span>
              </div>

              <svg viewBox="0 0 560 230" className="w-full h-56">
                {/* Connecting Paths */}
                <line
                  x1="155"
                  y1="42"
                  x2="255"
                  y2="112"
                  stroke="var(--accent-primary)"
                  strokeWidth={Math.max(1.5, attitude / 16)}
                  strokeOpacity="0.75"
                />
                <line
                  x1="155"
                  y1="115"
                  x2="255"
                  y2="115"
                  stroke="var(--accent-amber)"
                  strokeWidth={Math.max(1.5, norm / 16)}
                  strokeOpacity="0.75"
                />
                <line
                  x1="155"
                  y1="188"
                  x2="255"
                  y2="120"
                  stroke="var(--accent-teal)"
                  strokeWidth={Math.max(1.5, pbc / 16)}
                  strokeOpacity="0.75"
                />
                {/* Intention to Behavior */}
                <line
                  x1="375"
                  y1="115"
                  x2="435"
                  y2="115"
                  stroke="var(--text-ink)"
                  strokeWidth={Math.max(2, intention / 14)}
                />
                {/* Direct PBC to Behavior dashed bypass */}
                <path
                  d="M 155 195 Q 320 225 475 152"
                  fill="none"
                  stroke="var(--accent-teal)"
                  strokeWidth={Math.max(1.5, pbc / 20)}
                  strokeDasharray="6 4"
                />
                <text x="275" y="218" className="fill-teal text-[10px] font-mono">
                  Direct PBC Moderation (γ = {(pbc / 100).toFixed(2)})
                </text>

                {/* Left Nodes */}
                <g transform="translate(15, 18)">
                  <rect width="140" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="1.5" />
                  <text x="12" y="20" className="fill-secondary text-[10px] font-mono">ATTITUDE (A)</text>
                  <text x="12" y="38" className="fill-ink text-sm font-bold font-mono">{attitude}%</text>
                </g>

                <g transform="translate(15, 91)">
                  <rect width="140" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--accent-amber)" strokeWidth="1.5" />
                  <text x="12" y="20" className="fill-secondary text-[10px] font-mono">SUBJECTIVE NORM (SN)</text>
                  <text x="12" y="38" className="fill-ink text-sm font-bold font-mono">{norm}%</text>
                </g>

                <g transform="translate(15, 164)">
                  <rect width="140" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="1.5" />
                  <text x="12" y="20" className="fill-secondary text-[10px] font-mono">PERCEIVED CONTROL</text>
                  <text x="12" y="38" className="fill-ink text-sm font-bold font-mono">{pbc}%</text>
                </g>

                {/* Center Node: Intention */}
                <g transform="translate(255, 80)">
                  <rect width="120" height="70" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="2" />
                  <text x="60" y="26" textAnchor="middle" className="fill-secondary text-[10px] font-mono">INTENTION (I)</text>
                  <text x="60" y="52" textAnchor="middle" className="fill-brand text-xl font-bold font-mono">{intention}%</text>
                </g>

                {/* Right Node: Actual Behavior */}
                <g transform="translate(435, 76)">
                  <rect width="112" height="76" rx="10" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="2.5" />
                  <text x="56" y="26" textAnchor="middle" className="fill-secondary text-[10px] font-mono">ACTION (B)</text>
                  <text x="56" y="54" textAnchor="middle" className="fill-teal text-2xl font-bold font-mono">{actualAction}%</text>
                </g>
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">Behavioral Intention</div>
                <div className="text-lg font-bold font-mono text-brand mt-0.5">{intention}%</div>
              </div>
              <div className="p-3 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">Actual Execution</div>
                <div className="text-lg font-bold font-mono text-teal mt-0.5">{actualAction}%</div>
              </div>
              <div className="p-3 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">Bottleneck Factor</div>
                <div className="text-sm font-bold text-ink mt-1">
                  {pbc < 45 ? 'Low Control (Friction)' : norm < 45 ? 'Weak Social Norm' : 'Strong Alignment'}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'sdt-motivation-continuum': {
        const autonomy = values.autonomy ?? 75;
        const competence = values.competence ?? 70;
        const incentive = values.extrinsicIncentive ?? 30;

        const crowdingOutPenalty = incentive > 55 ? (incentive - 55) * 0.65 : 0;
        const intrinsicVitality = Math.max(
          5,
          Math.min(100, Math.round(0.55 * autonomy + 0.45 * competence - crowdingOutPenalty))
        );
        const longTermPersistence = Math.max(
          8,
          Math.min(100, Math.round(intrinsicVitality * 0.85 + (100 - incentive) * 0.15))
        );

        const stages = [
          { label: 'Amotivation', score: Math.max(5, 100 - autonomy - competence / 2) },
          { label: 'External Reg.', score: incentive },
          { label: 'Introjected', score: Math.round((incentive + (100 - autonomy)) / 2) },
          { label: 'Identified', score: Math.round((autonomy + competence) / 2) },
          { label: 'Intrinsic Drive', score: intrinsicVitality }
        ];

        return (
          <div className="space-y-5">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex items-center justify-between text-xs font-mono text-secondary mb-4">
                <span>DECI & RYAN SELF-DETERMINATION SPECTRUM</span>
                <span className={crowdingOutPenalty > 10 ? 'text-crimson font-semibold' : 'text-teal font-semibold'}>
                  {crowdingOutPenalty > 10
                    ? `Overjustification Crowding-Out: -${Math.round(crowdingOutPenalty)}%`
                    : 'Healthy Autonomous Regulation'}
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2.5 items-end h-44 pt-4 px-2">
                {stages.map((st, idx) => (
                  <div key={st.label} className="flex flex-col items-center h-full justify-end">
                    <div className="text-xs font-mono font-bold text-ink mb-1">{Math.round(st.score)}%</div>
                    <div className="w-full bg-elevated rounded-t-lg overflow-hidden flex items-end h-28 border border-hairline">
                      <div
                        className="w-full transition-all duration-300 rounded-t-md"
                        style={{
                          height: `${Math.min(100, Math.max(8, st.score))}%`,
                          backgroundColor:
                            idx === 4
                              ? 'var(--accent-teal)'
                              : idx === 1
                              ? 'var(--accent-amber)'
                              : 'var(--accent-primary)'
                        }}
                      />
                    </div>
                    <div className="text-[10px] font-mono text-secondary mt-2 text-center leading-tight">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
                <div className="text-xs font-mono text-secondary">Intrinsic Motivation Index</div>
                <div className="text-2xl font-bold font-mono text-teal mt-1">{intrinsicVitality} / 100</div>
              </div>
              <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
                <div className="text-xs font-mono text-secondary">Post-Reward Retention</div>
                <div className="text-2xl font-bold font-mono text-brand mt-1">{longTermPersistence}%</div>
              </div>
            </div>
          </div>
        );
      }

      case 'maslow-pyramid-allocator': {
        const deficit = values.deficitSatisfaction ?? 75;
        const safety = values.safetyCertainty ?? 70;
        const status = values.statusSignaling ?? 65;

        const levels = [
          { name: 'Self-Actualization & Purpose', active: Math.min(100, Math.round((deficit * safety * status) / 5500)), width: '36%' },
          { name: 'Esteem & Status Signaling', active: Math.min(100, Math.round((deficit * 0.4 + status * 0.6))), width: '52%' },
          { name: 'Belonging & Tribe Identity', active: Math.min(100, Math.round((deficit + safety) / 2)), width: '68%' },
          { name: 'Safety & Financial Security', active: safety, width: '84%' },
          { name: 'Physiological Baseline', active: deficit, width: '100%' }
        ];

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 flex flex-col items-center space-y-2.5">
              <div className="w-full flex justify-between text-xs font-mono text-secondary mb-1">
                <span>HIERARCHY OF CONSUMER MOTIVES</span>
                <span className="text-brand font-semibold">
                  Dominant Driver: {deficit < 45 ? 'Deficit Survival' : safety < 45 ? 'Risk Protection' : 'Growth & Identity'}
                </span>
              </div>
              {levels.map((lvl, i) => (
                <div
                  key={lvl.name}
                  style={{ width: lvl.width }}
                  className="relative h-10 rounded-lg border border-strong bg-surface overflow-hidden flex items-center justify-between px-3 transition-all"
                >
                  <div
                    className="absolute inset-y-0 left-0 transition-all duration-300 opacity-25"
                    style={{
                      width: `${lvl.active}%`,
                      backgroundColor: i < 2 ? 'var(--accent-primary)' : 'var(--accent-teal)'
                    }}
                  />
                  <span className="relative z-10 text-xs font-medium text-ink truncate">{lvl.name}</span>
                  <span className="relative z-10 text-xs font-mono font-bold text-brand ml-2">{lvl.active}%</span>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'vroom-expectancy-engine': {
        const exp = (values.expectancy ?? 75) / 100;
        const inst = (values.instrumentality ?? 70) / 100;
        const val = (values.valence ?? 80) / 100;
        const force = Math.round(exp * inst * val * 100);

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="text-xs font-mono text-secondary mb-4">
                MULTIPLICATIVE BOTTLENECK ENGINE: MF = E × I × V
              </div>
              <div className="flex items-center justify-between gap-2 my-4">
                <div className="flex-1 p-3 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-[10px] font-mono text-secondary">EXPECTANCY (E)</div>
                  <div className="text-xl font-bold font-mono text-ink mt-1">{(exp * 100).toFixed(0)}%</div>
                </div>
                <span className="text-lg font-mono font-bold text-muted">×</span>
                <div className="flex-1 p-3 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-[10px] font-mono text-secondary">INSTRUMENTALITY (I)</div>
                  <div className="text-xl font-bold font-mono text-ink mt-1">{(inst * 100).toFixed(0)}%</div>
                </div>
                <span className="text-lg font-mono font-bold text-muted">×</span>
                <div className="flex-1 p-3 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-[10px] font-mono text-secondary">VALENCE (V)</div>
                  <div className="text-xl font-bold font-mono text-ink mt-1">{(val * 100).toFixed(0)}%</div>
                </div>
                <span className="text-lg font-mono font-bold text-muted">=</span>
                <div className="flex-1 p-3 rounded-xl bg-elevated border-2 border-brand text-center">
                  <div className="text-[10px] font-mono text-brand">MOTIVATION FORCE</div>
                  <div className="text-2xl font-bold font-mono text-brand mt-1">{force}%</div>
                </div>
              </div>
              <div className="w-full h-3 bg-elevated rounded-full overflow-hidden border border-hairline">
                <div className="h-full bg-brand transition-all duration-300" style={{ width: `${force}%` }} />
              </div>
            </div>
          </div>
        );
      }

      case 'regulatory-focus-matrix': {
        const promo = values.promotionStrength ?? 70;
        const prev = values.preventionStrength ?? 55;
        const align = values.messageAlignment ?? 80;
        const fitMultiplier = 1 + (align - 50) / 100;
        const persuasiveLift = Math.min(100, Math.round(((promo + prev) / 2) * fitMultiplier));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-4">
                <span>HIGGINS REGULATORY FIT MATRIX</span>
                <span className="text-brand font-bold">Fit Multiplier: {fitMultiplier.toFixed(2)}x</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface border border-hairline">
                  <div className="text-xs font-mono text-teal font-semibold">PROMOTION CHANNEL (Eager / Gain)</div>
                  <div className="text-2xl font-bold font-mono text-ink mt-2">{Math.round(promo * fitMultiplier)}%</div>
                  <div className="w-full h-2.5 bg-elevated rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-teal transition-all" style={{ width: `${Math.min(100, promo * fitMultiplier)}%` }} />
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-surface border border-hairline">
                  <div className="text-xs font-mono text-amber font-semibold">PREVENTION CHANNEL (Vigilant / Safe)</div>
                  <div className="text-2xl font-bold font-mono text-ink mt-2">{Math.round(prev * fitMultiplier)}%</div>
                  <div className="w-full h-2.5 bg-elevated rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-amber transition-all" style={{ width: `${Math.min(100, prev * fitMultiplier)}%` }} />
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-elevated border border-hairline flex justify-between items-center">
                <span className="text-xs font-mono text-secondary">Net Regulatory Fit Persuasion Score</span>
                <span className="text-lg font-mono font-bold text-brand">{persuasiveLift} / 100</span>
              </div>
            </div>
          </div>
        );
      }

      // =====================================================================
      // TRACK 2: PERSUASION, ATTITUDE CHANGE & SOCIAL LEARNING
      // =====================================================================
      case 'cognitive-dissonance-scale': {
        const conflict = values.inconsistency ?? 75;
        const justification = values.externalJustification ?? 20;
        const effort = values.effortInvested ?? 70;

        // Festinger $1 vs $20 paradox: low external justification + high conflict/effort = massive attitude shift!
        const dissonanceTension = Math.max(0, Math.min(100, Math.round(conflict * 0.65 + effort * 0.55 - justification * 0.6)));
        const attitudeShift = Math.min(100, Math.round(dissonanceTension * 0.9));
        const tiltAngle = Math.max(-18, Math.min(18, (conflict - justification) / 5));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>FESTINGER COGNITIVE FULCRUM</span>
                <span className="text-brand font-bold">Dissonance Tension: {dissonanceTension}%</span>
              </div>
              <svg viewBox="0 0 500 180" className="w-full h-44">
                {/* Base triangle */}
                <polygon points="250,115 225,165 275,165" fill="var(--border-strong)" />
                {/* Tilted beam */}
                <g transform={`rotate(${tiltAngle}, 250, 115)`}>
                  <line x1="90" y1="115" x2="410" y2="115" stroke="var(--text-ink)" strokeWidth="5" strokeLinecap="round" />
                  <rect x="85" y="68" width="110" height="42" rx="6" fill="var(--bg-surface)" stroke="var(--accent-crimson)" strokeWidth="2" />
                  <text x="140" y="88" textAnchor="middle" className="fill-secondary text-[9px] font-mono">CONFLICT + EFFORT</text>
                  <text x="140" y="103" textAnchor="middle" className="fill-crimson text-xs font-bold font-mono">{Math.round((conflict + effort) / 2)}%</text>

                  <rect x="305" y="68" width="110" height="42" rx="6" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="2" />
                  <text x="360" y="88" textAnchor="middle" className="fill-secondary text-[9px] font-mono">EXTERNAL REWARD</text>
                  <text x="360" y="103" textAnchor="middle" className="fill-teal text-xs font-bold font-mono">{justification}%</text>
                </g>
              </svg>
              <div className="p-3 rounded-lg bg-elevated border border-hairline flex justify-between items-center">
                <span className="text-xs font-mono text-secondary">Internal Attitude Rationalization Shift</span>
                <span className="text-lg font-mono font-bold text-brand">+{attitudeShift}% Self-Persuasion</span>
              </div>
            </div>
          </div>
        );
      }

      case 'elm-persuasion-routes': {
        const involvement = values.involvement ?? 65;
        const ability = values.cognitiveCapacity ?? 60;
        const cues = values.peripheralCues ?? 75;

        const centralWeight = Math.round((involvement * ability) / 100);
        const peripheralWeight = Math.round(((100 - centralWeight) * cues) / 100);
        const durability = Math.round(centralWeight * 0.85 + peripheralWeight * 0.25);

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>PETTY & CACIOPPO DUAL PERSUASION ROUTER</span>
                <span className="text-brand font-bold">Attitude Durability: {durability}%</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-teal font-semibold">CENTRAL ROUTE (Deep Argument Scrutiny)</span>
                    <span className="font-bold text-ink">{centralWeight}%</span>
                  </div>
                  <div className="w-full h-3.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                    <div className="h-full bg-teal transition-all duration-300" style={{ width: `${centralWeight}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-amber font-semibold">PERIPHERAL ROUTE (Celebrity / Visual Cues)</span>
                    <span className="font-bold text-ink">{peripheralWeight}%</span>
                  </div>
                  <div className="w-full h-3.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                    <div className="h-full bg-amber transition-all duration-300" style={{ width: `${peripheralWeight}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'bandura-triadic-loop': {
        const similarity = values.modelSimilarity ?? 75;
        const vicarious = values.vicariousReward ?? 80;
        const efficacy = values.selfEfficacy ?? 65;
        const imitationProb = Math.min(100, Math.round(0.32 * similarity + 0.33 * vicarious + 0.35 * efficacy));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>BANDURA RECIPROCAL DETERMINISM TRIAD</span>
                <span className="text-teal font-bold">Adoption Rate: {imitationProb}%</span>
              </div>
              <svg viewBox="0 0 460 195" className="w-full h-48">
                <polygon
                  points="230,25 105,165 355,165"
                  fill="var(--accent-primary-soft)"
                  stroke="var(--accent-primary)"
                  strokeWidth="2"
                />
                <circle cx="230" cy="25" r="22" fill="var(--bg-surface)" stroke="var(--accent-teal)" strokeWidth="2.5" />
                <text x="230" y="29" textAnchor="middle" className="fill-ink text-xs font-bold font-mono">{efficacy}%</text>
                <text x="230" y="62" textAnchor="middle" className="fill-secondary text-[10px] font-mono">PERSON (Self-Efficacy)</text>

                <circle cx="105" cy="165" r="22" fill="var(--bg-surface)" stroke="var(--accent-amber)" strokeWidth="2.5" />
                <text x="105" y="169" textAnchor="middle" className="fill-ink text-xs font-bold font-mono">{similarity}%</text>
                <text x="105" y="192" textAnchor="middle" className="fill-secondary text-[10px] font-mono">ENVIRONMENT (Peer Model)</text>

                <circle cx="355" cy="165" r="22" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2.5" />
                <text x="355" y="169" textAnchor="middle" className="fill-ink text-xs font-bold font-mono">{vicarious}%</text>
                <text x="355" y="192" textAnchor="middle" className="fill-secondary text-[10px] font-mono">BEHAVIOR (Vicarious Payoff)</text>

                <text x="230" y="118" textAnchor="middle" className="fill-brand text-lg font-bold font-mono">
                  {imitationProb}% Imitation
                </text>
              </svg>
            </div>
          </div>
        );
      }

      case 'skinner-variable-ratio': {
        const uncertainty = values.rewardUncertainty ?? 75;
        const speed = values.feedbackSpeed ?? 85;
        const magnitude = values.rewardMagnitude ?? 65;

        const dopamineSpike = Math.min(100, Math.round(uncertainty * 0.5 + speed * 0.3 + magnitude * 0.2));
        const extinctionResistance = Math.min(100, Math.round(uncertainty * 0.75 + speed * 0.25));

        const points: string[] = [];
        for (let x = 0; x <= 100; x += 4) {
          const burst = Math.sin(x * (0.15 + uncertainty / 300)) * (uncertainty / 4);
          const y = 150 - Math.min(135, (x * (dopamineSpike / 100) * 1.2 + Math.abs(burst)));
          points.push(`${40 + x * 4.2},${y}`);
        }

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>VARIABLE-RATIO CUMULATIVE RESPONSE RECORDER</span>
                <span className="text-brand font-bold">Extinction Resistance: {extinctionResistance}%</span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="40" y1="150" x2="465" y2="150" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="40" y1="15" x2="40" y2="150" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="3"
                  points={points.join(' ')}
                />
                <text x="250" y="168" textAnchor="middle" className="fill-secondary text-[10px] font-mono">
                  Time / Trials (Steeper Slope = Compulsive Checking Rate)
                </text>
              </svg>
            </div>
          </div>
        );
      }

      case 'cialdini-radar-principles': {
        const social = values.socialProof ?? 80;
        const scarcity = values.scarcityUrgency ?? 70;
        const reciprocity = values.reciprocityGift ?? 75;
        const authority = Math.round((social + reciprocity) / 2);
        const commitment = Math.round((reciprocity + scarcity) / 2);

        const bars = [
          { name: 'Reciprocity', val: reciprocity },
          { name: 'Social Proof', val: social },
          { name: 'Scarcity', val: scarcity },
          { name: 'Authority', val: authority },
          { name: 'Commitment', val: commitment }
        ];

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-3">
              <div className="text-xs font-mono text-secondary">CIALDINI COMPLIANCE SPECTRUM</div>
              {bars.map((b) => (
                <div key={b.name} className="space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-ink font-medium">{b.name}</span>
                    <span className="text-brand font-bold">{b.val}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                    <div className="h-full bg-brand transition-all duration-300" style={{ width: `${b.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      // =====================================================================
      // TRACK 3: HABIT FORMATION, ADOPTION & BEHAVIOR CHANGE
      // =====================================================================
      case 'rogers-diffusion-curve': {
        const adv = values.relativeAdvantage ?? 75;
        const compat = values.compatibility ?? 65;
        const obs = values.observability ?? 70;
        const velocity = (0.4 * adv + 0.35 * compat + 0.25 * obs) / 100;
        const chasmCrossed = compat >= 50 && adv >= 55;

        const sCurvePoints: string[] = [];
        const bellPoints: string[] = [];
        for (let t = 0; t <= 100; t += 2) {
          const k = 0.08 + velocity * 0.08;
          const midpoint = 58 - velocity * 22;
          const logistic = 1 / (1 + Math.exp(-k * (t - midpoint)));
          const derivative = k * logistic * (1 - logistic) * 380;
          const x = 35 + t * 4.3;
          sCurvePoints.push(`${x},${155 - logistic * 130}`);
          bellPoints.push(`${x},${155 - derivative}`);
        }

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>ROGERS S-CURVE & MOORE'S CHASM</span>
                <span className={chasmCrossed ? 'text-teal font-bold' : 'text-crimson font-bold'}>
                  {chasmCrossed ? 'Chasm Crossed → Mainstream Growth' : 'Stalled in the Chasm (<16% Share)'}
                </span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="35" y1="155" x2="470" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                {/* Chasm Zone */}
                <rect x="145" y="18" width="24" height="137" fill="var(--accent-crimson-soft)" />
                <text x="157" y="32" textAnchor="middle" className="fill-crimson text-[9px] font-mono">CHASM</text>
                {/* Bell curve */}
                <polyline fill="none" stroke="var(--accent-amber)" strokeWidth="2" strokeDasharray="4 3" points={bellPoints.join(' ')} />
                {/* Cumulative S-curve */}
                <polyline fill="none" stroke="var(--accent-teal)" strokeWidth="3" points={sCurvePoints.join(' ')} />
              </svg>
            </div>
          </div>
        );
      }

      case 'stages-of-change-spiral': {
        const pros = values.prosSalience ?? 70;
        const cons = values.consFriction ?? 45;
        const efficacy = values.selfEfficacy ?? 65;
        const netBalance = pros - cons + (efficacy - 50) * 0.4;

        const activeStageIndex =
          netBalance < -15 ? 0 : netBalance < 5 ? 1 : netBalance < 22 ? 2 : netBalance < 42 ? 3 : 4;

        const stageNames = [
          '1. Precontemplation',
          '2. Contemplation',
          '3. Preparation',
          '4. Action',
          '5. Maintenance'
        ];

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-4">
                <span>PROCHASKA & DICLEMENTE TRANSTHEORETICAL STAGES</span>
                <span className="text-brand font-bold">Decisional Balance: {netBalance > 0 ? `+${Math.round(netBalance)}` : Math.round(netBalance)}</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {stageNames.map((name, idx) => {
                  const isCurrent = idx === activeStageIndex;
                  const isPassed = idx < activeStageIndex;
                  return (
                    <div
                      key={name}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        isCurrent
                          ? 'bg-brand/15 border-brand text-ink shadow-sm scale-105'
                          : isPassed
                          ? 'bg-teal/10 border-teal/40 text-ink'
                          : 'bg-surface border-hairline text-muted'
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase">{isCurrent ? 'ACTIVE STAGE' : isPassed ? 'COMPLETED' : 'LOCKED'}</div>
                      <div className="text-xs font-bold mt-1 leading-snug">{name}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }

      case 'fogg-action-curve': {
        const mot = values.motivation ?? 65;
        const abil = values.ability ?? 75;
        const prompt = values.promptTiming ?? 80;

        // Threshold curve: M * A >= 3200
        const actionScore = (mot * abil) / 100;
        const crossesThreshold = actionScore >= 36 && prompt >= 45;

        const curvePts: string[] = [];
        for (let a = 8; a <= 100; a += 4) {
          const mReq = Math.min(100, 3600 / a);
          const x = 45 + a * 4.0;
          const y = 155 - mReq * 1.3;
          curvePts.push(`${x},${y}`);
        }

        const dotX = 45 + abil * 4.0;
        const dotY = 155 - mot * 1.3;

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>FOGG BEHAVIOR MODEL (B = M · A · P)</span>
                <span className={crossesThreshold ? 'text-teal font-bold' : 'text-crimson font-bold'}>
                  {crossesThreshold ? 'ABOVE ACTION LINE (Habit Fires!)' : 'BELOW ACTION THRESHOLD (Fails)'}
                </span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="45" y1="155" x2="455" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="45" y1="20" x2="45" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke="var(--accent-amber)" strokeWidth="2.5" strokeDasharray="5 4" points={curvePts.join(' ')} />
                <circle
                  cx={dotX}
                  cy={dotY}
                  r={6 + prompt / 18}
                  fill={crossesThreshold ? 'var(--accent-teal)' : 'var(--accent-crimson)'}
                  stroke="var(--bg-surface)"
                  strokeWidth="2"
                />
                <text x={dotX + 12} y={dotY + 4} className="fill-ink text-xs font-mono font-bold">
                  User State (M={mot}, A={abil})
                </text>
                <text x="255" y="170" textAnchor="middle" className="fill-secondary text-[10px] font-mono">
                  Ability / Simplicity (Easy →)
                </text>
              </svg>
            </div>
          </div>
        );
      }

      // =====================================================================
      // TRACK 4: VALUE, RISK & REFERENCE DEPENDENCE
      // =====================================================================
      case 'prospect-curve': {
        const lambda = values.lambda ?? 2.25;
        const alpha = values.alpha ?? 0.88;

        const gainPts: string[] = [];
        const lossPts: string[] = [];
        for (let i = 0; i <= 50; i += 2) {
          const norm = i / 50;
          const gx = 250 + norm * 200;
          const gy = 100 - Math.pow(norm, alpha) * 75;
          gainPts.push(`${gx},${gy}`);

          const lx = 250 - norm * 200;
          const ly = 100 + Math.min(88, lambda * Math.pow(norm, alpha) * 34);
          lossPts.push(`${lx},${ly}`);
        }

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>KAHNEMAN & TVERSKY S-VALUE FUNCTION</span>
                <span className="text-brand font-bold">Loss Aversion Ratio λ = {lambda.toFixed(2)}x</span>
              </div>
              <svg viewBox="0 0 500 200" className="w-full h-48">
                <line x1="40" y1="100" x2="460" y2="100" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="250" y1="15" x2="250" y2="190" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke="var(--accent-teal)" strokeWidth="3" points={gainPts.join(' ')} />
                <polyline fill="none" stroke="var(--accent-crimson)" strokeWidth="3" points={lossPts.join(' ')} />
                <circle cx="250" cy="100" r="4" fill="var(--text-ink)" />
                <text x="370" y="40" className="fill-teal text-xs font-mono font-bold">Concave Gains (x^{alpha})</text>
                <text x="65" y="175" className="fill-crimson text-xs font-mono font-bold">Steep Losses (-{lambda}·x^{alpha})</text>
              </svg>
            </div>
          </div>
        );
      }

      case 'mental-budget': {
        const sunk = values.sunkCost ?? 85;
        const coupling = values.paymentCoupling ?? 35;
        const windfall = values.windfallMargin ?? 60;

        const escalationProb = Math.min(100, Math.round(sunk * 0.72 + (100 - coupling) * 0.28));
        const marginalMPC = Math.min(100, Math.round(windfall * 0.65 + (100 - coupling) * 0.35));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-surface border border-hairline">
                <div className="text-xs font-mono text-crimson font-semibold">SUNK COST ESCALATION TRAP</div>
                <div className="text-3xl font-bold font-mono text-ink mt-2">{escalationProb}%</div>
                <p className="text-xs text-secondary mt-1">Likelihood of enduring a bad experience just to "not waste" prior spend.</p>
              </div>
              <div className="p-4 rounded-xl bg-surface border border-hairline">
                <div className="text-xs font-mono text-teal font-semibold">HOUSE-MONEY SPEND VELOCITY</div>
                <div className="text-3xl font-bold font-mono text-ink mt-2">{marginalMPC}%</div>
                <p className="text-xs text-secondary mt-1">Propensity to splurge due to decoupled payment & windfall framing.</p>
              </div>
            </div>
          </div>
        );
      }

      case 'framing-shifts': {
        const intensity = values.emotionalIntensity ?? 75;
        const literacy = values.statisticalLiteracy ?? 40;
        const reversalGap = Math.max(5, Math.min(90, Math.round(intensity * 0.75 - literacy * 0.45)));
        const gainFrameAccept = Math.min(95, 50 + Math.round(reversalGap / 2));
        const lossFrameAccept = Math.max(8, 50 - Math.round(reversalGap / 2));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>EQUIVALENT OUTCOME FRAMING DIVERGENCE</span>
                <span className="text-brand font-bold">Framing Gap: {gainFrameAccept - lossFrameAccept}%</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-teal font-semibold">POSITIVE FRAME ("90% Survival / Fat-Free")</span>
                    <span className="font-bold text-ink">{gainFrameAccept}% Choose Sure Option</span>
                  </div>
                  <div className="w-full h-3.5 bg-elevated rounded-full overflow-hidden">
                    <div className="h-full bg-teal transition-all" style={{ width: `${gainFrameAccept}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-crimson font-semibold">NEGATIVE FRAME ("10% Mortality / 10% Fat")</span>
                    <span className="font-bold text-ink">{lossFrameAccept}% Choose Sure Option</span>
                  </div>
                  <div className="w-full h-3.5 bg-elevated rounded-full overflow-hidden">
                    <div className="h-full bg-crimson transition-all" style={{ width: `${lossFrameAccept}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'endowment-gap': {
        const duration = values.ownershipDuration ?? 14;
        const labor = values.ikeaLabor ?? 70;
        const wtp = 25;
        const wta = Math.round(wtp * (1 + (duration / 30) * 0.9 + (labor / 100) * 1.6));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-4">
                <span>WTA vs. WTP VALUATION SPREAD</span>
                <span className="text-brand font-bold">Endowment Multiplier: {(wta / wtp).toFixed(2)}x</span>
              </div>
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="p-4 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-xs font-mono text-secondary">BUYER WILLINGNESS TO PAY (WTP)</div>
                  <div className="text-3xl font-bold font-mono text-ink mt-2">${wtp}</div>
                </div>
                <div className="p-4 rounded-xl bg-elevated border-2 border-brand text-center">
                  <div className="text-xs font-mono text-brand">OWNER WILLINGNESS TO ACCEPT (WTA)</div>
                  <div className="text-3xl font-bold font-mono text-brand mt-2">${wta}</div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'peak-end-timeline': {
        const peak = values.peakIntensity ?? 85;
        const endVal = values.endValence ?? 90;
        const duration = values.episodeDuration ?? 45;

        const rememberedUtility = Math.round(0.5 * peak + 0.5 * endVal);
        const totalAreaUtility = Math.round(((peak + endVal) / 2) * (duration / 50));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>EXPERIENCED VS. REMEMBERED UTILITY TRACE</span>
                <span className="text-brand font-bold">Remembered Score: {rememberedUtility}/100 (Duration Ignored)</span>
              </div>
              <svg viewBox="0 0 500 165" className="w-full h-40">
                <line x1="35" y1="145" x2="465" y2="145" stroke="var(--border-strong)" strokeWidth="1.5" />
                <path
                  d={`M 45 125 Q 180 ${145 - peak * 1.25} 260 110 T ${120 + duration * 3.1} ${145 - endVal * 1.2}`}
                  fill="none"
                  stroke="var(--accent-primary)"
                  strokeWidth="3.5"
                />
                <circle cx="175" cy={145 - peak * 0.72} r="6" fill="var(--accent-amber)" />
                <circle cx={120 + duration * 3.1} cy={145 - endVal * 1.2} r="6" fill="var(--accent-teal)" />
              </svg>
              <div className="text-xs font-mono text-secondary text-center">
                Total Cumulative Integral: {totalAreaUtility} units — yet memory only averages Peak ({peak}) & End ({endVal})!
              </div>
            </div>
          </div>
        );
      }

      // =====================================================================
      // TRACK 5: HEURISTICS, COGNITIVE BIASES & CHOICE ARCHITECTURE
      // =====================================================================
      case 'dual-process-race': {
        const load = values.cognitiveLoad ?? 65;
        const timePressure = values.timePressure ?? 70;
        const sys1Dominance = Math.min(98, Math.round(0.52 * load + 0.48 * timePressure));
        const sys2Override = 100 - sys1Dominance;

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>SYSTEM 1 IMPULSE VS. SYSTEM 2 OVERRIDE</span>
                <span className="text-brand font-bold">Heuristic Error Risk: {sys1Dominance}%</span>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-amber font-semibold">SYSTEM 1 (Fast, Automatic, Associative)</span>
                    <span className="font-bold text-ink">{sys1Dominance}%</span>
                  </div>
                  <div className="w-full h-3.5 bg-elevated rounded-full overflow-hidden">
                    <div className="h-full bg-amber transition-all" style={{ width: `${sys1Dominance}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-teal font-semibold">SYSTEM 2 (Slow, Deliberative Override)</span>
                    <span className="font-bold text-ink">{sys2Override}%</span>
                  </div>
                  <div className="w-full h-3.5 bg-elevated rounded-full overflow-hidden">
                    <div className="h-full bg-teal transition-all" style={{ width: `${sys2Override}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'decoy-scatter': {
        const decoyDist = values.decoyInferiority ?? 75;
        const priceGap = values.targetPricePremium ?? 60;
        const targetShare = Math.min(88, Math.max(25, Math.round(32 + decoyDist * 0.55 - priceGap * 0.15)));
        const basicShare = Math.max(8, 94 - targetShare);
        const decoyShare = 6;

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-4">
                <span>ASYMMETRIC DOMINANCE MARKET SHARE</span>
                <span className="text-teal font-bold">Target Premium Lift: +{targetShare - 32}%</span>
              </div>
              <div className="grid grid-cols-3 gap-3 items-end h-40 pt-4">
                <div className="flex flex-col items-center h-full justify-end">
                  <span className="text-xs font-mono font-bold text-ink mb-1">{basicShare}%</span>
                  <div className="w-full bg-amber/80 rounded-t-lg transition-all" style={{ height: `${basicShare}%` }} />
                  <span className="text-[11px] font-mono text-secondary mt-2">Basic Tier</span>
                </div>
                <div className="flex flex-col items-center h-full justify-end">
                  <span className="text-xs font-mono font-bold text-muted mb-1">{decoyShare}%</span>
                  <div className="w-full bg-crimson/50 rounded-t-lg transition-all" style={{ height: `${decoyShare * 2}%` }} />
                  <span className="text-[11px] font-mono text-crimson mt-2">Decoy Tier</span>
                </div>
                <div className="flex flex-col items-center h-full justify-end">
                  <span className="text-xs font-mono font-bold text-teal mb-1">{targetShare}%</span>
                  <div className="w-full bg-teal rounded-t-lg transition-all" style={{ height: `${targetShare}%` }} />
                  <span className="text-[11px] font-mono text-teal font-bold mt-2">Target Pro Tier</span>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'anchoring-distribution': {
        const anchor = Math.round(100 + (values.anchorPrice ?? 60) * 2.5);
        const effort = values.adjustmentEffort ?? 35;
        const trueValue = 100;
        const adjustmentRatio = 0.15 + (effort / 100) * 0.65;
        const perceivedWTP = Math.round(anchor - (anchor - trueValue) * adjustmentRatio);

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>ANCHOR-AND-ADJUST ASSIMILATION METER</span>
                <span className="text-brand font-bold">Anchor Pull Bias: +${perceivedWTP - trueValue}</span>
              </div>
              <div className="relative h-14 bg-elevated rounded-xl border border-hairline px-4 flex items-center">
                <div className="w-full h-1.5 bg-strong rounded-full relative">
                  <div className="absolute -top-2.5 left-[20%] flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-teal" />
                    <span className="text-[10px] font-mono text-teal mt-1">True (${trueValue})</span>
                  </div>
                  <div
                    className="absolute -top-3 flex flex-col items-center transition-all"
                    style={{ left: `${Math.min(88, Math.max(22, (perceivedWTP / 350) * 100))}%` }}
                  >
                    <div className="w-4 h-4 rounded-full bg-brand border-2 border-surface" />
                    <span className="text-[10px] font-mono font-bold text-brand mt-1">WTP (${perceivedWTP})</span>
                  </div>
                  <div
                    className="absolute -top-2.5 flex flex-col items-center transition-all"
                    style={{ left: `${Math.min(94, (anchor / 350) * 100)}%` }}
                  >
                    <div className="w-3.5 h-3.5 rounded-full bg-amber" />
                    <span className="text-[10px] font-mono text-amber mt-1">Anchor (${anchor})</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'choice-jam-curve': {
        const skus = values.skuCount ?? 24;
        const complexity = values.attributeComplexity ?? 65;

        const pts: string[] = [];
        for (let n = 2; n <= 40; n += 2) {
          const optN = Math.max(4, 10 - complexity / 20);
          const conv = Math.max(3, 38 * Math.exp(-Math.pow(n - optN, 2) / 140));
          pts.push(`${35 + n * 10.5},${155 - conv * 3.2}`);
        }
        const optNow = Math.max(4, 10 - complexity / 20);
        const currentConv = Math.max(3, Math.round(38 * Math.exp(-Math.pow(skus - optNow, 2) / 140)));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>IYENGAR & LEPPER INVERTED-U CHOICE CURVE</span>
                <span className="text-brand font-bold">Checkout Conversion at {skus} SKUs: {currentConv}%</span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="35" y1="155" x2="465" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke="var(--accent-primary)" strokeWidth="3" points={pts.join(' ')} />
                <circle
                  cx={35 + skus * 10.5}
                  cy={155 - currentConv * 3.2}
                  r="6"
                  fill="var(--accent-teal)"
                  stroke="var(--bg-surface)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        );
      }

      case 'nudge-default-funnel': {
        const friction = values.formFriction ?? 65;
        const trust = values.defaultEndorsement ?? 75;
        const optInRate = Math.max(8, Math.round(45 - friction * 0.45));
        const optOutRate = Math.min(98, Math.round(62 + friction * 0.22 + trust * 0.18));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>JOHNSON & GOLDSTEIN DEFAULT PARTICIPATION GAP</span>
                <span className="text-teal font-bold">Default Nudge Lift: +{optOutRate - optInRate}%</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-xs font-mono text-amber">OPT-IN ARCHITECTURE</div>
                  <div className="text-3xl font-bold font-mono text-ink mt-2">{optInRate}%</div>
                </div>
                <div className="p-4 rounded-xl bg-elevated border-2 border-teal text-center">
                  <div className="text-xs font-mono text-teal">OPT-OUT DEFAULT NUDGE</div>
                  <div className="text-3xl font-bold font-mono text-teal mt-2">{optOutRate}%</div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'zero-price-gap': {
        const price = (values.lowTierPrice ?? 0) > 50 ? 0 : Math.round((50 - (values.lowTierPrice ?? 0)) / 10);
        const premium = 5 + Math.round((values.premiumPrice ?? 50) / 5);
        const zeroHalo = price === 0 ? 42 : 0;
        const basicDemand = Math.min(92, Math.max(15, Math.round(48 - price * 6 + zeroHalo - (20 - premium))));
        const premiumDemand = 100 - basicDemand;

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-4">
                <span>SHAMPANIER & ARIELY ZERO-PRICE DISCONTINUITY</span>
                <span className={price === 0 ? 'text-brand font-bold' : 'text-secondary'}>
                  {price === 0 ? 'ZERO-PRICE AFFECT SURGE ACTIVE (+42%)' : 'Standard Cost-Benefit Calculus'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-xs font-mono text-brand">BASIC ITEM (${price.toFixed(2)})</div>
                  <div className="text-3xl font-bold font-mono text-brand mt-2">{basicDemand}% Share</div>
                </div>
                <div className="p-4 rounded-xl bg-surface border border-hairline text-center">
                  <div className="text-xs font-mono text-teal">LUXURY ITEM (${premium.toFixed(2)})</div>
                  <div className="text-3xl font-bold font-mono text-teal mt-2">{premiumDemand}% Share</div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      // =====================================================================
      // TRACK 6: INTERTEMPORAL CHOICE, SCARCITY & SOCIAL GAME THEORY
      // =====================================================================
      case 'discounting-curves': {
        const k = values.k ?? 0.14;
        const beta = values.beta ?? 0.65;
        const delta = values.delta ?? 0.05;

        const expPts: string[] = [];
        const hypPts: string[] = [];
        for (let t = 0; t <= 50; t += 2) {
          const x = 40 + t * 8.4;
          const expV = Math.pow(1 / (1 + delta), t);
          const hypV = t === 0 ? 1 : (beta * 1) / (1 + k * t);
          expPts.push(`${x},${155 - expV * 125}`);
          hypPts.push(`${x},${155 - hypV * 125}`);
        }

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>EXPONENTIAL (δ) VS. QUASI-HYPERBOLIC (β-δ) DECAY</span>
                <span className="text-brand font-bold">Immediate Cliff Drop: -{Math.round((1 - beta) * 100)}%</span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="40" y1="155" x2="465" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="40" y1="20" x2="40" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke="var(--accent-teal)" strokeWidth="2.5" strokeDasharray="5 4" points={expPts.join(' ')} />
                <polyline fill="none" stroke="var(--accent-primary)" strokeWidth="3" points={hypPts.join(' ')} />
              </svg>
            </div>
          </div>
        );
      }

      case 'construal-distance-plane': {
        const dist = values.distance ?? 70;
        const desir = values.desirability ?? 85;
        const feas = values.feasibility ?? 35;

        const wDesir = 0.25 + (dist / 100) * 0.6;
        const wFeas = 1 - wDesir;
        const netAttractiveness = Math.round(desir * wDesir + feas * wFeas);

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>TROPE & LIBERMAN CONSTRUAL WEIGHT SHIFT</span>
                <span className="text-brand font-bold">Perceived Value at Distance {dist}: {netAttractiveness}/100</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-surface border border-hairline">
                  <div className="text-xs font-mono text-brand">HIGH-LEVEL "WHY" WEIGHT</div>
                  <div className="text-2xl font-bold font-mono text-ink mt-1">{Math.round(wDesir * 100)}%</div>
                </div>
                <div className="p-3.5 rounded-xl bg-surface border border-hairline">
                  <div className="text-xs font-mono text-teal">LOW-LEVEL "HOW" WEIGHT</div>
                  <div className="text-2xl font-bold font-mono text-ink mt-1">{Math.round(wFeas * 100)}%</div>
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'scarcity-bandwidth': {
        const pressure = values.scarcityPressure ?? 65;
        const shock = values.shockMagnitude ?? 55;
        const slack = values.slackBuffer ?? 30;

        const tax = Math.max(0, Math.min(82, Math.round(pressure * 0.48 + shock * 0.45 - slack * 0.42)));
        const freeBandwidth = 100 - tax;
        const iqDrop = Math.round((tax / 82) * 14);

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>MULLAINATHAN & SHAFIR WORKING MEMORY ALLOCATOR</span>
                <span className="text-crimson font-bold">Simulated Fluid IQ Penalty: -{iqDrop} pts</span>
              </div>
              <div className="w-full h-9 rounded-xl overflow-hidden flex border border-strong">
                <div
                  className="bg-crimson flex items-center justify-center text-[11px] font-mono font-bold text-white transition-all"
                  style={{ width: `${tax}%` }}
                >
                  {tax > 18 ? `Tunneling Tax (${tax}%)` : ''}
                </div>
                <div
                  className="bg-teal flex items-center justify-center text-[11px] font-mono font-bold text-white transition-all"
                  style={{ width: `${freeBandwidth}%` }}
                >
                  {freeBandwidth > 18 ? `Executive Bandwidth (${freeBandwidth}%)` : ''}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'public-goods-decay':
      default: {
        const mult = values.multiplier ?? 1.8;
        const sanction = values.punishmentCost ?? 25;
        const initCoop = values.initialCoop ?? 68;

        const pts: string[] = [];
        let finalRoundCoop = initCoop;
        for (let r = 1; r <= 10; r++) {
          const drift = (sanction - 42) * 0.14 + (mult - 1.8) * 3.5;
          finalRoundCoop = Math.max(4, Math.min(98, Math.round(initCoop + drift * (r - 1))));
          pts.push(`${45 + (r - 1) * 44},${155 - finalRoundCoop * 1.3}`);
        }

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>10-ROUND PUBLIC GOODS COOPERATION TRAJECTORY</span>
                <span className={finalRoundCoop >= initCoop ? 'text-teal font-bold' : 'text-crimson font-bold'}>
                  Round 10 Cooperation: {finalRoundCoop}%
                </span>
              </div>
              <svg viewBox="0 0 500 175" className="w-full h-44">
                <line x1="40" y1="155" x2="460" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                <line x1="40" y1="20" x2="40" y2="155" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke="var(--accent-teal)" strokeWidth="3" points={pts.join(' ')} />
              </svg>
            </div>
          </div>
        );
      }

      case 'risk-elicitation-matrix': {
        const amb = values.ambiguityAversion ?? 60;
        const hot = values.hotAffectiveState ?? 70;
        const baseR = values.riskTolerance ?? 65;

        const intendedPct = baseR;
        const censoredBART = Math.max(12, Math.round(baseR * (1 - amb * 0.0025) - Math.max(0, baseR - 55) * 0.45));
        const hotBoosted = Math.min(96, Math.round(baseR * 0.7 + hot * 0.28));
        const coldPlan = Math.max(15, Math.round(baseR * 0.78 - amb * 0.12));

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5 space-y-4">
              <div className="flex justify-between text-xs font-mono text-secondary">
                <span>ELICITATION PARADIGM COMPARISON</span>
                <span className="text-brand font-bold">Hot − Cold Gap: +{hotBoosted - coldPlan}%</span>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: 'BRET / Auto-BART (Uncensored Intended)', val: intendedPct, color: 'bg-teal' },
                  { label: 'Manual BART (Burst-Censored Observed)', val: censoredBART, color: 'bg-amber' },
                  { label: 'CCT-Hot (Affective Sequential Mode)', val: hotBoosted, color: 'bg-crimson' },
                  { label: 'CCT-Cold / CGT (Deliberative Planning)', val: coldPlan, color: 'bg-brand' }
                ].map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-ink">{row.label}</span>
                      <span className="font-bold text-ink">{row.val}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-elevated rounded-full overflow-hidden border border-hairline">
                      <div className={`h-full ${row.color} transition-all`} style={{ width: `${row.val}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      case 'igt-learning-curve': {
        const pun = values.punishmentSensitivity ?? 70;
        const lr = values.learningRate ?? 65;
        const imp = values.rewardImpulsivity ?? 40;

        const blockScores: number[] = [];
        for (let b = 1; b <= 5; b++) {
          const learnSignal = ((pun * 0.55 + lr * 0.45) - imp * 0.75) * (b - 1) * 0.12;
          const score = Math.max(-18, Math.min(20, Math.round(-6 + learnSignal)));
          blockScores.push(score);
        }

        const pts = blockScores.map((s, idx) => `${60 + idx * 95},${85 - s * 3.2}`).join(' ');
        const finalNet = blockScores[4];

        return (
          <div className="space-y-4">
            <div className="bg-canvas border border-hairline rounded-xl p-5">
              <div className="flex justify-between text-xs font-mono text-secondary mb-2">
                <span>5-BLOCK IOWA GAMBLING TASK LEARNING CURVE (C+D) − (A+B)</span>
                <span className={finalNet >= 0 ? 'text-teal font-bold' : 'text-crimson font-bold'}>
                  Block 5 Net Score: {finalNet >= 0 ? `+${finalNet}` : finalNet}
                </span>
              </div>
              <svg viewBox="0 0 500 170" className="w-full h-44">
                <line x1="40" y1="85" x2="465" y2="85" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="40" y1="18" x2="40" y2="150" stroke="var(--border-strong)" strokeWidth="1.5" />
                <polyline fill="none" stroke={finalNet >= 0 ? 'var(--accent-teal)' : 'var(--accent-crimson)'} strokeWidth="3" points={pts} />
                {blockScores.map((s, idx) => (
                  <g key={idx}>
                    <circle cx={60 + idx * 95} cy={85 - s * 3.2} r="5" fill="var(--accent-primary)" />
                    <text x={60 + idx * 95} y="164" textAnchor="middle" className="fill-secondary text-[10px] font-mono">B{idx + 1}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="card-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-hairline">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand/15 border border-brand/30 flex items-center justify-center text-brand">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-brand font-semibold">
                Interactive Mathematical & Behavioral Workbench
              </span>
              <h3 className="text-xl font-display text-ink">{sandbox.title}</h3>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs font-mono text-secondary hover:text-ink px-3 py-2 rounded-lg bg-elevated hover:bg-canvas border border-hairline transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Parameters
          </button>
        </div>

        <p className="text-secondary text-sm mb-3 leading-relaxed">{sandbox.subtitle}</p>
        <p className="text-xs text-brand bg-brand/5 border border-brand/20 rounded-lg p-3 mb-6 leading-relaxed">{sandbox.explanationText}</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Parameter Sliders */}
          <div className="lg:col-span-5 space-y-4 bg-canvas p-5 rounded-xl border border-hairline">
            <div className="flex items-center gap-2 text-xs font-mono text-secondary uppercase tracking-wider mb-1">
              <Activity className="w-3.5 h-3.5 text-brand" />
              <span>Model Variables ({sandbox.parameters.length})</span>
            </div>
            {sandbox.parameters.map((param: SandboxParameter) => (
              <div key={param.id} className="space-y-1.5 pt-2 first:pt-0">
                <div className="flex justify-between items-center text-sm">
                  <label className="font-medium text-ink">{param.name} <span className="font-mono text-muted text-xs">({param.symbol})</span></label>
                  <span className="font-mono text-xs text-brand font-bold bg-brand/10 px-2.5 py-0.5 rounded-md border border-brand/25">
                    {rawValues[param.id]}{param.unit && param.unit !== '%' ? '' : param.unit ?? ''}
                  </span>
                </div>
                <input
                  type="range"
                  min={param.min}
                  max={param.max}
                  step={param.step}
                  value={rawValues[param.id] ?? param.defaultValue}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      [param.id]: parseFloat(e.target.value)
                    }))
                  }
                />
                <div className="flex justify-between text-[10px] font-mono text-muted">
                  <span>Min: {param.min}</span>
                  <span>Max: {param.max}</span>
                </div>
                <p className="text-xs text-secondary leading-snug">{param.description}</p>
              </div>
            ))}
          </div>

          {/* Live Reactive Visualization */}
          <div className="lg:col-span-7">
            {renderVisualization()}
            <div className="mt-4 p-3.5 rounded-xl bg-elevated border border-hairline flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-brand shrink-0 mt-0.5" />
              <p className="text-xs text-secondary leading-relaxed">
                <strong className="text-ink">Live Sensitivity Tip:</strong> Drag any parameter slider on the left to observe how the{' '}
                <span className="text-brand font-medium">{theory.shortTitle}</span> model updates curves, thresholds, and predictions in real time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
