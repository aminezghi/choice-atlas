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

export const DARK_PATTERNS_CATALOG: DarkPatternItem[] = [
  {
    id: 'fake-countdown',
    name: 'Artificial Urgency Countdown',
    category: 'urgency',
    biasExploited: 'Loss Aversion & Scarcity Heuristic',
    academicTheory: 'Prospect Theory (Kahneman & Tversky 1979)',
    description: 'A ticking timer (e.g., "Sale ends in 08:54!") that resets on page refresh or uses client-side JavaScript to manufacture non-existent deadline pressure.',
    whyItWorks: 'Loss aversion makes the anticipated pain of missing out on a discount feel twice as urgent as the pleasure of saving money. The ticking timer short-circuits slow analytical thinking (System 2) and forces rash impulsive action (System 1).',
    realWorldExample: 'Fast-fashion and hotel booking platforms displaying countdown timers that reset if you open an incognito browser window.',
    impactMetric: 'Increases impulse purchases by up to 34% by short-circuiting deliberate prefrontal calculation.',
    ethicalAlternative: 'Show real inventory expiration dates or remove timers entirely when deadlines are artificial.'
  },
  {
    id: 'scarcity-badge',
    name: 'Manufactured Scarcity & Low-Stock Alerts',
    category: 'scarcity',
    biasExploited: 'Fear of Missing Out (FOMO) & Reactance Theory',
    academicTheory: 'Commodity Theory (Brock 1968) & Cialdini Scarcity',
    description: 'Pill badges declaring "Only 2 items left in stock!" or "42 people are looking at this flight right now".',
    whyItWorks: 'Psychological Reactance Theory (Brehm 1966): When perceived freedom to acquire a good is threatened by scarcity, desire for that good spikes immediately.',
    realWorldExample: 'Airline seat reservation pages that report "Only 1 seat left at this price!" even when 50 economy seats are available in the next fare bucket.',
    impactMetric: 'Reduces cart hesitation and price comparison by creating panic over anticipated regret.',
    ethicalAlternative: 'Only display verified inventory warnings when real warehouse thresholds are critical (<5 units).'
  },
  {
    id: 'decoy-subscription',
    name: 'Asymmetric Pricing Decoy',
    category: 'decoy',
    biasExploited: 'Decoy Effect (Asymmetric Dominance)',
    academicTheory: 'Huber, Payne & Puto (1982)',
    description: 'A middle plan deliberately crafted to look terrible so that the expensive "Pro Annual" plan feels like an irresistible bargain.',
    whyItWorks: 'Consumers struggle to evaluate absolute worth in a vacuum. Adding an inferior option that is dominated by the target option makes the target look like an obvious bargain.',
    realWorldExample: 'SaaS pricing: Monthly at $29/mo, Annual at $299/yr, vs "Decoy Monthly + Add-on" at $35/mo.',
    impactMetric: 'Shifts 70%+ of signups to high-margin annual contracts.',
    ethicalAlternative: 'Present clear, honest feature-to-price comparisons with transparent monthly vs annual cancellation terms.'
  },
  {
    id: 'confirm-shaming',
    name: 'Confirmshaming & Manipulative Opt-Outs',
    category: 'confirm-shaming',
    biasExploited: 'Emotional Guilt & Cognitive Dissonance',
    academicTheory: 'Festinger (1957) Cognitive Dissonance',
    description: 'Wording the opt-out button to induce shame or self-deprecation, e.g. "No thanks, I hate saving money" or "No, I prefer paying full price".',
    whyItWorks: 'Forces cognitive dissonance: declining the offer requires the user to click a statement that insults their own intelligence or financial prudence.',
    realWorldExample: 'Retail newsletter popups with a giant bright discount button vs a tiny faded grey link saying "I don\'t want 20% off".',
    impactMetric: 'Drives newsletter signups by making users feel irrational for declining.',
    ethicalAlternative: 'Use neutral, respectful rejection labels such as "No thanks" or "Maybe later".'
  },
  {
    id: 'prechecked-tips',
    name: 'Pre-Checked Add-Ons & Hidden Defaults',
    category: 'sneaking',
    biasExploited: 'Status Quo Bias & Default Inertia',
    academicTheory: 'Thaler & Sunstein (2008) Choice Architecture',
    description: 'Automatically checking boxes for travel insurance, express packaging, or restaurant tips before the customer reviews their total.',
    whyItWorks: 'Defaults carry an implicit endorsement from the platform. Users assume the checked box is a necessary or standard requirement and suffer status quo inertia.',
    realWorldExample: 'Food delivery apps defaulting the tip slider to 22% or 25% on the checkout screen.',
    impactMetric: 'Over 65% of users fail to uncheck default add-ons due to speed or inattention.',
    ethicalAlternative: 'Require active, deliberate opt-in for all optional purchases and gratuities.'
  },
  {
    id: 'drip-pricing',
    name: 'Drip Pricing & Hidden Mandatory Fees',
    category: 'sneaking',
    biasExploited: 'Sunk Cost Fallacy & Anchoring',
    academicTheory: 'Thaler (1985) Mental Accounting',
    description: 'Advertising a low base price initially, then progressively revealing resort fees, cleaning fees, and service charges at the final payment step.',
    whyItWorks: 'Once a customer has invested 15 minutes selecting options, entering their address, and envisioning ownership (endowment effect), the pain of abandoning the purchase due to added fees feels like a wasted sunk cost.',
    realWorldExample: 'Vacation rental platforms advertising $99/night that turns into $275/night at checkout after $120 cleaning fees and $56 service fees.',
    impactMetric: 'Because the user already spent 20 minutes picking dates, they fall prey to the sunk cost fallacy and complete the payment.',
    ethicalAlternative: 'All-in upfront transparent pricing as mandated by FTC and EU consumer protection regulations.'
  }
];
