import {
  PresetCategory,
  PricingInputs,
  QuoteDocument,
  QuoteTierDefinition,
  RatePreset,
} from "@/types/pricing";

export const PRESET_CATEGORIES: PresetCategory[] = [
  "Engineering & Dev",
  "Design & Creative",
  "Marketing & Growth",
  "Consulting & Advisory",
  "Operations & Trades",
];

function makeTiers(
  basicDeliv: string[],
  stdDeliv: string[],
  premDeliv: string[],
  turnBasic: string,
  turnStd: string,
  turnPrem: string
): [QuoteTierDefinition, QuoteTierDefinition, QuoteTierDefinition] {
  return [
    {
      id: "basic",
      name: "Core Scope",
      tagline: "Essential launch deliverables",
      deliverables: basicDeliv,
      turnaroundLabel: turnBasic,
      revisionsLabel: "1 revision round",
    },
    {
      id: "standard",
      name: "Recommended Studio",
      tagline: "Full strategy, QA & polish",
      deliverables: stdDeliv,
      turnaroundLabel: turnStd,
      revisionsLabel: "2 revision rounds",
      recommended: true,
    },
    {
      id: "premium",
      name: "Priority Partner",
      tagline: "Accelerated delivery + extended support",
      deliverables: premDeliv,
      turnaroundLabel: turnPrem,
      revisionsLabel: "3 revision rounds",
    },
  ];
}

function makeInputs(
  hours: number,
  hourly: number,
  complexity: PricingInputs["complexity"] = "moderate",
  expenses = 0
): PricingInputs {
  return {
    estimatedHours: hours,
    hourlyBaseline: hourly,
    complexity,
    adminBufferPercent: 18,
    directExpenses: expenses,
    desiredMarginPercent: 25,
    valueMultiplier: 1.15,
  };
}

