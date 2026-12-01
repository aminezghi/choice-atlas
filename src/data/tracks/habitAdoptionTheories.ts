import { TheoryModule } from '../../types';

export const HABIT_ADOPTION_THEORIES: TheoryModule[] = [
  {
    id: 'diffusion-of-innovations',
    title: 'Diffusion of Innovations & Crossing the Chasm',
    shortTitle: 'Diffusion of Innovations',
    category: 'habit-adoption',
    pioneers: ['Everett M. Rogers', 'Frank Bass', 'Geoffrey A. Moore'],
    year: 1962,
    tagline: 'New ideas and products spread through society in an S-curve across 5 distinct psychographic tribes—with a perilous chasm between Early Adopters and the pragmatic Majority.',
    coreEquation: 'dN(t)/dt = (p + q · [N(t)/M]) · (M − N(t))   [Bass Diffusion Equation]',
    coreEquationExplanation: 'In the Bass Diffusion Model, p is the Coefficient of Innovation (external media/visionaries) and q is the Coefficient of Imitation (social word-of-mouth contagion among the majority).',
    homoEconomicusView: 'All market participants adopt a superior cost-saving technology simultaneously the instant net present value turns positive.',
    humanRealityView: 'Rogers (1962) showed that even when a hybrid corn seed increased yields by 20%, Iowa farmers took 12 years to adopt it—segregating into Innovators (2.5%), Early Adopters (13.5%), Early Majority (34%), Late Majority (34%), and Laggards (16%) based on social risk tolerance!',
    keyConcepts: [
      'The 5 Adopter Categories (2.5% → 13.5% → 34% → 34% → 16%)',
      'Crossing the Chasm (Geoffrey Moore: Visionaries want disruption; Pragmatists want safe social proof)',
      '5 Innovation Attributes (Relative Advantage, Compatibility, Complexity, Trialability, Observability)',
      'Bass Diffusion S-Curve (p = Innovation vs. q = Social Imitation)'
    ],
    scientistDebate: {
      scientistA: { name: 'Everett Rogers', affiliation: 'Stanford University', stance: 'Diffusion is fundamentally a social communication process driven by peer opinion leaders and observable trialability.' },
      scientistB: { name: 'Zvi Griliches', affiliation: 'Harvard University', stance: 'Adoption speed across regions is primarily explained by rational economic profitability differences, not sociological resistance.' },
      coreDebateQuestion: 'Why do people delay adopting blatantly beneficial innovations?',
      empiricalConsensus: 'Both economics and social networks matter: high Relative Advantage starts adoption among Innovators (2.5%), but Observability and peer imitation (q) are required to move the 68% Majority.'
    },
    developerTakeaway: 'Stop pitching "revolutionary cutting-edge disruption" once you hit 16% market share! Early Adopters buy a bold vision, but the Early Majority (34%) refuses to buy until they see a low-friction "Whole Product" used by trusted industry peers.',
    experiment: {
      title: 'The Chasm-Crossing Pitch Lab',
      hypothesis: 'A pitch that excites Early Adopters (Visionaries) will alienate the Early Majority (Pragmatists).',
      steps: [
        {
          id: 'chasm_step',
          prompt: 'Your AI startup has captured 15% of tech enthusiasts (Innovators & Early Adopters), but growth has stalled at "The Chasm." You are now pitching a pragmatic Early Majority hospital director. Which strategy crosses the chasm?',
          contextText: 'Geoffrey Moore (1991): Pragmatists care about risk reduction and vertical peer references.',
          type: 'product-choice',
          options: [
            { id: 'vision_pitch', label: 'Strategy A: "Be a pioneer! Our bleeding-edge beta neural net reimagines medicine from scratch!"', detail: 'Appeals to Innovators (2.5%), terrifies risk-averse Pragmatists (34%)', badge: 'Stalls in Chasm' },
            { id: 'pragmatic_pitch', label: 'Strategy B: "Used by 12 neighboring regional hospitals with 100% Epic EHR compatibility and turnkey staff training."', detail: 'High Compatibility, Observability, and vertical peer proof', badge: 'Crosses the Chasm', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['chasm_step'];
        const crossed = c === 'pragmatic_pitch';

        return {
          userClassification: crossed ? 'Chasm-Crossing Strategist' : 'Visionary-Trapped Marketer',
          metricName: 'Mainstream Majority Adoption Rate',
          userMetric: crossed ? 'Unlocked 34% Early Majority' : 'Capped at 16% Early Market',
          rationalBenchmark: 'Evaluate software purely on diagnostic accuracy',
          empiricalHumanBenchmark: 'Rogers & Moore: 80%+ of tech startups stall at the 16% mark by failing to pivot from Visionary to Pragmatist positioning',
          verdict: crossed
            ? 'Brilliant! Pragmatists (Early Majority) do not want to be guinea pigs. By emphasizing Compatibility (works with existing Epic EHR) and vertical peer references (12 regional hospitals), you bridged the Chasm!'
            : 'Words like "bleeding-edge" and "pioneer" act as repellent to the Early Majority, who wait for proven industry standards.',
          psychologicalAnalysis: 'Rogers identified five levers of adoption speed: Relative Advantage (+), Compatibility (+), Trialability (+), Observability (+), and Complexity (−).'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Apple iPod White Earbuds & Tesla Roadster-to-Model-3 Master Plan',
      headline: 'How Observability and Beachhead Markets Engineered Mass Diffusion',
      problemSummary: 'In 2001, MP3 players already existed, and electric cars were viewed as slow golf carts. How did iPod and Tesla cross the chasm?',
      behavioralMechanism: 'Steve Jobs made iPod cords starkly WHITE against black coats on subway trains—maximizing Rogers’ "Observability" attribute so every commuter saw the Early Adopters wearing them (boosting Bass imitation coefficient q). Tesla used a textbook Rogers staircase: Roadster ($109k for 2.5% Innovators) → Model S ($75k for 13.5% Early Adopters) → Model 3 ($35k + dense visible Supercharger network for the 34% Early Majority).',
      experimentSetup: 'Bass Diffusion curve fitting across consumer electronics (p = 0.02 external media, q = 0.42 social contagion).',
      empiricalData: {
        labelA: 'Low-Observability / High-Complexity Tech',
        valueA: '14 years to reach 50% adoption',
        labelB: 'High-Observability + Trialability Tech',
        valueB: '3.2 years to reach 50% adoption',
        metricDescription: 'Making usage publicly visible (Observability) triples the Bass imitation rate (q).'
      },
      ethicalTakeaway: 'When introducing public health innovations (e.g., water purification in developing villages), recruiting respected local opinion leaders is 10x more effective than outside broadcasts.',
      interactiveComparison: {
        optionA: { title: 'Early Adopters (13.5% Visionaries)', subtitle: 'Seek a dramatic competitive leap; tolerate bugs; ignore peers.', tag: 'Driven by p (Innovation)' },
        optionB: { title: 'Early Majority (34% Pragmatists)', subtitle: 'Seek incremental safe productivity; demand turnkey reliability and peer proof.', tag: 'Driven by q (Imitation)' },
        question: 'Why does a product’s growth often dip right after Early Adopters finish buying?',
        answerExplanation: 'That dip is "The Chasm": Early Adopters are saturated, and the Early Majority is waiting to see another Early Majority peer adopt first!'
      }
    },
    sandbox: {
      title: 'Rogers & Bass Diffusion S-Curve Simulator',
      subtitle: 'Tune Innovation Appeal (p), Social Word-of-Mouth Contagion (q), and Complexity Friction to model market penetration over time.',
      type: 'rogers-diffusion-curve',
      parameters: [
        { id: 'innovationP', name: 'Innovation / Media Appeal (p)', symbol: 'p', min: 1, max: 15, step: 1, defaultValue: 4, description: 'External marketing & visionary pull (scales 0.01–0.15)', unit: '%' },
        { id: 'imitationQ', name: 'Social Contagion / Observability (q)', symbol: 'q', min: 10, max: 80, step: 5, defaultValue: 45, description: 'Word-of-mouth peer imitation speed (scales 0.10–0.80)', unit: '%' },
        { id: 'complexityFriction', name: 'Onboarding Complexity Barrier', symbol: 'C_x', min: 0, max: 80, step: 5, defaultValue: 20, description: 'Chasm friction slowing mainstream crossover', unit: '%' }
      ],
      explanationText: 'Watch how raising Social Contagion (q) steepens the S-curve inflection point once adoption passes the 16% Chasm line!'
    },
    quiz: [
      {
        id: 'doi_q1',
        question: 'In Everett Rogers’ Diffusion of Innovations, what are the 5 innovation attributes that determine 49% to 87% of the variance in adoption speed?',
        options: [
          'Price, Promotion, Place, Product, Packaging.',
          'Relative Advantage, Compatibility, Complexity, Trialability, and Observability.',
          'Autonomy, Competence, Relatedness, Valence, Expectancy.',
          'Urgency, Scarcity, Social Proof, Authority, Liking.'
        ],
        correctIndex: 1,
        explanation: 'High Relative Advantage, Compatibility, Trialability, and Observability speed up adoption, while high Complexity slows it down.',
        conceptTaught: 'The 5 Attributes of Innovation'
      }
    ]
  },
  {
    id: 'transtheoretical-model',
    title: 'Transtheoretical Model (Stages of Behavior Change)',
    shortTitle: 'Stages of Change (TTM)',
    category: 'habit-adoption',
    pioneers: ['James O. Prochaska', 'Carlo C. DiClemente'],
    year: 1983,
    tagline: 'Behavior change is not a single binary event—it is a 5-stage spiral from Precontemplation and Contemplation through Preparation, Action, and Maintenance.',
    coreEquation: 'Stage Progression = f(Decisional Balance [Pros > Cons], Self-Efficacy, Stage-Matched Process)',
    coreEquationExplanation: 'Prochaska discovered the " Crossover Principle": in Precontemplation, Cons of changing outweigh Pros. To move someone to Action, Pros must increase by ~1 standard deviation while Cons decrease by ~0.5 SD.',
    homoEconomicusView: 'An agent either chooses Action or Non-Action instantaneously based on current net utility.',
    humanRealityView: 'Only ~20% of an at-risk or target population is actually ready for Action today (40% are in Precontemplation, 40% in Contemplation). Throwing "Buy Now / Act Today!" calls-to-action at Precontemplators triggers defensive resistance and 90% failure rates!',
    keyConcepts: [
      'Precontemplation (Not intending to act in next 6 months; unaware or demoralized)',
      'Contemplation (Aware of problem, weighing Pros vs. Cons, stuck in chronic ambivalence)',
      'Preparation → Action → Maintenance (Small steps → Overt change → Preventing relapse)',
      'Decisional Balance Crossover (Pros of change must cross above Cons before Action)'
    ],
    scientistDebate: {
      scientistA: { name: 'James Prochaska', affiliation: 'University of Rhode Island', stance: 'Matching interventions to a person’s current stage of readiness ("Stage-Matched Intervention") doubles long-term behavior change success.' },
      scientistB: { name: 'Robert West', affiliation: 'University College London', stance: 'PRIME Theory: Stage boundaries (e.g., 30 days vs. 6 months) are somewhat arbitrary; sudden Epiphany moments can vault people straight from Precontemplation to Action.' },
      coreDebateQuestion: 'Must people pass sequentially through every stage, or can they jump stages?',
      empiricalConsensus: 'While sudden epiphanies happen, 85%+ of lasting health, financial, and consumer habit changes progress through iterative readiness stages (often cycling through Relapse 3–4 times before Maintenance).'
    },
    developerTakeaway: 'Segment your users by Stage of Change! Give Precontemplators educational awareness content (no hard sell), Contemplators ROI/comparison calculators (to tip Pros > Cons), and Preparers a 1-click starter template.',
    experiment: {
      title: 'The Stage-Matched Intervention Diagnostic',
      hypothesis: 'Pushing an Action-oriented tool onto a Precontemplation user fails; matching the intervention to the stage unlocks progression.',
      steps: [
        {
          id: 'ttm_match',
          prompt: 'A user is in the CONTEMPLATION stage regarding retirement investing: they know they should invest, but feel ambivalent and worried about market crashes (Cons > Pros). Which intervention moves them forward?',
          contextText: 'Prochaska & DiClemente: Match the process of change to the current stage.',
          type: 'product-choice',
          options: [
            { id: 'mismatch_action', label: 'Intervention A (Action-Stage Hard Sell): "Wire $5,000 today before midnight or miss out!"', detail: 'Triggers anxiety and reactance in an ambivalent Contemplator', badge: 'Stage Mismatch' },
            { id: 'match_contemp', label: 'Intervention B (Decisional Balance Tool): Interactive visualizer showing how $50/mo auto-diversified index funds survived every crash since 1929.', detail: 'Directly lowers perceived Cons and raises Pros to achieve Crossover', badge: 'Stage-Matched', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['ttm_match'];
        const isMatched = c === 'match_contemp';

        return {
          userClassification: isMatched ? 'Stage-Matched Behavioral Clinician' : 'Premature Action Pusher',
          metricName: 'Stage Progression Rate',
          userMetric: isMatched ? '2.3x Progression to Preparation/Action' : '82% Drop-off / Reactance',
          rationalBenchmark: 'Present identical investment contract to all users',
          empiricalHumanBenchmark: 'Prochaska (1994): Stage-matched interventions succeed at more than double the rate of one-size-fits-all Action programs',
          verdict: isMatched
            ? 'Spot on! In Contemplation, the user is paralyzed by Decisional Balance (Pros ≈ Cons). Lowering the perceived Cons with historical safety data tips the balance and moves them into Preparation!'
            : 'Demanding immediate heavy Action from someone still in Contemplation triggers defensive avoidance.',
          psychologicalAnalysis: 'The biggest mistake in public health and product design is designing solely for the 20% of people in the Preparation/Action stage while ignoring the 80% in Precontemplation and Contemplation.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Noom, Smoking Cessation & B2B Inbound Funnel Architecture',
      headline: 'Why One-Size-Fits-All "Act Now!" Programs Fail 80% of Users',
      problemSummary: 'Traditional health programs and B2B sales teams treat every lead as ready to buy/act today, burning through 80% of their audience.',
      behavioralMechanism: 'Prochaska’s team studied thousands of smokers and weight-loss participants. When programs matched content to stage—Consciousness Raising for Precontemplation, Self-Reevaluation for Contemplation, Stimulus Control & Counter-Conditioning for Action/Maintenance—18-month success rates more than doubled.',
      experimentSetup: 'Randomized controlled trials comparing standard Action-oriented advice vs Transtheoretical Stage-Matched computer guidance.',
      empiricalData: {
        labelA: 'Standard Action-Only Program',
        valueA: '11% sustained 18-month change',
        labelB: 'Stage-Matched TTM Program',
        valueB: '26% sustained change (+136% lift)',
        metricDescription: 'Meeting users at their readiness stage prevents early dropout.'
      },
      ethicalTakeaway: 'Relapse is not failure—in TTM, relapse is an expected learning loop back to Contemplation/Preparation on a spiral staircase toward permanent Maintenance.',
      interactiveComparison: {
        optionA: { title: 'Precontemplation & Contemplation', subtitle: 'Needs cognitive/emotional shifts (Consciousness Raising, Pros > Cons).', tag: 'Early Stages (80%)' },
        optionB: { title: 'Action & Maintenance', subtitle: 'Needs behavioral mechanics (Reminders, Habit Stacking, Relapse Shields).', tag: 'Late Stages (20%)' },
        question: 'At which exact stage does the "Crossover" between Pros and Cons of changing occur?',
        answerExplanation: 'During the transition from Contemplation to Preparation/Action: Pros climb above Cons, unlocking commitment to act.'
      }
    },
    sandbox: {
      title: 'TTM Stage Spiral & Decisional Balance Crossover',
      subtitle: 'Adjust Perceived Pros of Change, Perceived Cons/Friction, and Relapse Shielding to move a population across the 5 stages.',
      type: 'stages-of-change-spiral',
      parameters: [
        { id: 'perceivedPros', name: 'Perceived Pros (Benefits Salience)', symbol: 'Pros', min: 10, max: 100, step: 5, defaultValue: 75, description: 'Clarity and emotional weight of benefits of changing', unit: '%' },
        { id: 'perceivedCons', name: 'Perceived Cons (Fear & Friction)', symbol: 'Cons', min: 10, max: 100, step: 5, defaultValue: 45, description: 'Perceived cost, embarrassment, or difficulty of change', unit: '%' },
        { id: 'maintenanceSupport', name: 'Environmental Relapse Shield', symbol: 'Env', min: 10, max: 100, step: 5, defaultValue: 70, description: 'Ongoing reminders, triggers, and social accountability', unit: '%' }
      ],
      explanationText: 'Watch the Decisional Balance indicator: when Perceived Pros > Perceived Cons, users cross the threshold from Contemplation into Preparation and Action!'
    },
    quiz: [
      {
        id: 'ttm_q1',
        question: 'In Prochaska & DiClemente’s Transtheoretical Model, what characterizes a person in the "Contemplation" stage?',
        options: [
          'They have already maintained the new habit for 6 months.',
          'They are aware of the problem and seriously considering change within the next 6 months, but are stuck weighing the Pros and Cons (ambivalence).',
          'They have zero awareness that a problem exists.',
          'They started the new behavior yesterday.'
        ],
        correctIndex: 1,
        explanation: 'Contemplation is defined by acute ambivalence—knowing where you want to go, but not yet ready to pay the cost of action.',
        conceptTaught: 'The Contemplation Stage'
      }
    ]
  },
  {
    id: 'fogg-behavior-model',
    title: 'Fogg Behavior Model (B = MAP) & Tiny Habits',
    shortTitle: 'Fogg Model (B = MAP)',
    category: 'habit-adoption',
    pioneers: ['B.J. Fogg'],
    year: 2009,
    tagline: 'A behavior happens at the exact moment three elements converge: Motivation, Ability (Simplicity), and a Prompt—above the Action Line.',
    coreEquation: 'Behavior (B) = Motivation (M) × Ability (A) × Prompt (P)',
    coreEquationExplanation: 'Motivation and Ability trade off along a curved Action Threshold: if a task is made radically simple (High Ability), even someone with near-zero Motivation will execute it when prompted!',
    homoEconomicusView: 'Minor UI friction (3 extra clicks or a 30-second delay) is economically negligible ($0.00 cost) and cannot prevent a rational user from claiming a valuable outcome.',
    humanRealityView: 'Motivation is a fickle, unreliable wave that crashes every evening. Ability (Simplicity) is reliable and architectural. Fogg showed that shrinking a behavior to a 30-second "Tiny Habit" anchored to an existing routine ("After I brush my teeth, I will floss 1 tooth") bypasses willpower depletion completely.',
    keyConcepts: [
      'The Action Line (Curved threshold trading off Motivation vs. Ability)',
      '6 Elements of Simplicity/Ability (Time, Money, Physical Effort, Mental Effort, Social Deviance, Routine)',
      '3 Types of Prompts (Spark = boosts motivation; Facilitator = makes it easier; Signal = simple reminder)',
      'Tiny Habits & Celebration (Anchor Moment → Tiny Behavior → Instant "Shine" Emotion)'
    ],
    scientistDebate: {
      scientistA: { name: 'B.J. Fogg', affiliation: 'Stanford Behavior Design Lab', stance: 'Emotions create habits, not mindless repetition! Feeling an instant burst of pride ("Shine") wires a tiny habit into the brain within days.' },
      scientistB: { name: 'Wendy Wood', affiliation: 'USC', stance: 'Context-cue automaticity takes an average of 66 days of consistent repetition in a stable environment before conscious control fully hands off to the basal ganglia.' },
      coreDebateQuestion: 'Are habits formed primarily by positive emotional celebration (Fogg) or context-stable repetition (Wood)?',
      empiricalConsensus: 'Both work in tandem: shrinking the initial behavior (Fogg Ability) ensures high daily consistency across the 66-day automaticity window (Wood).'
    },
    developerTakeaway: 'When users ignore your notification (Prompt), stop sending more notifications! Look at the B=MAP graph: a Prompt only fails because the user is below the Action Line—and it is 10x easier to move them right (increase Ability by removing steps) than up (increase Motivation).',
    experiment: {
      title: 'The Action Line Diagnostic Lab',
      hypothesis: 'Reducing friction (increasing Ability) succeeds where motivational lecturing fails.',
      steps: [
        {
          id: 'fogg_step',
          prompt: 'Users of your language-learning app keep ignoring the 8:00 PM push notification (Prompt) because they are exhausted after work (Motivation = 15%). How do you get them across the Action Line?',
          contextText: 'Apply B.J. Fogg’s Facilitator Prompt and Tiny Habit principle.',
          type: 'product-choice',
          options: [
            { id: 'spark_guilt', label: 'Option A (Motivation Spark): Send an intense email about how bilingualism boosts lifetime career earnings by $100,000', detail: 'Tries to force exhausted 8 PM Motivation from 15% to 90%', badge: 'Fails Below Line' },
            { id: 'facilitator_tiny', label: 'Option B (Ability Facilitator): Make the notification an interactive 1-tap widget: "Tap 1 word right on your lock screen to keep your streak alive (3 seconds)"', detail: 'Moves Ability to 98%—crosses the Action Line even at 15% Motivation!', badge: 'Crosses Action Line', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['fogg_step'];
        const isTiny = c === 'facilitator_tiny';

        return {
          userClassification: isTiny ? 'Stanford Behavior Architect' : 'Motivation-Dependent Designer',
          metricName: 'Prompt Conversion Rate',
          userMetric: isTiny ? '78% Daily Completion (Above Action Line)' : '9% Daily Completion (Below Action Line)',
          rationalBenchmark: 'Both options advance language learning',
          empiricalHumanBenchmark: 'Fogg (2009): Simplifying target behavior to <30 seconds increases habit adherence by 4x to 6x',
          verdict: isTiny
            ? 'Brilliant! At 8:00 PM, user Motivation is at rock bottom. By shrinking the required action to a 3-second lock-screen tap (Ability = 98%), the user sits above the curved Action Line and succeeds!'
            : 'Trying to pump up Motivation when someone is tired is like pushing water uphill. Always increase Ability (Simplicity) first!',
          psychologicalAnalysis: 'Fogg states that Ability is determined by the weakest of 6 links: Time, Money, Physical Effort, Brain Cycles (Mental Effort), Social Deviance, or Non-Routine.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Amazon 1-Click Patent & Duolingo Streak Freeze / 2-Minute Lesson',
      headline: 'How Moving Right on the Ability Axis Built Trillion-Dollar Habits',
      problemSummary: 'Why did Amazon patent "1-Click Ordering" in 1999 and defend it fiercely for 18 years?',
      behavioralMechanism: 'On the Fogg Behavior Model graph, standard e-commerce checkout required high Motivation (typing credit card, billing address, shipping address = Low Ability). Every time a shopper had a mild impulse (Motivation = 30%), the Prompt failed below the Action Line. Amazon 1-Click pushed Ability to 99%—so even a fleeting 20% impulse crossed the Action Line instantly.',
      experimentSetup: 'Checkout funnel conversion before and after enabling 1-Click ordering.',
      empiricalData: {
        labelA: 'Multi-Page Checkout (Low Ability)',
        valueA: 'Requires >70% Motivation to complete',
        labelB: '1-Click Checkout (Max Ability)',
        valueB: 'Converts at >20% Motivation (+$2.4B/yr)',
        metricDescription: 'Shifting right on the Ability axis captures massive low-motivation demand.'
      },
      ethicalTakeaway: 'When helping yourself break a BAD habit, invert B=MAP: remove the Prompt (hide the phone in another room) and reduce Ability (log out of social accounts so login takes 60 seconds).',
      interactiveComparison: {
        optionA: { title: 'Spark Prompt (Low Mot / High Abil)', subtitle: 'Adds inspiration when the task is already easy.', tag: 'Boosts Motivation' },
        optionB: { title: 'Facilitator Prompt (High Mot / Low Abil)', subtitle: 'Removes steps when the user wants to act but feels stuck.', tag: 'Boosts Ability' },
        question: 'What happens if you trigger a Signal Prompt ("Just do it!") when both Motivation and Ability are low?',
        answerExplanation: 'It annoys the user! A prompt fired below the Action Line creates frustration and causes users to mute notifications.'
      }
    },
    sandbox: {
      title: 'Fogg Behavior Model (B = MAP) Action Threshold Graph',
      subtitle: 'Position a user’s Motivation (Y-axis) and Ability/Ease (X-axis) to see if your Prompt lands above or below the curved Action Line.',
      type: 'fogg-action-curve',
      parameters: [
        { id: 'foggMotivation', name: 'User Motivation Level (M)', symbol: 'M', min: 5, max: 95, step: 5, defaultValue: 40, description: 'Current desire/energy to perform the behavior (Y-axis)', unit: '%' },
        { id: 'foggAbility', name: 'Task Simplicity / Ability (A)', symbol: 'A', min: 5, max: 95, step: 5, defaultValue: 80, description: 'Ease of execution — fewer clicks, less mental effort (X-axis)', unit: '%' }
      ],
      explanationText: 'The curved line is the Action Threshold ($M \\times A = 2400$). When the glowing dot is in the upper-right green zone, a Prompt triggers Behavior! In the lower-left red zone, Prompts fail.'
    },
    quiz: [
      {
        id: 'fbm_q1',
        question: 'According to B.J. Fogg’s Behavior Model (B = MAP), what are the three types of Prompts, and when should you use a "Facilitator Prompt"?',
        options: [
          'Use a Facilitator Prompt when the user has high Motivation but low Ability—the prompt works by making the behavior easier to do.',
          'Use a Facilitator Prompt when the user is asleep.',
          'Use a Facilitator Prompt to charge higher prices.',
          'Prompts work regardless of Motivation and Ability.'
        ],
        correctIndex: 0,
        explanation: 'A Spark boosts Motivation; a Facilitator boosts Ability (makes it easier); a Signal is a simple reminder when both Motivation and Ability are already high.',
        conceptTaught: 'Spark, Facilitator, and Signal Prompts'
      }
    ]
  }
];
