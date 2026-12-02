import { TheoryModule } from '../../types';

export const TIME_SOCIAL_THEORIES: TheoryModule[] = [
  {
    id: 'hyperbolic-discounting',
    title: 'Hyperbolic Discounting & Present Bias',
    shortTitle: 'Hyperbolic Discounting',
    category: 'time-social',
    pioneers: ['David Laibson', 'Richard Thaler', 'George Ainslie'],
    year: 1997,
    tagline: 'Humans are fiercely impatient between today and tomorrow, yet patient between Day 365 and Day 366 — causing systematic procrastination and preference reversals.',
    coreEquation: 'U_t = u_t + β · Σ_{k=1..T} δ^k · u_{t+k}   [Quasi-Hyperbolic β-δ Model]',
    coreEquationExplanation: 'In Laibson’s (1997) model, δ ≈ 0.99 is the standard time-consistent discount factor, while β ≈ 0.65 is the Present Bias cliff applied to every reward delayed beyond "right now."',
    homoEconomicusView: 'Classical economics assumes Exponential Discounting: if you prefer $110 in 31 days over $100 in 30 days, you must also prefer $110 tomorrow over $100 today.',
    humanRealityView: 'When both rewards are far in the future, we plan like patient saints; the instant the smaller reward becomes available RIGHT NOW (t=0), β-discounting slashes the future reward by ~35% and we impulsively reverse our choice!',
    keyConcepts: [
      'Dynamic Inconsistency & Preference Reversals (Read & van Leeuwen 1998)',
      'Quasi-Hyperbolic (β-δ) Discounting (Laibson 1997)',
      'Empathy Gap Between Present-Self and Future-Self (Hershfield 2011)',
      'Ulysses Contracts & Commitment Devices (StickK, Save More Tomorrow)'
    ],
    scientistDebate: {
      scientistA: { name: 'David Laibson', affiliation: 'Harvard University', stance: 'Dual neural systems (limbic ventral striatum vs. lateral prefrontal cortex) create an immediate β cliff between now and all future periods.' },
      scientistB: { name: 'ariel Rubinstein', affiliation: 'Tel Aviv University', stance: 'Many apparent hyperbolic reversals arise from similarity heuristics in how people compare time intervals and dollar amounts.' },
      coreDebateQuestion: 'Why do humans sabotage their own future plans the moment temptation is immediate?',
      empiricalConsensus: 'Both field studies (gym memberships, credit card borrowing, 401k procrastination) and fMRI studies confirm strong Present Bias (β ≈ 0.70) across populations.'
    },
    developerTakeaway: 'Let users schedule virtuous actions (saving money, starting a course, blocking distracting websites) TODAY to take effect NEXT WEEK ("Pre-commitment"). When the cost is in the future, Present Bias works FOR the user instead of against them!',
    experiment: {
      title: 'The Intertemporal Preference Reversal Lab',
      hypothesis: 'You will act patiently when choosing between Day 30 and Day 31, but reverse your preference when choosing between Today and Tomorrow.',
      steps: [
        {
          id: 'future_choice',
          prompt: 'Horizon A (Far Future): Choose between two guaranteed cash transfers 1 month from now:',
          contextText: 'Both options are in the future, so Present Bias (β) affects both equally.',
          type: 'binary-gamble',
          options: [
            { id: 'future_100', label: '$100 in 30 Days', detail: 'Wait 30 days for $100', isBiased: true },
            { id: 'future_110', label: '$110 in 31 Days (+10% for waiting 24 hours)', detail: 'Wait just 1 extra day a month from now for +$10', isRational: true }
          ]
        },
        {
          id: 'now_choice',
          prompt: 'Horizon B (Immediate Present): Fast-forward 30 days. The cash is on the table RIGHT NOW:',
          contextText: 'Notice how immediate availability (t = 0) activates limbic urgency.',
          type: 'binary-gamble',
          options: [
            { id: 'now_100', label: '$100 Cash Right Now (Instant)', detail: 'Zero wait time — immediate gratification', isBiased: true },
            { id: 'tomorrow_110', label: '$110 Cash Tomorrow (+10% for waiting 24 hours)', detail: 'Time-consistent with Horizon A', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const reversed = answers['future_choice'] === 'future_110' && answers['now_choice'] === 'now_100';
        return {
          userClassification: reversed ? 'Hyperbolic Preference Reverser (Present-Biased)' : 'Exponential Time-Consistent Agent',
          metricName: 'Implied Present Bias Parameter (β)',
          userMetric: reversed ? 'β ≈ 0.65 (Dynamic Reversal)' : 'β ≈ 0.98 (Time-Consistent)',
          rationalBenchmark: 'β = 1.00 (Identical 24-hour patience at any horizon)',
          empiricalHumanBenchmark: 'Laibson (1997) / Read (1998): ~71% of subjects reverse their choice when t=0 arrives!',
          verdict: reversed
            ? 'Classic Hyperbolic Reversal! You were happy to wait 24 hours for $10 when it was a month away, but refused to wait the exact same 24 hours when $100 was available immediately!'
            : 'You maintained exponential time-consistency across both horizons without succumbing to the immediate t=0 temptation cliff.',
          psychologicalAnalysis: 'Because Present-Self weights immediate pleasure at 1.0 and discounts all future periods by β, we perpetually procrastinate ("I will start my diet tomorrow").'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Buy Now, Pay Later (Klarna / Afterpay) vs. StickK Commitment Contracts',
      headline: 'Decoupling Immediate Pleasure from Future Pain',
      problemSummary: 'Why does splitting a $200 jacket into four $50 payments (starting in 2 weeks) surge checkout conversion by 35%, even among shoppers who have $200 in their checking account?',
      behavioralMechanism: 'BNPL exploits Quasi-Hyperbolic Discounting: the hedonic utility of receiving the jacket happens at t=0 (weighted by 1.0), while the pain of paying is pushed into future periods t=1,2,3,4 (discounted by β ≈ 0.65). Conversely, StickK (founded by Yale economists Dean Karlan and Ian Ayres) uses Present Bias for good: users sign a contract today that penalizes them $100 if they skip their future workout.',
      experimentSetup: 'Field trials comparing standard checkout vs. deferred installment framing and commitment contracts.',
      empiricalData: {
        labelA: 'Standard Upfront Checkout ($200 at t=0)',
        valueA: 'Baseline Conversion & AOV',
        labelB: 'Deferred Split Framing ($50 × 4 over 6 weeks)',
        valueB: '+38% Average Order Value & +29% Impulse Conversion',
        metricDescription: 'Pushing payment pain past the t=0 cliff reduces perceived cost.'
      },
      ethicalTakeaway: 'Ethical FinTech tools use pre-commitment (like Thaler & Benartzi’s Save More Tomorrow) to help users save, rather than exploiting present bias to induce debt.',
      interactiveComparison: {
        optionA: { title: 'Save More Tomorrow (SMarT)', subtitle: 'Commit today to allocate 3% of NEXT year’s raise to 401(k).', tag: 'Ethical Pre-Commitment' },
        optionB: { title: 'Zero-Down Deferred Interest Trap', subtitle: 'Pay $0 for 12 months, then 29.99% retroactive APR if $1 remains.', tag: 'Exploits Naive β-Agents' },
        question: 'Why did Save More Tomorrow quadruple employee retirement savings rates from 3.5% to 13.6%?',
        answerExplanation: 'Because committing to save out of a FUTURE raise triggers zero Present Bias pain today, and never feels like a loss in current take-home pay!'
      }
    },
    sandbox: {
      title: 'Exponential vs. Quasi-Hyperbolic (β-δ) Discounting Lab',
      subtitle: 'Adjust Hyperbolic Impatience (k) and Present Bias (β) to see the valuation cliff between Today and Tomorrow.',
      type: 'discounting-curves',
      parameters: [
        { id: 'k', name: 'Hyperbolic Decay Rate', symbol: 'k', min: 0.02, max: 0.35, step: 0.01, defaultValue: 0.14, description: 'Steepness of hyperbolic time discounting' },
        { id: 'beta', name: 'Present Bias Cliff Factor', symbol: 'β', min: 0.4, max: 1.0, step: 0.05, defaultValue: 0.65, description: 'Immediate multiplier applied to any delayed reward (1.0 = rational)' },
        { id: 'delta', name: 'Rational Exponential Rate', symbol: 'r', min: 0.01, max: 0.15, step: 0.01, defaultValue: 0.05, description: 'Time-consistent compounding rate' }
      ],
      explanationText: 'Compare the dashed Teal curve (Exponential rationality) against the solid Terracotta curve (Hyperbolic human reality). Notice the steep drop right after t = 0!'
    },
    quiz: [
      {
        id: 'hd_q1',
        question: 'In Laibson’s quasi-hyperbolic (β-δ) discounting model, what does β = 0.65 represent?',
        options: [
          'A 65% annual inflation rate.',
          'An immediate 35% drop in perceived value for any reward that is delayed beyond the immediate present.',
          'A 65% probability of default.',
          'Perfect exponential time consistency.'
        ],
        correctIndex: 1,
        explanation: 'In the discount sequence {1, βδ, βδ², βδ³...}, moving from t=0 (now) to t=1 (any future period) multiplies utility by β, creating a sharp cliff between the present and the future.',
        conceptTaught: 'Quasi-Hyperbolic β-δ Model'
      }
    ]
  },
  {
    id: 'construal-level-theory',
    title: 'Construal Level Theory (CLT) & Psychological Distance',
    shortTitle: 'Construal Level (CLT)',
    category: 'time-social',
    pioneers: ['Yaacov Trope', 'Nira Liberman'],
    year: 2010,
    tagline: 'Distant events are imagined in abstract High-Level Construals ("Why" desirability), while near events are experienced in concrete Low-Level Construals ("How" feasibility).',
    coreEquation: 'Construal Level = f(Temporal, Spatial, Social, Hypothetical Distance)',
    coreEquationExplanation: 'As psychological distance increases across any of the 4 dimensions (Time, Space, Social closeness, Probability), mental representations become more abstract, schematic, and desirability-focused.',
    homoEconomicusView: 'The relative weight of product features (desirability vs. ease-of-use) remains invariant regardless of whether the product will be used tonight or in 6 months.',
    humanRealityView: 'When buying a home treadmill for delivery in 3 months, consumers obsess overHigh-Level Desirability ("45 pro biomechanics modes!"). The night it arrives, they only care about Low-Level Feasibility ("Why does it take 20 minutes to calibrate?!")—causing feature overbuying and usage abandonment!',
    keyConcepts: [
      '4 Dimensions of Psychological Distance (Temporal, Spatial, Social, Hypothetical)',
      'High-Level Construal (Abstract, decontextualized, superordinate "WHY" goals)',
      'Low-Level Construal (Concrete, contextualized, subordinate "HOW" mechanics)',
      'The Yes-Today / Regret-Tomorrow Overcommitment Trap'
    ],
    scientistDebate: {
      scientistA: { name: 'Yaacov Trope & Nira Liberman', affiliation: 'NYU & Tel Aviv University', stance: 'All four psychological distances share a common cognitive mechanism anchored on the egocentric "Here, Now, Me, Certain" reference point.' },
      scientistB: { name: 'Leaf Van Boven', affiliation: 'University of Colorado', stance: 'Emotional intensity and visceral states often override cognitive abstraction when events carry high personal threat.' },
      coreDebateQuestion: 'How should marketers and policymakers match message framing to temporal distance?',
      empiricalConsensus: 'Construal Fit is empirically robust: abstract "Why" messages convert better for distant goals (retirement, pre-orders), while concrete "How-to" steps convert better for immediate action.'
    },
    developerTakeaway: 'Match your UI copy to the user’s distance from action: on top-of-funnel landing pages (distant), highlight aspirational "Why" outcomes; on checkout and onboarding screens (immediate), emphasize frictionless "How" simplicity.',
    experiment: {
      title: 'The Desirability vs. Feasibility Horizon Shift',
      hypothesis: 'Temporal distance amplifies abstract Desirability ("Why") while muting concrete Feasibility friction ("How").',
      steps: [
        {
          id: 'clt_horizon',
          prompt: 'You are invited to give a guest lecture at a prestigious university. Doing so boosts your career resume (High Desirability), but requires a grueling 6:00 AM flight and preparing 50 slides (Low Feasibility). When are you most likely to say "YES"?',
          contextText: 'Compare High-Level Construal vs. Low-Level Construal.',
          type: 'product-choice',
          options: [
            { id: 'six_months', label: 'When the conference is 6 MONTHS away', detail: 'Evaluated via High-Level Construal (Abstract prestige dominates)', badge: 'High Distance', isBiased: true },
            { id: 'tomorrow_morning', label: 'When the conference is TOMORROW morning', detail: 'Evaluated via Low-Level Construal (Concrete hassle dominates)', badge: 'Zero Distance', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const pickedFar = answers['clt_horizon'] === 'six_months';
        return {
          userClassification: pickedFar ? 'Construal Distance Predictor' : 'Immediate Feasibility Focus',
          metricName: 'Desirability-to-Feasibility Weight Ratio',
          userMetric: pickedFar ? '3.4x Desirability Dominance at +180 Days' : 'Feasibility Dominance at t=0',
          rationalBenchmark: 'Constant feature weights across time',
          empiricalHumanBenchmark: 'Trope & Liberman (2010): 78% commit to high-effort prestigious tasks 6 months out, then regret it the week of the event!',
          verdict: 'When an event is 6 months away, our brain strips away concrete details (the 6 AM alarm, packing, slide formatting) and sees only the abstract "Why" identity ("I am a keynote speaker").',
          psychologicalAnalysis: 'To prevent overcommitment, force yourself to simulate Low-Level Construal ("Would I say yes to this if it were happening this Tuesday?").'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Airbnb Search-to-Check-In Pipeline & Hershfield’s Age-Progressed Avatars',
      headline: 'Collapsing Psychological Distance to Drive Action',
      problemSummary: 'Why do 30-year-olds under-save for retirement? Because their 70-year-old self feels socially and temporally like a complete stranger.',
      behavioralMechanism: 'Hal Hershfield et al. (2011) used virtual reality to show participants photorealistic age-progressed renders of their own 70-year-old face. By collapsing Social and Temporal Distance (moving retirement from High-Level abstract to Low-Level concrete), participants immediately allocated 30%+ more money to their pension! Similarly, Airbnb shows aspirational "Why" photography when you browse 3 months ahead, then switches to ultra-concrete "How" check-in cards 24 hours before arrival.',
      experimentSetup: 'Hershfield et al. (2011, Journal of Marketing Research) randomized subjects to see either their current avatar or their age-progressed future self before allocating $1,000.',
      empiricalData: {
        labelA: 'Control Group (Current Avatar)',
        valueA: '$80 allocated to retirement',
        labelB: 'Future-Self Avatar Group (Collapsed Distance)',
        valueB: '$172 allocated (+115% increase!)',
        metricDescription: 'Making the future concrete bridges the construal gap.'
      },
      ethicalTakeaway: 'Visualizing concrete future outcomes helps consumers overcome abstract neglect in health, climate, and financial planning.',
      interactiveComparison: {
        optionA: { title: 'Distant Pre-Order Campaign ("Why")', subtitle: '"Reimagine your creative workflow with next-gen AI studio."', tag: 'High-Level Construal' },
        optionB: { title: 'Immediate Free-Trial CTA ("How")', subtitle: '"Import your Figma file in 2 clicks — no credit card required."', tag: 'Low-Level Construal' },
        question: 'Why does swapping these two messages reduce conversion by 40%?',
        answerExplanation: 'Because a user clicking a "Start Now" button is at zero temporal distance and needs concrete feasibility reassurance ("2 clicks"), not abstract philosophy!'
      }
    },
    sandbox: {
      title: 'Psychological Distance & Construal Plane Simulator',
      subtitle: 'Adjust Temporal/Social Distance, Desirability ("Why"), and Feasibility ("How") to observe how perceived value shifts.',
      type: 'construal-distance-plane',
      parameters: [
        { id: 'distance', name: 'Psychological Distance (Days / Social Gap)', symbol: 'D', min: 1, max: 100, step: 1, defaultValue: 75, description: 'How far in the future or socially distant the outcome is' },
        { id: 'desirability', name: 'Abstract Desirability ("Why" Value)', symbol: 'Why', min: 10, max: 100, step: 1, defaultValue: 85, description: 'Goal prestige and primary outcome appeal', unit: '%' },
        { id: 'feasibility', name: 'Concrete Feasibility ("How" Ease)', symbol: 'How', min: 10, max: 100, step: 1, defaultValue: 35, description: 'Ease of setup and low logistical effort', unit: '%' }
      ],
      explanationText: 'Drag Psychological Distance from 75 down to 5: watch how the Low-Level "HOW" weight surges and exposes products with poor feasibility!'
    },
    quiz: [
      {
        id: 'clt_q1',
        question: 'According to Construal Level Theory (Trope & Liberman), when a consumer evaluates a vacation or software deployment 6 months in advance, which attributes dominate their decision?',
        options: [
          'Low-level feasibility details ("How" easy it is to set up).',
          'High-level abstract desirability ("Why" the outcome is exciting and prestigious).',
          'Sunk costs from last year.',
          'Immediate sensory fatigue.'
        ],
        correctIndex: 1,
        explanation: 'Greater psychological distance activates High-Level Construals, focusing attention on superordinate "Why" desirability while underweighting "How" feasibility friction.',
        conceptTaught: 'Desirability vs. Feasibility Across Distance'
      }
    ]
  },
  {
    id: 'scarcity-bandwidth',
    title: 'Scarcity Mindset & Cognitive Bandwidth Tax',
    shortTitle: 'Scarcity Bandwidth Tax',
    category: 'time-social',
    pioneers: ['Sendhil Mullainathan', 'Eldar Shafir', 'Anandi Mani'],
    year: 2013,
    tagline: 'Scarcity of money or time captures working memory — creating a short-term "Focus Dividend" inside the tunnel while imposing a 13-IQ-point "Bandwidth Tax" on everything outside.',
    coreEquation: 'Available Executive Bandwidth = Total Capacity − Tunneling Load(Scarcity)',
    coreEquationExplanation: 'Published in Science (Mani, Mullainathan, Shafir & Zhao, 2013): the same person scores 13–14 IQ points lower on fluid intelligence tests when experiencing financial scarcity vs. financial slack.',
    homoEconomicusView: 'Cognitive capacity and executive self-control are fixed individual traits unaffected by temporary cash-flow timing or time pressure.',
    humanRealityView: 'When you are short on cash (or desperately short on time before a deadline), your brain involuntary "tunnels" onto the immediate crisis. You become hyper-efficient at solving tonight’s crisis, but lack the working memory bandwidth to avoid payday traps, take medication, or plan ahead!',
    keyConcepts: [
      'The Cognitive Bandwidth Tax (~13–14 IQ points — equivalent to losing a full night of sleep)',
      'Tunneling & The Focus Dividend (Hyper-focus on the immediate fire, neglect of peripheral high-ROI tasks)',
      'Slack as a Cognitive Buffer (Why having margin prevents small errors from cascading)',
      'Administrative Burden / Sludge (Why complex forms punish the bandwidth-depleted)'
    ],
    scientistDebate: {
      scientistA: { name: 'Sendhil Mullainathan & Eldar Shafir', affiliation: 'MIT / Harvard & Princeton', stance: 'Poverty and time scarcity directly tax fluid intelligence and executive control via involuntary mental juggling.' },
      scientistB: { name: 'Gary Becker', affiliation: 'University of Chicago', stance: 'Differences in long-term investment behavior primarily reflect rational differences in time preference and human capital incentives.' },
      coreDebateQuestion: 'Do poor choices cause scarcity, or does scarcity cause cognitive overload that leads to poor choices?',
      empiricalConsensus: 'Natural experiments with sugarcane farmers before vs. after harvest (same farmers, different month) prove that scarcity itself directly reduces fluid IQ and impulse control.'
    },
    developerTakeaway: 'When designing financial, healthcare, or public-service apps for stressed users, eliminate "Sludge" (multi-page forms, jargon, manual renewals). Pre-fill data and provide forgiving grace buffers.',
    experiment: {
      title: 'The New Jersey Mall Car-Repair Shock (Mani et al., 2013)',
      hypothesis: 'Thinking about a large financial shock ($1,500) taxes fluid intelligence only among shoppers whose financial slack is already tight.',
      steps: [
        {
          id: 'mall_shock',
          prompt: 'Researchers asked lower-income and higher-income mall shoppers to imagine their car needed a $1,500 repair today, then immediately gave them Raven’s Progressive Matrices (a non-verbal fluid IQ test). What happened?',
          contextText: 'Compare the $150 repair condition vs. the $1,500 repair condition.',
          type: 'product-choice',
          options: [
            { id: 'bandwidth_drop', label: 'On a $150 repair both groups scored identically; on a $1,500 repair, lower-income scores dropped by ~13 IQ points', detail: 'The $1,500 shock triggered internal financial juggling that consumed working memory', badge: 'Science (2013) Result', isRational: true },
            { id: 'no_difference', label: 'Both groups scored the same regardless of whether the repair was $150 or $1,500', detail: 'Assumes IQ test performance is immune to acute scarcity thoughts', badge: 'Context-Blind View' }
          ]
        }
      ],
      calculateResult: (answers) => {
        const correct = answers['mall_shock'] === 'bandwidth_drop';
        return {
          userClassification: correct ? 'Scarcity Bandwidth Architect' : 'Trait-Fixed Observer',
          metricName: 'Measured Fluid IQ Bandwidth Tax',
          userMetric: '−13 to −14 IQ Points Under Scarcity Tunneling',
          rationalBenchmark: '0 IQ Point Change',
          empiricalHumanBenchmark: 'Mani et al. (2013, Science): 13-point IQ drop (comparable to chronic insomnia)',
          verdict: 'When the car repair was $150, low- and high-income shoppers performed identically! Only when the scenario was $1,500 did low-income shoppers experience a 13-point drop—because part of their brain was busy calculating how to pay rent and buy groceries.',
          psychologicalAnalysis: 'Scarcity is not a personal character flaw; it is a severe, measurable tax on human working memory.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'FAFSA Financial Aid Simplification (Bettinger et al., 2012)',
      headline: 'Removing Administrative Sludge Raised College Enrollment by 29%',
      problemSummary: 'Why do millions of qualified low-income high school seniors fail to claim free federal Pell Grants for college?',
      behavioralMechanism: 'The legacy FAFSA form was longer and more complex than IRS Form 1040—imposing a massive Cognitive Bandwidth Tax on families already juggling multiple jobs. In a landmark randomized trial, Bettinger et al. (2012) had tax preparers auto-populate the FAFSA using existing tax return data in 8 minutes. Simply removing the form friction—without changing the grant amount by a single dollar—increased actual college attendance by 29%!',
      experimentSetup: 'Randomized controlled trial with H&R Block across low-income families.',
      empiricalData: {
        labelA: 'Standard Information Brochure Only',
        valueA: '0% increase in college enrollment',
        labelB: '8-Minute Pre-Filled Form Assistance (Zero Bandwidth Tax)',
        valueB: '+29% increase in college enrollment & completion',
        metricDescription: 'Reducing cognitive load unlocks life-changing decisions.'
      },
      ethicalTakeaway: 'Public programs and consumer cancellation flows should never weaponize paperwork ("Sludge") to Ration access.',
      interactiveComparison: {
        optionA: { title: 'Artificial Scarcity Dark Pattern', subtitle: '"ONLY 1 SEAT LEFT! 02:14 remaining before price doubles!"', tag: 'Weaponized Tunneling' },
        optionB: { title: 'Bandwidth-Preserving UX', subtitle: '24-hour free price hold + auto-filled checkout.', tag: 'Restores Executive Control' },
        question: 'Why do shady travel sites combine countdown timers with "Only 1 Room Left" badges?',
        answerExplanation: 'To deliberately induce Scarcity Tunneling! When your working memory is hijacked by fear of losing the room, you lack the bandwidth to open a new browser tab and see the hotel is $40 cheaper elsewhere.'
      }
    },
    sandbox: {
      title: 'Cognitive Bandwidth & Tunneling Simulator',
      subtitle: 'Simulate how Scarcity Pressure, Unexpected Shocks, and Environmental Slack allocate Working Memory.',
      type: 'scarcity-bandwidth',
      parameters: [
        { id: 'scarcityPressure', name: 'Baseline Scarcity Pressure (Time / Money)', symbol: 'S', min: 0, max: 100, step: 5, defaultValue: 65, description: 'Ongoing scarcity of budget, time, or sleep', unit: '%' },
        { id: 'shockMagnitude', name: 'Acute Unexpected Shock ($1,500 Bill)', symbol: 'Shock', min: 0, max: 100, step: 5, defaultValue: 55, description: 'Sudden emergency triggering mental juggling', unit: '%' },
        { id: 'slackBuffer', name: 'Environmental Slack & Automation', symbol: 'Slack', min: 0, max: 100, step: 5, defaultValue: 30, description: 'Emergency savings, auto-fill UX, or grace buffers', unit: '%' }
      ],
      explanationText: 'Watch how raising Environmental Slack (auto-fill, emergency buffers) shrinks the red Tunneling Tax and restores green Executive Bandwidth!'
    },
    quiz: [
      {
        id: 'sb_q1',
        question: 'In Mullainathan and Shafir’s Scarcity framework, what is "Tunneling"?',
        options: [
          'Long-term diversified portfolio planning.',
          'Hyper-focusing on an immediate scarcity crisis inside the tunnel while neglecting high-return tasks (like preventive health or fee avoidance) outside the tunnel.',
          'Underground infrastructure investment.',
          'Reading academic papers from start to finish.'
        ],
        correctIndex: 1,
        explanation: 'Scarcity captures attention on the immediate fire (producing a short-term "focus dividend") at the severe cost of ignoring everything outside the tunnel.',
        conceptTaught: 'Tunneling & Bandwidth Tax'
      }
    ]
  },
  {
    id: 'social-game-theory',
    title: 'Behavioral Game Theory, Fairness & Public Goods',
    shortTitle: 'Ultimatum & Public Goods',
    category: 'time-social',
    pioneers: ['Werner Güth', 'Elinor Ostrom', 'Ernst Fehr', 'Simon Gächter'],
    year: 1982,
    tagline: 'Humans are not selfish automatons: we burn our own money to punish unfair Ultimatum offers, and sustain Commons cooperation when peer reputation is visible.',
    coreEquation: 'U_i(x) = x_i − α_i · max(x_j − x_i, 0) − β_i · max(x_i − x_j, 0)   [Fehr-Schmidt]',
    coreEquationExplanation: 'In Fehr & Schmidt’s (1999) Inequity Aversion utility function, α_i measures Disadvantageous Inequity Aversion (envy/anger at getting less than a peer) and β_i measures Advantageous Inequity Aversion (guilt).',
    homoEconomicusView: 'In an Ultimatum Game with $100, a rational Responder will accept a $1 offer ($1 > $0), and in a Public Goods Game, rational players will contribute $0 (100% Free-Riding).',
    humanRealityView: 'Across cultures, Responders routinely reject Ultimatum offers below $25–$30—choosing ($0, $0) to punish a greedy Proposer! And in Public Goods games (Fehr & Gächter 2000; Nobel Laureate Elinor Ostrom), most humans are "Conditional Cooperators" who contribute generously as long as free-riders face peer transparency or sanctions.',
    keyConcepts: [
      'Ultimatum Game & Altruistic Punishment (Güth 1982; Fehr & Gächter 2000)',
      'Inequity Aversion Utility (Fehr & Schmidt 1999)',
      'Reference Transaction Fairness in Pricing (Kahneman, Knetsch & Thaler 1986)',
      'Elinor Ostrom’s 8 Design Principles for Governing the Commons (Nobel 2009)'
    ],
    scientistDebate: {
      scientistA: { name: 'Ernst Fehr & Elinor Ostrom', affiliation: 'U. of Zurich & Indiana University', stance: 'Strong reciprocity and self-governed peer norms allow human communities to solve public-goods dilemmas without Leviathan coercion.' },
      scientistB: { name: 'Ken Binmore', affiliation: 'University College London', stance: 'Fairness norms in one-shot lab games are spillover habits from repeated real-world markets where reputation matters.' },
      coreDebateQuestion: 'Why do consumers boycott companies that raise prices during snowstorms or emergencies?',
      empiricalConsensus: 'Kahneman, Knetsch & Thaler (1986) proved that consumers accept price increases driven by rising supplier costs, but fiercely punish price gouging driven purely by temporary crisis demand.'
    },
    developerTakeaway: 'When building community platforms, marketplaces, or open-source ecosystems (Wikipedia, StackOverflow, GitHub), visible contribution histories and graduated peer moderation prevent free-rider collapse.',
    experiment: {
      title: 'The Snowstorm Shovel & Ultimatum Fairness Lab',
      hypothesis: 'You will sacrifice personal financial gain—or boycott a merchant—when a transaction violates fairness norms.',
      steps: [
        {
          id: 'ultimatum_split',
          prompt: 'Part 1 (Ultimatum Game): A stranger is given $100 to split with you. They propose keeping $85 for themselves and offering you $15. If you accept, you get $15 and they get $85. If you reject, you BOTH get $0. What do you do?',
          contextText: 'Subgame-perfect Nash equilibrium says accept any amount > $0.',
          type: 'binary-gamble',
          options: [
            { id: 'reject_15', label: 'REJECT the $15 offer (Both walk away with $0)', detail: 'Pay $15 to punish an unfair 85/15 split', badge: 'Inequity Aversion', isBiased: true },
            { id: 'accept_15', label: 'ACCEPT the $15 offer ($15 is better than $0)', detail: 'Pure material payoff maximization', badge: 'Homo Economicus', isRational: true }
          ]
        },
        {
          id: 'shovel_fairness',
          prompt: 'Part 2 (Kahneman, Knetsch & Thaler 1986): The morning after a heavy blizzard, a local hardware store raises the price of snow shovels from $15 to $30. How do consumers react?',
          contextText: 'Evaluate market-clearing surge pricing vs. Reference Transaction Fairness.',
          type: 'product-choice',
          options: [
            { id: 'boycott_store', label: '82% rate the price hike as "Unfair" and boycott the store in the future', detail: 'Violates the Reference Transaction norm (exploiting acute desperation)', badge: 'Empirical Human Reality', isRational: true },
            { id: 'praise_efficiency', label: 'Consumers applaud the store for efficient supply-and-demand allocation', detail: 'Standard textbook microeconomic view', badge: 'Textbook View' }
          ]
        }
      ],
      calculateResult: (answers) => {
        const punished = answers['ultimatum_split'] === 'reject_15';
        return {
          userClassification: punished ? 'Strong Reciprocity & Fairness Enforcer' : 'Neoclassical Payoff Maximizer',
          metricName: 'Disadvantageous Inequity Aversion (α)',
          userMetric: punished ? 'High Fairness Enforcement (Rejected 15% Split)' : 'Material Utility Focus (Accepted 15%)',
          rationalBenchmark: 'Accept ≥ $0.01; Ignore fairness norms',
          empiricalHumanBenchmark: 'Güth (1982) & KKT (1986): >60% reject 15% offers; 82% condemn blizzard price gouging!',
          verdict: punished
            ? 'You sacrificed $15 of real money to prevent a greedy partner from walking away with $85! Neuroimaging (Sanfey et al., 2003) shows unfair offers activate the anterior insula (visceral disgust).'
            : 'You pocketed the $15! While materially rational in a one-shot game, businesses that ignore fairness norms suffer devastating long-term boycotts.',
          psychologicalAnalysis: 'Human civilization scaled because Altruistic Punishment makes selfish exploitation unprofitable.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Wikipedia Commons Governance & Uber Emergency Surge Caps',
      headline: 'How Fairness Norms Make or Break Digital Marketplaces',
      problemSummary: 'Why did Uber face global outrage when dynamic pricing charged 8x normal fares during blizzards and emergencies—and how does Wikipedia prevent free-rider vandalism without paying editors?',
      behavioralMechanism: 'During a blizzard, Uber’s algorithm rationally raised prices to attract more drivers onto icy roads. However, consumers perceived 8x emergency surge pricing as a violation of Kahneman, Knetsch & Thaler’s "Dual Entitlement" fairness norm—triggering mass app deletions until Uber instituted automated disaster surge caps. Meanwhile, Wikipedia exemplifies Elinor Ostrom’s Commons principles: transparent talk pages, visible reputation barnstars, and graduated peer blocks sustain 60M+ articles.',
      experimentSetup: 'Fehr & Gächter (2000, American Economic Review) tested 10-round Public Goods games with and without peer punishment.',
      empiricalData: {
        labelA: 'Public Goods Without Peer Accountability',
        valueA: 'Cooperation decays to <15% by Round 10',
        labelB: 'Public Goods With Peer Reputation & Sanctions',
        valueB: 'Cooperation rises to 85%–95%!',
        metricDescription: 'Conditional cooperators thrive when free-riders cannot exploit the group.'
      },
      ethicalTakeaway: 'Dynamic pricing algorithms must include ethical guardrails during emergencies, and community platforms must empower transparent peer norms.',
      interactiveComparison: {
        optionA: { title: 'Anonymous Unmoderated Commons', subtitle: 'Free-riders exploit conditional cooperators until trust collapses.', tag: 'Tragedy of the Commons' },
        optionB: { title: 'Ostrom Commons Architecture', subtitle: 'Visible reputation + peer governance + graduated sanctions.', tag: '90% Sustained Cooperation' },
        question: 'Why did Elinor Ostrom win the 2009 Nobel Prize in Economics?',
        answerExplanation: 'She disproved the dogma that shared resources ("The Commons") inevitably collapse unless privatized or nationalized—showing how communities self-organize durable rules!'
      }
    },
    sandbox: {
      title: 'Public Goods Cooperation & Fairness Decay Simulator',
      subtitle: 'Simulate a 10-round Commons game by adjusting the Public Multiplier, Peer Sanction Strength, and Initial Trust.',
      type: 'public-goods-decay',
      parameters: [
        { id: 'multiplier', name: 'Public Pool Multiplier (MPCR)', symbol: 'M', min: 1.2, max: 3.0, step: 0.1, defaultValue: 1.8, description: 'Multiplier applied to community contributions' },
        { id: 'punishmentCost', name: 'Peer Transparency & Sanction Norm', symbol: 'S', min: 0, max: 100, step: 5, defaultValue: 25, description: 'Ostrom peer monitoring and accountability against free-riding', unit: '%' },
        { id: 'initialCoop', name: 'Initial Conditional Cooperator Share', symbol: 'C_0', min: 20, max: 95, step: 5, defaultValue: 68, description: 'Round 1 baseline trust level', unit: '%' }
      ],
      explanationText: 'Notice that when Peer Transparency & Sanction Norm is below 35%, cooperation decays downward over 10 rounds; raise it above 55% to watch cooperation climb toward 95%!'
    },
    quiz: [
      {
        id: 'sgt_q1',
        question: 'In repeated Public Goods Games (Fehr & Gächter, 2000), why does group cooperation typically decay toward zero when there is no peer transparency or sanctioning?',
        options: [
          'Players forget the rules of arithmetic.',
          'Most humans are "Conditional Cooperators" who start generous, but lower their contributions when they see selfish free-riders profiting without consequence.',
          'The multiplier turns negative.',
          'Players prefer losing money.'
        ],
        correctIndex: 1,
        explanation: 'Conditional cooperators refuse to be "suckers" for free-riders; introducing peer reputation or sanctioning protects conditional cooperators and sustains ~90% cooperation.',
        conceptTaught: 'Conditional Cooperation & Altruistic Punishment'
      }
    ]
  },
  {
    id: 'ambiguity-vs-risk-paradigms',
    title: 'Ambiguity vs. Explicit Risk & Experimental Elicitation (BART, BRET, CCT, CGT, GDT)',
    shortTitle: 'Risk Elicitation Paradigms',
    category: 'time-social',
    pioneers: ['Decision Under Uncertainty', 'Experimental Risk Psychometrics'],
    year: 2013,
    tagline:
      'Behavioral risk measures diverge sharply across Ambiguous vs. Explicit probabilities, Hot vs. Cold affect, and whether busted trials censor intended decisions.',
    coreEquation:
      'RiskMetric = f(ExplicitOdds vs. Ambiguity, AffectiveFeedback, UncensoredStopPoint)',
    coreEquationExplanation:
      'Standard BART censors burst trials (scored via Adjusted Mean Pumps), whereas Automatic BART and BRET record exact intended targets uncensored, and CCT splits Hot affective flips from Cold analytical choices.',
    homoEconomicusView:
      'A person possesses a single stable CRRA risk-aversion parameter r that predicts identical risk behavior whether probabilities are ambiguous, explicit, or sequential.',
    humanRealityView:
      'People show Ambiguity Aversion (cautious under hidden odds), behave far more impulsively in "Hot" card-by-card sequential modes (CCT-Hot, manual BART) than in "Cold" upfront modes (CCT-Cold, Automatic BART), and change risk appetite drastically when starting with a loss-framed endowment!',
    keyConcepts: [
      'Ambiguous Uncertainty (BART, Loss-BART) vs. Explicit Odds (Known-BART, BRET, CGT, GDT)',
      'Data Censoring & Truncation (Manual BART Popped Trials vs. Uncensored BRET / Auto-BART)',
      '"Hot" Affective Sequential Risk vs. "Cold" Deliberative Planning (Columbia Card Task)',
      'Temporal Impulsivity vs. Probabilistic Risk (Delay Discounting Certainty Horizon)'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Sequential Behavioral Analogue School',
        affiliation: 'Clinical & Neurocognitive Psychometrics',
        stance:
          'Dynamic tasks like BART and CCT-Hot capture real-world emotional arousal, motor impulsivity, and incremental feedback that static gambles miss.'
      },
      scientistB: {
        name: 'Structural Econometric Elicitation School',
        affiliation: 'Experimental Economics',
        stance:
          'Explicit uncensored tasks like BRET and Auto-BART prevent truncation bias and measure clean CRRA utility curvature without confounding learning or fatigue.'
      },
      coreDebateQuestion:
        'Why do correlations between clinical risk tasks (BART, IGT) and economic risk tasks (BRET, CGT) frequently diverge?',
      empiricalConsensus:
        'Because risk-taking is domain- and process-specific: tasks vary systematically across Ambiguity vs. Risk, Learning vs. Static Odds, and Hot Affect vs. Cold Executive Control.'
    },
    developerTakeaway:
      'Switch to the "Task Lab (13)" tab in the top bar to test every single paradigm interactively (BART variants, BRET, CCT Hot/Cold, CGT, GDT, Devil’s Task, and Delay Discounting).',
    experiment: {
      title: 'The Censoring & Hot-vs-Cold Risk Paradox',
      hypothesis:
        'Recording intended stop counts before outcome reveal avoids censoring bias, and Cold upfront planning produces more cautious targets than Hot sequential clicking.',
      steps: [
        {
          id: 'censoring_step',
          prompt:
            'In classic manual BART, a participant intended to pump 20 times, but the balloon popped on pump #8. If you analyze raw average pumps across ALL trials, what happens to your measurement?',
          contextText: 'Compare manual BART censoring vs. Automatic BART / BRET uncensored recording.',
          type: 'product-choice',
          options: [
            {
              id: 'truncated_bias',
              label: 'Downward Truncation Bias: Popped trials undercount true risk propensity unless excluded (Adjusted Mean Pumps) or elicited upfront (BRET / Auto-BART)',
              detail: 'Early pops mask how high the participant actually intended to go',
              badge: 'Psychometric Censoring Effect',
              isRational: true
            },
            {
              id: 'unbiased_raw',
              label: 'Zero bias: Pump #8 equals the participant’s true intended risk limit',
              detail: 'Confuses stochastic burst event with planned stopping point',
              badge: 'Truncation Error'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const right = answers['censoring_step'] === 'truncated_bias';
        return {
          userClassification: right ? 'Risk Psychometrics Specialist' : 'Raw-Mean Observer',
          metricName: 'Elicitation Bias Control',
          userMetric: right ? 'Corrected Censoring & Hot/Cold Confounds' : 'Uncorrected Burst Truncation',
          rationalBenchmark: 'Separate intended risk limit from random realization',
          empiricalHumanBenchmark: 'Lejuez et al. (2002) & Crosetto/Filippin (2013): Adjusted Pumps & BRET were specifically created to solve burst censoring',
          verdict: right
            ? 'Correct! That exact truncation problem inspired Adjusted Mean Pumps on manual BART, Automatic BART upfront input, and BRET’s reveal-after-stopping 10×10 grid!'
            : 'Counting popped trials at their burst number artificially shrinks measured risk-taking among aggressive risk-seekers.',
          psychologicalAnalysis:
            'Choosing between BART, Auto-BART, BRET, CGT, CCT, and GDT depends on whether you want to isolate ambiguity, motor impulsivity, hot affect, or pure executive probability weighting.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Behavioral Risk Profiling Across Clinical, Youth & Economic Cohorts',
      headline: 'Matching the Right Elicitation Task to the Research Question',
      problemSummary:
        'Using the wrong risk paradigm conflates ambiguity aversion, reward learning, motor impulsivity, and time preference.',
      behavioralMechanism:
        'Taxonomic comparison across the 13 experimental tasks separates: (1) Ambiguous uncertainty (BART, Loss-BART, IGT), (2) Mixed associative cue learning (BELT), (3) Explicit known risk (Known-BART, BRET, CGT, CCT, Devil’s Task, GDT), and (4) Certain intertemporal impatience (Delay Discounting). Try all 13 directly inside Task Lab (13)!',
      experimentSetup:
        'Multi-paradigm psychometric comparison across Hot/Cold, Gain/Loss, and Ambiguous/Explicit dimensions.',
      empiricalData: {
        labelA: 'Manual BART Raw All-Trial Mean',
        valueA: 'Underestimates risk-seekers due to burst censoring',
        labelB: 'BRET & Auto-BART Uncensored Elicitation',
        valueB: '100% uncensored risk preference observation',
        metricDescription: 'Design choice eliminates confounding between stochastic bursts and intended risk.'
      },
      ethicalTakeaway:
        'Age-appropriate incentives (like BART-Y prize tiers) and non-deceptive explicit odds ensure fair risk assessment across diverse populations.',
      interactiveComparison: {
        optionA: { title: 'Classic Manual BART', subtitle: 'Captures incremental tension & motor impulsivity under ambiguity.', tag: 'Hot Ambiguous Risk' },
        optionB: { title: 'BRET 10×10 Grid / CGT', subtitle: 'Captures pure uncensored economic risk aversion under explicit odds.', tag: 'Explicit Structural Risk' },
        question: 'When should a researcher pick Columbia Card Task (CCT) over Cambridge Gambling Task (CGT)?',
        answerExplanation:
          'Pick CCT when you want to directly measure the gap between Hot affective sequential risk-taking and Cold analytical planning on the exact same explicit-odds deck!'
      }
    },
    sandbox: {
      title: '2×2 Risk Elicitation & Hot/Cold Taxonomy Map',
      subtitle:
        'Adjust Ambiguity Aversion, Hot Affective Arousal, Risk Tolerance, and Burst Censoring Cutoff to see how paradigms map and how censoring distorts raw BART means.',
      type: 'risk-elicitation-matrix',
      parameters: [
        { id: 'ambiguityAversion', name: 'Ambiguity Sensitivity', symbol: 'Amb', min: 0, max: 100, step: 5, defaultValue: 60, description: 'Extra caution when explosion odds are hidden vs. explicit', unit: '%' },
        { id: 'hotAffectiveState', name: 'Hot Sequential Arousal', symbol: 'Hot', min: 0, max: 100, step: 5, defaultValue: 70, description: 'Incremental excitement boosting CCT-Hot & manual BART clicks', unit: '%' },
        { id: 'riskTolerance', name: 'Baseline Risk Tolerance', symbol: 'R_0', min: 10, max: 95, step: 5, defaultValue: 65, description: 'Intended stopping point (% of max capacity)', unit: '%' }
      ],
      explanationText:
        'Compare Intended Risk (BRET / Auto-BART) against Censored Raw BART Mean and see the Hot-minus-Cold Affective Risk Gap!'
    },
    quiz: [
      {
        id: 'rev_q1',
        question: 'Why does the Bomb Risk Elicitation Task (BRET) reveal the bomb location ONLY after the participant stops collecting boxes?',
        options: [
          'To hide the total number of boxes in the grid.',
          'To prevent data truncation/censoring so intended risk choices are observed even on trials containing the bomb.',
          'To force participants into hot emotional button-mashing.',
          'To convert risk into a temporal delay discounting task.'
        ],
        correctIndex: 1,
        explanation:
          'Unlike manual BART—where popping interrupts and truncates intended pumps—revealing the bomb post-choice lets BRET observe every participant’s true stopping point k.',
        conceptTaught: 'Censoring Prevention in BRET'
      }
    ]
  },
  {
    id: 'somatic-marker-reversal-learning',
    title: 'Affective Learning, Somatic Markers & Reversal Tasks (IGT & BELT)',
    shortTitle: 'Somatic Markers & IGT / BELT',
    category: 'time-social',
    pioneers: ['Somatic Marker Hypothesis', 'Associative Reversal Learning'],
    year: 1994,
    tagline:
      'In opaque reward–punishment environments (Iowa Gambling Task & BELT), anticipatory emotional signals ("somatic markers") guide adaptive shifts away from high-reward net-losing traps before conscious insight catches up.',
    coreEquation:
      'NetLearningScore = Σ(Advantageous C + D) − Σ(Disadvantageous A + B)',
    coreEquationExplanation:
      'Over five 20-trial blocks (100 trials total), healthy learners shift from seductive high-payout Decks A/B (+$100 with massive penalties) to steady net-positive Decks C/D (+$50 with mild penalties), yielding positive Net Scores.',
    homoEconomicusView:
      'Agents calculate exact expected value on every deck within 4 draws and switch instantaneously to Decks C and D.',
    humanRealityView:
      'Early trials lure almost everyone toward Decks A & B ($100 bills feel twice as exciting as $50)! Neurologically intact decision-makers gradually develop anticipatory skin-conductance "gut warnings" before touching A/B—and in BELT, adapt pump limits differently across Fixed-Low, Fixed-High, and Variable color cues.',
    keyConcepts: [
      'Iowa Gambling Task 4-Deck Asymmetry (High-Reward Traps A/B vs. Steady C/D)',
      'Somatic Marker Hypothesis (Pre-Conscious Emotional Guidance)',
      'Balloon Emotional Learning Task (BELT: Fixed vs. Variable Cue Adaptation)',
      'Feedback Sensitivity & Perseveration Under Reversal'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Somatic Marker Affective Theory',
        affiliation: 'Affective Neuroscience',
        stance:
          'Visceral emotional signals generated in ventromedial prefrontal circuits steer humans away from catastrophic decks before explicit rule verbalization occurs.'
      },
      scientistB: {
        name: 'Cognitive Awareness & Working-Memory Account',
        affiliation: 'Cognitive Decision Modeling',
        stance:
          'Successful IGT performance correlates with explicit contingency awareness and working memory tracking recent net losses, especially on Deck B (rare huge loss).'
      },
      coreDebateQuestion:
        'Do gut somatic feelings or explicit frequency tracking drive reversal learning across 100 IGT trials?',
      empiricalConsensus:
        'Both operate sequentially: emotional discomfort flags dangerous decks early, while explicit reversal tracking consolidates positive (C+D) − (A+B) block slopes.'
    },
    developerTakeaway:
      'Play both the 4-deck Iowa Gambling Task and the 3-color BELT inside "Task Lab (13)" to experience firsthand how seductive +$100 rewards mask negative expected value!',
    experiment: {
      title: 'The Seductive Deck B Trap Diagnostic',
      hypothesis:
        'Rare large penalties (Deck B: +$100 × 9, −$1,250 × 1) deceive learners longer than frequent moderate penalties (Deck A).',
      steps: [
        {
          id: 'igt_trap',
          prompt:
            'In the Iowa Gambling Task, Decks A and B both yield −$250 net loss per 10 cards, yet Deck A hits you with −$250 every 2nd card while Deck B gives nine straight +$100 wins before a single −$1,250 crash. Why do many learners keep picking Deck B?',
          contextText: 'Known in IGT literature as the "Prominent Deck B Phenomenon."',
          type: 'product-choice',
          options: [
            {
              id: 'freq_bias',
              label: 'Gain-Frequency Illusion: 90% win frequency feels safe despite devastating negative Expected Value',
              detail: 'Humans weight win/loss frequency more intuitively than rare extreme variance',
              badge: 'Empirical IGT Pattern',
              isRational: true
            },
            {
              id: 'equal_avoid',
              label: 'Learners avoid Deck A and Deck B equally from Trial 1 because their EV is identical (−$25/card)',
              detail: 'Assumes immediate Expected Value equivalence recognition',
              badge: 'Rational EV Equivalence'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const right = answers['igt_trap'] === 'freq_bias';
        return {
          userClassification: right ? 'Affective Reversal Strategist' : 'Expected-Value Idealist',
          metricName: 'Frequency vs. Magnitude Insight',
          userMetric: right ? 'Identified Prominent Deck B Bias' : 'Assumed Instant EV Equivalence',
          rationalBenchmark: 'Avoid A & B equally based on −$25/draw EV',
          empiricalHumanBenchmark: 'IGT studies show healthy controls still over-select Deck B relative to Deck A due to 90% win frequency',
          verdict: right
            ? 'Exactly right! High win frequency masks catastrophic tail risk—explaining why BELT and IGT separate feedback sensitivity from pure impulsivity.'
            : 'Even though A and B share identical −$250/10-card expected loss, rare tail shocks make Deck B seductively sticky.',
          psychologicalAnalysis:
            'Associative learning tasks reveal how reward frequency vs. punishment magnitude shapes real-world financial and habit traps.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Ventromedial Prefrontal & Adolescent Feedback-Learning Studies',
      headline: 'Separating Impulsivity from Associative Cue Learning (IGT & BELT)',
      problemSummary:
        'A risky consumer or clinical choice can stem either from failing to learn environmental odds or from knowing the danger and acting anyway.',
      behavioralMechanism:
        'While standard BART cannot tell whether high pumping reflects fearless impulsivity or slow learning, BELT introduces three colored balloons (Fixed-Low, Fixed-High, Variable) alongside IGT’s 100-trial 4-deck reversal schedule—isolating feedback sensitivity from baseline risk appetite.',
      experimentSetup:
        '5-block (20-trial/block) IGT Net Score tracking and 3-color BELT adaptive pump curves.',
      empiricalData: {
        labelA: 'Impaired Feedback / High Impulsivity Trajectory',
        valueA: 'Negative Block 1–5 Net Score (< 0)',
        labelB: 'Adaptive Somatic Learning Trajectory',
        valueB: 'Climbs from −8 (Block 1) to +14 (Block 5)',
        metricDescription: 'Net advantageous shift measures experiential reversal learning.'
      },
      ethicalTakeaway:
        'Products with rare hidden catastrophic fees ("Deck B pricing") exploit human gain-frequency illusions and warrant clear upfront cost disclosure.',
      interactiveComparison: {
        optionA: { title: 'Deck A/B Pricing Structure', subtitle: 'Frequent small rewards/discounts hiding rare massive penalty fees.', tag: 'Negative-EV Trap' },
        optionB: { title: 'Transparent Deck C/D Structure', subtitle: 'Steady predictable value with zero tail-shock traps.', tag: 'Sustainable Choice' },
        question: 'How does BELT improve on single-color BART when studying behavioral adaptation?',
        answerExplanation:
          'By pairing distinct visual color cues with fixed-low, fixed-high, and variable breaking points, BELT measures whether a participant learns environmental regularities!'
      }
    },
    sandbox: {
      title: '100-Trial IGT & BELT Reversal Learning Simulator',
      subtitle:
        'Adjust Punishment Sensitivity, Learning Rate, and Reward Impulsivity to trace the 5-block IGT Net Score (C+D) − (A+B) and BELT color adaptation.',
      type: 'igt-learning-curve',
      parameters: [
        { id: 'punishmentSensitivity', name: 'Punishment Sensitivity (Somatic Signal)', symbol: 'P_s', min: 10, max: 100, step: 5, defaultValue: 70, description: 'Emotional weight placed on deck penalties and pops', unit: '%' },
        { id: 'learningRate', name: 'Associative Learning Rate (α)', symbol: 'α', min: 10, max: 100, step: 5, defaultValue: 65, description: 'Speed of updating beliefs across 5 trial blocks & BELT colors', unit: '%' },
        { id: 'rewardImpulsivity', name: 'Immediate Gain Impulsivity (+$100 Pull)', symbol: 'Imp', min: 10, max: 100, step: 5, defaultValue: 40, description: 'Attraction to high immediate payouts on Decks A & B', unit: '%' }
      ],
      explanationText:
        'Watch the 5-block IGT Net Score curve climb into positive teal territory (> 0) as Punishment Sensitivity and Learning Rate overcome Gain Impulsivity!'
    },
    quiz: [
      {
        id: 'igt_q1',
        question: 'In the Iowa Gambling Task (IGT), what does a rising Net Score (C + D) − (A + B) across Blocks 1 through 5 indicate?',
        options: [
          'Growing preference for high-risk, net-losing decks.',
          'Successful experiential learning shifting selections away from seductive net-losing Decks A/B toward advantageous Decks C/D.',
          'Random button clicking with zero learning.',
          'Increasing temporal delay discounting.'
        ],
        correctIndex: 1,
        explanation:
          'Decks C and D yield smaller immediate gains (+$50) but net positive long-run returns; shifting toward C+D yields positive Net Scores.',
        conceptTaught: 'IGT Net Advantageous Learning Score'
      }
    ]
  }
];
