import { TheoryModule } from '../../types';

export const PERSUASION_THEORIES: TheoryModule[] = [
  {
    id: 'cognitive-dissonance',
    title: 'Cognitive Dissonance & Post-Purchase Rationalization',
    shortTitle: 'Cognitive Dissonance',
    category: 'persuasion-learning',
    pioneers: ['Leon Festinger', 'James Carlsmith', 'Elliot Aronson'],
    year: 1957,
    tagline: 'When our actions clash with our beliefs, we experience acute psychological discomfort—and rewrite our beliefs to justify what we already did.',
    coreEquation: 'Dissonance = Σ(Incompatible Cognitions × Importance) / Σ(Consonant Cognitions)',
    coreEquationExplanation: 'Because past behavior cannot be undone, humans resolve dissonance by changing their internal attitude to match their past action (e.g., convincing yourself an overpriced purchase was actually brilliant).',
    homoEconomicusView: 'Preferences cause choices ($Preferences \to Action$). Past choices never retroactively alter a rational agent’s underlying preference ordering.',
    humanRealityView: 'Choices cause preferences ($Action \to Preferences$)! In Festinger & Carlsmith’s (1959) famous peg-turning study, subjects paid just $1 to tell the next student a boring task was fun actually convinced THEMSELVES the task was fun—whereas subjects paid $20 felt no dissonance ("I lied for $20") and rated the task boring!',
    keyConcepts: [
      'Induced Compliance ($1 vs. $20 Peg-Turning Paradox)',
      'Post-Purchase Rationalization / Buyer’s Remorse Defense',
      'Effort Justification (We love groups/products more when initiation is hard)',
      'Free-Choice Spreading of Alternatives (Brehm 1956)'
    ],
    scientistDebate: {
      scientistA: { name: 'Leon Festinger', affiliation: 'Stanford University', stance: 'Dissonance is an aversive physiological drive state (like hunger or thirst) that forces cognitive reorganization to restore internal harmony.' },
      scientistB: { name: 'Daryl Bem', affiliation: 'Cornell University', stance: 'Self-Perception Theory: People don’t feel emotional tension; they simply observe their own external behavior like an outsider and infer their attitude from it.' },
      coreDebateQuestion: 'Is attitude change driven by uncomfortable emotional arousal (Festinger) or cool self-observation (Bem)?',
      empiricalConsensus: 'Zanna & Cooper (1974) proved both play a role: large attitude clashes create real physiological arousal (Festinger), while mild ambiguous actions operate via self-perception (Bem).'
    },
    developerTakeaway: 'The 48 hours immediately after a customer buys a high-ticket item or annual subscription is the peak Cognitive Dissonance window. Send a congratulatory onboarding email validating their smart decision to prevent refund requests.',
    experiment: {
      title: 'Festinger & Carlsmith’s $1 vs. $20 Paradox',
      hypothesis: 'A smaller external justification ($1) forces greater internal attitude change than a large reward ($20).',
      steps: [
        {
          id: 'festinger_choice',
          prompt: 'Participants spend 1 hour turning wooden pegs—an excruciatingly dull task. The experimenter asks them to tell the next waiting participant that the task was "exciting and fun." Who ends up genuinely believing the task was actually fun?',
          contextText: 'Compare internal vs. external justification for counter-attitudinal behavior.',
          type: 'product-choice',
          options: [
            { id: 'paid_20', label: 'Group A: Paid $20 (~$210 in today’s money) to say it was fun', detail: 'High external financial reward for compliance', badge: '$20 Reward' },
            { id: 'paid_1', label: 'Group B: Paid only $1 (~$10 today) to say it was fun', detail: 'Insufficient external justification for lying', badge: '$1 Reward', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['festinger_choice'];
        const isOneDollar = c === 'paid_1';

        return {
          userClassification: isOneDollar ? 'Cognitive Dissonance Theorist' : 'Standard Reinforcement Thinker',
          metricName: 'Internal Attitude Shift',
          userMetric: isOneDollar ? '+1.35 Fun Rating ($1 Group)' : '-0.05 Fun Rating ($20 Group)',
          rationalBenchmark: 'Both groups know the task was objectively boring (-0.45)',
          empiricalHumanBenchmark: 'Festinger & Carlsmith (1959): $1 group rated task +1.35; $20 group rated it -0.05!',
          verdict: isOneDollar
            ? 'Brilliant! The $20 group had a clear external excuse ("I lied because they paid me $20"). The $1 group had no external excuse—so to avoid feeling like a cheap liar, their brains rewrote their memory to believe the task really was fun!'
            : 'Counterintuitively, paying people MORE money resulted in LESS attitude change! $20 gave them an external excuse, so they never had to change their true belief.',
          psychologicalAnalysis: 'When you induce someone to take a small voluntary action without heavy coercion or huge bribes, they internalize the behavior as their own authentic belief.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Luxury Automotive Post-Purchase Ads & Exclusive Clubs',
      headline: 'Who Reads Porsche Ads? People Who Already Bought a Porsche Yesterday',
      problemSummary: 'Why do luxury carmakers spend millions on print and video ads celebrating owners rather than technical spec sheets?',
      behavioralMechanism: 'Ehrlich et al. (1957) discovered that the #1 consumers of car advertisements for Brand X are people who bought Brand X within the last 30 days! After spending $90,000, buyers suffer intense post-purchase dissonance ("Did I make a huge mistake not buying the Mercedes?"). They actively seek out ads for their own car to soothe dissonance and downgrade the rejected alternative.',
      experimentSetup: 'Ad readership tracking among recent car buyers vs. active pre-purchase shoppers.',
      empiricalData: {
        labelA: 'Shoppers Reading Brand X Ads Before Buying',
        valueA: '34% readership rate',
        labelB: 'Owners Reading Brand X Ads AFTER Buying',
        valueB: '68% readership rate (2x higher!)',
        metricDescription: 'Post-purchase consumers hungrily consume reassuring marketing to resolve buyer’s remorse.'
      },
      ethicalTakeaway: 'Effort Justification also explains why grueling bootcamps, fraternities, and high-application-hurdle clubs command fierce member loyalty.',
      interactiveComparison: {
        optionA: { title: 'Zero-Effort Instant Club Signup', subtitle: 'Easy entry, but zero Effort Justification—members quit casually.', tag: 'Low Dissonance' },
        optionB: { title: 'Selective Application + Onboarding Challenge', subtitle: '"I worked hard to get in, so this community must be extraordinary."', tag: 'Effort Justification' },
        question: 'Why did Aronson & Mills (1959) find that women who underwent a difficult initiation rated a dull discussion group as fascinating?',
        answerExplanation: 'Effort Justification: suffering through a tough initiation for a worthless group creates unbearable dissonance, so the brain inflates the value of the group!'
      }
    },
    sandbox: {
      title: 'Cognitive Dissonance & Attitude Shift Simulator',
      subtitle: 'Adjust Effort/Sacrifice Made and External Bribe/Coercion to see how much a person rewrites their internal attitude.',
      type: 'cognitive-dissonance-scale',
      parameters: [
        { id: 'effortInvested', name: 'Voluntary Effort / Cost Paid', symbol: 'Eff', min: 10, max: 100, step: 5, defaultValue: 85, description: 'Time, money, or public commitment invested in the choice', unit: '%' },
        { id: 'externalJustification', name: 'External Bribe or Coercion', symbol: 'Ext', min: 0, max: 100, step: 5, defaultValue: 15, description: 'External cash reward or forced mandate excuse', unit: '%' }
      ],
      explanationText: 'Dissonance peaks when Voluntary Effort is HIGH and External Bribe/Excuse is LOW—forcing the brain to dramatically upgrade its attitude toward the chosen item!'
    },
    quiz: [
      {
        id: 'cd_q1',
        question: 'According to Brehm’s (1956) "Free-Choice Paradigm", what happens immediately after a consumer chooses between two equally attractive products (Product A and Product B)?',
        options: [
          'They immediately hate Product A.',
          'Spreading of Alternatives: They upgrade their rating of the chosen Product A and downgrade their rating of the rejected Product B to reduce post-decision dissonance.',
          'Their valuation of both products stays identical.',
          'They forget which one they bought.'
        ],
        correctIndex: 1,
        explanation: 'To silence the nagging worry that they gave up the good features of Product B, the mind magnifies the virtues of A and the flaws of B.',
        conceptTaught: 'Spreading of Alternatives'
      }
    ]
  },
  {
    id: 'elaboration-likelihood-model',
    title: 'Elaboration Likelihood Model (ELM) of Persuasion',
    shortTitle: 'Elaboration Likelihood (ELM)',
    category: 'persuasion-learning',
    pioneers: ['Richard E. Petty', 'John T. Cacioppo'],
    year: 1986,
    tagline: 'Persuasion travels along two distinct neural highways: the Central Route (deep logical scrutiny) or the Peripheral Route (superficial heuristics, beauty, and celebrity cues).',
    coreEquation: 'Route = f(Motivation × Ability) → Central (Enduring) vs. Peripheral (Fleeting)',
    coreEquationExplanation: 'When both Motivation (personal relevance) and Ability (time, domain knowledge, low distraction) are high, consumers scrutinize argument strength (Central Route). When either is low, they rely on surface cues (Peripheral Route).',
    homoEconomicusView: 'All buyers process product specifications, total cost of ownership, and objective evidence with uniform analytical depth.',
    humanRealityView: 'Because cognitive energy is scarce, humans only engage the Central Route for high-stakes, personally relevant decisions. For 90% of daily consumer encounters, we run on the Peripheral Route—persuaded by attractive packaging, celebrity endorsements, background music, and the sheer number (rather than quality) of arguments!',
    keyConcepts: [
      'Central Route Processing (High elaboration: scrutinizes data, logic, and evidence)',
      'Peripheral Route Processing (Low elaboration: swayed by celebrity, authority, aesthetics, mood)',
      'Attitude Durability (Central attitudes resist counter-persuasion; Peripheral attitudes decay fast)',
      'Need for Cognition (Individual personality trait measuring enjoyment of deep thinking)'
    ],
    scientistDebate: {
      scientistA: { name: 'Richard Petty & John Cacioppo', affiliation: 'Ohio State & U. of Chicago', stance: 'Central and Peripheral routes represent qualitatively distinct processes with different consequences for attitude persistence and behavior prediction.' },
      scientistB: { name: 'Arie Kruglanski', affiliation: 'University of Maryland', stance: 'Unimodel of Persuasion: Both "cues" and "arguments" are simply pieces of evidence processed via the same syllogistic reasoning depending on length and complexity.' },
      coreDebateQuestion: 'Are Central and Peripheral routes two separate systems or a single continuum?',
      empiricalConsensus: 'Regardless of neural unity, marketing effectiveness depends critically on matching argument density vs. visual heuristics to the audience’s elaboration level.'
    },
    developerTakeaway: 'Design landing pages for BOTH routes simultaneously: place Peripheral cues above the fold (clean design, recognizable logos, star ratings) for fast scanners, and deep Central documentation (benchmarks, security whitepapers, ROI calculators) below the fold for high-motivation buyers.',
    experiment: {
      title: 'Petty, Cacioppo & Schumann’s (1983) Razor Ad Experiment',
      hypothesis: 'Strong logical arguments win when personal involvement is high, but celebrity endorsements win when involvement is low.',
      steps: [
        {
          id: 'elm_low_involvement',
          prompt: 'Scenario A (Low Involvement): Shoppers are casually scrolling past an ad for a $3 disposable pen they barely care about. Which ad converts better?',
          contextText: 'Motivation to elaborate is near zero.',
          type: 'product-choice',
          options: [
            { id: 'pen_central', label: 'Ad 1 (Central): 600-word technical breakdown of tungsten-carbide ballpoint viscosity', detail: 'High argument quality, zero celebrity cues', badge: 'Central Route' },
            { id: 'pen_peripheral', label: 'Ad 2 (Peripheral): Famous movie star holding the pen with upbeat music & 5-star badge', detail: 'Low argument depth, high peripheral attractiveness', badge: 'Peripheral Route', isRational: true }
          ]
        },
        {
          id: 'elm_high_involvement',
          prompt: 'Scenario B (High Involvement): A CTO is selecting a $150,000 enterprise database migration where a failure gets them fired. Which pitch wins?',
          contextText: 'Both Motivation and Ability to elaborate are at 100%.',
          type: 'product-choice',
          options: [
            { id: 'db_central', label: 'Pitch 1 (Central): Rigorous p99 latency benchmarks, ACID compliance proofs, and TCO spreadsheet', detail: 'Cogent, verifiable logical evidence', badge: 'Central Route', isRational: true },
            { id: 'db_peripheral', label: 'Pitch 2 (Peripheral): Flashy neon Mascot + rap video by a celebrity influencer', detail: 'Superficial peripheral cues with weak technical substance', badge: 'Peripheral Route' }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c1 = answers['elm_low_involvement'];
        const c2 = answers['elm_high_involvement'];
        const bothRight = c1 === 'pen_peripheral' && c2 === 'db_central';

        return {
          userClassification: bothRight ? 'Master of Dual-Route Persuasion' : 'Single-Route Generalizer',
          metricName: 'ELM Route Matching Accuracy',
          userMetric: bothRight ? '2 / 2 Optimal Route Matches' : '1 / 2 Route Match',
          rationalBenchmark: 'Always evaluate technical specs regardless of price',
          empiricalHumanBenchmark: 'Petty et al. (1983): Celebrity endorsement lifted low-involvement attitudes by +84%, but had ZERO effect under high involvement!',
          verdict: bothRight
            ? 'Spot on! Under low involvement, people won’t read 600 words about ink viscosity—peripheral cues rule. Under high involvement, weak arguments paired with a celebrity actually backfire and annoy the buyer!'
            : 'Remember: Central arguments bounce off low-involvement audiences, while superficial Peripheral glitter insults high-involvement buyers.',
          psychologicalAnalysis: 'Elaboration requires both Motivation (do I care?) and Ability (do I have the time and mental bandwidth?). If either is missing, the brain defaults to the Peripheral shortcut.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Apple Product Keynotes & B2B SaaS Landing Pages',
      headline: 'Designing Simultaneously for Scanners (Peripheral) and Evaluators (Central)',
      problemSummary: 'A product page visits both busy executives (5 seconds of attention) and technical engineers (30 minutes of scrutiny).',
      behavioralMechanism: 'Apple’s product pages are a masterclass in Dual-Route ELM architecture: the hero section hits the Peripheral Route with cinematic photography, emotional minimalism, and iconic status cues. Scroll down or click "Compare Tech Specs", and the page transitions into dense Central Route evidence: M-series transistor counts, Geekbench ratios, and battery watt-hour charts.',
      experimentSetup: 'Eye-tracking and conversion studies across B2B software pages comparing spec-only vs cue-only vs hybrid ELM layouts.',
      empiricalData: {
        labelA: 'Single-Route Page (Specs Only or Fluff Only)',
        valueA: '2.4% Enterprise Conversion',
        labelB: 'Dual-Route ELM Hybrid Architecture',
        valueB: '5.9% Conversion (+145% lift)',
        metricDescription: 'Peripheral cues capture initial attention; Central arguments close high-stakes deals.'
      },
      ethicalTakeaway: 'Pharmaceutical commercials on TV deliberately play fast, sunny family picnic videos (Peripheral Route) while reading side effects at 2x speed—hijacking ability to process Central risks.',
      interactiveComparison: {
        optionA: { title: 'Central Route Attitude', subtitle: 'Hard to form, but persistent, resistant to attack, and strongly predicts behavior.', tag: 'Deep Elaboration' },
        optionB: { title: 'Peripheral Route Attitude', subtitle: 'Easy to form via jingles/celebrities, but fragile and easily switched by competitors.', tag: 'Low Elaboration' },
        question: 'What happens if you put 10 weak, flimsy arguments in an ad for a high-involvement audience?',
        answerExplanation: 'It backfires! High-involvement listeners scrutinized the weak arguments, generating counter-arguments that made their attitude MORE negative than seeing no ad at all.'
      }
    },
    sandbox: {
      title: 'ELM Central vs. Peripheral Persuasion Router',
      subtitle: 'Adjust Audience Motivation, Cognitive Ability, Argument Strength, and Peripheral Cues to trace the persuasion pathway.',
      type: 'elm-persuasion-routes',
      parameters: [
        { id: 'motivation', name: 'Personal Relevance (Motivation)', symbol: 'Mot', min: 0, max: 100, step: 5, defaultValue: 75, description: 'How much the topic personally affects the user', unit: '%' },
        { id: 'ability', name: 'Cognitive Bandwidth (Ability)', symbol: 'Abil', min: 0, max: 100, step: 5, defaultValue: 70, description: 'Available time, quiet focus, and domain literacy', unit: '%' },
        { id: 'argQuality', name: 'Logical Argument Quality', symbol: 'Arg', min: 10, max: 100, step: 5, defaultValue: 85, description: 'Strength of objective data and proof', unit: '%' },
        { id: 'peripheralCue', name: 'Peripheral Attractiveness / Celebrity', symbol: 'Cue', min: 10, max: 100, step: 5, defaultValue: 60, description: 'Visual polish, star power, and social badges', unit: '%' }
      ],
      explanationText: 'Elaboration Likelihood = Motivation × Ability. When both are high, Logical Argument Quality dominates persuasion; lower either slider below 40% and watch the switch flip to the Peripheral Route!'
    },
    quiz: [
      {
        id: 'elm_q1',
        question: 'Under Petty & Cacioppo’s Elaboration Likelihood Model, what two conditions MUST be present for a consumer to use the Central Route of persuasion?',
        options: [
          'High income and a university degree.',
          'Both high Motivation (personal relevance) AND high Ability (cognitive bandwidth/knowledge) to process the message.',
          'A celebrity spokesperson and catchy music.',
          'A countdown timer and scarcity badge.'
        ],
        correctIndex: 1,
        explanation: 'Even if a consumer is highly motivated, if they are distracted or lack ability (e.g., noisy room, 5-second highway billboard), they are forced onto the Peripheral Route.',
        conceptTaught: 'Prerequisites for Central Processing'
      }
    ]
  },
  {
    id: 'social-cognitive-theory',
    title: 'Social Cognitive Theory & Observational Learning',
    shortTitle: 'Social Cognitive (Bandura)',
    category: 'persuasion-learning',
    pioneers: ['Albert Bandura'],
    year: 1977,
    tagline: 'Humans do not need direct trial-and-error to learn; we acquire behaviors by watching role models get rewarded—governed by Self-Efficacy and Reciprocal Determinism.',
    coreEquation: 'Behavior ↔ Personal Factors (Self-Efficacy) ↔ Environment',
    coreEquationExplanation: 'Bandura’s Triadic Reciprocal Determinism shows that human behavior is an interacting 3-way loop between internal cognition, external social environment, and action—driven by Attention, Retention, Reproduction, and Motivation.',
    homoEconomicusView: 'Agents update beliefs solely from direct personal payoffs or formal information tables.',
    humanRealityView: 'Through Vicarious Reinforcement, watching a relatable peer or creator achieve status, fitness, or wealth using a product rewires our own outcome expectations and raises Self-Efficacy ("If someone like me can do it, I can too").',
    keyConcepts: [
      'Triadic Reciprocal Determinism (Person ↔ Environment ↔ Behavior)',
      'Self-Efficacy (Belief in one’s capability to execute a specific task)',
      'Vicarious Reinforcement (Learning by seeing others rewarded or punished)',
      '4 Stages of Modeling (Attention → Retention → Motor Reproduction → Motivation)'
    ],
    scientistDebate: {
      scientistA: { name: 'Albert Bandura', affiliation: 'Stanford University', stance: 'Radical behaviorism (Skinner) is incomplete because humans symbolically model complex behaviors from observation alone without ever receiving a direct pellet of food.' },
      scientistB: { name: 'B.F. Skinner', affiliation: 'Harvard University', stance: 'What Bandura calls internal "self-efficacy" is merely a byproduct of an organism’s past history of environmental reinforcement.' },
      coreDebateQuestion: 'Do internal beliefs (Self-Efficacy) independently cause action, or only past rewards?',
      empiricalConsensus: 'Bandura’s Bobo Doll and phobia-desensitization studies proved that raising perceived Self-Efficacy predicts behavioral execution even when past reinforcement history is held constant.'
    },
    developerTakeaway: 'User onboarding videos work best when they show a relatable peer (not a faceless voiceover) completing the workflow and receiving an immediate payoff (Vicarious Reinforcement).',
    experiment: {
      title: 'The Vicarious Modeling & Self-Efficacy Trial',
      hypothesis: 'Showing a relatable peer overcoming initial struggle builds higher Self-Efficacy and adoption than showing a flawless superhuman expert.',
      steps: [
        {
          id: 'bandura_model',
          prompt: 'You are designing a marketing video to convince nervous first-time investors to open an index fund account. Which role model generates the highest signup rate?',
          contextText: 'Apply Bandura’s Perceived Similarity and Coping Model principles.',
          type: 'product-choice',
          options: [
            { id: 'mastery_expert', label: 'Video A (Mastery Expert): A Wall Street billionaire on a yacht saying "Investing is effortless!"', detail: 'High status, low perceived similarity to novice viewer', badge: 'Distant Model' },
            { id: 'coping_peer', label: 'Video B (Coping Peer Model): A regular teacher saying "I was terrified of losing money too—here is how I set up a $50/mo auto-invest in 3 minutes."', detail: 'High similarity + models overcoming the exact fear', badge: 'Vicarious Efficacy', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['bandura_model'];
        const isPeer = c === 'coping_peer';

        return {
          userClassification: isPeer ? 'Social Cognitive Architect' : 'Prestige Halo Strategist',
          metricName: 'Self-Efficacy Transfer Rate',
          userMetric: isPeer ? '+64% Novice Conversion Lift' : '+12% Novice Conversion Lift',
          rationalBenchmark: 'Both videos contain the same 3-minute setup instructions',
          empiricalHumanBenchmark: 'Schunk & Bandura (1987): "Coping models" who verbalize overcoming doubt raise observer Self-Efficacy 2x more than flawless "Mastery models"!',
          verdict: isPeer
            ? 'Spot on! Bandura proved that when observers see a model who looks like them overcome the same hesitation ("Coping Model"), their own Self-Efficacy surges.'
            : 'While a billionaire commands status, novices think "That works for him, not for someone like me," leaving their Self-Efficacy frozen.',
          psychologicalAnalysis: 'Observational learning requires identification: the closer the psychological match between observer and model, the stronger the transfer of Self-Efficacy.'
        };
      }
    },
    caseStudy: {
      brandOrContext: ' Peloton, Duolingo & Creator Economy UGC Ads',
      headline: 'Why User-Generated "Get Ready With Me" Videos Outperform Studio Commercials',
      problemSummary: 'Why do raw smartphone videos filmed by everyday customers convert 3x better on TikTok and Instagram than $500,000 Madison Avenue commercials?',
      behavioralMechanism: 'Polished studio commercials trigger skepticism and feel psychologically distant. Raw User-Generated Content (UGC) activates all four of Bandura’s observational learning stages: (1) Attention—authentic human face; (2) Retention—relatable step-by-step usage; (3) Reproduction—"That looks easy enough for me to do" (Self-Efficacy); (4) Motivation—seeing the creator’s genuine delight and social praise (Vicarious Reinforcement).',
      experimentSetup: 'Meta & TikTok ad auction benchmarks comparing polished brand creative vs peer-modeled UGC across 1,000+ direct-to-consumer brands.',
      empiricalData: {
        labelA: 'Polished Studio Brand Commercial',
        valueA: '0.8% CTR / High CPA',
        labelB: 'Relatable Peer Coping Model (UGC)',
        valueB: '2.9% CTR / -48% Customer Acquisition Cost',
        metricDescription: 'Vicarious peer modeling bridges the Self-Efficacy gap for first-time buyers.'
      },
      ethicalTakeaway: 'Miguel Sabido pioneered "Entertainment-Education" soap operas in Mexico and India using Bandura’s transitional role models, boosting adult literacy enrollments by 800,000 in a single year!',
      interactiveComparison: {
        optionA: { title: 'Flawless Mastery Model', subtitle: 'Performs effortlessly from the start. Intimidates anxious beginners.', tag: 'Low Similarity' },
        optionB: { title: 'Relatable Coping Model', subtitle: 'Starts hesitant, uses the tool step-by-step, and succeeds.', tag: 'High Self-Efficacy' },
        question: 'According to Bandura, what is the #1 most powerful source of Self-Efficacy?',
        answerExplanation: 'Mastery Experiences (succeeding at a small initial step yourself), followed closely by Vicarious Experiences (watching a relatable peer succeed).'
      }
    },
    sandbox: {
      title: 'Bandura Observational Learning & Self-Efficacy Simulator',
      subtitle: 'Tune Model Similarity, Vicarious Reward Visibility, and Task Complexity to simulate observer behavior adoption.',
      type: 'bandura-triadic-loop',
      parameters: [
        { id: 'modelSimilarity', name: 'Perceived Model Similarity', symbol: 'Sim', min: 10, max: 100, step: 5, defaultValue: 80, description: 'How relatable the role model is to the target user', unit: '%' },
        { id: 'vicariousReward', name: 'Visible Vicarious Payoff', symbol: 'Rew', min: 10, max: 100, step: 5, defaultValue: 85, description: 'Clarity of the reward/status earned by the model', unit: '%' },
        { id: 'taskComplexity', name: 'Perceived Task Complexity', symbol: 'Diff', min: 10, max: 100, step: 5, defaultValue: 30, description: 'Difficulty barrier of reproducing the behavior', unit: '%' }
      ],
      explanationText: 'Watch how Attention → Retention → Reproduction → Motivation multiply together: if Perceived Task Complexity is too high, Motor Reproduction drops and breaks the loop!'
    },
    quiz: [
      {
        id: 'sct_q1',
        question: 'What does Albert Bandura’s concept of "Triadic Reciprocal Determinism" state?',
        options: [
          'Humans are 100% controlled by genetic instincts.',
          'Behavior, internal Personal factors (cognition/self-efficacy), and the external Environment continuously influence and determine one another in a two-way triangle.',
          'People only learn when punished three times.',
          'Advertising only works in groups of three.'
        ],
        correctIndex: 1,
        explanation: 'Unlike strict behaviorism (Environment → Behavior), Bandura showed that people both are shaped by and actively reshape their environment through cognitive agency.',
        conceptTaught: 'Triadic Reciprocal Determinism'
      }
    ]
  },
  {
    id: 'operant-conditioning',
    title: 'Operant Conditioning & Variable Reward Schedules',
    shortTitle: 'Variable Rewards (Skinner)',
    category: 'persuasion-learning',
    pioneers: ['B.F. Skinner', 'Nir Eyal', 'Wolfram Schultz'],
    year: 1938,
    tagline: 'Predictable rewards breed boredom; unpredictable Variable-Ratio rewards create relentless, extinction-resistant habit loops.',
    coreEquation: 'Response Rate(Variable Ratio) >> Response Rate(Fixed Ratio / Fixed Interval)',
    coreEquationExplanation: 'Neuroscientist Wolfram Schultz proved that dopamine neurons fire NOT when a reward is received, but in anticipation of an UNCERTAIN reward (Reward Prediction Error, peaking at ~50% uncertainty).',
    homoEconomicusView: 'Risk-averse rational agents prefer a guaranteed $5 reward every 5 actions over a random 20% chance of $5 on any action (identical expected value, lower variance).',
    humanRealityView: 'In B.F. Skinner’s operant chambers, pigeons and humans on Fixed schedules pause after every reward. On a Variable-Ratio schedule (where the next pull might pay out on try #1, #7, or #19), response rates skyrocket into compulsive, non-stop action—powering slot machines, gacha loot boxes, and pull-to-refresh social feeds.',
    keyConcepts: [
      'Fixed-Interval vs. Variable-Interval Schedules (Paycheck vs. Checking email)',
      'Fixed-Ratio vs. Variable-Ratio Schedules (Buy-10-Get-1 punch card vs. Slot machine)',
      'Dopamine Reward Prediction Error (Anticipation > Consumption)',
      'Extinction Resistance (Variable habits persist longest after rewards stop)'
    ],
    scientistDebate: {
      scientistA: { name: 'B.F. Skinner', affiliation: 'Harvard University', stance: 'All complex human consumer and gambling habits are shaped by schedules of contingent reinforcement in the environment.' },
      scientistB: { name: 'Noam Chomsky', affiliation: 'MIT', stance: 'Reducing human language, creativity, and higher cognition to pigeon lever-pressing ignores innate generative mental structures.' },
      coreDebateQuestion: 'How much of modern digital engagement is driven by Skinnerian reinforcement schedules?',
      empiricalConsensus: 'While higher cognition governs complex goals, low-friction digital scrolling and loot-box mechanics operate directly on conserved striatal dopamine circuits.'
    },
    developerTakeaway: 'Nir Eyal’s Hook Model (Trigger → Action → Variable Reward → Investment) uses Three Variable Rewards: Rewards of the Tribe (social likes), Rewards of the Hunt (feed discoveries), and Rewards of the Self (mastery). Use ethically—never to induce compulsive financial or mental harm.',
    experiment: {
      title: 'The Fixed vs. Variable Reinforcement Trial',
      hypothesis: 'Uncertain variable rewards generate higher engagement frequency than predictable fixed rewards of equal expected value.',
      steps: [
        {
          id: 'skinner_coffee',
          prompt: 'A coffee shop wants to maximize repeat visits using a budget of $0.50 in free rewards per visit. Which loyalty mechanic drives higher weekly customer excitement and visit frequency?',
          contextText: 'Both options cost the coffee shop the exact same $0.50/visit average!',
          type: 'product-choice',
          options: [
            { id: 'fixed_punch', label: 'Program A (Fixed-Ratio 10): Buy 9 coffees, get the 10th coffee ($5) free', detail: 'Predictable, zero uncertainty. suffers from "post-reinforcement pause" at 0/10.', badge: 'Fixed-Ratio (FR-10)' },
            { id: 'variable_spin', label: 'Program B (Variable-Ratio): Every purchase lets you tap the barista screen—1-in-10 instant chance your coffee is FREE on the spot!', detail: 'Unpredictable dopamine spike on every checkout', badge: 'Variable-Ratio (VR-10)', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['skinner_coffee'];
        const isVar = c === 'variable_spin';

        return {
          userClassification: isVar ? 'Dopamine & Variable Schedule Architect' : 'Predictable Utility Planner',
          metricName: 'Reinforcement Engagement Slope',
          userMetric: isVar ? '2.4x Higher Repeat Frequency (VR-10)' : 'Baseline Linear Accrual (FR-10)',
          rationalBenchmark: 'Identical Expected Value ($0.50 per visit)',
          empiricalHumanBenchmark: 'Shen, Fishbach & Hsee (2015) "Motivating-Uncertainty Effect": Uncertain rewards doubled exercise & purchase rates!',
          verdict: isVar
            ? 'Spot on! Fixed-ratio punch cards suffer from the "post-reinforcement pause"—when a card is at 0/10 stamps, the reward feels 9 coffees away. With Variable-Ratio, EVERY single visit could be a winner!'
            : 'While fixed punch cards feel safe, Skinner showed they suffer from low engagement right after reset (0/10 stamps).',
          psychologicalAnalysis: 'Neuroimaging shows that a 50% uncertain reward releases nearly double the striatal dopamine of a 100% predictable reward of the same expected value.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'TikTok "For You" Page, Pull-to-Refresh & Video Game Loot Boxes',
      headline: 'The Slot Machine in Your Pocket: Variable Ratio by Design',
      problemSummary: 'Why can someone scroll short-form video feeds for 90 minutes straight despite intending to check their phone for 30 seconds?',
      behavioralMechanism: 'Loren Brichter invented the "pull-to-refresh" gesture in 2009, later comparing it directly to a Las Vegas slot machine lever. In TikTok’s feed, Video #1 is boring, Video #2 is okay, Video #3 makes you laugh out loud (Jackpot!), Video #4 is boring. Because you never know if the very next swipe holds a hilarious hit, your thumb keeps swiping on a textbook Variable-Ratio schedule.',
      experimentSetup: 'Behavioral telemetry comparing chronological deterministic feeds vs variable-reward algorithmic feeds.',
      empiricalData: {
        labelA: 'Predictable Chronological Feed',
        valueA: '14 mins/day average session',
        labelB: 'Variable-Ratio Algorithmic Feed',
        valueB: '58 mins/day average session (+314%)',
        metricDescription: 'Intermittent unpredictable reinforcement maximizes session length and resists extinction.'
      },
      ethicalTakeaway: 'Belgium, the Netherlands, and several regulators have restricted paid "Loot Boxes" in games targeted at minors because they exploit identical Variable-Ratio pathways as casinos.',
      interactiveComparison: {
        optionA: { title: 'Fixed-Ratio Schedule', subtitle: 'High burst before reward, followed by a dead pause right after reward.', tag: 'Stepped Scallop' },
        optionB: { title: 'Variable-Ratio Schedule', subtitle: 'Relentless, high-velocity response rate with no pauses.', tag: 'Steep Linear Slope' },
        question: 'What happens when a slot machine or app stops giving rewards (Extinction)?',
        answerExplanation: 'A Fixed-Ratio user quits almost immediately once the expected reward fails to appear; a Variable-Ratio user keeps pulling the lever hundreds of times thinking "A win must be due!"'
      }
    },
    sandbox: {
      title: 'Skinner Cumulative Response Schedule Grapher',
      subtitle: 'Compare Fixed-Interval, Fixed-Ratio, and Variable-Ratio reinforcement schedules on cumulative behavioral responses.',
      type: 'skinner-variable-ratio',
      parameters: [
        { id: 'rewardUncertainty', name: 'Reward Uncertainty (Variance)', symbol: 'σ²', min: 0, max: 100, step: 5, defaultValue: 80, description: '0% = Strictly Fixed Predictable, 100% = Pure Variable-Ratio Slot Machine', unit: '%' },
        { id: 'rewardFrequency', name: 'Average Reinforcement Rate', symbol: 'R_f', min: 10, max: 90, step: 5, defaultValue: 50, description: 'How frequently rewards occur on average', unit: '%' }
      ],
      explanationText: 'Set Uncertainty to 0% to see the classic Fixed-Interval "scallop" pause after every reward. Raise Uncertainty to 85% to see the steep, unbroken Variable-Ratio engagement line!'
    },
    quiz: [
      {
        id: 'oc_q1',
        question: 'Which reinforcement schedule produces the highest, most consistent response rate and is the hardest to extinguish?',
        options: [
          'Fixed-Interval (e.g., bi-weekly salary paycheck).',
          'Variable-Ratio (e.g., slot machines and pull-to-refresh feeds where rewards occur after an unpredictable number of actions).',
          'Fixed-Ratio (e.g., piecework factory pay every 10 units).',
          'Continuous Reinforcement (reward every single time).'
        ],
        correctIndex: 1,
        explanation: 'Variable-Ratio schedules eliminate post-reinforcement pauses because the organism never knows if the very next action will trigger the reward.',
        conceptTaught: 'Variable-Ratio Reinforcement'
      }
    ]
  },
  {
    id: 'cialdini-persuasion',
    title: 'Cialdini’s Principles of Influence & Reciprocity',
    shortTitle: 'Cialdini’s Principles',
    category: 'persuasion-learning',
    pioneers: ['Robert Cialdini'],
    year: 1984,
    tagline: 'Human compliance operates on "Click, Whirr" automatic triggers: Reciprocity, Commitment & Consistency, Social Proof, Authority, Liking, and Scarcity.',
    coreEquation: 'Compliance = f(Reciprocity, Consistency, SocialProof, Authority, Liking, Scarcity)',
    coreEquationExplanation: 'Cialdini spent 3 years undercover in car dealerships, telemarketing rooms, and fundraising charities to isolate the universal weapons of social influence.',
    homoEconomicusView: 'Receiving an unsolicited $0.10 mint or free address label creates zero legal or rational obligation to tip 23% more or donate $50.',
    humanRealityView: 'Humans are bound by deep evolutionary reciprocity norms: we hate feeling indebted. When a waiter brings 2 unsolicited mints and turns back to offer 1 more "just for you," tips jump by 23%! And once we agree to a tiny initial request (Foot-in-the-Door), our need for Consistency compels us to agree to massive follow-up requests.',
    keyConcepts: [
      'Reciprocity (Give an unexpected, personalized gift first; Rejection-then-Retreat concession)',
      'Commitment & Consistency (Foot-in-the-Door technique; public active commitments)',
      'Authority & Liking (Credible credentials + similarity, compliments, and shared goals)',
      'Social Proof & Scarcity (Peer norms under uncertainty + Fear of losing access)'
    ],
    scientistDebate: {
      scientistA: { name: 'Robert Cialdini', affiliation: 'Arizona State University', stance: 'These principles are adaptive evolutionary shortcuts ("Click, Whirr") that allow society to function, but become weapons when exploited by compliance profiteers.' },
      scientistB: { name: 'mokhtar & Knowles (Omega Strategy)', affiliation: 'University of Arkansas', stance: 'Alpha strategies (Cialdini’s 6 principles) push people toward compliance by adding force; Omega strategies persuade by reducing psychological resistance and reactance.' },
      coreDebateQuestion: 'Is it better to amplify attraction (Cialdini Alpha) or dissolve resistance (Omega)?',
      empiricalConsensus: 'Combining both—offering an unconditional gift (Reciprocity) while explicitly affirming "But of course, you are free to choose" (By-Then-You-Are-Free Reactance removal)—doubles compliance.'
    },
    developerTakeaway: 'Give genuine value BEFORE asking for an email or credit card (Reciprocity: let users try the tool and export their first creation free). Use micro-commitments (Commitment & Consistency: a 1-question quiz) before the signup screen.',
    experiment: {
      title: 'Strohmetz & Cialdini’s Restaurant Mint & Foot-in-the-Door Lab',
      hypothesis: 'A personalized, unexpected $0.05 gift triggers a disproportionate financial reciprocation.',
      steps: [
        {
          id: 'mint_step',
          prompt: 'Strohmetz et al. (2002) tested 3 ways servers delivered the check at a restaurant. Which method increased tips by +23%?',
          contextText: 'Evaluate how personalization and unexpectedness amplify the Reciprocity norm.',
          type: 'product-choice',
          options: [
            { id: 'no_mint', label: 'Method A: Deliver the check with zero mints', detail: 'Baseline control group', badge: 'Baseline Tip' },
            { id: 'one_mint', label: 'Method B: Deliver the check with 2 mints already on the tray', detail: 'Standard expected courtesy (+3.3% tip lift)', badge: '+3.3% Tip' },
            { id: 'extra_mint', label: 'Method C: Deliver 1 mint per guest, pause, turn back and say "For you nice folks, here’s an extra mint"', detail: 'Unexpected, personalized gift (+23% tip lift!)', badge: '+23% Tip!', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['mint_step'];
        const isBest = c === 'extra_mint';

        return {
          userClassification: isBest ? 'Master of Behavioral Reciprocity' : 'Linear Exchange Evaluator',
          metricName: 'Reciprocity ROI Multiplier',
          userMetric: isBest ? '+23% Tip Increase (from a 2¢ mint!)' : '+3.3% Tip Increase',
          rationalBenchmark: '$0.02 mint = $0.02 tip change',
          empiricalHumanBenchmark: 'Strohmetz et al. (2002): 1 mint (+3%), 2 mints (+14%), 1 mint + personalized return (+23%)!',
          verdict: isBest
            ? 'Spot on! It wasn’t the sugar in the second mint—when servers gave 2 mints upfront on the tray, tips rose 14%. Turning back to make the second mint feel like a special, personalized gesture sent tips soaring by 23%!'
            : 'Simply putting mints on the tray feels like a standard restaurant rule; personalizing the gesture activates the interpersonal Reciprocity rule.',
          psychologicalAnalysis: 'Cialdini proved that Reciprocity is supercharged when the initial gift is (1) Significant, (2) Unexpected, and (3) Personalized.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Freemium SaaS Onboarding & Freedman-Fraser (1966) Yard Sign Study',
      headline: 'The "Foot-in-the-Door" Effect: How a 3-Inch Sticker Led to a Giant Billboard',
      problemSummary: 'When researchers knocked on California doors asking homeowners to put a giant, ugly "DRIVE CAREFULLY" billboard on their front lawn, 83% slammed the door (only 17% agreed).',
      behavioralMechanism: 'Freedman & Fraser (1966) tried a different approach with a second group: first, they asked homeowners to place a tiny, 3-inch "Be a Safe Driver" sticker in their window. Almost everyone agreed. Two weeks later, they returned with the giant ugly lawn billboard request—and 76% of those homeowners agreed (a 4.5x surge)! Why? Putting up the tiny sticker shifted their self-image into "I am a civic-minded safety citizen," so Commitment & Consistency forced them to say yes to the billboard.',
      experimentSetup: 'Field experiment across suburban homeowners comparing cold big requests vs small-then-big sequential requests.',
      empiricalData: {
        labelA: 'Direct Large Request Only',
        valueA: '17% compliance rate',
        labelB: 'Tiny Request → Large Request (Foot-in-Door)',
        valueB: '76% compliance rate (+347% surge)',
        metricDescription: 'Small initial commitments rewire self-identity and drive future consistency.'
      },
      ethicalTakeaway: 'Beware of the "Low-Ball Technique" used by unethical dealers: getting you to commit to a car at a low price, then adding $1,500 in fees once you have mentally committed.',
      interactiveComparison: {
        optionA: { title: 'Foot-in-the-Door (Small → Large)', subtitle: 'Uses Commitment & Consistency. Small yes rewires identity.', tag: 'Consistency Principle' },
        optionB: { title: 'Door-in-the-Face (Huge → Moderate)', subtitle: 'Uses Reciprocity. Retreating from a huge ask feels like a concession.', tag: 'Reciprocity Principle' },
        question: 'When should you use Foot-in-the-Door vs. Door-in-the-Face?',
        answerExplanation: 'Use Foot-in-the-Door when you have time to build a long-term relationship; use Door-in-the-Face (Rejection-then-Retreat) in one-time negotiations.'
      }
    },
    sandbox: {
      title: 'Cialdini 6-Vector Persuasion Radar',
      subtitle: 'Configure Reciprocity, Consistency, Social Proof, Authority, and Scarcity to calculate overall persuasion velocity and reactance risk.',
      type: 'cialdini-radar-principles',
      parameters: [
        { id: 'reciprocity', name: 'Upfront Value / Reciprocity', symbol: 'Rec', min: 0, max: 100, step: 5, defaultValue: 85, description: 'Unconditional free value given before asking', unit: '%' },
        { id: 'consistency', name: 'Micro-Commitment Ladder', symbol: 'Con', min: 0, max: 100, step: 5, defaultValue: 75, description: 'Small voluntary step taken prior to main offer', unit: '%' },
        { id: 'socialAuthority', name: 'Social Proof & Credible Authority', symbol: 'Soc', min: 0, max: 100, step: 5, defaultValue: 80, description: 'Verified peer adoption + domain expertise', unit: '%' },
        { id: 'scarcityPressure', name: 'Scarcity & Urgency Pressure', symbol: 'Scar', min: 0, max: 100, step: 5, defaultValue: 40, description: 'Exclusivity or time limit (Warning: >80% triggers distrust!)', unit: '%' }
      ],
      explanationText: 'Notice that while Reciprocity, Consistency, and Social Proof steadily build trust and conversion, pushing Scarcity Pressure past 80% triggers Psychological Reactance (skepticism)!'
    },
    quiz: [
      {
        id: 'cia_q1',
        question: 'Why does the "Door-in-the-Face" (Rejection-then-Retreat) technique work according to Robert Cialdini?',
        options: [
          'Because people enjoy arguing.',
          'Reciprocity + Perceptual Contrast: When the requester retreats from a large request ($100) to a smaller concession ($20), the listener feels obligated to reciprocate the concession, and $20 looks tiny next to $100.',
          'Because people forget the first question.',
          'Because of operant conditioning.'
        ],
        correctIndex: 1,
        explanation: 'Cialdini’s Boy Scout raffle ticket study showed that asking for a $50 chaperoning favor first (rejected) and retreating to a $1 chocolate bar tripled chocolate sales!',
        conceptTaught: 'Rejection-then-Retreat (Door-in-the-Face)'
      }
    ]
  }
];
