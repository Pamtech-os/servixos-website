// The source dictionary. Every other language must match this shape exactly,
// which TypeScript checks through the Dictionary type.
//
// Rich text: {email} becomes the contact email link, and <tag>text</tag> wraps
// text in an element the page chooses (bold text, a link). Keep both intact
// when translating.

const en = {
  meta: {
    title: 'Servix OS - Start, Run and Grow a Business With AI',
    description:
      'Servix OS is an AI entrepreneurship platform that helps you discover a business idea, start your business, run day-to-day operations, and grow-all through one connected AI engine.',
    ogDescription:
      'Discover a business idea, start your business, and run and grow it-guided by one connected AI engine, even with little to no business experience.',
    twitterDescription:
      'The AI engine that helps you discover, start, run, and grow a business-from your first idea to day-to-day operations.',
    structuredDataDescription:
      'AI entrepreneurship platform that helps you discover a business idea, start, run, and grow a business-all in one place.',
  },
  common: {
    joinWaitlist: 'Join the Waitlist',
    logoAlt: 'Servix OS Logo',
    theme: {
      label: 'Theme',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    toggleMenu: 'Toggle menu',
    scrollToTop: 'Scroll to top',
    language: 'Language',
    status: {
      available: 'Available now',
      'in-development': 'In development',
      planned: 'Planned',
      prototype: 'Prototype preview',
    },
  },
  nav: {
    aiEngine: 'AI Engine',
    platform: 'Platform',
    howItWorks: 'How It Works',
    pricing: 'Pricing',
    faq: 'FAQ',
    waitlist: 'Waitlist',
  },
  hero: {
    badge: 'AI Entrepreneurship Operating System',
    title: 'Start, Run and Grow a Business',
    highlight: 'With AI by Your Side',
    description:
      'Servix OS helps you discover business opportunities, build your business, understand what needs to happen next, and take action-all through one connected AI-powered platform, even if you have little to no business experience.',
    secondaryCta: 'See the AI Engine in Action',
    trust: {
      noExperience: 'No business experience required',
      guided: 'AI-guided every step',
      control: 'You stay in control',
    },
    videoLabel: 'Servix OS onboarding walkthrough',
  },
  aiEngine: {
    badge: 'The Servix OS AI Engine',
    title: 'One AI Engine That Works',
    highlight: 'With You',
    description:
      "Servix OS isn't a pile of business tools with a chatbot bolted on. It's one AI engine built to understand your business, figure out what matters next, and help you act on it.",
    steps: {
      understand: {
        title: 'Understand',
        description:
          'Learns the details of your business-what you sell, who you serve, and how you operate.',
      },
      prioritize: {
        title: 'Prioritize',
        description:
          'Looks at your operations and surfaces what actually needs your attention right now.',
      },
      guide: {
        title: 'Guide',
        description:
          "Recommends the next step in plain language, so you're never stuck wondering what to do.",
      },
      execute: {
        title: 'Execute',
        description:
          'Drafts or prepares the action for you-an invoice follow-up, a contract, a next step-ready for your approval.',
      },
      track: {
        title: 'Track',
        description:
          'Keeps an eye on what happens after action is taken-payments, replies, and results.',
      },
      improve: {
        title: 'Improve',
        description:
          'Learns from outcomes over time to make sharper recommendations the next time around.',
      },
    },
  },
  suggestions: {
    badge: 'AI Suggestion Panel',
    title: 'Suggestions You Can',
    highlight: 'Act On',
    description:
      "AI Insights tell you what's happening in your business. The Suggestion Panel is where Servix OS tells you what to do about it-and helps you do it.",
  },
  journey: {
    badge: 'Your Journey',
    title: 'Built Around How Entrepreneurship',
    highlight: 'Actually Works',
    description:
      "Whether you're still deciding what to build or already running a business, Servix OS meets you at your stage.",
    stages: {
      discover: {
        badge: 'Stage 1',
        title: 'Discover & Start',
        description:
          "Explore business ideas, shape a concept, and set up your foundations-even if you're starting from zero.",
        items: [
          {
            title: 'AI Business Discovery',
            description:
              'Explore ideas and opportunities based on your interests, skills, and what the market is asking for.',
          },
          {
            title: 'Guided Business Setup',
            description:
              'Answer a few questions and get a working business foundation-structure, basics, and a plan to follow.',
          },
          {
            title: 'AI Website Builder',
            description: 'Launch a professional, ready-to-go website without writing code.',
          },
        ],
      },
      run: {
        badge: 'Stage 2',
        title: 'Run',
        description:
          'Keep operations, customers, jobs, invoices, and contracts connected in one workspace-with daily AI guidance.',
        items: [
          {
            title: 'Online Office',
            description: 'Manage jobs, customers, and day-to-day operations from a single workspace.',
          },
          {
            title: 'Invoicing & Contracts',
            description: 'Create and send professional invoices and contracts in minutes.',
          },
          {
            title: 'Client & Team Management',
            description:
              'Track customers, collaborate with your team, and stay organized as you grow.',
          },
        ],
      },
      grow: {
        badge: 'Stage 3',
        title: 'Grow',
        description:
          'Spot opportunities, sharpen performance, attract more customers, and make better decisions-with AI pointing the way.',
        items: [
          {
            title: 'AI Insights & Suggestions',
            description: 'Understand how your business is doing and get recommended next steps.',
          },
          {
            title: 'AI Pricing & Contract Assistance',
            description: 'Get help pricing jobs and generating contracts that protect you.',
          },
          {
            title: 'Ads Manager',
            description: 'Plan and manage customer-acquisition campaigns from inside Servix OS.',
          },
        ],
      },
    },
  },
  aiDemo: {
    badge: 'See It In Action',
    title: 'From Insight to Action-',
    highlight: 'Not Just Advice',
    description:
      "Here's how the Servix OS AI engine is designed to support a real situation: an overdue invoice.",
    steps: [
      { title: 'Identify', description: 'Servix OS notices an invoice is overdue.' },
      {
        title: 'Explain',
        description:
          "It explains why it matters-cash flow impact, how late it is, and the customer's history.",
      },
      {
        title: 'Prepare',
        description: 'It drafts a friendly follow-up message to the customer, ready to send.',
      },
      {
        title: 'Approve',
        description:
          "You review it, make any edits, and approve it-you're always the one in control.",
      },
      {
        title: 'Track',
        description: 'Once sent, Servix OS tracks whether the customer responded or paid.',
      },
    ],
    note: 'This walkthrough reflects how Servix OS is designed to work today. You can always edit, approve, or ignore any AI suggestion or draft.',
  },
  beginner: {
    badge: 'No Experience Needed',
    title: 'You Don’t Need To Be a Business Expert',
    highlight: 'To Start',
    description:
      "Most people who want to become entrepreneurs aren't stuck because they lack ambition. They're stuck because they don't know what to do next.",
    frictionTitle: 'Sound familiar?',
    frictionPoints: [
      "I don't know what business to start",
      "I don't know where to begin",
      "I'm afraid of making a costly mistake",
      "I don't know what to do next, day to day",
    ],
    controlTitle: 'You stay in control',
    controlText:
      'Servix OS gives you structure and guidance at every step-from choosing a direction to running daily operations-while you stay fully in control of every decision.',
  },
  howItWorks: {
    badge: 'How It Works',
    title: 'Getting Started Is',
    highlight: 'Simple',
    description: 'From first step to daily operations-with Servix OS guiding the way.',
    steps: [
      {
        title: 'Tell Servix OS About You',
        description:
          'Create your account in seconds and share a bit about yourself or your business idea-no jargon required.',
      },
      {
        title: 'Get Your Plan & Setup',
        description:
          'Servix OS helps shape a plan and sets up your foundation-website, documents, and workflows-ready for you to review.',
      },
      {
        title: 'Run and Grow With Guidance',
        description:
          'Go live and keep going. Every day, your AI engine highlights what matters and helps you act on it.',
      },
    ],
  },
  pricing: {
    badge: 'Pricing',
    title: 'Simple, Transparent',
    highlight: 'Pricing',
    description: 'Start free. Scale as you grow. No hidden fees.',
    monthly: 'Monthly',
    yearly: 'Yearly',
    saveAnnual: 'Save {percent}% with annual billing',
    perMonth: 'month',
    perYear: 'year',
    annualDiscount: '{percent}% off annual plan',
    mostPopular: 'Most Popular',
    aiCreditsNote:
      'Unused AI credits roll over to the next month. Need more? Top up anytime from $10 for 500 credits.',
    plans: {
      starter: {
        name: 'Starter',
        description:
          'Launch with the essentials-guided business setup, job tracking, invoicing, and client management with built-in AI assistance.',
        features: [
          'AI Business Setup',
          '300 AI credits / month',
          'Jobs Management (up to 10)',
          'Invoicing (up to 10)',
          'Client Management (up to 10)',
          'AI Insights',
          'AI Suggestions (up to 5)',
          'Team Members (1)',
          'Support Center',
        ],
      },
      growth: {
        name: 'Growth',
        description:
          'Built for growing teams-unlock more automation, smarter pricing and contracts, and higher limits to run more jobs and invoices.',
        features: [
          'Everything in Starter +',
          '1,200 AI credits / month',
          'AI Suggestions (up to 50)',
          'AI Pricing Assistant',
          'AI Contract Generator',
          'AI Advisor',
          'Jobs Management (up to 50)',
          'Invoicing (up to 50)',
          'Client Management (up to 50)',
          'Team Members (up to 10)',
        ],
      },
      pro: {
        name: 'Pro',
        description:
          'For scale and operations-unlimited usage, advanced AI support, and streamlined workflows built for high-volume teams.',
        features: [
          'Everything in Growth +',
          '2,500 AI credits / month',
          'AI Suggestions (unlimited)',
          'Jobs Management (unlimited)',
          'Invoicing (unlimited)',
          'Client Management (unlimited)',
          'Team Members (unlimited)',
        ],
      },
    },
  },
  waitlist: {
    metaTitle: 'Join the Waitlist',
    metaDescription:
      'Be among the first to experience Servix OS, the AI Entrepreneurship Operating System that helps you discover, start, run, and grow a business. Sign up for early-access updates.',
    ogTitle: 'Join the Servix OS Waitlist',
    ogDescription:
      'Your business journey starts here. Sign up for early access to Servix OS and launch updates.',
    badge: 'Early Access Waitlist',
    title: 'Your Business Journey',
    highlight: 'Starts Here.',
    description:
      "You don't need to know everything about business to start one. Servix OS is building a smarter way to discover, start, run, and grow a business with AI by your side.",
    perks: [
      'Early access before public launch',
      'Launch updates and product previews',
      'Help shape what we build next',
    ],
    formTitle: 'Join the Waitlist',
    formDescription:
      'Be among the first to experience Servix OS. Sign up for early-access updates.',
    firstName: 'First name',
    firstNamePlaceholder: 'e.g. Amara',
    email: 'Email address',
    emailPlaceholder: 'you@example.com',
    persona: 'What best describes you?',
    personaPlaceholder: 'Select an option',
    personas: {
      aspiring_founder: "I want to start a business but don't know what to start.",
      has_idea: 'I have a business idea and want to get started.',
      business_owner: 'I already run a business.',
      exploring: "I'm interested in exploring Servix OS.",
    },
    submitting: 'Joining…',
    consent:
      'By joining the waitlist, you agree to our <terms>Terms of Service</terms> and to receive emails from Servix OS about our launch and early-access updates. You can unsubscribe at any time. See our <privacy>Privacy Policy</privacy>.',
    welcome: 'Welcome aboard',
    alreadyIn: 'Good news, you’re already in',
    successText:
      "You're on the list! We'll keep you updated on ServixOS and let you know when early access becomes available.",
    alreadyText:
      "This email is already on the Servix OS waitlist, so there's nothing more to do. We'll let you know when early access becomes available.",
    signUpAnother: 'Sign up someone else',
    errors: {
      firstNameRequired: 'First name is required',
      firstNameTooLong: 'First name must be at most {max} characters',
      emailRequired: 'Email address is required',
      emailTooLong: 'Email address must be at most {max} characters',
      emailInvalid: 'Please enter a valid email address',
      personaRequired: 'Please tell us what best describes you',
      generic: "We couldn't add you to the waitlist right now. Please try again in a moment.",
      rateLimit: 'Too many attempts. Please wait a minute and try again.',
    },
  },
  faq: {
    badge: 'FAQ',
    title: 'Frequently Asked',
    highlight: 'Questions',
    items: [
      {
        q: 'What is Servix OS?',
        a: 'Servix OS is an AI entrepreneurship platform. Whether you already run a business or are still deciding what to build, it helps you discover opportunities, start your business, run day-to-day operations, and grow-all with one connected AI engine guiding you along the way.',
      },
      {
        q: "I don't know what business to start-can Servix OS still help?",
        a: "Yes. Servix OS is designed to help you explore ideas and opportunities before you've decided what to build, not just run a business you already have.",
      },
      {
        q: 'How is this different from Shopify or Amazon?',
        a: 'Unlike Shopify (which helps you build a store) or Amazon (which helps you sell products), Servix OS helps you run the entire business with AI support-from discovering an idea to daily operations and decision-making.',
      },
      {
        q: 'Who is this for?',
        a: 'People who want to become entrepreneurs but don’t know where to start, as well as existing service business owners, e-commerce sellers, freelancers, and small teams who want to save time.',
      },
      {
        q: 'Do I need business experience to use this?',
        a: 'No. Servix OS is designed so that anyone can start and run a business, even with little to no prior experience.',
      },
      {
        q: 'What does the AI engine actually do?',
        a: 'Your AI engine understands your business, prioritizes what needs attention, guides you on next steps, helps prepare actions like follow-ups or contracts, tracks the results, and is continually being improved to learn from outcomes over time.',
      },
      {
        q: 'Is the AI running my business completely?',
        a: 'No. You are always in control. The AI acts like a guide or advisor, helping you make smarter and faster decisions.',
      },
      {
        q: "Can I override the AI's decisions?",
        a: 'Yes. You can edit, approve, or ignore any AI suggestion or draft at any time.',
      },
      {
        q: 'Can I start an online store on this platform?',
        a: "Yes. You can create and manage an online store similar to what you'd build on Shopify, but with AI assistance built in.",
      },
      {
        q: 'Does it help me find products to sell?',
        a: 'Yes. Servix OS can suggest product ideas, trends, and opportunities to help you get started faster.',
      },
      {
        q: 'Does it handle orders and customers?',
        a: 'Yes. You can manage orders, track sales, and communicate with customers-all from one dashboard.',
      },
      {
        q: 'Can I run a service business too?',
        a: 'Yes. You can manage bookings, clients, team members, and projects inside your online office.',
      },
      {
        q: 'Can my team use this platform?',
        a: 'Yes. You can add team members, assign roles, and collaborate within your business workspace.',
      },
      {
        q: 'How much does it cost?',
        a: 'We offer flexible subscription plans based on your needs, with options for individuals, growing businesses, and teams.',
      },
      {
        q: 'Is there a free trial?',
        a: 'Yes. You can try Servix OS before committing to a paid plan.',
      },
      {
        q: 'Will my business data be secure?',
        a: 'Servix OS will use industry-standard security practices to keep your data safe.',
      },
      {
        q: 'Will I own my business and data?',
        a: 'Yes. You will fully own your business, customers, and data at all times.',
      },
      {
        q: 'How do I get started?',
        a: 'Join the waitlist today. Once early access opens, you will be able to sign up and follow the guided setup, and Servix OS will help you shape and launch your business step by step.',
      },
      {
        q: 'What makes Servix OS unique?',
        a: 'Most platforms give you tools. Servix OS gives you a single AI engine that understands your business and helps you run it-from your first idea to day-to-day growth.',
      },
    ],
  },
  footer: {
    tagline:
      'The AI-powered platform that helps you start, run, and grow your business-all in one place.',
    groups: {
      product: 'Product',
      company: 'Company',
      legal: 'Legal',
    },
    links: {
      aiEngine: 'AI Engine',
      aiSuggestionPanel: 'AI Suggestion Panel',
      platform: 'Platform',
      pricing: 'Pricing',
      howItWorks: 'How It Works',
      faq: 'FAQ',
      joinWaitlist: 'Join the Waitlist',
      about: 'About',
      blog: 'Blog',
      careers: 'Careers',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      cookies: 'Cookie Policy',
    },
    copyright: '© {year} Servix OS. All rights reserved.',
    cookieSettings: 'Cookie Settings',
  },
  cookieConsent: {
    label: 'Cookie consent',
    text: "<b>We value your privacy.</b> We use essential storage to keep our site working, such as remembering your theme, language, and cookie preferences. With your permission, we'd also like to use cookies and the Meta Pixel to measure how our advertising performs, which shares information about your visit with Meta. Click Accept to allow this, or Decline to continue without it. You can change your choice at any time from the footer.",
    learnMore: 'Learn more',
    decline: 'Decline',
    accept: 'Accept',
  },
  unsubscribe: {
    metaTitle: 'Unsubscribe',
    metaDescription: 'Unsubscribe from Servix OS waitlist emails.',
    noTokenTitle: 'Use the link in your email',
    noTokenText:
      "To unsubscribe, select the unsubscribe link in any email from Servix OS, or email {email} and we'll remove you.",
    successTitle: "You're unsubscribed",
    successText:
      "We've removed your details from the waitlist and won't send you any more waitlist emails.",
    title: 'Unsubscribe from Servix OS?',
    text: 'This removes your details from the waitlist and stops our waitlist emails. You can join again at any time.',
    errorSuffix: "You can also email {email} and we'll remove you.",
    button: 'Unsubscribe',
    submitting: 'Unsubscribing…',
    errors: {
      generic: "We couldn't unsubscribe you right now. Please try again in a moment.",
      rateLimit: 'Too many attempts. Please wait a minute and try again.',
    },
  },
  notFound: {
    label: 'Error 404',
    title: 'This Page Took a',
    highlight: 'Wrong Turn',
    text: "The page you are looking for does not exist or may have been moved. Let's get you back to something useful.",
    home: 'Back to Home',
    explore: 'Explore Features',
  },
  legal: {
    lastUpdated: 'Last updated: {date}',
    // Shown on translated legal pages only.
    translationNotice:
      'This translation is provided for convenience. If it differs from the English version, the English version applies.',
  },
  privacy: {
    metaTitle: 'Privacy & Cookie Policy',
    metaDescription:
      'How Servix OS collects, uses, and shares personal data, including waitlist signups, cookies, and the Meta Pixel.',
    title: 'Privacy & Cookie Policy',
    intro:
      'This policy explains what personal data Servix OS ("we"), a company registered in Nova Scotia, Canada, collects through this website, why we collect it, and the choices you have. For any privacy question or request, email {email}.',
    collect: {
      title: 'What we collect',
      items: [
        '<b>Waitlist details:</b> your first name, email address, and the description you choose for yourself when you join the waitlist.',
        '<b>Technical data:</b> your IP address, which our systems use to deliver the site and limit repeated signup attempts, and basic browser information sent with each request.',
        '<b>Advertising data, if you accept cookies:</b> the pages you visit, whether you joined the waitlist, your IP address, browser details, and cookie identifiers, collected by the Meta Pixel.',
      ],
    },
    use: {
      title: 'How we use it',
      items: [
        'To send you launch and early-access updates, based on the consent you give when you join the waitlist. You can unsubscribe at any time using the link in our emails.',
        'To run and protect the website, including preventing abuse, based on our legitimate interest in keeping it working and secure.',
        'To measure how our Meta ads perform, only if you accept cookies.',
      ],
    },
    share: {
      title: 'Who we share it with',
      items: [
        "<b>Meta Platforms</b> receives the advertising data above if you accept cookies. Meta handles it under its own <metaPolicy>privacy policy</metaPolicy>. We don't send your name or email address to Meta through this website.",
        '<b>Service providers</b> that host this website and our systems, or send our email, process data on our behalf.',
        'Authorities or advisers, where the law requires it or to protect our rights.',
      ],
      transfers:
        'These companies may process data in countries other than your own, including the United States, where it may be subject to local laws and government access.',
    },
    retention: {
      title: 'How long we keep it',
      text: 'We keep waitlist details until you unsubscribe or ask us to delete them, or until we no longer need them for the waitlist and launch updates.',
    },
    cookies: {
      title: 'Cookies and similar technologies',
      text: 'The Meta Pixel and its cookies stay off unless you accept them in the cookie banner. To change your choice at any time, select <b>Cookie Settings</b> in the footer of any page. Doing so stops the pixel and clears its cookies.',
      columns: {
        name: 'Name',
        type: 'Type',
        purpose: 'Purpose',
        duration: 'Duration',
        used: 'Used',
      },
      rows: {
        meta: {
          type: 'Meta advertising cookies',
          purpose: 'Measure ad performance and recognize visits from Meta ads.',
          duration: 'About 90 days, renewed on each visit',
          used: 'Only if you accept',
        },
        consent: {
          type: 'Browser storage',
          purpose: 'Remembers whether you accepted or declined cookies.',
          duration: 'Until you clear it or change your choice',
          used: 'Always, once you choose',
        },
        theme: {
          type: 'Browser storage',
          purpose: 'Remembers your light or dark mode preference.',
          duration: 'Until you clear it',
          used: 'Only if you switch theme',
        },
        locale: {
          type: 'Essential cookie',
          purpose: 'Remembers the language you chose for this website.',
          duration: '1 year',
          used: 'Only if you change language',
        },
      },
    },
    rights: {
      title: 'Your rights',
      text: 'Depending on where you live, you may have the right to access, correct, delete, or receive a copy of your personal data, to object to or restrict how we use it, and to withdraw consent at any time. To make a request, email {email}. You may also be able to complain to a regulator, such as the Office of the Privacy Commissioner of Canada or your local data protection authority.',
    },
    changes: {
      title: 'Changes to this policy',
      text: "If this policy changes, we'll update it on this page and change the date at the top.",
    },
    contact: {
      title: 'Contact',
      text: 'Questions or requests about this policy can be sent to {email}.',
    },
  },
  terms: {
    metaTitle: 'Terms of Service',
    metaDescription:
      'The terms that apply when you use the Servix OS website or join the Servix OS waitlist.',
    title: 'Terms of Service',
    intro:
      'These terms apply when you use this website or join the waitlist for Servix OS. Servix OS ("we"), a company registered in Nova Scotia, Canada, operates this website. By using the website or joining the waitlist, you agree to these terms. If you don\'t agree, please don\'t use the website.',
    preLaunch: {
      title: 'Pre-launch product',
      paragraphs: [
        "Servix OS is not yet generally available. Features, plans, prices, free trials, and timelines described on this website show what we plan to offer and may change before launch. Nothing on this website is an offer you can accept, and you can't buy a subscription here.",
        "Using the Servix OS product will be covered by separate terms, which we'll provide before you start using it.",
      ],
    },
    waitlist: {
      title: 'The waitlist',
      paragraphs: [
        "The details you give us when you join the waitlist must be accurate. Joining is free. It doesn't guarantee early access, a place in any program, or any particular price, and it doesn't oblige you to buy anything.",
        'You can leave at any time using the unsubscribe link in our emails or by emailing {email}. We may remove signups that are false or abusive, and we may change or end the waitlist.',
        'Our <privacy>Privacy & Cookie Policy</privacy> explains how we handle your personal data.',
      ],
    },
    usingSite: {
      title: 'Using this website',
      intro: 'You agree not to:',
      items: [
        "break any law or anyone else's rights while using the website;",
        "submit someone else's details without their permission;",
        'interfere with the website, its security, or its signup limits; or',
        'send automated signups or scrape the website in a way that harms it.',
      ],
    },
    content: {
      title: 'Our content',
      text: 'The Servix OS name, logo, and the content of this website belong to us or our licensors. You may view and share pages for personal or internal business purposes, but you may not copy, sell, or reuse our content or branding without our written permission.',
    },
    advice: {
      title: 'No professional advice',
      text: "Information on this website is general and isn't legal, financial, tax, or other professional advice. We don't promise that any business idea, income, or result described here will be achieved.",
    },
    otherSites: {
      title: 'Other websites',
      text: "This website may link to services we don't control. We aren't responsible for their content or practices.",
    },
    liability: {
      title: 'Disclaimer and liability',
      paragraphs: [
        'We provide this website "as is" and "as available". To the extent the law allows, we make no promises that it will be uninterrupted, error-free, or accurate at all times, and we aren\'t liable for indirect or consequential loss arising from your use of the website or the waitlist.',
        "Nothing in these terms limits liability that can't legally be limited, or affects rights you have under consumer law that can't be waived.",
      ],
    },
    law: {
      title: 'Governing law',
      text: "These terms are governed by the laws of the Province of Nova Scotia and the federal laws of Canada that apply there, and disputes will be handled by the courts of Nova Scotia. If you live elsewhere, this doesn't remove any consumer rights or right to bring a claim that your local law gives you and that can't be waived.",
    },
    changes: {
      title: 'Changes to these terms',
      text: "If these terms change, we'll update them on this page and change the date at the top. Continuing to use the website after that means you accept the updated terms.",
    },
    contact: {
      title: 'Contact',
      text: 'Questions about these terms can be sent to {email}.',
    },
  },
};

export type Dictionary = typeof en;

// Sections only server components read. Left out of what the browser receives,
// so every page doesn't carry the full legal text.
export const serverOnlySections = ['meta', 'privacy', 'terms', 'legal', 'notFound'] as const;

export type ClientDictionary = Omit<Dictionary, (typeof serverOnlySections)[number]>;

export default en;
