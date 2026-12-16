// Page structure only: icons, links, prices, and keys into the dictionaries in
// src/i18n/dictionaries, which hold every visitor-facing string.

export type NavKey = 'aiEngine' | 'platform' | 'howItWorks' | 'pricing' | 'faq' | 'waitlist';

export const navLinks: { key: NavKey; href: string }[] = [
  { key: 'aiEngine', href: '#ai-engine' },
  { key: 'platform', href: '#journey' },
  { key: 'howItWorks', href: '#how-it-works' },
  { key: 'pricing', href: '#pricing' },
  { key: 'faq', href: '#faq' },
  { key: 'waitlist', href: '/waitlist' },
];

// Sent to the API as-is, so these values never change with the language.
export const waitlistPersonaValues = [
  'aspiring_founder',
  'has_idea',
  'business_owner',
  'exploring',
] as const;

export type WaitlistPersonaValue = (typeof waitlistPersonaValues)[number];

export type FeatureStatus = 'available' | 'in-development' | 'planned' | 'prototype';

export type AIEngineStepKey =
  | 'understand'
  | 'prioritize'
  | 'guide'
  | 'execute'
  | 'track'
  | 'improve';

export const aiEngineSteps: {
  key: AIEngineStepKey;
  icon: 'brain' | 'listChecks' | 'compass' | 'zap' | 'activity' | 'refreshCw';
  status: FeatureStatus;
}[] = [
  { key: 'understand', icon: 'brain', status: 'available' },
  { key: 'prioritize', icon: 'listChecks', status: 'available' },
  { key: 'guide', icon: 'compass', status: 'available' },
  { key: 'execute', icon: 'zap', status: 'available' },
  { key: 'track', icon: 'activity', status: 'available' },
  { key: 'improve', icon: 'refreshCw', status: 'in-development' },
];

export type JourneyStageKey = 'discover' | 'run' | 'grow';

export const journeyStages: {
  key: JourneyStageKey;
  // Each status lines up with the stage's items in the dictionary, in order.
  itemStatuses: FeatureStatus[];
}[] = [
  { key: 'discover', itemStatuses: ['available', 'available', 'available'] },
  { key: 'run', itemStatuses: ['available', 'available', 'available'] },
  { key: 'grow', itemStatuses: ['available', 'available', 'planned'] },
];

export const howItWorksIcons = ['userPlus', 'wand2', 'rocket'] as const;

export type PricingPlanKey = 'starter' | 'growth' | 'pro';

export const pricingPlans: { key: PricingPlanKey; price: number; popular: boolean }[] = [
  { key: 'starter', price: 29, popular: false },
  { key: 'growth', price: 79, popular: true },
  { key: 'pro', price: 100, popular: false },
];

export type FooterGroupKey = 'product' | 'company' | 'legal';

export type FooterLinkKey =
  | 'aiEngine'
  | 'aiSuggestionPanel'
  | 'platform'
  | 'pricing'
  | 'howItWorks'
  | 'faq'
  | 'joinWaitlist'
  | 'about'
  | 'blog'
  | 'careers'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'cookies';

export const footerLinkGroups: {
  key: FooterGroupKey;
  links: { key: FooterLinkKey; href: string }[];
}[] = [
  {
    key: 'product',
    links: [
      { key: 'aiEngine', href: '/#ai-engine' },
      { key: 'aiSuggestionPanel', href: '/#ai-suggestions' },
      { key: 'platform', href: '/#journey' },
      { key: 'pricing', href: '/#pricing' },
      { key: 'howItWorks', href: '/#how-it-works' },
      { key: 'faq', href: '/#faq' },
      { key: 'joinWaitlist', href: '/waitlist' },
    ],
  },
  {
    key: 'company',
    links: [
      { key: 'about', href: '#' },
      { key: 'blog', href: '#' },
      { key: 'careers', href: '#' },
      { key: 'contact', href: '#' },
    ],
  },
  {
    key: 'legal',
    links: [
      { key: 'privacy', href: '/privacy' },
      { key: 'terms', href: '/terms' },
      { key: 'cookies', href: '/privacy#cookies' },
    ],
  },
];

export const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61595776550041',
  },
  { label: 'Instagram', href: 'https://www.instagram.com/servixos.official/' },
  { label: 'Twitter', href: 'https://x.com/ServixOS' },
  // { label: 'LinkedIn', href: '#' },
];

export function getHomeStructuredData(description: string, planNames: Record<PricingPlanKey, string>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Servix OS',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description,
    offers: pricingPlans.map((plan) => ({
      '@type': 'Offer',
      name: planNames[plan.key],
      price: plan.price,
      priceCurrency: 'USD',
    })),
  };
}

// Not shown on the site right now (their sections are commented out), so they
// stay English-only until they come back.
export type SuggestionCard = {
  tag: string;
  problem: string;
  whyItMatters: string;
  action: string;
};

export const suggestionCards: SuggestionCard[] = [
  {
    tag: 'Cash flow',
    problem: 'Invoice #1042 is 12 days overdue',
    whyItMatters:
      'This customer typically pays within 5 days. The delay could signal a cash flow issue worth addressing now.',
    action: 'Send a friendly payment reminder with a 3-day grace period.',
  },
  {
    tag: 'Pricing',
    problem: "Your 'Logo Design' service is priced below similar jobs",
    whyItMatters:
      "Comparable jobs you've completed closed higher. You may be leaving money on the table.",
    action: 'Review a suggested price adjustment for this service.',
  },
  {
    tag: 'Customer retention',
    problem: "3 repeat customers haven't booked in 60+ days",
    whyItMatters: 'Customers who go quiet for two months rarely come back without a nudge.',
    action: 'Send a personalized check-in message to each customer.',
  },
];

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Chen',
    role: 'Founder, BrightPath Coaching',
    text: 'Servix OS helped me launch my coaching business in a single afternoon. The AI set up everything-website, invoices, client portal.',
    rating: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'E-Commerce Seller',
    text: 'I used to juggle Shopify, QuickBooks, and three other tools. Now everything is in one place, and the AI suggestions help me make smarter calls about where to spend my time and money.',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Freelance Designer',
    text: 'As a solo freelancer, Servix OS is like having a business partner. It handles contracts, invoicing, and even reminds me to follow up with clients.',
    rating: 5,
  },
  {
    name: 'David Kim',
    role: 'CEO, GrowthStack Agency',
    text: 'We moved our entire team to Servix OS. The online office and AI insights save our team real time every week on the operational work that used to eat our days.',
    rating: 5,
  },
];