export const RATE_PRESETS: RatePreset[] = [
  // 1-5 FREE PRESETS
  {
    slug: "website-design-pricing",
    title: "Website Design & Development Pricing Calculator & Quote Guide",
    shortName: "Website Design & Build",
    category: "Engineering & Dev",
    isProPreset: false,
    metaTitle: "Website Design & Development Pricing Calculator (3-Tier Quote)",
    metaDescription:
      "Stop quoting $300 for websites. Calculate true hours, revision buffers, complexity, and margin into Basic, Standard, and Premium quote packages.",
    heroSummary:
      "Built for freelance web designers and dev studios pricing 5–10 page custom sites without forgetting QA, responsive polish, and revision time.",
    usMarketRange: "$2,800 – $12,500",
    scopeCraftSlug: "web-development-sow",
    defaultInputs: makeInputs(28, 95, "moderate", 100),
    projectTitle: "Custom Marketing Website Redesign & Launch",
    summary:
      "Responsive 6-page web build with conversion-focused layout, CMS setup, technical SEO baseline, and cross-browser QA.",
    underpricingTraps: [
      "Quoting only coding hours while ignoring 8+ hours of discovery calls, Figma tweaks, and DNS cutover.",
      "Offering a single flat price instead of 3 anchored options.",
      "Absorbing stock assets, font licenses, and extra mobile breakpoints out of pocket.",
    ],
    tiers: makeTiers(
      ["Up to 4 core responsive pages", "Basic contact form & SSL setup", "Staging link preview"],
      ["Up to 8 responsive pages + CMS", "Technical SEO & Analytics setup", "14-day post-launch bug warranty"],
      ["Everything in Studio + priority sprint", "Copy polish & speed optimization", "30-day optimization & training"]
      , "3 weeks", "4 weeks", "2.5 weeks"
    ),
    faqs: [
      {
        question: "Why do freelancers underprice website builds?",
        answer: "Most solo designers multiply coding hours by an hourly rate and forget client calls, revisions, browser QA, and self-employment tax buffers—often undercharging by 35% to 50%.",
      },
      {
        question: "Why present Basic, Standard, and Premium packages?",
        answer: "Three options shift the client's question from 'yes or no' to 'which package fits us best', typically lifting average deal size by 25–40%.",
      },
      {
        question: "What comes after the client picks a pricing option?",
        answer: "Lock the chosen option into a watertight Statement of Work with explicit exclusions and deposit milestones before starting work.",
      },
    ],
  },
  {
    slug: "shopify-store-build-pricing",
    title: "Shopify Store Build Pricing Calculator & Quote Template",
    shortName: "Shopify Store Build",
    category: "Engineering & Dev",
    isProPreset: false,
    metaTitle: "Shopify Store Build Pricing Calculator & 3-Tier Quote",
    metaDescription:
      "Price Shopify OS 2.0 store builds profitably across theme setup, SKU imports, pixel tracking, and CRO polish.",
    heroSummary:
      "Prevents merchants from getting a full ecommerce storefront, pixel setup, and 100-SKU migration for a bargain-bin hourly rate.",
    usMarketRange: "$3,500 – $16,000",
    scopeCraftSlug: "shopify-store-build-sow",
    defaultInputs: makeInputs(36, 110, "moderate", 0),
    projectTitle: "Shopify OS 2.0 Storefront Build & Conversion Setup",
    summary:
      "Full Shopify store setup including custom homepage/PDP sections, catalog import, shipping/tax rules, and Meta/GA4 pixel tracking.",
    underpricingTraps: [
      "Underestimating messy product CSV cleanup and variant image mapping.",
      "Debugging third-party Shopify apps without charging integration buffer.",
      "Forgetting to separate theme license cost from agency labor.",
    ],
    tiers: makeTiers(
      ["Theme setup + up to 20 SKUs", "Payments & US shipping zones", "Mobile responsiveness QA"],
      ["Custom PDP trust blocks + 50 SKUs", "Meta & GA4 conversion pixel QA", "Cart drawer upsell setup"],
      ["Up to 150 SKUs + bundle app setup", "Klaviyo welcome flow integration", "30-day CRO launch support"],
      "2.5 weeks", "3.5 weeks", "3 weeks"
    ),
    faqs: [
      { question: "How much should a freelance Shopify store build cost?", answer: "US freelancers typically price clean OS 2.0 storefront builds between $3,500 and $12,000 depending on SKU count and custom sections." },
      { question: "Should the Shopify theme fee be included in the quote?", answer: "Note theme licenses ($300–$400) as a direct client purchase or add them cleanly under direct expenses." },
      { question: "How do I protect SKU limits after quoting?", answer: "Send the approved option directly into ScopeCraft's Shopify SOW template to cap SKU imports explicitly." },
    ],
  },
  {
    slug: "logo-brand-identity-pricing",
    title: "Logo & Brand Identity Pricing Calculator & Quote Guide",
    shortName: "Brand Identity Suite",
    category: "Design & Creative",
    isProPreset: false,
    metaTitle: "Logo & Brand Identity Pricing Calculator (3-Tier Quote)",
    metaDescription:
      "Stop charging $150 for logos. Price visual directions, vector logo suites, typography systems, and brand guidelines properly.",
    heroSummary:
      "Anchors creative value around full business identity systems instead of selling 'just a logo file'.",
    usMarketRange: "$1,800 – $14,000",
    scopeCraftSlug: "brand-identity-design-sow",
    defaultInputs: makeInputs(26, 105, "moderate", 0),
    projectTitle: "Visual Brand Identity & Guidelines Package",
    summary:
      "Brand discovery, 2 visual directions, primary/secondary vector logo marks, color/type palette, and PDF usage manual.",
    underpricingTraps: [
      "Pricing logo design as a 3-hour Illustrator task instead of commercial IP.",
      "Allowing 5+ concept rounds with no complexity multiplier.",
      "Forgetting brand guidelines PDF formatting and social templates.",
    ],
    tiers: makeTiers(
      ["1 visual direction + primary logo", "Color & font pairing sheet", "SVG/PNG export pack"],
      ["2 concept directions + full logo suite", "20-page Brand Guidelines PDF", "Social avatar & banner templates"],
      ["Full suite + collateral templates", "Pitch deck / packaging starter kit", "Priority 10-day turnaround"],
      "2 weeks", "3.5 weeks", "2 weeks"
    ),
    faqs: [
      { question: "Why shouldn't designers quote logos by the hour?", answer: "Hourly pricing punishes experienced designers for working fast. Value-based 3-tier packages reward business impact." },
      { question: "What differentiates Basic from Standard in brand quotes?", answer: "Basic delivers the core mark; Standard adds multiple concept directions and a formal Brand Guidelines manual." },
      { question: "Are commercial font licenses included?", answer: "Exclude paid font licenses from creative labor and clarify client ownership upfront." },
    ],
  },
  {
    slug: "seo-retainer-pricing",
    title: "SEO Retainer Pricing Calculator & Agency Quote Template",
    shortName: "SEO Monthly Retainer",
    category: "Marketing & Growth",
    isProPreset: false,
    metaTitle: "SEO Retainer Pricing Calculator & Monthly Agency Quote",
    metaDescription:
      "Calculate profitable monthly SEO retainers factoring technical audits, content briefs, link outreach, and client reporting.",
    heroSummary:
      "Eliminates underpriced $500/mo SEO retainers that lose money once content briefs and Search Console reporting kick in.",
    usMarketRange: "$1,500 – $6,500 / mo",
    scopeCraftSlug: "seo-retainer-sow",
    defaultInputs: makeInputs(20, 110, "standard", 150),
    projectTitle: "Organic Search & Technical SEO Monthly Retainer",
    summary:
      "Monthly technical crawl audits, commercial-intent content optimization, internal linking roadmap, and GA4 attribution readout.",
    underpricingTraps: [
      "Eating $150–$300/mo in Ahrefs/Semrush/Screaming Frog software costs.",
      "Forgetting editorial QA time on AI or freelance writer drafts.",
      "Underestimating monthly executive call & reporting prep.",
    ],
    tiers: makeTiers(
      ["Monthly technical crawl + tickets", "2 optimized content briefs", "Monthly Search Console summary"],
      ["Technical fixes + 4 briefs/articles", "Internal link & schema optimization", "Bi-weekly strategy call + GA4 deck"],
      ["8 briefs/articles + digital PR", "CRO landing page optimization", "Dedicated Slack + weekly sync"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "What is a healthy monthly margin on SEO retainers?", answer: "Top US boutique SEO agencies target 25–40% net margin after tool costs, writers, and strategist hours." },
      { question: "Should SEO tools be included in direct expenses?", answer: "Yes—allocate $100–$250/mo of your SEO tool stack into direct expenses per client retainer." },
      { question: "How do I lock monthly SEO deliverables cleanly?", answer: "Use ScopeCraft's SEO Retainer SOW template to define exact monthly article quotas and ranking disclaimers." },
    ],
  },
  {
    slug: "ui-ux-product-design-pricing",
    title: "UI/UX Product Design Pricing Calculator & Figma Quote",
    shortName: "UI/UX Product Design",
    category: "Design & Creative",
    isProPreset: false,
    metaTitle: "UI/UX Product Design Pricing Calculator & 3-Tier Quote",
    metaDescription:
      "Price SaaS dashboards, wireframes, responsive Figma prototypes, and engineering handoff cleanly.",
    heroSummary:
      "Prevents solo product designers from quoting complex multi-role SaaS apps at static landing-page prices.",
    usMarketRange: "$4,000 – $22,000",
    scopeCraftSlug: "ui-ux-design-sow",
    defaultInputs: makeInputs(42, 115, "high", 0),
    projectTitle: "SaaS Web App UI/UX Redesign & Figma Design System",
    summary:
      "User flow wireframing, responsive high-fidelity UI design across core screens, interactive prototype, and annotated dev handoff.",
    underpricingTraps: [
      "Ignoring empty states, error modals, and mobile breakpoints in screen estimates.",
      "Multi-stakeholder feedback extending project duration by 2x.",
      "Building reusable Figma auto-layout tokens without pricing system setup.",
    ],
    tiers: makeTiers(
      ["Up to 10 core desktop screens", "Clickable Figma prototype", "Basic style sheet"],
      ["18 desktop + mobile screens", "Full Figma auto-layout system", "Annotated dev handoff Loom"],
      ["Up to 30 screens + edge states", "User-testing synthesis (5 sessions)", "Priority engineering QA pairing"],
      "3 weeks", "4.5 weeks", "3.5 weeks"
    ),
    faqs: [
      { question: "How do UI/UX designers price complex SaaS apps?", answer: "Factor 'High' complexity (1.45x) when multiple user roles, permissions, or data tables are involved." },
      { question: "Should mobile responsive views be priced separately?", answer: "Include key mobile frames in Standard/Premium and keep Basic strictly desktop or core views." },
      { question: "How do I cap Figma screen creep?", answer: "Handoff the approved quote to ScopeCraft's UI/UX SOW to lock exact screen counts." },
    ],
  },
  // 6-30 PRO PRESETS (25 additional US verticals = 30 total)
  {
    slug: "webflow-development-pricing",
    title: "Webflow Development Pricing Calculator & Quote Guide",
    shortName: "Webflow Dev Build",
    category: "Engineering & Dev",
    isProPreset: true,
    metaTitle: "Webflow Development Pricing Calculator (3-Tier Quote)",
    metaDescription: "Price Client-First Webflow builds, CMS collections, and custom interactions profitably.",
    heroSummary: "Factors Client-First architecture, CMS migration, and tablet/mobile breakpoint polish into clear 3-tier quotes.",
    usMarketRange: "$3,000 – $15,000",
    scopeCraftSlug: "webflow-development-sow",
    defaultInputs: makeInputs(30, 105, "moderate", 0),
    projectTitle: "Webflow Client-First Site & CMS Implementation",
    summary: "Pixel-accurate Figma-to-Webflow build using Client-First naming, dynamic CMS templates, and speed QA.",
    underpricingTraps: [
      "Fixing missing mobile breakpoints inside incomplete client Figma files.",
      "Underpricing custom GSAP or Finsweet filter setups.",
      "Spending days migrating legacy blog redirects for free.",
    ],
    tiers: makeTiers(
      ["Up to 5 static pages", "Client-First class hygiene", "Basic form & SEO meta"],
      ["Up to 10 pages + 3 CMS collections", "Native interactions & 301 map", "Speed & accessibility QA"],
      ["Unlimited core templates + filters", "HubSpot/CRM webhook integration", "30-day team training & support"],
      "2 weeks", "3.5 weeks", "3 weeks"
    ),
    faqs: [
      { question: "How much do Webflow agencies charge per build?", answer: "US Webflow studios commonly charge $3,500–$12,000 for custom marketing sites with CMS." },
      { question: "Does Webflow development include Figma design?", answer: "No—specify cleanly whether design is already provided or priced in Standard/Premium." },
      { question: "How do I handle Webflow hosting fees?", answer: "Keep Webflow Workspace/Site plans outside development labor." },
    ],
  },
  {
    slug: "mobile-app-mvp-pricing",
    title: "Mobile App MVP Pricing Calculator (iOS & Android)",
    shortName: "Mobile App MVP",
    category: "Engineering & Dev",
    isProPreset: true,
    metaTitle: "Mobile App MVP Pricing Calculator & Quote Builder",
    metaDescription: "Price React Native iOS/Android MVPs, auth flows, push notifications, and App Store submission cleanly.",
    heroSummary: "Prevents indie devs from underquoting App Store compliance, push setup, and multi-device QA.",
    usMarketRange: "$12,000 – $55,000",
    scopeCraftSlug: "mobile-app-development-sow",
    defaultInputs: makeInputs(95, 130, "high", 150),
    projectTitle: "Cross-Platform iOS & Android Mobile MVP",
    summary: "React Native mobile app with user authentication, API integration, push notifications, and TestFlight/Play Store build.",
    underpricingTraps: [
      "Ignoring Apple App Store / Google Play review cycles and metadata prep.",
      "Unscoped offline caching or push-notification token edge cases.",
      "Testing only on simulator instead of physical iOS/Android devices.",
    ],
    tiers: makeTiers(
      ["Single-platform iOS TestFlight MVP", "Email auth + 8 core screens", "REST API integration"],
      ["iOS + Android React Native build", "Up to 16 screens + push alerts", "App Store & Play submission"],
      ["Full build + analytics & Sentry", "In-app purchases / Stripe setup", "45-day post-launch SLA"],
      "6 weeks", "9 weeks", "7 weeks"
    ),
    faqs: [
      { question: "Why use High complexity (1.45x) for mobile MVPs?", answer: "Two OS platforms, store review compliance, and native permissions add significant QA overhead." },
      { question: "Are Apple/Google developer fees included?", answer: "Client pays Apple ($99/yr) and Google ($25) accounts directly." },
      { question: "How do I scope v1 mobile screens?", answer: "Use ScopeCraft's Mobile App SOW to cap exact v1 screen counts." },
    ],
  },
  {
    slug: "paid-ads-management-pricing",
    title: "Paid Ads Management (Meta & Google) Pricing Calculator",
    shortName: "Paid Ads Retainer",
    category: "Marketing & Growth",
    isProPreset: true,
    metaTitle: "Paid Ads Management Pricing Calculator & Agency Quote",
    metaDescription: "Price monthly Meta & Google Ads management, pixel/CAPI setup, and ad creative packs profitably.",
    heroSummary: "Helps media buyers price management fees + creative refreshes cleanly separate from client ad spend.",
    usMarketRange: "$1,800 – $7,500 / mo",
    scopeCraftSlug: "paid-ads-management-sow",
    defaultInputs: makeInputs(22, 115, "moderate", 0),
    projectTitle: "Meta & Google Paid Acquisition Retainer",
    summary: "Campaign setup, CAPI/GTM conversion tracking, weekly bid & audience optimization, and static/video ad refreshes.",
    underpricingTraps: [
      "Absorbing creative design/editing inside a flat $1,000 media buying fee.",
      "Underestimating pixel debugging and GA4 attribution calls.",
      "Managing multiple ad platforms for the price of one.",
    ],
    tiers: makeTiers(
      ["1 ad channel (Meta OR Google)", "Pixel & conversion QA", "Bi-weekly performance report"],
      ["Meta + Google Ads management", "6 fresh ad creatives / month", "Weekly optimization & Slack sync"],
      ["Omnichannel + TikTok Ads", "12 static + 4 video ad variants", "Landing page CRO audits"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "Should media buyers charge flat fees or % of ad spend?", answer: "Flat base retainer + tiered creative add-ons (or % above $20k/mo spend) protects early agency cashflow." },
      { question: "Is ad spend included in the quote?", answer: "Never—ad spend is always billed directly to the client's card inside Ad Manager." },
      { question: "How many creatives should be in Standard?", answer: "6 static/cutdown variants per month keeps testing velocity high without burning margins." },
    ],
  },
  {
    slug: "copywriting-landing-page-pricing",
    title: "Conversion Copywriting Pricing Calculator & Quote Guide",
    shortName: "Conversion Copywriting",
    category: "Design & Creative",
    isProPreset: true,
    metaTitle: "Conversion Copywriting Pricing Calculator & Quote Builder",
    metaDescription: "Stop charging per word. Price customer research, messaging hierarchy, landing pages, and email sequences.",
    heroSummary: "Shifts copywriters from cheap per-word rates to strategic conversion packages.",
    usMarketRange: "$1,800 – $8,500",
    scopeCraftSlug: "conversion-copywriting-sow",
    defaultInputs: makeInputs(24, 110, "standard", 0),
    projectTitle: "SaaS Homepage & Launch Funnel Copywriting",
    summary: "Voice-of-customer research, positioning matrix, wireframe landing copy, and onboarding email sequence.",
    underpricingTraps: [
      "Charging per word for high-leverage headline and positioning work.",
      "Skipping customer interview synthesis hours in the estimate.",
      "Handling 4 stakeholder rewrite rounds without revision limits.",
    ],
    tiers: makeTiers(
      ["1 high-converting landing page", "Competitor messaging scan", "Wireframe Google Doc delivery"],
      ["Homepage + Pricing page copy", "VoC customer research brief", "5-email onboarding sequence"],
      ["Full 4-page funnel + 8 emails", "Figma copy layout annotation", "A/B headline test variants"],
      "1.5 weeks", "2.5 weeks", "3 weeks"
    ),
    faqs: [
      { question: "Why shouldn't conversion copywriters charge per word?", answer: "A tight 600-word landing page converts far better than 2,500 words of fluff; charge for research and conversion impact." },
      { question: "How many revision rounds should be included?", answer: "Two consolidated rounds keeps copy sharp without stakeholder committee bloat." },
      { question: "Does copywriting include Webflow/Figma design?", answer: "Deliver annotated wireframe copy; design/dev is quoted separately." },
    ],
  },
  {
    slug: "video-production-pricing",
    title: "Commercial Video Production Pricing Calculator & Quote",
    shortName: "Video Production",
    category: "Design & Creative",
    isProPreset: true,
    metaTitle: "Commercial Video Production Pricing Calculator & Quote",
    metaDescription: "Price shoot days, cinema gear, editing, color grading, licensed audio, and vertical social cutdowns.",
    heroSummary: "Ensures videographers include pre-production, gear wear, music licensing, and cutdown editing in every bid.",
    usMarketRange: "$3,200 – $22,000",
    scopeCraftSlug: "commercial-video-production-sow",
    defaultInputs: makeInputs(32, 120, "moderate", 450),
    projectTitle: "Brand Hero Film & Vertical Social Ad Pack",
    summary: "Pre-production shot list, full-day 4K shoot, editorial cut, color grade, licensed music, and social cutdowns.",
    underpricingTraps: [
      "Forgetting camera/lighting kit depreciation and music licensing fees.",
      "Underestimating ingest, transcoding, color, and audio mix hours.",
      "Giving away raw 4K footage or extra 9:16 variants for free.",
    ],
    tiers: makeTiers(
      ["Half-day shoot (4 hrs)", "1 finished 60s hero edit", "Licensed music + color polish"],
      ["Full-day 4K studio shoot", "90s hero film + 3 vertical ads", "Burned-in social captions"],
      ["2-day production + 2 locations", "Hero film + 6 paid social hooks", "Dedicated sound design & motion"],
      "2 weeks", "3 weeks", "3.5 weeks"
    ),
    faqs: [
      { question: "Should gear rental and music licenses be direct expenses?", answer: "Yes—put camera/studio/music costs under direct expenses so your labor margin stays transparent." },
      { question: "How should extra social cutdowns be priced?", answer: "Bundle 3 cutdowns in Standard and 6+ hooks in Premium." },
      { question: "Should raw camera footage be included?", answer: "Keep raw archive buyouts out of base packages unless separately licensed." },
    ],
  },
  {
    slug: "fractional-cmo-pricing",
    title: "Fractional CMO Advisory Pricing Calculator & Retainer",
    shortName: "Fractional CMO",
    category: "Consulting & Advisory",
    isProPreset: true,
    metaTitle: "Fractional CMO Pricing Calculator & Executive Retainer Quote",
    metaDescription: "Price weekly executive GTM leadership, quarterly roadmaps, and agency oversight cleanly.",
    heroSummary: "Anchors Fractional CMO pricing on executive bandwidth tiers instead of ad-hoc hourly consulting.",
    usMarketRange: "$3,500 – $12,000 / mo",
    scopeCraftSlug: "fractional-cmo-sow",
    defaultInputs: makeInputs(32, 185, "standard", 0),
    projectTitle: "Fractional CMO & GTM Leadership Retainer",
    summary: "Executive marketing strategy, quarterly pipeline planning, KPI governance, and weekly leadership syncs.",
    underpricingTraps: [
      "Getting pulled into hands-on copywriting/design on an advisory budget.",
      "Unlimited Slack access exceeding agreed weekly executive hours.",
      "Not anchoring a 90-day strategic roadmap tier.",
    ],
    tiers: makeTiers(
      ["4 hrs/week executive advisory", "Monthly GTM KPI review", "Async Slack leadership check-ins"],
      ["8 hrs/week GTM leadership", "90-day budget & channel roadmap", "Weekly leadership & vendor syncs"],
      ["14 hrs/week embedded CMO", "Agency hiring & creative QA", "Board deck & fundraising prep"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "What is a standard Fractional CMO monthly rate in the US?", answer: "Most experienced Fractional CMOs charge $4,000–$10,000/mo depending on weekly hours." },
      { question: "Should tactical execution be separated?", answer: "Yes—clarify leadership/oversight versus agency execution hours." },
      { question: "What minimum term works best?", answer: "90-day initial commitments let channel decisions compound cleanly." },
    ],
  },
  {
    slug: "ai-automation-workflow-pricing",
    title: "AI Workflow & Automation Pricing Calculator & Quote",
    shortName: "AI Automation Pipeline",
    category: "Engineering & Dev",
    isProPreset: true,
    metaTitle: "AI Workflow & Automation Pricing Calculator (3-Tier Quote)",
    metaDescription: "Price n8n, Make, Zapier, and custom LLM pipelines by business value rather than cheap setup hours.",
    heroSummary: "Helps automation builders charge for ROI, error-handling, and prompt evaluation instead of $250 quick zaps.",
    usMarketRange: "$2,200 – $14,000",
    scopeCraftSlug: "ai-workflow-automation-sow",
    defaultInputs: makeInputs(24, 130, "high", 0),
    projectTitle: "AI Lead Enrichment & Automated CRM Pipeline",
    summary: "Design, prompt evaluation, and deployment of resilient automated workflows with Slack error alerts and team SOPs.",
    underpricingTraps: [
      "Quoting simple Make/n8n nodes while forgetting webhook retries and edge-case evals.",
      "Letting client OpenAI/Make usage run on your developer key.",
      "Undercharging for hours saved across a client's sales/ops team.",
    ],
    tiers: makeTiers(
      ["1 core automated workflow", "Basic error notification", "Setup Loom walkthrough"],
      ["3 production AI pipelines", "25-sample prompt eval + retries", "Full SOP runbook + 14-day QA"],
      ["Up to 6 workflows + custom API", "Human-in-the-loop Slack approval", "45-day monitoring & tuning"],
      "1.5 weeks", "3 weeks", "4 weeks"
    ),
    faqs: [
      { question: "How should AI automation consultants set value multipliers?", answer: "If an automation saves 20+ staff hours/month, a 1.3x–1.6x value multiplier is easily justified." },
      { question: "Who pays for OpenAI/Anthropic/Make usage?", answer: "Always provision API billing on the client's account prior to launch." },
      { question: "Why include prompt evaluation in Standard?", answer: "Testing against 25 real sample records prevents hallucination surprises on Day 1." },
    ],
  },
  {
    slug: "wordpress-redesign-pricing",
    title: "WordPress Redesign & Migration Pricing Calculator",
    shortName: "WordPress Redesign",
    category: "Engineering & Dev",
    isProPreset: true,
    metaTitle: "WordPress Redesign & Migration Pricing Calculator",
    metaDescription: "Price lightweight WordPress block themes, plugin cleanup, and zero-downtime migration profitably.",
    heroSummary: "Factors legacy plugin audits and redirect mapping into clean WordPress quotes.",
    usMarketRange: "$2,800 – $12,000",
    scopeCraftSlug: "wordpress-redesign-migration-sow",
    defaultInputs: makeInputs(28, 95, "moderate", 0),
    projectTitle: "WordPress Block Theme Redesign & Staging Cutover",
    summary: "Replace legacy page builders with fast Gutenberg templates, staging QA, 301 redirects, and security hardening.",
    underpricingTraps: ["Fixing 30 broken legacy plugins for free.", "Unbounded blog post migration.", "Paying for ACF Pro/WP Rocket personally."],
    tiers: makeTiers(
      ["Theme refresh on 5 core pages", "Staging setup + backup", "Core speed caching"],
      ["Custom Gutenberg build (10 pages)", "Up to 40 posts + 301 redirects", "Security hardening & 14-day QA"],
      ["Full redesign + WooCommerce polish", "Unlimited redirect map + schema", "Monthly care onboarding + training"],
      "2 weeks", "3.5 weeks", "3 weeks"
    ),
    faqs: [
      { question: "How much should a WordPress redesign cost?", answer: "US agencies typically charge $3,000–$10,000 depending on custom post types and migration size." },
      { question: "Are premium plugins included?", answer: "Clients purchase commercial plugin licenses directly." },
      { question: "How do I cap blog migration?", answer: "Specify exact post/redirect caps inside ScopeCraft's WordPress SOW." },
    ],
  },
  {
    slug: "email-marketing-klaviyo-pricing",
    title: "Email Marketing & Klaviyo Flows Pricing Calculator",
    shortName: "Email & Klaviyo Flows",
    category: "Marketing & Growth",
    isProPreset: true,
    metaTitle: "Email Marketing & Klaviyo Retention Pricing Calculator",
    metaDescription: "Price Klaviyo automated flows, Figma email design, deliverability setup, and monthly retention campaigns.",
    heroSummary: "Stops email marketers from underpricing 12-email automated lifecycle builds.",
    usMarketRange: "$1,800 – $6,500",
    scopeCraftSlug: "email-marketing-klaviyo-sow",
    defaultInputs: makeInputs(22, 100, "moderate", 0),
    projectTitle: "Klaviyo Core Flows & Deliverability Architecture",
    summary: "SPF/DKIM/DMARC audit, high-converting popup form, and 4 automated revenue-recovery flows.",
    underpricingTraps: ["Debugging broken Shopify triggers without billing.", "Writing 15 custom emails at flat copy rates.", "Ignoring DMARC DNS setup time."],
    tiers: makeTiers(
      ["2 core flows (Welcome + Cart)", "SPF/DKIM check", "Mobile opt-in popup"],
      ["4 core flows (12 emails total)", "Segmentation + sunset suppression", "A/B subject & offer test"],
      ["6 flows + 4 campaign templates", "SMS capture & VIP winback", "30-day revenue optimization"],
      "1.5 weeks", "2.5 weeks", "3 weeks"
    ),
    faqs: [
      { question: "What do Klaviyo setup retainers cost?", answer: "Core 4-flow Klaviyo builds typically range from $2,200 to $5,500." },
      { question: "Is ESP subscriber billing included?", answer: "No—Klaviyo monthly plan costs belong directly to the brand." },
      { question: "How do I avoid infinite email design tweaks?", answer: "Cap revisions at 2 rounds per flow in the follow-up SOW." },
    ],
  },
  {
    slug: "social-media-retainer-pricing",
    title: "Social Media Retainer Pricing Calculator & Quote Guide",
    shortName: "Social Media Retainer",
    category: "Marketing & Growth",
    isProPreset: true,
    metaTitle: "Social Media Retainer Pricing Calculator (3-Tier Quote)",
    metaDescription: "Price monthly content calendars, short-form Reels/TikToks, and community management hours cleanly.",
    heroSummary: "Protects social media managers from 7-day DM moderation and unlimited Reels edits.",
    usMarketRange: "$1,500 – $5,500 / mo",
    scopeCraftSlug: "social-media-retainer-sow",
    defaultInputs: makeInputs(20, 85, "standard", 50),
    projectTitle: "Organic Social Content & Channel Management",
    summary: "Monthly content calendar, platform-native carousels and short-form video edits, publishing, and growth reporting.",
    underpricingTraps: ["24/7 DM support creep.", "Unpriced raw video editing hours.", "Adding 3 extra platforms mid-retainer."],
    tiers: makeTiers(
      ["8 posts/mo on 1 platform", "Copy + scheduling", "Monthly metrics snapshot"],
      ["12 posts/mo across 2 platforms", "4 short-form video edits", "Mon–Fri comment moderation"],
      ["20 posts/mo + 8 Reels/TikToks", "3 platforms + LinkedIn ghostwriting", "Bi-weekly creative hook review"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "How should social managers price per platform?", answer: "Anchor 1 platform in Basic, 2 in Standard, and 3+ in Premium." },
      { question: "Are ad boosts included?", answer: "Keep paid boosting separate from organic production retainers." },
      { question: "What if clients send raw footage late?", answer: "Lock calendar approval & raw asset deadlines in the SOW." },
    ],
  },
  {
    slug: "cro-audit-pricing",
    title: "Conversion Rate Optimization (CRO) Audit Pricing Calculator",
    shortName: "CRO Audit & Wireframes",
    category: "Marketing & Growth",
    isProPreset: true,
    metaTitle: "CRO Audit & Testing Pricing Calculator & Quote",
    metaDescription: "Price GA4 funnel audits, heatmap diagnostics, Figma redesigns, and A/B test roadmaps.",
    heroSummary: "Separates high-value CRO diagnostics from theme engineering hours.",
    usMarketRange: "$2,500 – $9,500",
    scopeCraftSlug: "cro-audit-optimization-sow",
    defaultInputs: makeInputs(22, 130, "moderate", 0),
    projectTitle: "Ecommerce Funnel CRO Audit & Redesign Blueprint",
    summary: "Quantitative GA4 drop-off audit, UX friction walkthrough, annotated Figma redesigns, and 90-day experiment backlog.",
    underpricingTraps: ["Bundling theme coding into an audit fee.", "Paying for heatmap SaaS seats.", "Undercharging for revenue-lifting UX insights."],
    tiers: makeTiers(
      ["Heuristic teardown Loom (45 min)", "Top 10 quick-win checklist", "GA4 funnel leak summary"],
      ["Full audit + 2 Figma templates", "PDP & Cart Drawer wireframes", "10-test ICE experiment roadmap"],
      ["Audit + 4 Figma templates", "A/B test setup & QA support", "30-day post-launch readout"],
      "1.5 weeks", "2.5 weeks", "3.5 weeks"
    ),
    faqs: [
      { question: "Should CRO audits include frontend coding?", answer: "Keep audits + Figma specs separate from Liquid/React dev sprints." },
      { question: "What value multiplier fits CRO?", answer: "1.2x–1.5x is common given direct conversion revenue impact." },
      { question: "How do I scope implementation later?", answer: "Convert approved dev recommendations into a ScopeCraft Change Order." },
    ],
  },
  {
    slug: "bi-dashboard-analytics-pricing",
    title: "Data Analytics & BI Dashboard Pricing Calculator",
    shortName: "BI & SQL Dashboard",
    category: "Engineering & Dev",
    isProPreset: true,
    metaTitle: "Data Analytics & BI Dashboard Pricing Calculator",
    metaDescription: "Price SQL data models, Looker/Power BI dashboards, and KPI dictionaries profitably.",
    heroSummary: "Builds data-cleaning buffer into analytics quotes so dirty CSVs never destroy your hourly rate.",
    usMarketRange: "$3,000 – $15,000",
    scopeCraftSlug: "data-analytics-bi-dashboard-sow",
    defaultInputs: makeInputs(30, 125, "high", 0),
    projectTitle: "Executive Revenue & Attribution BI Dashboard",
    summary: "KPI dictionary, automated SQL transformations across core sources, and interactive Looker/Power BI dashboard.",
    underpricingTraps: ["Cleaning undocumented legacy spreadsheets.", "Rebuilding KPIs after finance changes definitions.", "Underpricing connector debugging."],
    tiers: makeTiers(
      ["1 data source + 1 dashboard view", "Core KPI formula sheet", "Handoff Loom"],
      ["3 data sources + SQL model", "3-tab executive BI dashboard", "Live team training session"],
      ["6 sources + automated alerts", "Cohort & LTV modeling", "30-day schema support"],
      "2 weeks", "3.5 weeks", "4.5 weeks"
    ),
    faqs: [
      { question: "Why price BI work at High complexity?", answer: "Messy source schemas and mismatched CRM/billing IDs always require extra transformation time." },
      { question: "Are Fivetran/Airbyte costs included?", answer: "Bill ETL connector plans directly to the client." },
      { question: "How do I lock metric formulas?", answer: "Sign off on the KPI Dictionary in Milestone 1 of your SOW." },
    ],
  },
  {
    slug: "cybersecurity-audit-pricing",
    title: "Cybersecurity Risk Assessment & Pentest Pricing Calculator",
    shortName: "Cybersecurity Audit",
    category: "Consulting & Advisory",
    isProPreset: true,
    metaTitle: "Cybersecurity Assessment & Pentest Pricing Calculator",
    metaDescription: "Price OWASP web app assessments, threat modeling, and remediation re-testing cleanly.",
    heroSummary: "Accounts for specialized security expertise, reporting polish, and re-test cycles.",
    usMarketRange: "$4,500 – $22,000",
    scopeCraftSlug: "cybersecurity-assessment-sow",
    defaultInputs: makeInputs(32, 165, "high", 0),
    projectTitle: "Web Application Security & OWASP Assessment",
    summary: "Authorized gray-box security test across scoped application endpoints, CVSS risk report, and remediation re-test.",
    underpricingTraps: ["Adding staging subdomains mid-test.", "Offering unlimited free re-tests.", "Undercharging high-liability advisory."],
    tiers: makeTiers(
      ["Automated + manual OWASP scan", "Prioritized findings PDF", "Executive summary call"],
      ["Full manual gray-box pentest", "CVSS remediation playbook", "1 verification re-test (30d)"],
      ["Web app + API + cloud IAM review", "Dev team pairing walkthrough", "2 re-tests + attestation letter"],
      "1.5 weeks", "2.5 weeks", "3.5 weeks"
    ),
    faqs: [
      { question: "How many re-tests should Standard include?", answer: "One consolidated re-test within 30 days keeps remediation clean." },
      { question: "Why price per target app/domain?", answer: "Each distinct app or API expands authentication and attack-surface hours." },
      { question: "Where do authorization rules live?", answer: "Lock exact URLs and testing windows in ScopeCraft's Cybersecurity SOW." },
    ],
  },
  {
    slug: "it-msp-onboarding-pricing",
    title: "IT Managed Services (MSP) Onboarding Pricing Calculator",
    shortName: "IT MSP Onboarding",
    category: "Operations & Trades",
    isProPreset: true,
    metaTitle: "IT Managed Services (MSP) Onboarding Pricing Calculator",
    metaDescription: "Price endpoint RMM/EDR rollouts, Microsoft 365 MFA hardening, and network runbooks profitably.",
    heroSummary: "Separates one-time security onboarding projects from recurring per-seat MSP contracts.",
    usMarketRange: "$2,000 – $9,500",
    scopeCraftSlug: "it-managed-services-msp-sow",
    defaultInputs: makeInputs(24, 120, "moderate", 0),
    projectTitle: "Managed IT Onboarding & M365 Security Baseline",
    summary: "Endpoint RMM/EDR deployment, Microsoft 365 MFA & conditional access hardening, cloud backup, and documentation.",
    underpricingTraps: ["Giving away onboarding free on small seat counts.", "Fixing unmanaged personal home laptops.", "Underestimating M365 legacy cleanup."],
    tiers: makeTiers(
      ["Up to 15 workstations", "RMM + EDR agent rollout", "Basic M365 MFA setup"],
      ["Up to 25 seats + cloud backup", "Conditional access + firewall audit", "Staff ticket portal onboarding"],
      ["Up to 50 seats + MDM policies", "Dark-web & phishing baseline", "Priority weekend cutover"],
      "1.5 weeks", "2.5 weeks", "3 weeks"
    ),
    faqs: [
      { question: "Should MSPs waive onboarding fees?", answer: "Avoid waiving onboarding on <50 seats—remediating Day-1 security debt takes real engineering hours." },
      { question: "Are EDR/backup licenses separate?", answer: "Quote one-time deployment labor here and per-seat software monthly." },
      { question: "How do I exclude BYOD home devices?", answer: "Use ScopeCraft's MSP SOW exclusions list." },
    ],
  },
  {
    slug: "commercial-photography-pricing",
    title: "Commercial & Product Photography Pricing Calculator",
    shortName: "Commercial Photography",
    category: "Design & Creative",
    isProPreset: true,
    metaTitle: "Commercial & Product Photography Pricing Calculator",
    metaDescription: "Price studio days, prop prep, per-image retouching, and digital usage licensing cleanly.",
    heroSummary: "Helps photographers price shoot days + retouching + commercial usage rather than cheap hourly rates.",
    usMarketRange: "$1,600 – $8,500",
    scopeCraftSlug: "commercial-photography-sow",
    defaultInputs: makeInputs(18, 115, "moderate", 250),
    projectTitle: "Ecommerce Product & Lifestyle Studio Shoot",
    summary: "Pre-shoot shot list, tethered studio lighting session, and color-matched retouched assets for web & ads.",
    underpricingTraps: ["Ignoring culling and dust-cleaning retouching hours.", "Absorbing studio/prop expenses.", "Giving away national ad buyouts for free."],
    tiers: makeTiers(
      ["Half-day studio (5 SKUs)", "10 retouched web images", "White/neutral background"],
      ["Full-day shoot (10 SKUs)", "20 retouched lifestyle + PDP shots", "Shopify/Amazon crop exports"],
      ["2-day production (20 SKUs)", "35 retouched shots + 3 GIFs", "Extended paid-ad usage rights"],
      "1 week", "2 weeks", "2.5 weeks"
    ),
    faqs: [
      { question: "Why separate studio expenses from creative fee?", answer: "Props, backdrops, and studio rentals vary per brand and shouldn't shrink your day rate." },
      { question: "How many retouched photos fit Standard?", answer: "20 final images covers hero banners plus core PDP galleries." },
      { question: "Should raw files be included?", answer: "No—deliver color-graded final exports only." },
    ],
  },
  {
    slug: "podcast-production-pricing",
    title: "B2B Podcast Production Retainer Pricing Calculator",
    shortName: "Podcast Production",
    category: "Design & Creative",
    isProPreset: true,
    metaTitle: "B2B Podcast Production Pricing Calculator & Retainer Quote",
    metaDescription: "Price 4-episode monthly audio/video editing, social highlight clips, and show notes profitably.",
    heroSummary: "Anchors podcast retainers around episode count and social clip distribution.",
    usMarketRange: "$1,400 – $4,800 / mo",
    scopeCraftSlug: "podcast-production-retainer-sow",
    defaultInputs: makeInputs(22, 85, "standard", 0),
    projectTitle: "B2B Audio & Video Podcast Monthly Production",
    summary: "Post-production for 4 monthly episodes, loudness mastering, vertical social clips, and SEO show notes.",
    underpricingTraps: ["Editing 2-hour raw recordings for a 30-min rate.", "Re-cutting finished episodes on late host edits.", "Throwing in 12 Reels for free."],
    tiers: makeTiers(
      ["4 audio-only edits/mo", "Mastering (-16 LUFS) + RSS", "Basic show notes"],
      ["4 video + audio episodes/mo", "8 captioned 9:16 social clips", "SEO show notes + thumbnails"],
      ["4 episodes + 16 social clips", "YouTube chapter & title SEO", "Audiogram + LinkedIn post copy"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "How should podcast editors cap raw episode length?", answer: "Price around 45–60 raw minutes per episode and bill longer recordings proportionally." },
      { question: "Is guest outreach included?", answer: "Exclude booking/outreach from editing retainers." },
      { question: "What turnaround is standard?", answer: "3–5 business days from clean raw file upload." },
    ],
  },
  {
    slug: "pr-retainer-pricing",
    title: "PR & Earned Media Retainer Pricing Calculator",
    shortName: "PR & Media Retainer",
    category: "Marketing & Growth",
    isProPreset: true,
    metaTitle: "PR & Earned Media Retainer Pricing Calculator",
    metaDescription: "Price press kits, journalist beat lists, monthly outreach campaigns, and spokesperson prep.",
    heroSummary: "Prices PR strategy and outreach capacity transparently without risky placement guarantees.",
    usMarketRange: "$2,500 – $8,500 / mo",
    scopeCraftSlug: "pr-media-relations-sow",
    defaultInputs: makeInputs(24, 130, "moderate", 100),
    projectTitle: "B2B Tech PR & Earned Media Retainer",
    summary: "Media press kit, curated journalist target list, monthly pitch campaigns, and executive interview briefing.",
    underpricingTraps: ["Absorbing PR wire fees.", "Unpriced crisis PR fire drills.", "Ignoring journalist list research time."],
    tiers: makeTiers(
      ["Press kit + 1 pitch campaign/mo", "25-journalist target list", "Monthly outreach tracker"],
      ["2 tailored pitch campaigns/mo", "50-journalist beat list + follow-up", "Spokesperson interview prep"],
      ["4 pitch angles + podcast tour", "Byline op-ed ghostwriting", "Weekly media desk sync"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "Should PR agencies tie base fees to guaranteed articles?", answer: "No—charge for senior pitching capacity and strategic messaging assets." },
      { question: "Are PR Newswire costs extra?", answer: "Yes, pass through distribution wire fees at cost." },
      { question: "What initial term works best?", answer: "90 days minimum to build journalist relationships." },
    ],
  },
  {
    slug: "executive-recruiting-pricing",
    title: "Executive Recruiting & Search Fee Pricing Calculator",
    shortName: "Executive Search",
    category: "Consulting & Advisory",
    isProPreset: true,
    metaTitle: "Executive Recruiting & Engaged Search Pricing Calculator",
    metaDescription: "Price engaged talent searches, market mapping, finalist slates, and replacement guarantees.",
    heroSummary: "Replaces risky contingency-only work with structured milestone-backed engaged search pricing.",
    usMarketRange: "$5,500 – $25,000",
    scopeCraftSlug: "executive-recruiting-sow",
    defaultInputs: makeInputs(40, 150, "high", 200),
    projectTitle: "Engaged Senior Product / Engineering Search",
    summary: "Role calibration, outbound headhunting, technical/cultural vetting, and delivery of 4–6 vetted finalists.",
    underpricingTraps: ["Working 40 hours on contingency and getting ghosted.", "Re-scoping role seniority mid-search.", "Ignoring LinkedIn Recruiter seat costs."],
    tiers: makeTiers(
      ["Market map + 25 sourced leads", "Intake calibration scorecard", "Outreach copy templates"],
      ["Full engaged search (4–6 finalists)", "Structured screening + references", "60-day replacement guarantee"],
      ["Confidential executive search", "Comp benchmarking + offer close", "90-day guarantee + onboarding check"],
      "3 weeks", "5 weeks", "4 weeks"
    ),
    faqs: [
      { question: "Why quote fixed-fee engaged search tiers?", answer: "Flat milestone search fees give startups cost predictability while protecting recruiter hours." },
      { question: "Are LinkedIn Recruiter credits direct expenses?", answer: "Include sourcing tool allocations under direct expenses." },
      { question: "How do I protect guarantee terms?", answer: "Define guarantee exclusions clearly in ScopeCraft's Recruiting SOW." },
    ],
  },
  {
    slug: "fractional-cfo-pricing",
    title: "Fractional CFO & Financial Modeling Pricing Calculator",
    shortName: "Fractional CFO",
    category: "Consulting & Advisory",
    isProPreset: true,
    metaTitle: "Fractional CFO & Cashflow Modeling Pricing Calculator",
    metaDescription: "Price 13-week cashflow models, board KPI decks, and monthly FP&A advisory cleanly.",
    heroSummary: "Anchors CFO pricing on financial clarity and runway modeling rather than hourly bookkeeping.",
    usMarketRange: "$3,000 – $10,000 / mo",
    scopeCraftSlug: "fractional-cfo-advisory-sow",
    defaultInputs: makeInputs(24, 195, "moderate", 0),
    projectTitle: "Fractional CFO & 3-Statement Cashflow Advisory",
    summary: "Monthly financial close review, 13-week cashflow forecasting, unit-economics tracking, and leadership sync.",
    underpricingTraps: ["Cleaning 12 months of messy QBO books for free.", "Building investor data rooms inside monthly advisory.", "Underpricing senior CFO judgment."],
    tiers: makeTiers(
      ["Monthly P&L + runway review", "13-week cashflow template", "1 executive sync / month"],
      ["Custom 3-statement driver model", "Monthly variance & board deck", "Bi-weekly founder strategy calls"],
      ["Weekly cashflow + fundraising prep", "Investor data room & scenario modeling", "Bank/lender diligence support"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "What hourly baseline fits a US Fractional CFO?", answer: "$175–$300/hr baseline translated into structured monthly retainer tiers." },
      { question: "Does Fractional CFO include tax prep?", answer: "Keep licensed CPA tax returns and bookkeeping catch-up separate." },
      { question: "How do I handle messy historical books?", answer: "Quote a separate Bookkeeping Cleanup sprint first." },
    ],
  },
  {
    slug: "interior-design-pricing",
    title: "Interior Design Project Pricing Calculator & Quote",
    shortName: "Interior Design",
    category: "Operations & Trades",
    isProPreset: true,
    metaTitle: "Interior Design Pricing Calculator & 3-Tier Proposal Quote",
    metaDescription: "Price room concepts, scaled floor plans, FF&E sourcing schedules, and install styling days.",
    heroSummary: "Separates design studio fees cleanly from merchandise budgets, freight, and contractor labor.",
    usMarketRange: "$3,000 – $20,000",
    scopeCraftSlug: "interior-design-project-sow",
    defaultInputs: makeInputs(36, 110, "moderate", 0),
    projectTitle: "Multi-Room Residential Interior Design & FF&E",
    summary: "Scaled 2D floor plans, cohesive material mood boards, vendor FF&E schedule, and final installation styling.",
    underpricingTraps: ["Re-sourcing backordered sofas 4 times unpaid.", "Doing trade coordination for free.", "Mixing furniture invoices with design labor."],
    tiers: makeTiers(
      ["E-design concept (1–2 rooms)", "Clickable shopping list", "2D furniture layout"],
      ["Full 3-room design + FF&E schedule", "Material samples & paint spec", "1 on-site installation styling day"],
      ["Up to 5 rooms + contractor walk", "3D perspective renderings", "White-glove freight coordination"],
      "3 weeks", "6 weeks", "8 weeks"
    ),
    faqs: [
      { question: "Should interior designers quote per room or flat fee?", answer: "Estimating hours per room + complexity multiplier gives you an accurate flat project fee." },
      { question: "Are furniture costs inside the quote?", answer: "Never—keep FF&E merchandise budgets separate from design fees." },
      { question: "How do I cap finish swaps?", answer: "Lock 2 revision rounds in ScopeCraft's Interior Design SOW." },
    ],
  },
  {
    slug: "residential-remodeling-pricing",
    title: "Residential Remodeling & Contractor Bid Calculator",
    shortName: "Remodeling Bid",
    category: "Operations & Trades",
    isProPreset: true,
    metaTitle: "Residential Remodeling & Contractor Bid Calculator",
    metaDescription: "Build transparent Good/Better/Best contractor estimates factoring labor, materials, and overhead.",
    heroSummary: "Gives contractors Good/Better/Best tier options so homeowners stop shopping purely on lowest price.",
    usMarketRange: "$10,000 – $85,000",
    scopeCraftSlug: "residential-remodeling-sow",
    defaultInputs: makeInputs(90, 95, "high", 4200),
    projectTitle: "Kitchen & Guest Bath Interior Remodel",
    summary: "Selective demolition, rough-in updates, cabinet/tile installation, finish trim, and final walkthrough.",
    underpricingTraps: ["Forgetting disposal dumpsters, job-site protection, and admin overhead.", "Eating finish material upgrades above allowance.", "Not budgeting hidden behind-wall contingency."],
    tiers: makeTiers(
      ["Refresh: paint, counters & fixtures", "Existing layout preserved", "Standard builder allowance"],
      ["Full remodel: cabinets, tile & trim", "Plumbing/electrical rough-in updates", "Mid-tier stone & fixture allowance"],
      ["Custom architectural remodel", "Heated floors + custom millwork", "Priority crew + concierge permitting"],
      "3 weeks", "6 weeks", "8 weeks"
    ),
    faqs: [
      { question: "Why offer 3 remodeling bid options?", answer: "Giving homeowners a 'Refresh', 'Full Remodel', and 'Custom' tier prevents sticker shock and boosts close rates." },
      { question: "Where do material allowances go?", answer: "Put estimated material costs under direct expenses and itemize allowance limits in your SOW." },
      { question: "How do contractors protect hidden wall damage?", answer: "Exclude concealed rot/mold/code fixes upfront and resolve via Change Order." },
    ],
  },
  {
    slug: "pitch-deck-design-pricing",
    title: "Investor Pitch Deck Pricing Calculator & Quote Guide",
    shortName: "Pitch Deck Design",
    category: "Design & Creative",
    isProPreset: true,
    metaTitle: "Investor Pitch Deck Design Pricing Calculator",
    metaDescription: "Price 15-slide Seed/Series A pitch decks, narrative tightening, and custom data charts.",
    heroSummary: "Prevents designers from getting trapped in 35-slide fundraise edits on a flat $800 fee.",
    usMarketRange: "$2,200 – $7,500",
    scopeCraftSlug: "web-development-sow",
    defaultInputs: makeInputs(24, 115, "moderate", 0),
    projectTitle: "Seed / Series A Investor Pitch Deck Redesign",
    summary: "Storyline tightening, bespoke slide visual system, traction data charts, and Figma/Google Slides delivery.",
    underpricingTraps: ["Accepting unlimited appendix slides.", "Rewriting financial models mid-design.", "Ignoring urgent 5-day fundraise rush fees."],
    tiers: makeTiers(
      ["Visual polish on 12 existing slides", "Consistent typography & charts", "PDF export"],
      ["Narrative + custom 15-slide deck", "Product mockups & traction visuals", "Editable Figma + Google Slides"],
      ["20 slides + narrative workshop", "1-page investor teaser PDF", "7-day priority rush turnaround"],
      "1 week", "2 weeks", "1 week"
    ),
    faqs: [
      { question: "How much does a startup pitch deck cost?", answer: "US boutique designers charge $2,500–$7,000 for 15 custom slides with narrative tightening." },
      { question: "How do I handle rush fundraises?", answer: "Select 'Rush (1.7x)' complexity in RateCraft before quoting." },
      { question: "What formats should be included?", answer: "Deliver press-ready PDF plus editable Figma or Google Slides." },
    ],
  },
  {
    slug: "packaging-design-pricing",
    title: "CPG Packaging & Dieline Design Pricing Calculator",
    shortName: "CPG Packaging Design",
    category: "Design & Creative",
    isProPreset: true,
    metaTitle: "CPG Packaging & Dieline Design Pricing Calculator",
    metaDescription: "Price hero packaging concepts, flavor SKU mechanicals, and 3D ecommerce renders cleanly.",
    heroSummary: "Separates Hero SKU creative direction from extra flavor variant mechanical adaptations.",
    usMarketRange: "$2,800 – $12,000",
    scopeCraftSlug: "brand-identity-design-sow",
    defaultInputs: makeInputs(28, 110, "moderate", 0),
    projectTitle: "CPG Primary Packaging & Prepress Suite",
    summary: "Hero SKU packaging design on manufacturer dieline, flavor mechanicals, and 3D Amazon/Shopify renders.",
    underpricingTraps: ["Adding 5 flavor SKUs at zero extra fee.", "Fixing printer dieline bleed errors.", "Taking on FDA nutrition compliance liability."],
    tiers: makeTiers(
      ["1 Hero SKU print-ready dieline", "Pantone/CMYK color spec", "Prepress AI/PDF export"],
      ["Hero SKU + 2 flavor variants", "3 high-res 3D ecommerce renders", "Print vendor file check"],
      ["Hero + 5 flavor SKU variants", "Amazon A+ packaging graphics", "Priority launch sprint"],
      "2 weeks", "3.5 weeks", "4 weeks"
    ),
    faqs: [
      { question: "How should extra flavor SKUs be priced?", answer: "Charge creative direction on the Hero SKU, then add per-variant mechanical time in Standard/Premium." },
      { question: "Who signs off on FDA/barcode accuracy?", answer: "Always assign final regulatory compliance sign-off to the CPG brand." },
      { question: "Are 3D renders worth bundling?", answer: "Yes—brands gladly pay more when Shopify/Amazon renders are ready immediately." },
    ],
  },
  {
    slug: "youtube-editing-retainer-pricing",
    title: "YouTube Editing & Packaging Retainer Pricing Calculator",
    shortName: "YouTube Production",
    category: "Marketing & Growth",
    isProPreset: true,
    metaTitle: "YouTube Video Editing & Packaging Pricing Calculator",
    metaDescription: "Price monthly long-form YouTube edits, A/B thumbnail packs, and retention pacing cleanly.",
    heroSummary: "Helps YouTube editors charge for packaging & retention results rather than raw minutes.",
    usMarketRange: "$2,000 – $7,500 / mo",
    scopeCraftSlug: "commercial-video-production-sow",
    defaultInputs: makeInputs(28, 90, "moderate", 0),
    projectTitle: "YouTube Retention Editing & Packaging Retainer",
    summary: "4 monthly long-form edits (up to 15 mins final), 2 A/B thumbnail concepts per video, and title SEO.",
    underpricingTraps: ["Cutting 90-minute raw streams at fixed edit rates.", "Infinite thumbnail redesigns.", "Unpriced YouTube Shorts repurposing."],
    tiers: makeTiers(
      ["4 clean retention edits/mo", "1 thumbnail per video", "4-day turnaround"],
      ["4 edits + motion callouts", "2 A/B thumbnails + title hooks", "Channel CTR & AVD audit"],
      ["4 edits + 8 YouTube Shorts", "3 thumbnail variants + sound design", "48-hour priority turnaround"],
      "Monthly", "Monthly", "Monthly"
    ),
    faqs: [
      { question: "Why bundle thumbnails with YouTube editing?", answer: "Creators care about CTR + retention together; packaging boosts perceived value immediately." },
      { question: "Should raw footage length be capped?", answer: "Cap raw upload duration at 45–60 minutes per finished video." },
      { question: "How fast should turnaround be?", answer: "48–96 hours keeps weekly creator schedules smooth." },
    ],
  },
  {
    slug: "hubspot-crm-setup-pricing",
    title: "HubSpot / CRM Implementation Pricing Calculator",
    shortName: "CRM Implementation",
    category: "Consulting & Advisory",
    isProPreset: true,
    metaTitle: "HubSpot & CRM Implementation Pricing Calculator",
    metaDescription: "Price deal pipelines, workflow automations, clean CSV imports, and sales team training.",
    heroSummary: "Factors dirty data limits and multi-pipeline complexity into RevOps quotes.",
    usMarketRange: "$3,200 – $15,000",
    scopeCraftSlug: "web-development-sow",
    defaultInputs: makeInputs(32, 130, "high", 0),
    projectTitle: "HubSpot Sales & Marketing Hub Implementation",
    summary: "CRM pipeline architecture, lifecycle properties, workflow automations, clean import, and team training.",
    underpricingTraps: ["Deduplicating 50,000 messy contacts for free.", "Building 20 unpriced Zapier/ERP links.", "Unlimited post-launch sales rep support."],
    tiers: makeTiers(
      ["1 deal pipeline + core properties", "Up to 2,500 clean CSV records", "Recorded handoff Loom"],
      ["2 pipelines + 5 lifecycle flows", "Up to 10,000 imported records", "90-min live sales team training"],
      ["Full RevOps attribution + sequences", "Custom reporting dashboard", "30-day admin office hours"],
      "2 weeks", "3.5 weeks", "4.5 weeks"
    ),
    faqs: [
      { question: "How do RevOps consultants avoid messy CSV traps?", answer: "Set hard record caps per tier and bill deduplication sprints separately." },
      { question: "Are HubSpot seats included?", answer: "No—HubSpot subscription tiers are paid directly by the client." },
      { question: "How do I lock workflow count?", answer: "Pair the quote with a ScopeCraft SOW listing exact included workflows." },
    ],
  },
];

