import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Play,
  RotateCcw,
  Users,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Sliders,
  CheckCircle2,
  Layers
} from 'lucide-react';

interface BehavioralModule {
  id: string;
  name: string;
  theoryRef: string;
  category: 'Psychology' | 'Choice Architecture' | 'Pricing & Risk' | 'Habit & Social';
  description: string;
  conversionImpact: number;
  retentionImpact: number;
  ethicalDelta: number;
  dissonanceDelta: number;
}

const MODULES: BehavioralModule[] = [
  {
    id: 'tpb-pbc',
    name: 'Frictionless Onboarding (High PBC)',
    theoryRef: 'Theory of Planned Behavior (Ajzen)',
    category: 'Psychology',
    description: 'Eliminate form fields and provide 1-click setup to maximize Perceived Behavioral Control.',
    conversionImpact: 18,
    retentionImpact: 12,
    ethicalDelta: 10,
    dissonanceDelta: -12
  },
  {
    id: 'sdt-autonomy',
    name: 'Autonomous Goal Customization',
    theoryRef: 'Self-Determination Theory (Deci & Ryan)',
    category: 'Psychology',
    description: 'Let users choose their own learning pace and personal milestone path instead of rigid quotas.',
    conversionImpact: 9,
    retentionImpact: 26,
    ethicalDelta: 15,
    dissonanceDelta: -15
  },
  {
    id: 'default-opt-out',
    name: 'Smart Default Opt-Out Enrollment',
    theoryRef: 'Nudge Theory (Thaler & Sunstein)',
    category: 'Choice Architecture',
    description: 'Pre-select the recommended savings or sustainability plan while keeping 1-click opt-out transparent.',
    conversionImpact: 24,
    retentionImpact: 14,
    ethicalDelta: 4,
    dissonanceDelta: 4
  },
  {
    id: 'decoy-tier',
    name: 'Asymmetric Decoy Pricing Tier',
    theoryRef: 'Asymmetric Dominance (Huber, Payne & Puto)',
    category: 'Pricing & Risk',
    description: 'Introduce a medium tier priced close to the Pro tier to make the Pro tier look like an obvious bargain.',
    conversionImpact: 16,
    retentionImpact: -2,
    ethicalDelta: -6,
    dissonanceDelta: 8
  },
  {
    id: 'ikea-co-creation',
    name: 'Co-Creation & Profile Assembly',
    theoryRef: 'IKEA & Endowment Effect (Norton & Ariely)',
    category: 'Psychology',
    description: 'Have users assemble their custom dashboard early so psychological ownership increases valuation.',
    conversionImpact: 8,
    retentionImpact: 22,
    ethicalDelta: 8,
    dissonanceDelta: -6
  },
  {
    id: 'social-norm-proof',
    name: 'Dynamic Peer Descriptive Norms',
    theoryRef: 'Cialdini Social Proof & Bandura SCT',
    category: 'Habit & Social',
    description: 'Display verified statistics of similar peers in the same cohort completing the target action.',
    conversionImpact: 14,
    retentionImpact: 11,
    ethicalDelta: 6,
    dissonanceDelta: -4
  },
  {
    id: 'variable-reward-loop',
    name: 'Variable-Ratio Mystery Streak',
    theoryRef: 'Operant Conditioning (B.F. Skinner)',
    category: 'Habit & Social',
    description: 'Deliver unpredictable bonus rewards upon completing daily tasks to spike dopamine anticipation.',
    conversionImpact: 11,
    retentionImpact: 15,
    ethicalDelta: -14,
    dissonanceDelta: 14
  },
  {
    id: 'fopl-dual-label',
    name: 'Dual Nutri-Score & Eco-Score FoPL',
    theoryRef: 'Consumer Information & Visual Attention Science',
    category: 'Choice Architecture',
    description: 'Display color-coded A–E nutritional and environmental badges at point of decision.',
    conversionImpact: 15,
    retentionImpact: 16,
    ethicalDelta: 14,
    dissonanceDelta: -10
  },
  {
    id: 'familiar-carrier-nudge',
    name: 'Indulgent Framing & Familiar Protein Carriers',
    theoryRef: 'Food Neophobia & Digital Choice Architecture',
    category: 'Psychology',
    description: 'Present novel sustainable ingredients inside trusted culinary dishes with appetizing sensory copy.',
    conversionImpact: 17,
    retentionImpact: 20,
    ethicalDelta: 12,
    dissonanceDelta: -14
  },
  {
    id: 'loss-aversion-frame',
    name: 'Fake Scarcity & Loss Countdown',
    theoryRef: 'Prospect Theory / Scarcity Dark Pattern',
    category: 'Pricing & Risk',
    description: 'Show a high-pressure countdown timer warning users they will lose their discount in 3 minutes.',
    conversionImpact: 19,
    retentionImpact: -24,
    ethicalDelta: -32,
    dissonanceDelta: 34
  }
];

