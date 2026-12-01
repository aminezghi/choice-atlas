import { TheoryModule } from '../../types';

export const HEURISTICS_NUDGES_THEORIES: TheoryModule[] = [
  {
    id: 'dual-process-theory',
    title: 'Dual-Process Theory (System 1 vs. System 2)',
    shortTitle: 'System 1 vs. System 2',
    category: 'heuristics-nudges',
    pioneers: ['Daniel Kahneman', 'Shane Frederick', 'Keith Stanovich'],
    year: 2002,
    tagline: 'Human cognition is a relay between System 1 (fast, automatic, emotional intuition) and System 2 (slow, effortful, lazy logical deliberation).',
    coreEquation: 'Final Judgment = System 1 Impulse + I(System 2 Override | Cognitive Load, Alertness)',
    coreEquationExplanation: 'System 1 generates continuous intuitive impressions with zero effort; System 2 normally rubber-stamps System 1 unless triggered by cognitive disfluency or explicit analytical monitoring.',
    homoEconomicusView: 'All economic decisions are executed by a single, tireless, error-free analytical engine (100% System 2).',
    humanRealityView: 'System 2 consumes massive glucose/metabolic energy and is chronically lazy! On Shane Frederick’s (2005) 3-question "Cognitive Reflection Test" (Bat & Ball = $1.10), over 50% of Harvard, Princeton, and MIT students blurt out the intuitive System 1 wrong answer ($0.10) instead of checking the algebra ($0.05)!',
    keyConcepts: [
      'System 1 (Fast, automatic, associative, emotional, WYSIATI: What You See Is All There Is)',
      'System 2 (Slow, serial, effortful, rule-governed, easily depleted by fatigue or distraction)',
      'Cognitive Reflection Test (CRT: Bat & Ball problem measuring System 2 override)',
      'Cognitive Fluency vs. Disfluency (Clean fonts lull System 2 to sleep; slight friction wakes it up)'
    ],
    scientistDebate: {
      scientistA: { name: 'Daniel Kahneman & Keith Stanovich', affiliation: 'Princeton & U. of Toronto', stance: 'System 1 heuristics are systematic sources of cognitive bias that require vigilant System 2 statistical monitoring.' },
      scientistB: { name: 'Gerd Gigerenzer', affiliation: 'Max Planck Institute', stance: 'Fast-and-Frugal Heuristics: In real-world uncertainty (where complex models overfit), gut intuition (System 1) frequently outperforms slow multi-variable calculation!' },
      coreDebateQuestion: 'Is System 1 a flawed bias generator or a brilliant evolutionary superpower?',
      empiricalConsensus: 'System 1 is unmatched at pattern recognition in high-validity environments (e.g., chess masters, veteran firefighters), but fails predictably on statistical probabilities and financial traps.'
    },
    developerTakeaway: 'For everyday consumer actions (checkout, navigation), design for System 1 fluency (zero mental math, instant visual hierarchy). For irreversible high-risk actions (deleting a production database, sending crypto), inject deliberate "Disfluency" (type the repo name) to wake up System 2!',
    experiment: {
      title: 'Shane Frederick’s Cognitive Reflection Test (CRT)',
      hypothesis: 'Your fast System 1 will immediately shout an intuitive answer that feels 100% right—unless your slow System 2 wakes up to check the math.',
      steps: [
        {
          id: 'crt_bat_ball',
          prompt: 'Question 1: A baseball bat and a ball cost $1.10 in total. The bat costs $1.00 MORE than the ball. How much does the ball cost?',
          contextText: 'Notice the first number that pops into your head!',
          type: 'product-choice',
          options: [
            { id: 'ten_cents', label: '$0.10 (10 cents)', detail: 'Fast System 1 intuitive answer', badge: 'System 1 Impulse', isBiased: true },
            { id: 'five_cents', label: '$0.05 (5 cents)', detail: 'Ball = $0.05, Bat = $1.05 → Difference is $1.00, Total is $1.10!', badge: 'System 2 Verified', isRational: true }
          ]
        },
        {
          id: 'crt_lily_pads',
          prompt: 'Question 2: In a lake, a patch of lily pads doubles in size every day. If it takes 48 days for the patch to cover the entire lake, how many days does it take to cover HALF the lake?',
          contextText: 'Resist linear division; think exponentially.',
          type: 'product-choice',
          options: [
            { id: 'day_24', label: '24 Days', detail: 'System 1 divides 48 ÷ 2 = 24', badge: 'System 1 Linear', isBiased: true },
            { id: 'day_47', label: '47 Days', detail: 'Since it doubles every day, the day before it is 100% full (Day 48) it must be 50% full (Day 47)!', badge: 'System 2 Exponential', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const q1 = answers['crt_bat_ball'] === 'five_cents' ? 1 : 0;
        const q2 = answers['crt_lily_pads'] === 'day_47' ? 1 : 0;
        const score = q1 + q2;

        return {
          userClassification: score === 2 ? 'High System 2 Cognitive Reflector' : 'Fast System 1 Intuitive Responder',
          metricName: 'Cognitive Reflection Score (CRT)',
          userMetric: `${score} / 2 System 2 Overrides`,
          rationalBenchmark: '2 / 2 Algebraic Verification',
          empiricalHumanBenchmark: 'Frederick (2005): Over 50% of Ivy League students missed at least one CRT question!',
          verdict: score === 2
            ? '2/2! Your System 2 caught the intuitive trap on both questions. In "$1.10", System 1 splits $1.00 and $0.10 automatically—only when System 2 checks ($1.10 − $0.10 = $1.00 bat, which is only $0.90 more than $0.10) do you catch the error!'
            : 'You experienced the sheer speed of System 1! "$0.10" and "24 days" leap into consciousness so effortlessly that lazy System 2 endorses them without checking.',
          psychologicalAnalysis: 'Frederick (2005) found that CRT scores strongly predict resistance to present bias and framing traps.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Supermarket Late-Night Impulse Aisles & GitHub "Danger Zone" Modals',
      headline: 'How Retailers Exploit System 1 Fatigue—and How Engineers Wake Up System 2',
      problemSummary: 'Why are candy bars and tabloids placed at the checkout register rather than the entrance of the supermarket?',
      behavioralMechanism: 'By the time a shopper reaches the checkout line after 45 minutes of comparing prices and nutrition labels, their System 2 executive willpower is depleted ("Ego Depletion" / Decision Fatigue). With System 2 exhausted, System 1 takes the wheel—craving immediate sugar and bright headlines. Conversely, GitHub’s repository deletion modal uses red borders and forces you to type `owner/repo-name` character-by-character—deliberately breaking System 1 muscle memory to wake up System 2!',
      experimentSetup: 'Danziger, Levav & Avnaim-Pessah (2011) studied 1,112 judicial parole board rulings across the day relative to meal breaks.',
      empiricalData: {
        labelA: 'Rulings Right After Morning/Lunch Break (Fresh System 2)',
        valueA: '65% favorable parole rulings',
        labelB: 'Rulings Right Before Meal Break (Depleted System 2)',
        valueB: 'Nearly 0% — defaulted to status-quo denial!',
        metricDescription: 'Cognitive fatigue forces decision-makers onto effortless System 1 status-quo defaults.'
      },
      ethicalTakeaway: 'Never ask users to sign complex financial contracts at the end of a long, exhausting 15-step form.',
      interactiveComparison: {
        optionA: { title: 'System 1 (Fast & Associative)', subtitle: 'Effortless, emotional, visual, gullible to framing, always on.', tag: '95% of Daily Clicks' },
        optionB: { title: 'System 2 (Slow & Analytical)', subtitle: 'Logical, statistical, skeptical, but lazy and easily tired.', tag: '5% of Daily Clicks' },
        question: 'What did Diemand-Yauman et al. (2011) discover when they printed the Cognitive Reflection Test in a slightly harder-to-read font?',
        answerExplanation: 'Accuracy jumped from 10% (in easy font) to 65% (in slightly disfluent font)! The slight reading friction signaled System 2 to wake up and scrutinize the problem.'
      }
    },
    sandbox: {
      title: 'System 1 vs. System 2 Cognitive Override Simulator',
      subtitle: 'Adjust Time Pressure, Cognitive Fatigue, and Visual Disfluency to see which system controls the final decision.',
      type: 'dual-process-race',
      parameters: [
        { id: 'timePressure', name: 'Countdown / Time Pressure', symbol: 'T_p', min: 0, max: 100, step: 5, defaultValue: 65, description: 'Urgency speed forcing rapid response', unit: '%' },
        { id: 'cognitiveLoad', name: 'Mental Fatigue / Multitasking Load', symbol: 'Load', min: 0, max: 100, step: 5, defaultValue: 60, description: 'Depletion of working memory and glucose', unit: '%' },
        { id: 'frictionAlert', name: 'Deliberate Friction / Disfluency', symbol: 'Alert', min: 0, max: 100, step: 5, defaultValue: 25, description: 'Confirmation step or warning waking up System 2', unit: '%' }
      ],
      explanationText: 'When Time Pressure and Mental Fatigue are high, System 1 wins the race automatically. Raise Deliberate Friction / Disfluency to wake up System 2 override!'
    },
    quiz: [
      {
        id: 'dp_q1',
        question: 'What does Kahneman’s acronym "WYSIATI" (the operating rule of System 1) stand for?',
        options: [
          'When You Shop, Always Try It.',
          'What You See Is All There Is (System 1 builds the most coherent story possible from the fragments currently in view, ignoring missing data and base rates).',
          'Why Your System Is Always Tired Inside.',
          'Wealth Yields Satisfaction In All Time Intervals.'
        ],
        correctIndex: 1,
        explanation: 'WYSIATI explains why System 1 jumps to confident conclusions from one-sided anecdotes without ever asking what evidence is missing.',
        conceptTaught: 'WYSIATI (What You See Is All There Is)'
      }
    ]
  },
  {
    id: 'decoy-effect',
    title: 'The Decoy Effect & Asymmetric Dominance',
    shortTitle: 'The Decoy Effect',
    category: 'heuristics-nudges',
    pioneers: ['Joel Huber', 'John Payne', 'Christopher Puto', 'Dan Ariely'],
    year: 1982,
    tagline: 'Adding a third "asymmetrically dominated" decoy option makes an expensive target option look like an undeniable bargain.',
    coreEquation: 'P(Target | {Competitor, Target, Decoy}) > P(Target | {Competitor, Target})',
    coreEquationExplanation: 'Violates the Independence of Irrelevant Alternatives (IIA) axiom: adding an option that nobody chooses cannot rationally flip preference ordering between the original two options.',
    homoEconomicusView: 'If you prefer a $59 Web subscription over a $125 Print+Web bundle, adding a useless $125 Print-Only option cannot make you suddenly prefer the $125 bundle.',
    humanRealityView: 'Humans hate hard trade-offs (Cheap Web vs. Expensive Print+Web). Adding the $125 Print-Only decoy creates an easy dominance victory: Print+Web ($125) completely crushes Print-Only ($125), shifting 84% of buyers to the $125 bundle!',
    keyConcepts: [
      'Asymmetric Dominance (Target dominates Decoy on all axes; Competitor does not)',
      'Violation of Independence of Irrelevant Alternatives (IIA / Regularity)',
      'The Compromise Effect (Simonson 1989: Extremeness aversion drives buyers to the middle tier)',
      'Phantom Decoys (Out-of-stock high-value items that boost adjacent target items)'
    ],
    scientistDebate: {
      scientistA: { name: 'Dan Ariely & Joel Huber', affiliation: 'Duke University', stance: 'The Decoy Effect is a robust context effect driven by comparative ease-of-justification in multi-attribute choice.' },
      scientistB: { name: 'Shane Frederick & Nathan Novemsky', affiliation: 'Yale SOM', stance: 'Decoy effects are strongest when attributes are presented numerically (prices, MBs, ounces) and weaker when attributes are purely sensory or qualitative.' },
      coreDebateQuestion: 'When does a decoy work best in product design?',
      empiricalConsensus: 'Decoys work most powerfully on quantitative pricing tables (SaaS tiers, storage sizes, popcorn ounces) where dominance can be spotted at a glance.'
    },
    developerTakeaway: 'On 3-tier pricing tables, highlight the Target tier and price the Decoy within 5–10% of the Target with visibly inferior limits—making the Target tier the effortless cognitive winner.',
    experiment: {
      title: 'Dan Ariely’s Economist Subscription Lab',
      hypothesis: 'An inferior Print-Only decoy at $125 shifts majority preference to the $125 Print+Web bundle.',
      steps: [
        {
          id: 'decoy_choice',
          prompt: 'Choose your annual subscription tier for The Economist:',
          contextText: 'Compare the three options as presented in Ariely’s MIT study.',
          type: 'product-choice',
          options: [
            { id: 'web_only', label: '1. Economist.com Web Subscription — $59', detail: 'Full online access to all articles and archives', badge: '$59 / yr' },
            { id: 'print_only', label: '2. Print Edition Only — $125 (Decoy)', detail: 'Weekly physical magazine only (no web access)', badge: '$125 / yr', isBiased: true },
            { id: 'bundle', label: '3. Print + Web All-Access Bundle — $125 (Target)', detail: 'Weekly physical magazine + full online access ("Web for free!")', badge: '$125 / yr', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['decoy_choice'];
        const pickedTarget = c === 'bundle';

        return {
          userClassification: pickedTarget ? 'Steered by Asymmetric Dominance' : 'Direct Utility Evaluator',
          metricName: 'Decoy Revenue Lift',
          userMetric: pickedTarget ? '$125 Bundle Selected (+43% Revenue Lift)' : '$59 Web Selected',
          rationalBenchmark: 'Choice should not change whether Option 2 exists or not',
          empiricalHumanBenchmark: 'With Decoy: 84% Bundle / 16% Web. Without Decoy: 32% Bundle / 68% Web!',
          verdict: pickedTarget
            ? 'You chose the $125 Print+Web Bundle—along with 84% of Ariely’s MIT students! When the useless $125 Print-Only option was removed, only 32% bought the bundle (68% bought the $59 Web plan)!'
            : 'You ignored the decoy comparison and chose based on your standalone need for digital access.',
          psychologicalAnalysis: 'Comparing $59 Web vs $125 Print+Web is mentally hard. Comparing $125 Print-Only vs $125 Print+Web is effortless—and the brain generalizes that local victory to the whole table.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Williams-Sonoma $275 Bread Maker & Apple iPhone Storage Tiers',
      headline: 'How a $429 Giant Bread Maker Nobody Bought Doubled Sales of the $275 Model',
      problemSummary: 'When Williams-Sonoma first introduced a $275 home bread maker, shoppers had no reference point and sales flopped.',
      behavioralMechanism: 'As analyzed by Itamar Simonson (Stanford), Williams-Sonoma introduced a second, bulkier bread maker next to it priced at $429. Almost nobody bought the $429 model—yet sales of the original $275 bread maker immediately DOUBLED! Between a $150 toaster and a $429 bread machine, the $275 model transformed into the safe "Compromise / Decoy Winner".',
      experimentSetup: 'Catalog A/B split test comparing single bread maker listing vs dual listing with $429 high-end decoy.',
      empiricalData: {
        labelA: 'Single $275 Bread Maker Alone',
        valueA: 'Baseline catalog sales',
        labelB: 'Paired with $429 Decoy Model',
        valueB: '+92% surge in $275 unit sales',
        metricDescription: 'High-end decoys and asymmetric decoys reframe expensive items as bargains.'
      },
      ethicalTakeaway: 'When shopping 3-tier menus, cover the middle/decoy option with your hand and ask: "Between the cheapest and the target, do I actually need the upgrade?"',
      interactiveComparison: {
        optionA: { title: 'Asymmetric Dominance (Decoy)', subtitle: 'Decoy is priced equal/close to Target with worse specs.', tag: 'Boosts Top Tier' },
        optionB: { title: 'Compromise Effect (Extreme Anchor)', subtitle: 'Ultra-expensive $500 tier makes the $199 middle tier look sensible.', tag: 'Boosts Middle Tier' },
        question: 'Why does Apple often skip 128GB → 256GB and jump storage tiers as 64GB ($799) → 256GB ($899)?',
        answerExplanation: '64GB feels painfully cramped (Decoy), making the $100 jump to 4x storage (256GB at $899) feel like a 400% capacity bargain!'
      }
    },
    sandbox: {
      title: '2D Price-Quality Decoy Dominance Simulator',
      subtitle: 'Move the Decoy’s Price and Quality coordinates to place it inside the Target Dominance Zone and watch market share shift.',
      type: 'decoy-scatter',
      parameters: [
        { id: 'decoyPrice', name: 'Decoy Price ($)', symbol: 'P_d', min: 65, max: 130, step: 5, defaultValue: 110, description: 'Price of Decoy (Target is at $100)', unit: '$' },
        { id: 'decoyQuality', name: 'Decoy Quality Score', symbol: 'Q_d', min: 35, max: 95, step: 5, defaultValue: 70, description: 'Quality of Decoy (Target is at 90)', unit: 'pts' }
      ],
      explanationText: 'Place the Decoy inside the shaded Dominance Region (Price ≥ $100 and Quality ≤ 90): because the Target beats the Decoy on BOTH Price and Quality, Target market share surges past 75%!'
    },
    quiz: [
      {
        id: 'de_q1',
        question: 'Which axiom of neoclassical rational choice theory is directly violated when adding a never-chosen decoy option increases the market share of an existing option?',
        options: [
          'Gresham’s Law.',
          'Independence of Irrelevant Alternatives (IIA) / Regularity (adding an option to a choice set cannot increase the probability of choosing an existing option).',
          'Pareto Optimality.',
          'Say’s Law.'
        ],
        correctIndex: 1,
        explanation: 'Regularity / IIA dictates that a new option can only cannibalize share from existing options, never increase an existing option’s share.',
        conceptTaught: 'IIA & Regularity Violation'
      }
    ]
  },
  {
    id: 'anchoring-heuristics',
    title: 'Anchoring, Availability & Representativeness Heuristics',
    shortTitle: 'Anchoring & Heuristics',
    category: 'heuristics-nudges',
    pioneers: ['Amos Tversky', 'Daniel Kahneman'],
    year: 1974,
    tagline: 'Under uncertainty, humans replace complex probability math with three mental shortcuts: Anchoring on initial numbers, Availability of vivid memories, and Representativeness stereotypes.',
    coreEquation: 'Estimate = Anchor + Insufficient_Adjustment(Evidence)',
    coreEquationExplanation: 'Published in Tversky & Kahneman’s landmark 1974 Science paper "Judgment under Uncertainty: Heuristics and Biases"—the foundation of behavioral decision science.',
    homoEconomicusView: 'Bayesian agents update prior base-rate probabilities objectively and ignore irrelevant arbitrary numbers or dramatic media headlines.',
    humanRealityView: 'Spinning a rigged wheel of fortune landing on 65 vs. 10 shifts people’s estimate of African UN nations from 25% to 45% (Anchoring); people fear shark attacks more than strokes because shark attacks are vivid in memory (Availability); and 85% rank "Linda is a feminist bank teller" as more probable than "Linda is a bank teller" (Representativeness / Conjunction Fallacy)!',
    keyConcepts: [
      'Anchoring & Insufficient Adjustment (Ariely’s SSN wine auction)',
      'Availability Heuristic (Judging frequency by how easily examples come to mind)',
      'Representativeness & The Conjunction Fallacy (P(A ∩ B) > P(A) — The Linda Problem)',
      'Base-Rate Neglect (Ignoring statistical prevalence in favor of individual stories)'
    ],
    scientistDebate: {
      scientistA: { name: 'Amos Tversky & Daniel Kahneman', affiliation: 'Stanford & Princeton', stance: 'Heuristics are useful rules of thumb that systematically misfire on statistical base rates, sample sizes, and extreme anchors.' },
      scientistB: { name: 'Gerd Gigerenzer', affiliation: 'Max Planck Institute', stance: 'Many "biases" disappear when problems are presented as natural frequencies ("10 out of 1,000 people") rather than abstract single-event probabilities ("1%").' },
      coreDebateQuestion: 'How can we help humans overcome Base-Rate Neglect and Conjunction errors?',
      empiricalConsensus: 'Switching medical and financial risk communication from percentages to visual icon arrays and natural frequencies cuts reasoning errors by over 60%.'
    },
    developerTakeaway: 'Quantity Purchase Limits ("Limit 12 per customer") act as powerful numerical anchors! In Wansink, Kent & Hoch’s (1998) Campbell’s Soup study, adding a "Limit 12 per customer" sign more than DOUBLED average cans purchased from 3.3 to 7.0 cans!',
    experiment: {
      title: 'Wansink’s Supermarket Purchase Limit & The Linda Conjunction Trial',
      hypothesis: 'An arbitrary high number ("Limit 12") will pull purchase quantities upward, and a vivid stereotype will override set probability.',
      steps: [
        {
          id: 'soup_anchor',
          prompt: 'Part 1 (Wansink et al. 1998): A supermarket puts Campbell’s Soup on sale at 10% off. Sign A says "No Limit Per Customer." Sign B says "Limit 12 Per Customer." Which sign sells more cans per shopper?',
          contextText: 'Normal shoppers buy 2–3 cans of soup.',
          type: 'product-choice',
          options: [
            { id: 'no_limit', label: 'Sign A: "No Limit Per Customer" (Avg: 3.3 cans)', detail: 'Zero numerical anchor provided', badge: '3.3 Cans / Shopper' },
            { id: 'limit_12', label: 'Sign B: "Limit 12 Per Customer" (Avg: 7.0 cans!)', detail: 'The number 12 anchors shoppers on stocking up (+112% sales!)', badge: '7.0 Cans / Shopper', isRational: true }
          ]
        },
        {
          id: 'linda_step',
          prompt: 'Part 2 (Linda Conjunction Fallacy): Linda majored in philosophy and marched in social justice protests. Which statement is mathematically MORE PROBABLE?',
          contextText: 'Remember Kolmogorov’s subset axiom: P(A ∩ B) ≤ P(A).',
          type: 'product-choice',
          options: [
            { id: 'linda_teller', label: 'Statement 1: Linda is a bank teller.', detail: 'Includes ALL bank tellers (both feminist and non-feminist)', badge: 'P(A) — Mathematically Larger', isRational: true },
            { id: 'linda_both', label: 'Statement 2: Linda is a bank teller AND is active in the feminist movement.', detail: 'Matches the stereotype, but is a strict subset of Statement 1!', badge: 'P(A ∩ B) — Conjunction Trap', isBiased: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const s1 = answers['soup_anchor'] === 'limit_12' ? 1 : 0;
        const s2 = answers['linda_step'] === 'linda_teller' ? 1 : 0;
        const total = s1 + s2;

        return {
          userClassification: total === 2 ? 'Master of Heuristics & Probability' : 'Susceptible to Representativeness / Anchoring',
          metricName: 'Heuristic Calibration Score',
          userMetric: `${total} / 2 Calibrated Judgments`,
          rationalBenchmark: 'Ignore "Limit 12" anchor; always rank P(A) ≥ P(A ∩ B)',
          empiricalHumanBenchmark: 'Soup study: +112% cans sold with "Limit 12"! Linda study: 85% picked Statement 2!',
          verdict: total === 2
            ? '2/2! You recognized both how "Limit 12" acts as a high numerical anchor AND why a conjunction subset P(A ∩ B) can never exceed its parent set P(A).'
            : 'Heuristics operate below conscious awareness: "Limit 12" anchors our quantity adjustment, while Linda’s persona triggers Representativeness over set logic.',
          psychologicalAnalysis: 'Tversky & Kahneman called this "Attribute Substitution": when asked a hard question ("How probable is X?"), System 1 silently swaps in an easy question ("How much does X resemble the stereotype?").'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Dan Ariely’s Social Security Wine Auction & Restaurant Menu "$120 Ribeye"',
      headline: 'Arbitrary Coherence: How the Last 2 Digits of Your SSN Tripled What You Pay',
      problemSummary: 'Can a completely random, meaningless number—like the last two digits of your Social Security Number—alter how much real cash you bid for wine, keyboards, and chocolates?',
      behavioralMechanism: 'In a famous MIT Sloan classroom experiment, Dan Ariely, George Loewenstein & Drazen Prelec asked students to write down the last 2 digits of their SSN (e.g., 11 vs. 89), ask whether they would pay that dollar amount for a bottle of wine, and then bid real money for the wine. Students with high SSN digits (80–99) bid 216% to 346% MORE than students with low SSN digits (00–19)! Even more stunning: once anchored, their relative bids for better vs. worse wine were completely coherent ("Arbitrary Coherence").',
      experimentSetup: 'Incentive-compatible Becker-DeGroot-Marschak (BDM) real-money auction with MBA students.',
      empiricalData: {
        labelA: 'Students with SSN Digits 00–19',
        valueA: '$8.64 Average Real Bid for Wine',
        labelB: 'Students with SSN Digits 80–99',
        valueB: '$27.91 Average Real Bid (+223%!)',
        metricDescription: 'Initial valuations are arbitrary anchors, yet shape all subsequent market prices.'
      },
      ethicalTakeaway: 'In salary negotiations and real estate, the party who puts the first credible anchor on the table pulls the final settlement curve by an average of 50–60% (Anchoring Index).',
      interactiveComparison: {
        optionA: { title: 'Menu Sorted Lowest-to-Highest ($12 → $48)', subtitle: 'Customers anchor on $12 and order an average of $17.50.', tag: 'Low Anchor' },
        optionB: { title: 'Menu Sorted Highest-to-Lowest ($48 → $12)', subtitle: 'Customers anchor on $48; ordering a $26 entrée feels modest.', tag: 'High Anchor' },
        question: 'Why do high-end steakhouses put a $145 Tomahawk Wagyu Steak in a gold box at the top-right of the menu?',
        answerExplanation: 'Even if only 2% order the $145 steak, it anchors the table so that the $54 filet mignon feels reasonably priced!'
      }
    },
    sandbox: {
      title: 'Anchoring Pull & Population Willingness-to-Pay Simulator',
      subtitle: 'Adjust the External Anchor Prompt ($) and Anchoring Index (AI) to see the population valuation distribution shift.',
      type: 'anchoring-distribution',
      parameters: [
        { id: 'anchorVal', name: 'Initial Anchor Prompt ($)', symbol: 'Anc', min: 20, max: 200, step: 10, defaultValue: 140, description: 'First reference price or quantity shown to buyer', unit: '$' },
        { id: 'anchoringIndex', name: 'Anchoring Susceptibility Index (AI)', symbol: 'AI', min: 0.1, max: 0.85, step: 0.05, defaultValue: 0.55, description: 'Fraction of distance pulled toward anchor (empirical avg ≈ 0.55)' }
      ],
      explanationText: 'Unbiased Intrinsic Value = $50. Anchored Valuation = $50 + AI × (Anchor − $50). Watch how a $140 anchor pulls average WTP up to nearly $100!'
    },
    quiz: [
      {
        id: 'anc_q1',
        question: 'What does Dan Ariely’s term "Arbitrary Coherence" mean?',
        options: [
          'Prices are set by government lottery.',
          'Initial prices/valuations are largely arbitrary and easily malleable by random anchors, but once established in our minds, they coherently govern all our future relative willingness-to-pay.',
          'Consumers never care about quality.',
          'Random numbers are always coherent.'
        ],
        correctIndex: 1,
        explanation: 'Your first price anchor for coffee ($1 Dunkin vs. $5 Starbucks) is arbitrary, but once set, you coherently judge a Grande vs. Venti relative to that anchor.',
        conceptTaught: 'Arbitrary Coherence'
      }
    ]
  },
  {
    id: 'choice-overload',
    title: 'Choice Overload, Paradox of Choice & Bounded Rationality',
    shortTitle: 'Choice Overload & Satisficing',
    category: 'heuristics-nudges',
    pioneers: ['Herbert A. Simon', 'Sheena Iyengar', 'Mark Lepper', 'Barry Schwartz'],
    year: 2000,
    tagline: 'Because human rationality is bounded, expanding options from 6 to 24 attracts more browsers—but slashes actual purchases by 90%!',
    coreEquation: 'Conversion = Attractiveness(N) − CognitiveFriction(N²) − AnticipatedRegret(N)',
    coreEquationExplanation: 'Herbert Simon (Nobel 1978) coined "Bounded Rationality" and "Satisficing": instead of computing the global maximum across N! comparisons, adaptive humans stop at the first option meeting an aspiration threshold.',
    homoEconomicusView: 'Axiom of Monotonicity of Choice Sets: $U(S_1 \\cup S_2) \\ge U(S_1)$. Adding more options can never make a rational optimizer worse off or less likely to buy.',
    humanRealityView: 'In Iyengar & Lepper’s (2000) Draeger’s Supermarket Jam study, a tasting booth with 24 gourmet jams attracted 60% of passersby, but only 3% bought a jar! A booth with just 6 jams attracted 40% of passersby, and 30% bought—a 10x higher conversion rate and 6x more total jars sold!',
    keyConcepts: [
      'Bounded Rationality (Herbert Simon: cognitive & time limits prevent global optimization)',
      'Satisficers vs. Maximizers (Barry Schwartz: Maximizers earn more but suffer higher regret and depression)',
      'The 24-Jam vs. 6-Jam Paradox (Iyengar & Lepper 2000)',
      'Anticipated Regret & Opportunity Cost Escalation'
    ],
    scientistDebate: {
      scientistA: { name: 'Sheena Iyengar & Barry Schwartz', affiliation: 'Columbia & Swarthmore', stance: 'Excessive choice overwhelms working memory, triggers decision paralysis, and inflates opportunity costs so that whichever option you pick feels disappointing.' },
      scientistB: { name: 'Benjamin Scheibehenne & Alexander Chernev', affiliation: 'U. of Basel & Northwestern', stance: 'Meta-analyses show choice overload is moderated by "Assortment Structure": if 24 options are organized into 4 clear categories of 6, overload vanishes.' },
      coreDebateQuestion: 'When does a large catalog hurt conversion vs. help conversion?',
      empiricalConsensus: 'Chernev, Böckenholt & Goodman (2015) proved choice overload is strongest when (1) choices are uncategorized, (2) there is no dominant default, and (3) buyers are domain novices.'
    },
    developerTakeaway: 'Never dump 30 uncategorized filters or pricing add-ons on a user at once. Use progressive disclosure: show the "Top 3 Recommended for You" (Satisficing shortcut) with an optional "Browse All 24 Advanced Options" drawer.',
    experiment: {
      title: 'Iyengar & Lepper’s Draeger’s Supermarket Jam Lab',
      hypothesis: 'A curated 6-option display converts 10x better than an overwhelming 24-option display.',
      steps: [
        {
          id: 'jam_step',
          prompt: 'You are designing the planogram for a specialty food display. Which table layout maximizes actual jars purchased by end of day?',
          contextText: 'Compare Foot Traffic Attraction vs. Checkout Conversion.',
          type: 'product-choice',
          options: [
            { id: 'table_24', label: 'Table A: 24 Exotic Jam Flavors Displayed Simultaneously', detail: 'Stops 60% of shoppers, but 97% walk away paralyzed (Only 3% buy = 1.8% of total foot traffic)', badge: '3% Conversion' },
            { id: 'table_6', label: 'Table B: 6 Curated Best-Selling Jam Flavors', detail: 'Stops 40% of shoppers, and 30% buy a jar (= 12% of total foot traffic — 6.6x more sales!)', badge: '30% Conversion', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['jam_step'];
        const picked6 = c === 'table_6';

        return {
          userClassification: picked6 ? 'Bounded Rationality Architect' : 'Unbounded Variety Maximizer',
          metricName: 'Net Purchase Conversion Rate',
          userMetric: picked6 ? '30% Buyer Conversion (6 Jams)' : '3% Buyer Conversion (24 Jams)',
          rationalBenchmark: '24 Jams ≥ 6 Jams (Larger choice set strictly dominates)',
          empiricalHumanBenchmark: 'Iyengar & Lepper (2000): 30% conversion for 6 jams vs. 3% conversion for 24 jams!',
          verdict: picked6
            ? 'Spot on! Having 24 jams requires 276 pairwise comparisons ($24 \\times 23 / 2$). Faced with high cognitive load and fear of picking the wrong flavor, 97% of shoppers chose the default escape: buy nothing!'
            : 'While 24 flavors look impressive from across the aisle, the cognitive friction of comparing 24 near-identical jars causes 97% abandonment.',
          psychologicalAnalysis: 'As options multiply, the perceived opportunity cost of the 23 rejected flavors subtracts directly from the satisfaction of the 1 flavor you choose!'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Netflix "Top 10" Row, Tinder Card Stack & 401(k) Fund Menus',
      headline: 'How Iyengar’s 401(k) Study Proved Every 10 Extra Funds Cut Enrollment by 2%',
      problemSummary: 'Do people only get paralyzed over $4 jars of jam, or does Choice Overload sabotage high-stakes life-or-death financial decisions?',
      behavioralMechanism: 'Iyengar, Huberman & Jiang (2004) analyzed 800,000 employees across 647 corporate 401(k) plans. When employers offered just 2 retirement funds, 75% of employees enrolled. When employers offered 59 funds to "give workers more freedom", participation dropped to 60%—workers literally forfeited thousands of dollars in free employer matching cash because choosing among 59 funds felt too overwhelming!',
      experimentSetup: 'Vanguard administrative records of 800,000+ employees across plans offering 2 to 59 mutual funds.',
      empiricalData: {
        labelA: 'Plans Offering 2–4 Curated Funds',
        valueA: '75% Employee Enrollment',
        labelB: 'Plans Offering 50+ Mutual Funds',
        valueB: '60% Enrollment (Every +10 funds = −2% drop)',
        metricDescription: 'Decision paralysis causes people to forfeit thousands in free employer 401(k) matches.'
      },
      ethicalTakeaway: 'When offering a large catalog (like Netflix or Spotify), sequential 1-at-a-time or categorized 4x5 grids prevent overload.',
      interactiveComparison: {
        optionA: { title: 'Maximizer Mindset (Global Optimum)', subtitle: 'Reads 40 reviews, compares 18 tabs, buys the best, still feels regret.', tag: 'High Anxiety' },
        optionB: { title: 'Satisficer Mindset (Herbert Simon)', subtitle: 'Sets clear criteria, picks the first option that meets the bar, moves on happy.', tag: 'Bounded Rationality' },
        question: 'Why did Tinder’s 1-card-at-a-time swipe interface beat traditional 50-profile grid dating sites?',
        answerExplanation: 'A 50-profile grid triggers multi-attribute Choice Overload; a 1-card binary decision (Yes/No) reduces cognitive comparison load to its minimum!'
      }
    },
    sandbox: {
      title: 'Choice Overload Inverted-U Conversion Simulator',
      subtitle: 'Adjust Number of Options (N) and Categorization Clarity to see where the conversion curve peaks and crashes.',
      type: 'choice-jam-curve',
      parameters: [
        { id: 'numOptions', name: 'Number of Options Displayed (N)', symbol: 'N', min: 2, max: 36, step: 2, defaultValue: 6, description: 'Simultaneous choices on screen', unit: 'items' },
        { id: 'decisionFatigue', name: 'Comparison Complexity / Fatigue', symbol: 'C_b', min: 0.1, max: 1.0, step: 0.1, defaultValue: 0.6, description: 'Difficulty of comparing attributes across items' }
      ],
      explanationText: 'Watch the Inverted-U curve: going from 2 to 6 options raises conversion (Optimal Variety), but pushing past 10 options triggers a steep Choice Overload collapse!'
    },
    quiz: [
      {
        id: 'co_q1',
        question: 'Who coined the terms "Bounded Rationality" and "Satisficing" (portmanteau of satisfy + suffice), winning the 1978 Nobel Prize in Economics?',
        options: [
          'Adam Smith.',
          'Herbert A. Simon.',
          'John Maynard Keynes.',
          'Eugene Fama.'
        ],
        correctIndex: 1,
        explanation: 'Herbert Simon revolutionized economics and AI by proving that humans lack infinite computational power and therefore "satisfice" using aspiration thresholds rather than optimizing.',
        conceptTaught: 'Bounded Rationality & Satisficing'
      }
    ]
  },
  {
    id: 'nudge-theory',
    title: 'Nudge Theory, Defaults & Choice Architecture',
    shortTitle: 'Nudge Theory & Defaults',
    category: 'heuristics-nudges',
    pioneers: ['Richard H. Thaler', 'Cass R. Sunstein', 'Eric J. Johnson', 'Daniel Goldstein'],
    year: 2008,
    tagline: 'There is no such thing as a "neutral" design: how options are arranged, defaulted, and simplified shapes human destiny without forbidding any choice.',
    coreEquation: 'Adoption(Opt-Out Default) ≈ 85–99%   vs.   Adoption(Opt-In Default) ≈ 12–35%',
    coreEquationExplanation: 'Defaults work through three reinforcing channels: (1) Effort/Inertia cost of switching, (2) Implicit Endorsement ("The experts must have picked this for a reason"), and (3) Reference-Point Loss Aversion.',
    homoEconomicusView: 'Checking or unchecking a box takes 1 second ($0.00 cost). Therefore, whether a form defaults to Opt-In or Opt-Out cannot change a rational citizen’s decision on organ donation or retirement savings.',
    humanRealityView: 'In Johnson & Goldstein’s (2003) famous Science study, culturally similar neighbors Germany (Opt-In default) and Austria (Opt-Out default) had organ donor registration rates of 12% vs. 99.98%! A single default checkbox changed a life-or-death decision by 87 percentage points!',
    keyConcepts: [
      'Libertarian Paternalism (Nudging for welfare while preserving 1-click freedom to opt out)',
      'The Power of Defaults (Opt-In vs. Opt-Out vs. Mandated Active Choice)',
      'The EAST Framework (Make it Easy, Attractive, Social, Timely — UK BIT)',
      'Nudge vs. Sludge (Thaler: Friction that helps the user vs. toxic friction that traps the user)'
    ],
    scientistDebate: {
      scientistA: { name: 'Richard Thaler & Cass Sunstein', affiliation: 'U. of Chicago & Harvard', stance: 'Choice architecture is inevitable—just as a cafeteria must put either apples or brownies at eye level, architects should nudge people toward their own stated long-term goals.' },
      scientistB: { name: 'Nick Chater & George Loewenstein', affiliation: 'Warwick & Carnegie Mellon', stance: 'Over-focusing on individual "i-frame" nudges (like recycling prompts) can distract policymakers from necessary systemic "s-frame" structural reforms (like carbon taxes).' },
      coreDebateQuestion: 'Are behavioral nudges a substitute for or a complement to systemic economic policy?',
      empiricalConsensus: 'Nudges are highest-impact when combined WITH structural policy—for example, pairing automatic green energy enrollment (Nudge) with clean grid investment (System).'
    },
    developerTakeaway: 'Audit every default setting in your app using Thaler’s "New York Times Test": if you revealed on the front page why you set that checkbox as the default, would users thank you (Nudge) or feel tricked (Sludge)?',
    experiment: {
      title: 'Johnson & Goldstein’s Organ Donation & 401(k) Default Lab',
      hypothesis: 'Switching a form from Opt-In to Opt-Out shifts participation by over +60 percentage points.',
      steps: [
        {
          id: 'default_organ',
          prompt: 'Countries A and B are culturally and economically similar European neighbors. Country A has a 12% organ donor registration rate; Country B has a 99.98% rate. What explains the 88-point gap?',
          contextText: 'Johnson & Goldstein (2003) Science.',
          type: 'product-choice',
          options: [
            { id: 'culture_religion', label: 'Factor 1: Deep religious and $5,000 tax credit differences', detail: 'Neoclassical incentive/preference hypothesis', badge: 'Incentive Hypothesis' },
            { id: 'checkbox_default', label: 'Factor 2: Country A’s form says "Check box to join (Opt-In)"; Country B’s says "Check box to decline (Opt-Out)"', detail: 'Pure Choice Architecture Default Effect!', badge: 'Default Effect (+88% Gap!)', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['default_organ'];
        const right = c === 'checkbox_default';

        return {
          userClassification: right ? 'Master Choice Architect' : 'Incentive-Only Traditionalist',
          metricName: 'Default Architecture Leverage',
          userMetric: right ? '99.98% vs. 12% (+88 pt shift)' : 'Underestimated Default Power',
          rationalBenchmark: '0% difference (1-second pen stroke cost ≈ $0)',
          empiricalHumanBenchmark: 'Germany (Opt-In: 12%), Denmark (Opt-In: 4.25%) vs. Austria (Opt-Out: 99.98%), France (Opt-Out: 99.91%)',
          verdict: right
            ? 'Spot on! Virtually nobody wanted to spend the cognitive and emotional effort to deviate from the default box on the DMV form.'
            : 'Surprisingly, billion-dollar awareness campaigns barely moved the needle, whereas flipping the default checkbox shifted participation from 12% to 99.98%!',
          psychologicalAnalysis: 'Defaults establish the status quo reference point: opting out feels like losing a status you already hold, and people interpret the default as the policymaker’s recommended course of action.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Schiphol Airport Fly-in-the-Urinal & Opower Peer Energy Reports',
      headline: 'From Urinal Flies to Home Energy Bills: Salience and Social Norms in Action',
      problemSummary: 'How do you get millions of people to aim carefully or conserve electricity without fines or policing?',
      behavioralMechanism: 'At Amsterdam’s Schiphol Airport, economist Aad Kieboom etched a tiny photorealistic housefly near the drain of men’s urinals—giving System 1 an irresistible target and cutting spillage cleaning costs by 80%! Similarly, Robert Cialdini and Hunt Allcott designed Opower’s utility bills to show your electricity usage next to "Your Efficient Neighbors" with a 😊 smiley face for low users—cutting residential energy consumption across 60 million homes by the equivalent of taking 500,000 cars off the road!',
      experimentSetup: 'Allcott (2011) analyzed 600,000+ households in randomized controlled trials of Opower social-norm home energy reports.',
      empiricalData: {
        labelA: 'Standard Utility Bill (Price Info Only)',
        valueA: '0% conservation change',
        labelB: 'Neighbor Comparison + Injunctive Smiley (😊)',
        valueB: '−2.0% to −6.3% permanent energy reduction',
        metricDescription: 'Equal in effect to raising electricity prices by 11% to 20%—at near-zero cost!'
      },
      ethicalTakeaway: 'Notice the "Smiley Face 😊": Schultz et al. (2007) found that without the smiley face, low-energy households saw they were below average and actually INCREASED their energy use ("The Boomerang Effect"). Adding the injunctive norm smiley face cured the boomerang!',
      interactiveComparison: {
        optionA: { title: 'Descriptive Norm Only ("Neighbors use 30 kWh")', subtitle: 'Pulls high users down, but accidentally pulls low users UP (Boomerang!).', tag: 'Descriptive Only' },
        optionB: { title: 'Descriptive + Injunctive Norm ("You: 18 kWh 😊 Great!")', subtitle: 'Pulls high users down AND locks low users in place with social approval.', tag: 'Cures Boomerang' },
        question: 'Why did adding a simple 😊 smiley face stop low-energy households from increasing their electricity use?',
        answerExplanation: 'It added an "Injunctive Norm" (what society approves of) to the "Descriptive Norm" (what the average is), preventing over-performers from regressing to the mean!'
      }
    },
    sandbox: {
      title: 'Choice Architecture Default & Sludge Friction Simulator',
      subtitle: 'Configure Default State (Opt-In vs. Opt-Out), Social Norm Salience, and Form Friction Steps to model population adoption.',
      type: 'nudge-default-funnel',
      parameters: [
        { id: 'isOptOutDefault', name: 'Default Mode (0 = Opt-In, 1 = Opt-Out)', symbol: 'Def', min: 0, max: 1, step: 1, defaultValue: 1, description: '0 = User must act to join; 1 = User is enrolled by default' },
        { id: 'frictionSteps', name: 'Form Friction (Steps to Change)', symbol: 'F', min: 1, max: 8, step: 1, defaultValue: 2, description: 'Number of clicks/fields required to switch from default' },
        { id: 'socialNormBoost', name: 'Peer Social Norm Salience (EAST)', symbol: 'Soc', min: 0, max: 100, step: 5, defaultValue: 70, description: 'Visibility of peer participation + injunctive smiley', unit: '%' }
      ],
      explanationText: 'Toggle Default Mode between 0 (Opt-In) and 1 (Opt-Out): watch population enrollment jump from ~28% to >88%! Increasing Form Friction locks users even tighter into whichever default is set.'
    },
    quiz: [
      {
        id: 'nt_q1',
        question: 'In Schultz, Nolan, Cialdini, Goldstein & Griskevicius’s (2007) energy conservation study, what prevented the "Boomerang Effect" among households who were already using less energy than their neighbors?',
        options: [
          'Charging them a penalty.',
          'Adding an Injunctive Norm symbol (a 😊 smiley face) next to their low usage to signal social approval.',
          'Hiding the neighbor data.',
          'Sending the bill in red ink.'
        ],
        correctIndex: 1,
        explanation: 'Descriptive norms ("the average is X") act as a magnet from both sides; adding an Injunctive norm (😊 approval) stops above-average performers from slacking off.',
        conceptTaught: 'Descriptive vs. Injunctive Norms (The Boomerang Effect)'
      }
    ]
  },
  {
    id: 'zero-price-effect',
    title: 'The Zero-Price Effect & The Penny Gap',
    shortTitle: 'Zero-Price Effect',
    category: 'heuristics-nudges',
    pioneers: ['Dan Ariely', 'Kristina Shampanier', 'Nina Mazar'],
    year: 2007,
    tagline: 'Zero ($0.00) is not just another price—FREE triggers an affective emotional rush that eliminates perceived downside risk and flips rational cost-benefit preferences.',
    coreEquation: 'Utility(P = 0) = v_intrinsic + Δ_AffectiveFreeBoost   (where Δ >> $0.01)',
    coreEquationExplanation: 'Shampanier, Mazar & Ariely (2007, Marketing Science) proved that reducing two prices by 1¢ ($0.15/$0.01 → $0.14/$0.00) should keep net difference constant ($0.14), yet creates a massive preference reversal toward the $0.00 item.',
    homoEconomicusView: 'Consumer surplus is $CS = v - p$. Lowering both Option A and Option B by exactly $0.01 adds +$0.01 equally to both options and cannot flip which option has higher surplus.',
    humanRealityView: 'Any price above zero ($0.01) invokes the possibility of a bad trade (Loss Aversion + Pain of Paying). At $0.00, there is zero possibility of financial loss—creating a halo that makes a 1¢ Hershey’s Kiss defeat a luxury Lindt Truffle!',
    keyConcepts: [
      'Affective Surge of FREE (Zero-risk emotional hot button)',
      'The Penny Gap (Kopelman: moving from $0.00 to $0.01 cuts conversion by 80–90%)',
      'Free Shipping Thresholds (Spending $15 extra to avoid a $3.99 shipping fee)',
      'Social vs. Market Norms (Heyman & Ariely 2004: $0 invokes warm social norms; $0.01 invokes cold market norms)'
    ],
    scientistDebate: {
      scientistA: { name: 'Dan Ariely & Kristina Shampanier', affiliation: 'Duke & MIT', stance: 'The Zero-Price Effect is driven by an intrinsic positive affect toward FREE—even when transaction costs (pulling out a wallet) are held equal.' },
      scientistB: { name: 'Stephan Spiegel', affiliation: 'University of Zurich', stance: 'In digital freemium products, the Zero-Price surge is amplified because $0.00 bypasses credit card entry friction and privacy hesitation.' },
      coreDebateQuestion: 'When should a business offer something for FREE vs. charging $1?',
      empiricalConsensus: 'Use $0.00 to maximize top-of-funnel adoption and viral loops; charge $1 when you need to filter out low-intent freebie seekers.'
    },
    developerTakeaway: 'Never charge micro-fees ($0.50 to export, $1.00 for basic setup) on actions you want users to do virally. Crossing from $0.00 to $0.01 triggers the Penny Gap and kills top-of-funnel velocity.',
    experiment: {
      title: 'Shampanier, Mazar & Ariely’s Lindt Truffle vs. Hershey’s Kiss Lab',
      hypothesis: 'Dropping both chocolates by 1 cent will flip majority preference from the luxury truffle to the ordinary Kiss.',
      steps: [
        {
          id: 'choco_r1',
          prompt: 'Condition 1 (15¢ vs. 1¢): A campus booth sells two chocolates (Limit 1 per student). Which do you buy?',
          contextText: 'Lindt Truffle retails at ~50¢; Hershey’s Kiss retails at ~5¢.',
          type: 'product-choice',
          options: [
            { id: 'lindt_15', label: 'Swiss Lindt Luxury Truffle for 15¢', detail: 'High quality, ~35¢ consumer surplus', badge: '15¢ (73% Chose!)', isRational: true },
            { id: 'kiss_1', label: 'Hershey’s Chocolate Kiss for 1¢', detail: 'Ordinary chocolate, ~4¢ consumer surplus', badge: '1¢ (27% Chose)' }
          ]
        },
        {
          id: 'choco_r2',
          prompt: 'Condition 2 (14¢ vs. 0¢): Both chocolates are discounted by exactly 1 cent! Which do you take now?',
          contextText: 'Notice the price gap between the two is STILL 14 cents!',
          type: 'product-choice',
          options: [
            { id: 'lindt_14', label: 'Swiss Lindt Luxury Truffle for 14¢', detail: 'Even better deal than Condition 1!', badge: '14¢ (Only 31% Chose!)', isRational: true },
            { id: 'kiss_0', label: 'Hershey’s Chocolate Kiss for FREE (0¢)', detail: 'The magic of FREE!', badge: 'FREE 0¢ (69% Chose!)', isBiased: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const r1 = answers['choco_r1'];
        const r2 = answers['choco_r2'];
        const flipped = r1 === 'lindt_15' && r2 === 'kiss_0';

        return {
          userClassification: flipped ? 'Zero-Price Magnetized (Ariely 2007)' : 'Linear Surplus Optimizer',
          metricName: 'Zero-Price Preference Shift',
          userMetric: flipped ? 'Flipped from Lindt (15¢) to Kiss (0¢)' : 'Maintained Surplus Ordering',
          rationalBenchmark: 'If Lindt(15¢) > Kiss(1¢), then Lindt(14¢) MUST > Kiss(0¢)',
          empiricalHumanBenchmark: '73% picked Lindt at 15¢/1¢ → 69% flipped to Kiss at 14¢/0¢!',
          verdict: flipped
            ? 'You replicated the famous MIT preference reversal! Subtracting 1¢ from both options cannot rationally flip their ordering—yet 0¢ triggers an affective magnet!'
            : 'You resisted the siren song of FREE and kept your eyes on net consumer surplus.',
          psychologicalAnalysis: 'WhenShampanier et al. forced students to pause and answer 2 analytical questions about how much they liked each chocolate before choosing (waking up System 2), the Zero-Price flip disappeared!'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Amazon France 1-Franc Shipping Glitch & Epic Games Weekly Free Game',
      headline: 'The 1-Franc Bug That Proved 20 Cents Is Worlds Apart from Zero',
      problemSummary: 'When Amazon rolled out Free Super Saver Shipping across Europe, adoption soared in every country except France.',
      behavioralMechanism: 'Investigating the anomaly, Amazon engineers discovered that in France,instead of making shipping FREE (0 Francs) on qualifying orders, the French team had set shipping to 1 Franc (~$0.20)—reasoning that 20 cents is practically free. Yet French shoppers ignored it completely! The week Amazon changed 1 Franc ($0.20) to 0 Francs (FREE), French order volumes exploded to match the rest of Europe.',
      experimentSetup: 'Natural experiment comparing $0.20 shipping fee vs $0.00 free shipping threshold in France.',
      empiricalData: {
        labelA: '1 Franc (~$0.20) Shipping Promo',
        valueA: '< 2% basket size lift',
        labelB: '0 Franc (FREE) Shipping Promo',
        valueB: '+38% surge in multi-item orders',
        metricDescription: 'Between $0.20 and $0.00 lies a massive psychological canyon.'
      },
      ethicalTakeaway: 'When "FREE" is used to mask monetization of personal data or surprise auto-renewals, regulators classify it as a deceptive practice.',
      interactiveComparison: {
        optionA: { title: '99% Discount ($0.10 Price Tag)', subtitle: 'Triggers Market Norms, wallet friction, and downside evaluation.', tag: 'Market Frame' },
        optionB: { title: '100% Free ($0.00 Price Tag)', subtitle: 'Triggers zero-risk affective surge and viral word-of-mouth.', tag: 'Zero-Price Surge' },
        question: 'In Heyman & Ariely’s (2004) study, why were students MORE willing to help load sofas into a truck for FREE than when offered $0.50?',
        answerExplanation: 'Asking for help for $0.00 activates warm Social Norms (helping a friend). Offering $0.50 switches the brain into Market Norms—where $0.50 is an insulting wage!'
      }
    },
    sandbox: {
      title: 'Zero-Price Penny Gap & Demand Cliff Simulator',
      subtitle: 'Adjust the Emotional FREE Multiplier and Quality Delta to see how demand spikes discontinuously at $0.00.',
      type: 'zero-price-gap',
      parameters: [
        { id: 'freeSurge', name: 'Zero-Price Affective Surge', symbol: 'M_0', min: 1.5, max: 5.0, step: 0.25, defaultValue: 3.2, description: 'Non-linear demand jump when price crosses from 1¢ to 0¢' },
        { id: 'qualityGap', name: 'Premium Alternative Surplus', symbol: 'ΔQ', min: 10, max: 80, step: 5, defaultValue: 45, description: 'Objective quality advantage of the paid option', unit: '%' }
      ],
      explanationText: 'Compare the smooth linear demand from $0.05 → $0.02 → $0.01 against the vertical cliff at $0.00 (FREE)!'
    },
    quiz: [
      {
        id: 'zp_q1',
        question: 'According to Heyman & Ariely’s (2004) "Tale of Two Markets", what happens when you introduce a tiny monetary payment ($0.50) into a social favor?',
        options: [
          'People work 10% harder.',
          'It shifts the interaction from Social Norms to Market Norms—causing effort to plummet because $0.50 is judged as an insulting wage.',
          'People don’t notice the money.',
          'It triggers the IKEA Effect.'
        ],
        correctIndex: 1,
        explanation: 'People gladly work hard for free (Social Norm) or for a fair wage (Market Norm), but a tiny cash payment kills the Social Norm without satisfying the Market Norm.',
        conceptTaught: 'Social Norms vs. Market Norms'
      }
    ]
  }
];