export function getPresetBySlug(slug: string): RatePreset | undefined {
  return RATE_PRESETS.find((p) => p.slug === slug);
}

export const DEFAULT_BASELINE_ISO = "2026-12-12";

export function addUtcDays(baseIso: string, days: number): string {
  const safe = /^\d{4}-\d{2}-\d{2}$/.test(baseIso) ? baseIso : DEFAULT_BASELINE_ISO;
  const d = new Date(`${safe}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function buildQuoteFromPreset(
  preset: RatePreset,
  existingBrand?: QuoteDocument["brand"],
  options?: { referenceDateIso?: string; idSuffix?: string }
): QuoteDocument {
  const baseIso = options?.referenceDateIso ?? DEFAULT_BASELINE_ISO;
  const plusDays = (days: number) => addUtcDays(baseIso, days);

  return {
    id: options?.idSuffix ? `qt-${options.idSuffix}` : `qt-${preset.slug}`,
    presetSlug: preset.slug,
    quoteNumber: `QT-2026-${String(RATE_PRESETS.indexOf(preset) + 101)}`,
    projectTitle: preset.projectTitle,
    summary: preset.summary,
    issueDate: plusDays(0),
    validUntil: plusDays(14),
    currency: "USD",
    providerName: "Northstar Digital Studio LLC",
    providerContact: "Alex Mercer, Principal",
    providerEmail: "hello@northstardigital.co",
    clientCompany: "Acme Commerce Inc.",
    clientContact: "Jordan Vance, VP Operations",
    inputs: { ...preset.defaultInputs },
    tiers: [
      { ...preset.tiers[0], deliverables: [...preset.tiers[0].deliverables] },
      { ...preset.tiers[1], deliverables: [...preset.tiers[1].deliverables] },
      { ...preset.tiers[2], deliverables: [...preset.tiers[2].deliverables] },
    ],
    brand: existingBrand ?? {
      accentColor: "#1D4ED8",
      logoDataUrl: "",
      customFooter: "",
    },
  };
}