interface ScenarioPreset {
  id: string;
  title: string;
  domain: string;
  baseConversion: number;
  baseRetention: number;
  description: string;
  recommendedModules: string[];
}

const SCENARIOS: ScenarioPreset[] = [
  {
    id: 'sustainable-diet-transition',
    title: 'Sustainable & Healthy Diet Transition (Big Data + Food Environments)',
    domain: 'Agri-Food & Consumer Science',
    baseConversion: 20,
    baseRetention: 34,
    description: 'Shift consumers from high-carbon habits toward Mediterranean & plant-forward diets using FoPL badges, familiar carriers, and digital norms.',
    recommendedModules: ['fopl-dual-label', 'familiar-carrier-nudge', 'tpb-pbc', 'social-norm-proof']
  },
  {
    id: 'fintech-save',
    title: 'Youth Micro-Savings & Pension App',
    domain: 'Behavioral Finance',
    baseConversion: 22,
    baseRetention: 35,
    description: 'Help university students overcome Present Bias (β-δ) and build an emergency savings buffer.',
    recommendedModules: ['tpb-pbc', 'sdt-autonomy', 'default-opt-out', 'ikea-co-creation']
  },
  {
    id: 'eco-commute',
    title: 'Sustainable Campus & Green Transit Challenge',
    domain: 'Public Policy & Sustainability',
    baseConversion: 18,
    baseRetention: 30,
    description: 'Shift commuters from solo driving to cycling and transit using norms, control, and habit prompts.',
    recommendedModules: ['tpb-pbc', 'social-norm-proof', 'sdt-autonomy']
  },
  {
    id: 'saas-checkout',
    title: 'EdTech Subscription & Pricing Page',
    domain: 'Consumer Product & Pricing',
    baseConversion: 26,
    baseRetention: 42,
    description: 'Design a 3-tier subscription page that maximizes conversions without triggering post-purchase buyer remorse.',
    recommendedModules: ['decoy-tier', 'ikea-co-creation', 'tpb-pbc']
  }
];

