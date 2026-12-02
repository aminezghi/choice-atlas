export type TheoryCategory = 
  | 'food-sustainability'
  | 'motivation-intention'
  | 'persuasion-learning'
  | 'habit-adoption'
  | 'risk-value'
  | 'heuristics-nudges'
  | 'time-social';

export interface CategoryInfo {
  id: TheoryCategory;
  name: string;
  discipline: string;
  description: string;
  iconName: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  scenario?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTaught: string;
}

export interface CaseStudy {
  brandOrContext: string;
  headline: string;
  problemSummary: string;
  behavioralMechanism: string;
  experimentSetup: string;
  empiricalData: {
    labelA: string;
    valueA: string | number;
    labelB: string;
    valueB: string | number;
    metricDescription: string;
  };
  ethicalTakeaway: string;
  interactiveComparison?: {
    optionA: { title: string; subtitle: string; tag: string };
    optionB: { title: string; subtitle: string; tag: string };
    question: string;
    answerExplanation: string;
  };
}

export interface SandboxParameter {
  id: string;
  name: string;
  symbol: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  description: string;
  unit?: string;
}

export type SandboxVisualType =
  | 'tpb-structural-flow'
  | 'sdt-motivation-continuum'
  | 'maslow-pyramid-allocator'
  | 'vroom-expectancy-engine'
  | 'regulatory-focus-matrix'
  | 'cognitive-dissonance-scale'
  | 'elm-persuasion-routes'
  | 'bandura-triadic-loop'
  | 'skinner-variable-ratio'
  | 'cialdini-radar-principles'
  | 'rogers-diffusion-curve'
  | 'stages-of-change-spiral'
  | 'fogg-action-curve'
  | 'prospect-curve'
  | 'mental-budget'
  | 'framing-shifts'
  | 'endowment-gap'
  | 'peak-end-timeline'
  | 'dual-process-race'
  | 'decoy-scatter'
  | 'anchoring-distribution'
  | 'choice-jam-curve'
  | 'nudge-default-funnel'
  | 'zero-price-gap'
  | 'discounting-curves'
  | 'construal-distance-plane'
  | 'scarcity-bandwidth'
  | 'public-goods-decay'
  | 'big-data-diet-radar'
  | 'fopl-label-simulator'
  | 'neophobia-acceptance-curve'
  | 'canteen-nudge-simulator'
  | 'dce-wtp-conjoint'
  | 'pdo-origin-valuation'
  | 'risk-elicitation-matrix'
  | 'igt-learning-curve';

export interface SandboxConfig {
  title: string;
  subtitle: string;
  parameters: SandboxParameter[];
  type: SandboxVisualType;
  explanationText: string;
}

export interface ExperimentStep {
  id: string;
  prompt: string;
  contextText?: string;
  type: 'binary-gamble' | 'slider-estimate' | 'product-choice' | 'multi-option';
  options?: {
    id: string;
    label: string;
    detail?: string;
    badge?: string;
    isBiased?: boolean;
    isRational?: boolean;
  }[];
  sliderConfig?: {
    min: number;
    max: number;
    step: number;
    defaultVal: number;
    unit: string;
    anchorPrompt?: string;
  };
}

export interface ExperimentDef {
  title: string;
  hypothesis: string;
  steps: ExperimentStep[];
  calculateResult: (answers: Record<string, any>) => {
    userClassification: string;
    metricName: string;
    userMetric: string | number;
    rationalBenchmark: string | number;
    empiricalHumanBenchmark: string | number;
    verdict: string;
    psychologicalAnalysis: string;
  };
}

export interface ScientistDebate {
  scientistA: { name: string; affiliation: string; stance: string };
  scientistB: { name: string; affiliation: string; stance: string };
  coreDebateQuestion: string;
  empiricalConsensus: string;
}

export interface TheoryModule {
  id: string;
  title: string;
  shortTitle: string;
  category: TheoryCategory;
  pioneers: string[];
  year: number;
  tagline: string;
  coreEquation?: string;
  coreEquationExplanation?: string;
  homoEconomicusView: string;
  humanRealityView: string;
  keyConcepts: string[];
  experiment: ExperimentDef;
  caseStudy: CaseStudy;
  sandbox: SandboxConfig;
  quiz: QuizQuestion[];
  scientistDebate?: ScientistDebate;
  developerTakeaway?: string;
}

export interface DarkPatternItem {
  id: string;
  name: string;
  category: 'urgency' | 'scarcity' | 'social-proof' | 'obstruction' | 'sneaking' | 'confirm-shaming' | 'decoy';
  biasExploited: string;
  academicTheory: string;
  description: string;
  whyItWorks: string;
  realWorldExample: string;
  impactMetric: string;
  ethicalAlternative: string;
}
