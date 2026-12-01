import { TheoryModule } from '../../types';

export const RISK_VALUE_THEORIES: TheoryModule[] = [
  {
    id: 'prospect-theory',
    title: 'Prospect Theory & Loss Aversion',
    shortTitle: 'Prospect Theory',
    category: 'risk-value',
    pioneers: ['Daniel Kahneman', 'Amos Tversky'],
    year: 1979,
    tagline: 'Losses loom larger than corresponding gains: the psychological pain of losing $100 is ~2.25x more intense than the pleasure of winning $100.',
    coreEquation: 'v(x) = x^α (for x ≥ 0),   v(x) = −λ(−x)^β (for x < 0)',
    coreEquationExplanation: 'Kahneman & Tversky estimated α ≈ β ≈ 0.88 (diminishing sensitivity) and loss aversion coefficient λ ≈ 2.25. The S-shaped value function is concave for gains (risk-averse) and convex/steeper for losses (risk-seeking).',
    homoEconomicusView: 'Homo Economicus evaluates wealth in absolute states using a smooth Expected Utility curve (Von Neumann & Morgenstern). A gain of $100 and a loss of $100 are weighted symmetrically around net expected wealth.',
    humanRealityView: 'Humans evaluate outcomes relative to a subjective reference point. We are risk-averse when facing gains (locking in sure wins) but become desperate risk-seekers when facing losses (gambling to avoid realizing a loss).',
    keyConcepts: [
      'Loss Aversion Coefficient (λ ≈ 2.0 to 2.25)',
      'Reference Dependence (Changes in wealth matter more than absolute wealth)',
      'Diminishing Sensitivity (From $10 to $20 feels huge; $1,010 to $1,020 feels tiny)',
      'The Reflection Effect (Risk-averse in gains, risk-seeking in losses)'
    ],
    scientistDebate: {
      scientistA: { name: 'Daniel Kahneman', affiliation: 'Princeton University (Nobel 2002)', stance: 'Loss aversion is an evolutionary survival asymmetry: organisms that treated threats as more urgent than opportunities left more offspring.' },
      scientistB: { name: 'David Gal & Derek Rucker', affiliation: 'Kellogg School of Management', stance: 'Many phenomena attributed to loss aversion in everyday retail are better explained by status-quo inertia and psychological ownership.' },
      coreDebateQuestion: 'Is loss aversion universal across all stakes, or attenuated in small routine transactions?',
      empiricalConsensus: 'Meta-analyses (Brown et al. 2024) confirm λ ≈ 1.9 across global populations for meaningful stakes, while tiny stakes (<$5) show near-neutral weighting.'
    },
    developerTakeaway: 'When designing trial expiration or churn flows, showing users the accumulated data, streaks, or benefits they are about to lose is 2x more motivating than listing features they might gain.',
    experiment: {
      title: 'Kahneman & Tversky’s Dual Gamble Protocol',
      hypothesis: 'You will choose certainty in the domain of gains, flip to gambling in the domain of losses, and demand >$200 to offset a $100 coin-flip risk.',
      steps: [
        {
          id: 'step1_gain',
          prompt: 'Scenario A (Gains): Choose between a guaranteed win or a 50/50 gamble:',
          contextText: 'Both options have the exact same Expected Value (+$500).',
          type: 'binary-gamble',
          options: [
            { id: 'sure_gain', label: 'Option 1: Guaranteed +$500 cash win', detail: '100% certainty of +$500', isBiased: true },
            { id: 'gamble_gain', label: 'Option 2: 50% chance to win +$1,000, 50% chance of $0', detail: 'Expected Value: +$500', isRational: true }
          ]
        },
        {
          id: 'step2_loss',
          prompt: 'Scenario B (Losses): You face a penalty. Choose between a sure loss or a 50/50 gamble:',
          contextText: 'Both options have the exact same Expected Value (−$500).',
          type: 'binary-gamble',
          options: [
            { id: 'sure_loss', label: 'Option 1: Sure loss of −$500', detail: '100% certainty of losing $500', isRational: true },
            { id: 'gamble_loss', label: 'Option 2: 50% chance of losing −$1,000, 50% chance of losing $0', detail: 'Expected Value: −$500', isBiased: true }
          ]
        },
        {
          id: 'step3_ratio',
          prompt: 'Scenario C: Fair Coin Flip — Heads you WIN $X, Tails you LOSE $100 out of pocket.',
          contextText: 'What is the minimum win $X you demand before you agree to flip this coin?',
          type: 'slider-estimate',
          sliderConfig: {
            min: 100,
            max: 350,
            step: 10,
            defaultVal: 210,
            unit: '$',
            anchorPrompt: 'Expected Value neutrality requires only $100.'
          }
        }
      ],
      calculateResult: (answers) => {
        const g = answers['step1_gain'];
        const l = answers['step2_loss'];
        const winReq = Number(answers['step3_ratio'] || 210);
        const lambda = (winReq / 100).toFixed(2);
        const reflected = g === 'sure_gain' && l === 'gamble_loss';

        return {
          userClassification: reflected ? 'Textbook Prospect Theory Agent' : 'Symmetric Risk Evaluator',
          metricName: 'Personal Loss Aversion (λ)',
          userMetric: `λ = ${lambda}x`,
          rationalBenchmark: 'λ = 1.00x (Expected Value Neutral)',
          empiricalHumanBenchmark: 'λ ≈ 2.10x – 2.25x (Kahneman & Tversky 1979)',
          verdict: reflected
            ? `You exhibited the classic Reflection Effect (risk-averse in gains, risk-seeking in losses) with a personal loss aversion ratio of λ = ${lambda}x.`
            : `Your personal loss aversion coefficient is λ = ${lambda}x, showing relatively balanced risk tolerance across domains.`,
          psychologicalAnalysis: 'The concave gain curve makes $1,000 feel like less than 2x the joy of $500, while the steep convex loss curve drives people to gamble desperately to avoid locking in a sure loss.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'NYC Taxi Drivers, Uber Surge & Stock Market Disposition Effect',
      headline: 'Why Investors Sell Winners Too Early and Hold Losers Too Long',
      problemSummary: 'Shefrin & Statman (1985) and Odean (1998) analyzed 10,000 retail brokerage accounts: why do investors systematically sell their best-performing stocks while clinging to crashing stocks?',
      behavioralMechanism: 'It is a direct consequence of Prospect Theory’s S-curve! When a stock is up +20% (in the Gain domain), the investor is on the concave risk-averse part of the curve—eager to lock in the sure win. When a stock is down −20% (in the Loss domain), the investor is on the convex risk-seeking part of the curve—refusing to sell because "it might bounce back to break-even"!',
      experimentSetup: 'Odean (1998) tracked 10,000 discount brokerage accounts over 7 years.',
      empiricalData: {
        labelA: 'Subsequent 1-Yr Return of Sold Winners',
        valueA: '+11.6% (Should have kept!)',
        labelB: 'Subsequent 1-Yr Return of Held Losers',
        valueB: '+8.2% (Underperformed by −3.4%/yr)',
        metricDescription: 'Refusing to realize losses cost retail investors 3.4% in annual alpha.'
      },
      ethicalTakeaway: 'Automated stop-loss rules and portfolio rebalancing algorithms protect investors from their own loss-averse S-curve.',
      interactiveComparison: {
        optionA: { title: 'Stock Up +$500 (Gain Domain)', subtitle: 'Concave curve → Risk-Averse → Sell too early to feel like a winner.', tag: 'Premature Selling' },
        optionB: { title: 'Stock Down −$500 (Loss Domain)', subtitle: 'Convex curve → Risk-Seeking → Hold & pray to avoid realizing pain.', tag: 'Disposition Trap' },
        question: 'Why do people say "It’s only a paper loss until I sell"?',
        answerExplanation: 'Because keeping the trade open preserves the reference point hope of returning to $0, whereas clicking "Sell" forces the mental account to close in the red!'
      }
    },
    sandbox: {
      title: 'Kahneman-Tversky S-Curve Value Function Grapher',
      subtitle: 'Adjust Loss Aversion (λ), Gain Curvature (α), and Loss Curvature (β) to reshape the asymmetric value curve.',
      type: 'prospect-curve',
      parameters: [
        { id: 'lambda', name: 'Loss Aversion Multiplier (λ)', symbol: 'λ', min: 1.0, max: 4.0, step: 0.1, defaultValue: 2.25, description: 'Steepness of the loss curve relative to gains' },
        { id: 'alpha', name: 'Gain Diminishing Sensitivity (α)', symbol: 'α', min: 0.3, max: 1.0, step: 0.05, defaultValue: 0.88, description: 'Concavity of positive gains (1.0 = linear)' },
        { id: 'beta', name: 'Loss Diminishing Sensitivity (β)', symbol: 'β', min: 0.3, max: 1.0, step: 0.05, defaultValue: 0.88, description: 'Convexity of negative losses (1.0 = linear)' }
      ],
      explanationText: 'Compare the green Gain curve (+x) against the crimson Loss curve (−x). Set λ = 1.0, α = 1.0, β = 1.0 to see the straight dashed line of neoclassical Homo Economicus!'
    },
    quiz: [
      {
        id: 'pt_q1',
        question: 'In Prospect Theory, what does the "Reflection Effect" describe?',
        options: [
          'Looking in a mirror while shopping.',
          'People are risk-averse when evaluating potential gains, but flip to become risk-seeking when evaluating potential losses of the exact same magnitude.',
          'People always copy the risk preferences of their neighbors.',
          'Gains and losses are weighted identically.'
        ],
        correctIndex: 1,
        explanation: 'The value function flips from concave (risk-averse) above the reference point to convex (risk-seeking) below the reference point.',
        conceptTaught: 'The Reflection Effect'
      }
    ]
  },
  {
    id: 'mental-accounting',
    title: 'Mental Accounting & Sunk Cost Fallacy',
    shortTitle: 'Mental Accounting',
    category: 'risk-value',
    pioneers: ['Richard H. Thaler'],
    year: 1985,
    tagline: 'Money is mathematically fungible, yet humans segregate dollars into separate mental jars and refuse to abandon unrecoverable sunk costs.',
    coreEquation: 'Total Utility = Acquisition Utility (v − p) + Transaction Utility (p* − p)',
    coreEquationExplanation: 'Thaler (Nobel 2017) showed that buying decisions depend on both intrinsic value (v − p) and perceived "deal quality" relative to an internal reference price (p* − p).',
    homoEconomicusView: 'Money is 100% fungible: $100 from wages, $100 from a casino win, and $100 from a tax refund are interchangeable. Past unrecoverable expenses (sunk costs) have zero bearing on forward-looking choices.',
    humanRealityView: 'Humans treat "House Money" and windfalls recklessly while hoarding "Sweat Equity" savings. And when we pre-pay $100 for a non-refundable ski trip, we drive through a dangerous blizzard just so we don’t "waste the $100"—violating basic sunk cost logic!',
    keyConcepts: [
      'Violation of Fungibility (Categorizing money by source and intended bucket)',
      'Acquisition Utility vs. Transaction Utility (The Resort Beer Problem)',
      'Sunk Cost Fallacy & Escalation of Commitment (Staw 1976)',
      'Payment Decoupling (All-inclusive wristbands & subscriptions erase the "Pain of Paying")'
    ],
    scientistDebate: {
      scientistA: { name: 'Richard Thaler', affiliation: 'University of Chicago (Nobel 2017)', stance: 'Mental accounting violates neoclassical fungibility, but evolves as a practical self-control heuristic to stop households from spending the rent money.' },
      scientistB: { name: 'Milton Friedman', affiliation: 'University of Chicago (Nobel 1976)', stance: 'Under the Permanent Income Hypothesis, rational households allocate consumption against total lifetime wealth, not labeled envelopes.' },
      coreDebateQuestion: 'Why do households keep $5,000 in a 1% savings jar while paying 22% interest on credit cards?',
      empiricalConsensus: 'Empirical banking data confirms the "Debt Puzzle": people refuse to raid their "Emergency Savings" mental account to pay off high-APR debt because raiding savings feels like a permanent moral loss.'
    },
    developerTakeaway: 'Subscription models (Netflix, Spotify, ClassPass) work by decoupling the moment of payment from the moment of consumption—reducing the "Pain of Paying" (Prelec & Loewenstein 1998) to near zero.',
    experiment: {
      title: 'Thaler’s Resort Beer & Lost Theater Ticket Lab',
      hypothesis: 'Context reference prices (Transaction Utility) and mental ledger buckets will make you pay wildly different prices for the exact same item.',
      steps: [
        {
          id: 'ticket_case1',
          prompt: 'Part 1: You arrive at the theater to buy a $100 ticket. Opening your wallet, you discover you lost a $100 cash bill on the subway. Do you still buy the $100 ticket?',
          type: 'binary-gamble',
          options: [
            { id: 'yes_cash', label: 'Yes, buy the $100 ticket', detail: 'Total wealth change tonight: −$200 + 1 play', isRational: true },
            { id: 'no_cash', label: 'No, go home', detail: 'Total wealth change tonight: −$100' }
          ]
        },
        {
          id: 'ticket_case2',
          prompt: 'Part 2: You bought a $100 non-refundable ticket yesterday. Arriving at the theater, you realize you lost the physical ticket. Do you pay $100 to buy a replacement ticket?',
          type: 'binary-gamble',
          options: [
            { id: 'yes_ticket', label: 'Yes, buy a $100 replacement ticket', detail: 'Total wealth change tonight: −$200 + 1 play (Identical to Part 1!)', isRational: true },
            { id: 'no_ticket', label: 'No, refuse to pay $200 for one play!', detail: 'Mental "Theater Account" is already debited −$100', isBiased: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c1 = answers['ticket_case1'];
        const c2 = answers['ticket_case2'];
        const biased = c1 === 'yes_cash' && c2 === 'no_ticket';

        return {
          userClassification: biased ? 'Classic Mental Accountant (Kahneman & Tversky 1984)' : 'Fungible Wealth Optimizer',
          metricName: 'Fungibility Consistency',
          userMetric: biased ? 'Segregated Mental Ledger' : 'Unified Fungible Ledger',
          rationalBenchmark: 'Identical decision in both cases (−$200 net wealth + 1 show)',
          empiricalHumanBenchmark: '88% buy after losing $100 cash, but only 46% buy after losing the $100 ticket!',
          verdict: biased
            ? 'Classic Mental Accounting! Mathematically, both cases leave you -$200 poorer with 1 theater ticket. But in Part 2, losing the ticket was charged to your "Theater Account", making a second ticket feel like paying $200 for a single show!'
            : 'You recognized that money is fungible—whether you lost a $100 bill or a $100 slip of paper, the forward-looking decision is identical.',
          psychologicalAnalysis: 'Humans evaluate purchases within narrow topical accounts rather than comprehensive lifetime wealth.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Club Med All-Inclusive Wristbands & Casino Chips',
      headline: 'Decoupling Payment from Consumption: The Science of the Pain of Paying',
      problemSummary: 'Why is a vacation ruined when you have to pull out cash to pay $18 for every cocktail and $25 for beach chairs?',
      behavioralMechanism: 'Prelec & Loewenstein (1998) used fMRI to show that paying cash activates the insula (pain center) at the exact moment of consumption, poisoning the enjoyment of the drink. Club Med and cruise lines solved this via Payment Decoupling: you pay 3 months in advance, and on the island you wear a wristband where every drink is "free"—maximizing pleasure by separating the pain of paying from the joy of consuming.',
      experimentSetup: 'Comparison of consumer enjoyment and consumption volume under pay-per-item cash vs pre-paid flat-rate decoupling.',
      empiricalData: {
        labelA: 'Pay-As-You-Go Cash (Tight Coupling)',
        valueA: 'High insula pain / 62% satisfaction',
        labelB: 'Pre-Paid All-Inclusive (Decoupled)',
        valueB: 'Zero checkout pain / 91% satisfaction',
        metricDescription: 'Pre-payment turns every subsequent consumption moment into a perceived free gain.'
      },
      ethicalTakeaway: 'Buy-Now-Pay-Later (BNPL) apps invert this dangerously: they decouple pleasure today from four painful payment ticks in the future.',
      interactiveComparison: {
        optionA: { title: 'Pre-Paid Vacation Package', subtitle: 'Pain of paying happens once upfront; the trip itself feels 100% free.', tag: 'Healthy Decoupling' },
        optionB: { title: 'Post-Paid Credit Card Debt', subtitle: 'Vacation is over, and you pay painful interest for 12 months with zero joy left.', tag: 'Toxic Decoupling' },
        question: 'In Thaler’s Resort Beer study, why would people pay $12 for a beer from a 5-star hotel but only $4.50 for the exact same beer from a run-down grocery store, even when drinking it on the beach?',
        answerExplanation: 'Transaction Utility! Paying $12 to a run-down bodega feels like getting ripped off (negative transaction utility: p > p*), whereas $12 from a luxury hotel matches expectations (p = p*).'
      }
    },
    sandbox: {
      title: 'Thaler Acquisition vs. Transaction Utility Calculator',
      subtitle: 'Adjust Actual Price (p), Expected Reference Price (p*), and Intrinsic Value (v) to see when a "ripoff" blocks a valuable purchase.',
      type: 'mental-budget',
      parameters: [
        { id: 'actualPrice', name: 'Actual Price Charged (p)', symbol: 'p', min: 10, max: 100, step: 5, defaultValue: 45, description: 'Price on the tag today', unit: '$' },
        { id: 'referencePrice', name: 'Fair Reference Price (p*)', symbol: 'p*', min: 10, max: 100, step: 5, defaultValue: 75, description: 'What the buyer expects it should cost (MSRP/Context)', unit: '$' },
        { id: 'intrinsicValue', name: 'Intrinsic Use Value (v)', symbol: 'v', min: 10, max: 100, step: 5, defaultValue: 60, description: 'Actual personal utility of using the item', unit: '$' }
      ],
      explanationText: 'Acquisition Utility = v − p. Transaction Utility ("Deal Joy") = p* − p. Notice how raising Reference Price (p*) makes people buy items even when Intrinsic Value (v) is mediocre!'
    },
    quiz: [
      {
        id: 'ma_q1',
        question: 'In Richard Thaler’s Mental Accounting framework, what is "Transaction Utility"?',
        options: [
          'The speed of a credit card terminal.',
          'The perceived psychological merit of the "deal" itself—measured as the difference between the internal reference price (p*) and the actual price paid (p).',
          'The resale value of a used car.',
          'The tax deduction on a business expense.'
        ],
        correctIndex: 1,
        explanation: 'Acquisition utility is the value of the good minus price (v − p); Transaction utility is the joy of getting a bargain (p* − p).',
        conceptTaught: 'Acquisition vs. Transaction Utility'
      }
    ]
  },
  {
    id: 'framing-effects',
    title: 'Framing Effects & Attribute Valence',
    shortTitle: 'Framing Effects',
    category: 'risk-value',
    pioneers: ['Amos Tversky', 'Daniel Kahneman', 'Irwin Levin'],
    year: 1981,
    tagline: 'Logically equivalent statements trigger opposite choices depending on whether they highlight survival vs. mortality, or leanness vs. fat.',
    coreEquation: 'P(Choice | Positive Frame) ≠ P(Choice | Negative Frame)',
    coreEquationExplanation: 'Violates the foundational axiom of Description Invariance: rational preferences cannot depend on how identical mathematical outcomes are verbally described.',
    homoEconomicusView: 'Whether a surgeon says "90% of patients survive" or "10% of patients die", a rational patient computes $P(Survival) = 0.90$ and makes the exact same decision.',
    humanRealityView: 'In McNeil, Pauker, Sox & Tversky’s (1982) Harvard Medical School study, when lung cancer surgery was framed as "90% survival rate", 82% of patients and physicians chose surgery; when framed as "10% mortality rate", only 50% chose surgery!',
    keyConcepts: [
      'Risky Choice Framing (Tversky & Kahneman 1981 Asian Disease Problem)',
      'Attribute Framing (Levin & Gaeth 1988: "75% Lean" vs. "25% Fat" ground beef)',
      'Goal Framing (Loss-framed health warnings vs. Gain-framed preventative habits)',
      'Relative vs. Absolute Risk Framing ("Cuts risk by 50%" vs. "Reduces risk from 2% to 1%")'
    ],
    scientistDebate: {
      scientistA: { name: 'Amos Tversky', affiliation: 'Stanford University', stance: 'Framing proves that human preferences are constructive and labile—the frame sets the reference point from which Prospect Theory operates.' },
      scientistB: { name: 'Valerie Reyna & Charles Brainerd', affiliation: 'Cornell University', stance: 'Fuzzy-Trace Theory: Framing effects are driven not by numerical utility curves, but by how humans extract emotional "gist" representations ("some people die" vs. "some people are saved").' },
      coreDebateQuestion: 'Does framing work via Prospect Theory reference shifts or emotional "gist" extraction?',
      empiricalConsensus: 'Both contribute: attribute framing ("75% lean") works via associative valence priming, while risky choice framing ("200 saved") works via reference-point and gist mechanics.'
    },
    developerTakeaway: 'When presenting efficiency or reliability metrics, frame around the positive attribute ("99.9% uptime") for trust, or frame around the daily loss ("You are losing $14/day in manual data entry") to trigger urgent action.',
    experiment: {
      title: 'Tversky & Kahneman’s Asian Disease & Medical Framing Lab',
      hypothesis: 'Switching from a "Lives Saved" frame to a "Lives Lost" frame will invert your risk preference on mathematically identical outcomes.',
      steps: [
        {
          id: 'frame_gain_step',
          prompt: 'Frame 1 (Survival): An outbreak threatens 600 lives. Choose between two medical programs:',
          contextText: 'Notice how both programs have an Expected Value of 200 survivors.',
          type: 'binary-gamble',
          options: [
            { id: 'prog_a', label: 'Program A: 200 people will be saved for sure.', detail: 'Guaranteed survival of 200 people', isBiased: true },
            { id: 'prog_b', label: 'Program B: 1/3 probability all 600 are saved, 2/3 probability nobody is saved.', detail: 'Risky gamble with EV = 200 saved' }
          ]
        },
        {
          id: 'frame_loss_step',
          prompt: 'Frame 2 (Mortality): For the same 600 people, two programs are described in terms of deaths:',
          contextText: 'Compare the exact numbers against Frame 1.',
          type: 'binary-gamble',
          options: [
            { id: 'prog_c', label: 'Program C: 400 people will die for sure.', detail: 'Mathematically 100% identical to Program A!' },
            { id: 'prog_d', label: 'Program D: 1/3 probability nobody dies, 2/3 probability all 600 die.', detail: 'Mathematically 100% identical to Program B!', isBiased: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const g = answers['frame_gain_step'];
        const l = answers['frame_loss_step'];
        const flipped = g === 'prog_a' && l === 'prog_d';

        return {
          userClassification: flipped ? 'Classic Framing Reversal (Tversky & Kahneman 1981)' : 'Description-Invariant Analyst',
          metricName: 'Framing Preference Inversion',
          userMetric: flipped ? 'Inverted (A → D)' : 'Invariant Across Frames',
          rationalBenchmark: 'Program A ≡ Program C, Program B ≡ Program D',
          empiricalHumanBenchmark: '72% chose Program A (Gain frame), while 78% flipped to Program D (Loss frame)!',
          verdict: flipped
            ? 'You experienced the famous Framing Reversal! "200 saved out of 600" is 100% identical to "400 die out of 600"—yet the word "saved" made you risk-averse, while "die" made you gamble!'
            : 'Impressive consistency! You pierced through the linguistic frame and kept your risk posture invariant.',
          psychologicalAnalysis: 'Gain framing sets the reference point at 600 dead (making 200 saved feel like a gain to lock in). Loss framing sets the reference point at 0 dead (making 400 dead feel like an unacceptable sure loss).'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Supermarket "75% Lean Beef" & Credit Card Surcharge Laws',
      headline: 'Why Consumers Taste Beef as Better When Labeled "75% Lean" vs. "25% Fat"',
      problemSummary: 'Does linguistic framing only change initial clicks, or does it alter actual physical consumption experience?',
      behavioralMechanism: 'Levin & Gaeth (1988) served identical plates of ground beef to consumers. Half were labeled "75% Lean", half were labeled "25% Fat". Even AFTER tasting the meat, subjects rated the "75% Lean" beef as significantly better-tasting, less greasy, and higher quality!',
      experimentSetup: 'Blind vs. framed sensory taste testing of identical ground beef formulations.',
      empiricalData: {
        labelA: 'Labeled "25% Fat" Ground Beef',
        valueA: '3.9 / 7 Quality & Taste Rating',
        labelB: 'Labeled "75% Lean" (Exact Same Meat)',
        valueB: '5.2 / 7 Quality & Taste Rating (+33%)',
        metricDescription: 'Positive attribute framing primes sensory expectations and post-consumption satisfaction.'
      },
      ethicalTakeaway: 'In medical consent, ethical guidelines now mandate showing BOTH survival and mortality frames ("Out of 100 patients, 90 live and 10 die") using natural frequencies.',
      interactiveComparison: {
        optionA: { title: 'Attribute Frame: "95% Uptime"', subtitle: 'Highlights positive reliability. Used in marketing.', tag: 'Positive Valence' },
        optionB: { title: 'Goal Loss Frame: "Don’t Lose 18 Days of Downtime/Year"', subtitle: 'Highlights painful cost of inaction. Used in sales.', tag: 'Loss Urgency' },
        question: 'When should a doctor use Gain Framing vs. Loss Framing with patients?',
        answerExplanation: 'Rothman & Salovey (1997) showed Gain Framing works best for Prevention behaviors (sunscreen, exercise), while Loss Framing works best for Detection/Screening behaviors (mammograms, colonoscopies).'
      }
    },
    sandbox: {
      title: 'Gain vs. Loss Framing Preference Inverter',
      subtitle: 'Slide Linguistic Valence from Mortality/Loss Frame (−100) to Survival/Gain Frame (+100) to see population risk preferences flip.',
      type: 'framing-shifts',
      parameters: [
        { id: 'frameValence', name: 'Linguistic Frame (0=Loss/Die, 100=Gain/Saved)', symbol: 'F_v', min: 0, max: 100, step: 5, defaultValue: 80, description: '0 = Pure Negative/Loss wording, 100 = Pure Positive/Gain wording', unit: '%' },
        { id: 'emotionalVividness', name: 'Emotional Salience & Imagery', symbol: 'Sal', min: 10, max: 100, step: 5, defaultValue: 75, description: 'Vividness of the linguistic presentation', unit: '%' }
      ],
      explanationText: 'Watch how sliding Frame Valence from 100% (Gain Frame) down to 0% (Loss Frame) flips the population from 75% Risk-Averse (Sure Option) to 78% Risk-Seeking (Gamble Option)!'
    },
    quiz: [
      {
        id: 'fr_q1',
        question: 'What fundamental axiom of rational choice theory is violated by Framing Effects?',
        options: [
          'The Law of Diminishing Returns.',
          'Description Invariance (the principle that equivalent descriptions of the exact same objective problem must yield the same preference).',
          'Supply and Demand equilibrium.',
          'Comparative Advantage.'
        ],
        correctIndex: 1,
        explanation: 'Description Invariance requires that rewording "200 saved of 600" into "400 die of 600" cannot alter a rational agent’s choice.',
        conceptTaught: 'Description Invariance Violation'
      }
    ]
  },
  {
    id: 'endowment-effect',
    title: 'The Endowment Effect & The IKEA Effect',
    shortTitle: 'Endowment & IKEA Effect',
    category: 'risk-value',
    pioneers: ['Richard Thaler', 'Daniel Kahneman', 'Jack Knetsch', 'Dan Ariely', 'Michael Norton'],
    year: 1990,
    tagline: 'We value things up to 3x more the instant we own them—and even more when we invest our own labor to assemble or customize them.',
    coreEquation: 'WTA (Willingness to Accept) ≈ 2.5 × WTP (Willingness to Pay) + θ(Self-Labor)',
    coreEquationExplanation: 'Kahneman, Knetsch & Thaler (1990) showed that giving up an owned object is coded as a loss (weighted by λ), while Norton, Mochon & Ariely (2012) proved that self-assembly labor adds an "IKEA Effect" premium.',
    homoEconomicusView: 'Under the Coase Theorem, with zero transaction costs, initial ownership assignment does not affect valuation: WTA = WTP. Furthermore, having to assemble furniture yourself is a labor cost that should LOWER willingness-to-pay.',
    humanRealityView: 'In the Cornell mug experiment, randomly assigned Mug Owners demanded $7.12 to sell (WTA), while Buyers offered only $2.87 to buy (WTP)! And in the IKEA Effect experiments, people who folded their own clumsy paper origami valued it 5x higher than bystanders—nearly equal to expert origami!',
    keyConcepts: [
      'WTA vs. WTP Wedge (Why market trade volume is 50% lower than Coase predicts)',
      'Psychological Ownership (Triggered by touch, customization, and free trials)',
      'The IKEA Effect (Labor leads to love—provided the task is successfully completed)',
      'The Betty Crocker Cake Mix Lesson (Adding 1 fresh egg restored pride of ownership)'
    ],
    scientistDebate: {
      scientistA: { name: 'Richard Thaler & Jack Knetsch', affiliation: 'U. of Chicago & Simon Fraser', stance: 'The endowment effect is a direct market manifestation of loss aversion: parting with an endowed good hurts twice as much as acquiring it pleases.' },
      scientistB: { name: 'Carey Morewedge', affiliation: 'Boston University', stance: 'Psychological Ownership Theory: The endowment effect is driven by self-association ("This mug is mine, and I am great") even without loss aversion.' },
      coreDebateQuestion: 'Is the Endowment Effect driven by pain of loss or ego-attachment to self?',
      empiricalConsensus: 'Both mechanisms reinforce each other, and adding active user customization (the IKEA Effect) magnifies ego-attachment dramatically.'
    },
    developerTakeaway: 'Never hand new users a static pre-filled dashboard without letting them make 2 or 3 small customizations (choosing their workspace theme, dragging 1 widget, naming their project). That 30 seconds of labor triggers the IKEA Effect and slashes 30-day churn.',
    experiment: {
      title: 'The Cornell Mug & Origami IKEA Valuation Lab',
      hypothesis: 'Ownership and a small dose of personal effort will more than double your valuation of an object.',
      steps: [
        {
          id: 'wtp_step',
          prompt: 'Step 1 (Buyer WTP): You see a standard ceramic university mug on a shelf. What is the maximum cash you would pay out of pocket to buy it?',
          type: 'slider-estimate',
          sliderConfig: {
            min: 1,
            max: 20,
            step: 0.5,
            defaultVal: 4.5,
            unit: '$',
            anchorPrompt: 'Your honest Buyer Willingness-to-Pay (WTP)'
          }
        },
        {
          id: 'wta_step',
          prompt: 'Step 2 (Owner + IKEA Effect WTA): Now imagine you spent 25 minutes painting and glazing this mug yourself in a campus workshop, and it sits on your desk. What is the minimum cash a stranger must pay you to take it away?',
          type: 'slider-estimate',
          sliderConfig: {
            min: 1,
            max: 25,
            step: 0.5,
            defaultVal: 14,
            unit: '$',
            anchorPrompt: 'Your Seller Willingness-to-Accept (WTA)'
          }
        }
      ],
      calculateResult: (answers) => {
        const wtp = Number(answers['wtp_step'] || 4.5);
        const wta = Number(answers['wta_step'] || 14);
        const ratio = (wta / Math.max(wtp, 0.5)).toFixed(2);

        return {
          userClassification: Number(ratio) >= 1.8 ? 'Strong Endowment + IKEA Effect' : 'Coasean Frictionless Trader',
          metricName: 'Endowment & Labor Multiplier (WTA / WTP)',
          userMetric: `${ratio}x Valuation Gap ($${wta} vs $${wtp})`,
          rationalBenchmark: '1.00x (WTA = WTP)',
          empiricalHumanBenchmark: 'Cornell Mug: 2.48x ($7.12/$2.87) | Origami IKEA Effect: 4.8x ($0.23 vs $0.05)!',
          verdict: Number(ratio) >= 1.8
            ? `Your valuation surged by ${ratio}x ($${wta} vs $${wtp})! Combining mere ownership (Endowment Effect) with personal creation (IKEA Effect) fuses the object with your self-identity.`
            : 'Your buying and selling prices remained unusually close.',
          psychologicalAnalysis: 'Norton, Mochon & Ariely (2012) proved that labor leads to love ONLY when the participant successfully completes the build; if the build fails or is destroyed, the IKEA Effect vanishes!'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Betty Crocker Instant Cake Mix, Build-A-Bear & Notion Templates',
      headline: 'Why Making Cake Mix Slightly Harder to Bake Saved General Mills',
      problemSummary: 'In the 1950s, food scientists invented a "just add water" instant cake mix. To their shock, sales stagnated.',
      behavioralMechanism: 'Psychologist Ernest Dichter discovered that "just add water" stripped homemakers of all effort and Competence—baking felt like cheating, so they felt zero pride of ownership when serving the cake. General Mills reformulated the mix to require the baker to crack and whisk in ONE fresh egg and oil. That small dose of culinary labor triggered the IKEA Effect, and cake mix sales exploded!',
      experimentSetup: 'Norton, Mochon & Ariely (2012) tested WTP for pre-assembled IKEA boxes vs self-assembled boxes.',
      empiricalData: {
        labelA: 'Pre-Assembled IKEA Box (Zero Labor)',
        valueA: '$0.48 Average WTP',
        labelB: 'Self-Assembled IKEA Box (User Labor)',
        valueB: '$0.78 Average WTP (+63% premium!)',
        metricDescription: 'Consumers pay 63% MORE for items they had to sweat to put together themselves.'
      },
      ethicalTakeaway: 'In software onboarding, let users invest 60 seconds of effortless customization—enough to trigger the IKEA Effect, never enough to cause abandonment.',
      interactiveComparison: {
        optionA: { title: '100% Automated Black-Box Output', subtitle: 'Fast, but user feels zero ownership and easily switches to a competitor.', tag: 'Zero IKEA Effect' },
        optionB: { title: '80% Automated + 20% User Co-Creation', subtitle: 'User tweaks 3 parameters and feels "I built this!"—creating deep lock-in.', tag: 'Optimal Co-Creation' },
        question: 'What happens to the IKEA Effect if the assembly instructions are so hard that the user fails to finish?',
        answerExplanation: 'The IKEA Effect reverses into frustration! Ariely showed that if subjects could not finish building the product, their willingness-to-pay collapsed below baseline.'
      }
    },
    sandbox: {
      title: 'Endowment & IKEA Effect WTA/WTP Wedge Simulator',
      subtitle: 'Adjust Ownership Loss Aversion (λ) and Co-Creation Labor (θ) to see the gap between Seller WTA and Buyer WTP.',
      type: 'endowment-gap',
      parameters: [
        { id: 'lossAversion', name: 'Ownership Loss Aversion (λ)', symbol: 'λ', min: 1.0, max: 3.5, step: 0.1, defaultValue: 2.2, description: 'Multiplier from mere possession (Endowment Effect)' },
        { id: 'psychologicalAttachment', name: 'Self-Assembly / Customization (θ)', symbol: 'θ', min: 0.0, max: 1.5, step: 0.1, defaultValue: 0.6, description: 'IKEA Effect premium from personal effort invested' }
      ],
      explanationText: 'Watch how Buyer WTP stays anchored at $10 while Owner WTA climbs to $10 × λ × (1 + θ), shrinking market trade volume!'
    },
    quiz: [
      {
        id: 'ee_q1',
        question: 'In Norton, Mochon & Ariely’s (2012) research on the "IKEA Effect", under what condition does investing effort FAIL to increase a consumer’s valuation of a product?',
        options: [
          'When the product is painted blue.',
          'When the consumer fails to complete the assembly task or the creation is disassembled before completion.',
          'When the product costs more than $20.',
          'When friends are watching.'
        ],
        correctIndex: 1,
        explanation: 'The IKEA Effect is driven by feelings of Effectance/Competence ("Look what I made!"). If the build fails, competence is thwarted and valuation drops sharply.',
        conceptTaught: 'Competence Boundary of the IKEA Effect'
      }
    ]
  },
  {
    id: 'peak-end-rule',
    title: 'The Peak-End Rule & Duration Neglect',
    shortTitle: 'Peak-End Rule',
    category: 'risk-value',
    pioneers: ['Daniel Kahneman', 'Barbara Fredrickson', 'Donald Redelmeier'],
    year: 1993,
    tagline: 'Our Remembering Self ignores how long an experience lasted—judging it almost entirely by the average of its emotional Peak and its final Ending.',
    coreEquation: 'Remembered Utility ≈ 0.5 · Utility(Peak) + 0.5 · Utility(End)',
    coreEquationExplanation: 'Violates Temporal Monotonicity: adding extra minutes of mild pain to the end of an intense ordeal actually IMPROVES the memory of the entire event!',
    homoEconomicusView: 'Total utility is the time integral of experienced utility: $U = \\int u(t) dt$. Adding 30 seconds of cold-water pain must strictly make an experience worse.',
    humanRealityView: 'Humans have two selves: the Experiencing Self (who lives moment-to-moment) and the Remembering Self (who keeps score and makes all future choices). In Kahneman’s ice-water study, 69% of subjects chose to repeat a 90-second painful trial over a 60-second painful trial simply because the final 30 seconds were warmed by 1°C!',
    keyConcepts: [
      'Experiencing Self vs. Remembering Self',
      'Duration Neglect (Total length of time barely registers in retrospective memory)',
      'Peak Salience (Create one unforgettable signature highlight)',
      'Ending Elevation (Never end a customer journey on a tax, fee, or friction screen)'
    ],
    scientistDebate: {
      scientistA: { name: 'Daniel Kahneman', affiliation: 'Princeton University', stance: 'The Remembering Self is a tyrant that ignores duration and forces us to repeat choices based on snapshot memories rather than actual experienced well-being.' },
      scientistB: { name: 'uru & Ariely', affiliation: 'Duke University', stance: 'In goal-directed trajectories, the slope of improvement over time (Trend Effect) matters alongside the Peak and the End.' },
      coreDebateQuestion: 'Should service designers optimize every minute equally, or concentrate resources on the Peak and the End?',
      empiricalConsensus: 'Once baseline hygiene is met across the journey, investing 80% of delight budget into one signature Peak and a warm, frictionless Ending maximizes NPS and repeat retention.'
    },
    developerTakeaway: 'Audit the final 10 seconds of your user flow! If a user finishes a great workout, design project, or purchase and the very last screen is a slow loading spinner or survey popup, the Ending poisons the memory of the entire session.',
    experiment: {
      title: 'Kahneman’s 60s vs. 90s Ice-Water Immersion Trial',
      hypothesis: 'Adding 30 extra seconds of mild discomfort to the end of a painful episode makes the entire memory less painful.',
      steps: [
        {
          id: 'ice_water_choice',
          prompt: 'In Kahneman et al. (1993), subjects submerged their hand in painfully cold 14°C water in two trials: Trial A (60s at 14°C, then remove hand) vs. Trial B (60s at 14°C + 30 extra seconds where water rises slightly to 15°C). When asked which trial to repeat, what did 69% choose?',
          contextText: 'Notice that Trial B contains 100% of Trial A’s pain PLUS 30 extra seconds of cold!',
          type: 'product-choice',
          options: [
            { id: 'trial_a_60', label: 'Trial A (60 Seconds Total): Strictly less physical pain', detail: 'Peak = 8/10, End = 8/10 → Peak-End Average = 8.0', badge: '60s Short Trial' },
            { id: 'trial_b_90', label: 'Trial B (90 Seconds Total): 50% longer pain, but softer ending', detail: 'Peak = 8/10, End = 4/10 → Peak-End Average = 6.0!', badge: '90s Long Trial (69% Chose!)', isRational: true }
          ]
        }
      ],
      calculateResult: (answers) => {
        const c = answers['ice_water_choice'];
        const pickedB = c === 'trial_b_90';

        return {
          userClassification: pickedB ? 'Peak-End Memory Architect' : 'Experiencing-Self Integrator',
          metricName: 'Remembered Disutility Score',
          userMetric: pickedB ? '6.0 / 10 Remembered Pain (Trial B)' : '8.0 / 10 Remembered Pain (Trial A)',
          rationalBenchmark: 'Trial A (33% less total physical pain integral)',
          empiricalHumanBenchmark: '69% of subjects willingly chose to repeat the longer 90-second Trial B!',
          verdict: pickedB
            ? 'Spot on! Even though Trial B inflicts 30 extra seconds of cold pain, lowering the final ending from 8/10 to 4/10 drops the Peak-End average from 8.0 to 6.0!'
            : 'While Trial A is objectively less total pain for the Experiencing Self, the Remembering Self hates its abrupt 8/10 ending.',
          psychologicalAnalysis: 'Evolutionarily, biological memory evolved to store compact summaries—the worst/best threat (Peak) and how it resolved (End)—rather than recording high-definition video of every minute.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Magic Castle Hotel Popsicle Hotline & Mailchimp High-Five',
      headline: 'How a #2 Ranked LA Hotel Beat Four Seasons with a $0.50 Popsicle Phone',
      problemSummary: 'The Magic Castle Hotel in Los Angeles is a converted 1950s apartment complex with modest rooms. How did it become the #1/#2 top-rated hotel in LA on TripAdvisor above 5-star palaces?',
      behavioralMechanism: 'As documented by Chip & Dan Heath ("The Power of Moments"), instead of spending $10M renovating carpets from 3-star to 3.5-star (which guests forget via Duration Neglect), they engineered an unforgettable PEAK: a bright red "Popsicle Hotline" phone by the pool—pick it up, and a butler in white gloves delivers free gourmet popsicles on a silver tray! Plus free laundry and snack bags on checkout (the END).',
      experimentSetup: 'TripAdvisor review sentiment analysis across 4,500 guest reviews.',
      empiricalData: {
        labelA: 'Average Spend on Room Renovations',
        valueA: 'Modest 1950s apartment decor',
        labelB: 'Reviews Mentioning the Popsicle Peak',
        valueB: '94% 5-Star Ratings (#2 in Los Angeles)',
        metricDescription: 'A single engineered Peak + warm Ending overrides hours of average baseline experience.'
      },
      ethicalTakeaway: 'Fix glaring potholes first, but do not waste budget turning every ordinary step from a 7/10 to a 7.5/10—build one 10/10 Peak and a 10/10 Ending.',
      interactiveComparison: {
        optionA: { title: 'Flat 7/10 Experience Across All 60 Minutes', subtitle: 'Peak = 7, End = 7 → Remembered Score = 7.0 (Forgettable).', tag: 'Uniform Mediocrity' },
        optionB: { title: '6/10 Baseline + One 10/10 Peak + 9/10 Ending', subtitle: 'Peak = 10, End = 9 → Remembered Score = 9.5 (Raving Fans!).', tag: 'Peak-End Engineered' },
        question: 'Why did Mailchimp’s famous sweating chimp palm before clicking "Send Campaign" followed by a high-five animation become legendary?',
        answerExplanation: 'Sending an email to 100,000 subscribers is the emotional Peak of anxiety; the high-five turned the Ending into an instant moment of relief and celebration.'
      }
    },
    sandbox: {
      title: 'Peak-End Memory vs. Experienced Integral Visualizer',
      subtitle: 'Adjust Peak Intensity, Ending Intensity, and Total Duration (Minutes) to compare the Experiencing Self against the Remembering Self.',
      type: 'peak-end-timeline',
      parameters: [
        { id: 'peakPain', name: 'Peak Moment Intensity', symbol: 'P_max', min: 2, max: 10, step: 1, defaultValue: 9, description: 'Most intense moment during the episode (1–10)' },
        { id: 'endPain', name: 'Final Ending Intensity', symbol: 'P_end', min: 1, max: 10, step: 1, defaultValue: 2, description: 'Final 10 seconds of the episode (1–10)' },
        { id: 'duration', name: 'Total Duration (Minutes)', symbol: 'T', min: 10, max: 90, step: 5, defaultValue: 45, description: 'Length of time (Ignored by Remembering Self!)', unit: 'm' }
      ],
      explanationText: 'Move Total Duration (T) from 10m to 90m: notice how Total Experienced Area triples, while the Remembering Self’s rating stays locked at (Peak + End) / 2!'
    },
    quiz: [
      {
        id: 'pe_q1',
        question: 'What does "Duration Neglect" mean in Kahneman’s Peak-End framework?',
        options: [
          'People always arrive late to appointments.',
          'Retrospective evaluations of how pleasant or painful an experience was are virtually unaffected by how long the experience lasted.',
          'People prefer shorter vacations.',
          'Memory fades after 24 hours.'
        ],
        correctIndex: 1,
        explanation: 'Whether a vacation lasts 4 days or 10 days, or a medical exam lasts 8 minutes or 20 minutes, retrospective evaluation is dominated by the Peak and the End.',
        conceptTaught: 'Duration Neglect'
      }
    ]
  }
];