export const CustomScenarioBuilder: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioPreset>(SCENARIOS[0]);
  const [activeModules, setActiveModules] = useState<string[]>(SCENARIOS[0].recommendedModules);
  const [audienceSkepticism, setAudienceSkepticism] = useState<number>(40);
  const [cognitiveLoad, setCognitiveLoad] = useState<number>(35);
  const [simSeed, setSimSeed] = useState<number>(1);

  const toggleModule = (id: string) => {
    setActiveModules((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleScenarioChange = (scenario: ScenarioPreset) => {
    setSelectedScenario(scenario);
    setActiveModules(scenario.recommendedModules);
  };

  const handleLoadEthicalPreset = () => {
    setActiveModules(['tpb-pbc', 'sdt-autonomy', 'default-opt-out', 'ikea-co-creation', 'social-norm-proof']);
  };

  const handleReset = () => {
    setActiveModules([]);
    setAudienceSkepticism(40);
    setCognitiveLoad(35);
  };

  const metrics = useMemo(() => {
    const chosen = MODULES.filter((m) => activeModules.includes(m.id));
    const rawConv = chosen.reduce((acc, m) => acc + m.conversionImpact, selectedScenario.baseConversion);
    const rawRet = chosen.reduce((acc, m) => acc + m.retentionImpact, selectedScenario.baseRetention);
    const rawEth = chosen.reduce((acc, m) => acc + m.ethicalDelta, 75);
    const rawDiss = chosen.reduce((acc, m) => acc + m.dissonanceDelta, 25);

    const loadPenalty = (cognitiveLoad - 30) * 0.22;
    const skepPenalty = (audienceSkepticism - 30) * 0.25;

    const conversion = Math.max(5, Math.min(98, Math.round(rawConv - loadPenalty - skepPenalty * 0.4)));
    const retention = Math.max(5, Math.min(98, Math.round(rawRet - skepPenalty * 0.6 - Math.max(0, rawDiss - 45) * 0.4)));
    const ethicalScore = Math.max(10, Math.min(100, Math.round(rawEth)));
    const dissonanceRisk = Math.max(5, Math.min(95, Math.round(rawDiss + skepPenalty * 0.35 + loadPenalty * 0.3)));

    return { conversion, retention, ethicalScore, dissonanceRisk };
  }, [activeModules, selectedScenario, audienceSkepticism, cognitiveLoad]);

  // Generate 100 deterministic virtual consumer agents for the visual crowd matrix
  const agents = useMemo(() => {
    return Array.from({ length: 100 }, (_, idx) => {
      const pseudoRandom = ((idx * 37 + simSeed * 19) % 100);
      if (pseudoRandom < Math.round((metrics.conversion * metrics.retention) / 100)) {
        return 'loyal'; // Converted & retained long-term (Teal)
      }
      if (pseudoRandom < metrics.conversion) {
        return 'churned'; // Converted initially, churned due to dissonance/friction (Amber)
      }
      if (pseudoRandom > 100 - Math.round(metrics.dissonanceRisk * 0.35)) {
        return 'backlash'; // Reactance / Boycott (Crimson)
      }
      return 'neutral'; // Did not convert
    });
  }, [metrics, simSeed]);

  const loyalCount = agents.filter((a) => a === 'loyal').length;
  const churnedCount = agents.filter((a) => a === 'churned').length;
  const backlashCount = agents.filter((a) => a === 'backlash').length;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="card-surface p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/25 text-brand text-xs font-mono mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>BUILD YOUR OWN BEHAVIORAL ARCHITECTURE LAB</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-display text-ink tracking-tight">
              Custom Behavioral Intervention Architect
            </h1>
            <p className="text-secondary text-sm sm:text-base mt-2 leading-relaxed">
              Wire together psychological theories — from <strong className="text-ink">Planned Behavior (TPB)</strong> and{' '}
              <strong className="text-ink">Self-Determination (SDT)</strong> to <strong className="text-ink">Nudge Defaults</strong> and{' '}
              <strong className="text-ink">Decoy Pricing</strong> — and test your behavioral blueprint against a live 100-agent consumer cohort.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleLoadEthicalPreset}
              className="px-3.5 py-2 rounded-xl bg-teal/15 hover:bg-teal/25 text-teal border border-teal/30 text-xs font-mono font-semibold transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Load Gold-Standard Blueprint
            </button>
            <button
              onClick={handleReset}
              className="px-3.5 py-2 rounded-xl bg-elevated hover:bg-canvas text-secondary hover:text-ink border border-hairline text-xs font-mono transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear All
            </button>
          </div>
        </div>

        {/* Scenario Selector Pills */}
        <div className="mt-6 pt-5 border-t border-hairline">
          <div className="text-xs font-mono uppercase tracking-wider text-secondary mb-3">
            1. Select Target Mission Scenario:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SCENARIOS.map((scen) => {
              const active = scen.id === selectedScenario.id;
              return (
                <button
                  key={scen.id}
                  onClick={() => handleScenarioChange(scen)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    active
                      ? 'bg-elevated border-brand shadow-sm'
                      : 'bg-canvas border-hairline hover:border-strong'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-brand font-semibold">{scen.domain}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-brand" />}
                  </div>
                  <div className="font-display text-lg text-ink mt-1">{scen.title}</div>
                  <p className="text-xs text-secondary mt-1 line-clamp-2">{scen.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Workbench Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Behavioral Module Patchbay */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card-surface p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-brand" />
                <h2 className="text-xl font-display text-ink">
                  2. Toggle Behavioral Mechanisms ({activeModules.length} Active)
                </h2>
              </div>
              <span className="text-xs font-mono text-secondary">Click cards to wire into circuit</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MODULES.map((mod) => {
                const isSelected = activeModules.includes(mod.id);
                const isDarkPattern = mod.ethicalDelta < 0;
                return (
                  <button
                    key={mod.id}
                    onClick={() => toggleModule(mod.id)}
                    className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between ${
                      isSelected
                        ? isDarkPattern
                          ? 'bg-crimson/10 border-crimson text-ink'
                          : 'bg-brand/10 border-brand text-ink'
                        : 'bg-canvas border-hairline hover:border-strong text-secondary'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-surface border border-hairline text-secondary">
                          {mod.category}
                        </span>
                        <span
                          className={`text-[11px] font-mono font-bold ${
                            isSelected ? (isDarkPattern ? 'text-crimson' : 'text-brand') : 'text-muted'
                          }`}
                        >
                          {isSelected ? 'ACTIVE' : 'OFF'}
                        </span>
                      </div>
                      <h3 className="font-semibold text-sm text-ink">{mod.name}</h3>
                      <div className="text-[11px] font-mono text-brand mt-0.5">{mod.theoryRef}</div>
                      <p className="text-xs text-secondary mt-2 leading-relaxed">{mod.description}</p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-hairline flex items-center justify-between text-[11px] font-mono">
                      <span className="text-teal">Conv: +{mod.conversionImpact}%</span>
                      <span className={mod.retentionImpact >= 0 ? 'text-teal' : 'text-crimson'}>
                        Ret: {mod.retentionImpact >= 0 ? `+${mod.retentionImpact}%` : `${mod.retentionImpact}%`}
                      </span>
                      <span className={mod.ethicalDelta >= 0 ? 'text-secondary' : 'text-crimson'}>
                        Ethics: {mod.ethicalDelta >= 0 ? `+${mod.ethicalDelta}` : mod.ethicalDelta}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Environmental Stress Sliders */}
          <div className="card-surface p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-brand" />
              <h2 className="text-lg font-display text-ink">3. Audience Context & Scarcity Stressors</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div className="space-y-2 bg-canvas p-4 rounded-xl border border-hairline">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-ink font-medium">Audience Persuasion Skepticism</span>
                  <span className="text-brand font-bold">{audienceSkepticism}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={audienceSkepticism}
                  onChange={(e) => setAudienceSkepticism(Number(e.target.value))}
                />
                <p className="text-[11px] text-secondary">
                  High skepticism penalizes manipulative scarcity timers and triggers psychological reactance.
                </p>
              </div>

              <div className="space-y-2 bg-canvas p-4 rounded-xl border border-hairline">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-ink font-medium">Environmental Cognitive Load</span>
                  <span className="text-brand font-bold">{cognitiveLoad}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={cognitiveLoad}
                  onChange={(e) => setCognitiveLoad(Number(e.target.value))}
                />
                <p className="text-[11px] text-secondary">
                  Simulates busy, distracted users (System 1 dominance + Scarcity Bandwidth Tax).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live 100-Agent Crowd Telemetry */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card-surface p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-brand" />
                <h2 className="text-xl font-display text-ink">100-Agent Cohort Simulation</h2>
              </div>
              <button
                onClick={() => setSimSeed((s) => s + 1)}
                className="px-3 py-1.5 rounded-lg bg-brand text-white text-xs font-mono font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <Play className="w-3 h-3 fill-current" />
                Re-Sample Cohort
              </button>
            </div>

            {/* 4 Live KPI Readouts */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">INITIAL CONVERSION</div>
                <div className="text-2xl font-bold font-mono text-brand mt-1">{metrics.conversion}%</div>
              </div>
              <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">6-MONTH RETENTION</div>
                <div className="text-2xl font-bold font-mono text-teal mt-1">{metrics.retention}%</div>
              </div>
              <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">ETHICAL ALIGNMENT</div>
                <div
                  className={`text-2xl font-bold font-mono mt-1 ${
                    metrics.ethicalScore >= 65 ? 'text-teal' : 'text-crimson'
                  }`}
                >
                  {metrics.ethicalScore}/100
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-canvas border border-hairline">
                <div className="text-[11px] font-mono text-secondary">DISSONANCE & CHURN RISK</div>
                <div
                  className={`text-2xl font-bold font-mono mt-1 ${
                    metrics.dissonanceRisk > 50 ? 'text-crimson' : 'text-amber'
                  }`}
                >
                  {metrics.dissonanceRisk}%
                </div>
              </div>
            </div>

            {/* 10x10 Agent Grid */}
            <div className="p-4 rounded-xl bg-canvas border border-hairline">
              <div className="flex items-center justify-between text-xs font-mono text-secondary mb-3">
                <span>LIVE AGENT COHORT (N = 100)</span>
                <span>Loyal: {loyalCount} | Churned: {churnedCount} | Reactance: {backlashCount}</span>
              </div>
              <div className="max-w-sm mx-auto grid grid-cols-10 gap-1.5 py-2">
                {agents.map((status, index) => (
                  <motion.div
                    key={`${index}-${status}-${simSeed}`}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.004 }}
                    className={`w-full aspect-square rounded-md border ${
                      status === 'loyal'
                        ? 'bg-teal border-teal/50'
                        : status === 'churned'
                        ? 'bg-amber border-amber/50'
                        : status === 'backlash'
                        ? 'bg-crimson border-crimson/50'
                        : 'bg-elevated border-hairline'
                    }`}
                    title={`Agent #${index + 1}: ${status.toUpperCase()}`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-secondary mt-3 pt-3 border-t border-hairline">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-teal inline-block" /> Loyal Habit ({loyalCount}%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber inline-block" /> Short-Term Only ({churnedCount}%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-crimson inline-block" /> Backlash ({backlashCount}%)
                </span>
              </div>
            </div>

            {/* Diagnostic Verdict */}
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                metrics.ethicalScore >= 65
                  ? 'bg-teal/10 border-teal/30 text-ink'
                  : 'bg-crimson/10 border-crimson/30 text-ink'
              }`}
            >
              {metrics.ethicalScore >= 65 ? (
                <ShieldCheck className="w-5 h-5 text-teal shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
              )}
              <div className="text-xs leading-relaxed">
                <div className="font-mono font-bold uppercase mb-1">
                  {metrics.ethicalScore >= 65
                    ? 'Sustainable Libertarian Paternalism Blueprint'
                    : 'Warning: High Cognitive Dissonance & Dark Pattern Backlash'}
                </div>
                <p className="text-secondary">
                  {metrics.ethicalScore >= 65
                    ? 'Your combination of Perceived Behavioral Control (TPB), Intrinsic Autonomy (SDT), and transparent defaults builds durable habits with low post-decision regret.'
                    : 'While aggressive scarcity and variable rewards inflate day-1 clicks, they crowd out intrinsic motivation and trigger severe churn once System 2 deliberates.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
