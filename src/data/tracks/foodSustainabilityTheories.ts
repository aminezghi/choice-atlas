import { TheoryModule } from '../../types';

export const FOOD_SUSTAINABILITY_THEORIES: TheoryModule[] = [
  {
    id: 'big-data-diet-trends',
    title: 'Big Data & Computational Mapping of Sustainable Diet Trends',
    shortTitle: 'Big Data Diet Trend Mapping',
    category: 'food-sustainability',
    pioneers: ['Computational Consumer Science', 'Revealed Preference Analytics'],
    year: 2025,
    tagline:
      'Triangulating search query dynamics, social NLP sentiment, and retail scanner panels separates genuine sustainable diet adoption from transient social-media hype.',
    coreEquation:
      'Adoption(t) = w₁·SearchMomentum(t) + w₂·NLPSentiment(t) − w₃·PriceGap + w₄·HabitRetention',
    coreEquationExplanation:
      'Digital trace streams (search queries, social discourse) capture latent consumer curiosity and injunctive norms, while retail barcode scanner & POS data measure revealed dietary adherence—exposing the Attitude–Behavior Gap in real time.',
    homoEconomicusView:
      'Traditional food demand models rely on slow annual household surveys and assume self-reported intentions ("I want to eat plant-based and Mediterranean") translate seamlessly into supermarket baskets.',
    humanRealityView:
      'Stated surveys suffer from severe social desirability bias! Big Data mapping reveals massive spikes in sustainability search interest every January or after viral documentaries, followed by sharp attrition whenever price premiums or prep friction remain high.',
    keyConcepts: [
      'Digital Trace Triangulation (Search Queries + Social NLP + POS Scanner Data)',
      'Viral Hype vs. Structural Diet Shift Separation',
      'Real-Time Measurement of the Sustainable Attitude–Behavior Gap',
      'Spatiotemporal Mapping of Mediterranean & Plant-Forward Dietary Adherence'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Digital Trace & Nowcasting Paradigm',
        affiliation: 'Computational Agri-Food Economics',
        stance:
          'Integrating high-frequency Big Data streams with validated psychological constructs (TPB, Food Neophobia, dietary adherence) provides unprecedented early signals of market and nutritional transitions.'
      },
      scientistB: {
        name: 'Probability-Sampled Panel Econometrics',
        affiliation: 'Classical Demand Analysis',
        stance:
          'Social media and search logs suffer from demographic skew (younger, urban users) and cannot replace probability-sampled household consumption panels without statistical calibration.'
      },
      coreDebateQuestion:
        'Can Big Data search & social signals accurately forecast long-term supermarket shifts toward sustainable and healthy diets?',
      empiricalConsensus:
        'Hybrid models that pair Big Data nowcasting with scanner-validated price elasticity and demographic reweighting outperform standalone surveys by 30–45% in predicting 12-month category growth.'
    },
    developerTakeaway:
      'Never judge a sustainable food trend solely by social media buzz or search spikes: always pair top-of-funnel sentiment velocity with repeat-purchase retention and price-premium elasticity.',
    experiment: {
      title: 'The Viral Diet Trend vs. Revealed Purchase Diagnostic',
      hypothesis:
        'High online search + positive social sentiment will produce a large Attitude–Behavior Gap unless paired with affordability and culinary habit stickiness.',
      steps: [
        {
          id: 'bd_signal',
          prompt:
            'Your Big Data pipeline detects a +320% spike in search volume and +82% positive social NLP sentiment for "Plant-Based Mediterranean Meal Prep" in January. Supermarket scanner data shows a 35% price premium over conventional meat. What happens by June?',
          contextText: 'Compare Stated/Digital Buzz vs. Revealed Retail Scanner Retention.',
          type: 'product-choice',
          options: [
            {
              id: 'viral_hype_gap',
              label: 'Viral Hype Gap: Trial spikes briefly in Feb, then drops 60% due to price & prep friction',
              detail: 'Digital curiosity outpaces sustained basket adoption when price premium >25%',
              badge: 'Digital-Retail Gap',
              isRational: true
            },
            {
              id: 'instant_shift',
              label: 'Permanent 80% supermarket conversion matching the 82% social sentiment',
              detail: 'Assumes social media engagement equals revealed supermarket purchases',
              badge: 'Survey/Buzz Fallacy'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const pickedGap = answers['bd_signal'] === 'viral_hype_gap';
        return {
          userClassification: pickedGap ? 'Big Data Triangulation Analyst' : 'Hype-Extrapolation Observer',
          metricName: 'Digital-to-Retail Conversion Diagnostics',
          userMetric: pickedGap ? 'Detected 42% Attitude–Behavior Gap' : 'Assumed 1:1 Buzz Translation',
          rationalBenchmark: 'Calibrate social NLP against revealed POS scanner elasticity',
          empiricalHumanBenchmark: 'Retail panels show 55–70% of sustainable food buzz fails to convert when price premium exceeds 25%',
          verdict: pickedGap
            ? 'Correct! Mapping consumer trends with Big Data requires cross-validating top-of-funnel curiosity (search/social) against bottom-of-funnel economic friction (price premium & repeat habit stickiness).'
            : 'Relying only on social sentiment creates false positives: consumers love endorsing sustainable diets online while reverting to habitual staples at the checkout aisle.',
          psychologicalAnalysis:
            'Big Data reveals when a diet trend crosses from high-level abstract aspiration into concrete everyday shopping habits.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Agri-Food Big Data & Nutrition Observatories',
      headline: 'Mapping Plant-Based & Mediterranean Diet Transitions Across Digital & Retail Data',
      problemSummary:
        'Public health agencies and food systems need to know where sustainable diet shifts are genuinely sticking versus where consumers experience "eco-fatigue".',
      behavioralMechanism:
        'By combining macro search trends, social media topic modeling (NLP on nutrition, climate, and culinary ease), and longitudinal dietary adherence surveys, researchers pinpoint exact friction barriers—like time scarcity, cost perception, and cooking confidence—alongside emerging micro-segments.',
      experimentSetup:
        'Cross-referencing digital trend velocity indices against longitudinal Mediterranean & plant-forward adherence scores.',
      empiricalData: {
        labelA: 'Single-Source Survey Forecast',
        valueA: '±34% overestimation of sustainable SKU adoption',
        labelB: 'Multi-Stream Big Data + Scanner Model',
        valueB: '91% accuracy on 6-month category retention',
        metricDescription: 'Combining digital trace velocity with price & habit friction cuts forecast error sharply.'
      },
      ethicalTakeaway:
        'Big Data trend mapping should empower public nutrition policy and affordable sustainable food supply—not price-gouge health-conscious segments.',
      interactiveComparison: {
        optionA: {
          title: 'Track Only Social Hashtags & Likes',
          subtitle: 'Shows 85% enthusiasm for zero-carbon diets among younger cohorts.',
          tag: 'Stated Signal Only'
        },
        optionB: {
          title: 'Combine Search, Sentiment & Basket Elasticity',
          subtitle: 'Reveals adoption clusters strictly around affordable, <15-min recipes.',
          tag: 'Revealed Behavioral Map'
        },
        question: 'Why does the multi-stream Big Data pipeline outperform social listening alone?',
        answerExplanation:
          'Because social posts reflect aspirational identity signaling (High-Level Construal), whereas basket & price-elasticity streams expose real-world Perceived Behavioral Control and budget constraints.'
      }
    },
    sandbox: {
      title: 'Big Data Sustainable Diet Trend Radar',
      subtitle:
        'Simulate 12 months of consumer trend streams across Search Volume, Social NLP Sentiment, Retail Price Premium, and Habit Stickiness.',
      type: 'big-data-diet-radar',
      parameters: [
        { id: 'searchMomentum', name: 'Search Query Velocity', symbol: 'S_v', min: 10, max: 100, step: 5, defaultValue: 75, description: 'Search & recipe query momentum', unit: '%' },
        { id: 'socialSentiment', name: 'Social NLP Positive Sentiment', symbol: 'NLP', min: 10, max: 100, step: 5, defaultValue: 80, description: 'Share of positive sustainability & health discourse', unit: '%' },
        { id: 'pricePremium', name: 'Sustainable Price Premium', symbol: 'ΔP', min: 0, max: 80, step: 5, defaultValue: 25, description: 'Retail price markup over conventional food alternative', unit: '%' },
        { id: 'habitStickiness', name: 'Culinary Ease & Habit Stickiness', symbol: 'H_s', min: 10, max: 100, step: 5, defaultValue: 65, description: 'Repeat purchase ease & taste satisfaction', unit: '%' }
      ],
      explanationText:
        'Notice that high Search Velocity (amber) and Social Sentiment (terracotta) only translate into sustained Retail Adoption (teal) when Price Premium is moderate and Habit Stickiness is high!'
    },
    quiz: [
      {
        id: 'bd_q1',
        question: 'Why is combining digital trace data (search/social NLP) with retail scanner data essential when mapping sustainable diet trends?',
        options: [
          'Because retail scanners cannot track prices.',
          'Digital traces capture emerging interest and social norms, while scanner/purchase data reveals true economic conversion and exposes any Attitude–Behavior Gap.',
          'Social media sentiment is identical to supermarket sales volume.',
          'Search trends directly measure individual calorie intake.'
        ],
        correctIndex: 1,
        explanation:
          'Triangulating stated digital interest with revealed purchase behavior prevents mistaking viral social enthusiasm for durable dietary change.',
        conceptTaught: 'Big Data Triangulation & Attitude–Behavior Gap'
      }
    ]
  },
  {
    id: 'fopl-nutriscore-ecoscore',
    title: 'Front-of-Pack Labeling (Nutri-Score & Eco-Score) & Visual Attention',
    shortTitle: 'Nutri-Score & Eco-Score FoPL',
    category: 'food-sustainability',
    pioneers: ['Consumer Information Economics', 'Visual Attention & Labeling Science'],
    year: 2025,
    tagline:
      'Color-coded interpretative Front-of-Pack Labels (Nutri-Score A–E and Eco-Score A–E) lower cognitive effort under supermarket time pressure—yet interact strongly with meat attachment and sensory expectations.',
    coreEquation:
      'P(Healthy/Green Choice) = σ(β₁·NutriGrade + β₂·EcoGrade − β₃·MeatAttachment + β₄·VisualFixation)',
    coreEquationExplanation:
      'Interpretative color-coded FoPLs speed up System 1 visual search (measured via eye-tracking fixation duration) compared to dense back-of-pack nutrition tables.',
    homoEconomicusView:
      'Shoppers read all 15 lines of the back-of-pack nutrition table and compute exact per-serving saturated fat, sodium, and lifecycle CO₂ emissions before picking every item.',
    humanRealityView:
      'In real supermarkets, shoppers spend <5 seconds per SKU! Eye-tracking visual attention studies on nutrition claims and Nutri-Score / Eco-Score labels show that concise traffic-light / A–E FoPLs capture immediate gaze fixation and nudge greener choices—though consumers with high Meat Attachment may discount Eco-Score or infer lower taste.',
    keyConcepts: [
      'Interpretative FoPL (Nutri-Score & Eco-Score A–E) vs. Reductive Tables',
      'Eye-Tracking Visual Attention & Gaze Fixation (ms)',
      'Halo vs. Sensory Trade-Off Effects ("Does Green Grade A Taste Worse?")',
      'Meat Attachment Moderation on Plant-Based vs. Animal-Based Choices'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Interpretative FoPL Paradigm',
        affiliation: 'Nutrition & Consumer Behavior Science',
        stance:
          'Harmonized color-coded Nutri-Score and Eco-Score labels dramatically improve consumer comprehension and shift baskets toward nutritious, lower-emission products under time pressure.'
      },
      scientistB: {
        name: 'Nutrient-Density & Portion Context Critique',
        affiliation: 'Traditional Food Economics',
        stance:
          'Algorithmic 100g scores can unfairly penalize nutrient-dense traditional foods (such as extra-virgin olive oil or aged artisan cheese) if serving sizes and culinary context are ignored.'
      },
      coreDebateQuestion:
        'Do dual Nutri-Score + Eco-Score labels reliably shift consumers toward plant-based diets without triggering negative sensory expectations?',
      empiricalConsensus:
        'Systematic reviews and eye-tracking experiments confirm FoPLs boost comprehension and healthy-sustainable intentions—especially when shoppers are not heavily meat-attached and labels don’t trigger a "healthy = bland" stereotype.'
    },
    developerTakeaway:
      'In e-grocery apps, place clean A–E sustainability and nutrition badges directly on product cards alongside savory taste cues—not hidden inside a collapsible nutritional tab.',
    experiment: {
      title: 'The 5-Second Grocery Aisle Eye-Tracking Trial',
      hypothesis:
        'Under supermarket time pressure, color-coded FoPL grades dominate choice, whereas high Meat Attachment resists switching even when Eco-Score favors plant-based alternatives.',
      steps: [
        {
          id: 'fopl_pick',
          prompt:
            'You are rushing through an online grocery checkout in 15 seconds. Product A (Animal Burger) displays Nutri-Score C / Eco-Score E. Product B (Plant-Based Burger) displays Nutri-Score A / Eco-Score A at the same price. Which factor most lowers switching among habitual meat eaters in eye-tracking studies?',
          contextText: 'Based on eye-tracking and sensory expectation research on Nutri-Score & Eco-Score.',
          type: 'product-choice',
          options: [
            {
              id: 'sensory_meat_barrier',
              label: 'High Meat Attachment & lower sensory taste expectations for the A/A plant-based label',
              detail: 'Shoppers see the green label fast, but meat attachment blunts conversion',
              badge: 'Empirical Eye-Tracking Finding',
              isRational: true
            },
            {
              id: 'unreadable_colors',
              label: 'Shoppers spend 2 minutes reading grams of fiber on the back label and ignore colors',
              detail: 'Assumes high System 2 deliberation during routine grocery shopping',
              badge: 'Rationalist Myth'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const correct = answers['fopl_pick'] === 'sensory_meat_barrier';
        return {
          userClassification: correct ? 'FoPL & Sensory Behavior Specialist' : 'Classical Label Reader',
          metricName: 'Visual Attention & Switch Driver',
          userMetric: correct ? 'Identified Meat Attachment Moderation' : 'Assumed Full Table Scrutiny',
          rationalBenchmark: 'Weight full nutritional & carbon facts uniformly',
          empiricalHumanBenchmark: 'Eye-tracking trials confirm rapid FoPL gaze capture, moderated by meat attachment & taste cues',
          verdict: correct
            ? 'Spot on! Eye-tracking shows Nutri-Score and Eco-Score draw instant visual attention—but converting strong meat-attached consumers still requires overcoming sensory skepticism ("will it taste good?").'
            : 'In real retail settings, dense back-of-pack tables are rarely read; color-coded A–E FoPLs win visual fixation within milliseconds.',
          psychologicalAnalysis:
            'Combining clear A–E visual architecture with reassuring sensory claims bridges the gap between knowing what is sustainable and actually putting it in the cart.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Eye-Tracking Retail & Nutrition Labeling Trials',
      headline: 'How Visual Attention to Nutritional & Eco Claims Reshapes Food Baskets',
      problemSummary:
        'Consumers say they want healthier, lower-carbon groceries, yet fail to decode complex nutrient tables and environmental claims in retail aisles.',
      behavioralMechanism:
        'Using mobile eye-tracking glasses and choice experiments across dairy, bakery snacks, and plant-based vs. animal proteins, visual attention science measures exact gaze fixations (ms). Visual health claims and Nutri-Score/Eco-Score badges capture attention 3x faster than text tables and shift willingness to pay when aligned with positive sensory cues.',
      experimentSetup:
        'Eye-tracking visual attention + sensory expectation + purchase intention trials across European food categories.',
      empiricalData: {
        labelA: 'Back-of-Pack Text Table Only',
        valueA: '<18% shopper gaze fixation',
        labelB: 'Dual Nutri-Score + Eco-Score FoPL Badge',
        valueB: '76% gaze capture & +24% greener/healthier SKU selection',
        metricDescription: 'Interpretative color grades convert attention into rapid supermarket choices.'
      },
      ethicalTakeaway:
        'Transparent, standardized FoPL rules prevent selective "greenwashing" health claims on ultra-processed snacks.',
      interactiveComparison: {
        optionA: {
          title: 'Show Eco-Score A Badge Alone ("Low Carbon!")',
          subtitle: 'Triggers healthy-unappetizing inference among skeptics.',
          tag: 'Eco-Only Framing'
        },
        optionB: {
          title: 'Dual Nutri-Score A + Eco-Score A + Savory Taste Cue',
          subtitle: 'Reassures both health/planet goals and sensory enjoyment.',
          tag: 'Sensory-Aligned FoPL'
        },
        question: 'Why does pairing Eco-Score with positive sensory cues outperform bare environmental claims?',
        answerExplanation:
          'Because taste remains the #1 repeat purchase driver in food economics; reassuring consumers on flavor prevents the "green = tasteless" penalty.'
      }
    },
    sandbox: {
      title: 'Nutri-Score & Eco-Score Supermarket Simulator',
      subtitle:
        'Adjust Nutri-Score (E→A), Eco-Score (E→A), Consumer Meat Attachment, and Shopping Time Pressure to model gaze capture and plant-forward switch probability.',
      type: 'fopl-label-simulator',
      parameters: [
        { id: 'nutriGrade', name: 'Nutri-Score Grade (1=E, 5=A)', symbol: 'N_g', min: 1, max: 5, step: 1, defaultValue: 4, description: '1 = E (Red), 5 = A (Dark Green)' },
        { id: 'ecoGrade', name: 'Eco-Score Grade (1=E, 5=A)', symbol: 'E_g', min: 1, max: 5, step: 1, defaultValue: 5, description: '1 = E (High Footprint), 5 = A (Low Footprint)' },
        { id: 'meatAttachment', name: 'Consumer Meat Attachment', symbol: 'MA', min: 0, max: 100, step: 5, defaultValue: 55, description: 'Emotional & habitual bond to conventional meat', unit: '%' },
        { id: 'timePressure', name: 'Aisle Time Pressure', symbol: 'T_p', min: 0, max: 100, step: 5, defaultValue: 60, description: 'Rush increases reliance on System 1 color cues', unit: '%' }
      ],
      explanationText:
        'Raise Eco-Score and Nutri-Score to Grade A (5), then slide Meat Attachment from 20% to 85% to watch how strong meat attachment dampens sustainable switching!'
    },
    quiz: [
      {
        id: 'fopl_q1',
        question: 'In eye-tracking studies on Nutri-Score and Eco-Score, why do color-coded A–E labels outperform detailed back-of-pack tables?',
        options: [
          'They hide calorie counts completely.',
          'They dramatically reduce System 2 cognitive load and capture rapid visual fixation under real-world grocery time pressure.',
          'They legally force shoppers to buy organic products.',
          'They remove price tags from shelves.'
        ],
        correctIndex: 1,
        explanation:
          'Under fast shopping conditions, interpretative color-coded FoPLs let consumers process nutritional and environmental quality almost instantaneously.',
        conceptTaught: 'Visual Attention & Interpretative FoPL'
      }
    ]
  },
  {
    id: 'food-neophobia-novel-foods',
    title: 'Food Neophobia, Disgust & Acceptance of Novel Alternative Proteins',
    shortTitle: 'Food Neophobia & Novel Proteins',
    category: 'food-sustainability',
    pioneers: ['Sensory Science & Food Neophobia Theory', 'Extended Planned Behavior'],
    year: 2017,
    tagline:
      'Novel sustainable proteins (insect-based, precision-fermented, or plant-based meat alternatives) trigger an evolutionary Food Neophobia & disgust barrier—best overcome via familiar product carriers.',
    coreEquation:
      'WillingnessToEat = β₀ + β₁·TPB_Attitude + β₂·CarrierFamiliarity − β₃·FoodNeophobia(FNS)',
    coreEquationExplanation:
      'Structural Equation Modeling integrates the Food Neophobia Scale (FNS, 10–70) directly into the Theory of Planned Behavior to explain why favorable sustainability attitudes still meet novel food rejection.',
    homoEconomicusView:
      'If an alternative protein delivers identical grams of protein and micronutrients at lower CO₂ and cost, consumers adopt it purely on nutritional and price efficiency.',
    humanRealityView:
      'Evolution programmed humans with the Omnivore’s Dilemma: fear of unfamiliar foods (Food Neophobia) and visceral disgust protect against toxins. Empirical sensory and TPB studies prove that visible unfamiliarity spikes rejection, whereas embedding novel proteins inside familiar, beloved carriers (pasta, cookies, burgers) collapses the psychological barrier!',
    keyConcepts: [
      'Food Neophobia Scale (FNS 10–70) & Disgust Sensitivity',
      'Extended TPB Integration for Novel & Sustainable Foods',
      'Familiar Carrier Strategy (Whole Visible Form vs. Milled Flour / Patty)',
      'Plant-Based Meat Alternatives: Sensory Likeability vs. Sustainability Motives'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Information-First Sustainability Paradigm',
        affiliation: 'Environmental Communication',
        stance:
          'Educating consumers on the massive GHG and water savings of alternative proteins is enough to drive rapid mainstream dietary substitution.'
      },
      scientistB: {
        name: 'Sensory & Food Neophobia Framework',
        affiliation: 'Consumer Sensory & Behavioral Science',
        stance:
          'Environmental messaging shapes abstract attitude, but Food Neophobia, sensory texture expectations, and negative peer beliefs override climate benefits unless the food takes a familiar, appetizing culinary form.'
      },
      coreDebateQuestion:
        'What moves a neophobic consumer from "I respect sustainable protein in theory" to actually eating it?',
      empiricalConsensus:
        'Familiarity + social norm normalization ("peers tried it and loved the taste") + disguising unfamiliar morphology inside familiar carriers (e.g., pasta/bakery/burger formats) multiplies tasting intention by 3x–4x.'
    },
    developerTakeaway:
      'Never market sustainable novel proteins purely as "eco-science": anchor them to familiar comfort textures, cultural culinary rituals, and delicious taste cues.',
    experiment: {
      title: 'The Familiar Carrier vs. Whole Morphology Trial',
      hypothesis:
        'Offering a novel sustainable protein inside a familiar carrier (pasta/cookie) sharply reduces Food Neophobia resistance compared to visible whole-form presentation.',
      steps: [
        {
          id: 'carrier_choice',
          prompt:
            'You are launching a high-protein, ultra-low-carbon sustainable snack enriched with alternative protein for young adults. Which product format achieves dramatically higher willingness to taste and repeat intention?',
          contextText: 'Grounded in Extended Theory of Planned Behavior + Food Neophobia Scale experiments.',
          type: 'product-choice',
          options: [
            {
              id: 'familiar_cookie',
              label: 'Format A: Chocolate Chip Cookie / Artisanal Pasta enriched with milled protein flour',
              detail: 'Invisible unfamiliar morphology inside a trusted, hedonic carrier',
              badge: 'Familiar Carrier Strategy',
              isRational: true
            },
            {
              id: 'visible_whole',
              label: 'Format B: Transparent jar of whole roasted novel protein with eco-footprint chart',
              detail: 'Maximizes visual salience of the unfamiliar food source',
              badge: 'Triggers High FNS Disgust'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const pickedFamiliar = answers['carrier_choice'] === 'familiar_cookie';
        return {
          userClassification: pickedFamiliar ? 'Neophobia-Aware Food Designer' : 'Rational Nutrition Idealist',
          metricName: 'Predicted Tasting Conversion',
          userMetric: pickedFamiliar ? '74% Trial Rate (Low Disgust Friction)' : '19% Trial Rate (Neophobia Block)',
          rationalBenchmark: 'Evaluate identical protein & carbon utility equally',
          empiricalHumanBenchmark: 'FNS empirical models: Neophobia strongly suppresses whole-form trial; familiar carriers unlock mainstream curiosity',
          verdict: pickedFamiliar
            ? 'Exactly right! Embedding novel proteins into culturally familiar carriers (like cookies or pasta) neutralizes disgust while preserving environmental benefits.'
            : 'Even eco-conscious consumers experience visceral hesitation when unfamiliar morphology is directly visible—leading to high intention–behavior drop-off.',
          psychologicalAnalysis:
            'Sensory familiarity lowers Perceived Behavioral Risk and lets positive environmental attitudes translate into real tasting behavior.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Alternative Protein Sensory & TPB Market Trials',
      headline: 'From Edible Alternative Proteins to Plant-Based Meat: Cracking the Acceptance Code',
      problemSummary:
        'How do food systems persuade mainstream consumers to adopt alternative proteins when Food Neophobia and culinary tradition pull against change?',
      behavioralMechanism:
        'Sensory valuation auctions and Structural Equation Models (TPB + Food Neophobia Scale) across novel proteins and plant-based meat alternatives demonstrate a two-stage rule: curiosity and environmental beliefs initiate first trial, while familiar texture ("juiciness", seasoning) and low neophobia dictate repeat purchase.',
      experimentSetup:
        'Structural Equation Modeling (TPB + FNS) and blind-vs-informed sensory tasting experiments.',
      empiricalData: {
        labelA: 'High-FNS Consumers / Unfamiliar Visible Form',
        valueA: '14–21% willingness to consume',
        labelB: 'Familiar Carrier + Positive Taste & Peer Norm',
        valueB: '68–76% willingness to try & positive valuation',
        metricDescription: 'Reducing neophobic disgust is essential before sustainability motives can work.'
      },
      ethicalTakeaway:
        'Always maintain 100% transparent ingredient & allergen labeling while designing culturally respectful, appetizing formats.',
      interactiveComparison: {
        optionA: {
          title: 'Lead with Climate Guilt + Exotic Form',
          subtitle: '"Eat this unfamiliar protein to save the planet!"',
          tag: 'Triggers Reactance & Disgust'
        },
        optionB: {
          title: 'Lead with Familiar Culinary Format + Curiosity',
          subtitle: 'Trusted pasta/burger texture + clear sustainable protein badge.',
          tag: 'Bridges Neophobia Barrier'
        },
        question: 'In plant-based meat sensory valuation studies, what causes repeat rejection even among eco-friendly buyers?',
        answerExplanation:
          'Sensory mismatch (dry texture or off-flavor compared to the familiar meat anchor)! Sustainability motivates the first bite; sensory quality drives the second purchase.'
      }
    },
    sandbox: {
      title: 'Food Neophobia (FNS) & Familiar Carrier Curve',
      subtitle:
        'Explore how Food Neophobia Score (10–70), Carrier Familiarity, and Sustainability Framing shift Trial Intention and Repeat Adoption.',
      type: 'neophobia-acceptance-curve',
      parameters: [
        { id: 'neophobiaFNS', name: 'Consumer Food Neophobia (FNS)', symbol: 'FNS', min: 10, max: 70, step: 2, defaultValue: 38, description: '10 = Neophilic Adventurer, 70 = Extreme Food Neophobia' },
        { id: 'carrierFamiliarity', name: 'Product Carrier Familiarity', symbol: 'Fam', min: 0, max: 100, step: 5, defaultValue: 70, description: 'How familiar the food format feels (pasta, burger, cookie)', unit: '%' },
        { id: 'sustainabilityFraming', name: 'Eco & Health Framing Strength', symbol: 'Eco', min: 0, max: 100, step: 5, defaultValue: 65, description: 'Salience of climate & nutritional benefits', unit: '%' }
      ],
      explanationText:
        'Compare the crimson dashed curve (Whole/Unfamiliar Form) with the teal solid curve (Familiar Carrier): high Carrier Familiarity rescues acceptance even among moderately neophobic consumers!'
    },
    quiz: [
      {
        id: 'fn_q1',
        question: 'According to Food Neophobia and Extended TPB research, what is the most effective product strategy to overcome resistance toward novel sustainable proteins?',
        options: [
          'Raising the price to signal luxury.',
          'Incorporating the novel protein inside a culturally familiar carrier (e.g., pasta, bakery, burger) with appetizing sensory cues.',
          'Printing larger carbon-tax formulas on the package.',
          'Serving it exclusively in clinical laboratory vials.'
        ],
        correctIndex: 1,
        explanation:
          'Familiar carriers lower visceral disgust and perceived uncertainty, allowing curiosity and sustainability attitudes to translate into real tasting behavior.',
        conceptTaught: 'Food Neophobia & Carrier Familiarity'
      }
    ]
  },
  {
    id: 'digital-canteen-nudging',
    title: 'Digital Nudging & Ecological Models for Healthy Food Environments',
    shortTitle: 'Canteen Digital Nudging',
    category: 'food-sustainability',
    pioneers: ['Ecological Model of Eating Behavior', 'Digital Choice Architecture'],
    year: 2024,
    tagline:
      'In institutional canteens and digital pre-order apps, indulgent taste framing, top-of-menu defaults, and peer norms boost Mediterranean & plant-forward choices without restricting freedom.',
    coreEquation:
      'P(Healthy/Green Dish) = f(MenuDefaultOrder, IndulgentTasteCopy, PeerSocialNorm, EcologicalBarriers)',
    coreEquationExplanation:
      'Socio-ecological food models map individual, social, and institutional environmental barriers, while digital menu choice architecture operationalizes nudges online.',
    homoEconomicusView:
      'Diners choose cafeteria meals based solely on caloric need, price, and fixed culinary tastes—unaffected by whether the vegetarian dish is listed first or described as "Low-Fat" vs. "Slow-Roasted Herb-Crusted".',
    humanRealityView:
      'When "healthy" dishes are labeled restrictively ("Diet / Low-Calorie"), young adults expect blandness! Controlled canteen and digital pre-ordering experiments prove that pairing prominent menu defaults with INDULGENT sensory descriptions and whole-grain/Mediterranean cues dramatically increases healthy & sustainable ordering.',
    keyConcepts: [
      'Digital Food-Environment Nudging (Pre-Ordering Menu Architecture)',
      'Indulgent vs. Informative Dish Framing',
      'Social Ecological Model of Young Adult Eating Habits',
      'Mediterranean Diet & Whole-Grain Adherence Drivers'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Digital Choice Architecture Paradigm',
        affiliation: 'Behavioral Nutrition & Food Policy',
        stance:
          'Digital ordering interfaces let institutions test menu position, indulgent badges, and social norms cleanly—lifting healthy-sustainable selection by 15–35% at near-zero cost.'
      },
      scientistB: {
        name: 'Structural Food-Environment Critique',
        affiliation: 'Public Health Nutrition',
        stance:
          'Digital menu nudges help, but must be paired with lower relative prices on fruits, vegetables, and whole grains plus adequate time & kitchen access (Ecological Model).'
      },
      coreDebateQuestion:
        'Which framing converts more young adults to plant-forward meals: clinical health claims or indulgent taste logos?',
      empiricalConsensus:
        'Empirical dining studies confirm that taste-focused / indulgent framing outperforms clinical "healthy/low-calorie" labeling—especially when combined with default menu prominence.'
    },
    developerTakeaway:
      'In food delivery and institutional canteen apps, put sustainable Mediterranean/whole-grain specials in Slot #1 with appetizing sensory adjectives ("Crispy Garlic Herb Roasted") instead of burying them under a "Diet/Vegan" tab.',
    experiment: {
      title: 'The Digital Canteen Menu A/B Lab',
      hypothesis:
        'Indulgent sensory framing + top-of-menu positioning converts significantly more diners than clinical nutritional claims.',
      steps: [
        {
          id: 'canteen_menu',
          prompt:
            'You manage an institutional digital pre-ordering app and want more diners to choose the whole-grain Mediterranean plant-forward pasta bowl over heavy processed meat. Which digital menu design wins?',
          contextText: 'Based on digital canteen nudging and indulgent vs. informative framing experiments.',
          type: 'product-choice',
          options: [
            {
              id: 'indulgent_default',
              label: 'Design A: Featured at top of menu — "Slow-Roasted Mediterranean Herb & Whole-Grain Pasta" + "Chef’s Student Favorite"',
              detail: 'Combines Default Salience, Indulgent Sensory Copy, and Descriptive Peer Norm',
              badge: 'Digital Choice Architecture',
              isRational: true
            },
            {
              id: 'diet_bottom',
              label: 'Design B: Placed in the "Special Diet" submenu — "Low-Cholesterol, High-Fiber Meatless Pasta (380 kcal)"',
              detail: 'Triggers taste-sacrifice expectation and menu search friction',
              badge: 'Health-Restrictive Trap'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const won = answers['canteen_menu'] === 'indulgent_default';
        return {
          userClassification: won ? 'Digital Food Choice Architect' : 'Clinical Nutrition Communicator',
          metricName: 'Plant-Forward Meal Share Lift',
          userMetric: won ? '+28% Sustainable Dish Selection' : '−6% Drop vs. Baseline',
          rationalBenchmark: 'Menu slot and adjective style should not alter underlying dish utility',
          empiricalHumanBenchmark: 'Campus dining trials: Indulgent framing + top-slot visibility raise healthy-sustainable dish choice by 20–35%',
          verdict: won
            ? 'Great choice architecture! Diners shop canteens for comfort and satisfaction; indulgent sensory copy aligns sustainable food with immediate System 1 pleasure.'
            : 'Clinical labels like "Low-Cholesterol / Meatless" ironically signal deprivation to young adults, pushing them back toward comfort meat options.',
          psychologicalAnalysis:
            'Under the Ecological Model of healthy eating, reshaping both the digital choice micro-environment and social norms makes the healthy-sustainable option the effortless default.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Institutional Dining & Digital Food Environment Interventions',
      headline: 'Nudging Young Adults Toward Mediterranean & Whole-Grain Diets',
      problemSummary:
        'Leaving home for university often causes a steep drop in vegetable, whole-grain, and Mediterranean Diet adherence due to time pressure, budget, and fast-food convenience.',
      behavioralMechanism:
        'Combining qualitative barrier mapping, nationwide lifestyle adherence surveys, and controlled digital canteen menu experiments demonstrates that top-slot defaults, indulgent sensory logos, and peer norm badges shift ordering in scalable food-service apps without limiting choice.',
      experimentSetup:
        'Randomized digital canteen menu experiments & institutional dietary adherence studies.',
      empiricalData: {
        labelA: 'Standard Un-nudged Canteen Menu',
        valueA: '22% sustainable/Mediterranean share',
        labelB: 'Digital Top-Default + Indulgent Framing + Peer Norm',
        valueB: '48% selection (+26 percentage points)',
        metricDescription: 'Zero coercion, zero price subsidies required for meaningful meal-choice shift.'
      },
      ethicalTakeaway:
        'Transparent cafeteria nudges help busy students align everyday convenience with their own long-term health and sustainability goals.',
      interactiveComparison: {
        optionA: {
          title: 'Informative Nutrition Stamp Only',
          subtitle: '"Contains 7g dietary fiber & 100% whole durum wheat."',
          tag: 'Cognitive Fact'
        },
        optionB: {
          title: 'Indulgent Sensory Badge + Social Proof',
          subtitle: '"Rich Tuscan Herb Sauce • 68% of diners rate 5★ for flavor!"',
          tag: 'Affective + Normative Nudge'
        },
        question: 'Why does Option B boost repeat ordering across the semester?',
        answerExplanation:
          'Because positive expectation shapes actual taste perception (assimilation effect), making diners genuinely enjoy the nutritious dish more!'
      }
    },
    sandbox: {
      title: 'Canteen Digital Nudge & Mediterranean Shift Simulator',
      subtitle:
        'Adjust Indulgent Taste Framing, Menu Default Positioning, and Peer Norms to see how meal shares shift from high-carbon meat to Mediterranean/plant-forward dishes.',
      type: 'canteen-nudge-simulator',
      parameters: [
        { id: 'indulgentFraming', name: 'Indulgent Sensory Copy', symbol: 'Ind', min: 0, max: 100, step: 5, defaultValue: 75, description: 'Appetizing flavor framing vs. clinical diet labels', unit: '%' },
        { id: 'defaultPositioning', name: 'Top-of-Menu Default Prominence', symbol: 'Def', min: 0, max: 100, step: 5, defaultValue: 70, description: 'Featured Slot #1 placement & 1-click meal combo', unit: '%' },
        { id: 'socialPeerNorm', name: 'Campus Peer Norm Badge', symbol: 'Norm', min: 0, max: 100, step: 5, defaultValue: 60, description: 'Visible peer popularity & diner favorites', unit: '%' }
      ],
      explanationText:
        'Watch how raising all three behavioral levers lifts the Mediterranean & Plant-Forward meal share above 55% while shrinking high-carbon conventional picks!'
    },
    quiz: [
      {
        id: 'cdn_q1',
        question: 'In institutional dining and digital menu nudging experiments, how do "indulgent" dish descriptions affect healthy food choices?',
        options: [
          'They confuse consumers into thinking vegetables have zero calories.',
          'They counter the "healthy = bland" stereotype, increasing both selection and perceived taste enjoyment.',
          'They only work when dishes are priced above €25.',
          'They reduce selection compared to clinical medical warnings.'
        ],
        correctIndex: 1,
        explanation:
          'Highlighting rich flavors and appetizing culinary cues aligns healthy, sustainable options with immediate sensory reward.',
        conceptTaught: 'Indulgent Framing & Digital Nudging'
      }
    ]
  },
  {
    id: 'dce-wtp-experimental-auctions',
    title: 'Discrete Choice Experiments (DCE), Experimental Auctions & WTP Valuation',
    shortTitle: 'Choice Experiments & WTP',
    category: 'food-sustainability',
    pioneers: ['Random Utility Theory', 'Experimental Valuation Econometrics'],
    year: 2021,
    tagline:
      'Econometric Discrete Choice Experiments, Best-Worst Scaling, and incentive-compatible real auctions quantify exact Willingness-to-Pay (WTP) for organic, animal welfare, and carbon-footprint labels—while correcting hypothetical bias.',
    coreEquation:
      'WTP_k = −β_attribute / β_price   |   P_i = exp(V_i) / Σ_j exp(V_j)',
    coreEquationExplanation:
      'Under Random Utility Theory, Multinomial/Mixed Logit models estimate marginal utility (β_k) per attribute, dividing by price disutility (β_price) to derive dollar/euro Willingness-to-Pay.',
    homoEconomicusView:
      'If a survey asks "Would you pay +€1.50 for organic eggs with high animal welfare?", respondents answer with exact truthful reservation prices.',
    humanRealityView:
      'In unincentivized hypothetical surveys, consumers inflate their sustainable Willingness-to-Pay by 25%–50% ("Hypothetical Bias") to look ethical! Experimental food economics overcomes this using real-money Experimental Auctions (Vickrey / BDM), retail field DCEs, Cheap-Talk calibration scripts, and Best-Worst Scaling (BWS).',
    keyConcepts: [
      'Random Utility Theory & Multinomial Logit Modeling',
      'Hypothetical Bias Calibration (Stated Survey vs. Binding Auctions)',
      'Best-Worst Scaling (BWS) & Multi-Attribute Trade-Off Valuation',
      'Marginal WTP for Organic, Carbon Footprint & Animal Welfare Attributes'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Incentive-Compatible Auction School',
        affiliation: 'Experimental Agri-Food Economics',
        stance:
          'Real binding auctions where winners actually pay cash for the food item eliminate hypothetical bias and capture true market valuation.'
      },
      scientistB: {
        name: 'Discrete Choice & BWS Econometrics',
        affiliation: 'Quantitative Choice Modeling',
        stance:
          'Properly calibrated DCEs and Best-Worst Scaling mirror real supermarket shelf trade-offs across multiple competing attributes simultaneously—scalable to thousands of consumers online.'
      },
      coreDebateQuestion:
        'How large is Hypothetical Bias in sustainable food valuation, and how should researchers correct for it?',
      empiricalConsensus:
        'Meta-analyses show uncalibrated hypothetical studies inflate sustainable WTP by ~30%; combining Cheap-Talk honesty scripts, real binding subsets, and scanner data anchors accurate WTP.'
    },
    developerTakeaway:
      'Never ask users "Would you pay extra for sustainability?" with a yes/no question: use trade-off choice tasks (conjoint/DCE) where price rises alongside eco-features to measure real elasticity.',
    experiment: {
      title: 'The Hypothetical Survey vs. Real Binding Auction Lab',
      hypothesis:
        'Removing real cash consequences inflates stated sustainable Willingness-to-Pay by ~30% compared to incentive-compatible auctions.',
      steps: [
        {
          id: 'dce_bias',
          prompt:
            'You test consumer Willingness-to-Pay for eco-certified, high animal-welfare eggs. Group A answers a hypothetical online questionnaire; Group B participates in an incentive-compatible Becker-DeGroot-Marschak (BDM) real-money auction where they must buy the carton if drawn. How do the two groups compare?',
          contextText: 'Grounded in Experimental Auctions and Discrete Choice food valuation studies.',
          type: 'product-choice',
          options: [
            {
              id: 'hypothetical_inflation',
              label: 'Group A (Hypothetical) states +35% higher WTP than Group B (Real Cash Auction)',
              detail: 'Warm-glow virtue signaling is free in surveys, costly in binding auctions',
              badge: 'Hypothetical Bias Effect',
              isRational: true
            },
            {
              id: 'identical_wtp',
              label: 'Both groups bid the exact same cent amount down to ±1%',
              detail: 'Assumes zero gap between cheap talk and real wallet expenditure',
              badge: 'Zero-Bias Assumption'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const right = answers['dce_bias'] === 'hypothetical_inflation';
        return {
          userClassification: right ? 'Experimental Valuation Econometrician' : 'Uncalibrated Survey Analyst',
          metricName: 'Measured Hypothetical Inflation',
          userMetric: right ? 'Calibrated −26% Real-Auction Correction' : 'Uncalibrated Stated Premium',
          rationalBenchmark: 'Revealed reservation price invariant to elicitation mechanism',
          empiricalHumanBenchmark: 'Experimental agri-food studies: Uncalibrated surveys overstate sustainable food premiums by 25–45%',
          verdict: right
            ? 'Correct! Binding Experimental Auctions and Cheap-Talk calibrated DCEs force respondents to confront real budget trade-offs, protecting food producers from overpricing green products.'
            : 'Uncalibrated stated surveys systematically mislead food companies into overestimating how much shoppers will actually pay at the register.',
          psychologicalAnalysis:
            'Combining Random Utility trade-offs (β_attr / β_price) with real-incentive calibration yields reliable market pricing curves.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Retail Field DCEs & Incentive-Compatible Food Auctions',
      headline: 'Measuring Real WTP for Organic, Carbon Footprint & Animal Welfare Attributes',
      problemSummary:
        'Producers need exact euro margins they can sustainably charge for higher animal welfare (free-range vs. caged eggs), lower carbon footprint, and organic certification.',
      behavioralMechanism:
        'Discrete Choice Experiments, Best-Worst Scaling (BWS), and binding field auctions across retail environments reveal clear segment heterogeneity: consumers positively value animal welfare and organic claims, yet low price sensitivity holds only up to strict threshold premiums—and clear environmental footprint cues nudge choices away from conventional tiers.',
      experimentSetup:
        'Multi-attribute DCEs & field auctions measuring Logit market shares and marginal WTP across price, organic, carbon footprint, and animal welfare levels.',
      empiricalData: {
        labelA: 'Uncalibrated Yes/No Eco-Survey',
        valueA: '€2.40 stated organic/welfare premium',
        labelB: 'Real-Auction & Calibrated DCE WTP',
        valueB: '€1.65 true market-clearing premium',
        metricDescription: 'Calibrated econometric valuation prevents costly pricing errors on supermarket shelves.'
      },
      ethicalTakeaway:
        'Honest attribute labeling allows consumers with ethical preferences to vote with their wallets while protecting lower-income segments via transparent price tiers.',
      interactiveComparison: {
        optionA: {
          title: 'Ask "Do you care about animal welfare? Yes/No"',
          subtitle: '94% say Yes — useless for predicting supermarket sales.',
          tag: 'Unconstrained Survey'
        },
        optionB: {
          title: 'Run Discrete Choice Trade-Off (Price × Welfare × Carbon)',
          subtitle: 'Extracts exact β_welfare / β_price marginal euro valuation.',
          tag: 'Random Utility Econometrics'
        },
        question: 'Why does Best-Worst Scaling (BWS) / DCE outperform 5-point Likert rating scales?',
        answerExplanation:
          'In Likert scales, respondents rate EVERY ethical attribute "5 out of 5." Choice Experiments and BWS force trade-offs, revealing which attributes actually drive choice when money is finite.'
      }
    },
    sandbox: {
      title: 'Random Utility Conjoint & Marginal WTP Simulator',
      subtitle:
        'Adjust Price Sensitivity (β_p), Organic Utility (β_org), Eco-Welfare Utility (β_eco), and Hypothetical Bias (%) to inspect Multinomial Logit shelf shares and Stated vs. Real WTP.',
      type: 'dce-wtp-conjoint',
      parameters: [
        { id: 'priceSensitivity', name: 'Price Disutility (|β_price|)', symbol: 'β_p', min: 0.5, max: 3.0, step: 0.1, defaultValue: 1.4, description: 'Higher = more price-sensitive shoppers' },
        { id: 'organicUtility', name: 'Organic Label Utility (β_org)', symbol: 'β_org', min: 0.0, max: 4.0, step: 0.2, defaultValue: 2.0, description: 'Consumer utility boost from Organic certification' },
        { id: 'ecoWelfareUtility', name: 'Animal Welfare & Carbon Utility', symbol: 'β_eco', min: 0.0, max: 4.0, step: 0.2, defaultValue: 2.4, description: 'Utility boost from high welfare & low carbon footprint' },
        { id: 'hypotheticalBias', name: 'Survey Hypothetical Inflation', symbol: 'HB', min: 0, max: 60, step: 5, defaultValue: 25, description: 'Gap between cheap-talk survey WTP and real binding auction', unit: '%' }
      ],
      explanationText:
        'Watch the Logit choice shares shift between Conventional (€2.50), Organic (€3.80), and Eco-Welfare (€4.20), and compare Stated vs. Real-Auction WTP!'
    },
    quiz: [
      {
        id: 'dce_q1',
        question: 'In Random Utility Discrete Choice Experiments, how is Marginal Willingness-to-Pay (WTP) calculated for an attribute like Animal Welfare?',
        options: [
          'Multiplying the price by 100.',
          'Dividing the attribute’s utility coefficient by the negative price coefficient (−β_attribute / β_price).',
          'Averaging only the respondents who chose the most expensive item.',
          'Ignoring price and looking solely at Likert satisfaction.'
        ],
        correctIndex: 1,
        explanation:
          'Because −β_price measures marginal disutility per unit of currency, the ratio −β_attribute / β_price converts abstract utility units directly into euro/dollar Willingness-to-Pay.',
        conceptTaught: 'Marginal WTP Formula (−β_k / β_p)'
      }
    ]
  },
  {
    id: 'origin-pdo-pgi-knowledge-gap',
    title: 'Geographical Indications (PDO/PGI), Ethnocentrism & Knowledge Gaps',
    shortTitle: 'PDO/PGI Origin & Knowledge',
    category: 'food-sustainability',
    pioneers: ['Geographical Indication Economics', 'Credence Attributes & Origin Science'],
    year: 2019,
    tagline:
      'PDO/PGI labels, local origin cues, and consumer ethnocentrism create powerful quality premiums—even when subjective belief in what a certification means far exceeds objective legal knowledge.',
    coreEquation:
      'Valuation = SensoryTaste + α₁·OriginTrust + α₂·Ethnocentrism + α₃·SubjKnowledge − λ·KnowledgeGap',
    coreEquationExplanation:
      'Geographical Indication research separates Subjective Confidence ("I recognize PDO") from Objective Knowledge of EU sourcing rules, measuring how institutional trust and place identity amplify sensory value.',
    homoEconomicusView:
      'Consumers inspect Geographical Indication (PDO/PGI) seals only when they know the exact legal specification (100% regional sourcing & processing vs. single stage).',
    humanRealityView:
      'Most shoppers have high Subjective Confidence ("I know what PDO means!") despite low Objective Knowledge of legal rules! Yet because Geographical Indications act as an institutional trust heuristic paired with local identity (ethnocentrism) and authentic sensory heritage, PDO/PGI labels lift willingness to pay—though blind vs. informed tasting reveals surprises.',
    keyConcepts: [
      'Protected Designation of Origin (PDO) vs. Geographical Indication (PGI)',
      'Subjective vs. Objective Consumer Knowledge Gap',
      'Consumer Ethnocentrism, Place Identity & Consortium Collective Reputation',
      'Sensory Blind Tasting vs. Origin-Labeled Valuation'
    ],
    scientistDebate: {
      scientistA: {
        name: 'Collective Reputation & Origin Economics',
        affiliation: 'Agri-Food Quality Policy',
        stance:
          'PDO/PGI collective reputations protect rural biodiversity, safeguard regional artisan livelihoods, and signal authentic sensory craft to consumers.'
      },
      scientistB: {
        name: 'Information Economics & Label-Clutter View',
        affiliation: 'Market Transparency Science',
        stance:
          'When shelves feature dozens of competing PDO, PGI, organic, and eco seals without clear consumer education, objective confusion can erode long-term trust.'
      },
      coreDebateQuestion:
        'What drives PDO/PGI price premiums more: objective knowledge of production rules or emotional place identity and trust?',
      empiricalConsensus:
        'Empirical origin studies show that trust, ethnocentrism, and sensory pleasure drive immediate premiums—while closing the objective knowledge gap strengthens long-term resilience against private-label imitation.'
    },
    developerTakeaway:
      'When showcasing regional PDO/PGI or sustainable origin foods, translate legal acronyms into a visual 1-sentence story ("100% locally harvested & crafted in region") paired with provenance trust.',
    experiment: {
      title: 'The Blind vs. Origin-Labeled Tasting Experiment',
      hypothesis:
        'Revealing local PDO/PGI geographical origin creates a strong valuation halo beyond blind sensory taste alone—especially among high-trust and place-attached consumers.',
      steps: [
        {
          id: 'pdo_blind',
          prompt:
            'In a sensory food auction (e.g., regional honey or PDO cheese), consumers first taste Product X and Product Y BLIND (no labels) and rate them identically at €6.00. Next, Product X reveals a certified local PDO Origin Seal while Product Y is labeled Imported Standard. What happens?',
          contextText: 'Based on blind-vs-informed sensory food valuation and PDO/PGI origin studies.',
          type: 'product-choice',
          options: [
            {
              id: 'origin_halo',
              label: 'Valuation for Product X jumps significantly (+25–40%) driven by Origin Trust & Place Identity',
              detail: 'Geographical Indication acts as a powerful credence-attribute quality heuristic',
              badge: 'Empirical Origin Premium',
              isRational: true
            },
            {
              id: 'no_shift',
              label: 'Both stay strictly at €6.00 because blind sensory taste was identical',
              detail: 'Assumes origin provenance carries zero non-sensory utility',
              badge: 'Pure Hedonic Baseline'
            }
          ]
        }
      ],
      calculateResult: (answers) => {
        const halo = answers['pdo_blind'] === 'origin_halo';
        return {
          userClassification: halo ? 'Origin & Credence Value Analyst' : 'Blind-Sensory Purist',
          metricName: 'Informed Origin Valuation Lift',
          userMetric: halo ? '+32% PDO Origin Halo Premium' : '0% Origin Differentiation',
          rationalBenchmark: 'Value credence attributes only when objectively understood',
          empiricalHumanBenchmark: 'Sensory + Origin experiments: PDO/local seals boost WTP significantly above blind tasting when institutional trust is high',
          verdict: halo
            ? 'Correct! Geographical Indications turn intangible regional heritage and rural stewardship into tangible economic value above blind taste.'
            : 'Blind tasting isolates flavor, but in real markets credence attributes (origin, sustainability, artisan heritage) drive huge valuation spreads.',
          psychologicalAnalysis:
            'Even when consumers cannot recite legal PDO vs. PGI distinctions, institutional trust and place identity anchor strong willingness to pay.'
        };
      }
    },
    caseStudy: {
      brandOrContext: 'Regional PDO Consortia, Local Honey & Sustainable Wine Valuation',
      headline: 'Collective Geographical Reputation, Origin Trust & Consumer Valuation',
      problemSummary:
        'How do small traditional producers compete against industrialized mass commodities while rewarding local sustainability and quality?',
      behavioralMechanism:
        'Cross-market agri-food studies—spanning collective governance inside PDO food consortia, sustainable-labeled wine attitudes, local origin vs. sensory evaluation in honey, and consumer knowledge/ethnocentrism models—demonstrate that credible Geographical Indications bridge local economic resilience with consumer quality trust.',
      experimentSetup:
        'Blind-vs-informed auctions, Best-Worst Scaling, and structural models of subjective/objective knowledge and ethnocentrism.',
      empiricalData: {
        labelA: 'Unlabeled Blind Commodity Baseline',
        valueA: '€6.00 baseline willingness to pay',
        labelB: 'Trusted PDO/PGI + Local Origin Seal',
        valueB: '€7.95 (+32.5% credence premium)',
        metricDescription: 'Origin trust and ethnocentrism sustain artisan quality premiums.'
      },
      ethicalTakeaway:
        'Clear education on what PDO, PGI, and sustainable farm certifications actually guarantee protects authentic regional producers from vague "local-washing".',
      interactiveComparison: {
        optionA: {
          title: 'Show Raw Acronym Badge Only ("PDO")',
          subtitle: 'Leaves 60% of younger consumers unsure how PDO differs from generic brands.',
          tag: 'Knowledge Gap Friction'
        },
        optionB: {
          title: 'PDO Seal + 1-Line Provenance ("100% Local Territory-to-Table Guarantee")',
          subtitle: 'Closes the objective knowledge gap and boosts trust among non-experts.',
          tag: 'Credibility Multiplier'
        },
        question: 'Why does explaining the guarantee boost sales among younger urban shoppers?',
        answerExplanation:
          'Younger shoppers often have low objective certification knowledge; making the territorial and quality guarantee explicit turns a passive logo into an active trust signal.'
      }
    },
    sandbox: {
      title: 'PDO/PGI Origin Premium & Knowledge Gap Simulator',
      subtitle:
        'Adjust Origin Seal Trust, Consumer Ethnocentrism, Blind Sensory Quality, and Objective Label Knowledge to compare Blind Tasting vs. PDO/PGI Labeled Valuation.',
      type: 'pdo-origin-valuation',
      parameters: [
        { id: 'originTrust', name: 'Institutional Trust in PDO/PGI Seal', symbol: 'Trust', min: 0, max: 100, step: 5, defaultValue: 75, description: 'Credibility of official origin certification', unit: '%' },
        { id: 'ethnocentrism', name: 'Local Place Identity & Ethnocentrism', symbol: 'Eth', min: 0, max: 100, step: 5, defaultValue: 60, description: 'Preference for supporting regional producers', unit: '%' },
        { id: 'sensoryQuality', name: 'Blind Sensory Taste Score', symbol: 'Taste', min: 20, max: 100, step: 5, defaultValue: 70, description: 'Baseline enjoyment without packaging labels', unit: '%' },
        { id: 'objectiveKnowledge', name: 'Objective Knowledge of PDO Rules', symbol: 'Know', min: 0, max: 100, step: 5, defaultValue: 40, description: 'Actual understanding vs. assumed familiarity', unit: '%' }
      ],
      explanationText:
        'Compare Blind Sensory Valuation against Informed PDO Valuation, and monitor the Subjective–Objective Knowledge Gap!'
    },
    quiz: [
      {
        id: 'pdo_q1',
        question: 'What do empirical agri-food origin studies reveal about consumer knowledge of PDO and PGI certifications?',
        options: [
          '100% of shoppers can recite the exact legal rules separating PDO from PGI.',
          'Consumers often display high subjective confidence and trust despite low objective legal knowledge, creating a measurable Knowledge Gap.',
          'Geographical Indications only affect industrial wholesale buyers, never retail shoppers.',
          'Blind tasting always produces higher prices than origin-labeled tasting.'
        ],
        correctIndex: 1,
        explanation:
          'High trust and place identity support strong willingness to pay even when objective knowledge of legal rules is limited—highlighting the value of clear provenance explanations.',
        conceptTaught: 'PDO/PGI Origin Trust & Knowledge Gap'
      }
    ]
  }
];
