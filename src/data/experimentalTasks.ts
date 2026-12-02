export type TaskProbabilityType = 'Ambiguous' | 'Explicit' | 'Mixed' | 'Certain';

export type TaskEngineId =
  | 'bart-family'
  | 'bret'
  | 'igt'
  | 'cgt'
  | 'cct'
  | 'devils-task'
  | 'gdt'
  | 'ddt';

export type BartVariantId =
  | 'bart'
  | 'auto-bart'
  | 'bart-y'
  | 'loss-bart'
  | 'known-bart'
  | 'belt';

export interface ExperimentalTaskSpec {
  id: string;
  name: string;
  acronym: string;
  mechanics: string;
  probabilityType: TaskProbabilityType;
  probabilityDetail: string;
  primaryConstruct: string;
  distinguishingFeature: string;
  keyMetric: string;
  engine: TaskEngineId;
  bartVariant?: BartVariantId;
}

export const EXPERIMENTAL_TASKS: ExperimentalTaskSpec[] = [
  {
    id: 'bart',
    name: 'Balloon Analogue Risk Task',
    acronym: 'BART',
    mechanics: 'Pump virtual balloons to earn money per pump; cash out before it pops.',
    probabilityType: 'Ambiguous',
    probabilityDetail: 'Hidden stochastic burst threshold across trials.',
    primaryConstruct: 'Real-world risk-taking propensity under uncertainty',
    distinguishingFeature: 'Popped trials censor/truncate intended pump counts (scored via Adjusted Mean Pumps on unpopped trials).',
    keyMetric: 'Adjusted Mean Pumps (unpopped trials)',
    engine: 'bart-family',
    bartVariant: 'bart'
  },
  {
    id: 'auto-bart',
    name: 'Automatic BART',
    acronym: 'Auto-BART',
    mechanics: 'Type or set the target number of pumps at the start of each trial rather than clicking manually.',
    probabilityType: 'Ambiguous',
    probabilityDetail: 'Hidden threshold, but intended pump count is observed even if popped.',
    primaryConstruct: 'Deliberate risk planning',
    distinguishingFeature: 'Eliminates button-mashing fatigue, motor impulsivity, and censoring of intended pumps.',
    keyMetric: 'Target Intended Pumps',
    engine: 'bart-family',
    bartVariant: 'auto-bart'
  },
  {
    id: 'bart-y',
    name: 'BART-Youth',
    acronym: 'BART-Y',
    mechanics: 'Same pumping mechanics as BART, but points fill a visual prize meter instead of earning cash.',
    probabilityType: 'Ambiguous',
    probabilityDetail: 'Hidden thresholds with age-appropriate visual feedback.',
    primaryConstruct: 'Adolescent and child risk-taking',
    distinguishingFeature: 'Uses real-world prize tiers (Small / Medium / Large / Grand) suited for developmental cohorts.',
    keyMetric: 'Adjusted Pumps & Prize Tier',
    engine: 'bart-family',
    bartVariant: 'bart-y'
  },
  {
    id: 'loss-bart',
    name: 'Loss-Framed BART',
    acronym: 'Loss-BART',
    mechanics: 'Start with a full trial bank and forfeit small amounts per pump, risking the remainder on a pop.',
    probabilityType: 'Ambiguous',
    probabilityDetail: 'Hidden explosion threshold inside the domain of losses.',
    primaryConstruct: 'Loss aversion vs. risk-seeking',
    distinguishingFeature: 'Measures how risk propensity shifts when trying to minimize losses rather than chasing gains.',
    keyMetric: 'Loss-Domain Adjusted Pumps',
    engine: 'bart-family',
    bartVariant: 'loss-bart'
  },
  {
    id: 'known-bart',
    name: 'Known-Probability BART',
    acronym: 'Known-BART',
    mechanics: 'Pump balloons while seeing the exact mathematical conditional explosion odds on screen.',
    probabilityType: 'Explicit',
    probabilityDetail: 'Displayed conditional pop probability & expected value per pump.',
    primaryConstruct: 'Risk-taking under known probabilities',
    distinguishingFeature: 'Removes the trial-and-error learning curve and ambiguity of the standard BART.',
    keyMetric: 'Deviation from Optimal EV Stop',
    engine: 'bart-family',
    bartVariant: 'known-bart'
  },
  {
    id: 'belt',
    name: 'Balloon Emotional Learning Task',
    acronym: 'BELT',
    mechanics: 'Pump three colored balloons: two have fixed breaking points (low vs. high), and one is variable.',
    probabilityType: 'Mixed',
    probabilityDetail: 'Fixed predictable colors vs. variable unpredictable color.',
    primaryConstruct: 'Associative learning & feedback sensitivity',
    distinguishingFeature: 'Separates adaptive environmental learning across cues from pure baseline impulsivity.',
    keyMetric: 'Color-Specific Pump Adaptation',
    engine: 'bart-family',
    bartVariant: 'belt'
  },
  {
    id: 'bret',
    name: 'Bomb Risk Elicitation Task',
    acronym: 'BRET',
    mechanics: 'Collect boxes from a 10×10 grid (99 contain money, 1 hides a time bomb); stop anytime.',
    probabilityType: 'Explicit',
    probabilityDetail: 'Uniform 1-in-100 bomb placement across 100 boxes.',
    primaryConstruct: 'Economic risk aversion / risk seeking',
    distinguishingFeature: 'Bomb location is revealed only after stopping, completely preventing data truncation.',
    keyMetric: 'Boxes Collected (k) & CRRA r',
    engine: 'bret'
  },
  {
    id: 'igt',
    name: 'Iowa Gambling Task',
    acronym: 'IGT',
    mechanics: 'Draw cards sequentially from 4 decks (A, B, C, D) with asymmetric reward/punishment schedules.',
    probabilityType: 'Ambiguous',
    probabilityDetail: 'Payoff & penalty schedules are opaque and must be learned experientially.',
    primaryConstruct: 'Affective decision-making & reversal learning',
    distinguishingFeature: 'Tests somatic-marker ability to shift away from high-reward, net-losing decks (A/B) toward safe decks (C/D).',
    keyMetric: 'Net Score (C + D) − (A + B)',
    engine: 'igt'
  },
  {
    id: 'cgt',
    name: 'Cambridge Gambling Task',
    acronym: 'CGT',
    mechanics: 'Bet a percentage of points on whether a token is hidden under a red or blue box.',
    probabilityType: 'Explicit',
    probabilityDetail: 'Exact visible box ratios (e.g., 9:1 down to 6:4) on every trial.',
    primaryConstruct: 'Risk adjustment & deliberation',
    distinguishingFeature: 'Zero inter-trial learning component; evaluates pure probability weighting and stake calibration.',
    keyMetric: 'Quality (%) & Risk Adjustment',
    engine: 'cgt'
  },
  {
    id: 'cct',
    name: 'Columbia Card Task',
    acronym: 'CCT',
    mechanics: 'Flip cards from a 32-card grid to earn points while avoiding hidden "loss cards."',
    probabilityType: 'Explicit',
    probabilityDetail: 'Explicit loss-card count, gain per card, and penalty displayed on screen.',
    primaryConstruct: '"Hot" (affective) vs. "Cold" (deliberative) risk',
    distinguishingFeature: 'Provides both Hot (card-by-card feedback) and Cold (upfront count) modes to isolate emotional vs. analytical risk.',
    keyMetric: 'Hot vs. Cold Mean Cards Turned',
    engine: 'cct'
  },
  {
    id: 'devils-task',
    name: "Devil's Task (Slovic Risk Task)",
    acronym: "Devil's Task",
    mechanics: 'Open up to 10 discrete boxes (9 hold cash rewards, 1 holds a "devil" that wipes out trial earnings).',
    probabilityType: 'Explicit',
    probabilityDetail: 'Explicit 1-in-10 hazard with rising conditional hazard 1/(10 − k).',
    primaryConstruct: 'Sequential risk tolerance',
    distinguishingFeature: 'Uses discrete, visible physical/symbolic containers rather than continuous balloon inflation.',
    keyMetric: 'Boxes Opened & Conditional Risk',
    engine: 'devils-task'
  },
  {
    id: 'gdt',
    name: 'Game of Dice Task',
    acronym: 'GDT',
    mechanics: 'Bet on single die numbers (high risk/high reward) or multi-number combinations (low risk).',
    probabilityType: 'Explicit',
    probabilityDetail: 'Static mathematical die probabilities (1/6, 2/6, 3/6, 4/6) across all trials.',
    primaryConstruct: 'Executive risk processing',
    distinguishingFeature: 'Rules and odds stay static across all trials, testing pure executive strategic planning.',
    keyMetric: 'Net Executive Score (Safe − Risky)',
    engine: 'gdt'
  },
  {
    id: 'ddt',
    name: 'Delay Discounting Task',
    acronym: 'DDT',
    mechanics: 'Choose between a smaller immediate reward today and a larger guaranteed reward after a delay.',
    probabilityType: 'Certain',
    probabilityDetail: 'No probabilistic risk (outcomes are 100% certain across time horizons).',
    primaryConstruct: 'Temporal impulsivity & delay of gratification',
    distinguishingFeature: 'Isolates inability to delay gratification over time rather than probabilistic danger.',
    keyMetric: 'Hyperbolic Discount Parameter (k)',
    engine: 'ddt'
  }
];
