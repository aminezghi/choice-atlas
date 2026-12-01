import { TheoryModule } from '../../types';

export const MOTIVATION_THEORIES: TheoryModule[] = [
  {
    id: 'planned-behavior',
    title: 'Theory of Planned Behavior (TPB) & Reasoned Action',
    shortTitle: 'Planned Behavior (TPB)',
    category: 'motivation-intention',
    pioneers: ['Icek Ajzen', 'Martin Fishbein'],
    year: 1991,
    tagline: 'Human action is governed by behavioral intention, formed by Attitude, Subjective Social Norms, and Perceived Behavioral Control.',
    coreEquation: 'BI = w₁(Attitude) + w₂(Subjective Norm) + w₃(Perceived Control) → Behavior',
    coreEquationExplanation: 'Extended from Fishbein & Ajzen’s Theory of Reasoned Action (1975) by adding Perceived Behavioral Control (PBC)—which acts both on intention and directly on actual behavior when friction is high.',
    homoEconomicusView: 'Standard economic choice assumes preferences map directly to consumption subject only to price and budget constraints, ignoring social peer pressure and self-efficacy barriers.',
    humanRealityView: 'People often hold a very positive attitude toward an action (e.g., buying an electric vehicle, eating organic, exercising), yet fail to act because Subjective Norms (what peers/family think) or Perceived Behavioral Control (perceived difficulty, charging anxiety, setup friction) block the transition from attitude to action.',
    keyConcepts: [
      'Behavioral Attitude (Beliefs about outcome × Evaluation of outcome)',
      'Subjective Norms (Normative beliefs × Motivation to comply with peers)',
      'Perceived Behavioral Control (Self-efficacy & external friction barriers)',
      'The Intention-Behavior Gap (Why 50%+ of good intentions fail to execute)'
    ],
    scientistDebate: {
      scientistA: { name: 'Icek Ajzen', affiliation: 'UMass Amherst', stance: 'TPB accounts for the vast majority of deliberate human consumer and health behaviors when beliefs are measured at compatible levels of specificity.' },
      scientistB: { name: 'Falko Sniehotta', affiliation: 'Newcastle University', stance: 'TPB focuses too heavily on conscious rational deliberation and underestimates unconscious habits, emotional impulses, and post-intentional implementation plans.' },
      coreDebateQuestion: 'Does conscious intention drive behavior, or do automatic habits bypass intention?',
      empiricalConsensus: 'Meta-analyses (Armitage & Conner) show TPB explains ~39% of variance in intention and ~27% in actual behavior; adding "Implementation Intentions" (Gollwitzer’s If-Then plans) bridges the gap.'
    },
    developerTakeaway: 'To increase user conversion, boosting product appeal (Attitude) is often wasted if onboarding feels intimidating. Boost Perceived Behavioral Control with 1-click templates and peer testimonials (Subjective Norms).',
    experiment: {
      title: 'The Eco-Product Adoption Diagnostic',
      hypothesis: 'Even when your personal Attitude is 90%+ positive, low Perceived Behavioral Control will collapse your actual adoption probability.',
      steps: [
        {
          id: 'tpb_attitude',
          prompt: 'Step 1 (Attitude): A new solar home battery cuts carbon emissions by 60% and saves $800/year. How favorable is your attitude toward owning it?',
          contextText: 'Evaluate the intrinsic desirability of the outcome.',
          type: 'slider-estimate',
          sliderConfig: {
            min: 0,
            max: 100,
            step: 5,
            defaultVal: 85,
            unit: '%',
            anchorPrompt: '0% = Strongly Negative, 100% = Strongly Positive'
          }
        },
        {
          id: 'tpb_norm',
          prompt: 'Step 2 (Subjective Norm): None of your neighbors have installed one, and your HOA board views visible solar equipment skeptically. How strong is your social support?',
          contextText: 'Consider normative peer pressure in your community.',
          type: 'slider-estimate',
          sliderConfig: {
            min: 0,
            max: 100,
            step: 5,
            defaultVal: 30,
            unit: '%',
            anchorPrompt: '0% = Strong Social Disapproval, 100% = Strong Peer Endorsement'
          }
        },
        {
          id: 'tpb_pbc',
          prompt: 'Step 3 (Perceived Behavioral Control): Installation requires a 14-page municipal permit, 3 electrical inspections, and $4,000 upfront before tax rebates. How easy does executing this feel?',
          contextText: 'Rate your perceived control and ease of execution.',
          type: 'slider-estimate',
          sliderConfig: {
            min: 0,
            max: 100,
            step: 5,
            defaultVal: 20,
            unit: '%',
            anchorPrompt: '0% = Impossible Friction, 100% = Effortless Control'
          }
        }
      ],
      calculateResult: (answers) => {
        const att = Number(answers['tpb_attitude'] ?? 85);
        const norm = Number(answers['tpb_norm'] ?? 30);
        const pbc = Number(answers['tpb_pbc'] ?? 20);
        const intention = Math.round(0.4 * att + 0.25 * norm + 0.35 * pbc);
        const actionProb = Math.round((intention * 0.6) + (pbc * 0.4));

        return {
          userClassification: actionProb < 50 ? 'Trapped in the Intention-Behavior Gap' : 'High-Control Executor',
          metricName: 'Predicted Conversion Probability',
          userMetric: `${actionProb}% Action (vs ${att}% Attitude)`,
          rationalBenchmark: '85%+ Adoption (Positive NPV of +$800/yr)',
          empiricalHumanBenchmark: 'Ajzen (1991): Low PBC reduces actual conversion by 65% despite high attitude',
          verdict: `Your Attitude was ${att}%, yet your predicted conversion dropped to ${actionProb}%. This demonstrates Ajzen’s core breakthrough: Reasoned Action fails whenever Perceived Behavioral Control (${pbc}%) acts as a bottleneck.`,
          psychologicalAnalysis: 'Marketing teams spend billions trying to raise Attitude from 80% to 90%, when the real blocker is Perceived Behavioral Control (permit paperwork and social norm skepticism).'
        };
      }
    },
    caseStudy: {
      brandOrContext: ' SolarCity / Tesla Energy & Green Consumerism',
      headline: 'Solving Perceived Behavioral Control Unlocked Residential Solar',
      problemSummary: 'For 20 years, surveys showed 78% of homeowners had a strongly positive attitude toward rooftop solar, yet fewer than 1% installed it.',
      behavioralMechanism: 'Using the Theory of Planned Behavior, researchers found two bottlenecks: (1) Low Perceived Behavioral Control ($25,000 upfront cost + complex roof permitting), and (2) Low Subjective Norms (invisible adoption). SolarCity attacked both: they introduced $0-down leasing where they handled 100% of permits (skyrocketing PBC) and concentrated installations street-by-street so neighbors saw trucks at 3 houses on the same block (boosting Subjective Norms).',
      experimentSetup: 'Bollinger & Gillingham (2012) analyzed solar installations across California zip codes to measure peer norm contagion and friction removal.',
      empiricalData: {
        labelA: 'High-Attitude / High-Friction Model',
        valueA: '0.8% household adoption',
        labelB: '$0-Down Turnkey + Neighbor Contagion',
        valueB: '14.6% adoption (+1,725% surge)',
        metricDescription: 'Removing PBC friction and making social norms visible unlocked latent attitude.'
      },
      ethicalTakeaway: 'When promoting sustainable or healthy behaviors, stop lecturing people who already agree—remove the logistical friction instead.',
      interactiveComparison: {
        optionA: { title: 'Ad Campaign: "Save the Planet with Solar!"', subtitle: 'Targets Attitude (which is already 85%). Conversion lift: +0.2%.', tag: 'Attitude Only' },
        optionB: { title: '1-Click Permit Handling + "14 Homes on Your Street Joined"', subtitle: 'Targets Perceived Control + Subjective Norm. Conversion lift: +410%.', tag: 'Full TPB Architecture' },
        question: 'Why did the first campaign fail despite massive ad spend?',
        answerExplanation: 'Because Attitude was already saturated! Under TPB, the weakest link in the equation (Perceived Behavioral Control and Subjective Norms) dictates the behavioral ceiling.'
      }
    },
    sandbox: {
      title: 'TPB Structural Equation Simulator',
      subtitle: 'Adjust Attitude, Subjective Norms, and Perceived Behavioral Control to see how they flow into Intention and Actual Behavior.',
      type: 'tpb-structural-flow',
      parameters: [
        { id: 'attitude', name: 'Attitude Toward Behavior', symbol: 'A', min: 0, max: 100, step: 5, defaultValue: 80, description: 'Personal evaluation of whether the behavior is good or bad', unit: '%' },
        { id: 'subjectiveNorm', name: 'Subjective Social Norm', symbol: 'SN', min: 0, max: 100, step: 5, defaultValue: 50, description: 'Perceived social pressure from peers and family', unit: '%' },
        { id: 'perceivedControl', name: 'Perceived Behavioral Control', symbol: 'PBC', min: 0, max: 100, step: 5, defaultValue: 35, description: 'Perceived ease or difficulty of performing the behavior', unit: '%' }
      ],
      explanationText: 'Notice the dashed direct line from Perceived Behavioral Control (PBC) straight to Final Behavior: even if Intention is high, low PBC chokes off final execution!'
    },
    quiz: [
      {
        id: 'tpb_q1',
        question: 'What critical variable did Icek Ajzen add in 1991 to upgrade the Theory of Reasoned Action (TRA) into the Theory of Planned Behavior (TPB)?',
        options: [
          'Price elasticity of demand.',
          'Perceived Behavioral Control (PBC) — accounting for behaviors where individuals do not have complete volitional control.',
          'Unconscious childhood conditioning.',
          'Celebrity endorsement valence.'
        ],
        correctIndex: 1,
        explanation: 'TRA assumed people could effortlessly execute any behavior they intended. Ajzen added Perceived Behavioral Control (PBC) to account for skill, money, time, and friction constraints.',
        conceptTaught: 'Perceived Behavioral Control (PBC)'
      },
      {
        id: 'tpb_q2',
        question: 'A student believes studying every night is great (High Attitude) and their parents expect it (High Subjective Norm), but they feel their noisy dorm makes studying impossible. Which TPB component is failing?',
        options: [
          'Normative Belief.',
          'Perceived Behavioral Control.',
          'Cognitive Dissonance.',
          'Hedonic Adaptation.'
        ],
        correctIndex: 1,
        explanation: 'The student perceives low control over the environment needed to execute the behavior, suppressing both intention and action.',
        conceptTaught: 'Diagnosing TPB Bottlenecks'
      }
    ]
  },
  {
    id: 'self-determination-theory',
    title: 'Self-Determination Theory (SDT) & Intrinsic Motivation',
    shortTitle: 'Self-Determination (SDT)',
    category: 'motivation-intention',
    pioneers: ['Edward L. Deci', 'Richard M. Ryan'],
    year: 1985,
    tagline: 'Enduring human motivation thrives on three innate psychological needs: Autonomy, Competence, and Relatedness—and can be destroyed by crude cash bribes.',
    coreEquation: 'Intrinsic Motivation = f(Autonomy, Competence, Relatedness) − CrowdingOut(Extrinsic Control)',
    coreEquationExplanation: 'Cognitive Evaluation Theory (a sub-theory of SDT) demonstrates the Overjustification Effect: paying people for something they already enjoy shifts their perceived locus of causality from internal to external, killing intrinsic drive.',
    homoEconomicusView: 'The Monotonic Price Incentive Rule: Higher financial rewards ALWAYS increase effort and supply of behavior ($dSupply / dWage > 0$). Paying someone to donate blood or read books must strictly increase output.',
    humanRealityView: 'Humans distinguish between autonomous internal motivation and controlling external regulation. When external cash rewards or punitive deadlines are introduced for prosocial or creative activities, they crowd out intrinsic motivation—causing total effort to collapse once the reward stops!',
    keyConcepts: [
      'Autonomy (Feeling volitional choice and self-endorsement, not coercion)',
      'Competence (Feeling effective, mastering challenges, clear growth feedback)',
      'Relatedness (Feeling connected to, cared for, and valued by a community)',
      'The Overjustification / Crowding-Out Effect (Deci’s Soma Puzzle & Titmuss Blood Donation)'
    ],
    scientistDebate: {
      scientistA: { name: 'Edward Deci & Richard Ryan', affiliation: 'University of Rochester', stance: 'Tangible contingent rewards undermine intrinsic motivation because they turn play into work and strip away perceived autonomy.' },
      scientistB: { name: 'Judy Cameron & W. David Pierce', affiliation: 'University of Alberta', stance: 'Rewards only harm motivation when they are given independent of performance; verbal praise and mastery-linked bonuses enhance competence.' },
      coreDebateQuestion: 'Do external rewards destroy intrinsic motivation or reinforce it?',
      empiricalConsensus: 'Deci, Koestner & Ryan’s (1999) 128-study meta-analysis confirmed that tangible, expected, task-contingent rewards significantly undermine intrinsic free-choice persistence ($d = -0.36$), whereas unexpected praise supports competence.'
    },
    developerTakeaway: 'Avoid gamification that relies on manipulative streaks or coercive badges ("dark gamification"). Instead, build features that amplify user Competence (mastery analytics), Autonomy (customizability), and Relatedness (community sharing).',
    experiment: {
      title: 'Deci’s Soma Puzzle & Daycare Fine Experiment',
      hypothesis: 'Introducing a small financial incentive or fine will paradoxically backfire by replacing intrinsic/moral motivation with transactional calculation.',
      steps: [
        {
          id: 'sdt_daycare',
          prompt: 'Scenario A (Gneezy & Rustichini 2000): Parents occasionally arrive 15 minutes late to pick up their children from daycare, feeling terrible guilt toward the teachers. The daycare introduces a $3 fine for late pickups. What happens to late pickups?',
          contextText: 'Compare moral relatedness vs external monetary pricing.',
          type: 'product-choice',
          options: [
            { id: 'late_drops', label: 'Option 1: Late pickups drop by 50%', detail: 'Standard economic deterrence: price > $0 reduces demand', isRational: true },
            { id: 'late_doubles', label: 'Option 2: Late pickups DOUBLE (+100%)', detail: 'The $3 fine replaces moral guilt with a cheap babysitting fee!', isBiased: true }
          ]
        },
        {
          id: 'sdt_blood',
          prompt: 'Scenario B (Mellström & Johannesson 2008): A clinic invites citizens to donate blood. Group A is asked purely as a civic act. Group B is offered $7 cash for donating. Which group donates more?',
          contextText: 'Consider how cash affects prosocial identity and autonomy.',
          type: 'product-choice',
          options: [
            { id: 'paid_more', label: 'Option 1: Group B ($7 Cash) donates far more', detail: 'Financial incentive adds to altruistic utility', isRational: true },
            { id: 'unpaid_more', label: 'Option 2: Group A (Unpaid) donates nearly 2x more', detail: 'Cash crowds out the noble intrinsic identity of donating', isBiased: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c1 = answers['sdt_daycare'];
        const c2 = answers['sdt_blood'];
        const score = (c1 === 'late_doubles' ? 1 : 0) + (c2 === 'unpaid_more' ? 1 : 0);

        return {
          userClassification: score === 2 ? 'Master of Self-Determination & Crowding-Out' : 'Neoclassical Incentive Traditionalist',
          metricName: 'Intrinsic Motivation Sensitivity',
          userMetric: `${score} / 2 Crowding-Out Effects Predicted`,
          rationalBenchmark: 'More money/fines strictly increases compliance',
          empiricalHumanBenchmark: 'Haifa Daycare study: Late arrivals doubled! Swedish Blood study: Donor rate fell from 52% to 30% when paid!',
          verdict: score === 2
            ? 'Brilliant! You predicted both famous behavioral paradoxes. Even more remarkably: when the Haifa daycare cancelled the $3 fine in week 17, late pickups STAYED high—because once intrinsic moral motivation is crowded out by money, it does not easily return!'
            : 'You applied standard price theory, which backfires whenever external incentives overwrite internal autonomy and moral relatedness.',
          psychologicalAnalysis: 'According to SDT, human motivation is not a single unitary quantity—its quality matters. Shifting someone from autonomous motivation to controlled extrinsic regulation degrades persistence and integrity.'
        };
      }
    },
    caseStudy: {
      brandOrContext: ' Strava, Duolingo & Wikipedia Contributor Architecture',
      headline: 'How Autonomy, Competence, and Relatedness Outperform Cash',
      problemSummary: 'Why did Microsoft’s paid encyclopedia (Encarta, built by salaried professionals) lose to Wikipedia (built by unpaid volunteers)?',
      behavioralMechanism: 'Deci and Ryan’s Self-Determination Theory explains that Wikipedia satisfies all three innate psychological needs: (1) Autonomy—editors choose which articles to write and when; (2) Competence—instant global publication and edit counts showcase mastery; (3) Relatedness—community talk pages and WikiProjects foster deep belonging.',
      experimentSetup: 'Comparison of long-term contributor retention in paid micro-task platforms (Mechanical Turk) vs autonomy-supportive communities.',
      empiricalData: {
        labelA: 'Extrinsic Micro-Pay Only',
        valueA: '88% churn as soon as pay dips',
        labelB: 'High Autonomy + Competence + Relatedness',
        valueB: '4.2x higher 12-month retention & higher quality',
        metricDescription: 'Autonomous motivation predicts sustained engagement and creative quality.'
      },
      ethicalTakeaway: 'When designing employee compensation or student learning apps, pay people fairly upfront so money is off the table, then maximize Autonomy, Competence, and Relatedness.',
      interactiveComparison: {
        optionA: { title: 'Pay Kids $2 for Every Book Read', subtitle: 'Kids pick the shortest, easiest books and stop reading the day payments stop.', tag: 'Controlled Extrinsic' },
        optionB: { title: 'Let Kids Choose Own Books + Discuss in Book Club', subtitle: 'Fosters Autonomy & Relatedness; builds lifelong reading identity.', tag: 'Autonomous Intrinsic' },
        question: 'What happened in Lepper, Greene & Nisbett’s (1973) preschool drawing study?',
        answerExplanation: 'Children who loved drawing and were promised a "Good Player Award" ribbon spent 50% LESS time drawing afterward than children who received no external reward!'
      }
    },
    sandbox: {
      title: 'SDT Motivation Continuum & Crowding-Out Simulator',
      subtitle: 'Balance Autonomy, Competence, and Relatedness against Controlling Extrinsic Pressure to observe total sustained motivation.',
      type: 'sdt-motivation-continuum',
      parameters: [
        { id: 'autonomy', name: 'Autonomy Support', symbol: 'Aut', min: 0, max: 100, step: 5, defaultValue: 80, description: 'Freedom of choice and volitional agency', unit: '%' },
        { id: 'competence', name: 'Competence Feedback', symbol: 'Comp', min: 0, max: 100, step: 5, defaultValue: 75, description: 'Optimal challenge and clear mastery signals', unit: '%' },
        { id: 'relatedness', name: 'Social Relatedness', symbol: 'Rel', min: 0, max: 100, step: 5, defaultValue: 70, description: 'Belonging and connection to others', unit: '%' },
        { id: 'extrinsicControl', name: 'Controlling Surveillance / Bribe', symbol: 'Ext', min: 0, max: 100, step: 5, defaultValue: 20, description: 'Coercive micromanagement or contingent cash bribe', unit: '%' }
      ],
      explanationText: 'Watch how raising Controlling Surveillance / Bribe (Ext) above 50% triggers the Overjustification Effect—crowding out intrinsic drive and causing post-reward persistence to plummet!'
    },
    quiz: [
      {
        id: 'sdt_q1',
        question: 'What are the three universal innate psychological needs defined by Deci & Ryan’s Self-Determination Theory?',
        options: [
          'Wealth, Power, and Status.',
          'Autonomy, Competence, and Relatedness.',
          'Food, Shelter, and Security.',
          'Attention, Retention, and Reproduction.'
        ],
        correctIndex: 1,
        explanation: 'SDT posits that Autonomy (volition), Competence (mastery), and Relatedness (belonging) are universal nutriments required for intrinsic motivation and psychological flourishing.',
        conceptTaught: 'The Three Basic Psychological Needs'
      },
      {
        id: 'sdt_q2',
        question: 'What is the "Overjustification Effect"?',
        options: [
          'Writing too many excuses on an exam.',
          'When an external incentive (such as money or prizes) decreases a person’s intrinsic motivation to perform a task they originally enjoyed for its own sake.',
          'Overpricing a luxury product to signal quality.',
          'Hiring too many managers in a firm.'
        ],
        correctIndex: 1,
        explanation: 'When given an external reward for an intrinsically enjoyable activity, people re-attribute their behavior to the external reward ("I do this because I get paid"), eroding internal passion.',
        conceptTaught: 'The Overjustification Effect'
      }
    ]
  },
  {
    id: 'maslow-hierarchy',
    title: 'Maslow’s Hierarchy of Needs & Consumer Motivation',
    shortTitle: 'Maslow’s Hierarchy',
    category: 'motivation-intention',
    pioneers: ['Abraham Maslow', 'Douglas Kenrick'],
    year: 1943,
    tagline: 'Consumer value shifts systematically up a five-tier pyramid—from survival and safety to belonging, prestige, and self-actualization.',
    coreEquation: 'Priority(Need_k) = f(Satisfaction(Need_{1..k-1}))',
    coreEquationExplanation: 'Maslow divided needs into Deficiency Needs (D-needs: Physiological, Safety, Belonging, Esteem—which subside once met) and Growth / Being Needs (B-needs: Self-Actualization—which expand as they are fed).',
    homoEconomicusView: 'Goods are flat bundles of utility with diminishing marginal returns; an apple and a status watch are evaluated using the same mathematical indifference curves.',
    humanRealityView: 'The exact same physical product (e.g., a car, a coat, or a cup of coffee) is purchased for radically different psychological motives depending on which tier of Maslow’s pyramid the brand activates—and deficiency vs. growth framing alters price elasticity by 10x.',
    keyConcepts: [
      'Deficiency Needs (Physiological & Safety: urgency-driven, price-sensitive)',
      'Social & Esteem Needs (Belonging, tribe signaling, Veblen conspicuous consumption)',
      'Growth / Self-Actualization Needs (Creativity, mastery, purpose—highly price-inelastic)',
      ' evolutionary Renovation (Kenrick et al. 2010: overlapping motivational systems)'
    ],
    scientistDebate: {
      scientistA: { name: 'Abraham Maslow', affiliation: 'Brandeis University', stance: 'Lower prepotent physiological and safety needs must be substantially satisfied before higher-order self-actualization motives emerge.' },
      scientistB: { name: 'Ed Diener & Louis Tay', affiliation: 'University of Illinois', stance: 'Global Gallup data across 123 countries shows needs are not a strict locked staircase: humans pursue love, respect, and autonomy even while experiencing poverty.' },
      coreDebateQuestion: 'Must lower needs be 100% fulfilled before higher needs motivate behavior?',
      empiricalConsensus: 'Needs operate like overlapping waves rather than rigid locked floors, though acute physiological or safety threats immediately hijack executive priority.'
    },
    developerTakeaway: 'Functional utility (Physiological/Safety) gets a product into the market, but brand moats and high margins live in Belonging (community network effects), Esteem (status signaling), and Self-Actualization (creative empowerment).',
    experiment: {
      title: 'The Multi-Tier Brand Positioning Lab',
      hypothesis: 'Positioning the same functional product higher on Maslow’s pyramid increases willingness-to-pay by shifting evaluation from commodity cost to identity value.',
      steps: [
        {
          id: 'maslow_pitch',
          prompt: 'You are launching a new athletic running shoe (manufacturing cost: $22). Which positioning strategy commands the highest consumer willingness-to-pay?',
          contextText: 'Compare how each pitch targets a specific tier of Maslow’s hierarchy.',
          type: 'product-choice',
          options: [
            { id: 'tier1_phys', label: 'Pitch A (Physiological / Safety): "Durable rubber sole that protects feet and prevents ankle sprains."', detail: 'Targets Tier 1-2: Basic foot protection & injury safety', badge: 'Est. WTP: $45' },
            { id: 'tier3_belong', label: 'Pitch B (Belonging / Esteem): "Worn by Olympic champions and your local run club leaderboard."', detail: 'Targets Tier 3-4: Tribe membership & prestige status', badge: 'Est. WTP: $140' },
            { id: 'tier5_actual', label: 'Pitch C (Self-Actualization): "Find your greatness. Break your personal marathon barrier."', detail: 'Targets Tier 5: Personal transcendence & identity fulfillment', badge: 'Est. WTP: $220', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const choice = answers['maslow_pitch'];
        const isTop = choice === 'tier5_actual';

        return {
          userClassification: isTop ? 'Identity & Self-Actualization Strategist' : 'Functional / Social Value Marketer',
          metricName: 'Maslow Margin Multiplier',
          userMetric: isTop ? '10x Margin ($220 WTP)' : choice === 'tier3_belong' ? '6.3x Margin ($140 WTP)' : '2x Margin ($45 WTP)',
          rationalBenchmark: '$25 - $35 (Marginal cost + competitive markup)',
          empiricalHumanBenchmark: 'Nike ("Just Do It") & Apple ("Think Different") command 300-500% price premiums via Tier 4-5 positioning',
          verdict: isTop
            ? 'Spot on! When a brand sells physical rubber and foam (Tier 1), it competes on price. When it sells Self-Actualization ("Find Your Greatness"), price sensitivity vanishes because consumers do not bargain on their own potential.'
            : 'Lower-tier positioning is safe for commodities, but leaves immense psychological margin on the table.',
          psychologicalAnalysis: 'Deficiency needs saturate quickly (once your feet are protected, you don’t pay extra). Growth needs (Self-Actualization) never saturate—the desire for personal mastery is boundless.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Volvo (Safety) vs. Rolex (Esteem) vs. Apple / Nike (Self-Actualization)',
      headline: 'How Category Leaders Own a Specific Rung of Maslow’s Ladder',
      problemSummary: 'Why do certain brands endure for decades while feature-focused competitors get commoditized?',
      behavioralMechanism: 'Category kings anchor themselves to a single dominant human need: Volvo owns Tier 2 (Safety & Family Protection); Harley-Davidson and Soho House own Tier 3 (Tribe Belonging); Rolex and Hermès own Tier 4 (Esteem & Veblen Prestige); Apple, Notion, and Nike own Tier 5 (Creative Self-Actualization).',
      experimentSetup: 'Price elasticity and brand equity audits across S&P 500 consumer brands categorized by primary motivational tier.',
      empiricalData: {
        labelA: 'Tier 1-2 Utility Brands (Commodity)',
        valueA: '12% Gross Margin / High Churn',
        labelB: 'Tier 4-5 Esteem & Actualization Brands',
        valueB: '62% Gross Margin / Cult Loyalty',
        metricDescription: 'Moving up Maslow’s hierarchy systematically reduces price elasticity of demand.'
      },
      ethicalTakeaway: 'Manipulating Esteem needs by inducing social inadequacy (e.g., fast-fashion status anxiety in teens) exploits deficiency insecurities.',
      interactiveComparison: {
        optionA: { title: 'Deficiency Motivation (D-Needs)', subtitle: 'Driven by lack/anxiety. Once satisfied, motivation stops.', tag: 'Tiers 1–4' },
        optionB: { title: 'Being / Growth Motivation (B-Needs)', subtitle: 'Driven by fulfillment. Satisfaction deepens the desire to grow.', tag: 'Tier 5' },
        question: 'Why do hobbies like music, coding, or running create lifelong repeat customers?',
        answerExplanation: 'Because they tap into Tier 5 Growth Needs (B-Needs), where every milestone achieved opens a new horizon rather than extinguishing the drive.'
      }
    },
    sandbox: {
      title: 'Maslow Hierarchy Dynamic Need Allocator',
      subtitle: 'Adjust Economic Security and Social Connectedness to see how human attention and consumer spending redistribute across the 5 tiers.',
      type: 'maslow-pyramid-allocator',
      parameters: [
        { id: 'economicSecurity', name: 'Baseline Economic & Physical Security', symbol: 'Sec', min: 10, max: 100, step: 5, defaultValue: 75, description: 'Fulfillment of basic income, food, shelter, and safety', unit: '%' },
        { id: 'socialIntegration', name: 'Community & Social Belonging', symbol: 'Soc', min: 10, max: 100, step: 5, defaultValue: 70, description: 'Strength of interpersonal bonds and group acceptance', unit: '%' },
        { id: 'threatShock', name: 'Acute Crisis / Threat Level', symbol: 'Threat', min: 0, max: 100, step: 5, defaultValue: 15, description: 'Sudden external shock (recession, pandemic, danger)', unit: '%' }
      ],
      explanationText: 'Try raising Acute Crisis / Threat Level to 80%: watch how spending on Esteem and Self-Actualization collapses as attention regresses immediately to Physiological and Safety tiers!'
    },
    quiz: [
      {
        id: 'mas_q1',
        question: 'In Maslow’s framework, what is the critical difference between Deficiency Needs (D-needs) and Growth/Being Needs (B-needs)?',
        options: [
          'Deficiency needs only apply to children.',
          'Deficiency needs arise from deprivation and decrease as they are met, whereas Growth needs (Self-Actualization) continue to strengthen and expand as they are engaged.',
          'Growth needs cost less money.',
          'Deficiency needs cannot be measured.'
        ],
        correctIndex: 1,
        explanation: 'Once you eat (Physiological D-need), hunger stops. When you create art or learn a skill (Self-Actualization B-need), your intrinsic curiosity grows even stronger.',
        conceptTaught: 'Deficiency vs. Being Needs'
      }
    ]
  },
  {
    id: 'expectancy-value-theory',
    title: 'Expectancy-Value Theory & Vroom’s VIE Model',
    shortTitle: 'Expectancy-Value (Vroom)',
    category: 'motivation-intention',
    pioneers: ['Victor Vroom', 'Jacquelynne Eccles', 'Martin Fishbein'],
    year: 1964,
    tagline: 'Motivation is a multiplicative chain: Expectancy (Can I do it?) × Instrumentality (Will it get rewarded?) × Valence (Do I care about the reward?).',
    coreEquation: 'Motivational Force = Expectancy (E) × Instrumentality (I) × Valence (V)',
    coreEquationExplanation: 'Because the equation is multiplicative, if ANY single factor—Expectancy, Instrumentality, or Valence—equals zero, total motivation collapses to zero!',
    homoEconomicusView: 'Workers and consumers respond linearly to expected payout size.',
    humanRealityView: 'People disengage completely from huge rewards if they doubt their effort will succeed (Low Expectancy: "The system is rigged / too hard"), doubt the promise will be honored (Low Instrumentality: "Management never promotes fairly"), or don’t value the prize (Low Valence: "I want time off, not a plaque").',
    keyConcepts: [
      'Expectancy (Effort → Performance belief: "If I try harder, will I succeed?")',
      'Instrumentality (Performance → Outcome belief: "If I hit the goal, will I actually get the reward?")',
      'Valence (Subjective emotional value of the reward to the individual)',
      'Zero-Factor Bottleneck (Multiplicative collapse when E, I, or V = 0)'
    ],
    scientistDebate: {
      scientistA: { name: 'Victor Vroom', affiliation: 'Yale School of Management', stance: 'Human motivation in organizations and markets is a cognitive calculus of expected effort-to-performance and performance-to-outcome probabilities.' },
      scientistB: { name: 'Edwin Locke & Gary Latham', affiliation: 'University of Maryland', stance: 'Goal-Setting Theory: Specific, challenging goals drive higher performance directly through attention and persistence, simpler than Vroom’s 3-way multiplication.' },
      coreDebateQuestion: 'Do people calculate E × I × V probabilities, or respond to clear ambitious goals?',
      empiricalConsensus: 'Both integrate seamlessly: ambitious goals raise effort ONLY when Expectancy (self-efficacy) and Valence (goal commitment) are non-zero.'
    },
    developerTakeaway: 'In loyalty programs, referral systems, and onboarding flows, users abandon if Expectancy feels low ("Invite 50 friends to unlock"), Instrumentality feels sketchy ("Subject to review"), or Valence is weak.',
    experiment: {
      title: 'The Multiplicative Motivation Diagnostic',
      hypothesis: 'A $10,000 bonus will produce near-zero effort if any link in the E × I × V chain is broken.',
      steps: [
        {
          id: 'vroom_choice',
          prompt: 'Which loyalty / incentive campaign will generate the highest actual customer participation?',
          contextText: 'Apply Vroom’s formula: Force = Expectancy × Instrumentality × Valence.',
          type: 'product-choice',
          options: [
            { id: 'campaign_a', label: 'Campaign A: Win a $50,000 Luxury Car Sweepstakes!', detail: 'Expectancy: 0.001% | Instrumentality: 100% | Valence: 100%', badge: 'E × I × V = 0.1%' },
            { id: 'campaign_b', label: 'Campaign B: Complete 3 Quick Tasks to Unlock $25 Cash Credit Instantly', detail: 'Expectancy: 90% | Instrumentality: 95% | Valence: 80%', badge: 'E × I × V = 68.4%', isRational: true },
            { id: 'campaign_c', label: 'Campaign C: Instant 100% Guaranteed 500 "Brand Badge Points"', detail: 'Expectancy: 100% | Instrumentality: 100% | Valence: 5% (Nobody cares about points)', badge: 'E × I × V = 5.0%' }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['vroom_choice'];
        const isOptimal = c === 'campaign_b';

        return {
          userClassification: isOptimal ? 'Balanced VIE Architect' : 'Single-Dimension Skew',
          metricName: 'Multiplicative Motivational Force',
          userMetric: isOptimal ? '68.4% Force Index (Optimal)' : 'Under 5% Force Index (Chain Broken)',
          rationalBenchmark: 'Balance all three links above 75%',
          empiricalHumanBenchmark: 'Guaranteed attainable rewards outperform lottery mega-prizes by 4x in active behavioral completion',
          verdict: isOptimal
            ? 'Exactly right! Campaign B wins because all three links (Expectancy = 90%, Instrumentality = 95%, Valence = 80%) are strong. Campaign A fails on Expectancy; Campaign C fails on Valence.'
            : 'Remember that Vroom’s equation is multiplicative (E × I × V): a 100% score on one variable cannot rescue a 0% score on another!',
          psychologicalAnalysis: 'Organizations routinely waste millions inflating Valence (bigger prizes) when the real failure is Expectancy (users don’t believe they can win) or Instrumentality (opaque rules).'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Dropbox Referral Loop vs. Airline Frequent Flyer Miles',
      headline: 'Why Clear Instrumentality Beat Flashy Sweepstakes',
      problemSummary: 'When airlines devalue frequent flyer miles and add blackout dates, why do customers stop using airline credit cards?',
      behavioralMechanism: 'Blackout dates destroy Instrumentality (I): the customer earned the miles (Performance), but cannot redeem them for the flight they want (Outcome blocked). Conversely, Dropbox grew 3,900% by making E, I, and V crystal clear: Send 1 invite (High Expectancy) → Instant 500MB progress bar updates live (100% Instrumentality) → Free cloud space you urgently need (High Valence).',
      experimentSetup: 'Referral funnel tracking comparing lottery-based vs deterministic instant-credit referral programs.',
      empiricalData: {
        labelA: 'Lottery / Opaque Points Referral',
        valueA: '1.8% viral participation rate',
        labelB: 'Deterministic Instant-Reward (High E×I×V)',
        valueB: '35% viral participation (+3,900% growth)',
        metricDescription: 'Transparent instrumentality and high expectancy drive exponential user action.'
      },
      ethicalTakeaway: 'Never move the goalposts after a user or employee expends effort; breaking Instrumentality permanently destroys institutional trust.',
      interactiveComparison: {
        optionA: { title: 'Opaque Annual Bonus ("Up to $10k at Manager Discretion")', subtitle: 'Low Instrumentality breeds cynicism and quiet quitting.', tag: 'Broken I-Link' },
        optionB: { title: 'Transparent Milestone Commission Tracker', subtitle: '100% Instrumentality fuels sustained high effort.', tag: 'Strong VIE Chain' },
        question: 'If an employee has 100% Expectancy and 100% Valence, but 0% trust that management will pay the bonus (I = 0), what is their motivation?',
        answerExplanation: '1.0 × 0.0 × 1.0 = 0! Multiplicative models mean zero trust equals zero motivation.'
      }
    },
    sandbox: {
      title: 'Vroom’s Multiplicative E × I × V Engine',
      subtitle: 'Drag Expectancy, Instrumentality, and Valence sliders to observe how a single weak link collapses total Motivational Force.',
      type: 'vroom-expectancy-engine',
      parameters: [
        { id: 'expectancy', name: 'Expectancy (Effort → Performance)', symbol: 'E', min: 0, max: 100, step: 5, defaultValue: 85, description: 'Perceived probability that effort will succeed', unit: '%' },
        { id: 'instrumentality', name: 'Instrumentality (Performance → Reward)', symbol: 'I', min: 0, max: 100, step: 5, defaultValue: 80, description: 'Trust that hitting performance guarantees the reward', unit: '%' },
        { id: 'valence', name: 'Valence (Reward Desirability)', symbol: 'V', min: 0, max: 100, step: 5, defaultValue: 90, description: 'Subjective value of the outcome to the person', unit: '%' }
      ],
      explanationText: 'Drag ANY single slider down to 0%: notice how even if the other two sit at 100%, the total Motivational Force drops to 0%!'
    },
    quiz: [
      {
        id: 'vr_q1',
        question: 'In Vroom’s Expectancy Theory, what does "Instrumentality" specifically measure?',
        options: [
          'How much you enjoy playing musical instruments.',
          'The belief that achieving the performance target will reliably lead to the promised outcome/reward.',
          'Whether you have the skills to complete the task.',
          'How much you value the reward.'
        ],
        correctIndex: 1,
        explanation: 'Expectancy is Effort → Performance; Instrumentality is Performance → Outcome; Valence is the subjective value of the Outcome.',
        conceptTaught: 'Expectancy vs. Instrumentality vs. Valence'
      }
    ]
  },
  {
    id: 'regulatory-focus-theory',
    title: 'Regulatory Focus Theory (Promotion vs. Prevention)',
    shortTitle: 'Regulatory Focus',
    category: 'motivation-intention',
    pioneers: ['E. Tory Higgins'],
    year: 1997,
    tagline: 'People pursue goals through two distinct motivational orientations: Promotion Focus (maximizing gains & aspirations) vs. Prevention Focus (ensuring safety & avoiding mistakes).',
    coreEquation: 'Persuasion = Regulatory Fit(Message Frame, Recipient Focus)',
    coreEquationExplanation: 'Higgins discovered "Regulatory Fit": when an eager, gain-framed message matches a Promotion-focused person—or a vigilant, safety-framed message matches a Prevention-focused person—perceived value increases by 30-50%.',
    homoEconomicusView: 'Two products delivering the same expected utility are valued identically regardless of whether they are pitched as "achieving aspirations" or "fulfilling responsibilities".',
    humanRealityView: 'Promotion-focused individuals are motivated by ideals, advancement, and eager exploration (hating missed opportunities / errors of omission). Prevention-focused individuals are motivated by duties, security, and vigilant caution (hating mistakes / errors of commission).',
    keyConcepts: [
      'Promotion Focus (Ideals, advancement, eager strategy, sensitivity to presence/absence of gains)',
      'Prevention Focus (Oughts, security, vigilant strategy, sensitivity to presence/absence of losses)',
      'Regulatory Fit (When strategy matches orientation, value transfers to the object)',
      'Errors of Omission (Missing a deal) vs. Errors of Commission (Making a bad purchase)'
    ],
    scientistDebate: {
      scientistA: { name: 'E. Tory Higgins', affiliation: 'Columbia University', stance: 'Regulatory Fit creates an experience of "feeling right" during decision-making that directly amplifies willingness-to-pay and moral conviction.' },
      scientistB: { name: 'Daniel Kahneman', affiliation: 'Princeton University', stance: 'Loss aversion is the dominant baseline for most humans, though situational priming can temporarily shift people between promotion and prevention states.' },
      coreDebateQuestion: 'Is Regulatory Focus a fixed personality trait or a situational state?',
      empiricalConsensus: 'It is both: individuals have a chronic baseline disposition, AND product contexts (e.g., buying insurance vs. booking a vacation) strongly prime situational focus.'
    },
    developerTakeaway: 'Match copywriting to product category: cybersecurity, backups, and insurance require Prevention framing ("Protect against data loss"); creative tools and investment apps require Promotion framing ("Unlock your potential").',
    experiment: {
      title: 'The Regulatory Fit Toothpaste & Mug Experiment',
      hypothesis: 'Matching message framing to the consumer’s regulatory goal orientation increases willingness-to-pay by over 40%.',
      steps: [
        {
          id: 'reg_fit_choice',
          prompt: 'A consumer is shopping for baby car seats—a high-vigilance, duty-driven purchase (Prevention Focus). Which headline creates Regulatory Fit and maximizes conversion?',
          contextText: 'Higgins (2000): Match eager vs. vigilant strategies to the active motivational state.',
          type: 'product-choice',
          options: [
            { id: 'promo_headline', label: 'Headline A (Promotion Frame): "Give your child the happiest, most comfortable rides of their life!"', detail: 'Focuses on aspirational gains and advancement', badge: 'Mismatch' },
            { id: 'prev_headline', label: 'Headline B (Prevention Frame): "Engineered with 5-point steel armor so you never compromise your child’s safety."', detail: 'Focuses on vigilant protection and error prevention', badge: 'Regulatory Fit', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['reg_fit_choice'];
        const isFit = c === 'prev_headline';

        return {
          userClassification: isFit ? 'Regulatory Fit Architect' : 'Frame-Focus Mismatch',
          metricName: 'Regulatory Fit Premium',
          userMetric: isFit ? '+48% Willingness-to-Pay Lift' : 'Baseline Valuation',
          rationalBenchmark: '0% difference for identical crash-test ratings',
          empiricalHumanBenchmark: 'Higgins et al. (2003): Regulatory Fit subjects paid nearly 50% more for the exact same coffee mug ($8.29 vs $5.50)!',
          verdict: isFit
            ? 'Spot on! Buying a baby car seat activates an acute Prevention Focus (oughts, safety, vigilance). Headline B creates Regulatory Fit, making the product "feel right" and boosting trust.'
            : 'Headline A uses Promotion framing in a Prevention context, creating subtle cognitive friction that lowers conversion.',
          psychologicalAnalysis: 'When the manner of goal pursuit fits the user’s current motivational orientation, they experience processing fluency and attribute that positive feeling to the product itself.'
        };
      }
    },
    caseStudy: {
      brandOrContext: ' Listerine vs. Crest & Financial Robo-Advisors',
      headline: 'Promotion vs. Prevention in Consumer Packaged Goods',
      problemSummary: 'How can two brands in the exact same category coexist at premium prices without cannibalizing each other?',
      behavioralMechanism: 'Aaker & Lee (2001) showed that brands segment consumers by Regulatory Focus: CrestWhitestrips targets Promotion-focused buyers ("Get a dazzling radiant smile for your big date"), while Listerine targets Prevention-focused buyers ("Kill 99.9% of germs that cause gingivitis and plaque").',
      experimentSetup: 'A/B testing promotion-framed vs prevention-framed ads on consumers primed with aspirational vs protective goals.',
      empiricalData: {
        labelA: 'Mismatched Frame (No Fit)',
        valueA: '3.1% CTR / $5.50 Avg WTP',
        labelB: 'Matched Frame (Regulatory Fit)',
        valueB: '6.4% CTR / $8.29 Avg WTP (+51%)',
        metricDescription: 'Regulatory Fit increases both persuasion and monetary valuation.'
      },
      ethicalTakeaway: 'Tailoring health messages to a patient’s chronic regulatory focus doubles adherence to cancer screenings and exercise regimens.',
      interactiveComparison: {
        optionA: { title: 'Promotion Focus', subtitle: 'Motivated by growth, ideals, and eager gains. Fears missing out (omission).', tag: 'Eager Strategy' },
        optionB: { title: 'Prevention Focus', subtitle: 'Motivated by security, duty, and vigilance. Fears making a mistake (commission).', tag: 'Vigilant Strategy' },
        question: 'During an economic recession, how should a SaaS company pivot its homepage messaging?',
        answerExplanation: 'Shift from Promotion ("Grow revenue 2x faster") to Prevention ("Cut wasted cloud spend and protect your runway"), matching buyers’ heightened vigilance.'
      }
    },
    sandbox: {
      title: 'Regulatory Fit Persuasion Matrix',
      subtitle: 'Tune User Orientation (Prevention ↔ Promotion) and Message Framing to discover the Regulatory Fit resonance zone.',
      type: 'regulatory-focus-matrix',
      parameters: [
        { id: 'userFocus', name: 'User Orientation (0=Prevention, 100=Promotion)', symbol: 'U_rf', min: 0, max: 100, step: 5, defaultValue: 80, description: '0 = Vigilant safety-seeker, 100 = Eager aspiration-seeker', unit: '%' },
        { id: 'messageFrame', name: 'Message Frame (0=Vigilant, 100=Eager)', symbol: 'M_rf', min: 0, max: 100, step: 5, defaultValue: 75, description: '0 = Avoid loss/danger copy, 100 = Achieve gain/growth copy', unit: '%' }
      ],
      explanationText: 'Regulatory Fit occurs when User Orientation and Message Frame align (both near 0% OR both near 100%). Watch conversion drop when they cross in opposite directions!'
    },
    quiz: [
      {
        id: 'rf_q1',
        question: 'According to E. Tory Higgins’ Regulatory Focus Theory, what happens when a person experiences "Regulatory Fit"?',
        options: [
          'Their clothes fit better.',
          'The strategic framing of a message (eager vs. vigilant) matches their motivational orientation (promotion vs. prevention), making the decision "feel right" and increasing perceived value.',
          'The government approves a corporate merger.',
          'They stop caring about product quality.'
        ],
        correctIndex: 1,
        explanation: 'Regulatory Fit occurs when the means of pursuing a goal matches the person’s chronic or situational regulatory orientation, boosting engagement and valuation.',
        conceptTaught: 'Regulatory Fit'
      }
    ]
  }
];
