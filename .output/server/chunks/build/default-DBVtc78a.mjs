import { _ as __nuxt_component_0 } from './EmailVerificationBanner-Csj3U1wU.mjs';
import { d as useSettings, v as useLocaleRouter, u as useI18n$1, bB as useSwitchLocalePath, aJ as useUserSession, ay as useRoute, aC as useHead, br as useSeoMeta, an as __nuxt_component_3$3, n as _sfc_main$10 } from './server.mjs';
import __nuxt_component_2 from './HoxiWordmark-DuDKSELP.mjs';
import __nuxt_component_4 from './HoxiCommunityModal-DOME4IiD.mjs';
import { defineComponent, computed, ref, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderStyle, ssrRenderClass, ssrRenderSlot } from 'vue/server-renderer';
import { u as useHoxiCommunity } from './useHoxiCommunity-DoiKwzcU.mjs';
import { a as buildSiteOgImageUrl } from './blogOgCard-zJSyRMTf.mjs';
import { u as useColorMode } from './composables-UaWPDZK-.mjs';
import '../nitro/nitro.mjs';
import 'drizzle-orm';
import 'node:crypto';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'node:fs/promises';
import 'node:path';
import 'crypto';
import '@nuxthub/blob';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:async_hooks';
import 'postgres';
import 'drizzle-orm/postgres-js';
import 'drizzle-orm/d1';
import 'node:module';
import 'mysql2/promise';
import 'drizzle-orm/mysql2';
import 'drizzle-orm/pg-core';
import 'drizzle-orm/sqlite-core';
import 'drizzle-orm/mysql-core';
import 'maxmind';
import 'node:os';
import 'fs';
import 'path';
import 'node:url';
import '@iconify/utils';
import 'consola';
import 'node:zlib';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import 'jose';
import 'node:child_process';
import 'vue-router';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import 'tailwind-variants';
import '@vue/shared';
import 'embla-carousel-vue';
import 'aria-hidden';
import '@floating-ui/vue';
import '@tanstack/vue-table';
import '@tanstack/vue-virtual';
import 'framesync';
import 'popmotion';
import 'style-value-types';
import 'tailwindcss/colors';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';

const en = {
  brand: {
    name: "Hoxi",
    tagline: "A local-first workspace for coding agents",
    headerSub: "hoxi.ai \xB7 Native AI Agentic Workspace"
  },
  nav: {
    home: "Hoxi Code",
    soloBuilder: "Solo Builder",
    models: "AI models",
    gateways: "Gateways",
    plans: "Coding Plans",
    tools: "Tools",
    skills: "Skills",
    projects: "Projects",
    posts: "Blog",
    download: "Download",
    about: "About",
    coding: "Experience Rank",
    cheap: "Gateways & Save",
    savings: "Savings Guide",
    savingsMenuTitle: "Savings Guide",
    savingsMenuNote: "Cost-reduction & model selection playbook",
    allSavings: "View all",
    modelsDesc: "Capability scores and list prices",
    gatewaysDesc: "Latency, uptime and pricing",
    plansDesc: "Subscription and token-pack quotas",
    switchDesc: "Budget-friendly model alternatives",
    changesDesc: "Official price drops and change history",
    switch: "Alternatives",
    compare: "Compare",
    changes: "Price Logs",
    readiness: "Readiness Test",
    readinessBadge: "Try It",
    readinessDesc: "12 role-based scenarios & 5D capability radar",
    soloMenuTitle: "Solo Builder",
    allSolo: "Portal",
    soloPortal: "Solo Builder Portal",
    soloPortalDesc: "4-step playbook, field notes & solo stack",
    toolsMenuTitle: "Tools",
    toolsCatalog: "Agent Tools & APIs",
    allTools: "View all",
    toolsDesc: "Verified Agent APIs & full-stack solo toolkit",
    skillsDesc: "Verified Agent Skills ready to install in Hoxi",
    projectsDesc: "Business logic, unit economics, and step-by-step playbooks for solo projects",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    comingSoon: "Coming soon"
  },
  footer: {
    rights: "All rights reserved",
    dataNote: "Every price and score carries its source and last-checked date",
    community: "Developer Community",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    accountDelete: "Delete Account"
  },
  common: {
    updatedAt: "Updated {date}",
    viewAll: "View all",
    readMore: "Read more",
    empty: "No data yet",
    source: "Source",
    learnMore: "Learn more"
  },
  plans: {
    title: "AI Coding Plans & Subscriptions",
    seoTitle: "AI Coding Plans & Official Subscriptions Comparison",
    seoDescription: "Compare official AI coding plans and token resource packs across pricing, quota limits, model coverage, and pros & cons."
  },
  skills: {
    title: "Hoxi Agent Skills",
    subtitle: "Agent Skills you can install into Hoxi Desktop. Only metadata is published here; installing downloads SKILL.md and verifies its SHA-256 digest locally.",
    seoTitle: "Hoxi Agent Skills - installable Agent Skills catalog",
    seoDescription: "Hoxi Agent Skills catalog: skill authoring, production ops and more, downloaded and digest-verified by the desktop app.",
    downloadApp: "Download Hoxi",
    installNote: "Open Inspector \u2192 Skills \u2192 Marketplace in the desktop app to install. Hoxi only downloads SKILL.md and verifies its digest; it never auto-installs or runs remote scripts.",
    viewSource: "View source",
    empty: "The catalog is being prepared"
  },
  tools: {
    title: "Tools",
    heroEyebrow: "{tools} tools \xB7 {endpoints} endpoints \xB7 {providers} providers",
    heroLine1: "Every tool.",
    heroLine2: "One balance.",
    subtitle: "The tools your agent calls. Live, metered, and billed against one balance. No vendor portal, no subscription cliff.",
    seoTitle: "Tools \u2014 Verified Agent APIs, Providers & Full-Stack Directory | Hoxi",
    seoDescription: "Explore {tools} tools, {endpoints} verified Agent API endpoints, and {providers} providers ready to call through Hoxi, Claude Code, and MCP.",
    searchPlaceholder: "Search the catalog \u2014 try 'video gen', 'amazon reviews', 'tiktok' or 'apify'",
    allCategories: "All",
    showMore: "Show more",
    showLess: "Show less",
    noMatchTitle: 'Nothing matches "{query}"',
    noMatchDesc: "Try a broader query or switch categories on the left.",
    emptyTitle: "No tools yet",
    emptyDesc: "The registry is empty in this category.",
    markupFootnote: "* Some tools in this category include a platform fee. Open a tile to inspect individual endpoints.",
    zeroMarkup: "0 Markup",
    zeroMarkupTip: "No platform fee added.",
    zeroMarkupPartialTip: "Most tools here add no platform fee. Some include one.",
    giveToAgent: "Get started by giving this to your agent",
    copyPrompt: "Copy prompt",
    copied: "Copied",
    endpointsTitle: "Endpoints",
    useCasesTitle: "Try it with your agents",
    relatedCategories: "Related categories",
    visitWebsite: "Website",
    viewDocs: "Docs",
    closeModal: "Close details",
    kindCategory: "Category",
    kindProvider: "Provider",
    kindSaas: "Indie Stack"
  },
  product: {
    menu: "Product",
    scenarios: "Use cases",
    resources: "Resources",
    docs: "Quick start",
    soloGuide: "Solo builder guide",
    practice: "Field notes",
    download: "Download Hoxi free",
    mobile: "Get the mobile app",
    watch: "Watch {mode} \xB7 30s",
    close: "Close demo",
    note: "Open-source Code core \xB7 Work included in the official desktop app",
    example: "Example project",
    demos: "Choose a demo",
    codeMode: "Code \xB7 Build",
    workMode: "Work \xB7 Business",
    workShowcase: "Is your bestseller making money?",
    workPreview: "Hoxi Work spots a \xA5480 loss on 120 tote orders in a spreadsheet, models ad costs and drafts ad copy and a product image",
    workBody: "I gave Work my weekly sales sheet. My bestselling tote was losing \xA54 on each of 120 orders. Try a different ad budget, see what\u2019s left per order, then ask Work for copy and a product image aimed at commuters.",
    workAccess: "This example uses an uploaded sample sheet, not actual earnings. To connect a store, install and authorize its app.",
    sales: "Review sales",
    breakEven: "Break-even",
    adBudget: "Ad spend scenarios",
    creative: "Copy and image",
    unitCost: "Each tote sells for \xA559. Stock, shipping and fees cost \xA536. Change the ad spend per order:",
    currentSpend: "This week",
    targetSpend: "Test target",
    margin: "Margin per order after these costs",
    showcase: "Build Hoxi with Hoxi",
    preview: "Build an AI usage dashboard for Hoxi: track token usage, model costs and tasks, compare fixes and approve from a phone",
    pause: "Pause preview",
    resume: "Play preview",
    tour: "Condensed demo \xB7 Sample data",
    tools: "Keep your favorite tools. Bring your own models.",
    parallel: "Parallel development",
    parallelTitle: "Start the next task without waiting",
    parallelBody: "Build an AI usage dashboard for Hoxi. Claude Code charts tokens, Codex totals model costs and Gemini CLI tests desktop and mobile layouts. Each task gets its own Git worktree.",
    charts: "Chart token usage",
    metrics: "Total model costs",
    responsive: "Test layouts",
    chartsResult: "Plotted 30 days of token usage. Adapting the chart for dark mode.",
    metricsResult: "Grouped costs and task counts by model. Calculating the average cost per task.",
    responsiveResult: "Checking charts and metric cards for overflow at 390px and 1440px.",
    arena: "Model comparison",
    arenaTitle: "One request. Different approaches.",
    arenaBody: "No tasks ran today, but the average cost per task reads NaN. Give three models the same bug, compare diffs and test results, then choose a fix.",
    pick: "Choose this version",
    chosen: "Selected the {model} version",
    previewOnly: "Demo only. No code will change.",
    handoff: "CLI handoff",
    handoffTitle: "Switch tools without starting over",
    handoffBody: "Hit a Claude Code limit? Hand off the session to Codex with task context and a record of changes to catch the remaining edge cases.",
    handoffFrom: "Token chart ready for review",
    handoffTo: "Checking the chart when there are no usage records",
    continue: "Hand off to Codex",
    reset: "Replay",
    remote: "Mobile control",
    remoteTitle: "Stay in control away from your desk",
    remoteBody: "Pair your phone to check progress and inspect diffs. Actions that need your approval wait until you decide.",
    pending: "Approval requested",
    approved: "Allowed once",
    rejected: "Request denied",
    approve: "Allow once",
    reject: "Deny",
    control: "Your code, models and permissions",
    native: "Native desktop",
    nativeBody: "Start with the built-in Go engine. No extra coding CLI required.",
    keys: "Choose your own API key or a local model for each task.",
    source: "Build the open core yourself. Review changes and approvals locally.",
    architecture: "View architecture",
    start: "Open a project. Start your first agent."
  },
  home: {
    heroBadge: "Local-first AI workspace",
    titleLine1: "Write code.",
    titleLine2: "Run your business.",
    title: "Hoxi \u2014 Local AI Workspace: Claude Code, Codex Parallel Coding & E-Commerce Ops",
    subtitle: "Use Claude Code and Codex in parallel to write and test code. Switch to Work to analyze sales, check margins and draft ads.",
    authorIntro: "Indie full-stack engineer building GoPanel, Qingpu AI, and this platform.",
    sections: {
      codingLeaderboard: "\u{1F3C6} Real Experience Leaderboard",
      codingNote: "Ranked by complex refactoring, fullstack coding, and debug capability. Paired with real developer notes and cost efficiency.",
      gateways: "All gateways",
      gatewaysNote: "Tested continuously with real API keys for latency, uptime, and model authenticity to filter out fake or throttled relays.",
      plans: "\u{1F4E6} Coding Plans & Packages",
      plansNote: "Pay-as-you-go vs monthly subscriptions without payment headaches.",
      posts: "AI coding \xB7 Building products \xB7 Going solo",
      postsNote: "Practical AI-assisted solo workflows, prompt tricks, and pitfall avoidance guides.",
      picks: "This week's picks",
      leaderboard: "Full Leaderboard",
      about: "About",
      categories: "Categories",
      data: "Data at a glance"
    },
    moreCodingModels: "View full coding model benchmarks",
    viewGateways: "View tested gateways & reviews",
    viewPlans: "View all Coding Plans & Packages",
    picksNote: 'Taking "{scene}" as the most common case: one pick regardless of cost, one for value, one for the cheapest that still works. Other scenarios are in the buying guide.',
    moreScenes: "See all scenario picks",
    viewFullTable: "See the full leaderboard",
    postsEmpty: "No articles yet.",
    dataSummary: "{count} models from {vendors} vendors. Prices from official pricing pages, scores from Artificial Analysis.",
    method: {
      title: "Where the data comes from",
      viewAbout: "Full methodology",
      source: "I copy prices and specs by hand from official vendor pricing pages; capability scores come from Artificial Analysis. Every figure carries the date I checked it.",
      missing: "Missing fields are left blank rather than guessed.",
      update: "I maintain this alone, so it lags. Check the vendor's own page before budgeting."
    },
    pending: "The data layer lands in a later phase. This is a structural preview."
  },
  categories: {
    overall: "Overall",
    cheapest: "Lowest Price",
    value: "Value",
    fastest: "Fastest",
    context: "Long context",
    coding: "Coding",
    chinese: "Chinese"
  },
  models: {
    title: "AI Model Leaderboard",
    subtitle: "Capability scores and official prices on one consistent yardstick, so you can tell which model to use and which one is actually worth it.",
    seoTitle: "AI Model Leaderboard - Capability and Price Comparison",
    seoDescription: "Compare large language models by capability score, input/output price, blended price, value index, output speed and context window. Every figure carries its source and check date.",
    tabsLabel: "Leaderboard categories",
    tabs: {
      overall: "Overall",
      value: "Value",
      cheapest: "Lowest Price",
      fastest: "Fastest",
      context: "Long context"
    },
    columns: {
      model: "Model",
      overall: "Score",
      input: "Input",
      output: "Output",
      blended: "Blended",
      value: "Value",
      tps: "Speed",
      ttft: "Latency",
      context: "Context"
    },
    filters: {
      vendor: "Vendor",
      reasoning: "Type",
      reasoningOnly: "Reasoning only",
      maxPrice: "Max blended price",
      noLimit: "No limit",
      reset: "Clear filters",
      scenePresets: "Presets:"
    },
    count: "Showing {shown} of {total} models",
    modelCount: "{count} models tracked",
    searchPlaceholder: "Search model or vendor (e.g. Claude, DeepSeek, Flash)...",
    podiumTitle: "Three common picks",
    podiumDesc: "One each for overall score, value and speed, all computed from the leaderboard data.",
    viewMode: {
      table: "Table",
      cards: "Cards"
    },
    scenes: {
      all: "All",
      coding: "Coding",
      reasoning: "Reasoning",
      budget: "Budget (\u2264\xA52)",
      longContext: "1M+ Context"
    },
    compareDrawer: {
      selected: "{count} models selected",
      checkedCount: "{count} selected for comparison",
      pickOneMore: "Pick 1 more",
      startCompare: "Compare Models",
      clear: "Clear",
      limitTip: "Max 3 models"
    },
    badges: {
      free: "Free",
      thinking: "Reasoning",
      deepThinking: "Deep Reasoning"
    },
    card: {
      addedToCompare: "Added",
      addToCompare: "+ Compare",
      overallScore: "Score",
      blendedPrice: "Blended",
      inputOutput: "Input / Output",
      contextWindow: "Context window",
      throughput: "Throughput",
      viewReview: "View full review"
    },
    noMatch: "No model matches the current filters. Try raising the price cap or clearing the vendor filter."
  },
  model: {
    seoTitle: "{name} - price, scores and when to use it",
    offerDescription: "Official list price per 1M input tokens",
    scores: "Capability scores",
    scoreNote: "The overall figure is the Artificial Analysis Intelligence Index - a composite index, not a percentage. The current leader sits around 63.",
    scoreMissing: "This model is not in the current Artificial Analysis top 25, so we have no capability score for it. That means no verifiable third-party data, not that the model is weak.",
    scoreDimensions: {
      overall: "Overall",
      coding: "Coding",
      reasoning: "Reasoning",
      chinese: "Chinese",
      agentic: "Agentic"
    },
    variantNote: 'Figures are taken from the "{variant}" reasoning effort; the same model scores and responds differently at other efforts.',
    pricing: "Pricing",
    priceItem: "Item",
    priceOfficial: "Official price",
    priceInput: "Input",
    priceOutput: "Output",
    priceCacheRead: "Cache read",
    priceCacheWrite: "Cache write",
    maxOutput: "Max output",
    priceNote: "Per 1M tokens. Blended price works out to CNY {blended} (USD converted at 1 USD = {rate} CNY, rate checked {date}). A dash means the vendor does not publish that item or does not bill that way.",
    perMillion: "per 1M tokens",
    tpsUnit: "tokens/sec",
    noData: "No verifiable data",
    scenes: "Good for",
    highlights: "Strengths",
    caveats: "Watch out for",
    backToList: "Back to leaderboard",
    tags: {
      reasoning: "Reasoning",
      openWeights: "Open weights",
      image: "Image input",
      audio: "Audio input",
      video: "Video input",
      free: "Free"
    },
    alternatives: {
      stronger: "Stronger at similar price",
      cheaper: "Similar quality, cheaper",
      neighbors: "Similar price",
      neighborsNote: "This model has no verifiable overall score, so we cannot compare capability. These are the closest by blended price."
    },
    blendedShort: "Blended",
    scoreShort: "Score"
  },
  compare: {
    title: "Compare models",
    subtitle: "Put two to four candidates side by side. Your selection is written into the URL, so one link carries the whole comparison.",
    seoTitle: "Compare AI Models - Specs and Prices Side by Side",
    seoTitleWith: "{names} compared",
    seoDescriptionWith: "Side-by-side comparison of {names}: capability scores, input/output pricing, blended cost, context window, and inference speed.",
    seoKeywords: "AI model comparison, LLM pricing comparison, model specs side by side, API token cost comparison",
    pick: "Pick models to compare (up to {max})",
    overflow: "At most {max} models at a time; the extras were ignored - any more and the table becomes unreadable.",
    needMore: "Pick at least two models to compare.",
    field: "Field",
    modalities: "Input modalities",
    summary: "In one line",
    yes: "Yes",
    no: "No",
    billingTitle: "Billing differences"
  },
  changes: {
    title: "Model change log",
    subtitle: "Price adjustments, promotions starting and ending, models added and retired. Once you have picked a model, these are what blindside your bill.",
    seoTitle: "AI Model Price Changes and Upcoming Adjustments",
    seoDescription: "Track price adjustments, expiring promotions, newly listed and retired AI models, including announced future changes.",
    asOf: "As of {date}",
    upcoming: "Already announced",
    upcomingNote: "Changes vendors have already published, buried in the footnotes of their pricing pages. Anything under 30 days out is flagged in red.",
    upcomingEmpty: "None of the tracked models has a price change with a published date.",
    history: "What has changed",
    historyNote: "Only changes I actually verified myself, starting from the day I began tracking. No backfilling. Gaps stay gaps - inventing a fuller history would be easy, and I wouldn't trust this site myself afterward.",
    historyEmpty: "No changes recorded yet.",
    daysLeft: "{days} days left ({date})",
    today: "today",
    noDate: "No end date published",
    effect: {
      rise: "Rises from {from} to {to} per 1M tokens when it expires",
      riseUnknown: "Currently {from} per 1M tokens; the post-expiry price is not published",
      discountEnds: "Returns from the promo rate {to} to the standard {from} per 1M tokens",
      discountEndsUnknown: "Standard rate {from} per 1M tokens; the promo end date is not published"
    },
    kinds: {
      priceUp: "Price up",
      priceDown: "Price down",
      modelAdded: "Added",
      modelRemoved: "Retired",
      promo: "Promotion",
      score: "Score update",
      other: "Other"
    }
  },
  switch: {
    indexTitle: "Switch to something cheaper",
    indexSubtitle: "Pick the model you are on today and see what can replace it, how much you would save, and what to watch out for.",
    indexSeoTitle: "AI Model Alternatives - Switch to Something Cheaper",
    indexNote: "The most expensive models come first - if you are here you are probably worried about the bill, and that is where the headroom is.",
    groups: {
      expensive: "Expensive (blended over CNY 30)",
      mid: "Mid (CNY 10-30)",
      cheap: "Cheap (under CNY 10)"
    },
    title: "Cheaper alternatives to {name}",
    subtitle: "Models that match or suffice for what {name} does, at a lower price - plus the billing differences to know before you switch.",
    seoTitle: "Cheaper alternatives to {name} - what you save and how to switch",
    seoDescription: "Which cheaper models can replace {name}? Compare scores, blended prices and billing differences, with a checklist for verifying before you switch.",
    saves: "saves {percent}%",
    noScore: "No score yet",
    current: "Current model",
    viewDetail: "Full specs",
    otherModels: "Try another model",
    none: "On current data there is nothing clearly cheaper and still capable enough to replace {name}. It may already be near the value frontier.",
    sections: {
      cheaper: "Same level, cheaper",
      cheaperNote: "Score matches or beats your current model at a lower price. This tier is usually a straight swap.",
      deepCut: "Deep cut",
      deepCutNote: "A fifth of the price or less. Capability does drop; whether that matters depends on your task - I don't have per-dimension coding scores, so that question is yours to answer by testing.",
      stronger: "Same price, stronger",
      strongerNote: "Similar price, higher score. Start here if you are switching because quality is not good enough.",
      neighbors: "Similar price",
      neighborsNote: "This model has no verifiable score, so capability cannot be compared. These are the closest by blended price."
    },
    warnings: {
      tiers: "Tiered pricing: the rate jumps once input passes {value} tokens, so long-context work must be costed per tier.",
      timeWindows: "Time-of-day pricing: {value} is cheaper. Shifting offline work there cuts the bill outright.",
      promo: "{value}",
      batch: "The batch endpoint runs at about {value}% of the standard rate - use it for anything not time-critical.",
      cache: "Cache is billed by storage time rather than per write, so the longer it lives the more it costs. Not comparable to per-write pricing.",
      modality: "{value} input is priced separately and higher - multimodal workloads cannot be estimated from the text rate.",
      unstructured: "We have not yet verified this model's billing rules in structured form. It may have tiered or time-of-day pricing - check the vendor page before switching."
    },
    verify: {
      title: "Verify before you switch",
      step1: "Take three to five tasks you have actually run and feed the exact same inputs to the candidate.",
      step2: 'Do not judge "is the answer better" - judge "does it break": format compliance, detail loss in long context, tool-call argument correctness.',
      step3: "Put both outputs side by side. Over 10% failures, do not switch. Under 10%, run it on a non-critical path for a week first.",
      caveat: "That overall score comes from a general third-party leaderboard and says nothing about your specific task - I've said this on a few other pages, but it matters most here. The savings are certain; whether it's good enough is something only your own test can tell you."
    }
  },
  about: {
    badge: "Solopreneur AI Guide",
    title: "About Hoxi",
    subtitle: "Harness AI, One-Person Army, Sustainable Building \u2014 A full-stack engineer\u2019s solopreneur playbook.",
    seoTitle: "About Hoxi - The Solopreneur AI Guide & Founder Notes",
    explore: "Solopreneur Roadmap",
    githubWriting: "Personal Essays & Memoir (GitHub)",
    authorName: "Coller",
    authorRole: "Solo Builder",
    authorIntro: "I am Coller. A full-stack engineer building GoPanel, Qingpu AI, and this platform. Focusing on a sustainable one-person business model powered by AI.",
    tagSolo: "Indie Full-Stack",
    tagAi: "AI Cost & Model Selection",
    tagAudit: "Production Tested",
    why: {
      title: 'Why Solopreneurship? The Paradigm Shift of "One-Person Army"',
      p1: "In the past, indie makers constantly struggled with an impossible trilemma: great product ideas but overwhelmed by coding, finishing development but struggling with distribution, getting traction but buried by DevOps, support tickets, and server bills.",
      p2: 'Today, generative AI and agents have radically reduced the marginal cost of building and shipping. By leveraging AI properly, a single person can match the output of a 5-to-10-person agile team. Being a "one-person army" is no longer just a metaphor, but a viable, sustainable lifestyle for modern builders.'
    },
    pillars: {
      title: "What Hoxi Offers: Four Pillars for the Solopreneur",
      p1: "1. Identify Your Blindspots (Readiness Assessment): Diagnose your strengths and bottlenecks across product, engineering, audience acquisition, and monetization.",
      p2: "2. Demystify AI Costs (Model Benchmarks & Savings): AI is your core production cost. I track official vendor pricing, benchmark latency, and dual-model cost routing to help cut token spend by 50%\u201380%.",
      p3: "3. Minimalist Full-Stack Arsenal (Tools & Agent Skills): Tested workflows for coding, Agent skills, hosting, domain setup, automated CI/CD, and global billing \u2014 straightforward and ready to deploy.",
      p4: "4. Unvarnished Production Logs (Engineering Blog & Live Ledgers): Real architecture write-ups, verified compute ledgers, launch retrospectives, and unit-economics breakdowns from daily solo operations."
    },
    values: {
      title: "The Philosophy of Sustainable Building",
      p1: "Many indie founders inadvertently turn themselves into 24/7 burned-out freelancers, losing sight of why they went independent in the first place.",
      p2: "A genuine one-person business is about taking back agency over your life\u2014using AI leverage to ship valuable software while making a living with peace of mind. The goal of running solo with AI is freedom and dignity."
    },
    principles: {
      title: "My Principles: Authenticity, Transparency, Zero Hype",
      p1: "No get-rich-quick nonsense: You won't find fake promises or hype courses here. Building a one-person business is serious work requiring solid code, genuine distribution, and clear unit economics.",
      p2: "Verifiable data & candid opinions: Pricing is cross-checked against official documentation, tools and workflows are tested hands-on, and subjective opinions are explicitly marked as editorial notes.",
      p3: "Solo, yet not alone: Solopreneurship can be an isolating journey. We maintain an intimate community for like-minded builders to share notes, collaborate, and grow together."
    }
  },
  posts: {
    title: "Blog",
    subtitle: "Notes on AI coding, building products and running a one-person company.",
    seoTitle: "Blog - Hoxi",
    seoDescription: "Coller's notes on AI coding, building products and running a one-person company.",
    empty: "No articles published yet.",
    checkBackLater: "New articles will show up here.",
    allCategories: "All",
    category: "Category",
    categoryEmpty: "No articles in this category yet.",
    views: "{count} views",
    toc: "Contents",
    pagination: "Article pagination",
    previous: "Previous",
    next: "Next",
    backToList: "Back to all articles",
    like: "Like",
    likePrompt: "Found this helpful? Give it a like"
  },
  cheap: {
    title: "Cheap AI Models: A Buying Guide",
    subtitle: "Three picks per scenario: the best regardless of cost, the one most people should pick, and how cheap you can actually go.",
    seoTitle: "Cheap AI Models - How to Pick One That Is Actually Good",
    seoDescription: "Scenario-based recommendations for cheap, capable AI models: coding, long documents, batch processing, translation. With price comparison and cost-saving tactics.",
    basisTitle: "How these picks were made",
    basisNote: "Prices and context windows come from vendor pricing pages; scores and speed come from the Artificial Analysis leaderboard - I'll stand behind those as verifiable. But I don't have per-dimension scores for coding, Chinese or agentic work, so any judgement about those is my own editorial call, flagged per scenario below. Before you ship, run your own task through the candidates - don't just take my word for it.",
    basisLabel: "Basis: ",
    tiers: {
      best: "Best",
      value: "Value",
      budget: "Cheapest"
    },
    tableTitle: "Cheapest models",
    tableNote: "The 15 lowest blended prices. Cheap is not the same as good enough - read it alongside the score. A dash means there is no verifiable score for that model.",
    viewFullTable: "See the full leaderboard",
    tipsTitle: "How to spend less",
    tips: {
      cache: {
        title: "Cache whatever does not change",
        body: "Cache hits typically cost about a tenth of the input price. System prompts, code bases and long documents that ride along on every call belong in the cache. Watch the billing model: some vendors charge for cache writes, others charge for cache storage per hour."
      },
      routing: {
        title: "Route by difficulty instead of using one model for everything",
        body: "Send classification, extraction and formatting to a cheap tier and reserve the flagship for steps that genuinely need reasoning. In most agent pipelines fewer than one step in five needs top-tier capability."
      },
      effort: {
        title: "Turn the reasoning effort down",
        body: "Max and medium effort cost the same per token but differ hugely in how many thinking tokens get produced, and in time to first token. For tasks that do not need deep reasoning, lowering the effort is both cheaper and faster."
      },
      batch: {
        title: "Use batch endpoints and off-peak windows",
        body: "Several vendors price batch calls at half rate, and DeepSeek halves prices during off-peak hours. Offline work that is not time-critical should run there."
      },
      tiers: {
        title: "Watch for tiered and promotional pricing",
        body: "Many models change price band once the input passes a threshold, sometimes doubling. Others are running limited-time promotions that expire. Base long-term estimates on the post-promotion price."
      },
      tokenizer: {
        title: "Compare tokens per text, not just price per token",
        body: "Tokenizers differ between vendors, and the same Chinese passage can differ by around 30% in token count. A lower unit price does not guarantee a lower bill - run your own corpus through each candidate and compare the totals."
      }
    }
  },
  gateways: {
    title: "AI Gateway Comparison",
    seoTitle: "AI Gateway Comparison - latency, uptime and pricing",
    seoDescription: "Compare AI API gateways reachable from China: latency, uptime, supported models and pricing, with Cursor / Cline setup."
  },
  savings: {
    title: "AI Compute Savings Guide",
    seoTitle: "AI Compute Savings Guide - Hoxi",
    seoDescription: "Official model prices and coding plans compared, plus how to choose by usage.",
    decisionBadge: "How I choose",
    decisionDesc: "This is my own judgement, not a measured result.",
    rule1Title: "Light usage: pay as you go",
    rule1Desc: "If you don't use much, a $20\u201340 monthly plan mostly goes unused. Pay for what you use.",
    rule2Title: "Coding every day: get a coding plan",
    rule2Desc: "With heavy completions and multi-file edits every day, flat plans like Cursor or GitHub Copilot work out cheaper.",
    rule3Title: "Batch jobs: try cheap models first",
    rule3Desc: "For batch processing and long documents, run a Chinese or lightweight model first; if it is good enough, skip the flagship. See the leaderboard for price gaps.",
    modelsSectionTitle: "Model capability and price",
    modelsSectionNote: "Top four by value (overall score \xF7 blended price); scores from Artificial Analysis.",
    viewAllModels: "Full leaderboard",
    gatewaysSectionTitle: "Gateways",
    gatewaysSectionNote: "Latency, uptime and price. AI is my own gateway.",
    viewAllGateways: "All gateways",
    plansSectionTitle: "Coding plans",
    plansSectionNote: "Quotas, supported models and limits.",
    viewAllPlans: "All plans",
    switchCardTitle: "Smart Model Alternatives",
    switchCardDesc: "Find budget-friendly alternatives that deliver 90% of the capability at 10% of the cost.",
    changesCardTitle: "Price Drop Tracker",
    changesCardDesc: "Track vendor price cuts and promotional discounts in real time to capture compute dividends."
  },
  readiness: {
    title: "Solopreneur Readiness Assessment",
    subtitle: "12 scenario questions to see what you are still missing for a one-person company.",
    seoTitle: "Solopreneur Readiness Assessment - are you ready to go solo?",
    seoDescription: "For developers, PMs and other IT people: 12 scenario questions on validation, delivery, distribution, cost and mindset.",
    authorName: "Coller",
    authorInitial: "C",
    testedCount: "{count} people tested",
    badgeMeta: "12 scenario questions \xB7 about 3 minutes",
    testedShort: "{count} tested",
    chooseRole: "Pick your role",
    whyTitle: "Why questions by role, not a personality test",
    whyP1: "Most startup assessments ask whether you have leadership or can endure solitude, and everyone picks the flattering answer. I care more about this: the role you came from tends to leave habits behind.",
    whyP2Prefix: "Below are the 12 questions for",
    whyP2Suffix: "When you finish you get a five-dimension radar and a 7-day action list for your weakest dimension.",
    resumeBtn: "Continue {role} progress (answered {answered} / {total})",
    restartBtn: "Start over",
    startBtn: "Start the {role} assessment",
    dimensionsTitle: "What the five dimensions measure",
    currentRole: "Current role:",
    switchRole: "Switch role",
    progressLabel: "Progress: question {current} / {total}",
    jumpTip: "Jump to question {index}",
    questionIndex: "Question {current} / {total}",
    focusLabel: "Focus:",
    realFeedback: "Real take:",
    prevBtn: "Previous",
    nextBtn: "Next",
    viewReport: "View full diagnostic report",
    radarLabel: "One-person company five-dimension capability radar",
    percentilePrefix: "Higher than",
    percentileSuffix: "% of testers in this role",
    adviceLabel: "Coller's note:",
    dimensionsHeading: "Five dimensions",
    fullScoreNote: "Out of 100",
    scoreValue: "{score} pts",
    archetypeHeading: "Which type are you",
    prosLabel: "Your strengths:",
    consLabel: "Common pitfalls:",
    warningHeading: "Watch out",
    strongestLabel: "Strongest dimension",
    weakestLabel: "Weakest dimension",
    roleSpecific: "{role} track",
    hazardHeading: "Common habits for this role",
    prescriptionHeading: "What to change",
    blindspotHeading: "Weakest dimension \xB7 7-day action plan",
    blindspotIntro: "Targeting your lowest-scoring dimension:",
    causeLabel: "Why:",
    nextSevenDays: "What you can do in the next 7 days",
    arsenalHeading: "Tools and guides for this gap:",
    communityBadge: "Talk to Coller",
    communityTitle: "Want to talk one-person companies with other {role} folks?",
    communityDesc: "Add me on WeChat and I will pull you into the one-person company group.",
    communityBtn: "Add Coller on WeChat / Join group",
    restartOther: "Take it again with another role",
    copyBtn: "Copy result",
    copiedBtn: "Copied",
    toolboxBtn: "Toolkit",
    copyHeader: "\u3010One-Person Company Readiness \xB7 hoxi.ai\u3011",
    copyRole: "Role: {role}",
    copyScore: "Overall: {score} / 100 \xB7 {tier}",
    copyPercentile: "Same-role ranking: above {percentile}% of testers",
    copyArchetype: "Archetype: {name} ({tagline})",
    copyDivider: "--------------------------",
    copyDimensionsTitle: "Five-dimension breakdown:",
    copyDimension: "\u2022 {name}: {score} pts",
    copyStrongest: "Top strength: {name}",
    copyWeakest: "Weakest: {name}",
    copyAdvice: "Coller's note: {advice}",
    copyUrl: "Assessment: https://hoxi.ai/readiness",
    matchBadge: "AI Project Matchmaking \xB7 5 Roles \xD7 5D Fit",
    matchHeading: "Top 3 Profitable Projects Matched for You",
    matchSubheading: "Ranked by your role affinity and 5D capability profile across our battle-tested & Toolify benchmark library\u2014with exact monetization models and token cost ledgers:",
    matchViewAll: "View All Project Breakdowns",
    matchScoreLabel: "{score}% Match",
    matchWhyLabel: "Why It Fits You:",
    matchMonetizeLabel: "How to Make Money with It:",
    matchCostLabel: "Compute & Cost Ledger:",
    matchActionLabel: "Week-1 Launch Action:",
    matchReadBlogBtn: "Read Breakdown Blog",
    matchInspectBtn: "Inspect"
  },
  projects: {
    title: "Project Playbooks",
    subtitle: "Every solo project broken down into business logic, monetization, required capabilities, and step-by-step execution via blog deep dives.",
    seoTitle: "Solo Project Playbooks \u2014 Monetization Logic, Capabilities & Execution Guide",
    seoDescription: "Real-world solo AI project breakdowns: business logic, monetization models, compute bills, required capabilities, and step-by-step blog guides.",
    badge: "PROJECT PLAYBOOKS",
    highlightsLabel: "Monetization & Execution Breakdown",
    internalUse: "Internal Core",
    recommendBtn: "Connect",
    recommendTip: "Breaking down projects I run solo. Reach out if you are building a one-person business too.",
    feedbackTitle: "Send Feedback to Author",
    feedbackDesc: "Share feature requests, partnership ideas, or questions directly with me.",
    feedbackPlaceholder: "Write your thoughts or ideas here...",
    submitFeedback: "Submit",
    contactAuthor: "Contact Author",
    viewSite: "Visit Project",
    viewGithub: "GitHub Source",
    viewStory: "Read Deep-Dive Blog",
    modelUsed: "Core Models & Compute",
    monthlyCost: "Monetization & Compute Ledger",
    techStack: "Required Capabilities & Stack",
    author: "Creator",
    emptyTitle: "No projects yet",
    emptyDesc: "Nothing in this category yet.",
    loopTitle: "How to Use This Page: The Solo Project Loop",
    loopStep1Title: "01 \xB7 Understand the Logic",
    loopStep1Desc: "See whose pain point it solves and why one person + AI can deliver it.",
    loopStep2Title: "02 \xB7 Check Unit Economics",
    loopStep2Desc: "Review pricing models, ARPU, and real monthly AI compute bills.",
    loopStep3Title: "03 \xB7 Audit Your Capabilities",
    loopStep3Desc: "Check what engineering, product, or growth skills are required.",
    loopStep4Title: "04 \xB7 Follow the Blog SOP",
    loopStep4Desc: "Read the linked blog deep dive and equip Hoxi Skills & Tools to execute.",
    logicLabel: "Core Business Logic",
    readinessBtn: "Test My Capability Gaps",
    blogGuideBtn: "All Breakdown Blogs"
  },
  comment: {
    title: "Discussion & Comments",
    subtitle: "Share your thoughts, experiences and feedback.",
    placeholder: "Leave a comment...",
    authorPlaceholder: "Your nickname *",
    emailPlaceholder: "Email (optional, for avatar)",
    urlPlaceholder: "Website or GitHub (optional)",
    loginWithGithub: "Sign in with GitHub",
    submit: "Post Comment",
    submitting: "Submitting...",
    reply: "Reply",
    cancel: "Cancel",
    replyTo: "Reply to {name}",
    empty: "No comments yet. Be the first to share your thoughts.",
    success: "Comment posted successfully",
    pendingNotice: "Comment submitted. It will be published after review.",
    underReview: "Under Review",
    loginAs: "Logged in as: {name}",
    requireNickname: "Please enter your nickname",
    v2exDiscussion: "From V2EX community discussion, click to view topic",
    linuxdoDiscussion: "From LINUX DO community discussion, click to view topic",
    viewOriginal: "Original Topic"
  },
  blog: {
    notFound: "Post Not Found",
    notFoundDesc: "This post might have been removed or the URL is incorrect.",
    returnBlog: "Back to Blog"
  },
  layout: {
    communityBtn: "Contact",
    communityShort: "Contact",
    userMenu: "Account & contact menu",
    githubTitle: "GitHub Repository",
    toggleTheme: "Toggle color mode",
    switchLang: "Switch language",
    expandSavingsMenu: "Expand savings menu"
  },
  contactModal: {
    badge: "Direct Contact & Community",
    title: "Contact & Connect",
    subtitle: "Reach out directly via WeChat or Email, or follow our official updates.",
    wechatTitle: "WeChat & Community",
    wechatBadge: "Direct Chat",
    wechatIdLabel: "WeChat:",
    copyWechat: "Copy ID",
    copied: "Copied",
    emailLabel: "Email:",
    copyEmail: "Copy Email",
    tip1: 'Note "Hoxi" when adding on WeChat to join the Solo Builder group',
    tip2: "Discuss indie products, AI engineering, and global SaaS",
    tip3: "Direct exchange with zero spam",
    oaTitle: "WeChat Official Account",
    oaBadge: "Deep Dives",
    oaScanTitle: "Follow [Hoxi]",
    oaScanDesc: "Scan with WeChat to read in-depth model benchmarks and solo builder field notes.",
    oaScanNote: 'Reply "Group" to get the community invite',
    oaFooter: "Regular breakdowns of real product metrics and LLM selection",
    footerLeft: "Direct communication \xB7 Zero spam",
    closeLabel: "Close",
    tabInquiry: "Leave a Message",
    tabHistory: "My Inquiries",
    tabDirect: "WeChat & Direct",
    catPresales: "Product Inquiry",
    catCooperation: "Partnership",
    catFeedback: "Tool Submission & Feedback",
    catTechnical: "Technical Support",
    nameLabel: "Your Name",
    namePlaceholder: "e.g. Alex / Indie Builder",
    contactEmailLabel: "Email Address",
    contactEmailPlaceholder: "Email for receiving our reply (Recommended)",
    contactInfoLabel: "WeChat / Telegram / Other",
    contactInfoPlaceholder: "Optional, e.g. WeChat ID or Telegram handle",
    contentLabel: "Message",
    contentPlaceholder: "Tell us about your question, partnership idea, or issue. We will reply and notify you via email...",
    submitBtn: "Submit Inquiry",
    submittingBtn: "Submitting...",
    submitSuccessTitle: "Inquiry Submitted!",
    submitSuccessDesc: "Your reference number is {ticketNo}. You will receive an email when we reply, or you can track and reply right here anytime.",
    viewThreadBtn: "View Thread",
    newInquiryBtn: "New Inquiry",
    emptyHistory: "No inquiries yet",
    emptyHistoryHint: "Once submitted, your inquiries are saved in this browser or linked to your account.",
    lookupPlaceholder: "Reference # (e.g. TK-20261025-1234)",
    backToList: "Back to list",
    replyPlaceholder: "Write a follow-up message...",
    sendReplyBtn: "Send Reply",
    sendingReplyBtn: "Sending...",
    statusOpen: "Open",
    statusInProgress: "In Progress",
    statusWaitingUser: "Awaiting Reply",
    statusAutoResolved: "AI Suggested",
    statusResolved: "Resolved",
    statusClosed: "Closed",
    senderUser: "Me",
    senderAdmin: "Coller (Founder)",
    senderBot: "AI Assistant",
    senderSystem: "System"
  },
  homeCta: {
    downloadMac: "Download Hoxi for macOS",
    leaderboard: "Model Leaderboard",
    savings: "Compute Savings",
    readiness: "Solopreneur Test",
    blog: "Engineering Blog",
    endorsement: "Built-in Go Native Agent Engine \xB7 Native Wails Host \xB7 Git Worktree isolation"
  },
  desktop: {
    downloadMacArm64: "Download for macOS (Apple Silicon)",
    downloadWindows: "Download for Windows (x64)",
    downloadLinux: "Download for Linux (x64)",
    downloadDefault: "Download Hoxi Desktop",
    platformMac: "macOS (Apple Silicon)",
    platformWindows: "Windows (x64)",
    platformLinux: "Linux (x64)",
    osMac: "macOS",
    osWindows: "Windows",
    osLinux: "Linux",
    morePlatforms: "Other Platforms",
    mirrorGlobal: "GitHub Releases",
    sourceCode: "GitHub Source",
    archBadge: "WORKSPACE",
    archTitle: "Three-Pane Native Workspace, Built for Speed",
    archSubtitle: "Worktrees on the left, live steering in the center, diffs, browser & terminal on the right.",
    mockLeftTitle: "WORKTREES",
    mockCenterTitle: "TIMELINE \xB7 STEER",
    mockRightTitle: "DIFFS \xB7 BROWSER \xB7 XTERM",
    mockStatusBusy: "Running",
    mockSteerHint: "Steer mid-stream or press Esc to stop...",
    mockGateTitle: "Safety Gate \xB7 Ask",
    mockMergeBtn: "1-Click Merge",
    soloBannerBadge: "SOLO BUILDER",
    soloBannerTitle: "Building Products Solo?",
    soloBannerDesc: "Readiness test, verified LLM prices, and solo builder field notes.",
    soloBannerCta: "Explore Solo Portal \u2192",
    bentoDesktopTitle: "Hoxi Desktop",
    bentoDesktopDesc: "Single-bundle install. Isolate parallel sessions per worktree, or race 2\u20134 models and merge the cleanest diff.",
    bentoStatRam: "~30 MB RAM",
    bentoStatStart: "0.2s Cold Start",
    bentoStatCli: "Multi-CLI Handoff",
    bentoStatLicense: "No Login \xB7 Offline Ready",
    bentoArchNote: "macOS (Apple Silicon) \xB7 Windows (x64) \xB7 Linux (x64)",
    bentoCliTitle: "Multi-CLI Handoff",
    bentoCliDesc: "Runs native Go by default\u2014hot-swap to Claude Code, Codex or Gemini on rate limits.",
    bentoMobileTitle: "E2EE Mobile Control",
    bentoMobileBadge: "E2EE",
    bentoMobileDesc: "Scan to pair, review diffs & approve commands away from desk\u2014plus open-source Remote APK.",
    bentoModelTitle: "100% BYOK \xB7 Live Model Prices",
    bentoModelDesc: "Zero markup on your own keys or Ollama, paired with verified model benchmarks.",
    bentoOpenTitle: "No Login \xB7 OS Sandbox",
    bentoOpenDesc: "Silent offline mode built in, with pre-run safety gates and Seatbelt sandboxing.",
    pillarsBadge: "CORE CAPABILITIES",
    pillarsTitle: "Six Details Built for Real Engineering",
    pillarsSub: "Fast, isolated, local-first, and verifiable on your own machine.",
    p1Tag: "Lightweight Core",
    p1Title: "~30 MB RAM, 0.2s cold start",
    p1Desc: "In-process Go agent engine and embedded SQLite in one binary\u2014no Electron bloat, no mandatory login, full offline mode.",
    p2Tag: "Parallel & Arena",
    p2Title: "Isolated worktrees & model arena",
    p2Desc: "Every thread gets its own Git worktree. Race 2\u20134 models side by side and merge the winning diff in one click.",
    p3Tag: "Multi-CLI Continuity",
    p3Title: "Switch runtimes without losing context",
    p3Desc: "Hot-swap between the Go engine and major coding CLIs mid-session, or import existing local threads with project memory.",
    p4Tag: "Beyond the Chatbox",
    p4Title: "Built-in browser, app control & cron",
    p4Desc: "Drive a persistent Chrome window or logged-in tabs via Chrome Link, automate native apps with per-app consent, and run schedules.",
    p5Tag: "Cost & Stability",
    p5Title: "Dual-model routing & cache protection",
    p5Desc: "100% BYOK and Ollama-ready. Pair an orchestrator with a fast executor to cut spend while bypassing local proxy 502s.",
    p6Tag: "Safety & Remote",
    p6Title: "Seatbelt sandbox & E2EE mobile approvals",
    p6Desc: "Intercept destructive commands and secret reads before execution. Lock unattended runs inside Seatbelt and approve remotely over E2EE.",
    tabWorktree: "01 \xB7 Worktree & Arena",
    tabHandoff: "02 \xB7 CLI Handoff",
    tabAutomation: "03 \xB7 Browser & Apps",
    tabSteer: "04 \xB7 Seatbelt Sandbox",
    tabMobile: "05 \xB7 E2EE Mobile",
    faqBadge: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faqSub: "Direct answers on architecture, privacy, offline use, and cost.",
    faq1Q: "Do I need OpenCode or external CLIs installed first?",
    faq1A: "No. Hoxi ships with an in-process Go native agent engine\u2014plug in your API key or Ollama and start coding immediately, or switch to Claude Code, Codex, and Gemini CLI whenever you want.",
    faq2Q: "How is Hoxi different from Cursor or Claude Code?",
    faq2A: "Keep your editor and Claude Code. Hoxi brings sessions, isolated worktrees, code review and approvals together, and lets you hand off work between CLIs.",
    faq3Q: "Do I need an account? Can I work offline?",
    faq3A: "Local development needs no account. Set up a local model such as Ollama first to work offline. Cloud models, online tools and remote tunnels need a network.",
    faq4Q: "Where does my code go? Who controls execution?",
    faq4A: "Your workspace lives on your computer. Cloud models receive prompts and relevant code context through your chosen provider or gateway. Local approval policies govern sensitive commands. OS sandbox support varies by platform.",
    faq5Q: "How does mobile remote control connect? Do third parties see my code?",
    faq5A: "Pair from the desktop and connect over LAN or a configured tunnel. With end-to-end encryption enabled, a relay cannot read the payload but can still see metadata such as timing and traffic volume.",
    faq6Q: "How is Hoxi priced? Is there any token markup?",
    faq6A: "The desktop and CLI core is licensed under Apache-2.0. With a direct API key, your provider bills you without a Hoxi markup. Optional extensions and online services may cost extra."
  },
  download: {
    heroEyebrow: "HOXI DESKTOP \xB7 GO + WAILS NATIVE",
    title: "Download Hoxi",
    subtitle: "Built-in Go native engine in a single binary\u2014no login required. Installers, CLI scripts, and SHA-256 checksums synced live.",
    seoTitle: "Download Hoxi for macOS, Windows, Linux, iOS and Android",
    seoDescription: "Get Hoxi Desktop for macOS, Windows or Linux, CLI install commands, SHA-256 checksums and release notes. Pair Hoxi Mobile for iOS or Android with your computer.",
    latestLine: "Latest release v{version} \xB7 {date}",
    latestBadge: "Latest",
    currentDevice: "This device",
    detectedDevice: "Detected OS",
    versionLabel: "Version",
    releasedLabel: "Released",
    sizeLabel: "Size",
    minSystem: "Requires macOS {version} or later",
    archMac: "Apple Silicon (arm64, macOS 13+) \xB7 .dmg",
    archMacX64: "Intel (x64, macOS 13+) \xB7 .dmg",
    archWindows: "Windows 10/11 (x64) \xB7 setup.exe / .zip",
    archWindowsArm64: "Windows 11 (ARM64) \xB7 setup.exe / .zip",
    archLinux: "x64 \xB7 Desktop / Headless Host (.tar.gz)",
    assetMacArm64: "macOS (Apple Silicon)",
    assetMacX64: "macOS (Intel x64)",
    assetWindowsX64: "Windows (x64)",
    assetWindowsArm64: "Windows (ARM64)",
    assetLinuxX64: "Linux (x64)",
    allPackagesTitle: "All Desktop Builds",
    allPackagesSub: "Direct installers",
    shaCopied: "Copied",
    altMirror: "Alternate mirror",
    browseReleases: "Browse releases",
    githubAllReleases: "All GitHub Releases",
    checksumNote: "File sizes and SHA-256 checksums sync straight from the release pipeline.",
    cliTitle: "One-Line CLI Install",
    cliSubtitle: "Verifies SHA-256 automatically and links hoxi onto your PATH.",
    cliUnixLabel: "macOS / Linux",
    cliWindowsLabel: "Windows PowerShell",
    cliCopy: "Copy",
    cliCopied: "Copied",
    cliNote: "Supports pinned versions, custom mirrors, and clean uninstall. Scripts live openly under scripts/ on GitHub.",
    desktopSectionTitle: "Hoxi Desktop \xB7 Native Workspace",
    mobileBadge: "MOBILE \xB7 E2EE REMOTE",
    mobileTitle: "Download Hoxi Mobile",
    mobileSubtitle: "Follow sessions, review diffs, and approve safety gates away from your desk over end-to-end encryption.",
    mobileIosTitle: "Hoxi for iOS (iPhone)",
    mobileIosArch: "Count-only approval alerts and voice input",
    mobileIosIpa: "This IPA requires valid signing and cannot be installed directly from Safari.",
    mobileAndroidTitle: "Hoxi for Android",
    mobileAndroidArch: "Direct APK \xB7 LAN-first & automatic tunnel failover",
    mobileStatusBadge: "Download unavailable",
    mobileRemoteBadge: "OPEN SOURCE ARCHIVE",
    mobileRemoteTitle: "Moving from Hoxi Remote",
    mobileRemoteDesc: "Hoxi Remote is no longer maintained. Revoke the old pairing on your desktop, install Hoxi Mobile separately and pair it again.",
    mobileRemoteCta: "View archived source",
    mobileF1Title: "QR Pairing \xB7 E2EE",
    mobileF1Desc: "Pair via QR or 6-digit code with LAN-first direct connections and encrypted tunnel fallback.",
    mobileF2Title: "Count-Only Push",
    mobileF2Desc: "Push notifications carry pending counts only\u2014never code or commands. Review full context in-app.",
    mobileF3Title: "Sessions + Diffs",
    mobileF3Desc: "Follow development progress and review worktree changes on your phone.",
    mobileNotifyBtn: "Ask about availability",
    historyTitle: "Release history",
    historySub: "Localized release notes and installers synced live from published releases.",
    upgradeNotesLabel: "Upgrade Notes",
    showAllReleases: "Show all {count} releases",
    showFewerReleases: "Show fewer releases",
    historyNoNotes: "No release notes for this version.",
    historyEmpty: "No releases published yet.",
    allVersions: "All installers & mobile"
  },
  soloPage: {
    badge: "One-Person AI Company \xB7 Playbook & Benchmarks",
    titleLine1: "Ship Like a Team of Ten,",
    titleLine2: "Run on a Solo Budget",
    subtitle: "AI readiness test, verified LLM prices, indie developer tools, and real-world engineering field notes.",
    endorsement: "Solo builder logs \xB7 Built for indie developers shipping in public",
    seoTitle: "Solo Builder Hub \u2014 One-Person AI Company Guide | Hoxi",
    seoDescription: "AI readiness assessment, LLM cost optimization, indie developer toolstack, and engineering notes for one-person AI companies."
  },
  homeSidebar: {
    authorAvatar: "H",
    authorName: "Coller",
    authorInitial: "C",
    authorRole: "Creator of Hoxi",
    communityBtn: "Contact & Connect",
    aboutMe: "About Me",
    projectsTitle: "Active Projects",
    projectsAll: "All Projects",
    dataTitle: "Dataset",
    dataSummary: "Tracking {models} models across {vendors} vendors",
    blogTitle: "Engineering & Solopreneur Blog",
    blogAll: "All Posts"
  },
  homeReadiness: {
    badge: "Readiness Assessment",
    title: "Ready to Build a One-Person AI Company?",
    subtitle: "12 real-world scenario questions to uncover your blind spots across validation, delivery, distribution, compute costs, and resilience.",
    roleLabel: "Tailored by role:",
    roleEng: "Engineer",
    rolePm: "Product Manager",
    roleDesign: "Designer",
    roleGrowth: "Growth & Ops",
    roleTrade: "Cross-Border / Trade",
    startBtn: "Start Assessment",
    durationNote: "No login required \xB7 ~3 mins",
    dimTitle: "5 Core Dimensions",
    dimSample: "Preview",
    dimCta: "See what each dimension measures \u2192",
    dim1Name: "Validation & Monetization",
    dim1Focus: "MVP Paid Validation",
    dim2Name: "Full-Stack AI Delivery",
    dim2Focus: "End-to-End Shipping",
    dim3Name: "Distribution & Growth",
    dim3Focus: "Cold-Start Traction",
    dim4Name: "Compute Cost Leverage",
    dim4Focus: "Token Economics",
    dim5Name: "Mental Runway & Grit",
    dim5Focus: "Stop-Loss & Focus"
  },
  homeSavings: {
    title: "Model Capabilities & Pricing",
    subtitle: "Official floor prices, capability scores, and value benchmarks compared side by side.",
    viewAll: "View All Models",
    dataGlance: "Verified Benchmarks & Pricing",
    tabGateways: "Gateways",
    tabModels: "Models",
    tabPlans: "Coding Plans",
    colGateway: "Gateway",
    colLatency: "Latency",
    colUptime: "Uptime",
    colPrice: "Ref Price",
    colAction: "Action",
    colModel: "Model",
    colScenes: "Badges / Scenes",
    colScore: "Overall",
    colBlended: "Blended / 1M",
    configureBtn: "Details & Setup",
    detailsLink: "Details \u2192",
    quotaLink: "View Quotas \u2192",
    overallPrefix: "Overall"
  },
  homeTools: {
    title: "Indie Developer Toolkit",
    viewAll: "All {count} Tools",
    freeStart: "Free tier available",
    visitSite: "Website"
  },
  authDesktop: {
    title: "Authorize Hoxi Desktop",
    invalidState: "Invalid authorization link (missing or malformed state parameter). Please restart authorization from the Hoxi Desktop app.",
    cancelled: "Authorization cancelled. You may close this tab and return to Hoxi Desktop.",
    checkingSession: "Verifying your account session...",
    redirectingLogin: "No active session detected, redirecting to sign in...",
    subtitle: "Hoxi Desktop is requesting permission to link your account and sync workspace capabilities.",
    accountLabel: "Authorized Account",
    activeBadge: "Active",
    perm1: "Sync your Hoxi account profile, workspace connections, and member points",
    perm2: "Receive automatic desktop updates and multi-region mirror routing",
    singleDeviceNote: "Note: Completing authorization issues an exclusive device token. Any previous active session on another device will be automatically revoked.",
    submitting: "Authorizing...",
    confirmBtn: "Authorize Desktop App",
    cancelBtn: "Cancel",
    doneTitle: "Authorization Successful",
    doneDesc: "Device token issued. Launching Hoxi Desktop automatically...",
    openAppBtn: "Open Hoxi Desktop Now",
    closePageHint: "If Hoxi Desktop has already signed in, you can safely close this tab."
  },
  auth: {
    loginTitle: "Sign in to Hoxi",
    loginSubtitle: "Sign in with your developer account to sync Hoxi Desktop and cloud capabilities",
    registerTitle: "Create your Hoxi account",
    registerSubtitle: "Register to authorize Hoxi Desktop and start your agentic engineering workflow",
    desktopRedirectHint: "You will be automatically redirected back to Hoxi Desktop authorization after signing in",
    continueWithGithub: "Continue with GitHub",
    continueWithGoogle: "Continue with Google",
    orWithEmail: "Or continue with email",
    orWithAccount: "Or continue with password",
    identifier: "Email or Username",
    identifierPlaceholder: "Enter your email or username",
    username: "Username (Optional, for sign-in & relay domain)",
    usernamePlaceholder: "e.g. coller",
    usernameHint: "3-32 lowercase letters, digits, or single hyphens; used for sign-in and auto-bound as {host}",
    nickname: "Nickname (Optional)",
    nicknamePlaceholder: "Your developer handle",
    email: "Email",
    emailPlaceholder: "Enter your email address",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    signIn: "Sign In",
    signingIn: "Signing in...",
    createAccount: "Create Account",
    creatingAccount: "Creating account...",
    noAccount: "Don't have an account?",
    alreadyHaveAccount: "Already have an account?",
    loginFailed: "Sign in failed. Please check your email and password.",
    registerFailed: "Registration failed. Please check your details and try again.",
    oauthGithubFailed: "GitHub sign-in could not be completed. Please try again or use email.",
    oauthGoogleFailed: "Google sign-in could not be completed. Please try again or use email.",
    oauthEmailUnverified: "Your OAuth provider email is unverified. Please verify it or sign in with email and password.",
    agreePrefix: "I am at least 16 years old and agree to the",
    agreeAnd: "and",
    agreeRequired: "Please review and agree to the Terms of Service and Privacy Policy first.",
    loginLegalPrefix: "By signing in, you agree to our"
  },
  authMobile: {
    invalidState: "Invalid sign-in link",
    invalidStateHint: "Please start sign-in again from the Hoxi app",
    exchanging: "Handing your session to the app\u2026",
    readyTitle: "Session ready",
    readyDesc: "Signed in as {account}. Return to the Hoxi app to continue",
    openAppBtn: "Open Hoxi",
    closeHint: "If the app did not open automatically, tap the button above, then close this page",
    failedTitle: "Sign-in did not complete",
    retryBtn: "Retry"
  },
  site: {
    name: "Hoxi"
  },
  member: {
    shell: {
      eyebrow: "Hoxi Member Center",
      title: "Member Center",
      subtitle: "Manage your check-in points, compute balance, API keys, and usage logs",
      navEntry: "Member Center",
      mainNavigation: "Navigation",
      exploreModels: "Explore AI Models",
      guest: "Hoxi Builder",
      rateTitle: "Points Settlement Rate",
      rateHint: "Points are credited directly into your wallet points pool and deducted automatically on model calls."
    },
    nav: {
      dashboard: "Overview",
      rewards: "Check-in & Points",
      models: "Callable Models",
      keys: "API Keys",
      billing: "Points & Usage Logs",
      tickets: "Inquiries & Tickets",
      account: "Account Settings"
    },
    common: {
      pointsUnit: "pts",
      loading: "Loading...",
      retry: "Retry",
      actionFailed: "Action failed, please try again",
      gatewayUnavailable: "Compute gateway is currently unreachable. Live balance and key management are temporarily unavailable.",
      verifyEmailHint: "Your email address is not verified yet. Verify your email to claim daily check-in points.",
      goVerify: "Verify Now"
    },
    dashboard: {
      title: "Member Overview",
      subtitle: "View your live compute points balance, daily check-in progress, and model usage statistics",
      hello: "Hello, {name}",
      activeDays: "Activity & Check-in Heatmap (Last 52 Weeks)",
      less: "Less",
      more: "More",
      tokenUsage: "Total Token Usage",
      input: "Input Tokens",
      output: "Output Tokens",
      chatCount: "Total Calls",
      availablePoints: "Available Points",
      todayCheckin: "Daily Check-in",
      earnedPoints: "Total Earned Points",
      spentPoints: "Total Spent Points",
      pendingPoints: "Pending Delivery",
      allDelivered: "All rewards credited",
      consumptionOrder: "Settlement Pipeline",
      viewBilling: "View Ledger",
      viewAll: "View All",
      manage: "Manage",
      recentTransactions: "Recent Points & Usage Activity",
      noRecentTransactions: "No recent points or usage records",
      usageTitle: "Model Usage Statistics",
      usageSubtitle: "Aggregated usage across your Hoxi API keys within the selected window",
      requestsCount: "Requests",
      tokensCount: "Total Tokens",
      rangePointsSpent: "Points Spent",
      modelBreakdown: "Breakdown by Model",
      noUsageYet: "No model calls recorded yet. Create an API key to start calling models from Hoxi or any OpenAI-compatible client.",
      quickBindTitle: "Use with Hoxi Desktop & Mobile",
      quickBindDesc: "Sign in directly inside Hoxi Desktop or Mobile to sync your account authorization, available models, and member points automatically."
    },
    rewards: {
      title: "Daily Check-in & Points",
      subtitle: "Check in daily to earn real compute points and unlock streak milestone bonuses",
      daysStreak: "day streak",
      maxStreak: "Best streak",
      todayReward: "Today",
      tomorrowReward: "Next",
      checkInNow: "Check In & Claim Points",
      checkInStreakOnly: "Check In (Keep Streak)",
      checkedIn: "Checked In Today",
      deliveryStatus: "Delivery Status",
      statusSucceeded: "Credited to compute",
      statusPending: "Delivering",
      statusBlocked: "Pending Admin Review",
      statusCapped: "Monthly cap reached (streak recorded)",
      statusCappedShort: "Cap reached",
      capNoticeUser: "You have reached your monthly check-in points cap. You can still check in daily to keep your streak; points resume next month.",
      capNoticeGlobal: "The monthly site points pool has been fully claimed. You can still check in daily to keep your streak; points resume next month.",
      capNoticePartialUser: "Awarded up to your remaining monthly cap. Future check-ins this month will still count toward your streak.",
      capNoticePartialGlobal: "Awarded up to the remaining monthly site pool. Future check-ins this month will still count toward your streak.",
      calendarTitle: "Check-in Calendar",
      milestonesTitle: "Streak Milestones",
      noMilestones: "No streak milestones are active right now.",
      ruleNote: "Base +{base} pts/day, increasing by +{step} pt per consecutive day up to {max} pts/day, plus milestone bonuses.",
      ruleRandomNote: "Daily check-in awards a random +{min}~{max} pts mystery box, plus extra milestone bonuses on streak milestones.",
      historyTitle: "Recent Check-in & Reward History",
      noHistory: "No check-in records yet. Click the button above to claim your first daily reward.",
      colDate: "Date",
      colPoints: "Points Earned"
    },
    models: {
      title: "Callable Models & Points Pricing",
      subtitle: "Live callable models in your Hoxi tenant group (10,000 pts = $1.00 USD)",
      searchPlaceholder: "Search model name or vendor...",
      keyGroupLabel: "Key Group",
      countLabel: "{count} callable models",
      empty: "No matching models found",
      colModel: "Model",
      colVendor: "Vendor",
      colMode: "Billing Mode",
      colInputPoints: "Input Price (per 1M Tokens)",
      colOutputPoints: "Output Price (per 1M Tokens)"
    },
    keys: {
      title: "API Keys",
      subtitle: "Manage API keys bound to your Hoxi points wallet with rotation, status toggle, and usage tracking",
      endpointLabel: "OpenAI-Compatible Base Endpoint",
      namePlaceholder: "Key name (e.g., Hoxi Mac)",
      createBtn: "Create Key",
      secretBannerTitle: "Copy and store your full API key now (shown once)",
      copy: "Copy",
      copied: "Copied to clipboard",
      hide: "Dismiss",
      empty: 'No API keys yet. Click "Create Key" above to generate your first key.',
      colName: "Name",
      colKey: "Masked Key",
      colStatus: "Status",
      colUsedPoints: "Used Points",
      colActions: "Actions",
      statusEnabled: "Active",
      statusDisabled: "Disabled",
      reveal: "Reveal",
      enable: "Enable",
      disable: "Disable",
      rotate: "Rotate",
      delete: "Delete"
    },
    billing: {
      title: "Points & Usage Ledger",
      subtitle: "Audit every model invocation cost and points credit transaction",
      usageProgress: "Points Usage Progress",
      usageTrend: "Requests & Points Trend",
      requestsVsCost: "Daily API requests vs points spent in window",
      modelDistribution: "Model Distribution",
      byEstimatedSpending: "By points spent in window",
      tabConsumption: "Model Consumption",
      tabRewards: "Points Credits",
      emptyConsumption: "No model consumption records yet",
      emptyRewards: "No points credit records yet",
      colTime: "Time",
      colTokens: "Prompt / Completion Tokens",
      colPointsSpent: "Points Spent",
      colRemark: "Description",
      colPointsDelta: "Points Delta",
      colAfterPoints: "Balance After"
    },
    account: {
      title: "Account & Security Settings",
      subtitle: "Manage your Hoxi profile, password, and active session",
      profileTitle: "Profile Information",
      emailLabel: "Email Address",
      emailVerifiedStatus: "Email verified",
      emailUnverifiedHint: "Your email is not verified yet. Verify it to claim daily check-in points",
      resendVerify: "Resend verification email",
      resendingVerify: "Sending...",
      resendVerifyCooldown: "Retry in {sec}s",
      resendVerifySent: "Verification email sent. Please check your inbox",
      usernameLabel: "Username (Relay Subdomain)",
      usernamePlaceholder: "e.g. coller",
      usernameHint: "3-32 lowercase letters, digits, or single hyphens (no leading/trailing hyphens). Used for sign-in and automatically bound as your Hoxi Desktop relay subdomain",
      usernameRelayPreview: "Relay URL",
      usernameChecking: "Checking availability\u2026",
      usernameAvailable: "Username is available",
      usernameCurrent: "Current username",
      usernameUnset: "No username set",
      nicknameLabel: "Developer Nickname",
      saveProfile: "Save Profile",
      passwordTitle: "Change Password",
      passwordHint: "Updating your password regularly helps protect your compute points and API keys.",
      changePassword: "Change Password",
      oldPassword: "Current Password",
      newPassword: "New Password",
      confirmNewPassword: "Confirm New Password",
      passwordMismatch: "New passwords do not match",
      updatePassword: "Update Password",
      accountStatus: "Account & Gateway Status",
      activeStatus: "Active \xB7 Points Pool Ready",
      saved: "Changes saved",
      logoutTitle: "Sign Out",
      logoutDesc: "End your current browser session",
      logoutBtn: "Sign Out"
    },
    tickets: {
      title: "Inquiries & Support Tickets",
      subtitle: "Track your pre-sales questions, partnership proposals, and technical support threads",
      createBtn: "New Inquiry / Ticket",
      empty: "No inquiries or tickets yet",
      emptyDesc: "Have a product question, tool submission, partnership idea, or gateway issue? Start a conversation anytime.",
      filterAll: "All Statuses",
      colTicketNo: "Reference #",
      colCategory: "Category",
      colTitle: "Subject",
      colStatus: "Status",
      colUpdated: "Last Updated",
      titleLabel: "Subject",
      titlePlaceholder: "Briefly summarize your question or proposal",
      detailTitle: "Conversation Thread"
    }
  },
  newsletter: {
    badge: "EMAIL UPDATES",
    title: "Subscribe to Solopreneur Playbooks & Model Price Drops",
    subtitle: "Get practical AI workflows, benchmark deep-dives, and compute cost-saving alerts delivered to your inbox. No spam, one-click unsubscribe anytime.",
    placeholder: "Enter your email address",
    button: "Subscribe",
    submitting: "Subscribing...",
    success: "Subscribed! We will notify your inbox when new updates drop.",
    error: "Subscription failed. Please check your email and try again."
  },
  legal: {
    privacy: {
      badge: "PRIVACY POLICY",
      title: "Hoxi Privacy Policy",
      meta: "Fastix Limited (Hong Kong) \xB7 Effective Date: November 30, 2026 \xB7 Hoxi Mobile, Hoxi Desktop, hoxi.ai & hoxi.work",
      intro: "Hoxi is a self-hosted engineering workspace operated by Fastix Limited (Hong Kong). This policy describes what information Hoxi (including hoxi.ai, hoxi.work, and optional *.node.hoxi.work relay subdomains) processes, how external providers handle data, and how you can delete your account and associated records at any time.",
      sec1Title: "1. Self-Hosted Architecture & Sync Protection",
      sec1P1: "Server and desktop connection settings stay in your device secure storage by default and are not uploaded to hoxi.ai unless you explicitly turn on Connection Sync.",
      sec1P2: "When Connection Sync is enabled, selected connection records are stored with server-managed encryption at rest on hoxi.ai (not end-to-end encryption). You can turn sync off or remove synced records at any time.",
      sec2Title: "2. Categories of Data Processed",
      sec2Item1: "Account Details: Email address, optional username and display name, optional avatar URL, and federated sign-in identifier (Apple, Google, or GitHub) when signing in to hoxi.ai. When no custom avatar is set, initials are rendered locally without sending your email to third-party avatar services.",
      sec2Item2: "User-Submitted AI Content: Prompts, attached images, and voice dictation or call audio that you actively submit when using chat or voice features.",
      sec2Item3: "Diagnostics, Analytics & Content Reports: A random local install identifier, OS version, app version, and optional in-app AI content reports; public website pages use lightweight aggregate analytics via svgstat.com. Hoxi does not use advertising identifiers for cross-app tracking.",
      sec2Item4: "Points, Site Builder & Tool Service Records: Daily check-in history, points ledger entries, and model/tool call metadata. If you voluntarily deploy a site to your own Cloudflare account via Site Builder, your Cloudflare API token is encrypted with AES-256-GCM only while the deployment job is queued and is automatically wiped upon completion or failure.",
      sec3Title: "3. Third-Party AI & Tool Providers",
      sec3P1: "Before your first AI conversation or voice request, Hoxi displays an outbound data disclosure notice. Depending on the model, gateway, or tool endpoint you select, your submitted prompt, attached images, tool parameters, and read-only device status summaries are sent to the selected upstream provider (such as OpenAI, Anthropic, Google, xAI, DeepSeek, Alibaba Cloud Bailian, Zhipu AI, approved third-party API providers, or your custom endpoint) solely to fulfill your request.",
      sec3P2: "Fastix Limited does not sell your personal information or conversation content to third-party advertisers or data brokers.",
      sec4Title: "4. Account Deletion & Data Retention",
      sec4P1: "You can delete your account directly inside the mobile app (Me \u2192 Account \u2192 Delete Account) or on the web without reinstalling the app via the Hoxi Account Deletion page.",
      sec4P2: "Once verified, Hoxi immediately revokes active sessions, gateway keys, synced connection records, and Sign in with Apple grants. Accounts with no paid order history are permanently archived immediately; accounts with historical paid orders complete final archival within 7 business days, keeping only anonymized accounting entries required by tax and compliance rules.",
      deleteCta: "Open Self-Service Account & Data Deletion",
      sec5Title: "5. Regional Privacy Rights & Contact",
      sec5P1: "Depending on your region (including GDPR, CCPA/CPRA, PDPO, and PIPL), you may request access, correction, export, or erasure of your personal data and withdraw consent. Hoxi is designed for professional and adult developers and is not directed to children under 16 (or the minimum digital consent age in your jurisdiction).",
      contactPrefix: "For privacy questions or data requests, contact Fastix Limited at "
    },
    terms: {
      badge: "TERMS OF SERVICE",
      title: "Hoxi Terms of Service",
      meta: "Fastix Limited (Hong Kong) \xB7 Effective Date: November 30, 2026 \xB7 Hoxi Mobile, Hoxi Desktop, hoxi.ai & hoxi.work",
      intro: "These Terms govern your use of Hoxi Mobile, Hoxi Desktop, hoxi.ai, hoxi.work (including optional *.node.hoxi.work relay subdomains), and related account services operated by Fastix Limited (Hong Kong).",
      sec1Title: "1. Service Scope & User Responsibility",
      sec1Body: "Hoxi provides tools to manage your own GoPanel servers, Hoxi Desktop workspaces, and AI model connections. You are responsible for the infrastructure and third-party services you connect and for reviewing any mutating operations before confirming execution. Member points earned via check-ins or promotions are non-transferable, have no cash redemption value, and apply only within supported Hoxi features.",
      sec2Title: "2. AI-Generated Output & In-App Reporting",
      sec2Body: "AI responses are generated probabilistically for engineering reference only and should be verified before acting. You can report inaccurate or inappropriate AI replies directly in the app using the Report button below any assistant turn.",
      sec3Title: "3. Acceptable Use",
      sec3Body: "You must be at least 16 years old (or of legal capacity in your jurisdiction) and agree to use Hoxi in compliance with applicable laws and upstream provider policies, without scraping unlawfully, disrupting service availability, or misusing shared resources.",
      sec4Title: "4. Account Cancellation & Data Removal",
      sec4Body: "You may stop using Hoxi at any time, clear local device data in Settings, or permanently delete your hoxi.ai account in-app or through the web deletion page.",
      sec5Title: "5. Open-Source Components, Disclaimers & Governing Law",
      sec5Body: 'Open-source Hoxi packages are distributed under Apache License 2.0 where stated. Third-party product names, model brands, and trademarks referenced on this site belong to their respective owners and do not imply endorsement or affiliation. To the extent permitted by law, Hoxi is provided "AS IS" without warranties of uninterrupted service or error-free AI output. These Terms are governed by the laws of the Hong Kong Special Administrative Region, without prejudice to mandatory consumer and data protection rights in your jurisdiction.'
    }
  },
  accountDelete: {
    badge: "ACCOUNT & DATA DELETION",
    title: "Delete Your Hoxi Account",
    subtitle: "Submit a permanent deletion request for your Hoxi (hoxi.ai) account and associated cloud records on the web without reinstalling the app.",
    scopeDeletedTitle: "Removed immediately upon verification",
    scopeDeletedItem1: "Your hoxi.ai account profile, active sessions, and federated sign-in grants (including Sign in with Apple).",
    scopeDeletedItem2: "All synced device directory records and encrypted connection items saved under Connection Sync.",
    scopeDeletedItem3: "Auto-provisioned model gateway keys and authorized device tokens.",
    scopeRetainedTitle: "Untouched local environments & statutory retention",
    scopeRetainedBody: "Files and services on your own self-hosted GoPanel servers or Hoxi Desktop machines remain untouched. If your account has paid order history, anonymized billing ledger rows are retained solely for tax and accounting compliance (completed within 7 business days; zero-order accounts are deleted immediately).",
    inAppPathTitle: "Deleting directly inside the Hoxi mobile app",
    inAppPathBody: "In Hoxi Mobile, open Me \u2192 Account \u2192 Delete Account to delete your cloud account, or Me \u2192 Privacy and about \u2192 Erase local data to clear phone-only storage.",
    signedInAs: "Signed in as:",
    emailLabel: "Hoxi Account Email",
    emailPlaceholder: "Enter your Hoxi account email",
    sendCodeBtn: "Send 6-Digit Code",
    sendingCode: "Sending...",
    codeSentHint: "If an active Hoxi account matches this email, a 6-digit confirmation code has been sent (valid for 10 minutes).",
    codeLabel: "6-Digit Confirmation Code",
    codePlaceholder: "123456",
    reasonLabel: "Reason for deletion (optional)",
    reasonPlaceholder: "Optional note...",
    confirmCheckbox: "I understand that deleting my Hoxi account revokes all sessions, gateway keys, and synced device records permanently.",
    submitBtn: "Delete Account & Associated Data",
    submittingBtn: "Processing...",
    doneTitle: "Account Deletion Processed",
    doneDefaultBody: "Your Hoxi account, active sessions, gateway keys, and synced connection records have been removed.",
    requestFailed: "Unable to complete request. Check the confirmation code and try again.",
    memberCardDesc: "Permanently delete your hoxi.ai account and synced cloud records",
    memberCardLink: "Delete Account"
  }
};
const ja = {
  ...en,
  brand: {
    ...en.brand,
    name: "Hoxi",
    tagline: "\u30ED\u30FC\u30AB\u30EB\u512A\u5148\u306E\u30DE\u30EB\u30C1\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u958B\u767A\u74B0\u5883"
  },
  nav: {
    ...en.nav,
    home: "Hoxi Code",
    soloBuilder: "1\u4EBA\u4F1A\u793E (Solo)",
    soloMenuTitle: "1\u4EBA\u4F1A\u793E\u30FB\u80FD\u529B\u8A3A\u65AD\u30FB\u5B9F\u8DF5\u30CF\u30D6",
    allSolo: "1\u4EBA\u4F1A\u793E\u30CF\u30D6",
    soloPortal: "1\u4EBA\u4F1A\u793E\u30CF\u30D6",
    soloPortalDesc: "\u53CE\u76CA\u5316\u30ED\u30B8\u30C3\u30AF\u3001\u30C8\u30FC\u30AF\u30F3\u539F\u4FA1\u8A08\u7B97\u30017\u65E5\u9593\u7ACB\u3061\u4E0A\u3052\u30AC\u30A4\u30C9",
    readiness: "1\u4EBA\u4F1A\u793E \u9069\u6027\uFF06\u6848\u4EF6\u30DE\u30C3\u30C1\u30F3\u30B0\u8A3A\u65AD",
    readinessDesc: "3\u5206\u9593\u30675\u6B21\u5143\u30B9\u30AD\u30EB\u3068\u6700\u9069\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8Top 3\u3092\u8A3A\u65AD",
    readinessBadge: "\u6848\u4EF6\u63A8\u85A6",
    projects: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
    projectsDesc: "\u3069\u3046\u7A3C\u3050\u304B\u30FB\u5FC5\u8981\u30B9\u30AD\u30EB\u30FB\u539F\u4FA1\u5E33\u7C3F\u30FB7\u65E5\u9593\u5B9F\u8DF5\u624B\u9806\u3092\u5B8C\u5168\u89E3\u8AAC",
    models: "\u30E2\u30C7\u30EB\u6027\u80FD",
    posts: "\u30D6\u30ED\u30B0",
    tools: "\u30C4\u30FC\u30EB\u7BB1",
    toolsMenuTitle: "\u30C4\u30FC\u30EB\u7BB1",
    toolsCatalog: "Agent \u30C4\u30FC\u30EB & API",
    allTools: "\u3059\u3079\u3066\u898B\u308B",
    toolsDesc: "\u691C\u8A3C\u6E08\u307F Agent API \u30681\u4EBA\u958B\u767A\u30D5\u30EB\u30B9\u30BF\u30C3\u30AF\u30C4\u30FC\u30EB\u96C6",
    skills: "\u30B9\u30AD\u30EB",
    skillsDesc: "Hoxi \u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u3078\u3059\u3050\u5C0E\u5165\u3067\u304D\u308B\u516C\u5F0F Agent \u30B9\u30AD\u30EB",
    download: "\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    about: "\u6982\u8981",
    openMenu: "\u30E1\u30CB\u30E5\u30FC\u3092\u958B\u304F",
    closeMenu: "\u30E1\u30CB\u30E5\u30FC\u3092\u9589\u3058\u308B",
    comingSoon: "\u8FD1\u65E5\u516C\u958B"
  },
  layout: {
    ...en.layout,
    communityBtn: "\u304A\u554F\u3044\u5408\u308F\u305B",
    communityShort: "\u9023\u7D61",
    userMenu: "\u30A2\u30AB\u30A6\u30F3\u30C8\u30FB\u9023\u7D61\u30E1\u30CB\u30E5\u30FC",
    githubTitle: "GitHub \u30EA\u30DD\u30B8\u30C8\u30EA",
    toggleTheme: "\u30AB\u30E9\u30FC\u30E2\u30FC\u30C9\u5207\u66FF",
    switchLang: "\u8A00\u8A9E\u3092\u5207\u66FF",
    expandSavingsMenu: "\u30B5\u30D6\u30E1\u30CB\u30E5\u30FC\u3092\u5C55\u958B"
  },
  auth: {
    ...en.auth,
    signIn: "\u30ED\u30B0\u30A4\u30F3",
    createAccount: "\u30A2\u30AB\u30A6\u30F3\u30C8\u4F5C\u6210"
  },
  member: {
    ...en.member,
    shell: {
      ...en.member.shell,
      navEntry: "\u4F1A\u54E1\u30BB\u30F3\u30BF\u30FC",
      mainNavigation: "\u30CA\u30D3\u30B2\u30FC\u30B7\u30E7\u30F3",
      exploreModels: "AI \u30E2\u30C7\u30EB\u3092\u63A2\u3059",
      guest: "Hoxi \u30D3\u30EB\u30C0\u30FC"
    },
    nav: {
      ...en.member.nav,
      dashboard: "\u6982\u8981",
      rewards: "\u30C1\u30A7\u30C3\u30AF\u30A4\u30F3\u30FB\u30DD\u30A4\u30F3\u30C8",
      models: "\u5229\u7528\u53EF\u80FD\u30E2\u30C7\u30EB",
      keys: "API \u30AD\u30FC",
      billing: "\u30DD\u30A4\u30F3\u30C8\u30FB\u5229\u7528\u5C65\u6B74",
      tickets: "\u304A\u554F\u3044\u5408\u308F\u305B\u5C65\u6B74",
      account: "\u30A2\u30AB\u30A6\u30F3\u30C8\u8A2D\u5B9A"
    },
    account: {
      ...en.member.account,
      logoutBtn: "\u30ED\u30B0\u30A2\u30A6\u30C8"
    }
  },
  footer: {
    ...en.footer,
    rights: "All rights reserved",
    dataNote: "\u3059\u3079\u3066\u306E\u4FA1\u683C\u30FB\u30B9\u30B3\u30A2\u306B\u51FA\u5178\u3068\u6700\u7D42\u78BA\u8A8D\u65E5\u3092\u8A18\u8F09\u3057\u3066\u3044\u307E\u3059",
    community: "\u958B\u767A\u8005\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3",
    privacy: "\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC\u30DD\u30EA\u30B7\u30FC",
    terms: "\u5229\u7528\u898F\u7D04",
    accountDelete: "\u30A2\u30AB\u30A6\u30F3\u30C8\u524A\u9664"
  },
  projects: {
    ...en.projects,
    seoTitle: "1\u4EBA\u4F1A\u793E\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u89E3\u4F53\u65B0\u66F8 \u2014 \u53CE\u76CA\u69CB\u9020\u30FB\u5FC5\u8981\u30B9\u30AD\u30EB\u30FB\u5B9F\u8DF5\u30AC\u30A4\u30C9",
    seoDescription: "\u5B9F\u969B\u306E1\u4EBA\u4F1A\u793EAI\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u53CE\u76CA\u30E2\u30C7\u30EB\u3001\u30C8\u30FC\u30AF\u30F3\u539F\u4FA1\u5E33\u7C3F\u3001\u5FC5\u8981\u30B9\u30AD\u30EB\u30017\u65E5\u9593\u7ACB\u3061\u4E0A\u3052\u624B\u9806\u3092\u5FB9\u5E95\u89E3\u8AAC\u3002",
    eyebrow: "1\u4EBA\u4F1A\u793E\u30FB\u8D8A\u5883EC \u5B9F\u8DF5\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u89E3\u4F53\u65B0\u66F8",
    title: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u89E3\u4F53\u65B0\u66F8\uFF1A\u3069\u3046\u7A3C\u304E\u3001\u4F55\u304C\u5FC5\u8981\u3067\u3001\u3069\u3046\u52D5\u304B\u3059\u304B",
    subtitle: "\u5358\u306A\u308B\u30EA\u30F3\u30AF\u96C6\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u5404\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u53CE\u76CA\u69CB\u9020\u3001AI\u30C8\u30FC\u30AF\u30F3\u539F\u4FA1\u30015\u6B21\u5143\u30B9\u30AD\u30EB\u8981\u4EF6\u30017\u65E5\u9593\u3067\u306E\u7ACB\u3061\u4E0A\u3052\u624B\u9806\u3001\u305D\u3057\u3066\u6DF1\u6398\u308A\u89E3\u8AAC\u30D6\u30ED\u30B0\u3092\u5B8C\u5168\u516C\u958B\u3002",
    statProjects: "\u53CE\u9332\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
    statOpenSource: "\u30AA\u30FC\u30D7\u30F3\u30BD\u30FC\u30B9",
    statProd: "\u5546\u7528\u7A3C\u50CD\u30FBToolify\u6CE8\u76EE",
    statStack: "\u30B3\u30A2AI\u30FB\u6C7A\u6E08\u57FA\u76E4",
    logicTitle: "1. \u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u57FA\u672C\u69CB\u9020",
    logicDesc: "\u8AB0\u306E\u3069\u3093\u306A\u8AB2\u984C\u3092\u89E3\u6C7A\u3057\u3001\u306A\u305C1\u4EBA\uFF0BAI\u3060\u3051\u3067\u7D0D\u54C1\u30FB\u904B\u7528\u304C\u5B8C\u7D50\u3059\u308B\u306E\u304B\u3092\u660E\u78BA\u5316\u3002",
    monetizeTitle: "2. \u53CE\u76CA\u30E2\u30C7\u30EB\u3068API\u539F\u4FA1\u5E33\u7C3F",
    monetizeDesc: "\u5358\u4FA1\u3001\u30B5\u30D6\u30B9\u30AF/\u5F93\u91CF\u8AB2\u91D1\u3001\u6BCE\u6708\u306EAI\u30C8\u30FC\u30AF\u30F3\u30FB\u30B5\u30FC\u30D0\u30FC\u539F\u4FA1\u3068\u7C97\u5229\u7387\u3092\u516C\u958B\u3002",
    capabilityTitle: "3. \u5FC5\u8981\u30B9\u30AD\u30EB\u3068\u88C5\u5099\u30B9\u30BF\u30C3\u30AF",
    capabilityDesc: "\u8D8A\u5883EC\u9078\u5B9A\u3001\u591A\u8A00\u8A9ESEO\u3001\u30D5\u30EB\u30B9\u30BF\u30C3\u30AF\u5B9F\u88C5\u3001Hoxi\u81EA\u52D5\u5316\u30B9\u30AD\u30EB\u306E\u7D44\u307F\u5408\u308F\u305B\u3002",
    playbookTitle: "4. \u5B9F\u8DF5\u30B9\u30C6\u30C3\u30D7\u3068\u89E3\u8AAC\u30D6\u30ED\u30B0",
    playbookDesc: "\u5404\u6848\u4EF6\u306B3\u30B9\u30C6\u30C3\u30D7\u306E\u7ACB\u3061\u4E0A\u3052\u624B\u9806\u3068\u6DF1\u6398\u308A\u89E3\u8AAC\u30D6\u30ED\u30B0\u3092\u7D10\u4ED8\u3051\u3001\u305D\u306E\u307E\u307E\u518D\u73FE\u53EF\u80FD\u306B\u3002",
    coreLogicLabel: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u306E\u57FA\u672C\u69CB\u9020",
    monetizeLedgerLabel: "\u53CE\u76CA\u5316\uFF06\u8A08\u7B97\u30B3\u30B9\u30C8\u5E33\u7C3F",
    capabilityStackLabel: "\u5FC5\u8981\u30B9\u30AD\u30EB\uFF06\u88C5\u5099\u30B9\u30BF\u30C3\u30AF",
    playbookLabel: "\u53CE\u76CA\u30ED\u30B8\u30C3\u30AF\uFF06\u5B9F\u8DF5\u30B9\u30C6\u30C3\u30D7",
    readBlogBtn: "\u53CE\u76CA\u89E3\u8AAC\u30D6\u30ED\u30B0\u3092\u8AAD\u3080",
    visitSiteBtn: "\u30B5\u30A4\u30C8\u3092\u898B\u308B",
    sourceCodeBtn: "\u30BD\u30FC\u30B9\u30B3\u30FC\u30C9"
  },
  readiness: {
    ...en.readiness,
    seoTitle: "1\u4EBA\u4F1A\u793E 5\u6B21\u5143\u9069\u6027\u8A3A\u65AD \u2014 \u3042\u306A\u305F\u306E\u5F37\u307F\u3068\u6700\u9069\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3092\u5224\u5B9A | Hoxi",
    seoDescription: "\u30A8\u30F3\u30B8\u30CB\u30A2\u30FBPM\u30FB\u30C7\u30B6\u30A4\u30CA\u30FC\u30FB\u30B0\u30ED\u30FC\u30B9\u30FB\u8D8A\u5883EC\u30BB\u30E9\u30FC\u5411\u305112\u554F\u306E\u5B9F\u8DF5\u8A3A\u65AD\u3002\u691C\u8A3C\u30FB\u5B9F\u88C5\u30FB\u96C6\u5BA2\u30FB\u30B3\u30B9\u30C8\u30FB\u30DE\u30A4\u30F3\u30C9\u306E5\u6B21\u5143\u3092\u53EF\u8996\u5316\u3002",
    badge: "1\u4EBA\u4F1A\u793E 5\u6B21\u5143\u80FD\u529B\u8A3A\u65AD \uFF06 \u53CE\u76CA\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30DE\u30C3\u30C1\u30F3\u30B0",
    title: "\u3042\u306A\u305F\u306E\u5F37\u307F\u3067\u6700\u3082\u7A3C\u3052\u308B\u300C1\u4EBA\u4F1A\u793E\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u300D\u306F\uFF1F",
    subtitle: "\u30A8\u30F3\u30B8\u30CB\u30A2\u30FBPM\u30FB\u30C7\u30B6\u30A4\u30CA\u30FC\u30FB\u30DE\u30FC\u30B1\u30BF\u30FC\u30FB\u8D8A\u5883EC/\u8CBF\u6613\u30BB\u30E9\u30FC\u306E5\u8077\u7A2E\u306B\u5BFE\u5FDC\u300212\u554F\u306E\u5B9F\u8DF5\u30B7\u30CA\u30EA\u30AA\u304B\u3089\u3001\u3042\u306A\u305F\u306B\u6700\u3082\u30DE\u30C3\u30C1\u3059\u308B\u53CE\u76CA\u5316\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8Top 3\u3068\u5177\u4F53\u7684\u306A\u7A3C\u304E\u65B9\u3092\u63D0\u6848\u3057\u307E\u3059\u3002",
    matchBadge: "AI\u6848\u4EF6\u30DE\u30C3\u30C1\u30F3\u30B0 \xB7 5\u8077\u7A2E \xD7 5\u6B21\u5143\u9069\u6027",
    matchHeading: "\u3042\u306A\u305F\u306B\u6700\u9069\u306A\u53CE\u76CA\u5316\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8 Top 3",
    matchSubheading: "\u3042\u306A\u305F\u306E\u8077\u7A2E\u80CC\u666F\u30685\u6B21\u5143\u30B9\u30AD\u30EB\u306E\u5F37\u307F\u30FB\u5F31\u307F\u304B\u3089\u3001\u81EA\u793E\u5B9F\u8DF5\u6848\u4EF6\u304A\u3088\u3073Toolify\u9AD8\u53CE\u76CA\u30E2\u30C7\u30EB\u3092\u53B3\u9078\u30DE\u30C3\u30C1\u30F3\u30B0\uFF1A",
    matchViewAll: "\u3059\u3079\u3066\u306E\u89E3\u8AAC\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3092\u898B\u308B",
    matchScoreLabel: "\u30DE\u30C3\u30C1\u5EA6 {score}%",
    matchWhyLabel: "\u306A\u305C\u3042\u306A\u305F\u306B\u5411\u3044\u3066\u3044\u308B\u304B\uFF1A",
    matchMonetizeLabel: "\u5177\u4F53\u7684\u306B\u3069\u3046\u7A3C\u3050\u304B\uFF1A",
    matchCostLabel: "\u8A08\u7B97\u539F\u4FA1\u3068\u7C97\u5229\u5E33\u7C3F\uFF1A",
    matchActionLabel: "\u521D\u9031\u306E\u7ACB\u3061\u4E0A\u3052\u30A2\u30AF\u30B7\u30E7\u30F3\uFF1A",
    matchReadBlogBtn: "\u53CE\u76CA\u89E3\u8AAC\u30D6\u30ED\u30B0\u3092\u8AAD\u3080",
    matchInspectBtn: "\u8A73\u7D30\u3092\u898B\u308B"
  },
  homeReadiness: {
    ...en.homeReadiness,
    badge: "1\u4EBA\u4F1A\u793E \u9069\u6027\u8A3A\u65AD \uFF06 \u7A3C\u3052\u308B\u6848\u4EF6\u30DE\u30C3\u30C1\u30F3\u30B0",
    title: "\u3042\u306A\u305F\u306B\u6700\u3082\u9069\u3057\u305F\u300C1\u4EBA\u4F1A\u793E\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u300D\u3068\u53CE\u76CA\u5316\u30EB\u30FC\u30C8\u3092\u8A3A\u65AD",
    subtitle: "5\u3064\u306E\u8077\u7A2E\uFF08\u958B\u767A\u30FBPM\u30FB\u30C7\u30B6\u30A4\u30F3\u30FB\u30B0\u30ED\u30FC\u30B9\u30FB\u8D8A\u5883EC/\u8CBF\u6613\uFF09\u30685\u6B21\u5143\u80FD\u529B\u304B\u3089\u3001\u6700\u9069\u306A\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8Top 3\u3068\u5177\u4F53\u7684\u306A\u7A3C\u304E\u65B9\u3092\u63D0\u793A\u3057\u307E\u3059\u3002",
    roleLabel: "\u5BFE\u8C61\u8077\u7A2E\uFF1A",
    roleEng: "\u30A8\u30F3\u30B8\u30CB\u30A2",
    rolePm: "PM\u30FB\u4F01\u753B",
    roleDesign: "\u30C7\u30B6\u30A4\u30CA\u30FC",
    roleGrowth: "\u30B0\u30ED\u30FC\u30B9",
    roleTrade: "\u8D8A\u5883EC\u30FB\u8CBF\u6613",
    startBtn: "3\u5206\u9593\u8A3A\u65AD\u3092\u958B\u59CB"
  },
  product: {
    menu: "\u88FD\u54C1",
    scenarios: "\u4F7F\u3044\u65B9",
    resources: "\u30EA\u30BD\u30FC\u30B9",
    docs: "\u306F\u3058\u3081\u306B",
    soloGuide: "1\u4EBA\u4F1A\u793E\u30AC\u30A4\u30C9",
    practice: "\u5B9F\u8DF5\u8A18\u4E8B",
    download: "Hoxi \u3092\u7121\u6599\u3067\u5165\u624B",
    mobile: "\u30E2\u30D0\u30A4\u30EB\u7248\u3092\u898B\u308B",
    watch: "{mode} \u306E\u30C7\u30E2 \xB7 30\u79D2",
    close: "\u30C7\u30E2\u3092\u9589\u3058\u308B",
    note: "Code \u306E\u30B3\u30A2\u306F\u30AA\u30FC\u30D7\u30F3\u30BD\u30FC\u30B9 \xB7 \u516C\u5F0F\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u7248\u306B\u306F Work \u3082\u642D\u8F09",
    example: "\u30B5\u30F3\u30D7\u30EB\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
    demos: "\u30C7\u30E2\u3092\u5207\u308A\u66FF\u3048\u308B",
    codeMode: "Code \xB7 \u958B\u767A",
    workMode: "Work \xB7 \u904B\u55B6",
    workShowcase: "\u4E00\u756A\u58F2\u308C\u3066\u3044\u308B\u5546\u54C1\u306F\u3001\u5229\u76CA\u3082\u51FA\u3066\u3044\u308B\uFF1F",
    workPreview: "Hoxi Work \u3067\u58F2\u4E0A\u8868\u304B\u3089\u30C8\u30FC\u30C8\u30D0\u30C3\u30B0120\u4EF6\u3067480\u5143\u306E\u8D64\u5B57\u3092\u898B\u3064\u3051\u3001\u5E83\u544A\u8CBB\u3092\u8A66\u7B97\u3057\u3066\u5E83\u544A\u6587\u3068\u5546\u54C1\u753B\u50CF\u306E\u6848\u3092\u4F5C\u6210",
    workBody: "\u4ECA\u9031\u306E\u58F2\u4E0A\u8868\u3092 Work \u306B\u6E21\u3059\u3068\u3001120\u4EF6\u3082\u58F2\u308C\u305F\u30C8\u30FC\u30C8\u30D0\u30C3\u30B0\u304C1\u4EF6\u306B\u3064\u304D4\u5143\u306E\u8D64\u5B57\u3067\u3057\u305F\u3002\u5E83\u544A\u4E88\u7B97\u3092\u5909\u3048\u3066\u624B\u5143\u306B\u3044\u304F\u3089\u6B8B\u308B\u304B\u8A66\u7B97\u3057\u3001\u901A\u52E4\u5411\u3051\u306E\u5E83\u544A\u6587\u3068\u5546\u54C1\u753B\u50CF\u306E\u6848\u3092 Work \u306B\u983C\u307F\u307E\u3059\u3002",
    workAccess: "\u30A2\u30C3\u30D7\u30ED\u30FC\u30C9\u3057\u305F\u30B5\u30F3\u30D7\u30EB\u30C7\u30FC\u30BF\u306B\u3088\u308B\u8A66\u7B97\u3067\u3001\u5B9F\u969B\u306E\u53CE\u76CA\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u5E97\u8217\u3068\u306E\u9023\u643A\u306B\u306F\u5BFE\u5FDC\u30A2\u30D7\u30EA\u306E\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3068\u8A8D\u8A3C\u304C\u5FC5\u8981\u3067\u3059\u3002",
    sales: "\u58F2\u4E0A\u5206\u6790",
    breakEven: "\u640D\u76CA\u5206\u5C90\u70B9",
    adBudget: "\u5E83\u544A\u8CBB\u306E\u8A66\u7B97",
    creative: "\u5E83\u544A\u6587\u3068\u753B\u50CF",
    unitCost: "\u8CA9\u58F2\u4FA1\u683C\u306F59\u5143\u3001\u4ED5\u5165\u308C\u30FB\u9001\u6599\u30FB\u624B\u6570\u6599\u306E\u5408\u8A08\u306F36\u5143\u30021\u4EF6\u3042\u305F\u308A\u306E\u5E83\u544A\u8CBB\u3092\u5909\u66F4\u3057\u3066\u307F\u3066\u304F\u3060\u3055\u3044\uFF08\xA5 \u306F\u4EBA\u6C11\u5143\uFF09\u3002",
    currentSpend: "\u4ECA\u9031",
    targetSpend: "\u76EE\u6A19",
    margin: "\u8CBB\u7528\u3092\u5F15\u3044\u305F1\u4EF6\u3042\u305F\u308A\u306E\u6B8B\u984D",
    showcase: "Hoxi \u3067 Hoxi \u3092\u958B\u767A",
    preview: "Hoxi \u3067\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF\u3001\u30E2\u30C7\u30EB\u5225\u30B3\u30B9\u30C8\u3001\u30BF\u30B9\u30AF\u6570\u3092\u8868\u793A\u3059\u308B\u30C0\u30C3\u30B7\u30E5\u30DC\u30FC\u30C9\u3092\u4E26\u5217\u958B\u767A\u3057\u3001\u5DEE\u5206\u6BD4\u8F03\u3068\u30B9\u30DE\u30DB\u3067\u306E\u627F\u8A8D\u3092\u884C\u3046\u30C7\u30E2",
    pause: "\u30D7\u30EC\u30D3\u30E5\u30FC\u3092\u4E00\u6642\u505C\u6B62",
    resume: "\u30D7\u30EC\u30D3\u30E5\u30FC\u3092\u518D\u751F",
    tour: "\u77ED\u7E2E\u30C7\u30E2 \xB7 \u30B5\u30F3\u30D7\u30EB\u30C7\u30FC\u30BF",
    tools: "\u4F7F\u3044\u6163\u308C\u305F\u30C4\u30FC\u30EB\u3082\u3001\u304A\u597D\u307F\u306E\u30E2\u30C7\u30EB\u3082\u3002",
    parallel: "\u4E26\u5217\u958B\u767A",
    parallelTitle: "\u524D\u306E\u30BF\u30B9\u30AF\u3092\u5F85\u305F\u305A\u306B\u3001\u6B21\u3078",
    parallelBody: "Hoxi \u306E AI \u5229\u7528\u72B6\u6CC1\u3092\u53EF\u8996\u5316\u3057\u307E\u3059\u3002\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF\u306E\u30B0\u30E9\u30D5\u306F Claude Code\u3001\u30E2\u30C7\u30EB\u5225\u306E\u30B3\u30B9\u30C8\u96C6\u8A08\u306F Codex\u3001PC \u3068\u30B9\u30DE\u30DB\u306E\u8868\u793A\u30C6\u30B9\u30C8\u306F Gemini CLI \u306B\u3002\u500B\u5225\u306E Git \u30EF\u30FC\u30AF\u30C4\u30EA\u30FC\u3067\u540C\u6642\u306B\u9032\u3081\u3089\u308C\u307E\u3059\u3002",
    charts: "\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF\u3092\u53EF\u8996\u5316",
    metrics: "\u30E2\u30C7\u30EB\u5225\u30B3\u30B9\u30C8\u3092\u96C6\u8A08",
    responsive: "\u7AEF\u672B\u5225\u306E\u8868\u793A\u3092\u691C\u8A3C",
    chartsResult: "\u904E\u53BB 30 \u65E5\u9593\u306E\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF\u3092\u30B0\u30E9\u30D5\u306B\u3057\u3001\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9\u306B\u5BFE\u5FDC\u4E2D\u3067\u3059\u3002",
    metricsResult: "\u30E2\u30C7\u30EB\u5225\u306E\u30B3\u30B9\u30C8\u3068\u30BF\u30B9\u30AF\u6570\u3092\u96C6\u8A08\u3057\u3001\u30BF\u30B9\u30AF\u3042\u305F\u308A\u306E\u5E73\u5747\u30B3\u30B9\u30C8\u3092\u7B97\u51FA\u4E2D\u3067\u3059\u3002",
    responsiveResult: "\u5E45 390px \u3068 1440px \u3067\u30B0\u30E9\u30D5\u3068\u6307\u6A19\u304C\u753B\u9762\u5185\u306B\u53CE\u307E\u308B\u304B\u78BA\u8A8D\u4E2D\u3067\u3059\u3002",
    arena: "\u30E2\u30C7\u30EB\u6BD4\u8F03",
    arenaTitle: "\u540C\u3058\u4F9D\u983C\u306B\u3001\u7570\u306A\u308B\u89E3\u6C7A\u7B56",
    arenaBody: "\u30BF\u30B9\u30AF\u6570\u304C\u30BC\u30ED\u306E\u65E5\u306F\u5E73\u5747\u30B3\u30B9\u30C8\u304C NaN \u306B\u30023\u3064\u306E\u30E2\u30C7\u30EB\u306B\u4FEE\u6B63\u3092\u4F9D\u983C\u3057\u3001\u5DEE\u5206\u3068\u30C6\u30B9\u30C8\u7D50\u679C\u3092\u6BD4\u8F03\u3057\u3066\u63A1\u7528\u3059\u308B\u6848\u3092\u9078\u3073\u307E\u3059\u3002",
    pick: "\u3053\u306E\u6848\u3092\u9078\u3076",
    chosen: "{model} \u306E\u6848\u3092\u9078\u629E",
    previewOnly: "\u30C7\u30E2\u306E\u305F\u3081\u30B3\u30FC\u30C9\u306F\u5909\u66F4\u3055\u308C\u307E\u305B\u3093",
    handoff: "CLI \u306E\u5F15\u304D\u7D99\u304E",
    handoffTitle: "\u30C4\u30FC\u30EB\u3092\u66FF\u3048\u3066\u3001\u7D9A\u304D\u304B\u3089",
    handoffBody: "Claude Code \u306E\u4E0A\u9650\u306B\u9054\u3057\u305F\u3089\u3001\u30BF\u30B9\u30AF\u306E\u80CC\u666F\u3068\u5909\u66F4\u5C65\u6B74\u3092 Codex \u306B\u5F15\u304D\u7D99\u304E\u3001\u6B8B\u308A\u306E\u30B1\u30FC\u30B9\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
    handoffFrom: "\u30C8\u30FC\u30AF\u30F3\u4F7F\u7528\u91CF\u306E\u30B0\u30E9\u30D5\u304C\u5B8C\u6210\u3001\u30EC\u30D3\u30E5\u30FC\u5F85\u3061",
    handoffTo: "\u5229\u7528\u8A18\u9332\u304C\u306A\u3044\u5834\u5408\u306E\u8868\u793A\u3092\u78BA\u8A8D\u4E2D",
    continue: "Codex \u306B\u5F15\u304D\u7D99\u3050",
    reset: "\u3082\u3046\u4E00\u5EA6",
    remote: "\u30E2\u30D0\u30A4\u30EB\u64CD\u4F5C",
    remoteTitle: "\u5E2D\u3092\u96E2\u308C\u3066\u3082\u3001\u5224\u65AD\u306F\u624B\u5143\u306B",
    remoteBody: "\u30B9\u30DE\u30DB\u3092\u30DA\u30A2\u30EA\u30F3\u30B0\u3057\u3066\u3001\u9032\u6357\u3084\u5DEE\u5206\u3092\u78BA\u8A8D\u3002\u627F\u8A8D\u304C\u5FC5\u8981\u306A\u64CD\u4F5C\u306F\u3001\u3042\u306A\u305F\u306E\u5224\u65AD\u3092\u5F85\u3063\u3066\u304B\u3089\u9032\u307F\u307E\u3059\u3002",
    pending: "\u627F\u8A8D\u5F85\u3061",
    approved: "\u4ECA\u56DE\u306E\u307F\u8A31\u53EF\u3057\u307E\u3057\u305F",
    rejected: "\u62D2\u5426\u3057\u307E\u3057\u305F",
    approve: "\u4ECA\u56DE\u306E\u307F\u8A31\u53EF",
    reject: "\u62D2\u5426",
    control: "\u30B3\u30FC\u30C9\u3082\u30E2\u30C7\u30EB\u3082\u6A29\u9650\u3082\u81EA\u5206\u3067\u7BA1\u7406",
    native: "\u30CD\u30A4\u30C6\u30A3\u30D6\u30A2\u30D7\u30EA",
    nativeBody: "Go \u30A8\u30F3\u30B8\u30F3\u3092\u5185\u8535\u3002\u8FFD\u52A0\u306E CLI \u306F\u4E0D\u8981\u3067\u3059\u3002",
    keys: "\u30BF\u30B9\u30AF\u306B\u5408\u308F\u305B\u3066\u81EA\u5206\u306E API \u30AD\u30FC\u3084\u30ED\u30FC\u30AB\u30EB\u30E2\u30C7\u30EB\u3092\u9078\u629E\u3002",
    source: "\u30AA\u30FC\u30D7\u30F3\u30B3\u30A2\u3092\u81EA\u5206\u3067\u30D3\u30EB\u30C9\u3057\u3001\u627F\u8A8D\u3084\u5909\u66F4\u3092\u624B\u5143\u3067\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
    architecture: "\u69CB\u6210\u56F3\u3092\u898B\u308B",
    start: "\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u3092\u958B\u3044\u3066\u3001\u6700\u521D\u306E\u30BF\u30B9\u30AF\u3078"
  },
  home: {
    ...en.home,
    title: "Hoxi \u2014 \u30ED\u30FC\u30AB\u30EB AI \u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\uFF1AClaude Code\u30FBCodex \u4E26\u5217\u958B\u767A\u3068 EC \u5354\u540C\u904B\u55B6",
    heroBadge: "\u30ED\u30FC\u30AB\u30EB\u512A\u5148\u306E AI \u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9",
    titleLine1: "\u30B3\u30FC\u30C9\u3092\u66F8\u304D\u3001",
    titleLine2: "\u4E8B\u696D\u3092\u80B2\u3066\u308B",
    subtitle: "Code \u3067\u306F Claude Code \u3068 Codex \u3067\u5B9F\u88C5\u3068\u30C6\u30B9\u30C8\u3092\u4E26\u884C\u3057\u3066\u9032\u3081\u307E\u3059\u3002Work \u306B\u5207\u308A\u66FF\u3048\u308C\u3070\u3001\u58F2\u4E0A\u5206\u6790\u3084\u5229\u76CA\u306E\u8A66\u7B97\u3001\u5E83\u544A\u5236\u4F5C\u3082\u3067\u304D\u307E\u3059\u3002"
  },
  desktop: {
    ...en.desktop,
    downloadMacArm64: "macOS \u7248\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9 (Apple Silicon)",
    downloadWindows: "Windows \u7248\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9 (x64)",
    downloadLinux: "Linux \u7248\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9 (x64)",
    downloadDefault: "Hoxi Desktop \u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    archBadge: "WORKSPACE",
    archTitle: "\u30B9\u30D4\u30FC\u30C9\u91CD\u8996\u306E3\u30DA\u30A4\u30F3\u30FB\u30CD\u30A4\u30C6\u30A3\u30D6\u74B0\u5883",
    archSubtitle: "\u5DE6\u3067\u4E26\u5217\u30D6\u30E9\u30F3\u30C1\u7BA1\u7406\u3001\u4E2D\u592E\u3067\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u5236\u5FA1\u3001\u53F3\u3067 Diff\u30FB\u30D6\u30E9\u30A6\u30B6\u30FB\u7AEF\u672B\u3092\u64CD\u4F5C\u3002",
    soloBannerBadge: "SOLO BUILDER",
    soloBannerTitle: "\u4E00\u4EBA\u3067\u30D7\u30ED\u30C0\u30AF\u30C8\u3092\u4F5C\u3063\u3066\u3044\u307E\u3059\u304B\uFF1F",
    soloBannerDesc: "\u9069\u6027\u8A3A\u65AD\u3001\u5B9F\u6E2C LLM \u4FA1\u683C\u8868\u3001\u500B\u4EBA\u958B\u767A\u306E\u5B9F\u6226\u30CE\u30FC\u30C8\u3002",
    soloBannerCta: "1\u4EBA\u4F1A\u793E\u30CF\u30D6\u3092\u898B\u308B \u2192",
    bentoDesktopTitle: "Hoxi Desktop",
    bentoDesktopDesc: "\u5358\u4E00\u30D0\u30A4\u30CA\u30EA\u3067\u5373\u8D77\u52D5\u3002\u30BB\u30C3\u30B7\u30E7\u30F3\u5225\u30EF\u30FC\u30AF\u30C4\u30EA\u30FC\u9694\u96E2\u3068 2\u20134 \u30E2\u30C7\u30EB\u540C\u6642\u6BD4\u8F03\u30FB\u30EF\u30F3\u30AF\u30EA\u30C3\u30AF\u7D71\u5408\u3002",
    bentoStatRam: "~30 MB RAM",
    bentoStatStart: "0.2\u79D2 \u30B3\u30FC\u30EB\u30C9\u8D77\u52D5",
    bentoStatLicense: "\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u30FB\u30AA\u30D5\u30E9\u30A4\u30F3\u5BFE\u5FDC",
    bentoCliTitle: "\u30DE\u30EB\u30C1 CLI \u30B7\u30FC\u30E0\u30EC\u30B9\u5207\u66FF",
    bentoCliDesc: "\u6A19\u6E96\u3067 Go \u30A8\u30F3\u30B8\u30F3\u3092\u5B9F\u884C\u3002\u5236\u9650\u6642\u306F Claude Code\u30FBCodex\u30FBGemini \u3078\u5373\u5EA7\u306B\u5207\u66FF\u3002",
    bentoMobileTitle: "E2EE \u30E2\u30D0\u30A4\u30EB\u9060\u9694\u64CD\u4F5C",
    bentoMobileBadge: "E2EE",
    bentoMobileDesc: "QR \u30DA\u30A2\u30EA\u30F3\u30B0\u3067\u96E2\u5E2D\u4E2D\u3082 Diff \u78BA\u8A8D\u30FB\u30B3\u30DE\u30F3\u30C9\u627F\u8A8D\u3002\u30AA\u30FC\u30D7\u30F3\u30BD\u30FC\u30B9 Remote APK \u4ED8\u5C5E\u3002",
    bentoModelTitle: "BYOK\u30FB\u6700\u65B0\u30E2\u30C7\u30EB\u4FA1\u683C\u8868",
    bentoModelDesc: "\u81EA\u793E\u30AD\u30FC\u30FBOllama \u624B\u6570\u6599\u30BC\u30ED\u3002\u691C\u8A3C\u6E08\u307F\u30B9\u30B3\u30A2\u3068\u5B9F\u8CEA\u30B3\u30B9\u30C8\u3092\u4E00\u89A7\u6BD4\u8F03\u3002",
    bentoOpenTitle: "\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u30FBOS \u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9",
    bentoOpenDesc: "\u5B8C\u5168\u30AA\u30D5\u30E9\u30A4\u30F3\u52D5\u4F5C\u306B\u5BFE\u5FDC\u3002\u5371\u967A\u30B3\u30DE\u30F3\u30C9\u3092\u4E8B\u524D\u906E\u65AD\u3057 Seatbelt \u3067\u9694\u96E2\u5B9F\u884C\u3002",
    pillarsBadge: "CORE CAPABILITIES",
    pillarsTitle: "\u5B9F\u6226\u958B\u767A\u306E\u305F\u3081\u306E6\u3064\u306E\u3053\u3060\u308F\u308A",
    pillarsSub: "\u8EFD\u91CF\u30FB\u9694\u96E2\u30FB\u5236\u5FA1\u53EF\u80FD\u30FB\u4F4E\u30B3\u30B9\u30C8\u2014\u2014\u3059\u3079\u3066\u30ED\u30FC\u30AB\u30EB\u3067\u305D\u306E\u307E\u307E\u691C\u8A3C\u3067\u304D\u307E\u3059\u3002",
    p1Tag: "\u8EFD\u91CF\u30CD\u30A4\u30C6\u30A3\u30D6",
    p1Title: "30 MB \u30E1\u30E2\u30EA\u30010.2 \u79D2\u8D77\u52D5",
    p1Desc: "Go \u30CD\u30A4\u30C6\u30A3\u30D6\u30A8\u30F3\u30B8\u30F3\u3068 SQLite \u3092\u5358\u4E00\u30A2\u30D7\u30EA\u306B\u5185\u8535\u3002Electron \u4E0D\u8981\u3067\u30ED\u30B0\u30A4\u30F3\u306A\u3057\u30FB\u30AA\u30D5\u30E9\u30A4\u30F3\u52D5\u4F5C\u3002",
    p2Tag: "\u4E26\u5217 & \u7AF6\u5408\u6BD4\u8F03",
    p2Title: "\u72EC\u7ACB Worktree \u3068\u30E2\u30C7\u30EB\u540C\u6642\u5BFE\u6C7A",
    p2Desc: "\u30BB\u30C3\u30B7\u30E7\u30F3\u3054\u3068\u306B\u72EC\u7ACB Git \u30EF\u30FC\u30AF\u30C4\u30EA\u30FC\u3092\u5206\u96E2\u30022\u20134 \u30E2\u30C7\u30EB\u306E\u51FA\u529B\u3092 Diff \u6BD4\u8F03\u3057\u3066\u30EF\u30F3\u30AF\u30EA\u30C3\u30AF\u7D71\u5408\u3002",
    p3Tag: "CLI \u5F15\u7D99\u304E",
    p3Title: "\u6587\u8108\u3092\u5207\u3089\u3055\u305A\u30A8\u30F3\u30B8\u30F3\u3092\u5373\u5207\u66FF",
    p3Desc: "\u540C\u4E00\u30BB\u30C3\u30B7\u30E7\u30F3\u5185\u3067 Go \u30A8\u30F3\u30B8\u30F3\u3068\u4E3B\u8981\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0 CLI \u3092\u5207\u66FF\u3002\u65E2\u5B58\u5C65\u6B74\u306E\u30A4\u30F3\u30DD\u30FC\u30C8\u306B\u3082\u5BFE\u5FDC\u3002",
    p4Tag: "\u30C1\u30E3\u30C3\u30C8\u67A0\u306E\u5916\u3078",
    p4Title: "\u5185\u8535\u30D6\u30E9\u30A6\u30B6\u30FB\u30A2\u30D7\u30EA\u64CD\u4F5C\u30FB\u5B9A\u671F\u5B9F\u884C",
    p4Desc: "\u6C38\u7D9A Chrome \u3084\u30ED\u30B0\u30A4\u30F3\u6E08\u307F\u30BF\u30D6\u3092\u76F4\u63A5\u64CD\u4F5C\u3002\u30A2\u30D7\u30EA\u5225\u627F\u8A8D\u306E\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u64CD\u4F5C\u3084 Cron \u5B9F\u884C\u306B\u3082\u5BFE\u5FDC\u3002",
    p5Tag: "\u4F4E\u30B3\u30B9\u30C8 & \u5B89\u5B9A",
    p5Title: "\u30C7\u30E5\u30A2\u30EB\u30E2\u30C7\u30EB\u7BC0\u7D04\u3068\u30ED\u30FC\u30AB\u30EB 502 \u56DE\u907F",
    p5Desc: "100% BYOK & Ollama \u5BFE\u5FDC\u3002\u8A2D\u8A08\u3068\u5B9F\u884C\u306E\u30E2\u30C7\u30EB\u5206\u96E2\u3067\u30B3\u30B9\u30C8\u3092\u6291\u3048\u3001\u30D7\u30ED\u30AD\u30B7\u74B0\u5883\u3067\u3082\u5B89\u5B9A\u52D5\u4F5C\u3002",
    p6Tag: "\u5B89\u5168 & \u9060\u9694\u627F\u8A8D",
    p6Title: "Seatbelt \u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u3068 E2EE \u627F\u8A8D",
    p6Desc: "\u524A\u9664\u30FB\u6A29\u9650\u6607\u683C\u30FB\u79D8\u5BC6\u9375\u53C2\u7167\u3092\u5B9F\u884C\u524D\u306B\u906E\u65AD\u3002\u7121\u4EBA\u30E2\u30FC\u30C9\u306F OS \u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u3067\u5B9F\u884C\u3057\u30B9\u30DE\u30DB\u3067\u6697\u53F7\u5316\u627F\u8A8D\u3002",
    faqBadge: "FAQ",
    faqTitle: "\u3088\u304F\u3042\u308B\u8CEA\u554F",
    faqSub: "\u30A2\u30FC\u30AD\u30C6\u30AF\u30C1\u30E3\u3001\u30D7\u30E9\u30A4\u30D0\u30B7\u30FC\u3001\u30AA\u30D5\u30E9\u30A4\u30F3\u5229\u7528\u3001\u30B3\u30B9\u30C8\u3078\u306E\u7C21\u6F54\u306A\u56DE\u7B54\u3002",
    faq1Q: "\u5148\u306B OpenCode \u3084\u5916\u90E8 CLI \u3092\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3059\u308B\u5FC5\u8981\u304C\u3042\u308A\u307E\u3059\u304B\uFF1F",
    faq1A: "\u4E0D\u8981\u3067\u3059\u3002Hoxi \u306F\u30D7\u30ED\u30BB\u30B9\u5185\u306B Go \u30CD\u30A4\u30C6\u30A3\u30D6 Agent \u30A8\u30F3\u30B8\u30F3\u3092\u5185\u8535\u3057\u3066\u3044\u308B\u305F\u3081\u3001API \u30AD\u30FC\u3084 Ollama \u3092\u8A2D\u5B9A\u3059\u308B\u3060\u3051\u3067\u5373\u5EA7\u306B\u958B\u59CB\u3067\u304D\u3001\u5FC5\u8981\u306B\u5FDC\u3058\u3066 Claude Code\u30FBCodex\u30FBGemini CLI \u3078\u5207\u308A\u66FF\u3048\u3089\u308C\u307E\u3059\u3002",
    faq2Q: "Cursor \u3084 Claude Code \u3068\u4F55\u304C\u9055\u3044\u307E\u3059\u304B\uFF1F",
    faq2A: "\u666E\u6BB5\u306E\u30A8\u30C7\u30A3\u30BF\u3084 Claude Code \u3092\u4F7F\u3044\u306A\u304C\u3089\u3001\u8907\u6570\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3001\u72EC\u7ACB\u3057\u305F\u4F5C\u696D\u30C4\u30EA\u30FC\u3001\u30EC\u30D3\u30E5\u30FC\u3001\u627F\u8A8D\u3092\u4E00\u5143\u7BA1\u7406\u3057\u3001CLI \u9593\u3067\u5F15\u304D\u7D99\u3052\u307E\u3059\u3002",
    faq3Q: "\u767B\u9332\u306F\u5FC5\u8981\u3067\u3059\u304B\uFF1F\u30AA\u30D5\u30E9\u30A4\u30F3\u3067\u3082\u4F7F\u3048\u307E\u3059\u304B\uFF1F",
    faq3A: "\u30ED\u30FC\u30AB\u30EB\u958B\u767A\u306F\u767B\u9332\u4E0D\u8981\u3067\u3059\u3002Ollama \u306A\u3069\u3092\u4E8B\u524D\u306B\u8A2D\u5B9A\u3059\u308B\u3068\u30AA\u30D5\u30E9\u30A4\u30F3\u3067\u4F5C\u696D\u3067\u304D\u307E\u3059\u3002\u30AF\u30E9\u30A6\u30C9\u30E2\u30C7\u30EB\u3084\u30AA\u30F3\u30E9\u30A4\u30F3\u6A5F\u80FD\u306B\u306F\u63A5\u7D9A\u304C\u5FC5\u8981\u3067\u3059\u3002",
    faq4Q: "\u30B3\u30FC\u30C9\u306E\u9001\u4FE1\u5148\u3068\u5B9F\u884C\u6A29\u9650\u306F\uFF1F",
    faq4A: "\u4F5C\u696D\u9818\u57DF\u306F\u7AEF\u672B\u4E0A\u306B\u3042\u308A\u307E\u3059\u3002\u30AF\u30E9\u30A6\u30C9\u30E2\u30C7\u30EB\u5229\u7528\u6642\u306F\u5165\u529B\u3068\u95A2\u9023\u30B3\u30FC\u30C9\u304C\u9078\u629E\u3057\u305F\u4E8B\u696D\u8005\u3084\u30B2\u30FC\u30C8\u30A6\u30A7\u30A4\u306B\u9001\u3089\u308C\u307E\u3059\u3002\u6A5F\u5BC6\u64CD\u4F5C\u306B\u306F\u30ED\u30FC\u30AB\u30EB\u627F\u8A8D\u30DD\u30EA\u30B7\u30FC\u304C\u9069\u7528\u3055\u308C\u3001\u30B5\u30F3\u30C9\u30DC\u30C3\u30AF\u30B9\u5BFE\u5FDC\u306F OS \u306B\u3088\u308A\u307E\u3059\u3002",
    faq5Q: "\u30E2\u30D0\u30A4\u30EB\u9060\u9694\u64CD\u4F5C\u306F\u3069\u3046\u63A5\u7D9A\u3057\u307E\u3059\u304B\uFF1F\u7B2C\u4E09\u8005\u306B\u30B3\u30FC\u30C9\u306F\u898B\u3089\u308C\u307E\u3059\u304B\uFF1F",
    faq5A: "\u30DA\u30A2\u30EA\u30F3\u30B0\u5F8C\u3001LAN \u307E\u305F\u306F\u8A2D\u5B9A\u3057\u305F\u30C8\u30F3\u30CD\u30EB\u3067\u63A5\u7D9A\u3057\u307E\u3059\u3002\u30A8\u30F3\u30C9\u30C4\u30FC\u30A8\u30F3\u30C9\u6697\u53F7\u5316\u304C\u6709\u52B9\u306A\u5834\u5408\u3001\u4E2D\u7D99\u5074\u304B\u3089\u672C\u6587\u306F\u898B\u3048\u307E\u305B\u3093\u304C\u901A\u4FE1\u91CF\u3084\u6642\u523B\u306F\u5206\u304B\u308A\u307E\u3059\u3002",
    faq6Q: "Hoxi \u306E\u6599\u91D1\u4F53\u7CFB\u306F\uFF1F\u30C8\u30FC\u30AF\u30F3\u306E\u4E0A\u4E57\u305B\u624B\u6570\u6599\u306F\u3042\u308A\u307E\u3059\u304B\uFF1F",
    faq6A: "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u3068 CLI \u306E\u30B3\u30A2\u306F Apache-2.0 \u3067\u3059\u3002\u81EA\u5206\u306E\u30AD\u30FC\u3067\u76F4\u63A5\u5229\u7528\u3059\u308B\u5834\u5408\u3001\u30E2\u30C7\u30EB\u63D0\u4F9B\u5143\u304C\u8AB2\u91D1\u3057\u3001Hoxi \u306E\u4E0A\u4E57\u305B\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u62E1\u5F35\u6A5F\u80FD\u3084\u30AA\u30F3\u30E9\u30A4\u30F3\u30B5\u30FC\u30D3\u30B9\u306F\u6709\u6599\u306E\u5834\u5408\u304C\u3042\u308A\u307E\u3059\u3002"
  },
  download: {
    ...en.download,
    heroEyebrow: "HOXI DESKTOP \xB7 GO + WAILS \u30CD\u30A4\u30C6\u30A3\u30D6",
    title: "Hoxi \u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    subtitle: "Go \u30CD\u30A4\u30C6\u30A3\u30D6\u30A8\u30F3\u30B8\u30F3\u5185\u8535\u3001\u30ED\u30B0\u30A4\u30F3\u4E0D\u8981\u306E\u5358\u4E00\u30D1\u30C3\u30B1\u30FC\u30B8\u3002\u30A4\u30F3\u30B9\u30C8\u30FC\u30E9\u30FC\u3001CLI \u30B9\u30AF\u30EA\u30D7\u30C8\u3001SHA-256 \u691C\u8A3C\u5024\u3092\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u540C\u671F\u3002",
    latestBadge: "\u6700\u65B0",
    currentDevice: "\u3053\u306E\u30C7\u30D0\u30A4\u30B9",
    detectedDevice: "\u691C\u51FA\u3055\u308C\u305F OS",
    allPackagesTitle: "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u7248\u30D1\u30C3\u30B1\u30FC\u30B8\u4E00\u89A7",
    allPackagesSub: "\u516C\u5F0F\u76F4\u63A5\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    shaCopied: "\u30B3\u30D4\u30FC\u6E08\u307F",
    altMirror: "\u4EE3\u66FF\u30DF\u30E9\u30FC",
    browseReleases: "Releases \u4E00\u89A7\u3092\u898B\u308B",
    githubAllReleases: "GitHub Releases \u4E00\u89A7",
    cliTitle: "1\u884C\u30B3\u30DE\u30F3\u30C9\u3067\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB",
    cliSubtitle: "SHA-256 \u3092\u81EA\u52D5\u691C\u8A3C\u3057\u3001hoxi \u3092 PATH \u306B\u767B\u9332\u3057\u307E\u3059\u3002",
    cliCopy: "\u30B3\u30D4\u30FC",
    cliCopied: "\u30B3\u30D4\u30FC\u6E08\u307F",
    cliNote: "\u30D0\u30FC\u30B8\u30E7\u30F3\u56FA\u5B9A\u30FB\u30AB\u30B9\u30BF\u30E0\u30DF\u30E9\u30FC\u30FB\u30AF\u30EA\u30FC\u30F3\u30A2\u30F3\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u306B\u5BFE\u5FDC\u3002\u30B9\u30AF\u30EA\u30D7\u30C8\u306F GitHub \u306E scripts/ \u3067\u516C\u958B\u3055\u308C\u3066\u3044\u307E\u3059\u3002",
    mobileTitle: "Hoxi \u30E2\u30D0\u30A4\u30EB\u7248\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    mobileIosTitle: "Hoxi iOS \u7248",
    mobileIosArch: "\u627F\u8A8D\u5F85\u3061\u4EF6\u6570\u306E\u901A\u77E5\u3068\u97F3\u58F0\u5165\u529B",
    mobileIosIpa: "IPA \u30D5\u30A1\u30A4\u30EB\u306B\u306F\u6709\u52B9\u306A\u7F72\u540D\u304C\u5FC5\u8981\u3067\u3059\u3002Safari \u304B\u3089\u76F4\u63A5\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3059\u308B\u3053\u3068\u306F\u3067\u304D\u307E\u305B\u3093\u3002",
    mobileAndroidTitle: "Hoxi Android \u7248",
    mobileAndroidArch: "APK \xB7 LAN \u307E\u305F\u306F\u30C8\u30F3\u30CD\u30EB\u3067\u63A5\u7D9A",
    mobileF1Title: "QR \u30DA\u30A2\u30EA\u30F3\u30B0",
    mobileF1Desc: "QR \u30B3\u30FC\u30C9\u3067\u7AEF\u672B\u3092\u63A5\u7D9A\u3057\u307E\u3059\u3002",
    mobileF2Title: "\u4EF6\u6570\u306E\u307F\u901A\u77E5",
    mobileF2Desc: "\u8A73\u7D30\u306F\u30A2\u30D7\u30EA\u3067\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
    mobileF3Title: "\u9032\u6357\u3068\u5DEE\u5206",
    mobileF3Desc: "\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u9032\u6357\u3068\u5909\u66F4\u3092\u78BA\u8A8D\u3057\u307E\u3059\u3002",
    mobileSubtitle: "\u30C7\u30B9\u30AF\u3092\u96E2\u308C\u3066\u3044\u3066\u3082 E2EE \u6697\u53F7\u5316\u7D4C\u7531\u3067\u30BB\u30C3\u30B7\u30E7\u30F3\u78BA\u8A8D\u3001Diff \u30EC\u30D3\u30E5\u30FC\u3001\u5B89\u5168\u30B2\u30FC\u30C8\u627F\u8A8D\u304C\u884C\u3048\u307E\u3059\u3002",
    mobileStatusBadge: "\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u4E0D\u53EF",
    mobileRemoteBadge: "\u30BD\u30FC\u30B9\u30B3\u30FC\u30C9\u306E\u30A2\u30FC\u30AB\u30A4\u30D6",
    mobileRemoteTitle: "Hoxi Remote \u304B\u3089\u306E\u79FB\u884C",
    mobileRemoteDesc: "Hoxi Remote \u306E\u4FDD\u5B88\u306F\u7D42\u4E86\u3057\u307E\u3057\u305F\u3002\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u3067\u65E7\u30DA\u30A2\u30EA\u30F3\u30B0\u3092\u89E3\u9664\u3057\u3001Hoxi \u30E2\u30D0\u30A4\u30EB\u7248\u3092\u5225\u9014\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u3057\u3066\u518D\u5EA6\u30DA\u30A2\u30EA\u30F3\u30B0\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    mobileRemoteCta: "\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u898B\u308B",
    mobileNotifyBtn: "\u5165\u624B\u65B9\u6CD5\u3092\u554F\u3044\u5408\u308F\u305B\u308B",
    historyTitle: "\u30EA\u30EA\u30FC\u30B9\u5C65\u6B74",
    historySub: "\u5404\u8A00\u8A9E\u306E\u30EA\u30EA\u30FC\u30B9\u30CE\u30FC\u30C8\u3068\u516C\u5F0F\u30A4\u30F3\u30B9\u30C8\u30FC\u30E9\u30FC\u3092\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u540C\u671F\u3002",
    upgradeNotesLabel: "\u30A2\u30C3\u30D7\u30B0\u30EC\u30FC\u30C9\u6642\u306E\u6CE8\u610F",
    showAllReleases: "\u5168 {count} \u4EF6\u306E\u30EA\u30EA\u30FC\u30B9\u3092\u8868\u793A",
    showFewerReleases: "\u53E4\u3044\u30EA\u30EA\u30FC\u30B9\u3092\u6298\u308A\u305F\u305F\u3080",
    historyNoNotes: "\u3053\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u306E\u30EA\u30EA\u30FC\u30B9\u30CE\u30FC\u30C8\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    historyEmpty: "\u516C\u958B\u6E08\u307F\u306E\u30EA\u30EA\u30FC\u30B9\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002",
    allVersions: "\u5168\u30A4\u30F3\u30B9\u30C8\u30FC\u30E9\u30FC\u30FB\u30E2\u30D0\u30A4\u30EB\u7248",
    seoTitle: "Hoxi \u30C0\u30A6\u30F3\u30ED\u30FC\u30C9 \u2014 macOS\u30FBWindows\u30FBLinux\u30FBiOS\u30FBAndroid",
    seoDescription: "macOS\u3001Windows\u3001Linux \u5411\u3051 Hoxi \u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u7248\u3068 iOS\u3001Android \u5411\u3051\u30E2\u30D0\u30A4\u30EB\u7248\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3002CLI \u306E\u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u624B\u9806\u3001SHA-256 \u30C1\u30A7\u30C3\u30AF\u30B5\u30E0\u3001\u30EA\u30EA\u30FC\u30B9\u5C65\u6B74\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002"
  },
  models: {
    ...en.models,
    title: "AI \u30E2\u30C7\u30EB\u30E9\u30F3\u30AD\u30F3\u30B0",
    subtitle: "\u80FD\u529B\u30B9\u30B3\u30A2\u3068\u516C\u5F0F\u4FA1\u683C\u3092\u540C\u4E00\u57FA\u6E96\u3067\u6BD4\u8F03\u3057\u3001\u7528\u9014\u306B\u6700\u9069\u306A\u30E2\u30C7\u30EB\u3068\u672C\u5F53\u306E\u30B3\u30B9\u30D1\u3092\u898B\u6975\u3081\u3089\u308C\u307E\u3059\u3002",
    tabs: {
      ...en.models.tabs,
      overall: "\u7DCF\u5408",
      value: "\u30B3\u30B9\u30D1",
      cheapest: "\u6700\u5B89",
      fastest: "\u6700\u901F",
      context: "\u9577\u6587\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8"
    },
    columns: {
      ...en.models.columns,
      model: "\u30E2\u30C7\u30EB",
      overall: "\u30B9\u30B3\u30A2",
      input: "\u5165\u529B",
      output: "\u51FA\u529B",
      blended: "\u6DF7\u5408\u5358\u4FA1",
      value: "\u30B3\u30B9\u30D1",
      tps: "\u901F\u5EA6",
      ttft: "\u9045\u5EF6",
      context: "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8"
    },
    filters: {
      ...en.models.filters,
      vendor: "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC",
      reasoning: "\u30BF\u30A4\u30D7",
      reasoningOnly: "\u63A8\u8AD6\u30E2\u30C7\u30EB\u306E\u307F",
      maxPrice: "\u6DF7\u5408\u5358\u4FA1\u306E\u4E0A\u9650",
      noLimit: "\u6307\u5B9A\u306A\u3057",
      reset: "\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u30EA\u30BB\u30C3\u30C8",
      scenePresets: "\u30D7\u30EA\u30BB\u30C3\u30C8\uFF1A"
    },
    compareDrawer: {
      ...en.models.compareDrawer,
      selected: "{count} \u4EF6\u9078\u629E\u4E2D",
      checkedCount: "{count} \u4EF6\u3092\u6BD4\u8F03\u9078\u629E\u4E2D",
      pickOneMore: "\u3042\u3068 1 \u4EF6\u9078\u629E",
      startCompare: "\u6BD4\u8F03\u3092\u958B\u59CB",
      clear: "\u30AF\u30EA\u30A2",
      limitTip: "\u6700\u5927 3 \u4EF6\u307E\u3067"
    },
    badges: {
      free: "\u7121\u6599",
      thinking: "\u63A8\u8AD6",
      deepThinking: "\u6DF1\u3044\u63A8\u8AD6"
    },
    card: {
      addedToCompare: "\u6BD4\u8F03\u8FFD\u52A0\u6E08",
      addToCompare: "+ \u6BD4\u8F03",
      overallScore: "\u7DCF\u5408\u30B9\u30B3\u30A2",
      blendedPrice: "\u6DF7\u5408\u5358\u4FA1",
      inputOutput: "\u5165\u529B / \u51FA\u529B",
      contextWindow: "\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u9577",
      throughput: "\u51FA\u529B\u901F\u5EA6",
      viewReview: "\u8A73\u7D30\u30EC\u30D3\u30E5\u30FC\u3092\u898B\u308B"
    },
    searchPlaceholder: "\u30E2\u30C7\u30EB\u540D\u3084\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u691C\u7D22\uFF08\u4F8B: Claude, DeepSeek, Flash\uFF09...",
    viewMode: {
      table: "\u30C6\u30FC\u30D6\u30EB",
      cards: "\u30AB\u30FC\u30C9"
    },
    seoTitle: "AI \u30E2\u30C7\u30EB\u6027\u80FD\u30E9\u30F3\u30AD\u30F3\u30B0\u30FB\u4FA1\u683C\u6BD4\u8F03 \u2014 Hoxi",
    seoDescription: "\u4E3B\u8981 LLM \u3092\u80FD\u529B\u30B9\u30B3\u30A2\u3001\u5165\u529B\u30FB\u51FA\u529B\u5358\u4FA1\u3001\u6DF7\u5408\u30B3\u30B9\u30C8\u3001\u30B3\u30B9\u30D1\u6307\u6570\u3001\u51FA\u529B\u901F\u5EA6\u3001\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u9577\u3067\u5FB9\u5E95\u6BD4\u8F03\u3002\u5168\u30C7\u30FC\u30BF\u306B\u51FA\u5178\u3068\u78BA\u8A8D\u65E5\u3092\u660E\u8A18\u3002"
  },
  model: {
    ...en.model,
    seoTitle: "{name} \u2014 \u4FA1\u683C\u30FB\u80FD\u529B\u30B9\u30B3\u30A2\u30FB\u7528\u9014\u5225\u8A55\u4FA1 | Hoxi",
    offerDescription: "100\u4E07\u5165\u529B\u30C8\u30FC\u30AF\u30F3\u3042\u305F\u308A\u306E\u516C\u5F0F\u5B9A\u4FA1",
    scores: "\u80FD\u529B\u30B9\u30B3\u30A2",
    pricing: "\u516C\u5F0F\u6599\u91D1\u8A73\u7D30",
    scenes: "\u304A\u3059\u3059\u3081\u306E\u7528\u9014",
    highlights: "\u5F37\u307F",
    caveats: "\u6CE8\u610F\u70B9",
    backToList: "\u30E2\u30C7\u30EB\u4E00\u89A7\u3078\u623B\u308B",
    blendedShort: "\u6DF7\u5408\u5358\u4FA1",
    scoreShort: "\u30B9\u30B3\u30A2",
    tags: {
      ...en.model.tags,
      reasoning: "\u63A8\u8AD6\u30E2\u30C7\u30EB",
      openWeights: "\u30AA\u30FC\u30D7\u30F3\u30A6\u30A7\u30A4\u30C8",
      image: "\u753B\u50CF\u5165\u529B",
      audio: "\u97F3\u58F0\u5165\u529B",
      video: "\u52D5\u753B\u5165\u529B",
      free: "\u7121\u6599"
    }
  },
  compare: {
    ...en.compare,
    title: "AI \u30E2\u30C7\u30EB\u6BD4\u8F03",
    subtitle: "2\u301C4\u500B\u306E\u5019\u88DC\u30E2\u30C7\u30EB\u3092\u4E26\u3079\u3066\u6BD4\u8F03\u3002\u9078\u629E\u72B6\u614B\u306F URL \u306B\u540C\u671F\u3055\u308C\u3001\u305D\u306E\u307E\u307E\u5171\u6709\u3067\u304D\u307E\u3059\u3002",
    seoTitle: "AI \u30E2\u30C7\u30EB\u6BD4\u8F03 \u2014 \u6027\u80FD\u30FB\u4FA1\u683C\u30FB\u901F\u5EA6\u3092\u4E26\u3079\u3066\u691C\u8A3C | Hoxi",
    seoTitleWith: "{names} \u306E\u6BD4\u8F03 | Hoxi",
    seoDescriptionWith: "{names} \u306E\u5FB9\u5E95\u6BD4\u8F03\uFF1A\u7DCF\u5408\u30B9\u30B3\u30A2\u3001\u5165\u51FA\u529B\u5358\u4FA1\u3001\u6DF7\u5408\u30B3\u30B9\u30C8\u3001\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u9577\u3001\u63A8\u8AD6\u901F\u5EA6\u3092\u4E26\u3079\u3066\u6BD4\u8F03\u3002",
    seoKeywords: "AI\u30E2\u30C7\u30EB\u6BD4\u8F03, LLM\u4FA1\u683C\u6BD4\u8F03, \u30E2\u30C7\u30EB\u6027\u80FD\u6BD4\u8F03, API\u30C8\u30FC\u30AF\u30F3\u5358\u4FA1\u6BD4\u8F03",
    pick: "\u6BD4\u8F03\u3059\u308B\u30E2\u30C7\u30EB\u3092\u9078\u629E\uFF08\u6700\u5927 {max} \u4EF6\uFF09",
    needMore: "\u6BD4\u8F03\u3059\u308B\u306B\u306F2\u3064\u4EE5\u4E0A\u306E\u30E2\u30C7\u30EB\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    field: "\u9805\u76EE",
    modalities: "\u5165\u529B\u30E2\u30C0\u30EA\u30C6\u30A3",
    summary: "\u3072\u3068\u3053\u3068\u8A55\u4FA1",
    yes: "\u5BFE\u5FDC",
    no: "\u975E\u5BFE\u5FDC",
    billingTitle: "\u8AB2\u91D1\u30EB\u30FC\u30EB\u306E\u9055\u3044"
  },
  tools: {
    ...en.tools,
    title: "\u30C4\u30FC\u30EB\u7BB1",
    heroEyebrow: "{tools} \u30C4\u30FC\u30EB \xB7 {endpoints} \u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8 \xB7 {providers} \u30D7\u30ED\u30D0\u30A4\u30C0\u30FC",
    heroLine1: "\u3059\u3079\u3066\u306E\u30C4\u30FC\u30EB\u3092\u3001",
    heroLine2: "\u3072\u3068\u3064\u306E\u6B8B\u9AD8\u3067\u3002",
    subtitle: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u304C\u305D\u306E\u307E\u307E\u547C\u3073\u51FA\u305B\u308B\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u5F93\u91CF\u8AB2\u91D1 API\u30FB\u30C4\u30FC\u30EB\u30C7\u30A3\u30EC\u30AF\u30C8\u30EA\u3002\u5358\u4E00\u6B8B\u9AD8\u3067\u6C7A\u6E08\u3067\u304D\u3001\u30D9\u30F3\u30C0\u30FC\u3054\u3068\u306E\u5951\u7D04\u3084\u30B5\u30D6\u30B9\u30AF\u7BA1\u7406\u306F\u4E0D\u8981\u3067\u3059\u3002",
    seoTitle: "Agent \u30C4\u30FC\u30EB\uFF06\u691C\u8A3C\u6E08\u307F API \u30C7\u30A3\u30EC\u30AF\u30C8\u30EA | Hoxi",
    seoDescription: "Hoxi\u30FBClaude Code\u30FBMCP \u304B\u3089\u76F4\u7D50\u5229\u7528\u3067\u304D\u308B {tools} \u7A2E\u306E\u30C4\u30FC\u30EB\u3001{endpoints} \u500B\u306E\u691C\u8A3C\u6E08\u307F Agent API\u3001{providers} \u793E\u306E\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC\u3092\u53CE\u9332\u3002",
    searchPlaceholder: "\u30AB\u30BF\u30ED\u30B0\u3092\u691C\u7D22 \u2014 'video gen', 'amazon reviews', 'tiktok', 'apify' \u306A\u3069\u3067\u8A66\u3057\u3066\u304F\u3060\u3055\u3044",
    allCategories: "\u3059\u3079\u3066",
    showMore: "\u3082\u3063\u3068\u898B\u308B",
    showLess: "\u6298\u308A\u305F\u305F\u3080",
    noMatchTitle: '"{query}" \u306B\u4E00\u81F4\u3059\u308B\u30C4\u30FC\u30EB\u306F\u3042\u308A\u307E\u305B\u3093',
    noMatchDesc: "\u3088\u308A\u5E83\u3044\u30AD\u30FC\u30EF\u30FC\u30C9\u3067\u691C\u7D22\u3059\u308B\u304B\u3001\u5DE6\u5074\u306E\u30AB\u30C6\u30B4\u30EA\u3092\u5207\u308A\u66FF\u3048\u3066\u304F\u3060\u3055\u3044\u3002",
    emptyTitle: "\u30C4\u30FC\u30EB\u304C\u3042\u308A\u307E\u305B\u3093",
    emptyDesc: "\u3053\u306E\u30AB\u30C6\u30B4\u30EA\u306B\u306F\u307E\u3060\u30C4\u30FC\u30EB\u304C\u767B\u9332\u3055\u308C\u3066\u3044\u307E\u305B\u3093\u3002",
    markupFootnote: "* \u304C\u4ED8\u3044\u305F\u30AB\u30C6\u30B4\u30EA\u306E\u4E00\u90E8\u30C4\u30FC\u30EB\u306B\u306F\u5C11\u984D\u306E\u30D7\u30E9\u30C3\u30C8\u30D5\u30A9\u30FC\u30E0\u624B\u6570\u6599\u304C\u542B\u307E\u308C\u307E\u3059\u3002\u30AB\u30FC\u30C9\u3092\u958B\u3044\u3066\u5404\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u3092\u3054\u78BA\u8A8D\u304F\u3060\u3055\u3044\u3002",
    zeroMarkup: "\u624B\u6570\u65990%",
    zeroMarkupTip: "\u30D7\u30E9\u30C3\u30C8\u30D5\u30A9\u30FC\u30E0\u306E\u4E0A\u4E57\u305B\u624B\u6570\u6599\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    zeroMarkupPartialTip: "\u307B\u3068\u3093\u3069\u306E\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8\u306F\u624B\u6570\u6599\u306A\u3057\u3067\u3059\u304C\u3001\u4E00\u90E8\u306B\u624B\u6570\u6599\u304C\u542B\u307E\u308C\u307E\u3059\u3002",
    giveToAgent: "\u4EE5\u4E0B\u306E\u30D7\u30ED\u30F3\u30D7\u30C8\u3092\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u306B\u6E21\u3057\u3066\u958B\u59CB\u3057\u307E\u3057\u3087\u3046",
    copyPrompt: "\u30D7\u30ED\u30F3\u30D7\u30C8\u3092\u30B3\u30D4\u30FC",
    copied: "\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",
    endpointsTitle: "\u30A8\u30F3\u30C9\u30DD\u30A4\u30F3\u30C8",
    useCasesTitle: "\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u3067\u8A66\u3057\u3066\u307F\u308B",
    relatedCategories: "\u95A2\u9023\u30AB\u30C6\u30B4\u30EA",
    visitWebsite: "\u516C\u5F0F\u30B5\u30A4\u30C8",
    viewDocs: "\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8",
    closeModal: "\u8A73\u7D30\u3092\u9589\u3058\u308B",
    kindCategory: "\u30AB\u30C6\u30B4\u30EA",
    kindProvider: "\u30D7\u30ED\u30D0\u30A4\u30C0\u30FC",
    kindSaas: "\u30A4\u30F3\u30C7\u30A3\u30FC\u30B9\u30BF\u30C3\u30AF"
  },
  skills: {
    ...en.skills,
    title: "Hoxi Agent Skills",
    subtitle: "Hoxi \u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u3078\u76F4\u63A5\u5C0E\u5165\u3067\u304D\u308B Agent Skills\u3002\u5C0E\u5165\u6642\u306B SKILL.md \u3092\u53D6\u5F97\u3057\u3001\u30ED\u30FC\u30AB\u30EB\u3067 SHA-256 \u30C0\u30A4\u30B8\u30A7\u30B9\u30C8\u3092\u691C\u8A3C\u3057\u307E\u3059\u3002",
    downloadApp: "Hoxi \u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    installNote: "\u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u30A2\u30D7\u30EA\u306E Inspector \u2192 Skills \u2192 Marketplace \u304B\u3089\u5C0E\u5165\u3067\u304D\u307E\u3059\u3002SKILL.md \u306E\u53D6\u5F97\u3068\u30CF\u30C3\u30B7\u30E5\u691C\u8A3C\u306E\u307F\u884C\u3044\u3001\u30EA\u30E2\u30FC\u30C8\u30B9\u30AF\u30EA\u30D7\u30C8\u306F\u81EA\u52D5\u5B9F\u884C\u3057\u307E\u305B\u3093\u3002",
    viewSource: "\u30BD\u30FC\u30B9\u3092\u898B\u308B",
    empty: "\u30AB\u30BF\u30ED\u30B0\u3092\u6E96\u5099\u4E2D\u3067\u3059",
    seoTitle: "Hoxi Agent Skills \u30AB\u30BF\u30ED\u30B0 \u2014 \u30A4\u30F3\u30B9\u30C8\u30FC\u30EB\u53EF\u80FD\u306A\u30B9\u30AD\u30EB\u96C6 | Hoxi",
    seoDescription: "Hoxi \u30C7\u30B9\u30AF\u30C8\u30C3\u30D7\u3078\u76F4\u63A5\u5C0E\u5165\u3067\u304D\u308B\u516C\u5F0F Agent Skills \u30AB\u30BF\u30ED\u30B0\u3002SHA-256 \u30C0\u30A4\u30B8\u30A7\u30B9\u30C8\u691C\u8A3C\u6E08\u307F SKILL.md \u3092\u914D\u4FE1\u3002"
  },
  posts: {
    ...en.posts,
    title: "\u30D6\u30ED\u30B0",
    subtitle: "AI \u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u3001\u30D7\u30ED\u30C0\u30AF\u30C8\u958B\u767A\u30011\u4EBA\u4F1A\u793E\u904B\u55B6\u306E\u5B9F\u8DF5\u30CE\u30FC\u30C8\u3002",
    allCategories: "\u3059\u3079\u3066",
    category: "\u30AB\u30C6\u30B4\u30EA",
    previous: "\u524D\u3078",
    next: "\u6B21\u3078",
    backToList: "\u8A18\u4E8B\u4E00\u89A7\u3078\u623B\u308B",
    toc: "\u76EE\u6B21",
    seoTitle: "Hoxi \u30D6\u30ED\u30B0 \u2014 AI \u958B\u767A\u30FB\u30BD\u30ED\u8D77\u696D\u30FB\u53CE\u76CA\u5316\u30CE\u30FC\u30C8",
    seoDescription: "AI \u30B3\u30FC\u30C7\u30A3\u30F3\u30B0\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8\u904B\u7528\u3001LLM \u30B3\u30B9\u30C8\u524A\u6E1B\u5B9F\u6E2C\u30011\u4EBA\u4F1A\u793E\u30D7\u30ED\u30C0\u30AF\u30C8\u7ACB\u3061\u4E0A\u3052\u306E\u5B9F\u8DF5\u8A18\u9332\u3002"
  },
  homeCta: {
    ...en.homeCta,
    downloadMac: "macOS \u7248 Hoxi \u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
    leaderboard: "\u30E2\u30C7\u30EB\u30E9\u30F3\u30AD\u30F3\u30B0",
    savings: "\u30B3\u30B9\u30C8\u6BD4\u8F03",
    readiness: "1\u4EBA\u4F1A\u793E \u9069\u6027\u8A3A\u65AD",
    blog: "\u5B9F\u8DF5\u958B\u767A\u30D6\u30ED\u30B0"
  },
  homeSavings: {
    ...en.homeSavings,
    title: "\u30E2\u30C7\u30EB\u6027\u80FD\u3068\u30EA\u30A2\u30EB\u30BF\u30A4\u30E0\u5358\u4FA1",
    subtitle: "\u516C\u5F0F\u5E95\u5024\u3001\u80FD\u529B\u30B9\u30B3\u30A2\u3001\u30B3\u30B9\u30D1\u6307\u6A19\u3092\u4E26\u3079\u3066\u6BD4\u8F03\u3002",
    viewAll: "\u3059\u3079\u3066\u306E\u30E2\u30C7\u30EB\u3092\u898B\u308B",
    detailsLink: "\u8A73\u7D30 \u2192"
  },
  soloPage: {
    ...en.soloPage,
    badge: "1\u4EBA AI \u4F1A\u793E \xB7 \u5B9F\u8DF5\u30D7\u30EC\u30A4\u30D6\u30C3\u30AF & \u30D9\u30F3\u30C1\u30DE\u30FC\u30AF",
    titleLine1: "10\u4EBA\u30C1\u30FC\u30E0\u306E\u3088\u3046\u306B\u958B\u767A\u3057\u3001",
    titleLine2: "1\u4EBA\u306E\u4E88\u7B97\u3067\u56DE\u3059",
    subtitle: "5\u6B21\u5143\u9069\u6027\u8A3A\u65AD\u3001\u691C\u8A3C\u6E08\u307F LLM \u5358\u4FA1\u8868\u3001\u30A4\u30F3\u30C7\u30A3\u30FC\u958B\u767A\u30C4\u30FC\u30EB\u96C6\u3001\u5B9F\u8DF5\u958B\u767A\u30CE\u30FC\u30C8\u3092\u3072\u3068\u3064\u306B\u3002",
    seoTitle: "1\u4EBA\u4F1A\u793E\u30D3\u30EB\u30C0\u30FC\u30CF\u30D6 \u2014 AI \u30BD\u30ED\u8D77\u696D\u5B9F\u8DF5\u30AC\u30A4\u30C9 | Hoxi",
    seoDescription: "5\u6B21\u5143\u9069\u6027\u8A3A\u65AD\u3001\u53CE\u76CA\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u5E33\u7C3F\u3001LLM \u30B3\u30B9\u30C8\u6700\u9069\u5316\u3001\u30A4\u30F3\u30C7\u30A3\u30FC\u958B\u767A\u30C4\u30FC\u30EB\u96C6\u3092\u307E\u3068\u3081\u305F1\u4EBA\u4F1A\u793E\u5B9F\u8DF5\u30DD\u30FC\u30BF\u30EB\u3002"
  },
  homeSidebar: {
    ...en.homeSidebar,
    authorName: "Coller",
    authorRole: "Hoxi \u904B\u55B6\u8005",
    communityBtn: "\u9023\u7D61\u30FB\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3",
    aboutMe: "\u79C1\u306B\u3064\u3044\u3066",
    projectsTitle: "\u9032\u884C\u4E2D\u306E\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
    projectsAll: "\u3059\u3079\u3066\u306E\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
    dataTitle: "\u30C7\u30FC\u30BF",
    dataSummary: "{models} \u30E2\u30C7\u30EB\u30FB{vendors} \u30D9\u30F3\u30C0\u30FC\u3092\u53CE\u9332",
    blogTitle: "\u5B9F\u8DF5\u30D6\u30ED\u30B0",
    blogAll: "\u3059\u3079\u3066\u306E\u8A18\u4E8B"
  },
  about: {
    ...en.about,
    badge: "1\u4EBA\u4F1A\u793E\u5B9F\u8DF5\u30AC\u30A4\u30C9",
    title: "Hoxi \u306B\u3064\u3044\u3066",
    subtitle: "AI \u3092\u5473\u65B9\u306B\u30011\u4EBA\u3067\u30C1\u30FC\u30E0\u306E\u3088\u3046\u306B\u958B\u767A\u3057\u3001\u5FC3\u5730\u3088\u304F\u7D9A\u3051\u308B \u2014\u2014 \u30D5\u30EB\u30B9\u30BF\u30C3\u30AF\u30A8\u30F3\u30B8\u30CB\u30A2\u306B\u3088\u308B1\u4EBA\u4F1A\u793E\u5B9F\u8DF5\u30CE\u30FC\u30C8\u3002",
    seoTitle: "Hoxi \u306B\u3064\u3044\u3066 \u2014 \u30ED\u30FC\u30AB\u30EB\u512A\u5148 AI \u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\uFF06\u900F\u660E\u306A\u4FA1\u683C\u30AC\u30A4\u30C9",
    explore: "1\u4EBA\u4F1A\u793E\u5B9F\u8DF5\u30DE\u30C3\u30D7",
    githubWriting: "\u500B\u4EBA\u30A8\u30C3\u30BB\u30A4\uFF06\u6280\u8853\u30E1\u30E2\uFF08GitHub\uFF09",
    authorName: "Coller",
    authorRole: "1\u4EBA\u4F1A\u793E\u5B9F\u8DF5\u8005",
    authorIntro: "Coller \u3067\u3059\u3002GoPanel\u3001Qingpu AI\u3001\u305D\u3057\u3066\u3053\u306E Hoxi \u30D7\u30E9\u30C3\u30C8\u30D5\u30A9\u30FC\u30E0\u3092\u958B\u767A\u30FB\u904B\u7528\u3057\u3066\u3044\u308B\u30D5\u30EB\u30B9\u30BF\u30C3\u30AF\u30A8\u30F3\u30B8\u30CB\u30A2\u3067\u3059\u3002AI \u3092\u6D3B\u7528\u3057\u305F\u6301\u7D9A\u53EF\u80FD\u306A1\u4EBA\u4F1A\u793E\u306E\u5F62\u3092\u5B9F\u8DF5\u3057\u3066\u3044\u307E\u3059\u3002",
    tagSolo: "\u30A4\u30F3\u30C7\u30A3\u30FC\u30D5\u30EB\u30B9\u30BF\u30C3\u30AF",
    tagAi: "AI \u30B3\u30B9\u30C8\uFF06\u30E2\u30C7\u30EB\u9078\u5B9A",
    tagAudit: "\u672C\u756A\u74B0\u5883\u3067\u5B9F\u6E2C\u6E08\u307F",
    why: {
      title: "\u306A\u305C1\u4EBA\u4F1A\u793E\u306A\u306E\u304B\uFF1F\u6642\u4EE3\u306E\u8EE2\u63DB\u70B9\u3068\u300C1\u4EBA\u30C1\u30FC\u30E0\u300D",
      p1: "\u3053\u308C\u307E\u3067\u306E\u500B\u4EBA\u958B\u767A\u306F\u53B3\u3057\u3044\u300C\u4E0D\u53EF\u80FD\u306E\u4E09\u89D2\u5F62\u300D\u306B\u963B\u307E\u308C\u3066\u304D\u307E\u3057\u305F\u3002\u30D7\u30ED\u30C0\u30AF\u30C8\u306E\u7740\u60F3\u304C\u3042\u3063\u3066\u3082\u5B9F\u88C5\u304C\u8FFD\u3044\u3064\u304B\u305A\u3001\u4F5C\u308A\u7D42\u3048\u3066\u3082\u96C6\u5BA2\u306B\u82E6\u6226\u3057\u3001\u30E6\u30FC\u30B6\u30FC\u304C\u5897\u3048\u3066\u3082\u4FDD\u5B88\u904B\u7528\u30FB\u30B5\u30DD\u30FC\u30C8\u5BFE\u5FDC\u30FB\u30B5\u30FC\u30D0\u30FC\u8CBB\u306B\u62BC\u3057\u6F70\u3055\u308C\u3066\u3057\u307E\u3046\u306E\u3067\u3059\u3002",
      p2: "\u4ECA\u306F\u72B6\u6CC1\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002LLM \u3068 Agent \u306B\u3088\u3063\u3066\u958B\u767A\u3068\u30C7\u30EA\u30D0\u30EA\u30FC\u306E\u9650\u754C\u8CBB\u7528\u306F\u5287\u7684\u306B\u4E0B\u304C\u3063\u3066\u3044\u307E\u3059\u3002AI \u3092\u3046\u307E\u304F\u4F7F\u3044\u3053\u306A\u305B\u3070\u30011\u4EBA\u3067\u30825\u301C10\u4EBA\u306E\u7CBE\u92ED\u30C1\u30FC\u30E0\u306B\u5339\u6575\u3059\u308B\u30A2\u30A6\u30C8\u30D7\u30C3\u30C8\u3092\u51FA\u305B\u307E\u3059\u3002\u300C1\u4EBA\u3067\u30C1\u30FC\u30E0\u306E\u3088\u3046\u306B\u52D5\u304F\u300D\u3053\u3068\u306F\u3001\u3082\u306F\u3084\u6BD4\u55A9\u3067\u306F\u306A\u304F\u73FE\u5B9F\u7684\u306A\u50CD\u304D\u65B9\u3067\u3059\u3002"
    },
    pillars: {
      title: "\u3053\u306E\u30B5\u30A4\u30C8\u3067\u63D0\u4F9B\u3059\u308B\u3082\u306E\uFF1A1\u4EBA\u4F1A\u793E\u306E4\u3064\u306E\u67F1",
      p1: "1. \u5F31\u70B9\u306E\u53EF\u8996\u5316\uFF085\u6B21\u5143\u9069\u6027\u8A3A\u65AD\uFF09\uFF1A\u30D7\u30ED\u30C0\u30AF\u30C8\u3001\u5B9F\u88C5\u3001\u96C6\u5BA2\u3001\u53CE\u76CA\u5316\u3001\u7D99\u7D9A\u529B\u306E\u89B3\u70B9\u304B\u3089\u73FE\u5728\u306E\u30DC\u30C8\u30EB\u30CD\u30C3\u30AF\u3092\u77ED\u6642\u9593\u3067\u628A\u63E1\u3067\u304D\u307E\u3059\u3002",
      p2: "2. AI \u30B3\u30B9\u30C8\u306E\u900F\u660E\u5316\uFF08\u30E2\u30C7\u30EB\u6BD4\u8F03\uFF06\u7BC0\u7D04\u30AC\u30A4\u30C9\uFF09\uFF1A\u5404\u30D9\u30F3\u30C0\u30FC\u306E\u516C\u5F0F\u4FA1\u683C\u3001\u5B9F\u6E2C\u30EC\u30A4\u30C6\u30F3\u30B7\u3001\u30C7\u30E5\u30A2\u30EB\u30E2\u30C7\u30EB\u69CB\u6210\u3092\u6574\u7406\u3057\u3001\u30C8\u30FC\u30AF\u30F3\u8CBB\u7528\u309250%\u301C80%\u524A\u6E1B\u3059\u308B\u9053\u7B4B\u3092\u793A\u3057\u307E\u3059\u3002",
      p3: "3. \u30DF\u30CB\u30DE\u30EB\u306A\u30D5\u30EB\u30B9\u30BF\u30C3\u30AF\u88C5\u5099\uFF08\u30C4\u30FC\u30EB\u7BB1\uFF06Agent \u30B9\u30AD\u30EB\uFF09\uFF1A\u958B\u767A\u74B0\u5883\u3001Agent \u30B9\u30AD\u30EB\u3001\u30C9\u30E1\u30A4\u30F3\u3001CI/CD\u3001\u6C7A\u6E08\u307E\u3067\u3001\u5B9F\u969B\u306B\u672C\u756A\u3067\u4F7F\u3063\u3066\u6B8B\u3063\u305F\u9053\u5177\u3060\u3051\u3092\u307E\u3068\u3081\u3066\u3044\u307E\u3059\u3002",
      p4: "4. \u98FE\u3089\u306A\u3044\u672C\u756A\u30ED\u30B0\uFF08\u5B9F\u8DF5\u30D6\u30ED\u30B0\uFF06\u53CE\u652F\u5E33\u7C3F\uFF09\uFF1A\u673A\u4E0A\u306E\u7A7A\u8AD6\u3067\u306F\u306A\u304F\u3001\u5B9F\u969B\u306E\u30A2\u30FC\u30AD\u30C6\u30AF\u30C1\u30E3\u6539\u5584\u3001\u8A08\u7B97\u8CC7\u6E90\u30B3\u30B9\u30C8\u3001\u30ED\u30FC\u30F3\u30C1\u632F\u308A\u8FD4\u308A\u3068\u6848\u4EF6\u89E3\u4F53\u65B0\u66F8\u3092\u3042\u308A\u306E\u307E\u307E\u516C\u958B\u3057\u3066\u3044\u307E\u3059\u3002"
    },
    values: {
      title: "\u6301\u7D9A\u53EF\u80FD\u306A\u500B\u4EBA\u958B\u767A\u306E\u59FF\u52E2\uFF1A\u4FA1\u5024\u3092\u5C4A\u3051\u3001\u81EA\u5206\u3089\u3057\u304F\u7D9A\u3051\u308B",
      p1: "\u591A\u304F\u306E\u500B\u4EBA\u958B\u767A\u8005\u304C\u3001\u6C17\u3065\u3051\u307024\u6642\u9593\u7A3C\u50CD\u306E\u6D88\u8017\u6226\u306B\u9665\u3063\u3066\u3057\u307E\u3044\u304C\u3061\u3067\u3059\u3002\u72EC\u7ACB\u3057\u305F\u672C\u6765\u306E\u76EE\u7684\u3092\u898B\u5931\u3063\u3066\u3057\u307E\u3063\u3066\u306F\u672C\u672B\u8EE2\u5012\u3067\u3059\u3002",
      p2: "\u79C1\u304C\u76EE\u6307\u30591\u4EBA\u4F1A\u793E\u306F\u3001\u81EA\u5206\u306E\u4EBA\u751F\u306E\u4E3B\u5C0E\u6A29\u3092\u53D6\u308A\u623B\u3059\u3053\u3068\u3067\u3059\u3002AI \u306E\u30EC\u30D0\u30EC\u30C3\u30B8\u3067\u4FA1\u5024\u3042\u308B\u30BD\u30D5\u30C8\u30A6\u30A7\u30A2\u3092\u5C4A\u3051\u308B\u559C\u3073\u3068\u3001\u865A\u6804\u306E\u6307\u6A19\u306B\u632F\u308A\u56DE\u3055\u308C\u305A\u843D\u3061\u7740\u3044\u3066\u53CE\u76CA\u3092\u4E0A\u3052\u308B\u5FC3\u5730\u3088\u3055\u3002\u305D\u306E\u4E21\u7ACB\u3053\u305D\u304C\u30011\u4EBA\u3067\u7D9A\u3051\u308B\u610F\u5473\u3060\u3068\u8003\u3048\u3066\u3044\u307E\u3059\u3002"
    },
    principles: {
      title: "\u79C1\u306E\u539F\u5247\uFF1A\u8AA0\u5B9F\u30FB\u900F\u660E\u30FB\u717D\u3089\u306A\u3044",
      p1: "\u4E00\u652B\u5343\u91D1\u3092\u717D\u3089\u306A\u3044\uFF1A\u300CAI \u30677\u65E5\u3067\u6708\u53CE100\u4E07\u5186\u300D\u306E\u3088\u3046\u306A\u8A87\u5F35\u306F\u66F8\u304D\u307E\u305B\u3093\u30021\u4EBA\u4F1A\u793E\u306F\u5730\u9053\u306A\u30D7\u30ED\u30C0\u30AF\u30C8\u958B\u767A\u3001\u96C6\u5BA2\u3001\u30E6\u30CB\u30C3\u30C8\u30A8\u30B3\u30CE\u30DF\u30AF\u30B9\u306E\u7A4D\u307F\u91CD\u306D\u3067\u3059\u3002",
      p2: "\u691C\u8A3C\u53EF\u80FD\u306A\u30C7\u30FC\u30BF\u3068\u7387\u76F4\u306A\u898B\u89E3\uFF1A\u5404\u30E2\u30C7\u30EB\u306E\u4FA1\u683C\u306F\u516C\u5F0F\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8\u3067\u78BA\u8A8D\u3057\u3001\u7D39\u4ECB\u3059\u308B\u30C4\u30FC\u30EB\u306F\u81EA\u5206\u3067\u4F7F\u3063\u305F\u3082\u306E\u3060\u3051\u3002\u4E3B\u89B3\u7684\u306A\u8A55\u4FA1\u306F\u300C\u7DE8\u96C6\u5224\u65AD\u300D\u3068\u3057\u3066\u660E\u78BA\u306B\u533A\u5225\u3057\u307E\u3059\u3002",
      p3: "1\u4EBA\u3067\u52D5\u3044\u3066\u3082\u3001\u5B64\u7ACB\u3057\u306A\u3044\uFF1A\u500B\u4EBA\u958B\u767A\u306F\u5B64\u72EC\u306B\u306A\u308A\u304C\u3061\u3067\u3059\u3002\u540C\u3058\u65B9\u5411\u3092\u5411\u3044\u3066\u5B9F\u969B\u306B\u30D7\u30ED\u30C0\u30AF\u30C8\u3092\u5C4A\u3051\u3066\u3044\u308B\u4EF2\u9593\u3068\u77E5\u898B\u3092\u5171\u6709\u3067\u304D\u308B\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u3092\u904B\u55B6\u3057\u3066\u3044\u307E\u3059\u3002"
    }
  }
};
const ko = {
  ...en,
  brand: {
    ...en.brand,
    name: "Hoxi",
    tagline: "\uB85C\uCEEC \uC6B0\uC120 \uBA40\uD2F0 \uC5D0\uC774\uC804\uD2B8 \uAC1C\uBC1C \uD658\uACBD"
  },
  nav: {
    ...en.nav,
    home: "Hoxi Code",
    soloBuilder: "1\uC778 \uAE30\uC5C5 (Solo)",
    soloMenuTitle: "1\uC778 \uAE30\uC5C5 \xB7 \uC5ED\uB7C9 \uC9C4\uB2E8 \xB7 \uC2E4\uC804 \uD5C8\uBE0C",
    allSolo: "1\uC778 \uAE30\uC5C5 \uD5C8\uBE0C",
    soloPortal: "1\uC778 \uAE30\uC5C5 \uD5C8\uBE0C",
    soloPortalDesc: "\uC218\uC775\uD654 \uAD6C\uC870, \uD1A0\uD070 \uC6D0\uAC00 \uACC4\uC0B0 \uBC0F 7\uC77C \uB7F0\uCE6D \uD50C\uB808\uC774\uBD81",
    readiness: "1\uC778 \uAE30\uC5C5 \uC5ED\uB7C9 & \uD504\uB85C\uC81D\uD2B8 \uB9E4\uCE6D \uC9C4\uB2E8",
    readinessDesc: "3\uBD84 \uB9CC\uC5D0 5\uCC28\uC6D0 \uC5ED\uB7C9\uACFC \uCD5C\uC801\uC758 \uC218\uC775 \uD504\uB85C\uC81D\uD2B8 Top 3 \uB9E4\uCE6D",
    readinessBadge: "\uD504\uB85C\uC81D\uD2B8 \uCD94\uCC9C",
    projects: "\uD504\uB85C\uC81D\uD2B8",
    projectsDesc: "\uC218\uC775 \uCC3D\uCD9C \uBC29\uC2DD, \uD544\uC218 \uC5ED\uB7C9, \uD1A0\uD070 \uC6D0\uAC00 \uC7A5\uBD80 \uBC0F 7\uC77C \uC2E4\uD589 \uAC00\uC774\uB4DC",
    models: "\uBAA8\uB378 \uC131\uB2A5",
    posts: "\uBE14\uB85C\uADF8",
    tools: "\uD234\uBC15\uC2A4",
    toolsMenuTitle: "\uD234\uBC15\uC2A4",
    toolsCatalog: "Agent \uD234 & API",
    allTools: "\uC804\uCCB4 \uBCF4\uAE30",
    toolsDesc: "\uAC80\uC99D\uB41C Agent API \uBC0F 1\uC778 \uAC1C\uBC1C \uD480\uC2A4\uD0DD \uD234 \uB514\uB809\uD1A0\uB9AC",
    skills: "\uC2A4\uD0AC",
    skillsDesc: "Hoxi \uB370\uC2A4\uD06C\uD1B1\uC5D0 \uBC14\uB85C \uC124\uCE58\uD560 \uC218 \uC788\uB294 \uAC80\uC99D\uB41C Agent \uC2A4\uD0AC",
    download: "\uB2E4\uC6B4\uB85C\uB4DC",
    about: "\uC18C\uAC1C",
    openMenu: "\uBA54\uB274 \uC5F4\uAE30",
    closeMenu: "\uBA54\uB274 \uB2EB\uAE30",
    comingSoon: "\uCD9C\uC2DC \uC608\uC815"
  },
  layout: {
    ...en.layout,
    communityBtn: "\uBB38\uC758\uD558\uAE30",
    communityShort: "\uBB38\uC758",
    userMenu: "\uACC4\uC815 \uBC0F \uBB38\uC758 \uBA54\uB274",
    githubTitle: "GitHub \uC800\uC7A5\uC18C",
    toggleTheme: "\uD14C\uB9C8 \uBAA8\uB4DC \uC804\uD658",
    switchLang: "\uC5B8\uC5B4 \uC804\uD658",
    expandSavingsMenu: "\uD558\uC704 \uBA54\uB274 \uD3BC\uCE58\uAE30"
  },
  auth: {
    ...en.auth,
    signIn: "\uB85C\uADF8\uC778",
    createAccount: "\uD68C\uC6D0\uAC00\uC785"
  },
  member: {
    ...en.member,
    shell: {
      ...en.member.shell,
      navEntry: "\uBA64\uBC84 \uC13C\uD130",
      mainNavigation: "\uB0B4\uBE44\uAC8C\uC774\uC158",
      exploreModels: "AI \uBAA8\uB378 \uD0D0\uC0C9",
      guest: "Hoxi \uBE4C\uB354"
    },
    nav: {
      ...en.member.nav,
      dashboard: "\uAC1C\uC694",
      rewards: "\uCD9C\uC11D \uBC0F \uD3EC\uC778\uD2B8",
      models: "\uD638\uCD9C \uAC00\uB2A5 \uBAA8\uB378",
      keys: "API \uD0A4",
      billing: "\uD3EC\uC778\uD2B8 \uBC0F \uC0AC\uC6A9 \uB0B4\uC5ED",
      tickets: "\uBB38\uC758 \uB0B4\uC5ED",
      account: "\uACC4\uC815 \uC124\uC815"
    },
    account: {
      ...en.member.account,
      logoutBtn: "\uB85C\uADF8\uC544\uC6C3"
    }
  },
  footer: {
    ...en.footer,
    rights: "All rights reserved",
    dataNote: "\uBAA8\uB4E0 \uAC00\uACA9\uACFC \uC810\uC218\uC5D0\uB294 \uCD9C\uCC98\uC640 \uCD5C\uC885 \uD655\uC778\uC77C\uC774 \uD45C\uC2DC\uB429\uB2C8\uB2E4",
    community: "\uAC1C\uBC1C\uC790 \uCEE4\uBBA4\uB2C8\uD2F0",
    privacy: "\uAC1C\uC778\uC815\uBCF4 \uCC98\uB9AC\uBC29\uCE68",
    terms: "\uC774\uC6A9\uC57D\uAD00",
    accountDelete: "\uACC4\uC815 \uC0AD\uC81C"
  },
  projects: {
    ...en.projects,
    seoTitle: "1\uC778 \uAE30\uC5C5 \uD504\uB85C\uC81D\uD2B8 \uC218\uC775\uD654 \uBD84\uC11D \u2014 \uBE44\uC988\uB2C8\uC2A4 \uB85C\uC9C1\xB7\uC6D0\uAC00\xB7\uC2E4\uD589 \uAC00\uC774\uB4DC",
    seoDescription: "\uC2E4\uC81C 1\uC778 \uAE30\uC5C5 AI \uD504\uB85C\uC81D\uD2B8\uC758 \uC218\uC775 \uBAA8\uB378, \uD1A0\uD070 \uC6D0\uAC00 \uC7A5\uBD80, \uD544\uC218 \uC5ED\uB7C9\uACFC 7\uC77C \uC2E4\uD589 \uAC00\uC774\uB4DC\uB97C \uACF5\uAC1C\uD569\uB2C8\uB2E4.",
    eyebrow: "1\uC778 \uAE30\uC5C5 \xB7 \uD06C\uB85C\uC2A4\uBCF4\uB354 \uC2E4\uC804 \uD504\uB85C\uC81D\uD2B8 \uC218\uC775\uD654 \uBD84\uC11D",
    title: "\uD504\uB85C\uC81D\uD2B8 \uBD84\uC11D: \uC5B4\uB5BB\uAC8C \uB3C8\uC744 \uBC8C\uACE0, \uBB34\uC5C7\uC774 \uD544\uC694\uD558\uBA70, \uC5B4\uB5BB\uAC8C \uC2E4\uD589\uD558\uB294\uAC00",
    subtitle: "\uB2E8\uC21C\uD55C \uC1FC\uCF00\uC774\uC2A4\uAC00 \uC544\uB2D9\uB2C8\uB2E4. \uAC01 \uD504\uB85C\uC81D\uD2B8\uC758 \uD575\uC2EC \uBE44\uC988\uB2C8\uC2A4 \uB85C\uC9C1, AI \uD1A0\uD070 \uC6D0\uAC00 \uC7A5\uBD80, 5\uCC28\uC6D0 \uD544\uC218 \uC5ED\uB7C9 \uBC0F \uBE14\uB85C\uADF8 \uAE30\uBC18 7\uC77C \uC2E4\uD589 \uAC00\uC774\uB4DC\uB97C \uACF5\uAC1C\uD569\uB2C8\uB2E4.",
    statProjects: "\uBD84\uC11D\uB41C \uD504\uB85C\uC81D\uD2B8",
    statOpenSource: "\uC624\uD508\uC18C\uC2A4",
    statProd: "\uC0C1\uC6A9 \uC6B4\uC601 \xB7 Toolify \uBCA4\uCE58\uB9C8\uD06C",
    statStack: "\uD575\uC2EC AI \xB7 \uACB0\uC81C \uC2A4\uD0DD",
    logicTitle: "1. \uD504\uB85C\uC81D\uD2B8 \uD575\uC2EC \uB85C\uC9C1",
    logicDesc: "\uB204\uAD6C\uC758 \uC5B4\uB5A4 \uBB38\uC81C\uB97C \uD574\uACB0\uD558\uBA70 \uC65C 1\uC778+AI\uB9CC\uC73C\uB85C \uB0A9\uD488\uACFC \uC6B4\uC601\uC774 \uAC00\uB2A5\uD55C\uC9C0 \uBA85\uD655\uD788 \uBD84\uC11D\uD569\uB2C8\uB2E4.",
    monetizeTitle: "2. \uC218\uC775 \uBAA8\uB378 \uBC0F \uC5F0\uC0B0 \uC6D0\uAC00 \uC7A5\uBD80",
    monetizeDesc: "\uAC1D\uB2E8\uAC00, \uAD6C\uB3C5/\uC885\uB7C9\uC81C \uACFC\uAE08, \uC6D4\uAC04 \uC2E4\uC81C AI \uD1A0\uD070\xB7\uC11C\uBC84 \uC6D0\uAC00\uC640 \uB9E4\uCD9C\uCD1D\uC774\uC775\uB960\uC744 \uACF5\uAC1C\uD569\uB2C8\uB2E4.",
    capabilityTitle: "3. \uD544\uC218 \uC5ED\uB7C9 \uBC0F \uC7A5\uBE44 \uC2A4\uD0DD",
    capabilityDesc: "\uD06C\uB85C\uC2A4\uBCF4\uB354 \uC18C\uC2F1, \uB2E4\uAD6D\uC5B4 SEO, \uD480\uC2A4\uD0DD \uAD6C\uD604, Hoxi \uC790\uB3D9\uD654 \uC2A4\uD0AC\uC758 \uC870\uD569\uC744 \uC81C\uC2DC\uD569\uB2C8\uB2E4.",
    playbookTitle: "4. \uC2E4\uD589 \uBC29\uBC95 \uBC0F \uC2EC\uCE35 \uBD84\uC11D \uBE14\uB85C\uADF8",
    playbookDesc: "\uAC01 \uD504\uB85C\uC81D\uD2B8\uB9C8\uB2E4 3\uB2E8\uACC4 \uC2E4\uD589 \uC694\uC57D\uACFC \uC2EC\uCE35 \uBD84\uC11D \uBE14\uB85C\uADF8\uB97C \uC5F0\uACB0\uD574 \uC989\uC2DC \uB530\uB77C \uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    coreLogicLabel: "\uD504\uB85C\uC81D\uD2B8 \uD575\uC2EC \uB85C\uC9C1",
    monetizeLedgerLabel: "\uC218\uC775\uD654 \uBC0F \uC5F0\uC0B0 \uC6D0\uAC00 \uC7A5\uBD80",
    capabilityStackLabel: "\uD544\uC218 \uC5ED\uB7C9 \uBC0F \uC7A5\uBE44 \uC2A4\uD0DD",
    playbookLabel: "\uC218\uC775 \uB85C\uC9C1 \uBC0F \uC2E4\uD589 \uB2E8\uACC4",
    readBlogBtn: "\uC218\uC775 \uBD84\uC11D \uBE14\uB85C\uADF8 \uC77D\uAE30",
    visitSiteBtn: "\uC0AC\uC774\uD2B8 \uBC29\uBB38",
    sourceCodeBtn: "\uC18C\uC2A4 \uCF54\uB4DC"
  },
  readiness: {
    ...en.readiness,
    seoTitle: "1\uC778 \uAE30\uC5C5 5\uCC28\uC6D0 \uC5ED\uB7C9 \uC9C4\uB2E8 \u2014 \uB0B4 \uAC15\uC810\uC5D0 \uB9DE\uB294 \uC218\uC775 \uD504\uB85C\uC81D\uD2B8 \uCC3E\uAE30 | Hoxi",
    seoDescription: "\uAC1C\uBC1C\uC790\xB7PM\xB7\uB514\uC790\uC774\uB108\xB7\uB9C8\uCF00\uD130\xB7\uD06C\uB85C\uC2A4\uBCF4\uB354 \uC140\uB7EC \uB300\uC0C1 12\uAC1C \uC2DC\uB098\uB9AC\uC624 \uC9C4\uB2E8. \uAC80\uC99D\xB7\uAC1C\uBC1C\xB7\uC720\uD1B5\xB7\uC6D0\uAC00\xB7\uB9C8\uC778\uB4DC\uC14B 5\uCC28\uC6D0 \uC5ED\uB7C9\uC744 \uBD84\uC11D\uD569\uB2C8\uB2E4.",
    badge: "1\uC778 \uAE30\uC5C5 5\uCC28\uC6D0 \uC5ED\uB7C9 \uC9C4\uB2E8 & \uC218\uC775 \uD504\uB85C\uC81D\uD2B8 \uB9E4\uCE6D",
    title: "\uB0B4 \uAC15\uC810\uC73C\uB85C \uAC00\uC7A5 \uBE60\uB974\uAC8C \uC218\uC775\uC744 \uB0BC \uC218 \uC788\uB294 1\uC778 \uAE30\uC5C5 \uD504\uB85C\uC81D\uD2B8\uB294?",
    subtitle: "\uAC1C\uBC1C\uC790, PM, \uB514\uC790\uC774\uB108, \uB9C8\uCF00\uD130, \uD574\uC678\uBB34\uC5ED/\uD06C\uB85C\uC2A4\uBCF4\uB354 \uC140\uB7EC 5\uAC1C \uC9C1\uAD70 \uC9C0\uC6D0. 12\uAC1C \uC2E4\uC804 \uC2DC\uB098\uB9AC\uC624\uB97C \uD1B5\uD574 \uAC00\uC7A5 \uC801\uD569\uB3C4 \uB192\uC740 \uD504\uB85C\uC81D\uD2B8 Top 3\uC640 \uAD6C\uCCB4\uC801\uC778 \uC218\uC775\uD654 \uBC29\uBC95\uC744 \uC81C\uC548\uD569\uB2C8\uB2E4.",
    matchBadge: "AI \uD504\uB85C\uC81D\uD2B8 \uB9E4\uCE6D \xB7 5\uAC1C \uC9C1\uAD70 \xD7 5\uCC28\uC6D0 \uC801\uD569\uB3C4",
    matchHeading: "\uB098\uC5D0\uAC8C \uAC00\uC7A5 \uC798 \uB9DE\uB294 \uC218\uC775\uD615 \uD504\uB85C\uC81D\uD2B8 Top 3 \uCD94\uCC9C",
    matchSubheading: "\uC9C1\uAD70 \uBC30\uACBD\uACFC 5\uCC28\uC6D0 \uC5ED\uB7C9 \uAC15\xB7\uC57D\uC810\uC744 \uAE30\uBC18\uC73C\uB85C \uC2E4\uC804 \uD504\uB85C\uC81D\uD2B8 \uBC0F Toolify \uACE0\uC218\uC775 \uBCA4\uCE58\uB9C8\uD06C \uC911 \uCD5C\uC801\uC758 \uD504\uB85C\uC81D\uD2B8\uB97C \uB9E4\uCE6D\uD588\uC2B5\uB2C8\uB2E4:",
    matchViewAll: "\uC804\uCCB4 \uBD84\uC11D \uD504\uB85C\uC81D\uD2B8 \uBCF4\uAE30",
    matchScoreLabel: "\uC801\uD569\uB3C4 {score}%",
    matchWhyLabel: "\uC65C \uB098\uC5D0\uAC8C \uC801\uD569\uD55C\uAC00:",
    matchMonetizeLabel: "\uAD6C\uCCB4\uC801\uC778 \uC218\uC775 \uCC3D\uCD9C \uBC29\uBC95:",
    matchCostLabel: "\uC5F0\uC0B0 \uBC0F \uC6D0\uAC00 \uC7A5\uBD80:",
    matchActionLabel: "\uCCAB\uC9F8 \uC8FC \uB7F0\uCE6D \uC561\uC158:",
    matchReadBlogBtn: "\uC218\uC775 \uBD84\uC11D \uBE14\uB85C\uADF8 \uC77D\uAE30",
    matchInspectBtn: "\uD504\uB85C\uC81D\uD2B8 \uBCF4\uAE30"
  },
  homeReadiness: {
    ...en.homeReadiness,
    badge: "1\uC778 \uAE30\uC5C5 \uC5ED\uB7C9 \uC9C4\uB2E8 & \uC218\uC775 \uD504\uB85C\uC81D\uD2B8 \uB9E4\uCE6D",
    title: "\uB098\uC5D0\uAC8C \uAC00\uC7A5 \uC798 \uB9DE\uB294 1\uC778 \uAE30\uC5C5 \uD504\uB85C\uC81D\uD2B8\uC640 \uC218\uC775\uD654 \uACBD\uB85C \uCC3E\uAE30",
    subtitle: "5\uAC1C \uC9C1\uAD70(\uAC1C\uBC1C\xB7PM\xB7\uB514\uC790\uC778\xB7\uADF8\uB85C\uC2A4\xB7\uD574\uC678\uBB34\uC5ED/\uD06C\uB85C\uC2A4\uBCF4\uB354)\uACFC 5\uCC28\uC6D0 \uC5ED\uB7C9\uC744 \uBD84\uC11D\uD574 Top 3 \uCD94\uCC9C \uD504\uB85C\uC81D\uD2B8\uC640 \uC2E4\uD589 \uAC00\uC774\uB4DC\uB97C \uC81C\uC2DC\uD569\uB2C8\uB2E4.",
    roleLabel: "\uC9C0\uC6D0 \uC9C1\uAD70:",
    roleEng: "\uAC1C\uBC1C\uC790",
    rolePm: "PM \xB7 \uAE30\uD68D",
    roleDesign: "\uB514\uC790\uC774\uB108",
    roleGrowth: "\uADF8\uB85C\uC2A4 \xB7 \uB9C8\uCF00\uD305",
    roleTrade: "\uD574\uC678\uBB34\uC5ED \xB7 \uD06C\uB85C\uC2A4\uBCF4\uB354",
    startBtn: "3\uBD84 \uC9C4\uB2E8 \uC2DC\uC791"
  },
  product: {
    menu: "\uC81C\uD488",
    scenarios: "\uD65C\uC6A9 \uC0AC\uB840",
    resources: "\uB9AC\uC18C\uC2A4",
    docs: "\uC2DC\uC791\uD558\uAE30",
    soloGuide: "1\uC778 \uAE30\uC5C5 \uAC00\uC774\uB4DC",
    practice: "\uC2E4\uC804 \uC0AC\uB840",
    download: "Hoxi \uBB34\uB8CC \uB2E4\uC6B4\uB85C\uB4DC",
    mobile: "\uBAA8\uBC14\uC77C \uC571 \uBCF4\uAE30",
    watch: "{mode} \uB370\uBAA8 \uBCF4\uAE30 \xB7 30\uCD08",
    close: "\uB370\uBAA8 \uB2EB\uAE30",
    note: "Code \uCF54\uC5B4\uB294 \uC624\uD508 \uC18C\uC2A4 \xB7 \uACF5\uC2DD \uB370\uC2A4\uD06C\uD1B1 \uC571\uC5D0 Work \uD3EC\uD568",
    example: "\uC608\uC2DC \uD504\uB85C\uC81D\uD2B8",
    demos: "\uB370\uBAA8 \uC120\uD0DD",
    codeMode: "Code \xB7 \uAC1C\uBC1C",
    workMode: "Work \xB7 \uC6B4\uC601",
    workShowcase: "\uAC00\uC7A5 \uB9CE\uC774 \uD314\uB9B0 \uC0C1\uD488, \uC774\uC775\uB3C4 \uB0A0\uAE4C\uC694?",
    workPreview: "Hoxi Work\uB85C \uD310\uB9E4\uD45C\uC5D0\uC11C \uD1A0\uD2B8\uBC31 120\uAC74\uC758 \uC190\uC2E4 480\uC704\uC548\uC744 \uCC3E\uC544 \uAD11\uACE0\uBE44\uB97C \uACC4\uC0B0\uD558\uACE0 \uAD11\uACE0 \uBB38\uAD6C\uC640 \uC0C1\uD488 \uC774\uBBF8\uC9C0 \uCD08\uC548\uC744 \uB9CC\uB4DC\uB294 \uC608\uC2DC",
    workBody: "\uC774\uBC88 \uC8FC \uD310\uB9E4\uD45C\uB97C Work\uC5D0 \uC62C\uB824 \uBCF4\uB2C8 120\uAC74\uC774\uB098 \uD314\uB9B0 \uD1A0\uD2B8\uBC31\uC5D0\uC11C \uAC74\uB2F9 4\uC704\uC548\uC529 \uC190\uD574\uB97C \uBD24\uC5B4\uC694. \uAD11\uACE0\uBE44\uB97C \uBC14\uAFD4 \uC5BC\uB9C8\uAC00 \uB0A8\uB294\uC9C0 \uACC4\uC0B0\uD55C \uB4A4 Work\uC5D0 \uC9C1\uC7A5\uC778\uC744 \uC704\uD55C \uAD11\uACE0 \uBB38\uAD6C\uC640 \uC0C1\uD488 \uC774\uBBF8\uC9C0 \uCD08\uC548\uC744 \uBD80\uD0C1\uD569\uB2C8\uB2E4.",
    workAccess: "\uC608\uC2DC \uD30C\uC77C\uB85C \uACC4\uC0B0\uD55C \uACB0\uACFC\uC774\uBA70 \uC2E4\uC81C \uC218\uC775\uC774 \uC544\uB2D9\uB2C8\uB2E4. \uC2A4\uD1A0\uC5B4\uB97C \uC5F0\uACB0\uD558\uB824\uBA74 \uD574\uB2F9 \uC571\uC744 \uC124\uCE58\uD558\uACE0 \uAD8C\uD55C\uC744 \uC2B9\uC778\uD574\uC57C \uD569\uB2C8\uB2E4.",
    sales: "\uD310\uB9E4 \uBD84\uC11D",
    breakEven: "\uC190\uC775\uBD84\uAE30\uC810",
    adBudget: "\uAD11\uACE0\uBE44 \uACC4\uC0B0",
    creative: "\uBB38\uAD6C\uC640 \uC774\uBBF8\uC9C0",
    unitCost: "\uD310\uB9E4\uAC00\uB294 59\uC704\uC548, \uB9E4\uC785\uBE44\uC640 \uBC30\uC1A1\uBE44, \uC218\uC218\uB8CC\uB294 \uCD1D 36\uC704\uC548\uC785\uB2C8\uB2E4. \uAC74\uB2F9 \uAD11\uACE0\uBE44\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694.",
    currentSpend: "\uC774\uBC88 \uC8FC",
    targetSpend: "\uD14C\uC2A4\uD2B8 \uBAA9\uD45C",
    margin: "\uBE44\uC6A9\uC744 \uBE80 \uAC74\uB2F9 \uC794\uC561",
    showcase: "Hoxi\uB85C Hoxi \uAC1C\uBC1C\uD558\uAE30",
    preview: "Hoxi\uC5D0\uC11C \uD1A0\uD070 \uC0AC\uC6A9\uB7C9, \uBAA8\uB378 \uBE44\uC6A9, \uC791\uC5C5 \uC218\uB97C \uBCF4\uC5EC \uC8FC\uB294 \uB300\uC2DC\uBCF4\uB4DC\uB97C \uBCD1\uB82C\uB85C \uAC1C\uBC1C\uD558\uACE0 \uCF54\uB4DC \uBE44\uAD50\uC640 \uBAA8\uBC14\uC77C \uC2B9\uC778\uC744 \uC9C4\uD589\uD558\uB294 \uC608\uC2DC",
    pause: "\uBBF8\uB9AC\uBCF4\uAE30 \uC77C\uC2DC \uC815\uC9C0",
    resume: "\uBBF8\uB9AC\uBCF4\uAE30 \uC7AC\uC0DD",
    tour: "\uC555\uCD95 \uB370\uBAA8 \xB7 \uC608\uC2DC \uB370\uC774\uD130",
    tools: "\uC775\uC219\uD55C \uB3C4\uAD6C\uC640 \uC6D0\uD558\uB294 \uBAA8\uB378\uC744 \uD568\uAED8 \uC0AC\uC6A9\uD558\uC138\uC694.",
    parallel: "\uBCD1\uB82C \uAC1C\uBC1C",
    parallelTitle: "\uAE30\uB2E4\uB9AC\uC9C0 \uC54A\uACE0 \uB2E4\uC74C \uC791\uC5C5 \uC2DC\uC791",
    parallelBody: "Hoxi\uC758 AI \uC0AC\uC6A9\uB7C9 \uB300\uC2DC\uBCF4\uB4DC\uB97C \uB9CC\uB4E4\uC5B4 \uBCF4\uC138\uC694. Claude Code\uB294 \uD1A0\uD070 \uC0AC\uC6A9\uB7C9 \uADF8\uB798\uD504, Codex\uB294 \uBAA8\uB378\uBCC4 \uBE44\uC6A9 \uC9D1\uACC4, Gemini CLI\uB294 \uB370\uC2A4\uD06C\uD1B1\uACFC \uBAA8\uBC14\uC77C \uD14C\uC2A4\uD2B8\uB97C \uB9E1\uC544 \uAC01\uC790\uC758 Git \uC6CC\uD06C\uD2B8\uB9AC\uC5D0\uC11C \uB3D9\uC2DC\uC5D0 \uC791\uC5C5\uD569\uB2C8\uB2E4.",
    charts: "\uD1A0\uD070 \uC0AC\uC6A9\uB7C9 \uC2DC\uAC01\uD654",
    metrics: "\uBAA8\uB378\uBCC4 \uBE44\uC6A9 \uC9D1\uACC4",
    responsive: "\uAE30\uAE30\uBCC4 \uD654\uBA74 \uD14C\uC2A4\uD2B8",
    chartsResult: "\uCD5C\uADFC 30\uC77C\uAC04\uC758 \uD1A0\uD070 \uC0AC\uC6A9\uB7C9\uC744 \uADF8\uB798\uD504\uB85C \uADF8\uB9AC\uACE0 \uB2E4\uD06C \uBAA8\uB4DC\uC5D0 \uB9DE\uAC8C \uC870\uC815\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",
    metricsResult: "\uBAA8\uB378\uBCC4 \uBE44\uC6A9\uACFC \uC791\uC5C5 \uC218\uB97C \uC9D1\uACC4\uD558\uACE0 \uC791\uC5C5\uB2F9 \uD3C9\uADE0 \uBE44\uC6A9\uC744 \uACC4\uC0B0\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",
    responsiveResult: "\uB108\uBE44 390px\uC640 1440px\uC5D0\uC11C \uADF8\uB798\uD504\uC640 \uC9C0\uD45C\uAC00 \uD654\uBA74\uC744 \uBC97\uC5B4\uB098\uB294\uC9C0 \uD655\uC778\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",
    arena: "\uBAA8\uB378 \uBE44\uAD50",
    arenaTitle: "\uAC19\uC740 \uC694\uCCAD, \uC11C\uB85C \uB2E4\uB978 \uD574\uBC95",
    arenaBody: "\uC791\uC5C5\uC774 \uC5C6\uB294 \uB0A0 \uD3C9\uADE0 \uBE44\uC6A9\uC774 NaN\uC73C\uB85C \uD45C\uC2DC\uB429\uB2C8\uB2E4. \uC138 \uBAA8\uB378\uC5D0 \uC218\uC815\uC744 \uB9E1\uAE30\uACE0 \uCF54\uB4DC \uCC28\uC774\uC640 \uD14C\uC2A4\uD2B8 \uACB0\uACFC\uB97C \uBE44\uAD50\uD574 \uD574\uACB0\uCC45\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    pick: "\uC774 \uBC84\uC804 \uC120\uD0DD",
    chosen: "{model} \uBC84\uC804 \uC120\uD0DD\uB428",
    previewOnly: "\uC2DC\uC5F0\uC6A9\uC774\uBA70 \uCF54\uB4DC\uB294 \uBCC0\uACBD\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4",
    handoff: "CLI \uC778\uACC4",
    handoffTitle: "\uB3C4\uAD6C\uAC00 \uBC14\uB00C\uC5B4\uB3C4 \uC791\uC5C5\uC740 \uC774\uC5B4\uC11C",
    handoffBody: "Claude Code \uD55C\uB3C4\uC5D0 \uB3C4\uB2EC\uD588\uB098\uC694? \uC791\uC5C5 \uBC30\uACBD\uACFC \uBCC0\uACBD \uC774\uB825\uC744 Codex\uC5D0 \uB118\uACA8 \uB0A8\uC740 \uC608\uC678 \uC0C1\uD669\uC744 \uD655\uC778\uD558\uC138\uC694.",
    handoffFrom: "\uD1A0\uD070 \uC0AC\uC6A9\uB7C9 \uADF8\uB798\uD504 \uC644\uC131, \uAC80\uD1A0 \uB300\uAE30",
    handoffTo: "\uC0AC\uC6A9 \uAE30\uB85D\uC774 \uC5C6\uC744 \uB54C\uC758 \uD654\uBA74 \uD655\uC778 \uC911",
    continue: "Codex\uB85C \uC778\uACC4",
    reset: "\uB2E4\uC2DC \uBCF4\uAE30",
    remote: "\uBAA8\uBC14\uC77C \uC81C\uC5B4",
    remoteTitle: "\uC790\uB9AC\uB97C \uBE44\uC6CC\uB3C4 \uC9C1\uC811 \uC2B9\uC778",
    remoteBody: "\uC2A4\uB9C8\uD2B8\uD3F0\uC744 \uC5F0\uACB0\uD574 \uC9C4\uD589 \uC0C1\uD669\uACFC \uBCC0\uACBD \uC0AC\uD56D\uC744 \uD655\uC778\uD558\uC138\uC694. \uC2B9\uC778\uC774 \uD544\uC694\uD55C \uC791\uC5C5\uC740 \uACB0\uC815\uC744 \uB0B4\uB9B4 \uB54C\uAE4C\uC9C0 \uAE30\uB2E4\uB9BD\uB2C8\uB2E4.",
    pending: "\uC2B9\uC778 \uB300\uAE30",
    approved: "\uD55C \uBC88 \uD5C8\uC6A9\uB428",
    rejected: "\uC694\uCCAD \uAC70\uBD80\uB428",
    approve: "\uD55C \uBC88 \uD5C8\uC6A9",
    reject: "\uAC70\uBD80",
    control: "\uCF54\uB4DC, \uBAA8\uB378, \uAD8C\uD55C\uC744 \uC9C1\uC811 \uAD00\uB9AC",
    native: "\uB124\uC774\uD2F0\uBE0C \uB370\uC2A4\uD06C\uD1B1",
    nativeBody: "Go \uC5D4\uC9C4\uC774 \uB0B4\uC7A5\uB418\uC5B4 \uBCC4\uB3C4\uC758 \uCF54\uB529 CLI\uAC00 \uD544\uC694 \uC5C6\uC2B5\uB2C8\uB2E4.",
    keys: "\uC791\uC5C5\uB9C8\uB2E4 \uBCF8\uC778 API \uD0A4 \uB610\uB294 \uB85C\uCEEC \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    source: "\uC624\uD508 \uCF54\uC5B4\uB97C \uC9C1\uC811 \uBE4C\uB4DC\uD558\uACE0 \uC2B9\uC778 \uB0B4\uC5ED\uACFC \uBCC0\uACBD \uC0AC\uD56D\uC744 \uB85C\uCEEC\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.",
    architecture: "\uC544\uD0A4\uD14D\uCC98 \uBCF4\uAE30",
    start: "\uD504\uB85C\uC81D\uD2B8\uB97C \uC5F4\uACE0 \uCCAB \uC5D0\uC774\uC804\uD2B8\uB97C \uC2DC\uC791\uD558\uC138\uC694"
  },
  home: {
    ...en.home,
    title: "Hoxi \u2014 \uB85C\uCEEC AI \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4: Claude Code\xB7Codex \uBCD1\uB82C \uAC1C\uBC1C\uACFC \uC774\uCEE4\uBA38\uC2A4 \uD611\uC5C5 \uC6B4\uC601",
    heroBadge: "\uB85C\uCEEC \uC6B0\uC120 AI \uC791\uC5C5 \uACF5\uAC04",
    titleLine1: "\uCF54\uB4DC\uB97C \uC4F0\uACE0",
    titleLine2: "\uC0AC\uC5C5\uC744 \uD0A4\uC6B0\uC138\uC694",
    subtitle: "Code\uC5D0\uC11C Claude Code\uC640 Codex\uB85C \uCF54\uB4DC \uC791\uC131\uACFC \uD14C\uC2A4\uD2B8\uB97C \uB3D9\uC2DC\uC5D0 \uC9C4\uD589\uD558\uC138\uC694. Work\uB85C \uC804\uD658\uD558\uBA74 \uC8FC\uBB38 \uBD84\uC11D, \uC774\uC775 \uACC4\uC0B0, \uAD11\uACE0 \uC81C\uC791\uB3C4 \uD560 \uC218 \uC788\uC5B4\uC694."
  },
  desktop: {
    ...en.desktop,
    downloadMacArm64: "macOS \uB2E4\uC6B4\uB85C\uB4DC (Apple Silicon)",
    downloadWindows: "Windows \uB2E4\uC6B4\uB85C\uB4DC (x64)",
    downloadLinux: "Linux \uB2E4\uC6B4\uB85C\uB4DC (x64)",
    downloadDefault: "Hoxi Desktop \uB2E4\uC6B4\uB85C\uB4DC",
    archBadge: "WORKSPACE",
    archTitle: "\uC18D\uB3C4\uC5D0 \uC9D1\uC911\uD55C 3\uB2E8 \uB124\uC774\uD2F0\uBE0C \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4",
    archSubtitle: "\uC67C\uCABD\uC740 \uBCD1\uB82C \uBE0C\uB79C\uCE58, \uC911\uC559\uC740 \uC2E4\uC2DC\uAC04 \uC81C\uC5B4, \uC624\uB978\uCABD\uC740 Diff\xB7\uBE0C\uB77C\uC6B0\uC800\xB7\uD130\uBBF8\uB110.",
    soloBannerBadge: "SOLO BUILDER",
    soloBannerTitle: "\uD63C\uC790 \uC81C\uD488\uC744 \uB9CC\uB4E4\uACE0 \uACC4\uC2E0\uAC00\uC694?",
    soloBannerDesc: "\uC5ED\uB7C9 \uC9C4\uB2E8, \uAC80\uC99D\uB41C LLM \uB2E8\uAC00\uD45C\uC640 1\uC778 \uAC1C\uBC1C \uC2E4\uC804 \uB178\uD2B8.",
    soloBannerCta: "1\uC778 \uAE30\uC5C5 \uD5C8\uBE0C \uBCF4\uAE30 \u2192",
    bentoDesktopTitle: "Hoxi Desktop",
    bentoDesktopDesc: "\uB2E8\uC77C \uBC14\uC774\uB108\uB9AC \uC124\uCE58. \uC138\uC158\uBCC4 \uC6CC\uD06C\uD2B8\uB9AC \uACA9\uB9AC\uC640 2\u20134\uAC1C \uBAA8\uB378 \uB3D9\uC2DC \uBE44\uAD50\xB7\uC6D0\uD074\uB9AD \uBCD1\uD569.",
    bentoStatRam: "~30 MB RAM",
    bentoStatStart: "0.2s \uCF5C\uB4DC \uC2A4\uD0C0\uD2B8",
    bentoStatLicense: "\uB85C\uADF8\uC778 \uBD88\uD544\uC694 \xB7 \uC624\uD504\uB77C\uC778 \uC9C0\uC6D0",
    bentoCliTitle: "\uBA40\uD2F0 CLI \uBB34\uC911\uB2E8 \uC804\uD658",
    bentoCliDesc: "\uAE30\uBCF8 Go \uC5D4\uC9C4 \uC2E4\uD589, \uD55C\uB3C4 \uB3C4\uB2EC \uC2DC Claude Code\xB7Codex\xB7Gemini\uB85C \uC989\uC2DC \uC804\uD658.",
    bentoMobileTitle: "E2EE \uBAA8\uBC14\uC77C \uC6D0\uACA9 \uC81C\uC5B4",
    bentoMobileBadge: "E2EE",
    bentoMobileDesc: "QR \uD398\uC5B4\uB9C1\uC73C\uB85C \uC774\uB3D9 \uC911 Diff \uAC80\uD1A0\xB7\uBA85\uB839 \uC2B9\uC778. \uC624\uD508\uC18C\uC2A4 Remote APK \uD3EC\uD568.",
    bentoModelTitle: "BYOK \xB7 \uC2E4\uC2DC\uAC04 \uBAA8\uB378 \uB2E8\uAC00\uD45C",
    bentoModelDesc: "\uC790\uCCB4 \uD0A4\xB7Ollama \uC218\uC218\uB8CC 0%, \uAC80\uC99D\uB41C \uC131\uB2A5 \uC810\uC218\uC640 \uC2E4\uC81C \uB2E8\uAC00 \uBE44\uAD50.",
    bentoOpenTitle: "\uB85C\uADF8\uC778 \uC5C6\uC74C \xB7 OS \uC0CC\uB4DC\uBC15\uC2A4",
    bentoOpenDesc: "\uC624\uD504\uB77C\uC778 \uBAA8\uB4DC \uB0B4\uC7A5, \uC704\uD5D8 \uBA85\uB839 \uC2E4\uD589 \uC804 \uCC28\uB2E8 \uBC0F Seatbelt \uC0CC\uB4DC\uBC15\uC2A4 \uBCF4\uD638.",
    pillarsBadge: "CORE CAPABILITIES",
    pillarsTitle: "\uC2E4\uC804 \uC5D4\uC9C0\uB2C8\uC5B4\uB9C1\uC744 \uC704\uD55C 6\uAC00\uC9C0 \uB514\uD14C\uC77C",
    pillarsSub: "\uAC00\uBCCD\uACE0, \uACA9\uB9AC\uB418\uACE0, \uD1B5\uC81C \uAC00\uB2A5\uD558\uBA70, \uB85C\uCEEC\uC5D0\uC11C \uC9C1\uC811 \uAC80\uC99D\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    p1Tag: "\uACBD\uB7C9 \uB124\uC774\uD2F0\uBE0C",
    p1Title: "30 MB \uBA54\uBAA8\uB9AC, 0.2\uCD08 \uCF5C\uB4DC \uC2A4\uD0C0\uD2B8",
    p1Desc: "Go \uB124\uC774\uD2F0\uBE0C \uC5D4\uC9C4\uACFC SQLite\uB97C \uB2E8\uC77C \uC571\uC5D0 \uB0B4\uC7A5. Electron \uC5C6\uC774 \uAC00\uBCCD\uACE0 \uB85C\uADF8\uC778 \uC5C6\uC774 \uC624\uD504\uB77C\uC778 \uC2E4\uD589.",
    p2Tag: "\uBCD1\uB82C & \uC544\uB808\uB098",
    p2Title: "\uB3C5\uB9BD Worktree\uC640 \uBA40\uD2F0 \uBAA8\uB378 \uB300\uACB0",
    p2Desc: "\uC138\uC158\uB9C8\uB2E4 \uB3C5\uB9BD Git \uC6CC\uD06C\uD2B8\uB9AC\uB85C \uCDA9\uB3CC \uBC29\uC9C0. 2\u20134\uAC1C \uBAA8\uB378 \uACB0\uACFC\uB97C Diff\uB85C \uBE44\uAD50\uD574 \uC6D0\uD074\uB9AD \uBCD1\uD569.",
    p3Tag: "CLI \uC774\uC5B4\uBC1B\uAE30",
    p3Title: "\uBB38\uB9E5 \uC190\uC2E4 \uC5C6\uC774 \uC5D4\uC9C4 \uC989\uC2DC \uAD50\uCCB4",
    p3Desc: "\uD55C \uC138\uC158 \uC548\uC5D0\uC11C Go \uC5D4\uC9C4\uACFC \uC8FC\uC694 \uCF54\uB529 CLI\uB97C \uC790\uC720\uB86D\uAC8C \uC804\uD658\uD558\uACE0 \uAE30\uC874 \uB300\uD654 \uAE30\uB85D\uB3C4 \uBC14\uB85C \uAC00\uC838\uC635\uB2C8\uB2E4.",
    p4Tag: "\uCC44\uD305\uCC3D \uBC16\uC73C\uB85C",
    p4Title: "\uB0B4\uC7A5 \uBE0C\uB77C\uC6B0\uC800\xB7\uC571 \uC81C\uC5B4\xB7\uC608\uC57D \uC2E4\uD589",
    p4Desc: "\uC9C0\uC18D Chrome\uC774\uB098 \uB85C\uADF8\uC778\uB41C \uD0ED\uC744 \uC9C1\uC811 \uC81C\uC5B4\uD558\uACE0, \uC571\uBCC4 \uC2B9\uC778 \uAE30\uBC18 \uB370\uC2A4\uD06C\uD1B1 \uC81C\uC5B4\uC640 Cron \uC791\uC5C5\uC744 \uC2E4\uD589\uD569\uB2C8\uB2E4.",
    p5Tag: "\uBE44\uC6A9 & \uC548\uC815\uC131",
    p5Title: "\uB4C0\uC5BC \uBAA8\uB378 \uC808\uAC10\uACFC \uB85C\uCEEC 502 \uBC29\uC9C0",
    p5Desc: "100% \uC790\uCCB4 \uD0A4\uC640 Ollama \uC9C0\uC6D0. \uD50C\uB798\uB108/\uC2E4\uD589\uAE30 \uBD84\uB9AC\uB85C \uBE44\uC6A9\uC744 \uC904\uC774\uACE0 \uD504\uB85D\uC2DC \uD658\uACBD\uC5D0\uC11C\uB3C4 \uB85C\uCEEC \uC624\uB958\uB97C \uB9C9\uC2B5\uB2C8\uB2E4.",
    p6Tag: "\uBCF4\uC548 & \uC6D0\uACA9",
    p6Title: "Seatbelt \uC0CC\uB4DC\uBC15\uC2A4\uC640 E2EE \uC2B9\uC778",
    p6Desc: "\uC0AD\uC81C\xB7\uAD8C\uD55C \uC0C1\uC2B9\xB7\uC2DC\uD06C\uB9BF \uC77D\uAE30\uB97C \uC2E4\uD589 \uC804 \uCC28\uB2E8. \uBB34\uC778 \uBAA8\uB4DC\uB294 OS \uC0CC\uB4DC\uBC15\uC2A4\uC5D0\uC11C \uB3CC\uACE0 \uBAA8\uBC14\uC77C E2EE\uB85C \uC2B9\uC778\uD569\uB2C8\uB2E4.",
    faqBadge: "FAQ",
    faqTitle: "\uC790\uC8FC \uBB3B\uB294 \uC9C8\uBB38",
    faqSub: "\uC544\uD0A4\uD14D\uCC98, \uBCF4\uC548, \uC624\uD504\uB77C\uC778 \uC0AC\uC6A9\uACFC \uBE44\uC6A9\uC5D0 \uB300\uD55C \uC9C1\uC811\uC801\uC778 \uB2F5\uBCC0.",
    faq1Q: "\uBA3C\uC800 OpenCode\uB098 \uC678\uBD80 CLI\uB97C \uC124\uCE58\uD574\uC57C \uD558\uB098\uC694?",
    faq1A: "\uC544\uB2C8\uC694. Hoxi\uC5D0\uB294 Go \uB124\uC774\uD2F0\uBE0C Agent \uC5D4\uC9C4\uC774 \uB0B4\uC7A5\uB418\uC5B4 \uC788\uC5B4 API \uD0A4\uB098 Ollama\uB9CC \uC5F0\uACB0\uD558\uBA74 \uBC14\uB85C \uC2DC\uC791\uD560 \uC218 \uC788\uC73C\uBA70, \uC6D0\uD560 \uB54C \uC5B8\uC81C\uB4E0 Claude Code\xB7Codex\xB7Gemini CLI\uB85C \uC804\uD658\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    faq2Q: "Cursor\uB098 Claude Code\uC640 \uBB34\uC5C7\uC774 \uB2E4\uB978\uAC00\uC694?",
    faq2A: "\uAE30\uC874 \uC5D0\uB514\uD130\uC640 Claude Code\uB97C \uADF8\uB300\uB85C \uC0AC\uC6A9\uD558\uBA74\uC11C \uC138\uC158, \uB3C5\uB9BD \uC6CC\uD06C\uD2B8\uB9AC, \uCF54\uB4DC \uAC80\uD1A0\uC640 \uC2B9\uC778\uC744 \uD55C\uACF3\uC5D0\uC11C \uAD00\uB9AC\uD558\uACE0 CLI \uAC04\uC5D0 \uC791\uC5C5\uC744 \uB118\uAE38 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    faq3Q: "\uACC4\uC815\uC774 \uD544\uC694\uD55C\uAC00\uC694? \uC624\uD504\uB77C\uC778\uC73C\uB85C \uC0AC\uC6A9\uD560 \uC218 \uC788\uB098\uC694?",
    faq3A: "\uB85C\uCEEC \uAC1C\uBC1C\uC5D0\uB294 \uACC4\uC815\uC774 \uD544\uC694 \uC5C6\uC2B5\uB2C8\uB2E4. Ollama \uB4F1\uC744 \uBBF8\uB9AC \uAD6C\uC131\uD558\uBA74 \uC624\uD504\uB77C\uC778 \uC791\uC5C5\uC774 \uAC00\uB2A5\uD569\uB2C8\uB2E4. \uD074\uB77C\uC6B0\uB4DC \uBAA8\uB378\uACFC \uC628\uB77C\uC778 \uB3C4\uAD6C\uC5D0\uB294 \uB124\uD2B8\uC6CC\uD06C\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
    faq4Q: "\uCF54\uB4DC\uB294 \uC5B4\uB514\uB85C \uC804\uC1A1\uB418\uACE0 \uC2E4\uD589 \uAD8C\uD55C\uC740 \uC5B4\uB5BB\uAC8C \uAD00\uB9AC\uB418\uB098\uC694?",
    faq4A: "\uC791\uC5C5 \uACF5\uAC04\uC740 \uB85C\uCEEC\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uD074\uB77C\uC6B0\uB4DC \uBAA8\uB378\uC744 \uC0AC\uC6A9\uD558\uBA74 \uD504\uB86C\uD504\uD2B8\uC640 \uAD00\uB828 \uCF54\uB4DC\uAC00 \uC120\uD0DD\uD55C \uC81C\uACF5\uC5C5\uCCB4\uB098 \uAC8C\uC774\uD2B8\uC6E8\uC774\uB85C \uC804\uC1A1\uB429\uB2C8\uB2E4. \uBBFC\uAC10\uD55C \uBA85\uB839\uC5D0\uB294 \uB85C\uCEEC \uC2B9\uC778 \uC815\uCC45\uC774 \uC801\uC6A9\uB418\uBA70 \uC0CC\uB4DC\uBC15\uC2A4 \uC9C0\uC6D0\uC740 OS\uC5D0 \uB530\uB77C \uB2E4\uB985\uB2C8\uB2E4.",
    faq5Q: "\uBAA8\uBC14\uC77C \uC6D0\uACA9 \uC81C\uC5B4\uB294 \uC5B4\uB5BB\uAC8C \uC5F0\uACB0\uB418\uBA70 \uC81C3\uC790\uAC00 \uCF54\uB4DC\uB97C \uBCFC \uC218 \uC788\uB098\uC694?",
    faq5A: "\uD398\uC5B4\uB9C1 \uD6C4 LAN \uB610\uB294 \uAD6C\uC131\uD55C \uD130\uB110\uB85C \uC5F0\uACB0\uD569\uB2C8\uB2E4. \uC885\uB2E8\uAC04 \uC554\uD638\uD654\uB97C \uCF1C\uBA74 \uC911\uACC4\uC790\uB294 \uBCF8\uBB38\uC744 \uC77D\uC744 \uC218 \uC5C6\uC9C0\uB9CC \uD1B5\uC2E0 \uC2DC\uAC04\uACFC \uD2B8\uB798\uD53D \uD06C\uAE30\uB294 \uC54C \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    faq6Q: "Hoxi \uC694\uAE08\uC81C\uB294 \uC5B4\uB5BB\uAC8C \uB418\uB098\uC694? \uD1A0\uD070 \uCD94\uAC00 \uC218\uC218\uB8CC\uAC00 \uC788\uB098\uC694?",
    faq6A: "\uB370\uC2A4\uD06C\uD1B1\uACFC CLI \uCF54\uC5B4\uB294 Apache-2.0\uC785\uB2C8\uB2E4. \uAC1C\uC778 \uD0A4\uB85C \uC9C1\uC811 \uC5F0\uACB0\uD558\uBA74 \uC81C\uACF5\uC5C5\uCCB4\uAC00 \uACFC\uAE08\uD558\uBA70 Hoxi \uCD94\uAC00 \uC694\uAE08\uC740 \uC5C6\uC2B5\uB2C8\uB2E4. \uC120\uD0DD\uD55C \uD655\uC7A5 \uAE30\uB2A5\uACFC \uC628\uB77C\uC778 \uC11C\uBE44\uC2A4\uB294 \uC720\uB8CC\uC77C \uC218 \uC788\uC2B5\uB2C8\uB2E4."
  },
  download: {
    ...en.download,
    heroEyebrow: "HOXI DESKTOP \xB7 GO + WAILS \uB124\uC774\uD2F0\uBE0C",
    title: "Hoxi \uB2E4\uC6B4\uB85C\uB4DC",
    subtitle: "Go \uB124\uC774\uD2F0\uBE0C \uC5D4\uC9C4 \uB0B4\uC7A5, \uB85C\uADF8\uC778 \uC5C6\uC774 \uB2E8\uC77C \uD328\uD0A4\uC9C0\uB85C \uBC14\uB85C \uC2DC\uC791\uD558\uC138\uC694. \uC124\uCE58 \uD30C\uC77C, CLI \uC2A4\uD06C\uB9BD\uD2B8 \uBC0F SHA-256 \uCCB4\uD06C\uC12C\uC774 \uC2E4\uC2DC\uAC04 \uB3D9\uAE30\uD654\uB429\uB2C8\uB2E4.",
    latestBadge: "\uCD5C\uC2E0",
    currentDevice: "\uD604\uC7AC \uAE30\uAE30",
    detectedDevice: "\uAC10\uC9C0\uB41C OS",
    allPackagesTitle: "\uC804\uCCB4 \uB370\uC2A4\uD06C\uD1B1 \uBE4C\uB4DC",
    allPackagesSub: "\uACF5\uC2DD \uC9C1\uC811 \uB2E4\uC6B4\uB85C\uB4DC",
    shaCopied: "\uBCF5\uC0AC\uB428",
    altMirror: "\uB300\uCCB4 \uBBF8\uB7EC",
    browseReleases: "Releases \uBCF4\uAE30",
    githubAllReleases: "\uC804\uCCB4 GitHub Releases",
    cliTitle: "\uD55C \uC904 CLI \uC124\uCE58",
    cliSubtitle: "SHA-256\uC744 \uC790\uB3D9 \uAC80\uC99D\uD558\uACE0 hoxi\uB97C PATH\uC5D0 \uC5F0\uACB0\uD569\uB2C8\uB2E4.",
    cliCopy: "\uBCF5\uC0AC",
    cliCopied: "\uBCF5\uC0AC\uB428",
    cliNote: "\uBC84\uC804 \uACE0\uC815, \uCEE4\uC2A4\uD140 \uBBF8\uB7EC, \uAE54\uB054\uD55C \uC81C\uAC70\uB97C \uC9C0\uC6D0\uD558\uBA70 \uC804\uCCB4 \uC2A4\uD06C\uB9BD\uD2B8\uB294 GitHub scripts/\uC5D0 \uACF5\uAC1C\uB418\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.",
    mobileTitle: "Hoxi \uBAA8\uBC14\uC77C \uB2E4\uC6B4\uB85C\uB4DC",
    mobileIosTitle: "Hoxi iOS \uBC84\uC804",
    mobileIosArch: "\uC2B9\uC778 \uB300\uAE30 \uAC74\uC218 \uC54C\uB9BC \uBC0F \uC74C\uC131 \uC785\uB825",
    mobileIosIpa: "IPA \uD30C\uC77C\uC5D0\uB294 \uC720\uD6A8\uD55C \uC11C\uBA85\uC774 \uD544\uC694\uD558\uBA70 Safari\uC5D0\uC11C \uBC14\uB85C \uC124\uCE58\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
    mobileAndroidTitle: "Hoxi Android \uBC84\uC804",
    mobileAndroidArch: "APK \xB7 LAN \uB610\uB294 \uD130\uB110 \uC5F0\uACB0",
    mobileF1Title: "QR \uD398\uC5B4\uB9C1",
    mobileF1Desc: "QR \uCF54\uB4DC\uB85C \uAE30\uAE30\uB97C \uC5F0\uACB0\uD558\uC138\uC694.",
    mobileF2Title: "\uAC1C\uC218\uB9CC \uC54C\uB9BC",
    mobileF2Desc: "\uC790\uC138\uD55C \uB0B4\uC6A9\uC740 \uC571\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694.",
    mobileF3Title: "\uC9C4\uD589 \uC0C1\uD669 \uBC0F \uBCC0\uACBD \uC0AC\uD56D",
    mobileF3Desc: "\uC138\uC158 \uC9C4\uD589 \uC0C1\uD669\uACFC \uCF54\uB4DC \uBCC0\uACBD \uC0AC\uD56D\uC744 \uAC80\uD1A0\uD558\uC138\uC694.",
    mobileSubtitle: "\uC790\uB9AC\uB97C \uBE44\uC6B4 \uB3D9\uC548\uC5D0\uB3C4 \uC885\uB2E8\uAC04 \uC554\uD638\uD654(E2EE)\uB85C \uC138\uC158 \uD655\uC778, Diff \uAC80\uD1A0, \uC548\uC804 \uAC8C\uC774\uD2B8 \uC2B9\uC778\uC744 \uCC98\uB9AC\uD558\uC138\uC694.",
    mobileStatusBadge: "\uB2E4\uC6B4\uB85C\uB4DC \uBD88\uAC00",
    mobileRemoteBadge: "\uC624\uD508 \uC18C\uC2A4 \uBCF4\uAD00\uC18C",
    mobileRemoteTitle: "Hoxi Remote\uC5D0\uC11C \uC774\uC804",
    mobileRemoteDesc: "Hoxi Remote \uC9C0\uC6D0\uC774 \uC885\uB8CC\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uB370\uC2A4\uD06C\uD1B1\uC5D0\uC11C \uAE30\uC874 \uD398\uC5B4\uB9C1\uC744 \uD574\uC81C\uD558\uACE0 Hoxi \uBAA8\uBC14\uC77C\uC744 \uBCC4\uB3C4\uB85C \uC124\uCE58\uD55C \uD6C4 \uB2E4\uC2DC \uD398\uC5B4\uB9C1\uD558\uC138\uC694.",
    mobileRemoteCta: "\uBCF4\uAD00\uB41C \uC18C\uC2A4 \uBCF4\uAE30",
    mobileNotifyBtn: "\uC124\uCE58 \uBC29\uBC95 \uBB38\uC758",
    historyTitle: "\uB9B4\uB9AC\uC2A4 \uAE30\uB85D",
    historySub: "\uC5B8\uC5B4\uBCC4 \uB9B4\uB9AC\uC2A4 \uB178\uD2B8\uC640 \uACF5\uC2DD \uC124\uCE58 \uD30C\uC77C\uC774 \uC2E4\uC2DC\uAC04 \uB3D9\uAE30\uD654\uB429\uB2C8\uB2E4.",
    upgradeNotesLabel: "\uC5C5\uADF8\uB808\uC774\uB4DC \uC548\uB0B4",
    showAllReleases: "\uC804\uCCB4 {count}\uAC1C \uB9B4\uB9AC\uC2A4 \uBCF4\uAE30",
    showFewerReleases: "\uC774\uC804 \uB9B4\uB9AC\uC2A4 \uC811\uAE30",
    historyNoNotes: "\uC774 \uBC84\uC804\uC5D0\uB294 \uB9B4\uB9AC\uC2A4 \uB178\uD2B8\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
    historyEmpty: "\uC544\uC9C1 \uACF5\uAC1C\uB41C \uB9B4\uB9AC\uC2A4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
    allVersions: "\uC804\uCCB4 \uC124\uCE58 \uD30C\uC77C & \uBAA8\uBC14\uC77C",
    seoTitle: "Hoxi \uB2E4\uC6B4\uB85C\uB4DC \u2014 macOS, Windows, Linux, iOS \uBC0F Android",
    seoDescription: "macOS, Windows, Linux\uC6A9 Hoxi \uB370\uC2A4\uD06C\uD1B1\uACFC iOS \uBC0F Android\uC6A9 \uBAA8\uBC14\uC77C \uC571\uC744 \uB2E4\uC6B4\uB85C\uB4DC\uD558\uC138\uC694. CLI \uC124\uCE58 \uBA85\uB839\uC5B4, SHA-256 \uCCB4\uD06C\uC12C, \uB9B4\uB9AC\uC2A4 \uB0B4\uC5ED\uC744 \uD655\uC778\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."
  },
  models: {
    ...en.models,
    title: "AI \uBAA8\uB378 \uB9AC\uB354\uBCF4\uB4DC",
    subtitle: "\uB2A5\uB825 \uC810\uC218\uC640 \uACF5\uC2DD \uB2E8\uAC00\uB97C \uD55C\uB208\uC5D0 \uBE44\uAD50\uD574 \uC5B4\uB5A4 \uBAA8\uB378\uC744 \uC120\uD0DD\uD574\uC57C \uAC00\uC7A5 \uD569\uB9AC\uC801\uC778\uC9C0 \uBC14\uB85C \uD655\uC778\uD558\uC138\uC694.",
    tabs: {
      ...en.models.tabs,
      overall: "\uC885\uD569",
      value: "\uAC00\uC131\uBE44",
      cheapest: "\uCD5C\uC800\uAC00",
      fastest: "\uCD5C\uACE0 \uC18D\uB3C4",
      context: "\uAE34 \uCEE8\uD14D\uC2A4\uD2B8"
    },
    columns: {
      ...en.models.columns,
      model: "\uBAA8\uB378",
      overall: "\uC810\uC218",
      input: "\uC785\uB825",
      output: "\uCD9C\uB825",
      blended: "\uD63C\uD569\uAC00",
      value: "\uAC00\uC131\uBE44",
      tps: "\uC18D\uB3C4",
      ttft: "\uC9C0\uC5F0",
      context: "\uCEE8\uD14D\uC2A4\uD2B8"
    },
    filters: {
      ...en.models.filters,
      vendor: "\uC81C\uACF5\uC0AC",
      reasoning: "\uC720\uD615",
      reasoningOnly: "\uCD94\uB860 \uBAA8\uB378\uB9CC",
      maxPrice: "\uCD5C\uB300 \uD63C\uD569\uAC00",
      noLimit: "\uC81C\uD55C \uC5C6\uC74C",
      reset: "\uD544\uD130 \uCD08\uAE30\uD654",
      scenePresets: "\uD504\uB9AC\uC14B:"
    },
    compareDrawer: {
      ...en.models.compareDrawer,
      selected: "{count}\uAC1C \uBAA8\uB378 \uC120\uD0DD\uB428",
      checkedCount: "{count}\uAC1C \uBE44\uAD50 \uC120\uD0DD\uB428",
      pickOneMore: "1\uAC1C \uB354 \uC120\uD0DD",
      startCompare: "\uBE44\uAD50 \uC2DC\uC791",
      clear: "\uCD08\uAE30\uD654",
      limitTip: "\uCD5C\uB300 3\uAC1C \uBAA8\uB378"
    },
    badges: {
      free: "\uBB34\uB8CC",
      thinking: "\uCD94\uB860",
      deepThinking: "\uC2EC\uCE35 \uCD94\uB860"
    },
    card: {
      addedToCompare: "\uBE44\uAD50 \uCD94\uAC00\uB428",
      addToCompare: "+ \uBE44\uAD50",
      overallScore: "\uC885\uD569 \uC810\uC218",
      blendedPrice: "\uD63C\uD569 \uB2E8\uAC00",
      inputOutput: "\uC785\uB825 / \uCD9C\uB825",
      contextWindow: "\uCEE8\uD14D\uC2A4\uD2B8 \uCC3D",
      throughput: "\uCD9C\uB825 \uC18D\uB3C4",
      viewReview: "\uC804\uCCB4 \uB9AC\uBDF0 \uBCF4\uAE30"
    },
    searchPlaceholder: "\uBAA8\uB378 \uB610\uB294 \uC81C\uACF5\uC0AC \uAC80\uC0C9 (\uC608: Claude, DeepSeek, Flash)...",
    viewMode: {
      table: "\uD45C",
      cards: "\uCE74\uB4DC"
    },
    seoTitle: "AI \uBAA8\uB378 \uC131\uB2A5 \uB9AC\uB354\uBCF4\uB4DC \uBC0F \uAC00\uACA9 \uBE44\uAD50 \u2014 Hoxi",
    seoDescription: "\uC8FC\uC694 LLM\uC758 \uB2A5\uB825 \uC810\uC218, \uC785\uCD9C\uB825 \uB2E8\uAC00, \uD63C\uD569 \uBE44\uC6A9, \uAC00\uC131\uBE44 \uC9C0\uC218, \uCD9C\uB825 \uC18D\uB3C4 \uBC0F \uCEE8\uD14D\uC2A4\uD2B8 \uAE38\uC774\uB97C \uCD9C\uCC98\uC640 \uAC80\uC99D\uC77C \uAE30\uC900\uC73C\uB85C \uBE44\uAD50\uD569\uB2C8\uB2E4."
  },
  model: {
    ...en.model,
    seoTitle: "{name} \u2014 \uAC00\uACA9\xB7\uB2A5\uB825 \uC810\uC218\xB7\uD65C\uC6A9 \uAC00\uC774\uB4DC | Hoxi",
    offerDescription: "\uC785\uB825 100\uB9CC \uD1A0\uD070\uB2F9 \uACF5\uC2DD \uB2E8\uAC00",
    scores: "\uB2A5\uB825 \uC810\uC218",
    pricing: "\uACF5\uC2DD \uAC00\uACA9\uD45C",
    scenes: "\uCD94\uCC9C \uC6A9\uB3C4",
    highlights: "\uC7A5\uC810",
    caveats: "\uC8FC\uC758 \uC0AC\uD56D",
    backToList: "\uBAA8\uB378 \uBAA9\uB85D\uC73C\uB85C",
    blendedShort: "\uD63C\uD569\uAC00",
    scoreShort: "\uC810\uC218",
    tags: {
      ...en.model.tags,
      reasoning: "\uCD94\uB860 \uBAA8\uB378",
      openWeights: "\uC624\uD508 \uC6E8\uC774\uD2B8",
      image: "\uC774\uBBF8\uC9C0 \uC785\uB825",
      audio: "\uC624\uB514\uC624 \uC785\uB825",
      video: "\uBE44\uB514\uC624 \uC785\uB825",
      free: "\uBB34\uB8CC"
    }
  },
  compare: {
    ...en.compare,
    title: "AI \uBAA8\uB378 \uBE44\uAD50",
    subtitle: "2~4\uAC1C \uD6C4\uBCF4 \uBAA8\uB378\uC744 \uB098\uB780\uD788 \uBE44\uAD50\uD558\uC138\uC694. \uC120\uD0DD \uC0C1\uD0DC\uB294 URL\uC5D0 \uC800\uC7A5\uB418\uC5B4 \uB9C1\uD06C \uD558\uB098\uB85C \uACF5\uC720\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
    seoTitle: "AI \uBAA8\uB378 \uBE44\uAD50 \u2014 \uC131\uB2A5\xB7\uAC00\uACA9\xB7\uC18D\uB3C4 \uB098\uB780\uD788 \uBE44\uAD50 | Hoxi",
    seoTitleWith: "{names} \uBE44\uAD50 | Hoxi",
    seoDescriptionWith: "{names} \uD56D\uBAA9\uBCC4 \uBE44\uAD50: \uC885\uD569 \uC810\uC218, \uC785\uCD9C\uB825 \uB2E8\uAC00, \uD63C\uD569 \uBE44\uC6A9, \uCEE8\uD14D\uC2A4\uD2B8 \uAE38\uC774 \uBC0F \uCD94\uB860 \uC18D\uB3C4\uB97C \uB098\uB780\uD788 \uBE44\uAD50\uD569\uB2C8\uB2E4.",
    seoKeywords: "AI \uBAA8\uB378 \uBE44\uAD50, LLM \uAC00\uACA9 \uBE44\uAD50, \uBAA8\uB378 \uC2A4\uD399 \uBE44\uAD50, API \uD1A0\uD070 \uB2E8\uAC00 \uBE44\uAD50",
    pick: "\uBE44\uAD50\uD560 \uBAA8\uB378 \uC120\uD0DD (\uCD5C\uB300 {max}\uAC1C)",
    needMore: "\uBE44\uAD50\uD558\uB824\uBA74 \uCD5C\uC18C 2\uAC1C\uC758 \uBAA8\uB378\uC744 \uC120\uD0DD\uD558\uC138\uC694.",
    field: "\uBE44\uAD50 \uD56D\uBAA9",
    modalities: "\uC785\uB825 \uBAA8\uB2EC\uB9AC\uD2F0",
    summary: "\uD55C \uC904 \uC694\uC57D",
    yes: "\uC9C0\uC6D0",
    no: "\uBBF8\uC9C0\uC6D0",
    billingTitle: "\uACFC\uAE08 \uAD6C\uC870 \uCC28\uC774"
  },
  tools: {
    ...en.tools,
    title: "\uD234\uBC15\uC2A4",
    heroEyebrow: "{tools}\uAC1C \uD234 \xB7 {endpoints}\uAC1C \uC5D4\uB4DC\uD3EC\uC778\uD2B8 \xB7 {providers}\uAC1C \uD504\uB85C\uBC14\uC774\uB354",
    heroLine1: "\uBAA8\uB4E0 \uC5D0\uC774\uC804\uD2B8 \uD234,",
    heroLine2: "\uD558\uB098\uC758 \uC794\uC561\uC73C\uB85C.",
    subtitle: "\uC5D0\uC774\uC804\uD2B8\uAC00 \uBC14\uB85C \uD638\uCD9C\uD560 \uC218 \uC788\uB294 \uC2E4\uC2DC\uAC04 \uC885\uB7C9\uC81C API \uBC0F \uD234 \uB514\uB809\uD1A0\uB9AC. \uD558\uB098\uC758 \uC794\uC561\uC73C\uB85C \uC815\uC0B0\uB418\uBA70, \uBCC4\uB3C4 \uBCA4\uB354 \uD3EC\uD138\uC774\uB098 \uAD6C\uB3C5 \uC808\uBCBD\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
    seoTitle: "\uAC80\uC99D\uB41C Agent API \uBC0F 1\uC778 \uAC1C\uBC1C \uD234 \uB514\uB809\uD1A0\uB9AC | Hoxi",
    seoDescription: "Hoxi, Claude Code, MCP\uC5D0\uC11C \uBC14\uB85C \uD638\uCD9C\uD560 \uC218 \uC788\uB294 {tools}\uAC1C \uD234, {endpoints}\uAC1C \uAC80\uC99D\uB41C Agent API, {providers}\uAC1C \uD504\uB85C\uBC14\uC774\uB354\uB97C \uD0D0\uC0C9\uD558\uC138\uC694.",
    searchPlaceholder: "\uD234 \uCE74\uD0C8\uB85C\uADF8 \uAC80\uC0C9 \u2014 'video gen', 'amazon reviews', 'tiktok', 'apify' \uB4F1\uC744 \uC785\uB825\uD574 \uBCF4\uC138\uC694",
    allCategories: "\uC804\uCCB4",
    showMore: "\uB354 \uBCF4\uAE30",
    showLess: "\uC811\uAE30",
    noMatchTitle: '"{query}"\uC640 \uC77C\uCE58\uD558\uB294 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4',
    noMatchDesc: "\uB354 \uB113\uC740 \uD0A4\uC6CC\uB4DC\uB85C \uAC80\uC0C9\uD558\uAC70\uB098 \uC67C\uCABD\uC5D0\uC11C \uB2E4\uB978 \uCE74\uD14C\uACE0\uB9AC\uB97C \uC120\uD0DD\uD574 \uBCF4\uC138\uC694.",
    emptyTitle: "\uB4F1\uB85D\uB41C \uD234\uC774 \uC5C6\uC2B5\uB2C8\uB2E4",
    emptyDesc: "\uC774 \uCE74\uD14C\uACE0\uB9AC\uC5D0 \uB4F1\uB85D\uB41C \uD56D\uBAA9\uC774 \uC544\uC9C1 \uC5C6\uC2B5\uB2C8\uB2E4.",
    markupFootnote: "* \uD45C\uC2DC\uAC00 \uC788\uB294 \uCE74\uD14C\uACE0\uB9AC\uC758 \uC77C\uBD80 \uD234\uC5D0\uB294 \uC18C\uC561\uC758 \uD50C\uB7AB\uD3FC \uC218\uC218\uB8CC\uAC00 \uD3EC\uD568\uB429\uB2C8\uB2E4. \uCE74\uB4DC\uB97C \uC5F4\uC5B4 \uAC1C\uBCC4 \uC5D4\uB4DC\uD3EC\uC778\uD2B8\uB97C \uD655\uC778\uD558\uC138\uC694.",
    zeroMarkup: "\uC218\uC218\uB8CC 0%",
    zeroMarkupTip: "\uD50C\uB7AB\uD3FC \uCD94\uAC00 \uC218\uC218\uB8CC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.",
    zeroMarkupPartialTip: "\uB300\uBD80\uBD84\uC758 \uC5D4\uB4DC\uD3EC\uC778\uD2B8\uB294 \uCD94\uAC00 \uC218\uC218\uB8CC\uAC00 \uC5C6\uC73C\uBA70 \uC77C\uBD80\uB9CC \uD3EC\uD568\uB429\uB2C8\uB2E4.",
    giveToAgent: "\uC544\uB798 \uBA85\uB839\uC744 \uC5D0\uC774\uC804\uD2B8\uC5D0\uAC8C \uC804\uB2EC\uD574 \uBC14\uB85C \uC2DC\uC791\uD558\uC138\uC694",
    copyPrompt: "\uD504\uB86C\uD504\uD2B8 \uBCF5\uC0AC",
    copied: "\uBCF5\uC0AC\uB428",
    endpointsTitle: "\uC5D4\uB4DC\uD3EC\uC778\uD2B8",
    useCasesTitle: "\uC5D0\uC774\uC804\uD2B8\uB85C \uBC14\uB85C \uC2E4\uD589\uD574 \uBCF4\uAE30",
    relatedCategories: "\uAD00\uB828 \uCE74\uD14C\uACE0\uB9AC",
    visitWebsite: "\uC6F9\uC0AC\uC774\uD2B8",
    viewDocs: "\uBB38\uC11C",
    closeModal: "\uC0C1\uC138 \uB2EB\uAE30",
    kindCategory: "\uCE74\uD14C\uACE0\uB9AC",
    kindProvider: "\uD504\uB85C\uBC14\uC774\uB354",
    kindSaas: "\uC778\uB514 \uC2A4\uD0DD"
  },
  skills: {
    ...en.skills,
    title: "Hoxi Agent Skills",
    subtitle: "Hoxi \uB370\uC2A4\uD06C\uD1B1\uC5D0 \uBC14\uB85C \uC124\uCE58\uD560 \uC218 \uC788\uB294 Agent Skills\uC785\uB2C8\uB2E4. \uC124\uCE58 \uC2DC SKILL.md\uB97C \uB2E4\uC6B4\uB85C\uB4DC\uD558\uACE0 \uB85C\uCEEC\uC5D0\uC11C SHA-256 \uB2E4\uC774\uC81C\uC2A4\uD2B8\uB97C \uAC80\uC99D\uD569\uB2C8\uB2E4.",
    downloadApp: "Hoxi \uB2E4\uC6B4\uB85C\uB4DC",
    installNote: "\uB370\uC2A4\uD06C\uD1B1 \uC571\uC758 Inspector \u2192 Skills \u2192 Marketplace\uC5D0\uC11C \uC124\uCE58\uD558\uC138\uC694. Hoxi\uB294 SKILL.md \uB2E4\uC6B4\uB85C\uB4DC\uC640 \uD574\uC2DC \uAC80\uC99D\uB9CC \uC218\uD589\uD558\uBA70 \uC6D0\uACA9 \uC2A4\uD06C\uB9BD\uD2B8\uB97C \uC790\uB3D9 \uC2E4\uD589\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
    viewSource: "\uC18C\uC2A4 \uBCF4\uAE30",
    empty: "\uC2A4\uD0AC \uCE74\uD0C8\uB85C\uADF8\uB97C \uC900\uBE44 \uC911\uC785\uB2C8\uB2E4",
    seoTitle: "Hoxi Agent Skills \uCE74\uD0C8\uB85C\uADF8 \u2014 \uC124\uCE58\uD615 \uC5D0\uC774\uC804\uD2B8 \uC2A4\uD0AC | Hoxi",
    seoDescription: "Hoxi \uB370\uC2A4\uD06C\uD1B1\uC5D0 \uBC14\uB85C \uC124\uCE58\uD560 \uC218 \uC788\uB294 \uACF5\uC2DD Agent Skills \uCE74\uD0C8\uB85C\uADF8. \uBAA8\uB4E0 SKILL.md\uB294 \uB85C\uCEEC SHA-256 \uB2E4\uC774\uC81C\uC2A4\uD2B8\uB85C \uAC80\uC99D\uB429\uB2C8\uB2E4."
  },
  posts: {
    ...en.posts,
    title: "\uBE14\uB85C\uADF8",
    subtitle: "AI \uCF54\uB529, \uC81C\uD488 \uAC1C\uBC1C \uBC0F 1\uC778 \uAE30\uC5C5 \uC6B4\uC601\uC5D0 \uB300\uD55C \uC2E4\uC804 \uAE30\uB85D.",
    allCategories: "\uC804\uCCB4",
    category: "\uCE74\uD14C\uACE0\uB9AC",
    previous: "\uC774\uC804",
    next: "\uB2E4\uC74C",
    backToList: "\uC804\uCCB4 \uAE00 \uBAA9\uB85D\uC73C\uB85C",
    toc: "\uBAA9\uCC28",
    seoTitle: "Hoxi \uBE14\uB85C\uADF8 \u2014 AI \uCF54\uB529 \uBC0F 1\uC778 \uAE30\uC5C5 \uC2E4\uC804 \uB178\uD2B8",
    seoDescription: "AI \uCF54\uB529 \uC5D0\uC774\uC804\uD2B8 \uC6CC\uD06C\uD50C\uB85C\uC6B0, LLM \uBE44\uC6A9 \uC808\uAC10 \uC2E4\uCE21 \uBC0F 1\uC778 \uC18C\uD504\uD2B8\uC6E8\uC5B4 \uC218\uC775\uD654 \uACBD\uD5D8\uC744 \uAE30\uB85D\uD569\uB2C8\uB2E4."
  },
  homeCta: {
    ...en.homeCta,
    downloadMac: "macOS\uC6A9 Hoxi \uB2E4\uC6B4\uB85C\uB4DC",
    leaderboard: "\uBAA8\uB378 \uB9AC\uB354\uBCF4\uB4DC",
    savings: "\uC5F0\uC0B0 \uBE44\uC6A9 \uBE44\uAD50",
    readiness: "1\uC778 \uAE30\uC5C5 \uC5ED\uB7C9 \uC9C4\uB2E8",
    blog: "\uC2E4\uC804 \uC5D4\uC9C0\uB2C8\uC5B4\uB9C1 \uBE14\uB85C\uADF8"
  },
  homeSavings: {
    ...en.homeSavings,
    title: "\uBAA8\uB378 \uC131\uB2A5 \uBC0F \uC2E4\uC2DC\uAC04 \uB2E8\uAC00",
    subtitle: "\uACF5\uC2DD \uCD5C\uC800 \uB2E8\uAC00, \uB2A5\uB825 \uC810\uC218, \uAC00\uC131\uBE44 \uC9C0\uD45C\uB97C \uB098\uB780\uD788 \uBE44\uAD50\uD558\uC138\uC694.",
    viewAll: "\uC804\uCCB4 \uBAA8\uB378 \uBCF4\uAE30",
    detailsLink: "\uC790\uC138\uD788 \u2192"
  },
  soloPage: {
    ...en.soloPage,
    badge: "1\uC778 AI \uAE30\uC5C5 \xB7 \uC2E4\uC804 \uD50C\uB808\uC774\uBD81 & \uBCA4\uCE58\uB9C8\uD06C",
    titleLine1: "10\uBA85\uC758 \uD300\uCC98\uB7FC \uCD9C\uC2DC\uD558\uACE0,",
    titleLine2: "1\uC778 \uC608\uC0B0\uC73C\uB85C \uC6B4\uC601\uD558\uC138\uC694",
    subtitle: "5\uCC28\uC6D0 \uC5ED\uB7C9 \uC9C4\uB2E8, \uAC80\uC99D\uB41C LLM \uB2E8\uAC00\uD45C, \uC778\uB514 \uAC1C\uBC1C\uC790 \uD234\uC2A4\uD0DD\uACFC \uC2E4\uC804 \uC5D4\uC9C0\uB2C8\uC5B4\uB9C1 \uB178\uD2B8\uB97C \uD55C\uACF3\uC5D0 \uBAA8\uC558\uC2B5\uB2C8\uB2E4.",
    seoTitle: "1\uC778 \uAE30\uC5C5 \uBE4C\uB354 \uD5C8\uBE0C \u2014 AI \uC194\uB85C \uCC3D\uC5C5 \uC2E4\uC804 \uAC00\uC774\uB4DC | Hoxi",
    seoDescription: "5\uCC28\uC6D0 \uC5ED\uB7C9 \uC9C4\uB2E8, \uC218\uC775 \uD504\uB85C\uC81D\uD2B8 \uC6D0\uAC00 \uC7A5\uBD80, LLM \uBE44\uC6A9 \uCD5C\uC801\uD654 \uBC0F \uC778\uB514 \uAC1C\uBC1C\uC790 \uD480\uC2A4\uD0DD \uAC00\uC774\uB4DC\uB97C \uD55C\uACF3\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694."
  },
  homeSidebar: {
    ...en.homeSidebar,
    authorName: "Coller",
    authorRole: "Hoxi \uC6B4\uC601\uC790",
    communityBtn: "\uC5F0\uB77D \uBC0F \uCEE4\uBBA4\uB2C8\uD2F0",
    aboutMe: "\uC18C\uAC1C",
    projectsTitle: "\uC6B4\uC601 \uC911\uC778 \uD504\uB85C\uC81D\uD2B8",
    projectsAll: "\uC804\uCCB4 \uD504\uB85C\uC81D\uD2B8",
    dataTitle: "\uB370\uC774\uD130",
    dataSummary: "{models}\uAC1C \uBAA8\uB378 \xB7 {vendors}\uAC1C \uBCA4\uB354 \uC218\uB85D",
    blogTitle: "\uC2E4\uC804 \uBE14\uB85C\uADF8",
    blogAll: "\uC804\uCCB4 \uAE00"
  },
  about: {
    ...en.about,
    badge: "1\uC778 \uAE30\uC5C5 \uC2E4\uC804 \uAC00\uC774\uB4DC",
    title: "Hoxi \uC18C\uAC1C",
    subtitle: "AI\uB85C \uBB34\uC7A5\uD574 1\uC778 \uD300\uCC98\uB7FC \uC2E4\uD589\uD558\uACE0, \uC990\uAC81\uACE0 \uC9C0\uC18D \uAC00\uB2A5\uD558\uAC8C \u2014 \uD480\uC2A4\uD0DD \uC5D4\uC9C0\uB2C8\uC5B4\uC758 1\uC778 \uAE30\uC5C5 \uC2E4\uC804 \uB178\uD2B8.",
    seoTitle: "Hoxi \uC18C\uAC1C \u2014 \uB85C\uCEEC \uC6B0\uC120 AI \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4 \uBC0F \uD22C\uBA85\uD55C \uBAA8\uB378 \uAC00\uC774\uB4DC",
    explore: "1\uC778 \uAE30\uC5C5 \uC2E4\uC804 \uB85C\uB4DC\uB9F5",
    githubWriting: "\uAC1C\uC778 \uC5D0\uC138\uC774 \uBC0F \uD68C\uACE0 (GitHub)",
    authorName: "Coller",
    authorRole: "1\uC778 \uAE30\uC5C5 \uC2E4\uCC9C\uAC00",
    authorIntro: "\uC548\uB155\uD558\uC138\uC694, Coller\uC785\uB2C8\uB2E4. GoPanel, Qingpu AI, \uADF8\uB9AC\uACE0 \uC774 Hoxi \uD50C\uB7AB\uD3FC\uC744 \uC9C1\uC811 \uB9CC\uB4E4\uACE0 \uC6B4\uC601\uD558\uB294 \uD480\uC2A4\uD0DD \uC5D4\uC9C0\uB2C8\uC5B4\uC785\uB2C8\uB2E4. AI\uB97C \uD65C\uC6A9\uD574 \uC9C0\uC18D \uAC00\uB2A5\uD55C 1\uC778 \uAE30\uC5C5 \uBAA8\uB378\uC744 \uC2E4\uCC9C\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4.",
    tagSolo: "\uC778\uB514 \uD480\uC2A4\uD0DD",
    tagAi: "AI \uBE44\uC6A9 \uBC0F \uBAA8\uB378 \uC120\uC815",
    tagAudit: "\uC2E4\uC81C \uD504\uB85C\uB355\uC158 \uAC80\uC99D",
    why: {
      title: '\uC65C 1\uC778 \uAE30\uC5C5\uC778\uAC00? \uC2DC\uB300\uC758 \uC804\uD658\uC810\uACFC "1\uC778 \uAD70\uB2E8"',
      p1: "\uACFC\uAC70 1\uC778 \uAC1C\uBC1C\uC790\uB294 \uAC00\uD639\uD55C \uC0BC\uC911\uACE0\uC5D0 \uBD80\uB52A\uD788\uACE4 \uD588\uC2B5\uB2C8\uB2E4. \uAE30\uD68D\uC744 \uC54C\uBA74 \uAC1C\uBC1C\uC774 \uBC85\uCC28\uACE0, \uAC1C\uBC1C\uC744 \uB05D\uB0B4\uBA74 \uB9C8\uCF00\uD305\uACFC \uACE0\uAC1D \uD655\uBCF4\uC5D0 \uB9C9\uD788\uBA70, \uC0AC\uC6A9\uC790\uAC00 \uB298\uC5B4\uB098\uBA74 \uC6B4\uC601\xB7\uACE0\uAC1D \uC9C0\uC6D0\xB7\uC11C\uBC84 \uBE44\uC6A9\uC5D0 \uC9C0\uCCD0\uBC84\uB838\uC2B5\uB2C8\uB2E4.",
      p2: '\uC774\uC81C\uB294 \uC0C1\uD669\uC774 \uB2EC\uB77C\uC84C\uC2B5\uB2C8\uB2E4. LLM\uACFC Agent \uAE30\uC220\uC774 \uAC1C\uBC1C\uACFC \uBC30\uD3EC\uC758 \uD55C\uACC4 \uBE44\uC6A9\uC744 \uD68D\uAE30\uC801\uC73C\uB85C \uB0AE\uCDC4\uC2B5\uB2C8\uB2E4. AI\uB97C \uC81C\uB300\uB85C \uD65C\uC6A9\uD558\uBA74 \uD63C\uC790\uC11C\uB3C4 5~10\uBA85 \uADDC\uBAA8\uC758 \uC815\uC608 \uD300\uC5D0 \uB9DE\uBA39\uB294 \uC2E4\uD589\uB825\uC744 \uB0BC \uC218 \uC788\uC2B5\uB2C8\uB2E4. "1\uC778 \uAD70\uB2E8"\uC740 \uB354 \uC774\uC0C1 \uBE44\uC720\uAC00 \uC544\uB2C8\uB77C \uD604\uC2E4\uC801\uC778 \uC0DD\uC874 \uBC29\uC2DD\uC785\uB2C8\uB2E4.'
    },
    pillars: {
      title: "\uC774 \uC0AC\uC774\uD2B8\uAC00 \uC81C\uACF5\uD558\uB294 \uAC83: 1\uC778 \uAE30\uC5C5\uC758 \uB124 \uAC00\uC9C0 \uAE30\uB465",
      p1: "1. \uC5ED\uB7C9 \uACF5\uBC31 \uC9C4\uB2E8 (5\uCC28\uC6D0 \uC5ED\uB7C9 \uC9C4\uB2E8): \uC81C\uD488, \uAE30\uC220, \uACE0\uAC1D \uD655\uBCF4, \uC218\uC775\uD654, \uD68C\uBCF5\uB825 \uAD00\uC810\uC5D0\uC11C \uD604\uC7AC \uAC00\uC7A5 \uD070 \uBCD1\uBAA9\uC744 \uBE60\uB974\uAC8C \uD30C\uC545\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
      p2: "2. \uD22C\uBA85\uD55C AI \uC5F0\uC0B0 \uC6D0\uAC00 (\uBAA8\uB378 \uBE44\uAD50 \uBC0F \uC808\uAC10 \uAC00\uC774\uB4DC): \uC8FC\uC694 \uBCA4\uB354\uC758 \uACF5\uC2DD \uB2E8\uAC00, \uC2E4\uCE21 \uC9C0\uC5F0 \uC2DC\uAC04, \uB4C0\uC5BC \uBAA8\uB378 \uB77C\uC6B0\uD305 \uC804\uB7B5\uC744 \uC815\uB9AC\uD574 \uD1A0\uD070 \uBE44\uC6A9\uC744 50%~80% \uC808\uAC10\uD558\uB3C4\uB85D \uB3D5\uC2B5\uB2C8\uB2E4.",
      p3: "3. \uBBF8\uB2C8\uBA40 \uD480\uC2A4\uD0DD \uC7A5\uBE44 (\uD234\uC2A4\uD0DD \uBC0F Agent \uC2A4\uD0AC): \uCF54\uB529 \uB3C4\uAD6C, Agent \uC2A4\uD0AC, \uB3C4\uBA54\uC778, \uC790\uB3D9 \uBC30\uD3EC, \uAE00\uB85C\uBC8C \uACB0\uC81C\uAE4C\uC9C0 \uC9C1\uC811 \uC2E4\uC804\uC5D0\uC11C \uAC80\uC99D\uD574 \uB0A8\uAE34 \uB3C4\uAD6C\uB9CC \uBAA8\uC558\uC2B5\uB2C8\uB2E4.",
      p4: "4. \uAC00\uAC10 \uC5C6\uB294 \uC2E4\uC804 \uAE30\uB85D (\uC5D4\uC9C0\uB2C8\uC5B4\uB9C1 \uBE14\uB85C\uADF8 \uBC0F \uC6D0\uAC00 \uC7A5\uBD80): \uC774\uB860\uC774 \uC544\uB2C8\uB77C \uC2E4\uC81C \uC544\uD0A4\uD14D\uCC98 \uAC1C\uC120, \uC5F0\uC0B0 \uBE44\uC6A9 \uC7A5\uBD80, \uCD9C\uC2DC \uD68C\uACE0\uC640 \uD504\uB85C\uC81D\uD2B8 \uBD84\uC11D\uC744 \uD22C\uBA85\uD558\uAC8C \uACF5\uAC1C\uD569\uB2C8\uB2E4."
    },
    values: {
      title: "\uC9C0\uC18D \uAC00\uB2A5\uD55C \uBE4C\uB529 \uCCA0\uD559: \uC131\uCDE8\uC640 \uC990\uAC70\uC6C0\uC758 \uADE0\uD615",
      p1: "\uB9CE\uC740 \uC778\uB514 \uAC1C\uBC1C\uC790\uAC00 \uC5B4\uB290\uC0C8 \uC2A4\uC2A4\uB85C\uB97C 24\uC2DC\uAC04 \uB300\uAE30\uD558\uB294 \uACFC\uB85C \uC0C1\uD0DC\uB85C \uBAB0\uC544\uB123\uACE4 \uD569\uB2C8\uB2E4. \uB3C5\uB9BD\uC744 \uC120\uD0DD\uD55C \uBCF8\uB798\uC758 \uC774\uC720\uB97C \uC783\uC5B4\uBC84\uB9AC\uAE30 \uC27D\uC2B5\uB2C8\uB2E4.",
      p2: "\uC81C\uAC00 \uC0DD\uAC01\uD558\uB294 1\uC778 \uAE30\uC5C5\uC758 \uBCF8\uC9C8\uC740 \uC0B6\uC758 \uC8FC\uB3C4\uAD8C\uC744 \uB418\uCC3E\uB294 \uAC83\uC785\uB2C8\uB2E4. AI\uC758 \uB808\uBC84\uB9AC\uC9C0\uB85C \uAC00\uCE58 \uC788\uB294 \uC18C\uD504\uD2B8\uC6E8\uC5B4\uB97C \uB9CC\uB4E4\uC5B4\uB0B4\uB294 \uAE30\uC068\uACFC, \uD5C8\uD669\uB41C \uC9C0\uD45C\uC5D0 \uD718\uB458\uB9AC\uC9C0 \uC54A\uACE0 \uC5EC\uC720\uB86D\uAC8C \uC218\uC775\uC744 \uB0B4\uB294 \uD3C9\uC628\uD568\uC744 \uD568\uAED8 \uC9C0\uD0A4\uB294 \uAC83\uC774 \uBAA9\uD45C\uC785\uB2C8\uB2E4."
    },
    principles: {
      title: "\uB098\uC758 \uC6D0\uCE59: \uC9C4\uC2E4, \uD22C\uBA85\uD568, \uBD88\uC548 \uC870\uC7A5 \uAE08\uC9C0",
      p1: '\uACFC\uC7A5\uB41C \uC131\uACF5 \uC2E0\uD654 \uAE08\uC9C0: "AI\uB85C 7\uC77C \uB9CC\uC5D0 \uC6D4 \uC218\uCC9C\uB9CC \uC6D0" \uAC19\uC740 \uACFC\uC7A5\uC740 \uB2E4\uB8E8\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. 1\uC778 \uAE30\uC5C5\uC740 \uD0C4\uD0C4\uD55C \uC81C\uD488, \uCF54\uB4DC, \uC720\uD1B5, \uADF8\uB9AC\uACE0 \uBA85\uD655\uD55C \uC218\uC775 \uAD6C\uC870\uAC00 \uD544\uC694\uD55C \uC9C4\uC9C0\uD55C \uC0AC\uC5C5\uC785\uB2C8\uB2E4.',
      p2: "\uAC80\uC99D \uAC00\uB2A5\uD55C \uB370\uC774\uD130\uC640 \uC194\uC9C1\uD55C \uC758\uACAC: \uBAA8\uB4E0 \uBAA8\uB378 \uB2E8\uAC00\uB294 \uACF5\uC2DD \uBB38\uC11C\uB97C \uC9C1\uC811 \uB300\uC870\uD558\uACE0, \uB3C4\uAD6C\uC640 \uC6CC\uD06C\uD50C\uB85C\uB294 \uC9C1\uC811 \uC368\uBCF8 \uAC83\uB9CC \uCD94\uCC9C\uD569\uB2C8\uB2E4. \uC8FC\uAD00\uC801\uC778 \uD310\uB2E8\uC740 \uD3B8\uC9D1 \uC758\uACAC\uC73C\uB85C \uBD84\uBA85\uD788 \uAD6C\uBD84\uD569\uB2C8\uB2E4.",
      p3: "\uD63C\uC790 \uC77C\uD558\uB418 \uACE0\uB9BD\uB418\uC9C0 \uC54A\uAE30: \uD63C\uC790 \uC81C\uD488\uC744 \uB9CC\uB4DC\uB294 \uAE38\uC740 \uC678\uB86D\uAE30 \uC27D\uC2B5\uB2C8\uB2E4. \uAC19\uC740 \uBAA9\uD45C\uB97C \uAC00\uC9C0\uACE0 \uC2E4\uC81C\uB85C \uC81C\uD488\uC744 \uCD9C\uC2DC\uD558\uB294 \uBE4C\uB354\uB4E4\uC774 \uC11C\uB85C \uB178\uD558\uC6B0\uB97C \uB098\uB204\uACE0 \uD568\uAED8 \uC131\uC7A5\uD560 \uC218 \uC788\uB294 \uCEE4\uBBA4\uB2C8\uD2F0\uB97C \uC6B4\uC601\uD558\uACE0 \uC788\uC2B5\uB2C8\uB2E4."
    }
  }
};
const zh = {
  brand: {
    name: "Hoxi",
    tagline: "\u672C\u5730\u4F18\u5148\u7684\u591A Agent \u7814\u53D1\u5DE5\u4F5C\u53F0",
    headerSub: "hoxi.ai \xB7 \u539F\u751F AI \u7814\u53D1\u5DE5\u4F5C\u53F0"
  },
  nav: {
    home: "Hoxi Code",
    soloBuilder: "\u4E00\u4EBA\u516C\u53F8",
    models: "\u6A21\u578B\u80FD\u529B",
    gateways: "\u4E2D\u8F6C\u7AD9",
    plans: "Coding Plan",
    tools: "\u5DE5\u5177\u7BB1",
    skills: "\u6280\u80FD\u5E93",
    projects: "\u9879\u76EE",
    posts: "\u535A\u5BA2",
    download: "\u4E0B\u8F7D",
    about: "\u5173\u4E8E",
    coding: "\u4E2A\u4EBA\u4F53\u611F\u6392\u540D",
    cheap: "\u7701\u94B1\u6307\u5357",
    savings: "\u7701\u94B1\u6307\u5357",
    savingsMenuTitle: "\u7701\u94B1\u6307\u5357",
    savingsMenuNote: "\u4E00\u4EBA\u516C\u53F8\u7B97\u529B\u964D\u672C\u4E0E\u9009\u578B\u65B9\u6848",
    allSavings: "\u67E5\u770B\u5168\u90E8",
    modelsDesc: "\u80FD\u529B\u8BC4\u5206\u4E0E\u5B98\u65B9\u4EF7\u683C",
    gatewaysDesc: "\u5EF6\u8FDF\u3001\u5728\u7EBF\u7387\u4E0E\u5355\u4EF7",
    plansDesc: "\u5B98\u65B9\u8BA2\u9605\u4E0E\u8D44\u6E90\u5305\u7684\u989D\u5EA6",
    switchDesc: "\u9AD8\u4EF7\u6A21\u578B\u964D\u672C\u5E73\u66FF\u8DEF\u7EBF",
    changesDesc: "\u5404\u5927\u5382\u5546\u6700\u65B0\u964D\u4EF7\u4E0E\u8C03\u4EF7\u6D41\u6C34",
    switch: "\u5E73\u66FF\u65B9\u6848",
    compare: "\u6A21\u578B\u5BF9\u6BD4",
    changes: "\u8C03\u4EF7\u8FFD\u8E2A",
    readiness: "\u80FD\u529B\u6D4B\u8BC4",
    readinessBadge: "\u6D4B\u6D4B\u770B",
    readinessDesc: "4 \u5927\u5C97\u4F4D 12 \u9053\u60C5\u666F\u9898 \xB7 \u4E94\u7EF4\u80FD\u529B\u96F7\u8FBE",
    soloMenuTitle: "\u4E00\u4EBA\u516C\u53F8",
    allSolo: "\u8FDB\u5165\u95E8\u6237",
    soloPortal: "\u4E00\u4EBA\u516C\u53F8\u5B9E\u6218\u95E8\u6237",
    soloPortalDesc: "\u56DB\u6B65\u95ED\u73AF\u52A8\u7EBF\u3001\u5B9E\u6218\u535A\u5BA2\u4E0E\u5DE5\u5177\u6808",
    toolsMenuTitle: "\u5DE5\u5177\u7BB1",
    toolsCatalog: "Agent \u5DE5\u5177\u4E0E API",
    allTools: "\u67E5\u770B\u5168\u90E8",
    toolsDesc: "\u6309\u6B21\u8BA1\u8D39\u7684 Agent \u6570\u636E\u63A5\u53E3\u4E0E\u4E00\u4EBA\u516C\u53F8\u5168\u6808\u5DE5\u5177\u5E93",
    skillsDesc: "Hoxi \u684C\u9762\u7AEF\u53EF\u4E00\u952E\u5B89\u88C5\u7684 Agent \u6280\u80FD",
    projectsDesc: "\u4E00\u4EBA\u516C\u53F8\u9879\u76EE\u5E95\u5C42\u903B\u8F91\u3001\u76C8\u5229\u8D26\u672C\u4E0E\u5B9E\u64CD\u62C6\u89E3",
    openMenu: "\u6253\u5F00\u83DC\u5355",
    closeMenu: "\u5173\u95ED\u83DC\u5355",
    comingSoon: "\u5373\u5C06\u4E0A\u7EBF"
  },
  footer: {
    rights: "\u4FDD\u7559\u6240\u6709\u6743\u5229",
    dataNote: "\u4EF7\u683C\u4E0E\u8BC4\u5206\u5747\u6807\u6CE8\u6765\u6E90\u4E0E\u66F4\u65B0\u65F6\u95F4",
    community: "\u4E00\u4EBA\u516C\u53F8\u793E\u7FA4",
    privacy: "\u9690\u79C1\u653F\u7B56",
    terms: "\u670D\u52A1\u6761\u6B3E",
    accountDelete: "\u6CE8\u9500\u8D26\u53F7"
  },
  common: {
    updatedAt: "\u6570\u636E\u66F4\u65B0\u4E8E {date}",
    viewAll: "\u67E5\u770B\u5168\u90E8",
    readMore: "\u7EE7\u7EED\u9605\u8BFB",
    empty: "\u6682\u65E0\u6570\u636E",
    source: "\u6570\u636E\u6765\u6E90",
    learnMore: "\u4E86\u89E3\u66F4\u591A"
  },
  plans: {
    title: "AI \u7F16\u7A0B\u5957\u9910\u5BF9\u6BD4",
    seoTitle: "AI \u7F16\u7A0B\u5957\u9910\u4E0E\u5B98\u65B9\u8BA2\u9605\u5BF9\u6BD4 - Coding Plan & Token Plan",
    seoDescription: "\u5BF9\u6BD4\u5404\u5BB6 AI \u7F16\u7A0B\u8BA2\u9605 (Coding Plan) \u4E0E Token \u8D44\u6E90\u5305\u7684\u4EF7\u683C\u3001\u989D\u5EA6\u9650\u5236\u3001\u652F\u6301\u6A21\u578B\u4E0E\u4F18\u7F3A\u70B9"
  },
  skills: {
    title: "Hoxi Agent \u6280\u80FD\u5E93",
    subtitle: "\u53EF\u76F4\u63A5\u88C5\u8FDB Hoxi \u684C\u9762\u7AEF\u7684 Agent Skill\uFF1A\u6BCF\u6761\u53EA\u53D1\u5E03\u5143\u6570\u636E\uFF0C\u5B89\u88C5\u65F6\u4E0B\u8F7D SKILL.md\u3001\u6821\u9A8C SHA-256 \u540E\u5199\u5165\u672C\u5730",
    seoTitle: "Hoxi Agent \u6280\u80FD\u5E93 - \u53EF\u76F4\u63A5\u5B89\u88C5\u7684 Agent Skills",
    seoDescription: "Hoxi Agent \u6280\u80FD\u76EE\u5F55\uFF1A\u6280\u80FD\u521B\u4F5C\u3001\u7EBF\u4E0A\u8FD0\u7EF4\u7B49\u53EF\u5B89\u88C5\u6280\u80FD\uFF0C\u684C\u9762\u7AEF\u4E00\u952E\u4E0B\u8F7D\u5E76\u6821\u9A8C\u6458\u8981",
    downloadApp: "\u4E0B\u8F7D Hoxi",
    installNote: "\u684C\u9762\u7AEF\u6253\u5F00\u300C\u68C0\u67E5\u5668 \u2192 \u6280\u80FD \u2192 \u7EBF\u4E0A\u5E02\u96C6\u300D\u5373\u53EF\u5B89\u88C5\u3002Hoxi \u53EA\u4E0B\u8F7D SKILL.md \u5E76\u6821\u9A8C\u6458\u8981\uFF0C\u4E0D\u4F1A\u81EA\u52A8\u5B89\u88C5\uFF0C\u4E5F\u4E0D\u4F1A\u6267\u884C\u8FDC\u7A0B\u811A\u672C\u3002",
    viewSource: "\u67E5\u770B\u6E90\u7801",
    empty: "\u6280\u80FD\u5E93\u6B63\u5728\u6574\u7406\u4E2D"
  },
  tools: {
    title: "\u5168\u6808\u4E0E Agent \u5DE5\u5177\u5E93",
    heroEyebrow: "{tools} \u9879\u5DE5\u5177 \xB7 {endpoints} \u4E2A\u63A5\u53E3 \xB7 {providers} \u5BB6\u670D\u52A1\u5546",
    heroLine1: "\u5168\u7F51 Agent \u5DE5\u5177\uFF0C",
    heroLine2: "\u4E00\u4E2A\u5DE5\u4F5C\u53F0\u7EDF\u4E00\u8C03\u7528\u3002",
    subtitle: "\u4F60\u7684 Agent \u53EF\u76F4\u63A5\u53D1\u73B0\u3001\u6821\u9A8C\u5E76\u6309\u6B21\u8C03\u7528\u7684\u5B9E\u65F6\u5DE5\u5177\u4E0E API \u76EE\u5F55\uFF0C\u540C\u65F6\u6536\u5F55\u72EC\u7ACB\u5F00\u53D1\u8005\u5168\u6808\u5EFA\u7AD9\u4E0E\u51FA\u6D77\u5FC5\u5907\u5957\u4EF6\u3002",
    seoTitle: "Tools \u2014 Agent \u5DE5\u5177\u3001\u6570\u636E API \u4E0E\u4E00\u4EBA\u516C\u53F8\u5168\u6808\u5DE5\u5177\u5E93 | Hoxi",
    seoDescription: "\u6536\u5F55 {tools} \u9879\u5DE5\u5177\u3001{endpoints} \u4E2A\u5DF2\u9A8C\u8BC1\u7684 Agent \u6570\u636E\u63A5\u53E3\u4E0E {providers} \u5BB6\u670D\u52A1\u5546\uFF0C\u652F\u6301\u5728 Hoxi\u3001Claude Code \u4E0E MCP \u4E2D\u4E00\u952E\u8C03\u7528\u3002",
    searchPlaceholder: '\u641C\u7D22\u5DE5\u5177\u76EE\u5F55 \u2014 \u8BD5\u8BD5 "amazon reviews"\u3001"tiktok"\u3001"video gen" \u6216 "apify"',
    allCategories: "\u5168\u90E8",
    showMore: "\u5C55\u5F00\u66F4\u591A\u5206\u7C7B",
    showLess: "\u6536\u8D77\u5206\u7C7B",
    noMatchTitle: '\u672A\u627E\u5230\u5339\u914D "{query}" \u7684\u5DE5\u5177',
    noMatchDesc: "\u8BF7\u5C1D\u8BD5\u66F4\u6362\u66F4\u5BBD\u6CDB\u7684\u5173\u952E\u8BCD\u6216\u5207\u6362\u5DE6\u4FA7\u5206\u7C7B\u3002",
    emptyTitle: "\u6682\u65E0\u5DE5\u5177",
    emptyDesc: "\u8BE5\u5206\u7C7B\u4E0B\u8FD8\u6CA1\u6709\u6536\u5F55\u5DE5\u5177\u3002",
    markupFootnote: "* \u5E26\u661F\u53F7\u6807\u8BB0\u7684\u5206\u7C7B\u4E2D\uFF0C\u90E8\u5206\u5DE5\u5177\u5305\u542B\u5C11\u91CF\u5E73\u53F0\u901A\u9053\u8D39\uFF0C\u70B9\u51FB\u5361\u7247\u67E5\u770B\u5404\u63A5\u53E3\u660E\u7EC6\u3002",
    zeroMarkup: "0 \u52A0\u4EF7",
    zeroMarkupTip: "\u96F6\u5E73\u53F0\u52A0\u4EF7\uFF0C\u6309\u4E0A\u6E38\u670D\u52A1\u5546\u6807\u51C6\u5355\u4EF7\u8BA1\u8D39\u3002",
    zeroMarkupPartialTip: "\u8BE5\u5206\u7C7B\u4E0B\u7EDD\u5927\u591A\u6570\u63A5\u53E3\u96F6\u5E73\u53F0\u52A0\u4EF7\uFF0C\u5C11\u6570\u63A5\u53E3\u542B\u901A\u9053\u8D39\u3002",
    giveToAgent: "\u590D\u5236\u4EE5\u4E0B\u6307\u4EE4\u4EA4\u7ED9\u4F60\u7684 Agent \u5373\u53EF\u5F00\u59CB\u4F7F\u7528",
    copyPrompt: "\u590D\u5236\u6307\u4EE4",
    copied: "\u5DF2\u590D\u5236",
    endpointsTitle: "\u53EF\u8C03\u7528\u63A5\u53E3 (Endpoints)",
    useCasesTitle: "\u7528\u4F60\u7684 Agent \u8BD5\u8BD5\u8FD9\u4E9B\u5B9E\u6218\u4EFB\u52A1",
    relatedCategories: "\u6240\u5C5E\u4E0E\u5173\u8054\u5206\u7C7B",
    visitWebsite: "\u8BBF\u95EE\u5B98\u7F51",
    viewDocs: "\u63A5\u53E3\u6587\u6863",
    closeModal: "\u5173\u95ED\u8BE6\u60C5",
    kindCategory: "\u6570\u636E\u4E0E\u5DE5\u5177\u96C6",
    kindProvider: "\u8BA4\u8BC1\u670D\u52A1\u5546",
    kindSaas: "\u5168\u6808\u5FC5\u88C5"
  },
  product: {
    menu: "\u4EA7\u54C1",
    scenarios: "\u4F7F\u7528\u573A\u666F",
    resources: "\u8D44\u6E90",
    docs: "\u5FEB\u901F\u4E0A\u624B",
    soloGuide: "\u4E00\u4EBA\u516C\u53F8\u6307\u5357",
    practice: "\u5B9E\u6218\u6587\u7AE0",
    download: "\u514D\u8D39\u4E0B\u8F7D Hoxi",
    mobile: "\u67E5\u770B\u624B\u673A\u7AEF",
    watch: "\u770B {mode} \u6F14\u793A \xB7 30 \u79D2",
    close: "\u5173\u95ED\u6F14\u793A",
    note: "Code \u6838\u5FC3\u5F00\u6E90 \xB7 \u5B98\u65B9\u684C\u9762\u7248\u542B Work",
    example: "\u793A\u4F8B\u9879\u76EE",
    demos: "\u5207\u6362\u6F14\u793A",
    codeMode: "Code \u5199\u4EE3\u7801",
    workMode: "Work \u505A\u8FD0\u8425",
    workShowcase: "\u5356\u5F97\u6700\u591A\u7684\u5546\u54C1\uFF0C\u771F\u7684\u8D5A\u94B1\u5417\uFF1F",
    workPreview: "\u7528 Hoxi Work \u5206\u6790\u9500\u552E\u8868\uFF0C\u627E\u51FA\u5356\u4E86 120 \u5355\u5374\u4E8F\u4E86 480 \u5143\u7684\u5E06\u5E03\u5305\uFF0C\u8BD5\u7B97\u5E7F\u544A\u8D39\uFF0C\u518D\u8D77\u8349\u63A8\u5E7F\u6587\u6848\u548C\u5546\u54C1\u4E3B\u56FE",
    workBody: "\u6211\u628A\u672C\u5468\u9500\u552E\u8868\u4EA4\u7ED9 Work\uFF0C\u53D1\u73B0\u5E06\u5E03\u5305\u5356\u4E86 120 \u5355\uFF0C\u6BCF\u5355\u5374\u4E8F 4 \u5143\u3002\u6362\u4E2A\u5E7F\u544A\u9884\u7B97\uFF0C\u7B97\u7B97\u6BCF\u5355\u8FD8\u80FD\u7559\u591A\u5C11\uFF0C\u518D\u8BA9 Work \u4E3A\u901A\u52E4\u4EBA\u7FA4\u5199\u6587\u6848\u3001\u505A\u4E3B\u56FE\u8349\u7A3F\u3002",
    workAccess: "\u672C\u4F8B\u4F7F\u7528\u4E0A\u4F20\u7684\u793A\u4F8B\u8868\u683C\uFF0C\u8BD5\u7B97\u4E0D\u4EE3\u8868\u5B9E\u9645\u6536\u76CA\u3002\u76F4\u8FDE\u5E97\u94FA\u9700\u5B89\u88C5\u5BF9\u5E94\u5E94\u7528\u5E76\u6388\u6743\u3002",
    sales: "\u590D\u76D8\u9500\u552E\u8868",
    breakEven: "\u4FDD\u672C\u7EBF",
    adBudget: "\u5E7F\u544A\u8D39\u8BD5\u7B97",
    creative: "\u6587\u6848\u4E0E\u4E3B\u56FE",
    unitCost: "\u5E06\u5E03\u5305\u552E\u4EF7 \xA559\uFF0C\u8FDB\u8D27\u3001\u8FD0\u8D39\u548C\u5E73\u53F0\u8D39\u5408\u8BA1 \xA536\u3002\u8BD5\u7740\u8C03\u6574\u6BCF\u5355\u5E7F\u544A\u8D39\uFF1A",
    currentSpend: "\u672C\u5468",
    targetSpend: "\u6D4B\u8BD5\u76EE\u6807",
    margin: "\u6263\u9664\u4E0A\u8FF0\u6210\u672C\u540E\uFF0C\u6BCF\u5355\u5269\u4F59",
    showcase: "\u7528 Hoxi \u5F00\u53D1 Hoxi",
    preview: "\u7528 Hoxi \u5E76\u884C\u5F00\u53D1\u81EA\u5DF1\u7684 AI \u7528\u91CF\u770B\u677F\uFF1A\u67E5\u770B Token \u8D8B\u52BF\u3001\u6A21\u578B\u6210\u672C\u548C\u4EFB\u52A1\u6570\uFF0C\u5BF9\u6BD4\u4EE3\u7801\u5E76\u7528\u624B\u673A\u5BA1\u6279",
    pause: "\u6682\u505C\u9884\u89C8",
    resume: "\u64AD\u653E\u9884\u89C8",
    tour: "\u52A0\u901F\u6F14\u793A \xB7 \u793A\u4F8B\u6570\u636E",
    tools: "\u7EE7\u7EED\u7528\u4F60\u719F\u6089\u7684\u5DE5\u5177\uFF0C\u4E5F\u53EF\u4EE5\u63A5\u5165\u81EA\u5DF1\u7684\u6A21\u578B",
    parallel: "\u5E76\u884C\u5F00\u53D1",
    parallelTitle: "\u4E0D\u5FC5\u7B49\u4E0A\u4E00\u4E2A\u4EFB\u52A1\u7ED3\u675F",
    parallelBody: "\u7ED9 Hoxi \u505A\u4E00\u4E2A AI \u7528\u91CF\u770B\u677F\u3002Claude Code \u753B Token \u8D8B\u52BF\u56FE\uFF0CCodex \u7EDF\u8BA1\u6A21\u578B\u6210\u672C\uFF0CGemini CLI \u6D4B\u8BD5\u684C\u9762\u548C\u624B\u673A\u5E03\u5C40\u3002\u6BCF\u4E2A\u4EFB\u52A1\u4F7F\u7528\u72EC\u7ACB\u7684 Git \u5DE5\u4F5C\u6811\uFF0C\u4E0D\u5FC5\u6765\u56DE\u5207\u6362\u5206\u652F\u3002",
    charts: "\u7ED8\u5236 Token \u8D8B\u52BF\u56FE",
    metrics: "\u6C47\u603B\u6A21\u578B\u6210\u672C",
    responsive: "\u6D4B\u8BD5\u8DE8\u7AEF\u5E03\u5C40",
    chartsResult: "\u5DF2\u7ED8\u5236\u8FD1 30 \u5929\u7684 Token \u7528\u91CF\u8D8B\u52BF\uFF0C\u6B63\u5728\u9002\u914D\u6DF1\u8272\u6A21\u5F0F",
    metricsResult: "\u5DF2\u6309\u6A21\u578B\u6C47\u603B\u6210\u672C\u548C\u4EFB\u52A1\u6570\uFF0C\u6B63\u5728\u8BA1\u7B97\u6BCF\u4E2A\u4EFB\u52A1\u7684\u5E73\u5747\u6210\u672C",
    responsiveResult: "\u6B63\u5728 390px \u548C 1440px \u5BBD\u7684\u7A97\u53E3\u4E2D\u68C0\u67E5\u56FE\u8868\u548C\u6307\u6807\u5361\u7247\u662F\u5426\u6EA2\u51FA",
    arena: "\u591A\u6A21\u578B\u5BF9\u6BD4",
    arenaTitle: "\u540C\u4E00\u4E2A\u9700\u6C42\uFF0C\u4E0D\u540C\u7684\u89E3\u6CD5",
    arenaBody: "\u4ECA\u5929\u8FD8\u6CA1\u8FD0\u884C\u4EFB\u52A1\uFF0C\u5E73\u5747\u6210\u672C\u5374\u663E\u793A\u4E3A NaN\u3002\u8BA9\u4E09\u4E2A\u6A21\u578B\u5206\u522B\u4FEE\u590D\uFF0C\u6BD4\u8F83\u4EE3\u7801\u5DEE\u5F02\u548C\u6D4B\u8BD5\u7ED3\u679C\uFF0C\u518D\u9009\u4E00\u4E2A\u65B9\u6848\u3002",
    pick: "\u9009\u62E9\u6B64\u65B9\u6848",
    chosen: "\u5DF2\u9009\u62E9 {model} \u7684\u65B9\u6848",
    previewOnly: "\u4EC5\u6F14\u793A\uFF0C\u4E0D\u4F1A\u4FEE\u6539\u4EE3\u7801",
    handoff: "\u8DE8\u5DE5\u5177\u63A5\u529B",
    handoffTitle: "\u6362\u5DE5\u5177\uFF0C\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6",
    handoffBody: "Claude Code \u989D\u5EA6\u7528\u5B8C\uFF1F\u628A\u5DF2\u6709\u4F1A\u8BDD\u4EA4\u7ED9 Codex\uFF0C\u5E26\u4E0A\u4EFB\u52A1\u80CC\u666F\u548C\u4FEE\u6539\u8BB0\u5F55\uFF0C\u7EE7\u7EED\u68C0\u67E5\u9057\u6F0F\u7684\u8FB9\u754C\u60C5\u51B5\u3002",
    handoffFrom: "Token \u8D8B\u52BF\u56FE\u5DF2\u5B8C\u6210\uFF0C\u7B49\u5F85\u590D\u5BA1",
    handoffTo: "\u6B63\u5728\u68C0\u67E5\u6CA1\u6709\u7528\u91CF\u8BB0\u5F55\u65F6\u7684\u56FE\u8868\u663E\u793A",
    continue: "\u4EA4\u7ED9 Codex",
    reset: "\u91CD\u65B0\u6F14\u793A",
    remote: "\u624B\u673A\u8FDC\u63A7",
    remoteTitle: "\u79BB\u5F00\u7535\u8111\uFF0C\u4ECD\u80FD\u628A\u5173",
    remoteBody: "\u914D\u5BF9\u624B\u673A\uFF0C\u67E5\u770B\u4EFB\u52A1\u8FDB\u5EA6\u548C\u4EE3\u7801\u5DEE\u5F02\u3002\u9700\u8981\u4F60\u786E\u8BA4\u7684\u64CD\u4F5C\u5148\u6682\u505C\uFF0C\u7B49\u4F60\u5728\u624B\u673A\u4E0A\u5BA1\u6279\u540E\u518D\u7EE7\u7EED\u3002",
    pending: "\u5F85\u5BA1\u6279",
    approved: "\u5DF2\u5141\u8BB8\u672C\u6B21\u64CD\u4F5C",
    rejected: "\u672C\u6B21\u64CD\u4F5C\u5DF2\u62D2\u7EDD",
    approve: "\u5141\u8BB8\u4E00\u6B21",
    reject: "\u62D2\u7EDD",
    control: "\u4EE3\u7801\u3001\u6A21\u578B\u548C\u6743\u9650\uFF0C\u7531\u4F60\u638C\u63A7",
    native: "\u539F\u751F\u684C\u9762\u5E94\u7528",
    nativeBody: "\u5185\u7F6E Go \u5F15\u64CE\uFF0C\u65E0\u9700\u989D\u5916\u5B89\u88C5\u7F16\u7A0B CLI\u3002",
    keys: "\u81EA\u5E26 API Key \u6216\u8FD0\u884C\u672C\u5730\u6A21\u578B\uFF0C\u6309\u4EFB\u52A1\u9009\u62E9\u3002",
    source: "\u5F00\u6E90\u6838\u5FC3\u53EF\u81EA\u884C\u6784\u5EFA\uFF0C\u5BA1\u6279\u4E0E\u53D8\u66F4\u8BB0\u5F55\u53EF\u5728\u672C\u673A\u67E5\u770B\u3002",
    architecture: "\u67E5\u770B\u6280\u672F\u67B6\u6784",
    start: "\u6253\u5F00\u9879\u76EE\uFF0C\u8BA9\u7B2C\u4E00\u4E2A Agent \u5F00\u5DE5"
  },
  home: {
    heroBadge: "\u672C\u5730\u4F18\u5148\u7684 AI \u5DE5\u4F5C\u53F0",
    titleLine1: "\u5199\u597D\u4EE3\u7801\uFF0C",
    titleLine2: "\u505A\u597D\u751F\u610F",
    title: "Hoxi \u2014 \u672C\u5730 AI \u5DE5\u4F5C\u53F0\uFF1AClaude Code\u3001Codex \u5E76\u884C\u5F00\u53D1\u4E0E\u7535\u5546\u534F\u540C\u8FD0\u8425",
    subtitle: "\u5728 Code \u91CC\uFF0C\u8BA9 Claude Code \u548C Codex \u5E76\u884C\u5199\u4EE3\u7801\u3001\u8DD1\u6D4B\u8BD5\u3002\u5207\u5230 Work\uFF0C\u5206\u6790\u8BA2\u5355\u3001\u7B97\u6E05\u5229\u6DA6\u3001\u5236\u4F5C\u63A8\u5E7F\u7D20\u6750\u3002",
    authorIntro: "\u6211\u81EA\u5DF1\u7EF4\u62A4 GoPanel\uFF0C\u4E5F\u5728\u505A\u8F7B\u94FA AI \u548C\u8FD9\u4E2A\u7AD9",
    sections: {
      codingLeaderboard: "\u{1F3C6} \u4E2A\u4EBA\u4F7F\u7528\u4F53\u611F\u6392\u540D",
      codingNote: "\u65E5\u5E38\u5199\u4EE3\u7801\u771F\u5B9E\u4F53\u611F\u6392\u5E8F\uFF0C\u9644\u5B9E\u6218\u70B9\u8BC4\u4E0E\u6027\u4EF7\u6BD4",
      gateways: "\u5168\u90E8\u4E2D\u8F6C\u7AD9",
      gatewaysNote: "\u771F\u5B9E API \u6301\u7EED\u63A2\u6D4B\u5EF6\u8FDF\u3001\u5728\u7EBF\u7387\u4E0E\u6A21\u578B\u4E00\u81F4\u6027\uFF0C\u7B5B\u9009\u4F4E\u5EF6\u8FDF\u3001\u9AD8\u6027\u4EF7\u6BD4\u7684\u53EF\u9760\u4E13\u7EBF",
      plans: "\u{1F4E6} \u7F16\u7A0B\u5957\u9910\u4E0E Coding Plan",
      plansNote: "\u6309\u91CF\u4E0E\u5305\u6708\u5BF9\u6BD4\uFF0C\u544A\u522B\u6D77\u5916\u5361\u95E8\u69DB\u548C\u5C01\u53F7\u98CE\u9669",
      posts: "\u5B9E\u6218\u535A\u5BA2",
      postsNote: "\u4E00\u4EBA\u516C\u53F8\u5DE5\u4F5C\u6D41\u3001\u5546\u4E1A\u53D8\u73B0\u590D\u76D8\u4E0E\u907F\u5751\u5B9E\u5F55",
      picks: "\u672C\u5468\u63A8\u8350",
      leaderboard: "\u5168\u91CF\u6A21\u578B\u699C\u5355",
      about: "\u5173\u4E8E\u7AD9\u957F",
      categories: "\u699C\u5355\u5206\u7C7B",
      data: "\u6570\u636E\u6982\u51B5"
    },
    moreCodingModels: "\u67E5\u770B\u5B8C\u6574\u4EE3\u7801\u6A21\u578B\u8BC4\u5206",
    viewGateways: "\u67E5\u770B\u4E2D\u8F6C\u7AD9\u5B9E\u6D4B\u4E0E\u8BC4\u6D4B",
    viewPlans: "\u67E5\u770B\u5B8C\u6574 Coding Plan \u4E0E\u7F16\u7A0B\u5957\u9910",
    picksNote: "\u4EE5\u300C{scene}\u300D\u8FD9\u4E2A\u6700\u5E38\u89C1\u7684\u573A\u666F\u4E3A\u4F8B\uFF0C\u4ECE\u4E0D\u8BA1\u6210\u672C\u5230\u6781\u7701\u5404\u7ED9\u4E00\u4E2A\u9009\u62E9\u3002\u5176\u4ED6\u573A\u666F\u89C1\u7701\u94B1\u6307\u5357",
    moreScenes: "\u67E5\u770B\u5168\u90E8\u573A\u666F\u63A8\u8350",
    viewFullTable: "\u67E5\u770B\u5B8C\u6574\u699C\u5355",
    postsEmpty: "\u8FD8\u6CA1\u6709\u6587\u7AE0",
    dataSummary: "\u5DF2\u6536\u5F55 {count} \u4E2A\u6A21\u578B\u3001{vendors} \u5BB6\u5382\u5546\uFF0C\u4EF7\u683C\u53D6\u81EA\u5382\u5546\u5B98\u65B9\u5B9A\u4EF7\u9875\uFF0C\u8BC4\u5206\u53D6\u81EA Artificial Analysis",
    method: {
      title: "\u6570\u636E\u4ECE\u54EA\u6765",
      viewAbout: "\u5B8C\u6574\u53E3\u5F84",
      source: "\u4EF7\u683C\u548C\u89C4\u683C\u6211\u4ECE\u5382\u5546\u5B98\u65B9\u5B9A\u4EF7\u9875\u9010\u6761\u6284\u5F55\uFF0C\u80FD\u529B\u8BC4\u5206\u53D6\u81EA Artificial Analysis\uFF0C\u6BCF\u6761\u90FD\u6807\u4E86\u6838\u5BF9\u65E5\u671F",
      missing: "\u67E5\u4E0D\u5230\u7684\u5B57\u6BB5\u4E00\u5F8B\u7559\u7A7A\uFF0C\u4E0D\u778E\u731C\u7740\u586B",
      update: "\u6570\u636E\u6211\u4E00\u4E2A\u4EBA\u7EF4\u62A4\uFF0C\u4F1A\u6709\u6EDE\u540E\u3002\u6B63\u5F0F\u6838\u7B97\u524D\u8BF7\u4EE5\u5382\u5546\u9875\u9762\u4E3A\u51C6"
    },
    pending: "\u6570\u636E\u5C42\u5C06\u5728\u540E\u7EED\u9636\u6BB5\u63A5\u5165\uFF0C\u5F53\u524D\u4E3A\u9AA8\u67B6\u9884\u89C8"
  },
  categories: {
    overall: "\u7EFC\u5408",
    cheapest: "\u4EF7\u683C\u6700\u4F4E\u4F18\u5148",
    value: "\u6027\u4EF7\u6BD4",
    fastest: "\u6700\u5FEB",
    context: "\u957F\u4E0A\u4E0B\u6587",
    coding: "\u7F16\u7A0B",
    chinese: "\u4E2D\u6587"
  },
  models: {
    title: "AI \u6A21\u578B\u6392\u884C\u699C",
    subtitle: "\u5927\u6A21\u578B\u8BE5\u7528\u54EA\u4E2A\uFF1F\u54EA\u4E2A\u6700\u5212\u7B97\uFF1F\u6211\u628A\u5199\u4EE3\u7801\u4F53\u611F\u3001\u8DD1\u5206\u548C\u771F\u5B9E\u4EF7\u683C\u5168\u6446\u5728\u8FD9\uFF0C\u76F4\u63A5\u6765\u6284\u4F5C\u4E1A",
    seoTitle: "AI \u6A21\u578B\u6392\u884C\u699C - \u80FD\u529B\u8BC4\u5206\u4E0E\u4EF7\u683C\u5BF9\u6BD4",
    seoDescription: "\u4E2D\u6587 AI \u6A21\u578B\u6392\u884C\u699C\uFF1A\u7EFC\u5408\u8BC4\u5206\u3001\u8F93\u5165\u8F93\u51FA\u4EF7\u683C\u3001\u6DF7\u5408\u4EF7\u3001\u6027\u4EF7\u6BD4\u3001\u8F93\u51FA\u901F\u5EA6\u4E0E\u4E0A\u4E0B\u6587\u957F\u5EA6\u6A2A\u5411\u5BF9\u6BD4\uFF0C\u6570\u636E\u6807\u6CE8\u6765\u6E90\u4E0E\u6838\u5BF9\u65E5\u671F",
    tabsLabel: "\u699C\u5355\u5206\u7C7B",
    tabs: {
      overall: "\u7EFC\u5408",
      value: "\u6027\u4EF7\u6BD4",
      cheapest: "\u4EF7\u683C\u6700\u4F4E\u4F18\u5148",
      fastest: "\u6700\u5FEB",
      context: "\u957F\u4E0A\u4E0B\u6587"
    },
    columns: {
      model: "\u6A21\u578B",
      overall: "\u7EFC\u5408\u5206",
      input: "\u8F93\u5165\u4EF7",
      output: "\u8F93\u51FA\u4EF7",
      blended: "\u6DF7\u5408\u4EF7",
      value: "\u6027\u4EF7\u6BD4",
      tps: "\u901F\u5EA6",
      ttft: "\u9996\u5B57\u5EF6\u8FDF",
      context: "\u4E0A\u4E0B\u6587"
    },
    filters: {
      vendor: "\u5382\u5546",
      reasoning: "\u7C7B\u578B",
      reasoningOnly: "\u4EC5\u63A8\u7406\u6A21\u578B",
      maxPrice: "\u6DF7\u5408\u4EF7\u4E0A\u9650",
      noLimit: "\u4E0D\u9650",
      reset: "\u6E05\u7A7A\u7B5B\u9009",
      scenePresets: "\u573A\u666F\u9884\u8BBE\uFF1A"
    },
    count: "\u663E\u793A {shown} / {total} \u4E2A\u6A21\u578B",
    modelCount: "\u6536\u5F55 {count} \u4E2A\u6A21\u578B",
    searchPlaceholder: "\u641C\u7D22\u6A21\u578B\u540D\u6216\u5382\u5546\uFF08\u5982 Claude\u3001DeepSeek\u3001Flash\uFF09...",
    podiumTitle: "\u4E09\u4E2A\u5E38\u7528\u9009\u62E9",
    podiumDesc: "\u6309\u7EFC\u5408\u5206\u3001\u6027\u4EF7\u6BD4\u548C\u901F\u5EA6\u5404\u6311\u4E00\u4E2A\uFF0C\u90FD\u662F\u4ECE\u699C\u5355\u6570\u636E\u91CC\u7B97\u51FA\u6765\u7684",
    viewMode: {
      table: "\u8868\u683C",
      cards: "\u5361\u7247"
    },
    scenes: {
      all: "\u5168\u90E8",
      coding: "\u5199\u4EE3\u7801\u4E3B\u529B",
      reasoning: "\u6DF1\u5EA6\u601D\u8003",
      budget: "\u767D\u83DC\u4EF7\u5E73\u66FF (\u2264\xA52)",
      longContext: "\u767E\u4E07\u957F\u6587\u672C"
    },
    compareDrawer: {
      selected: "\u5DF2\u9009 {count} \u6B3E\u6A21\u578B",
      checkedCount: "\u5DF2\u52FE\u9009 {count} \u6B3E\u5BF9\u6BD4",
      pickOneMore: "\u8BF7\u518D\u9009 1 \u6B3E",
      startCompare: "\u5F00\u59CB\u6A2A\u5411\u5BF9\u6BD4",
      clear: "\u6E05\u7A7A",
      limitTip: "\u6700\u591A\u53EF\u9009 3 \u6B3E\u6A21\u578B"
    },
    badges: {
      free: "\u514D\u8D39",
      thinking: "\u601D\u8003",
      deepThinking: "\u6DF1\u5EA6\u601D\u8003"
    },
    card: {
      addedToCompare: "\u5DF2\u52A0\u5BF9\u6BD4",
      addToCompare: "+ \u5BF9\u6BD4",
      overallScore: "\u7EFC\u5408\u5206",
      blendedPrice: "\u6DF7\u5408\u5355\u4EF7",
      inputOutput: "\u8F93\u5165 / \u8F93\u51FA",
      contextWindow: "\u4E0A\u4E0B\u6587\u7A97\u53E3",
      throughput: "\u8F93\u51FA\u541E\u5410\u901F\u5EA6",
      viewReview: "\u67E5\u770B\u5B8C\u6574\u8BC4\u6D4B"
    },
    noMatch: "\u6CA1\u6709\u7B26\u5408\u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u7684\u6A21\u578B\uFF0C\u8BD5\u8BD5\u653E\u5BBD\u4EF7\u683C\u4E0A\u9650\u6216\u53D6\u6D88\u5382\u5546\u7B5B\u9009"
  },
  model: {
    seoTitle: "{name} - \u4EF7\u683C\u3001\u8BC4\u5206\u4E0E\u9009\u578B\u5EFA\u8BAE",
    offerDescription: "\u6BCF\u767E\u4E07\u8F93\u5165 tokens \u7684\u5B98\u65B9\u6807\u4EF7",
    scores: "\u80FD\u529B\u8BC4\u5206",
    scoreNote: "\u7EFC\u5408\u5206\u53D6\u81EA Artificial Analysis \u7684 Intelligence Index\uFF0C\u5B83\u662F\u4E00\u4E2A\u7EFC\u5408\u6307\u6570\u800C\u975E\u767E\u5206\u5236\uFF0C\u5F53\u524D\u699C\u9996\u7EA6 63 \u5206",
    scoreMissing: "\u8BE5\u6A21\u578B\u672A\u51FA\u73B0\u5728 Artificial Analysis \u5F53\u524D\u699C\u5355\u524D 25 \u540D\u4E2D\uFF0C\u6240\u4EE5\u6211\u8FD9\u91CC\u6682\u65F6\u6CA1\u6709\u5B83\u7684\u7B2C\u4E09\u65B9\u8BC4\u5206\u3002\u8FD9\u7EDD\u4E0D\u4EE3\u8868\u5B83\u80FD\u529B\u5DEE\uFF0C\u53EA\u4EE3\u8868\u7F3A\u5C11\u7EDF\u4E00\u7EF4\u5EA6\u7684\u516C\u5F00\u6D4B\u8BD5\u6570\u636E",
    scoreDimensions: {
      overall: "\u7EFC\u5408",
      coding: "\u7F16\u7A0B",
      reasoning: "\u63A8\u7406",
      chinese: "\u4E2D\u6587",
      agentic: "Agent"
    },
    variantNote: "\u6211\u8FD9\u91CC\u53D6\u7528\u7684\u662F\u300C{variant}\u300D\u63A8\u7406\u6863\u4F4D\u7684\u6570\u636E\uFF1B\u540C\u4E00\u6A21\u578B\u6362\u4E86\u6863\u4F4D\uFF0C\u901F\u5EA6\u4E0E\u8868\u73B0\u90FD\u4F1A\u6709\u660E\u663E\u5DEE\u5F02",
    pricing: "\u4EF7\u683C\u660E\u7EC6",
    priceItem: "\u9879\u76EE",
    priceOfficial: "\u5B98\u65B9\u6807\u4EF7",
    priceInput: "\u8F93\u5165",
    priceOutput: "\u8F93\u51FA",
    priceCacheRead: "\u7F13\u5B58\u547D\u4E2D",
    priceCacheWrite: "\u7F13\u5B58\u5199\u5165",
    maxOutput: "\u6700\u5927\u8F93\u51FA",
    priceNote: "\u5355\u4F4D\u4E3A\u6BCF\u767E\u4E07 tokens\u3002\u6298\u7B97\u540E\u7684\u6DF7\u5408\u4EF7\u4E3A \xA5{blended}\uFF08\u7F8E\u5143\u6309 1 USD = {rate} CNY \u8BA1\uFF0C\u6C47\u7387\u6838\u5BF9\u4E8E {date}\uFF09\u3002\u663E\u793A\u4E3A\u300C\u2014\u300D\u8868\u793A\u5382\u5546\u672A\u516C\u5E03\u8BE5\u9879\u6216\u4E0D\u6309\u8BE5\u65B9\u5F0F\u8BA1\u8D39",
    perMillion: "\u6BCF\u767E\u4E07 tokens",
    tpsUnit: "tokens/\u79D2",
    noData: "\u6682\u65E0\u53EF\u6838\u5B9E\u6570\u636E",
    scenes: "\u9002\u7528\u573A\u666F",
    highlights: "\u4F18\u70B9",
    caveats: "\u6CE8\u610F\u4E8B\u9879",
    backToList: "\u8FD4\u56DE\u699C\u5355",
    tags: {
      reasoning: "\u63A8\u7406\u6A21\u578B",
      openWeights: "\u5F00\u653E\u6743\u91CD",
      image: "\u56FE\u7247\u8F93\u5165",
      audio: "\u97F3\u9891\u8F93\u5165",
      video: "\u89C6\u9891\u8F93\u5165",
      free: "\u514D\u8D39"
    },
    alternatives: {
      stronger: "\u540C\u4EF7\u4F4D\u66F4\u5F3A",
      cheaper: "\u540C\u6C34\u5E73\u66F4\u4FBF\u5B9C",
      neighbors: "\u4EF7\u683C\u76F8\u8FD1",
      neighborsNote: "\u8BE5\u6A21\u578B\u6CA1\u6709\u53EF\u6838\u5B9E\u7684\u7EFC\u5408\u5206\uFF0C\u65E0\u6CD5\u505A\u80FD\u529B\u5BF9\u6BD4\uFF0C\u8FD9\u91CC\u6309\u6DF7\u5408\u4EF7\u63A5\u8FD1\u7A0B\u5EA6\u63A8\u8350"
    },
    blendedShort: "\u6DF7\u5408\u4EF7",
    scoreShort: "\u7EFC\u5408\u5206"
  },
  compare: {
    title: "\u6A21\u578B\u5BF9\u6BD4",
    subtitle: "\u628A\u4E24\u5230\u56DB\u4E2A\u5019\u9009\u5E76\u6392\u6446\u5F00\u770B\u3002\u9009\u62E9\u4F1A\u5199\u8FDB\u7F51\u5740\uFF0C\u4E00\u6761\u94FE\u63A5\u5C31\u80FD\u628A\u5BF9\u6BD4\u7ED3\u679C\u53D1\u7ED9\u522B\u4EBA",
    seoTitle: "AI \u6A21\u578B\u5BF9\u6BD4 - \u53C2\u6570\u4E0E\u4EF7\u683C\u5E76\u6392\u770B",
    seoTitleWith: "{names} \u5BF9\u6BD4",
    seoDescriptionWith: "{names} \u5168\u7EF4\u5EA6\u5BF9\u6BD4\uFF1A\u7EFC\u5408\u5F97\u5206\u3001\u8F93\u5165\u8F93\u51FA\u4EF7\u683C\u3001\u6DF7\u5408\u5355\u4EF7\u3001\u4E0A\u4E0B\u6587\u957F\u5EA6\u4E0E\u63A8\u7406\u901F\u5EA6\u9762\u5BF9\u9762\u6BD4\u5BF9",
    seoKeywords: "AI \u6A21\u578B\u5BF9\u6BD4, \u5927\u6A21\u578B\u4EF7\u683C\u5BF9\u6BD4, \u6A21\u578B\u53C2\u6570\u5BF9\u6BD4, API \u5355\u4EF7\u5BF9\u6BD4",
    pick: "\u9009\u62E9\u8981\u5BF9\u6BD4\u7684\u6A21\u578B\uFF08\u6700\u591A {max} \u4E2A\uFF09",
    overflow: "\u4E00\u6B21\u6700\u591A\u5BF9\u6BD4 {max} \u4E2A\u6A21\u578B\uFF0C\u591A\u51FA\u7684\u5DF2\u5FFD\u7565\u2014\u2014\u518D\u591A\u5C31\u6324\u6210\u4E00\u56E2\u4E86",
    needMore: "\u81F3\u5C11\u9009\u4E24\u4E2A\u6A21\u578B\u624D\u80FD\u5BF9\u6BD4",
    field: "\u5BF9\u6BD4\u9879",
    modalities: "\u8F93\u5165\u6A21\u6001",
    summary: "\u4E00\u53E5\u8BDD",
    yes: "\u662F",
    no: "\u5426",
    billingTitle: "\u8BA1\u8D39\u5DEE\u5F02"
  },
  changes: {
    title: "\u6A21\u578B\u53D8\u66F4\u6D41\u6C34",
    subtitle: "\u4EF7\u683C\u8C03\u6574\u3001\u4FC3\u9500\u8D77\u6B62\u3001\u65B0\u6536\u5F55\u4E0E\u4E0B\u7EBF\u3002\u9009\u5BF9\u6A21\u578B\u4E4B\u540E\uFF0C\u6700\u5BB9\u6613\u8BA9\u4EBA\u88AB\u8D26\u5355\u6253\u4E2A\u63AA\u624B\u4E0D\u53CA\u7684\u5C31\u662F\u8FD9\u4E9B",
    seoTitle: "AI \u6A21\u578B\u4EF7\u683C\u53D8\u66F4\u8BB0\u5F55\u4E0E\u9884\u544A",
    seoDescription: "\u8DDF\u8E2A\u5404\u5BB6 AI \u6A21\u578B\u7684\u4EF7\u683C\u8C03\u6574\u3001\u4FC3\u9500\u5230\u671F\u3001\u65B0\u6A21\u578B\u6536\u5F55\u4E0E\u4E0B\u7EBF\uFF0C\u542B\u5DF2\u516C\u5E03\u7684\u672A\u6765\u53D8\u5316\u9884\u544A",
    asOf: "\u622A\u81F3 {date}",
    upcoming: "\u5DF2\u77E5\u5C06\u53D1\u751F",
    upcomingNote: "\u8FD9\u4E9B\u662F\u5382\u5546\u5DF2\u7ECF\u516C\u5E03\u3001\u4F46\u6563\u843D\u5728\u5404\u5BB6\u5B9A\u4EF7\u9875\u811A\u6CE8\u91CC\u7684\u53D8\u5316\u3002\u8DDD\u79BB\u5230\u671F\u4E0D\u5230 30 \u5929\u7684\u6807\u7EA2",
    upcomingEmpty: "\u5F53\u524D\u6536\u5F55\u7684\u6A21\u578B\u91CC\uFF0C\u6CA1\u6709\u5DF2\u516C\u5E03\u786E\u5207\u65E5\u671F\u7684\u4EF7\u683C\u53D8\u5316",
    history: "\u5DF2\u53D1\u751F\u7684\u53D8\u66F4",
    historyNote: "\u8FD9\u91CC\u53EA\u8BB0\u6211\u81EA\u5DF1\u771F\u5B9E\u6838\u5BF9\u8FC7\u7684\u53D8\u5316\uFF0C\u4ECE\u5F00\u59CB\u6536\u5F55\u90A3\u5929\u7B97\u8D77\uFF0C\u4E0D\u505A\u8FFD\u6EAF\u3002\u7A7A\u767D\u65F6\u6BB5\u5C31\u662F\u7A7A\u767D\u2014\u2014\u7F16\u4E00\u6BB5\u4E30\u6EE1\u7684\u5386\u53F2\u5F88\u5BB9\u6613\uFF0C\u4F46\u90A3\u6837\u6211\u81EA\u5DF1\u90FD\u4E0D\u4F1A\u518D\u4FE1\u8FD9\u4E2A\u7AD9",
    historyEmpty: "\u8FD8\u6CA1\u6709\u8BB0\u5F55\u5230\u53D8\u66F4",
    daysLeft: "\u8FD8\u6709 {days} \u5929\uFF08{date}\uFF09",
    today: "\u5C31\u662F\u4ECA\u5929",
    noDate: "\u672A\u516C\u5E03\u5230\u671F\u65E5",
    effect: {
      rise: "\u5230\u671F\u540E\u4EF7\u683C\u4ECE {from} \u6DA8\u5230 {to}\uFF08\u6BCF\u767E\u4E07 tokens\uFF09",
      riseUnknown: "\u5F53\u524D\u4EF7 {from}\uFF08\u6BCF\u767E\u4E07 tokens\uFF09\uFF0C\u5230\u671F\u540E\u7684\u4EF7\u683C\u5382\u5546\u672A\u516C\u5E03",
      discountEnds: "\u9650\u65F6\u4EF7 {to} \u7ED3\u675F\u540E\u56DE\u5230\u6807\u51C6\u4EF7 {from}\uFF08\u6BCF\u767E\u4E07 tokens\uFF09",
      discountEndsUnknown: "\u6807\u51C6\u4EF7 {from}\uFF08\u6BCF\u767E\u4E07 tokens\uFF09\uFF0C\u9650\u65F6\u4F18\u60E0\u7ED3\u675F\u65E5\u671F\u672A\u516C\u5E03"
    },
    kinds: {
      priceUp: "\u6DA8\u4EF7",
      priceDown: "\u964D\u4EF7",
      modelAdded: "\u65B0\u6536\u5F55",
      modelRemoved: "\u4E0B\u7EBF",
      promo: "\u4FC3\u9500",
      score: "\u8BC4\u5206\u66F4\u65B0",
      other: "\u5176\u4ED6"
    }
  },
  switch: {
    indexTitle: "\u6362\u4E2A\u66F4\u4FBF\u5B9C\u7684\u6A21\u578B",
    indexSubtitle: "\u9009\u4E00\u4E2A\u4F60\u6B63\u5728\u7528\u7684\u6A21\u578B\uFF0C\u770B\u770B\u6709\u54EA\u4E9B\u80FD\u66FF\u3001\u80FD\u7701\u591A\u5C11\u3001\u6362\u8FC7\u53BB\u8981\u6CE8\u610F\u4EC0\u4E48",
    indexSeoTitle: "AI \u6A21\u578B\u66FF\u4EE3\u65B9\u6848 - \u6362\u4E2A\u66F4\u4FBF\u5B9C\u7684",
    indexNote: "\u6392\u5728\u524D\u9762\u7684\u662F\u5355\u4EF7\u6700\u9AD8\u7684\u6A21\u578B\u2014\u2014\u4F1A\u770B\u8FD9\u4E00\u9875\u7684\u4EBA\u591A\u534A\u5728\u4E3A\u8D26\u5355\u53D1\u6101\uFF0C\u90A3\u6279\u7684\u66FF\u4EE3\u7A7A\u95F4\u4E5F\u6700\u5927",
    groups: {
      expensive: "\u8D35\u6863\uFF08\u6DF7\u5408\u4EF7 \xA530 \u4EE5\u4E0A\uFF09",
      mid: "\u4E2D\u6863\uFF08\xA510\u201330\uFF09",
      cheap: "\u4FBF\u5B9C\u6863\uFF08\xA510 \u4EE5\u4E0B\uFF09"
    },
    title: "{name} \u7684\u4FBF\u5B9C\u66FF\u4EE3",
    subtitle: "\u548C {name} \u80FD\u529B\u76F8\u5F53\u6216\u591F\u7528\u3001\u4F46\u66F4\u4FBF\u5B9C\u7684\u9009\u62E9\uFF0C\u4EE5\u53CA\u6362\u8FC7\u53BB\u4E4B\u524D\u8BE5\u77E5\u9053\u7684\u8BA1\u8D39\u5DEE\u5F02",
    seoTitle: "{name} \u7684\u4FBF\u5B9C\u66FF\u4EE3\u65B9\u6848 - \u80FD\u7701\u591A\u5C11\u3001\u600E\u4E48\u6362",
    seoDescription: "{name} \u6709\u54EA\u4E9B\u66F4\u4FBF\u5B9C\u7684\u66FF\u4EE3\u6A21\u578B\uFF1F\u5BF9\u6BD4\u7EFC\u5408\u5206\u3001\u6DF7\u5408\u4EF7\u4E0E\u8BA1\u8D39\u5DEE\u5F02\uFF0C\u9644\u6362\u6A21\u578B\u524D\u7684\u9A8C\u8BC1\u6B65\u9AA4",
    saves: "\u7701 {percent}%",
    noScore: "\u6682\u65E0\u7EFC\u5408\u5206",
    current: "\u5F53\u524D\u6A21\u578B",
    viewDetail: "\u67E5\u770B\u5B8C\u6574\u53C2\u6570",
    otherModels: "\u6362\u522B\u7684\u6A21\u578B\u770B\u770B",
    none: "\u6309\u5F53\u524D\u6570\u636E\uFF0C\u6CA1\u6709\u627E\u5230\u6BD4 {name} \u660E\u663E\u66F4\u4FBF\u5B9C\u53C8\u591F\u7528\u7684\u9009\u62E9\u3002\u5B83\u53EF\u80FD\u672C\u6765\u5C31\u5728\u6027\u4EF7\u6BD4\u524D\u5217",
    sections: {
      cheaper: "\u540C\u6C34\u5E73\u66F4\u4FBF\u5B9C",
      cheaperNote: "\u7EFC\u5408\u5206\u4E0E\u5F53\u524D\u6A21\u578B\u76F8\u5F53\u6216\u66F4\u9AD8\uFF0C\u4F46\u4EF7\u683C\u66F4\u4F4E\u3002\u8FD9\u4E00\u6863\u901A\u5E38\u53EF\u4EE5\u76F4\u63A5\u6362",
      deepCut: "\u5927\u5E45\u964D\u6863",
      deepCutNote: "\u4FBF\u5B9C\u5230\u4E94\u5206\u4E4B\u4E00\u4EE5\u4E0B\u3002\u80FD\u529B\u786E\u5B9E\u4F1A\u6389\uFF0C\u503C\u4E0D\u503C\u5F97\u53D6\u51B3\u4E8E\u4F60\u7684\u4EFB\u52A1\u2014\u2014\u6211\u624B\u4E0A\u6CA1\u6709\u7F16\u7A0B\u7B49\u5206\u7EF4\u5EA6\u7684\u8BC4\u5206\uFF0C\u8FD9\u4E2A\u95EE\u9898\u6211\u7B54\u4E0D\u4E86\uFF0C\u53EA\u80FD\u9760\u4F60\u81EA\u5DF1\u8BD5",
      stronger: "\u540C\u4EF7\u4F4D\u66F4\u5F3A",
      strongerNote: "\u4EF7\u683C\u76F8\u5F53\u4F46\u7EFC\u5408\u5206\u66F4\u9AD8\u3002\u5982\u679C\u4F60\u6362\u6A21\u578B\u7684\u52A8\u673A\u662F\u6548\u679C\u4E0D\u591F\uFF0C\u5148\u770B\u8FD9\u4E00\u6863",
      neighbors: "\u4EF7\u683C\u76F8\u8FD1",
      neighborsNote: "\u5F53\u524D\u6A21\u578B\u6CA1\u6709\u53EF\u6838\u5B9E\u7684\u7EFC\u5408\u5206\uFF0C\u65E0\u6CD5\u505A\u80FD\u529B\u5BF9\u6BD4\uFF0C\u8FD9\u91CC\u6309\u6DF7\u5408\u4EF7\u63A5\u8FD1\u7A0B\u5EA6\u5217\u51FA"
    },
    warnings: {
      tiers: "\u6709\u9636\u68AF\u4EF7\uFF1A\u8F93\u5165\u8D85\u8FC7 {value} token \u540E\u5355\u4EF7\u4F1A\u8DF3\u6863\uFF0C\u957F\u4E0A\u4E0B\u6587\u573A\u666F\u8981\u6309\u5B9E\u9645\u6863\u4F4D\u91CD\u7B97",
      timeWindows: "\u5206\u65F6\u6BB5\u8BA1\u4EF7\uFF1A{value} \u66F4\u4FBF\u5B9C\uFF0C\u79BB\u7EBF\u4EFB\u52A1\u9519\u5CF0\u8DD1\u80FD\u76F4\u63A5\u7701\u4E00\u622A",
      promo: "{value}",
      batch: "\u6279\u91CF\u63A5\u53E3\u7EA6\u4E3A\u5E38\u89C4\u4EF7\u7684 {value}%\uFF0C\u4E0D\u8D76\u65F6\u95F4\u7684\u4EFB\u52A1\u5E94\u8BE5\u8D70\u6279\u91CF",
      cache: "\u7F13\u5B58\u4E0D\u6309\u5199\u5165\u6536\u8D39\uFF0C\u6539\u6309\u5B58\u50A8\u65F6\u957F\u8BA1\u8D39\u2014\u2014\u7F13\u5B58\u7559\u5F97\u8D8A\u4E45\u8FD9\u7B14\u8D8A\u8D35\uFF0C\u548C\u6309\u6B21\u6536\u8D39\u7684\u6A21\u578B\u4E0D\u662F\u4E00\u56DE\u4E8B",
      modality: "{value} \u8F93\u5165\u5355\u72EC\u8BA1\u4EF7\u4E14\u66F4\u8D35\uFF0C\u591A\u6A21\u6001\u8D1F\u8F7D\u4E0D\u80FD\u6309\u6587\u672C\u5355\u4EF7\u4F30",
      unstructured: "\u8BE5\u6A21\u578B\u7684\u8BA1\u8D39\u89C4\u5219\u672C\u7AD9\u5C1A\u672A\u7ED3\u6784\u5316\u6838\u5B9E\uFF0C\u53EF\u80FD\u5B58\u5728\u9636\u68AF\u4EF7\u6216\u65F6\u6BB5\u4EF7\uFF0C\u6362\u4E4B\u524D\u8BF7\u81EA\u884C\u6838\u5BF9\u5B98\u65B9\u5B9A\u4EF7\u9875"
    },
    verify: {
      title: "\u6362\u4E4B\u524D\u5148\u81EA\u5DF1\u9A8C\u4E00\u904D",
      step1: "\u6311\u4E09\u5230\u4E94\u4E2A\u4F60\u771F\u5B9E\u8DD1\u8FC7\u7684\u4EFB\u52A1\uFF0C\u628A\u539F\u59CB\u8F93\u5165\u539F\u6837\u5582\u7ED9\u5019\u9009\u6A21\u578B",
      step2: "\u4E0D\u770B\u300C\u7B54\u5F97\u597D\u4E0D\u597D\u300D\uFF0C\u53EA\u770B\u300C\u4F1A\u4E0D\u4F1A\u7FFB\u8F66\u300D\uFF1A\u683C\u5F0F\u662F\u5426\u5B88\u7EA6\u3001\u957F\u4E0A\u4E0B\u6587\u6709\u6CA1\u6709\u4E22\u7EC6\u8282\u3001\u5DE5\u5177\u8C03\u7528\u53C2\u6570\u5BF9\u4E0D\u5BF9",
      step3: "\u628A\u4E24\u8FB9\u8F93\u51FA\u5E76\u6392\u653E\uFF0C\u7FFB\u8F66\u7387\u8D85\u8FC7\u4E00\u6210\u5C31\u522B\u6362\uFF1B\u4E00\u6210\u4EE5\u5185\u53EF\u4EE5\u5148\u5728\u975E\u5173\u952E\u8DEF\u5F84\u4E0A\u8DD1\u4E00\u5468",
      caveat: "\u8FD9\u4E2A\u7EFC\u5408\u5206\u6765\u81EA\u7B2C\u4E09\u65B9\u901A\u7528\u699C\u5355\uFF0C\u53CD\u6620\u4E0D\u4E86\u4F60\u624B\u5934\u8FD9\u4E2A\u5177\u4F53\u4EFB\u52A1\u2014\u2014\u8FD9\u8BDD\u6211\u5728\u597D\u51E0\u9875\u90FD\u8BF4\u8FC7\uFF0C\u4F46\u8FD9\u91CC\u6700\u8981\u7D27\uFF0C\u6240\u4EE5\u518D\u8BF4\u4E00\u904D\u3002\u7701\u4E0B\u7684\u94B1\u662F\u5B9E\u6253\u5B9E\u7684\uFF0C\u591F\u4E0D\u591F\u7528\uFF0C\u53EA\u6709\u4F60\u81EA\u5DF1\u8BD5\u8FC7\u624D\u7B97\u6570"
    }
  },
  about: {
    badge: "\u4E00\u4EBA\u516C\u53F8\u53D1\u5C55\u6307\u5357",
    title: "\u5173\u4E8E Hoxi",
    subtitle: "\u5584\u7528 AI\uFF0C\u4E00\u4EBA\u6210\u519B\uFF0C\u4ECE\u5BB9\u6784\u5EFA \u2014\u2014 \u4E00\u4E2A\u5168\u6808\u5DE5\u7A0B\u5E08\u7684\u4E00\u4EBA\u516C\u53F8\u5B9E\u8DF5\u624B\u8BB0",
    seoTitle: "\u5173\u4E8E Hoxi - \u4E00\u4EBA\u516C\u53F8\u53D1\u5C55\u6307\u5357\u4E0E\u7AD9\u957F\u624B\u8BB0",
    explore: "\u4E00\u4EBA\u516C\u53F8\u5B9E\u8DF5\u5730\u56FE",
    githubWriting: "\u4E2A\u4EBA\u968F\u7B14\u4E0E\u300A\u5E95\u5C42\u91CD\u6784\u300B\uFF08GitHub\uFF09",
    authorName: "\u53EF\u4E50",
    authorRole: "\u4E00\u4EBA\u516C\u53F8\u5B9E\u8DF5\u8005",
    authorIntro: "\u6211\u662F\u53EF\u4E50\u3002\u5168\u6808\u5DE5\u7A0B\u5E08\uFF0C\u624B\u5934\u7EF4\u62A4\u7740 GoPanel\u3001\u8F7B\u94FAAI/\u72EC\u7ACB\u7AD9\u7B49\u9879\u76EE\uFF0C\u4EE5\u53CA\u8FD9\u4E2A\u7AD9\u70B9\u3002\u4E0D\u8FFD\u6C42\u878D\u8D44\u62DB\u4EBA\u7684\u5B8F\u5927\u53D9\u4E8B\uFF0C\u6B63\u5728\u8DF5\u884C\u9760 AI \u8D4B\u80FD\u7684\u4E00\u4EBA\u516C\u53F8\u95ED\u73AF",
    tagSolo: "\u72EC\u7ACB\u5168\u6808\u5F00\u53D1",
    tagAi: "AI \u964D\u672C\u4E0E\u6A21\u578B\u9009\u578B",
    tagAudit: "\u771F\u5B9E\u751F\u4EA7\u5B9E\u6D4B",
    why: {
      title: "\u4E3A\u4EC0\u4E48\u662F\u4E00\u4EBA\u516C\u53F8\uFF1F\u65F6\u4EE3\u62D0\u70B9\u4E0E\u300C\u4E00\u4EBA\u6210\u519B\u300D",
      p1: "\u8FC7\u53BB\u505A\u8F6F\u4EF6\uFF0C\u72EC\u7ACB\u5F00\u53D1\u8005\u5F80\u5F80\u4F1A\u649E\u4E0A\u6B8B\u9177\u7684\u300C\u4E0D\u53EF\u80FD\u4E09\u89D2\u300D\uFF1A\u61C2\u9700\u6C42\u5199\u4E0D\u5B8C\u4EE3\u7801\uFF0C\u5199\u5B8C\u4EE3\u7801\u4E0D\u4F1A\u505A\u5BA3\u53D1\u83B7\u5BA2\uFF0C\u597D\u4E0D\u5BB9\u6613\u6765\u4E86\u7528\u6237\uFF0C\u53C8\u88AB\u590D\u6742\u7684\u8FD0\u7EF4\u76D1\u63A7\u3001\u5BA2\u670D\u5DE5\u5355\u548C\u9AD8\u6602\u7684\u670D\u52A1\u5668\u8D26\u5355\u62D6\u5F97\u7126\u5934\u70C2\u989D\u3002\u6700\u540E\u4E00\u4E2A\u4EBA\u6D3B\u6210\u4E86\u4E00\u652F\u961F\u4F0D\uFF0C\u4F46\u7D2F\u5F97\u534A\u6B7B",
      p2: "\u73B0\u5728\u60C5\u51B5\u53D8\u4E86\u3002\u4EE5\u5927\u6A21\u578B\u548C Agent \u4E3A\u4EE3\u8868\u7684 AI \u6280\u672F\uFF0C\u7B2C\u4E00\u6B21\u628A\u7814\u53D1\u548C\u4EA4\u4ED8\u7684\u8FB9\u9645\u6210\u672C\u538B\u5230\u4E86\u6781\u4F4E\u3002\u5584\u7528 AI\uFF0C\u4E00\u4E2A\u4EBA\u7684\u8BA4\u77E5\u548C\u6267\u884C\u529B\u5C31\u80FD\u88AB\u653E\u5927\u6210\u4E00\u4E2A 5 \u5230 10 \u4EBA\u7684\u7CBE\u5E72\u6218\u961F\u3002\u300C\u4E00\u4EBA\u6210\u519B\u300D\u4E0D\u518D\u662F\u6587\u5B66\u4FEE\u8F9E\uFF0C\u800C\u662F\u6211\u4EEC\u8FD9\u4E00\u4EE3\u6280\u672F\u4EBA\u548C\u8D85\u7EA7\u4E2A\u4F53\u6700\u771F\u5B9E\u7684\u751F\u5B58\u8303\u5F0F"
    },
    pillars: {
      title: "\u8FD9\u4E2A\u7AD9\u80FD\u4E3A\u4F60\u63D0\u4F9B\u4EC0\u4E48\uFF1A\u4E00\u4EBA\u516C\u53F8\u7684\u56DB\u6839\u652F\u67F1",
      p1: "1. \u6D4B\u4E00\u6D4B\u80FD\u529B\u77ED\u677F\uFF08\u80FD\u529B\u6D4B\u8BC4\uFF09\uFF1A\u4ECE\u6253\u5DE5\u4EBA\u5230\u72EC\u7ACB\u7ECF\u8425\uFF0C\u6700\u6015\u7684\u662F\u4E0D\u77E5\u9053\u81EA\u5DF1\u7F3A\u4EC0\u4E48\u3002\u6211\u628A\u4E00\u4EBA\u516C\u53F8\u7684\u80FD\u529B\u62C6\u6210\u4EA7\u54C1\u3001\u6280\u672F\u3001\u83B7\u5BA2\u548C\u5546\u4E1A\u5316\u56DB\u4E2A\u7EF4\u5EA6\uFF0C\u505A\u4E86\u4E00\u5957\u6781\u7B80\u81EA\u6D4B\uFF0C\u5E2E\u4F60\u5FEB\u901F\u770B\u6E05\u5F53\u524D\u7684\u5361\u70B9\u5728\u54EA\u91CC",
      p2: "2. \u628A\u7B97\u529B\u8D26\u7B97\u5F97\u6E05\u6E05\u695A\u695A\uFF08\u6A21\u578B\u9009\u578B\u4E0E\u964D\u672C\uFF09\uFF1AAI \u662F\u4E00\u4EBA\u516C\u53F8\u6700\u6838\u5FC3\u7684\u751F\u4EA7\u8D44\u6599\uFF0C\u4F46\u4E5F\u6700\u5BB9\u6613\u88AB\u5382\u5546\u7684\u590D\u6742\u8BA1\u8D39\u548C\u9690\u6027\u52A0\u4EF7\u80CC\u523A\u3002\u6211\u628A\u5404\u4E3B\u6D41\u5382\u5546\u7684\u771F\u5B9E\u5B98\u65B9\u5E95\u4EF7\u3001\u5B9E\u6D4B\u5EF6\u8FDF\u4E0E\u53CC\u6A21\u578B\u964D\u672C\u5E73\u66FF\u8DEF\u7EBF\u6574\u7406\u51FA\u6765\uFF0C\u5E2E\u4F60\u780D\u6389 50% \u5230 80% \u7684\u7B97\u529B\u51A4\u6789\u94B1",
      p3: "3. \u6781\u7B80\u5168\u6808\u88C5\u5907\u5E93\uFF08\u5DE5\u5177\u7BB1\u4E0E\u6280\u80FD\u5E93\uFF09\uFF1A\u5199\u4EE3\u7801\u7528\u4EC0\u4E48\u5DE5\u5177\u3001\u600E\u4E48\u914D Agent \u6280\u80FD\u3001\u57DF\u540D\u600E\u4E48\u6311\u3001\u4EE3\u7801\u600E\u4E48\u81EA\u52A8\u6784\u5EFA\u3001\u6D77\u5916\u5982\u4F55\u5408\u6CD5\u6536\u6B3E\u2026\u2026\u5168\u662F\u6211\u81EA\u5DF1\u5B9E\u64CD\u8E29\u5751\u540E\u7559\u4E0B\u7684\u8D81\u624B\u88C5\u5907\uFF0C\u4E0D\u6C42\u5927\u800C\u5168\uFF0C\u53EA\u6C42\u5F00\u7BB1\u5373\u7528",
      p4: "4. \u771F\u5B9E\u7684\u5B9E\u6218\u4E0E\u8E29\u5751\u6D41\u6C34\uFF08\u5DE5\u7A0B\u535A\u5BA2\u4E0E\u5B9E\u76D8\u8D26\u672C\uFF09\uFF1A\u6CA1\u6709\u7406\u8BBA\u8BF4\u6559\uFF0C\u53EA\u6709\u771F\u5B9E\u7684\u67B6\u6784\u6F14\u8FDB\u3001\u5B9E\u76D8\u7B97\u529B\u8D26\u5355\u3001\u4EA7\u54C1\u4E0A\u7EBF\u590D\u76D8\u4E0E\u9879\u76EE\u62C6\u89E3\u3002\u6BCF\u4E00\u4E2A\u6210\u529F\u548C\u7FFB\u8F66\u7684\u7EC6\u8282\u90FD\u644A\u5728\u9633\u5149\u4E0B\uFF0C\u7ED9\u540C\u8DEF\u7684\u4F60\u505A\u4E2A\u53C2\u8003"
    },
    values: {
      title: "\u6211\u773C\u4E2D\u7684\u4E00\u4EBA\u516C\u53F8\u5FC3\u6001\uFF1A\u505A\u51FA\u771F\u5B9E\u4EF7\u503C\uFF0C\u4E5F\u8FC7\u597D\u81EA\u5DF1\u7684\u751F\u6D3B",
      p1: "\u5F88\u591A\u4EBA\u505A\u72EC\u7ACB\u5F00\u53D1\uFF0C\u505A\u7740\u505A\u7740\u53C8\u628A\u81EA\u5DF1\u903C\u6210\u4E86 7x24 \u5C0F\u65F6\u5F85\u547D\u7684\u82E6\u529B\u5916\u5305\uFF0C\u7126\u8651\u5931\u7720\uFF0C\u672C\u672B\u5012\u7F6E",
      p2: "\u6211\u7406\u89E3\u7684\u4E00\u4EBA\u516C\u53F8\uFF0C\u6838\u5FC3\u662F\u627E\u56DE\u5BF9\u751F\u6D3B\u7684\u638C\u63A7\u6743\u3002\u501F\u52A9 AI \u7684\u6760\u6746\uFF0C\u628A\u4E8B\u60C5\u505A\u6210\u3001\u521B\u9020\u771F\u5B9E\u4EF7\u503C\uFF0C\u540C\u65F6\u4E0D\u88AB\u865A\u8363\u6307\u6807\u7ED1\u67B6\uFF0C\u4ECE\u5BB9\u8D5A\u94B1\u3001\u8FC7\u597D\u751F\u6D3B\u3002\u4E00\u4EBA\u6210\u519B\uFF0C\u6700\u7EC8\u662F\u4E3A\u4E86\u8BA9\u81EA\u5DF1\u6D3B\u5F97\u66F4\u6709\u677E\u5F1B\u611F\u548C\u5C0A\u4E25"
    },
    principles: {
      title: "\u6211\u7684\u539F\u5219\uFF1A\u771F\u5B9E\u3001\u900F\u660E\u3001\u4E0D\u5356\u7126\u8651",
      p1: "\u4E0D\u753B\u9020\u5BCC\u5927\u997C\uFF1A\u6211\u4E0D\u4F1A\u5728\u8FD9\u4E2A\u7AD9\u4E0A\u5356\u300C7\u5929\u9760 AI \u6708\u5165\u5341\u4E07\u300D\u7684\u66B4\u5BCC\u795E\u8BDD\u3002\u4E00\u4EBA\u516C\u53F8\u662F\u4E00\u573A\u8BA4\u771F\u7684\u5546\u4E1A\u5B9E\u8DF5\uFF0C\u9700\u8981\u5B9E\u6253\u5B9E\u7684\u4EA7\u54C1\u3001\u4EE3\u7801\u3001\u83B7\u5BA2\u4E0E\u7B97\u529B\u8D26\u672C\uFF0C\u6D6E\u8E81\u7684\u6377\u5F84\u6700\u7EC8\u90FD\u4F1A\u88AB\u5E02\u573A\u6233\u7834",
      p2: "\u6570\u636E\u771F\u5B9E\u53EF\u6838\u5B9E\uFF1A\u699C\u5355\u4E0A\u6BCF\u4E2A\u6A21\u578B\u7684\u4EF7\u683C\u6211\u4ECE\u5B98\u65B9\u6838\u5BF9\uFF0C\u5DE5\u5177\u548C\u65B9\u6848\u5168\u662F\u6211\u81EA\u5DF1\u7528\u8FC7\u624D\u63A8\u3002\u51E1\u662F\u6211\u4E2A\u4EBA\u7684\u4E3B\u89C2\u4F53\u9A8C\uFF0C\u6211\u90FD\u660E\u786E\u6807\u6CE8\u300C\u7F16\u8F91\u5224\u65AD\u300D\uFF0C\u7EDD\u4E0D\u62FF\u4E2A\u4EBA\u504F\u597D\u5192\u5145\u5BA2\u89C2\u516C\u7406",
      p3: "\u4E00\u4EBA\u6210\u519B\uFF0C\u4F46\u4E0D\u5B64\u519B\u594B\u6218\uFF1A\u72EC\u7ACB\u63A2\u7D22\u7684\u8DEF\u4E0A\u5BB9\u6613\u611F\u5230\u5B64\u72EC\u548C\u8FF7\u832B\u3002\u6240\u4EE5\u6211\u5EFA\u4E86\u4E00\u4EBA\u516C\u53F8\u4EA4\u6D41\u793E\u7FA4\uFF0C\u628A\u6709\u540C\u9891\u76EE\u6807\u3001\u5728\u771F\u5B9E\u4EA4\u4ED8\u4EA7\u54C1\u7684\u670B\u53CB\u805A\u5728\u4E00\u8D77\u3002\u6211\u4EEC\u4E92\u901A\u6709\u65E0\u3001\u5171\u4EAB\u8D44\u6E90\u3001\u62B1\u56E2\u6210\u957F"
    }
  },
  posts: {
    title: "\u535A\u5BA2",
    subtitle: "AI \u7F16\u7A0B\u3001\u505A\u4EA7\u54C1\u548C\u4E00\u4EBA\u516C\u53F8\u7684\u8BB0\u5F55",
    seoTitle: "\u535A\u5BA2 - Hoxi",
    seoDescription: "\u53EF\u4E50\u5173\u4E8E AI \u7F16\u7A0B\u3001\u505A\u4EA7\u54C1\u548C\u4E00\u4EBA\u516C\u53F8\u7684\u8BB0\u5F55",
    empty: "\u8FD8\u6CA1\u6709\u53D1\u5E03\u6587\u7AE0",
    checkBackLater: "\u65B0\u6587\u7AE0\u4F1A\u653E\u5728\u8FD9\u91CC",
    allCategories: "\u5168\u90E8",
    category: "\u5206\u7C7B",
    categoryEmpty: "\u8BE5\u5206\u7C7B\u4E0B\u8FD8\u6CA1\u6709\u6587\u7AE0",
    views: "{count} \u6B21\u9605\u8BFB",
    toc: "\u76EE\u5F55",
    pagination: "\u6587\u7AE0\u5206\u9875",
    previous: "\u4E0A\u4E00\u9875",
    next: "\u4E0B\u4E00\u9875",
    backToList: "\u8FD4\u56DE\u6587\u7AE0\u5217\u8868",
    like: "\u70B9\u8D5E",
    likePrompt: "\u89C9\u5F97\u6709\u6536\u83B7\uFF0C\u4E0D\u59A8\u70B9\u4E2A\u8D5E"
  },
  cheap: {
    title: "AI \u6A21\u578B\u7701\u94B1\u6307\u5357",
    subtitle: "\u6309\u4F7F\u7528\u573A\u666F\u7ED9\u51FA\u4E09\u6863\u9009\u62E9\uFF1A\u4E0D\u8BA1\u6210\u672C\u7684\u9996\u9009\u3001\u591A\u6570\u4EBA\u8BE5\u9009\u7684\u6027\u4EF7\u6BD4\u6863\uFF0C\u4EE5\u53CA\u80FD\u7701\u5230\u4EC0\u4E48\u7A0B\u5EA6",
    seoTitle: "AI \u6A21\u578B\u7701\u94B1\u6307\u5357 - \u4FBF\u5B9C\u597D\u7528\u7684\u6A21\u578B\u600E\u4E48\u9009",
    seoDescription: "\u6309\u5199\u4EE3\u7801\u3001\u957F\u6587\u6863\u3001\u6279\u91CF\u5904\u7406\u3001\u7FFB\u8BD1\u7B49\u573A\u666F\u63A8\u8350\u4FBF\u5B9C\u597D\u7528\u7684 AI \u6A21\u578B\uFF0C\u9644\u4EF7\u683C\u5BF9\u6BD4\u4E0E\u7701\u94B1\u6280\u5DE7\u3002\u6BCF\u6761\u63A8\u8350\u90FD\u6807\u660E\u4F9D\u636E\u6765\u6E90",
    basisTitle: "\u8FD9\u4E9B\u63A8\u8350\u662F\u600E\u4E48\u6765\u7684",
    basisNote: "\u4EF7\u683C\u4E0E\u4E0A\u4E0B\u6587\u957F\u5EA6\u53D6\u81EA\u5404\u5382\u5546\u5B98\u65B9\u5B9A\u4EF7\u9875\uFF0C\u7EFC\u5408\u5206\u4E0E\u901F\u5EA6\u53D6\u81EA Artificial Analysis \u699C\u5355\u2014\u2014\u8FD9\u51E0\u9879\u6211\u80FD\u62CD\u7740\u80F8\u812F\u8BF4\u662F\u53EF\u6838\u5B9E\u7684\u3002\u4F46\u6211\u624B\u5934\u6CA1\u6709\u7F16\u7A0B\u3001\u4E2D\u6587\u3001Agent \u8FD9\u4E9B\u5206\u7EF4\u5EA6\u7684\u8BC4\u5206\uFF0C\u51E1\u662F\u6D89\u53CA\u8FD9\u4E9B\u80FD\u529B\u7684\u5224\u65AD\uFF0C\u90FD\u662F\u6211\u81EA\u5DF1\u7684\u7F16\u8F91\u610F\u89C1\uFF0C\u6BCF\u4E2A\u573A\u666F\u4E0B\u90FD\u5355\u72EC\u6807\u4E86\u51FA\u6765\u3002\u771F\u8981\u4E0A\u751F\u4EA7\uFF0C\u62FF\u4F60\u81EA\u5DF1\u7684\u4EFB\u52A1\u5B9E\u6D4B\u4E00\u904D\u518D\u5B9A\uFF0C\u522B\u7167\u5355\u5168\u6536",
    basisLabel: "\u63A8\u8350\u4F9D\u636E\uFF1A",
    tiers: {
      best: "\u9996\u9009",
      value: "\u6027\u4EF7\u6BD4",
      budget: "\u6781\u7701"
    },
    tableTitle: "\u4FBF\u5B9C\u6A21\u578B\u603B\u699C",
    tableNote: "\u6309\u6DF7\u5408\u4EF7\u5347\u5E8F\u6392\u5217\u7684\u524D 15 \u4E2A\u6A21\u578B\u3002\u4EF7\u683C\u4F4E\u4E0D\u7B49\u4E8E\u591F\u7528\uFF0C\u8BF7\u7ED3\u5408\u7EFC\u5408\u5206\u4E00\u8D77\u770B\u2014\u2014\u663E\u793A\u4E3A\u300C\u2014\u300D\u7684\u8868\u793A\u8BE5\u6A21\u578B\u6CA1\u6709\u53EF\u6838\u5B9E\u7684\u8BC4\u5206\u6570\u636E",
    viewFullTable: "\u67E5\u770B\u5B8C\u6574\u699C\u5355",
    tipsTitle: "\u7701\u94B1\u6280\u5DE7",
    tips: {
      cache: {
        title: "\u628A\u7A33\u5B9A\u4E0D\u53D8\u7684\u5185\u5BB9\u653E\u8FDB\u7F13\u5B58",
        body: "\u591A\u6570\u5382\u5546\u7684\u7F13\u5B58\u547D\u4E2D\u4EF7\u53EA\u6709\u8F93\u5165\u4EF7\u7684\u5341\u5206\u4E4B\u4E00\u5DE6\u53F3\u3002\u7CFB\u7EDF\u63D0\u793A\u3001\u4EE3\u7801\u5E93\u3001\u957F\u6587\u6863\u8FD9\u4E9B\u6BCF\u6B21\u90FD\u8981\u5E26\u4E0A\u7684\u5185\u5BB9\uFF0C\u653E\u8FDB\u7F13\u5B58\u540E\u91CD\u590D\u8C03\u7528\u7684\u6210\u672C\u4F1A\u5927\u5E45\u4E0B\u964D\u3002\u6CE8\u610F\u5404\u5BB6\u8BA1\u8D39\u65B9\u5F0F\u4E0D\u540C\uFF1A\u6709\u7684\u6536\u7F13\u5B58\u5199\u5165\u8D39\uFF0C\u6709\u7684\u6309\u7F13\u5B58\u5B58\u50A8\u65F6\u957F\u6536\u8D39"
      },
      routing: {
        title: "\u6309\u96BE\u5EA6\u5206\u6D41\uFF0C\u4E0D\u8981\u4E00\u4E2A\u6A21\u578B\u8DD1\u5230\u5E95",
        body: "\u628A\u7B80\u5355\u4EFB\u52A1\uFF08\u5206\u7C7B\u3001\u62BD\u53D6\u3001\u683C\u5F0F\u5316\uFF09\u4EA4\u7ED9\u4FBF\u5B9C\u6863\uFF0C\u53EA\u628A\u771F\u6B63\u9700\u8981\u63A8\u7406\u7684\u6B65\u9AA4\u4EA4\u7ED9\u65D7\u8230\u3002\u591A\u6570 Agent \u94FE\u8DEF\u91CC\uFF0C\u9700\u8981\u9876\u7EA7\u80FD\u529B\u7684\u6B65\u9AA4\u4E0D\u5230\u4E24\u6210"
      },
      effort: {
        title: "\u8C03\u4F4E\u63A8\u7406\u6863\u4F4D",
        body: "\u540C\u4E00\u4E2A\u6A21\u578B\u7684 max \u4E0E medium \u6863\uFF0C\u4EF7\u683C\u76F8\u540C\u4F46\u8F93\u51FA\u7684\u601D\u8003 token \u6570\u5DEE\u5F88\u591A\uFF0C\u9996\u5B57\u5EF6\u8FDF\u4E5F\u5DEE\u51FA\u51E0\u5341\u79D2\u3002\u4E0D\u9700\u8981\u6DF1\u5EA6\u63A8\u7406\u7684\u4EFB\u52A1\u628A\u6863\u4F4D\u8C03\u4E0B\u6765\uFF0C\u7701\u94B1\u53C8\u53D8\u5FEB"
      },
      batch: {
        title: "\u7528\u6279\u91CF\u63A5\u53E3\u548C\u7A7A\u95F2\u65F6\u6BB5",
        body: "\u591A\u5BB6\u5382\u5546\u7684\u6279\u91CF\u8C03\u7528\u662F\u4E94\u6298\uFF0CDeepSeek \u8FD8\u6709\u7A7A\u95F2\u65F6\u6BB5\u534A\u4EF7\u3002\u4E0D\u8D76\u65F6\u95F4\u7684\u79BB\u7EBF\u4EFB\u52A1\u653E\u8FDB\u6279\u91CF\u6216\u9519\u5CF0\u8DD1\uFF0C\u6210\u672C\u76F4\u63A5\u51CF\u534A"
      },
      tiers: {
        title: "\u5F53\u5FC3\u9636\u68AF\u4EF7\u548C\u4FC3\u9500\u4EF7",
        body: "\u4E0D\u5C11\u6A21\u578B\u6309\u8F93\u5165\u957F\u5EA6\u5206\u6863\uFF0C\u8D85\u8FC7\u9608\u503C\u5355\u4EF7\u4F1A\u8DF3\u4E00\u5230\u4E24\u500D\uFF1B\u4E5F\u6709\u6A21\u578B\u73B0\u5728\u7684\u4F4E\u4EF7\u662F\u9650\u65F6\u4FC3\u9500\uFF0C\u5230\u671F\u4F1A\u7FFB\u500D\u3002\u505A\u957F\u671F\u6210\u672C\u4F30\u7B97\u65F6\u8981\u6309\u5230\u671F\u540E\u7684\u4EF7\u683C\u7B97"
      },
      tokenizer: {
        title: "\u522B\u53EA\u770B\u5355\u4EF7\uFF0C\u8981\u770B\u540C\u4E00\u6BB5\u6587\u672C\u5207\u51FA\u591A\u5C11 token",
        body: "\u4E0D\u540C\u5382\u5546\u7684\u5206\u8BCD\u5668\u4E0D\u540C\uFF0C\u540C\u6837\u4E00\u6BB5\u4E2D\u6587\u5207\u51FA\u7684 token \u6570\u53EF\u80FD\u5DEE\u4E09\u6210\u3002\u5355\u4EF7\u4F4E\u4E0D\u7B49\u4E8E\u603B\u82B1\u8D39\u4F4E\uFF0C\u6700\u53EF\u9760\u7684\u529E\u6CD5\u662F\u62FF\u81EA\u5DF1\u7684\u771F\u5B9E\u8BED\u6599\u5404\u8DD1\u4E00\u904D\u518D\u6BD4\u603B\u8D26\u5355"
      }
    }
  },
  gateways: {
    title: "AI \u4E2D\u8F6C\u7AD9\u63A8\u8350",
    seoTitle: "AI \u4E2D\u8F6C\u7AD9\u63A8\u8350 - \u5EF6\u8FDF\u3001\u5728\u7EBF\u7387\u4E0E\u5355\u4EF7\u5BF9\u6BD4",
    seoDescription: "\u5B9E\u6D4B\u56FD\u5185\u53EF\u7528\u7684 AI API \u4E2D\u8F6C\u4E13\u7EBF\uFF1A\u5EF6\u8FDF\u3001\u5728\u7EBF\u7387\u3001\u652F\u6301\u6A21\u578B\u4E0E\u5355\u4EF7\uFF0C\u9644 Cursor / Cline \u63A5\u5165\u914D\u7F6E"
  },
  savings: {
    title: "AI \u7B97\u529B\u7701\u94B1\u6307\u5357",
    seoTitle: "AI \u7B97\u529B\u7701\u94B1\u6307\u5357 - Hoxi",
    seoDescription: "\u4E3B\u6D41\u5927\u6A21\u578B\u5B98\u65B9\u4EF7\u683C\u4E0E\u7F16\u7A0B\u5957\u9910\u5BF9\u6BD4\uFF0C\u4EE5\u53CA\u6309\u7528\u91CF\u9009\u65B9\u6848\u7684\u7701\u94B1\u529E\u6CD5",
    decisionBadge: "\u6211\u7684\u9009\u6CD5",
    decisionDesc: "\u8FD9\u662F\u6211\u81EA\u5DF1\u8E29\u5751\u6478\u7D22\u51FA\u6765\u7684\u7ECF\u9A8C\uFF0C\u4E0D\u662F\u642C\u7816\u5957\u516C\u5F0F",
    rule1Title: "\u5E73\u65F6\u7528\u5F97\u5C11\uFF1A\u76F4\u63A5\u6309\u91CF\u4E70 Token",
    rule1Desc: "\u5982\u679C\u4E0D\u662F\u5929\u5929\u9AD8\u5F3A\u5EA6\u5199\u4EE3\u7801\uFF0C$20-40 \u7684\u6708\u8D39\u591A\u534A\u662F\u767D\u767D\u6D6A\u8D39\u3002\u7528\u591A\u5C11\u6263\u591A\u5C11\uFF0C\u51E0\u5757\u94B1\u80FD\u7528\u597D\u4E45",
    rule2Title: "\u5929\u5929\u5199\u4EE3\u7801\u91CD\u5EA6\u4F9D\u8D56\uFF1A\u5F00\u7F16\u7A0B\u5957\u9910",
    rule2Desc: "\u6BCF\u5929\u5927\u91CF\u505A\u4EE3\u7801\u8865\u5168\u3001\u6574\u5E93\u91CD\u6784\u548C\u4E0A\u4E0B\u6587\u4FEE\u6539\uFF0CCursor\u3001Copilot \u8FD9\u79CD\u5305\u6708\u5957\u9910\u7B97\u4E0B\u6765\u624D\u771F\u5212\u7B97",
    rule3Title: "\u8DD1\u6279\u91CF\u6216\u65E5\u5E38\u5C0F\u6D3B\uFF1A\u4F18\u5148\u4FBF\u5B9C\u6A21\u578B",
    rule3Desc: "\u5207\u56FE\u3001\u5199 CRUD\u3001\u957F\u6587\u672C\u5F52\u7EB3\uFF0C\u5148\u62FF\u51E0\u6BDB\u94B1\u7684\u56FD\u4EA7\u6216\u8F7B\u91CF\u6A21\u578B\u8DD1\uFF0C\u641E\u5F97\u5B9A\u5C31\u522B\u6D6A\u8D39\u94B1\u4E0A\u5927\u65D7\u8230",
    modelsSectionTitle: "\u6A21\u578B\u80FD\u529B\u4E0E\u4EF7\u683C",
    modelsSectionNote: "\u6309\u6027\u4EF7\u6BD4\uFF08\u7EFC\u5408\u5206 \xF7 \u6DF7\u5408\u4EF7\uFF09\u6392\u524D\u56DB\uFF0C\u7EFC\u5408\u5206\u53D6\u81EA Artificial Analysis",
    viewAllModels: "\u5B8C\u6574\u699C\u5355",
    gatewaysSectionTitle: "\u4E2D\u8F6C\u7AD9",
    gatewaysSectionNote: "\u5EF6\u8FDF\u3001\u5728\u7EBF\u7387\u548C\u5355\u4EF7",
    viewAllGateways: "\u5168\u90E8\u4E2D\u8F6C\u7AD9",
    plansSectionTitle: "\u7F16\u7A0B\u5957\u9910",
    plansSectionNote: "\u989D\u5EA6\u3001\u652F\u6301\u7684\u6A21\u578B\u548C\u9650\u5236",
    viewAllPlans: "\u5168\u90E8\u5957\u9910",
    switchCardTitle: "\u9AD8\u4EF7\u6A21\u578B\u5E73\u66FF\u7B97\u76D8",
    switchCardDesc: "\u8F93\u5165\u4F60\u60F3\u7528\u7684\u6602\u8D35\u6A21\u578B\uFF0C\u7ACB\u523B\u627E\u51FA\u80FD\u529B\u63A5\u8FD1\u4F46\u4EF7\u683C\u4EC5\u9700 1/10 \u7684\u5E73\u66FF\u7EC4\u5408",
    changesCardTitle: "\u5382\u5546\u8C03\u4EF7\u8FFD\u8E2A\u6D41\u6C34",
    changesCardDesc: "\u5B9E\u65F6\u8FFD\u8E2A\u5404\u5927\u5382\u5546\u964D\u4EF7\u8282\u594F\u4E0E\u4FC3\u9500\u52A8\u6001\uFF0C\u7B2C\u4E00\u65F6\u95F4\u4EAB\u53D7\u7B97\u529B\u7EA2\u5229"
  },
  readiness: {
    title: "\u4E00\u4EBA\u516C\u53F8\u80FD\u529B\u6D4B\u8BC4",
    subtitle: "\u6D4B\u6D4B\u4F60\u9002\u4E0D\u9002\u5408\u5355\u5E72\uFF1A12 \u9053\u5B9E\u6218\u96BE\u9898\uFF0C\u770B\u770B\u4F60\u5728\u5199\u4EE3\u7801\u3001\u5546\u4E1A\u641E\u94B1\u8FD8\u662F\u5FC3\u6001\u4E0A\u6700\u5BB9\u6613\u683D\u8DDF\u5934",
    seoTitle: "\u4E00\u4EBA\u516C\u53F8\u80FD\u529B\u6D4B\u8BC4 \xB7 \u6D4B\u6D4B\u4F60\u9002\u4E0D\u9002\u5408\u5355\u5E72",
    seoDescription: "\u9762\u5411\u7A0B\u5E8F\u5458\u3001\u4EA7\u54C1\u7ECF\u7406\u7B49 IT \u540C\u884C\uFF1A12 \u9053\u5B9E\u6218\u60C5\u666F\u9898\uFF0C\u770B\u4F60\u5728\u505A\u4EA7\u54C1\u3001\u5546\u4E1A\u53D8\u73B0\u3001\u6D41\u91CF\u83B7\u5BA2\u3001\u7B97\u529B\u6210\u672C\u548C\u6297\u632B\u5FC3\u6001\u4E0A\u7684\u771F\u5B9E\u77ED\u677F",
    authorName: "\u53EF\u4E50",
    authorInitial: "\u559C",
    testedCount: "{count} \u4EBA\u5DF2\u6D4B",
    badgeMeta: "12 \u9053\u60C5\u666F\u9898 \xB7 \u7EA6 3 \u5206\u949F",
    testedShort: "{count} \u4EBA\u5DF2\u6D4B",
    chooseRole: "\u9009\u62E9\u4F60\u7684\u5C97\u4F4D",
    whyTitle: "\u4E3A\u4EC0\u4E48\u6309\u5C97\u4F4D\u51FA\u9898\uFF0C\u800C\u4E0D\u6D4B\u6027\u683C",
    whyP1: "\u5F88\u591A\u521B\u4E1A\u6D4B\u8BC4\u95EE\u7684\u662F\u300C\u4F60\u6709\u6CA1\u6709\u9886\u5BFC\u529B\u300D\u300C\u8010\u4E0D\u8010\u5F97\u4F4F\u5BC2\u5BDE\u300D\uFF0C\u8FD9\u79CD\u9898\u8C01\u90FD\u4F1A\u5F80\u597D\u91CC\u9009\u3002\u6211\u66F4\u5728\u610F\u7684\u662F\uFF1A\u4F60\u4ECE\u4EC0\u4E48\u5C97\u4F4D\u51FA\u6765\uFF0C\u5C31\u5BB9\u6613\u5E26\u7740\u4EC0\u4E48\u4E60\u60EF\u3002",
    whyP2Prefix: "\u4E0B\u9762\u662F",
    whyP2Suffix: "\u7684 12 \u9053\u9898\u3002\u6D4B\u5B8C\u4F1A\u7ED9\u4F60\u4E00\u5F20\u4E94\u7EF4\u96F7\u8FBE\u56FE\uFF0C\u4EE5\u53CA\u9488\u5BF9\u6700\u5F31\u4E00\u9879\u7684 7 \u5929\u884C\u52A8\u6E05\u5355\u3002",
    resumeBtn: "\u7EE7\u7EED {role} \u8FDB\u5EA6 (\u5DF2\u7B54 {answered} / {total} \u9898)",
    restartBtn: "\u91CD\u65B0\u5F00\u59CB",
    startBtn: "\u5F00\u59CB {role} \u6D4B\u8BC4",
    dimensionsTitle: "\u6D4B\u8BC4\u770B\u7684\u4E94\u4E2A\u65B9\u9762",
    currentRole: "\u5F53\u524D\u5C97\u4F4D\uFF1A",
    switchRole: "\u5207\u6362\u5C97\u4F4D",
    progressLabel: "\u6D4B\u8BC4\u8FDB\u5EA6\uFF1A\u7B2C {current} / {total} \u9898",
    jumpTip: "\u8DF3\u8F6C\u5230\u7B2C {index} \u9898",
    questionIndex: "\u7B2C {current} / {total} \u9898",
    focusLabel: "\u8003\u5BDF\uFF1A",
    realFeedback: "\u771F\u5B9E\u53CD\u9988\uFF1A",
    prevBtn: "\u4E0A\u4E00\u9898",
    nextBtn: "\u4E0B\u4E00\u9898",
    viewReport: "\u67E5\u770B\u5B8C\u6574\u8BCA\u65AD\u62A5\u544A",
    radarLabel: "\u4E00\u4EBA\u516C\u53F8\u4E94\u7EF4\u80FD\u529B\u96F7\u8FBE\u56FE",
    percentilePrefix: "\u9AD8\u4E8E",
    percentileSuffix: "% \u7684\u540C\u5C97\u4F4D\u6D4B\u8BC4\u8005",
    adviceLabel: "\u53EF\u4E50\u7684\u63D0\u9192\uFF1A",
    dimensionsHeading: "\u4E94\u4E2A\u7EF4\u5EA6",
    fullScoreNote: "100 \u5206\u6EE1\u5206\u5236",
    scoreValue: "{score} \u5206",
    archetypeHeading: "\u4F60\u662F\u54EA\u4E00\u7C7B",
    prosLabel: "\u4F60\u7684\u4F18\u52BF\uFF1A",
    consLabel: "\u5BB9\u6613\u8E29\u7684\u5751\uFF1A",
    warningHeading: "\u9700\u8981\u5F53\u5FC3",
    strongestLabel: "\u6700\u5F3A\u7684\u4E00\u9879",
    weakestLabel: "\u6700\u5F31\u7684\u4E00\u9879",
    roleSpecific: "{role}\u4E13\u9879",
    hazardHeading: "\u8FD9\u4E2A\u5C97\u4F4D\u5E38\u89C1\u7684\u4E60\u60EF",
    prescriptionHeading: "\u600E\u4E48\u6539",
    blindspotHeading: "\u6700\u5F31\u4E00\u9879 \xB7 7 \u5929\u884C\u52A8\u6E05\u5355",
    blindspotIntro: "\u9488\u5BF9\u4F60\u5F97\u5206\u6700\u4F4E\u7684\u7EF4\u5EA6\uFF1A",
    causeLabel: "\u539F\u56E0\uFF1A",
    nextSevenDays: "\u63A5\u4E0B\u6765 7 \u5929\u53EF\u4EE5\u505A\u7684\u4E8B",
    arsenalHeading: "\u9488\u5BF9\u77ED\u677F\u7684\u81EA\u7528\u5175\u5668\u4E0E\u6307\u5357\uFF1A",
    communityBadge: "\u627E\u53EF\u4E50\u804A\u804A",
    communityTitle: "\u60F3\u548C\u5176\u4ED6{role}\u804A\u804A\u4E00\u4EBA\u516C\u53F8\uFF1F",
    communityDesc: "\u52A0\u6211\u5FAE\u4FE1\uFF0C\u62C9\u4F60\u8FDB\u4E00\u4EBA\u516C\u53F8\u7FA4\u3002",
    communityBtn: "\u52A0\u53EF\u4E50\u5FAE\u4FE1 / \u8FDB\u7FA4",
    restartOther: "\u6362\u4E2A\u5C97\u4F4D\u91CD\u65B0\u6D4B\u4E00\u6B21",
    copyBtn: "\u590D\u5236\u6D4B\u8BC4\u7ED3\u679C",
    copiedBtn: "\u5DF2\u590D\u5236",
    toolboxBtn: "\u5DE5\u5177\u7BB1",
    copyHeader: "\u3010\u4E00\u4EBA\u516C\u53F8\u80FD\u529B\u6D4B\u8BC4 \xB7 hoxi.ai\u3011",
    copyRole: "\u5C97\u4F4D\u80CC\u666F\uFF1A{role}",
    copyScore: "\u7EFC\u5408\u5F97\u5206\uFF1A{score} \u5206 \xB7 {tier}",
    copyPercentile: "\u540C\u5C97\u4F4D\u6392\u540D\uFF1A\u9AD8\u4E8E {percentile}% \u7684\u6D4B\u8BC4\u8005",
    copyArchetype: "\u539F\u578B\u753B\u50CF\uFF1A{name}\uFF08{tagline}\uFF09",
    copyDivider: "--------------------------",
    copyDimensionsTitle: "\u4E94\u7EF4\u80FD\u529B\u5206\u5E03\uFF1A",
    copyDimension: "\u2022 {name}\uFF1A{score}\u5206",
    copyStrongest: "\u6700\u5F3A\u4F18\u52BF\uFF1A{name}",
    copyWeakest: "\u6700\u5F31\u7684\u4E00\u9879\uFF1A{name}",
    copyAdvice: "\u53EF\u4E50\u53EE\u5631\uFF1A{advice}",
    copyUrl: "\u6D4B\u8BC4\u5730\u5740\uFF1Ahttps://hoxi.ai/readiness",
    matchBadge: "AI \u9879\u76EE\u5951\u5408\u5EA6\u63A8\u8350 \xB7 5 \u89D2\u8272 \xD7 5 \u7EF4\u5339\u914D",
    matchHeading: "\u6700\u9002\u5408\u4F60\u7684 Top 3 \u8D5A\u94B1\u9879\u76EE\u63A8\u8350",
    matchSubheading: "\u57FA\u4E8E\u4F60\u7684\u5C97\u4F4D\u80CC\u666F\u4E0E\u4E94\u7EF4\u80FD\u529B\u957F\u77ED\u677F\uFF0C\u4ECE\u5B9E\u6218\u9879\u76EE\u5E93\u4E0E Toolify \u9AD8\u53D8\u73B0\u6807\u6746\u4E2D\u4E3A\u4F60\u7CBE\u51C6\u5339\u914D\uFF0C\u5E76\u7ED9\u51FA\u5177\u4F53\u8D5A\u94B1\u8DEF\u5F84\u4E0E\u7B97\u529B\u8D26\u672C\uFF1A",
    matchViewAll: "\u67E5\u770B\u5168\u90E8\u62C6\u89E3\u9879\u76EE",
    matchScoreLabel: "\u5951\u5408\u5EA6 {score}%",
    matchWhyLabel: "\u4E3A\u4EC0\u4E48\u9002\u5408\u4F60\uFF1A",
    matchMonetizeLabel: "\u5177\u4F53\u600E\u4E48\u7528\u5B83\u8D5A\u94B1\uFF1A",
    matchCostLabel: "\u7B97\u529B\u4E0E\u6210\u672C\u8D26\u672C\uFF1A",
    matchActionLabel: "\u9996\u5468\u51B7\u542F\u52A8\u52A8\u4F5C\uFF1A",
    matchReadBlogBtn: "\u9605\u8BFB\u8D5A\u94B1\u62C6\u89E3\u535A\u5BA2",
    matchInspectBtn: "\u770B\u9879\u76EE"
  },
  projects: {
    title: "\u9879\u76EE\u62C6\u89E3",
    subtitle: "\u628A\u6BCF\u4E2A\u9879\u76EE\u62C6\u6210\u300C\u5E95\u5C42\u903B\u8F91 \xB7 \u600E\u4E48\u8D5A\u94B1 \xB7 \u9700\u8981\u4EC0\u4E48\u80FD\u529B \xB7 \u600E\u4E48\u64CD\u4F5C\u300D\uFF0C\u57FA\u7840\u62C6\u89E3\u770B\u5361\u7247\uFF0C\u6DF1\u5EA6\u5B9E\u64CD\u770B\u535A\u5BA2\u957F\u6587",
    seoTitle: "\u4E00\u4EBA\u516C\u53F8\u9879\u76EE\u62C6\u89E3 \u2014 \u8D5A\u94B1\u903B\u8F91\u3001\u80FD\u529B\u8981\u6C42\u4E0E\u5B9E\u64CD\u6307\u5357",
    seoDescription: "\u62C6\u89E3\u4E00\u4EBA\u516C\u53F8\u771F\u5B9E\u53EF\u843D\u5730\u7684 AI \u9879\u76EE\uFF1A\u5E95\u5C42\u5546\u4E1A\u903B\u8F91\u3001\u76C8\u5229\u6A21\u5F0F\u4E0E\u7B97\u529B\u8D26\u672C\u3001\u6240\u9700\u80FD\u529B\u6808\u53CA\u4ECE 0 \u5230 1 \u5B9E\u64CD\u535A\u5BA2\u6307\u5357",
    badge: "PROJECT PLAYBOOKS \xB7 \u9879\u76EE\u62C6\u89E3",
    highlightsLabel: "\u8D5A\u94B1\u903B\u8F91\u4E0E\u5B9E\u64CD\u62C6\u89E3",
    internalUse: "\u5185\u90E8\u81EA\u7528\u5E95\u5EA7",
    recommendBtn: "\u4EA4\u6D41\u9879\u76EE",
    recommendTip: "\u8FD9\u91CC\u62C6\u89E3\u6211\u81EA\u5DF1\u771F\u5B9E\u8DD1\u901A\u7684\u9879\u76EE\u3002\u4F60\u4E5F\u5728\u505A\u4E00\u4EBA\u516C\u53F8\u9879\u76EE\u7684\u8BDD\uFF0C\u6B22\u8FCE\u4EA4\u6D41\u5207\u78CB",
    feedbackTitle: "\u5411\u7AD9\u957F\u53CD\u9988 / \u63D0\u9700\u6C42",
    feedbackDesc: "\u4F60\u5BF9\u8BE5\u9879\u76EE\u6709\u4EFB\u4F55\u529F\u80FD\u5EFA\u8BAE\u3001\u5408\u4F5C\u610F\u5411\u6216\u4F7F\u7528\u7591\u60D1\uFF0C\u6B22\u8FCE\u76F4\u63A5\u544A\u8BC9\u6211",
    feedbackPlaceholder: "\u5199\u4E0B\u4F60\u7684\u5EFA\u8BAE\u6216\u60F3\u6C9F\u901A\u7684\u5185\u5BB9...",
    submitFeedback: "\u53D1\u9001\u53CD\u9988",
    contactAuthor: "\u4E0E\u4F5C\u8005\u4EA4\u6D41",
    viewSite: "\u8BBF\u95EE\u9879\u76EE\u5B98\u7F51",
    viewGithub: "GitHub \u6E90\u7801",
    viewStory: "\u9605\u8BFB\u6DF1\u5EA6\u62C6\u89E3\u535A\u5BA2",
    modelUsed: "\u6838\u5FC3\u6A21\u578B\u4E0E\u7B97\u529B",
    monthlyCost: "\u53D8\u73B0\u6A21\u5F0F\u4E0E\u6210\u672C\u8D26\u672C",
    techStack: "\u6240\u9700\u80FD\u529B\u4E0E\u88C5\u5907\u6808",
    author: "\u521B\u4F5C\u8005",
    emptyTitle: "\u6682\u65E0\u9879\u76EE",
    emptyDesc: "\u8FD9\u4E2A\u5206\u7C7B\u4E0B\u8FD8\u6CA1\u6709\u9879\u76EE",
    loopTitle: "\u4E00\u4EBA\u516C\u53F8\u9879\u76EE\u95ED\u73AF\uFF1A\u600E\u4E48\u7528\u8FD9\u4E00\u9875\uFF1F",
    loopStep1Title: "01 \xB7 \u770B\u61C2\u9879\u76EE\u903B\u8F91",
    loopStep1Desc: "\u660E\u786E\u89E3\u51B3\u8C01\u7684\u4EC0\u4E48\u75DB\u70B9\uFF0C\u4E3A\u4EC0\u4E48\u4E00\u4E2A\u4EBA\u52A0 AI \u5C31\u80FD\u8DD1\u901A\u4EA4\u4ED8",
    loopStep2Title: "02 \xB7 \u7B97\u6E05\u600E\u4E48\u8D5A\u94B1",
    loopStep2Desc: "\u770B\u6E05\u5BA2\u5355\u4EF7\u3001\u6536\u8D39\u65B9\u5F0F\u4E0E\u6BCF\u6708\u771F\u5B9E AI \u7B97\u529B\u8D26\u672C\uFF0C\u4E0D\u6253\u7CCA\u6D82\u4ED7",
    loopStep3Title: "03 \xB7 \u5BF9\u7167\u6240\u9700\u80FD\u529B",
    loopStep3Desc: "\u68C0\u67E5\u505A\u8FD9\u4E2A\u9879\u76EE\u9700\u8981\u54EA\u4E9B\u6280\u672F\u3001\u83B7\u5BA2\u6216\u8FD0\u8425\u80FD\u529B\uFF0C\u6D4B\u6D4B\u77ED\u677F\u5728\u54EA",
    loopStep4Title: "04 \xB7 \u7167\u7740\u535A\u5BA2\u5B9E\u64CD",
    loopStep4Desc: "\u70B9\u8FDB\u9879\u76EE\u914D\u5957\u7684\u535A\u5BA2\u62C6\u89E3\u957F\u6587\uFF0C\u9886\u9F50 Hoxi \u6280\u80FD\u4E0E\u5DE5\u5177\u4E00\u6B65\u6B65\u843D\u5730",
    logicLabel: "\u9879\u76EE\u5E95\u5C42\u903B\u8F91",
    readinessBtn: "\u6D4B\u6D4B\u6211\u7684\u80FD\u529B\u77ED\u677F",
    blogGuideBtn: "\u5168\u90E8\u62C6\u89E3\u535A\u5BA2"
  },
  comment: {
    title: "\u8BA8\u8BBA\u4E0E\u53CD\u9988",
    subtitle: "\u6B22\u8FCE\u4EA4\u6D41\u4F7F\u7528\u5FC3\u5F97\u3001\u573A\u666F\u5B9E\u6D4B\u4E0E\u9009\u578B\u5EFA\u8BAE",
    placeholder: "\u6B22\u8FCE\u7559\u4E0B\u4F60\u7684\u770B\u6CD5...",
    authorPlaceholder: "\u4F60\u7684\u6635\u79F0 *",
    emailPlaceholder: "\u90AE\u7BB1\uFF08\u9009\u586B\uFF0C\u7528\u4E8E\u5C55\u793A\u5934\u50CF\uFF09",
    urlPlaceholder: "\u7F51\u7AD9\u6216 GitHub \u4E3B\u9875\uFF08\u9009\u586B\uFF09",
    loginWithGithub: "\u7528 GitHub \u767B\u5F55",
    submit: "\u53D1\u8868\u8BC4\u8BBA",
    submitting: "\u63D0\u4EA4\u4E2D...",
    reply: "\u56DE\u590D",
    cancel: "\u53D6\u6D88",
    replyTo: "\u56DE\u590D {name}",
    empty: "\u6682\u65E0\u8BC4\u8BBA\uFF0C\u6765\u53D1\u8868\u7B2C\u4E00\u6761\u770B\u6CD5\u5427",
    success: "\u8BC4\u8BBA\u53D1\u8868\u6210\u529F",
    pendingNotice: "\u8BC4\u8BBA\u5DF2\u63D0\u4EA4\uFF0C\u5F85\u7BA1\u7406\u5458\u5BA1\u6838\u901A\u8FC7\u540E\u5C06\u516C\u5F00\u663E\u793A",
    underReview: "\u5BA1\u6838\u4E2D",
    loginAs: "\u5DF2\u767B\u5F55\uFF1A{name}",
    requireNickname: "\u8BF7\u586B\u5199\u4F60\u7684\u6635\u79F0",
    v2exDiscussion: "\u6765\u81EA V2EX \u793E\u533A\u8BA8\u8BBA\uFF0C\u70B9\u51FB\u67E5\u770B\u539F\u5E16",
    linuxdoDiscussion: "\u6765\u81EA LINUX DO \u793E\u533A\u8BA8\u8BBA\uFF0C\u70B9\u51FB\u67E5\u770B\u539F\u5E16",
    viewOriginal: "\u539F\u8BA8\u8BBA"
  },
  blog: {
    notFound: "\u6587\u7AE0\u4E0D\u5B58\u5728",
    notFoundDesc: "\u8BE5\u6587\u7AE0\u53EF\u80FD\u5DF2\u88AB\u79FB\u9664\u6216\u5730\u5740\u6709\u8BEF",
    returnBlog: "\u8FD4\u56DE\u535A\u5BA2\u5217\u8868"
  },
  layout: {
    communityBtn: "\u8054\u7CFB",
    communityShort: "\u8054\u7CFB",
    userMenu: "\u8D26\u53F7\u4E0E\u8054\u7CFB\u83DC\u5355",
    githubTitle: "GitHub \u4ED3\u5E93",
    toggleTheme: "\u5207\u6362\u914D\u8272\u6A21\u5F0F",
    switchLang: "\u5207\u6362\u8BED\u8A00",
    expandSavingsMenu: "\u5C55\u5F00\u7701\u94B1\u83DC\u5355"
  },
  contactModal: {
    badge: "\u8054\u7CFB\u4F5C\u8005\u4E0E\u6280\u672F\u4EA4\u6D41",
    title: "\u8054\u7CFB\u4E0E\u4EA4\u6D41",
    subtitle: "\u6DFB\u52A0\u4E2A\u4EBA\u5FAE\u4FE1\u3001\u53D1\u9001\u90AE\u4EF6\uFF0C\u6216\u5173\u6CE8\u516C\u4F17\u53F7\u83B7\u53D6\u6DF1\u5EA6\u6280\u672F\u590D\u76D8",
    wechatTitle: "\u5FAE\u4FE1\u4E0E\u4EA4\u6D41\u7FA4",
    wechatBadge: "\u76F4\u8054 / \u8FDB\u7FA4",
    wechatIdLabel: "\u5FAE\u4FE1\uFF1A",
    copyWechat: "\u590D\u5236\u5FAE\u4FE1",
    copied: "\u5DF2\u590D\u5236",
    emailLabel: "\u90AE\u7BB1\uFF1A",
    copyEmail: "\u590D\u5236\u90AE\u7BB1",
    tip1: "\u52A0\u597D\u53CB\u5907\u6CE8\u3010Hoxi\u3011\uFF0C\u53EF\u9080\u8BF7\u8FDB\u5165\u4E00\u4EBA\u516C\u53F8\u4EA4\u6D41\u7FA4",
    tip2: "\u4EA4\u6D41 AI \u7F16\u7A0B\u3001\u72EC\u7ACB\u4EA7\u54C1\u7814\u53D1\u3001\u51FA\u6D77\u4E0E\u7B97\u529B\u9009\u578B",
    tip3: "\u7EAF\u7CB9\u6280\u672F\u4E0E\u5B9E\u6218\u4EA4\u6D41\uFF0C\u65E0\u5E7F\u544A\u6253\u6270",
    oaTitle: "\u5FAE\u4FE1\u516C\u4F17\u53F7",
    oaBadge: "\u6DF1\u5EA6\u957F\u6587",
    oaScanTitle: "\u5173\u6CE8\u3010Hoxi\u3011",
    oaScanDesc: "\u5FAE\u4FE1\u626B\u7801\uFF0C\u8FFD\u8E2A\u5927\u6A21\u578B\u5B9E\u6D4B\u6570\u636E\u4E0E\u4E00\u4EBA\u516C\u53F8\u5B9E\u6218\u957F\u6587",
    oaScanNote: "\u540E\u53F0\u56DE\u590D\u3010\u8FDB\u7FA4\u3011\u4EA6\u53EF\u83B7\u53D6\u4EA4\u6D41\u7FA4\u5165\u53E3",
    oaFooter: "\u5B9A\u671F\u590D\u76D8\u72EC\u7ACB\u4EA7\u54C1\u771F\u5B9E\u6570\u636E\u4E0E\u5DE5\u7A0B\u5B9E\u8DF5",
    footerLeft: "\u76F4\u63A5\u6C9F\u901A \xB7 \u7EAF\u7CB9\u4EA4\u6D41",
    closeLabel: "\u5173\u95ED",
    tabInquiry: "\u5728\u7EBF\u7559\u8A00\u54A8\u8BE2",
    tabHistory: "\u6211\u7684\u54A8\u8BE2\u8BB0\u5F55",
    tabDirect: "\u5FAE\u4FE1\u4E0E\u793E\u7FA4\u76F4\u8054",
    catPresales: "\u552E\u524D\u4E0E\u4EA7\u54C1\u54A8\u8BE2",
    catCooperation: "\u5546\u52A1\u4E0E\u5B9A\u5236\u5408\u4F5C",
    catFeedback: "\u5DE5\u5177\u6536\u5F55\u4E0E\u5EFA\u8BAE",
    catTechnical: "\u6280\u672F\u4E0E\u8D26\u53F7\u6392\u969C",
    nameLabel: "\u60A8\u7684\u79F0\u547C",
    namePlaceholder: "\u4F8B\u5982\uFF1AAlex / \u67D0\u72EC\u7ACB\u5F00\u53D1\u8005",
    contactEmailLabel: "\u8054\u7CFB\u90AE\u7BB1",
    contactEmailPlaceholder: "\u63A5\u6536\u56DE\u590D\u901A\u77E5\u7684\u90AE\u7BB1\uFF08\u63A8\u8350\u586B\u5199\uFF09",
    contactInfoLabel: "\u5FAE\u4FE1\u53F7 / \u5176\u4ED6\u8054\u7CFB\u65B9\u5F0F",
    contactInfoPlaceholder: "\u9009\u586B\uFF0C\u4F8B\u5982\u5FAE\u4FE1\u53F7\u3001Telegram \u7B49",
    contentLabel: "\u54A8\u8BE2\u6216\u7559\u8A00\u5185\u5BB9",
    contentPlaceholder: "\u8BF7\u63CF\u8FF0\u60A8\u7684\u5177\u4F53\u8BC9\u6C42\u3001\u5408\u4F5C\u8BBE\u60F3\u6216\u9047\u5230\u7684\u95EE\u9898\uFF0C\u7AD9\u957F\u6536\u5230\u540E\u5C06\u7B2C\u4E00\u65F6\u95F4\u56DE\u590D\u5E76\u90AE\u4EF6\u901A\u77E5\u60A8...",
    submitBtn: "\u63D0\u4EA4\u7559\u8A00\u54A8\u8BE2",
    submittingBtn: "\u63D0\u4EA4\u4E2D...",
    submitSuccessTitle: "\u7559\u8A00\u5DF2\u63D0\u4EA4\uFF01",
    submitSuccessDesc: "\u60A8\u7684\u54A8\u8BE2\u5355\u53F7\u4E3A {ticketNo}\u3002\u540E\u53F0\u56DE\u590D\u540E\u4F1A\u81EA\u52A8\u53D1\u9001\u90AE\u4EF6\u901A\u77E5\uFF0C\u60A8\u4E5F\u53EF\u4EE5\u968F\u65F6\u5728\u6B64\u67E5\u770B\u8FDB\u5EA6\u5E76\u7EE7\u7EED\u5BF9\u8BDD\u3002",
    viewThreadBtn: "\u67E5\u770B\u5BF9\u8BDD\u8FDB\u5EA6",
    newInquiryBtn: "\u53D1\u8D77\u65B0\u54A8\u8BE2",
    emptyHistory: "\u6682\u65E0\u672C\u5730\u54A8\u8BE2\u8BB0\u5F55",
    emptyHistoryHint: "\u63D0\u4EA4\u7559\u8A00\u540E\uFF0C\u60A8\u7684\u54A8\u8BE2\u5355\u4F1A\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u6216\u7ED1\u5B9A\u81F3\u60A8\u7684\u767B\u5F55\u8D26\u53F7\u3002",
    lookupPlaceholder: "\u8F93\u5165\u54A8\u8BE2\u5355\u53F7 (\u5982 TK-20261025-1234)",
    backToList: "\u8FD4\u56DE\u5217\u8868",
    replyPlaceholder: "\u8F93\u5165\u8865\u5145\u8BF4\u660E\u6216\u7EE7\u7EED\u8FFD\u95EE...",
    sendReplyBtn: "\u53D1\u9001\u56DE\u590D",
    sendingReplyBtn: "\u53D1\u9001\u4E2D...",
    statusOpen: "\u5F85\u63A5\u5F85",
    statusInProgress: "\u5904\u7406\u4E2D",
    statusWaitingUser: "\u5F85\u60A8\u56DE\u590D",
    statusAutoResolved: "AI \u5DF2\u7B54\u590D",
    statusResolved: "\u5DF2\u89E3\u51B3",
    statusClosed: "\u5DF2\u5173\u95ED",
    senderUser: "\u6211",
    senderAdmin: "\u53EF\u4E50 (\u7AD9\u957F)",
    senderBot: "\u667A\u80FD\u52A9\u624B",
    senderSystem: "\u7CFB\u7EDF\u901A\u77E5"
  },
  homeCta: {
    downloadMac: "\u4E0B\u8F7D Hoxi \u684C\u9762\u7AEF (macOS)",
    leaderboard: "\u5927\u6A21\u578B\u6218\u529B\u699C",
    savings: "\u7B97\u529B\u964D\u672C\u5BF9\u6BD4",
    readiness: "\u8FDB\u5165\u80FD\u529B\u4F53\u68C0",
    blog: "\u5B9E\u6218\u535A\u5BA2\u5FC3\u5F97",
    endorsement: "\u5185\u7F6E Go \u539F\u751F Agent \u5F15\u64CE \xB7 \u539F\u751F Wails \u5BBF\u4E3B \xB7 Git Worktree \u6C99\u7BB1\u9694\u79BB"
  },
  desktop: {
    downloadMacArm64: "\u4E0B\u8F7D macOS \u7248 (Apple Silicon)",
    downloadWindows: "\u4E0B\u8F7D Windows \u7248 (x64)",
    downloadLinux: "\u4E0B\u8F7D Linux \u7248 (x64)",
    downloadDefault: "\u4E0B\u8F7D Hoxi \u684C\u9762\u7AEF",
    platformMac: "macOS (Apple Silicon)",
    platformWindows: "Windows (x64)",
    platformLinux: "Linux (x64)",
    osMac: "macOS",
    osWindows: "Windows",
    osLinux: "Linux",
    morePlatforms: "\u5176\u4ED6\u5E73\u53F0\u5B89\u88C5\u5305",
    mirrorGlobal: "GitHub Releases",
    sourceCode: "GitHub \u6E90\u7801",
    archBadge: "WORKSPACE",
    archTitle: "\u4E09\u680F\u539F\u751F\u5DE5\u4F5C\u53F0\uFF0C\u6240\u89C1\u5373\u6240\u5F97",
    archSubtitle: "\u5DE6\u4FA7\u5E76\u884C\u5206\u652F\uFF0C\u4E2D\u95F4\u5B9E\u65F6\u7EA0\u504F\uFF0C\u53F3\u4FA7\u5BA1 Diff\u3001\u63A7\u6D4F\u89C8\u5668\u4E0E\u7EC8\u7AEF",
    mockLeftTitle: "\u5206\u652F\u4E0E\u4F1A\u8BDD",
    mockCenterTitle: "\u5B9E\u65F6\u65F6\u95F4\u7EBF \xB7 \u968F\u65F6\u7EA0\u504F",
    mockRightTitle: "DIFF \xB7 \u6D4F\u89C8\u5668 \xB7 \u7EC8\u7AEF",
    mockStatusBusy: "\u8FD0\u884C\u4E2D",
    mockSteerHint: "\u8FD0\u884C\u4E2D\u968F\u65F6\u63D2\u5165\u7EA0\u504F\u6307\u4EE4\uFF0C\u6216\u6309 Esc \u4E2D\u6B62...",
    mockGateTitle: "\u5B89\u5168\u62E6\u622A \xB7 \u9700\u786E\u8BA4",
    mockMergeBtn: "\u4E00\u952E\u5408\u5E76",
    soloBannerBadge: "SOLO BUILDER",
    soloBannerTitle: "\u4E00\u4E2A\u4EBA\u505A\u72EC\u7ACB\u4EA7\u54C1\uFF1F",
    soloBannerDesc: "\u80FD\u529B\u6D4B\u8BC4\u3001\u6A21\u578B\u5E95\u4EF7\u8D26\u672C\u4E0E\u4E00\u4EBA\u516C\u53F8\u5B9E\u6218\u590D\u76D8",
    soloBannerCta: "\u8FDB\u5165\u4E00\u4EBA\u516C\u53F8\u95E8\u6237 \u2192",
    bentoDesktopTitle: "Hoxi Desktop",
    bentoDesktopDesc: "\u5355\u5305\u5F00\u7BB1\u5373\u7528\u3002\u591A\u4F1A\u8BDD\u9694\u79BB\u5F00\u53D1\uFF0C2\u20134 \u4E2A\u6A21\u578B\u540C\u9898\u8D5B\u9A6C\u4E00\u952E\u5408 Diff\u3002",
    bentoStatRam: "~30 MB \u5185\u5B58",
    bentoStatStart: "0.2s \u51B7\u542F\u52A8",
    bentoStatCli: "\u591A CLI \u63A5\u529B",
    bentoStatLicense: "\u514D\u767B\u5F55 \xB7 \u79BB\u7EBF\u53EF\u7528",
    bentoArchNote: "macOS (Apple Silicon) \xB7 Windows (x64) \xB7 Linux (x64)",
    bentoCliTitle: "\u591A CLI \u65E0\u7F1D\u63A5\u529B",
    bentoCliDesc: "\u9ED8\u8BA4\u8DD1\u5185\u7F6E Go \u5F15\u64CE\uFF0C\u9650\u6D41\u968F\u65F6\u70ED\u5207 Claude Code\u3001Codex \u4E0E Gemini\u3002",
    bentoMobileTitle: "\u624B\u673A E2EE \u9065\u63A7",
    bentoMobileBadge: "E2EE",
    bentoMobileDesc: "\u626B\u7801\u76F4\u8FDE\uFF0C\u79BB\u5E2D\u5BA1 Diff\u3001\u6279\u547D\u4EE4\u3001\u76EF\u670D\u52A1\u5668\uFF0C\u9644\u5F00\u6E90 Remote APK\u3002",
    bentoModelTitle: "\u81EA\u5E26 Key \xB7 \u5B9E\u65F6\u6A21\u578B\u5E95\u4EF7\u699C",
    bentoModelDesc: "\u5B98\u65B9 Key \u4E0E\u672C\u5730 Ollama \u96F6\u62BD\u6210\uFF0C\u9644\u5B9E\u6D4B\u8DD1\u5206\u4E0E\u771F\u5B9E\u5E95\u4EF7\u5BF9\u6BD4\u3002",
    bentoOpenTitle: "\u514D\u767B\u5F55\u5F00\u6E90 \xB7 \u6C99\u7BB1\u62A4\u822A",
    bentoOpenDesc: "\u652F\u6301\u7EAF\u79BB\u7EBF\u8FD0\u884C\uFF0C\u9AD8\u5371\u547D\u4EE4\u6267\u884C\u524D\u62E6\u622A\uFF0C\u65E0\u4EBA\u503C\u5B88\u9501\u8FDB\u7CFB\u7EDF\u6C99\u7BB1\u3002",
    pillarsBadge: "CORE CAPABILITIES",
    pillarsTitle: "\u4E3A\u771F\u5B9E\u5DE5\u7A0B\u6253\u78E8\u7684\u516D\u4E2A\u7EC6\u8282",
    pillarsSub: "\u8F7B\u91CF\u3001\u9694\u79BB\u3001\u53EF\u63A7\u3001\u7701\u94B1\u2014\u2014\u6BCF\u4E00\u9879\u90FD\u80FD\u5728\u672C\u5730\u76F4\u63A5\u9A8C\u8BC1",
    p1Tag: "\u8F7B\u91CF\u5185\u6838",
    p1Title: "30 MB \u5185\u5B58\uFF0C0.2 \u79D2\u51B7\u542F\u52A8",
    p1Desc: "\u5185\u7F6E Go \u539F\u751F\u5F15\u64CE\u4E0E\u672C\u5730 SQLite\uFF0C\u5355\u5305\u5F00\u7BB1\u5373\u7528\uFF0C\u544A\u522B\u81C3\u80BF\u58F3\u5E94\u7528\uFF0C\u652F\u6301\u514D\u767B\u5F55\u7EAF\u79BB\u7EBF\u8FD0\u884C\u3002",
    p2Tag: "\u5E76\u884C\u8D5B\u9A6C",
    p2Title: "\u72EC\u7ACB Worktree + \u591A\u6A21\u578B\u540C\u9898\u7ADE\u6280",
    p2Desc: "\u6BCF\u4E2A\u4F1A\u8BDD\u72EC\u5360\u72EC\u7ACB\u5206\u652F\u4E92\u4E0D\u5E72\u6270\uFF1B\u8BA9 2\u20134 \u4E2A\u6A21\u578B\u540C\u9898\u4F5C\u7B54\uFF0C\u5BF9\u7167 Diff \u4E00\u952E\u62E9\u4F18\u5408\u5E76\u3002",
    p3Tag: "\u591A\u5F15\u64CE\u63A5\u529B",
    p3Title: "\u9650\u6D41\u968F\u65F6\u6362\u5F15\u64CE\uFF0C\u4E0D\u65AD\u4E0A\u4E0B\u6587",
    p3Desc: "\u540C\u4E00\u4F1A\u8BDD\u70ED\u5207\u5185\u7F6E\u5F15\u64CE\u4E0E\u4E3B\u6D41\u7F16\u7A0B CLI\uFF0C\u4E00\u952E\u5BFC\u5165\u5386\u53F2\u4F1A\u8BDD\u5E76\u6C89\u6DC0\u672C\u5730\u9879\u76EE\u8BB0\u5FC6\u3002",
    p4Tag: "\u8D70\u51FA\u804A\u5929\u6846",
    p4Title: "\u5185\u7F6E\u6D4F\u89C8\u5668\u3001\u7535\u8111\u63A7\u5236\u4E0E\u5B9A\u65F6\u4EFB\u52A1",
    p4Desc: "\u76F4\u63A5\u9A71\u52A8\u6301\u4E45\u5316 Chrome \u6216\u63A5\u7BA1\u5DF2\u767B\u5F55\u6807\u7B7E\u9875\uFF0C\u6309\u5355\u5E94\u7528\u6388\u6743\u63A7\u684C\u9762\u8F6F\u4EF6\u5E76\u81EA\u52A8\u8DD1\u5B9A\u65F6\u4EFB\u52A1\u3002",
    p5Tag: "\u7701\u94B1\u7A33\u5B9A",
    p5Title: "\u53CC\u6A21\u578B\u7701\u94B1\u3001\u4FDD\u7F13\u5B58\u3001\u672C\u5730\u96F6 502",
    p5Desc: "100% \u81EA\u5E26 Key \u6216\u672C\u5730 Ollama\uFF1B\u5F3A\u6A21\u578B\u89C4\u5212\u914D\u8F7B\u6A21\u578B\u6267\u884C\u538B\u4F4E\u8D26\u5355\uFF0C\u5F00\u4EE3\u7406\u81EA\u52A8\u7ED5\u8FC7\u56DE\u73AF\u3002",
    p6Tag: "\u5B89\u5168\u8FDC\u63A7",
    p6Title: "Seatbelt \u6C99\u7BB1 + \u624B\u673A\u7AEF E2EE \u5BA1\u6279",
    p6Desc: "\u5168\u5F15\u64CE\u62E6\u622A\u5220\u5E93\u3001\u63D0\u6743\u4E0E\u8BFB\u5BC6\u94A5\uFF1B\u65E0\u4EBA\u503C\u5B88\u9501\u8FDB\u64CD\u4F5C\u7CFB\u7EDF\u6C99\u7BB1\uFF0C\u5916\u51FA\u624B\u673A\u7AEF\u52A0\u5BC6\u6279\u547D\u4EE4\u3002",
    tabWorktree: "01 \xB7 \u5E76\u884C & \u8D5B\u9A6C",
    tabHandoff: "02 \xB7 \u591A CLI \u63A5\u529B",
    tabAutomation: "03 \xB7 \u6D4F\u89C8\u5668 & \u7535\u8111",
    tabSteer: "04 \xB7 Seatbelt \u6C99\u7BB1",
    tabMobile: "05 \xB7 E2EE \u624B\u673A\u8FDC\u63A7",
    faqBadge: "FAQ",
    faqTitle: "\u5E38\u89C1\u95EE\u9898",
    faqSub: "\u5173\u4E8E\u67B6\u6784\u3001\u9690\u79C1\u3001\u79BB\u7EBF\u4E0E\u6210\u672C\u7684\u76F4\u63A5\u56DE\u7B54",
    faq1Q: "\u9700\u8981\u989D\u5916\u5B89\u88C5 OpenCode \u6216\u5916\u90E8 CLI \u5417\uFF1F",
    faq1A: "\u4E0D\u9700\u8981\u3002Hoxi \u5185\u7F6E\u8FDB\u7A0B\u5185 Go \u539F\u751F\u5F15\u64CE\uFF0C\u586B\u597D API Key \u6216\u672C\u5730 Ollama \u5373\u53EF\u5199\u4EE3\u7801\uFF1B\u9700\u8981\u65F6\u4E5F\u53EF\u968F\u65F6\u5207\u6362\u6216\u63A5\u7BA1 Claude Code\u3001Codex\u3001Gemini CLI \u7B49\u5DE5\u5177\u3002",
    faq2Q: "\u548C Cursor / Claude Code \u76F8\u6BD4\uFF0C\u6838\u5FC3\u533A\u522B\u662F\u4EC0\u4E48\uFF1F",
    faq2A: "\u4F60\u53EF\u4EE5\u7EE7\u7EED\u7528\u539F\u6765\u7684\u7F16\u8F91\u5668\u548C Claude Code\u3002Hoxi \u628A\u591A\u4E2A\u4F1A\u8BDD\u3001\u72EC\u7ACB\u5DE5\u4F5C\u6811\u3001\u4EE3\u7801\u5BA1\u67E5\u548C\u5BA1\u6279\u653E\u5728\u4E00\u8D77\uFF0C\u8FD8\u80FD\u5728\u4E0D\u540C CLI \u4E4B\u95F4\u63A5\u529B\u3002",
    faq3Q: "\u9700\u8981\u6CE8\u518C\u5417\uFF1F\u53EF\u4EE5\u79BB\u7EBF\u4F7F\u7528\u5417\uFF1F",
    faq3A: "\u672C\u5730\u5F00\u53D1\u65E0\u9700\u6CE8\u518C\u3002\u63D0\u524D\u914D\u7F6E\u597D Ollama \u7B49\u672C\u5730\u6A21\u578B\u540E\uFF0C\u53EF\u4EE5\u79BB\u7EBF\u5DE5\u4F5C\u3002\u4E91\u7AEF\u6A21\u578B\u3001\u5728\u7EBF\u5DE5\u5177\u548C\u8DE8\u7F51\u8FDE\u63A5\u9700\u8981\u7F51\u7EDC\u3002",
    faq4Q: "\u4EE3\u7801\u4F1A\u53D1\u5230\u54EA\u91CC\uFF1F\u6267\u884C\u6743\u9650\u600E\u4E48\u63A7\u5236\uFF1F",
    faq4A: "\u5DE5\u4F5C\u533A\u4FDD\u5B58\u5728\u672C\u673A\u3002\u4F7F\u7528\u4E91\u7AEF\u6A21\u578B\u65F6\uFF0C\u63D0\u793A\u8BCD\u53CA\u76F8\u5173\u4EE3\u7801\u4E0A\u4E0B\u6587\u4F1A\u53D1\u5F80\u4F60\u9009\u62E9\u7684\u670D\u52A1\u5546\u6216\u7F51\u5173\u3002\u654F\u611F\u547D\u4EE4\u53D7\u672C\u673A\u5BA1\u6279\u7B56\u7565\u7EA6\u675F\uFF0C\u7CFB\u7EDF\u6C99\u7BB1\u7684\u53EF\u7528\u6027\u53D6\u51B3\u4E8E\u5E73\u53F0\u3002",
    faq5Q: "\u624B\u673A\u7AEF\u600E\u4E48\u8FDE\u7535\u8111\uFF1F\u6570\u636E\u4F1A\u7ECF\u8FC7\u7B2C\u4E09\u65B9\u670D\u52A1\u5668\u5417\uFF1F",
    faq5A: "\u5728\u684C\u9762\u7AEF\u53D1\u8D77\u914D\u5BF9\u3002\u624B\u673A\u53EF\u4EE5\u5C40\u57DF\u7F51\u76F4\u8FDE\uFF0C\u4E5F\u53EF\u4EE5\u901A\u8FC7\u914D\u7F6E\u7684\u96A7\u9053\u8FDE\u63A5\u3002\u542F\u7528\u7AEF\u5230\u7AEF\u52A0\u5BC6\u540E\uFF0C\u4E2D\u7EE7\u65E0\u6CD5\u8BFB\u53D6\u4E1A\u52A1\u6B63\u6587\uFF0C\u4F46\u4ECD\u53EF\u89C1\u65F6\u5E8F\u548C\u6D41\u91CF\u5927\u5C0F\u7B49\u5143\u6570\u636E\u3002",
    faq6Q: "\u8F6F\u4EF6\u600E\u4E48\u6536\u8D39\uFF1F\u8C03\u7528\u6A21\u578B\u6709\u62BD\u6210\u5417\uFF1F",
    faq6A: "\u684C\u9762\u7AEF\u548C CLI \u7684\u6838\u5FC3\u6309 Apache-2.0 \u5F00\u6E90\u3002\u81EA\u5E26 Key \u76F4\u8FDE\u65F6\u7531\u6A21\u578B\u670D\u52A1\u5546\u8BA1\u8D39\uFF0CHoxi \u4E0D\u52A0\u4EF7\u3002\u53EF\u9009\u6269\u5C55\u548C\u5728\u7EBF\u670D\u52A1\u53EF\u80FD\u5355\u72EC\u6536\u8D39\u3002"
  },
  download: {
    heroEyebrow: "HOXI DESKTOP \xB7 GO + WAILS \u539F\u751F\u5F15\u64CE",
    title: "\u4E0B\u8F7D Hoxi \u5BA2\u6237\u7AEF",
    subtitle: "\u5185\u7F6E Go \u539F\u751F\u5F15\u64CE\uFF0C\u5355\u5305\u514D\u767B\u5F55\u5F00\u7BB1\u5373\u7528\u3002\u5B89\u88C5\u5305\u3001\u4E00\u952E\u811A\u672C\u4E0E SHA-256 \u6821\u9A8C\u503C\u5B9E\u65F6\u540C\u6B65\u3002",
    seoTitle: "\u4E0B\u8F7D Hoxi \u2014 macOS\u3001Windows\u3001Linux\u3001iOS \u548C Android",
    seoDescription: "\u4E0B\u8F7D\u9002\u7528\u4E8E macOS\u3001Windows \u548C Linux \u7684 Hoxi \u684C\u9762\u7AEF\uFF0C\u67E5\u770B CLI \u5B89\u88C5\u547D\u4EE4\u3001SHA-256 \u6821\u9A8C\u503C\u548C\u7248\u672C\u8BB0\u5F55\u3002\u53E6\u63D0\u4F9B iOS \u548C Android \u624B\u673A\u7AEF\u53CA\u914D\u5BF9\u8BF4\u660E\u3002",
    latestLine: "\u5F53\u524D\u6700\u65B0\u7248\u672C v{version} \xB7 \u53D1\u5E03\u4E8E {date}",
    latestBadge: "\u6700\u65B0",
    currentDevice: "\u5F53\u524D\u8BBE\u5907",
    detectedDevice: "\u5DF2\u8BC6\u522B\u5F53\u524D\u7CFB\u7EDF",
    versionLabel: "\u7248\u672C",
    releasedLabel: "\u53D1\u5E03\u4E8E",
    sizeLabel: "\u4F53\u79EF",
    minSystem: "\u8981\u6C42 macOS {version} \u53CA\u4EE5\u4E0A",
    archMac: "Apple Silicon (arm64, macOS 13+) \xB7 .dmg",
    archMacX64: "Intel (x64, macOS 13+) \xB7 .dmg",
    archWindows: "Windows 10/11 (x64) \xB7 setup.exe / .zip",
    archWindowsArm64: "Windows 11 (ARM64) \xB7 setup.exe / .zip",
    archLinux: "x64 \xB7 \u684C\u9762\u7AEF / \u65E0\u5934\u5BBF\u4E3B (.tar.gz)",
    assetMacArm64: "macOS (Apple Silicon)",
    assetMacX64: "macOS (Intel x64)",
    assetWindowsX64: "Windows (x64)",
    assetWindowsArm64: "Windows (ARM64)",
    assetLinuxX64: "Linux (x64)",
    allPackagesTitle: "\u5168\u90E8\u684C\u9762\u7AEF\u5B89\u88C5\u5305",
    allPackagesSub: "\u5B98\u65B9\u76F4\u94FE",
    shaCopied: "\u5DF2\u590D\u5236",
    altMirror: "\u5907\u7528\u955C\u50CF",
    browseReleases: "\u524D\u5F80 Releases \u5217\u8868",
    githubAllReleases: "\u5168\u90E8 GitHub Releases",
    checksumNote: "\u5B89\u88C5\u5305\u4F53\u79EF\u4E0E SHA-256 \u5B9E\u65F6\u540C\u6B65\u81EA\u53D1\u5E03\u7CFB\u7EDF\uFF0C\u4E0B\u8F7D\u540E\u53EF\u76F4\u63A5\u6838\u5BF9\u3002",
    cliTitle: "\u4E00\u884C\u547D\u4EE4\u5B89\u88C5",
    cliSubtitle: "\u81EA\u52A8\u6821\u9A8C SHA-256\uFF0C\u5B89\u88C5\u5E94\u7528\u5E76\u5C06 hoxi \u52A0\u5165\u7EC8\u7AEF PATH\u3002",
    cliUnixLabel: "macOS / Linux",
    cliWindowsLabel: "Windows PowerShell",
    cliCopy: "\u590D\u5236",
    cliCopied: "\u5DF2\u590D\u5236",
    cliNote: "\u652F\u6301\u6307\u5B9A\u7248\u672C\u3001\u81EA\u5B9A\u4E49\u955C\u50CF\u4E0E\u5E72\u51C0\u5378\u8F7D\uFF0C\u5B8C\u6574\u811A\u672C\u516C\u5F00\u5728 GitHub \u4ED3\u5E93 scripts/ \u76EE\u5F55\u3002",
    desktopSectionTitle: "Hoxi Desktop \xB7 \u684C\u9762\u5DE5\u4F5C\u53F0",
    mobileBadge: "MOBILE \xB7 E2EE \u8FDC\u63A7",
    mobileTitle: "\u4E0B\u8F7D Hoxi \u624B\u673A\u7AEF",
    mobileSubtitle: "\u4E0E\u7535\u8111\u914D\u5BF9\u540E\uFF0C\u7528\u624B\u673A\u67E5\u770B\u8FDB\u5EA6\u3001\u68C0\u67E5\u4EE3\u7801\u5DEE\u5F02\u548C\u5BA1\u6279\u64CD\u4F5C\u3002\u652F\u6301\u5C40\u57DF\u7F51\u548C\u52A0\u5BC6\u96A7\u9053\u8FDE\u63A5\u3002",
    mobileIosTitle: "Hoxi iOS \u7248 (iPhone)",
    mobileIosArch: "\u5BA1\u6279\u901A\u77E5\u4EC5\u663E\u793A\u6570\u91CF\uFF0C\u652F\u6301\u8BED\u97F3\u8F93\u5165",
    mobileIosIpa: "IPA \u6587\u4EF6\u9700\u8981\u6709\u6548\u7B7E\u540D\uFF0C\u65E0\u6CD5\u5728 Safari \u4E2D\u76F4\u63A5\u5B89\u88C5",
    mobileAndroidTitle: "Hoxi Android \u7248",
    mobileAndroidArch: "APK \u76F4\u88C5 \xB7 \u5C40\u57DF\u7F51\u4F18\u5148\u4E0E\u96A7\u9053\u81EA\u52A8\u5207\u6362",
    mobileStatusBadge: "\u6682\u65E0\u4E0B\u8F7D",
    mobileRemoteBadge: "\u5F00\u6E90\u5F52\u6863",
    mobileRemoteTitle: "\u4ECE Hoxi Remote \u8FC1\u79FB",
    mobileRemoteDesc: "\u65E7\u7248 Hoxi Remote \u5DF2\u505C\u6B62\u7EF4\u62A4\u3002\u8BF7\u5728\u684C\u9762\u7AEF\u64A4\u9500\u65E7\u914D\u5BF9\uFF0C\u5355\u72EC\u5B89\u88C5\u4E0A\u65B9\u7684 Hoxi \u624B\u673A\u7AEF\u5E76\u91CD\u65B0\u914D\u5BF9\u3002",
    mobileRemoteCta: "\u67E5\u770B\u5F52\u6863\u6E90\u7801",
    mobileF1Title: "\u626B\u7801\u914D\u5BF9 \xB7 \u7AEF\u5230\u7AEF\u52A0\u5BC6",
    mobileF1Desc: "\u5728\u684C\u9762\u7AEF\u53D1\u8D77\u914D\u5BF9\uFF0C\u53EF\u901A\u8FC7\u5C40\u57DF\u7F51\u6216\u914D\u7F6E\u597D\u7684\u96A7\u9053\u8FDE\u63A5\u3002",
    mobileF2Title: "\u4EC5\u8BA1\u6570\u5BA1\u6279\u63A8\u9001",
    mobileF2Desc: "Agent \u89E6\u53D1\u62E6\u622A\u65F6\u4EC5\u63A8\u9001\u5F85\u5904\u7406\u6570\u91CF\uFF0C\u7EDD\u4E0D\u4E0A\u4F20\u4EE3\u7801\u6216\u547D\u4EE4\u6B63\u6587\uFF0C\u6253\u5F00 App \u5373\u53EF\u786E\u8BA4\u3002",
    mobileF3Title: "\u7F16\u7801\u6D41 + Diff \u5BA1\u9605",
    mobileF3Desc: "\u5728\u624B\u673A\u4E0A\u8DDF\u8FDB\u5F00\u53D1\u8FDB\u5EA6\uFF0C\u5BA1\u67E5\u5DE5\u4F5C\u6811\u4E2D\u7684\u4EE3\u7801\u53D8\u66F4\u3002",
    mobileNotifyBtn: "\u54A8\u8BE2\u83B7\u53D6\u65B9\u5F0F",
    historyTitle: "\u7248\u672C\u5386\u53F2",
    historySub: "\u6309\u8BED\u8A00\u5B9E\u65F6\u540C\u6B65\u5404\u7248\u672C\u66F4\u65B0\u8BF4\u660E\u4E0E\u5B98\u65B9\u5B89\u88C5\u5305\u3002",
    upgradeNotesLabel: "\u5347\u7EA7\u63D0\u793A",
    showAllReleases: "\u67E5\u770B\u5168\u90E8 {count} \u4E2A\u7248\u672C",
    showFewerReleases: "\u6536\u8D77\u65E9\u671F\u7248\u672C",
    historyNoNotes: "\u8BE5\u7248\u672C\u672A\u9644\u66F4\u65B0\u8BF4\u660E\u3002",
    historyEmpty: "\u6682\u65E0\u53D1\u5E03\u8BB0\u5F55\u3002",
    allVersions: "\u5168\u90E8\u7248\u672C\u4E0E\u79FB\u52A8\u7AEF"
  },
  soloPage: {
    badge: "\u4E00\u4EBA\u516C\u53F8 \xB7 \u6D4B\u8BC4\u3001\u9009\u578B\u4E0E\u5B9E\u6218",
    titleLine1: "\u7528 AI \u6B66\u88C5\u81EA\u5DF1\uFF0C",
    titleLine2: "\u6D3B\u6210\u4E00\u652F\u961F\u4F0D",
    subtitle: "\u4E94\u7EF4\u80FD\u529B\u6D4B\u8BC4\u3001\u771F\u5B9E\u6A21\u578B\u5E95\u4EF7\u8D26\u672C\u3001\u72EC\u7ACB\u5F00\u53D1\u5DE5\u5177\u7BB1\u4E0E\u53EF\u590D\u7528\u7684\u5B9E\u6218\u590D\u76D8",
    endorsement: "\u4E00\u4EBA\u516C\u53F8\u5B9E\u6218\u8BB0\u5F55 \xB7 \u81F4\u656C\u6BCF\u4E00\u4F4D\u72EC\u7ACB\u5F00\u53D1\u8005",
    seoTitle: "\u4E00\u4EBA\u516C\u53F8\u5B9E\u6218\u4E2D\u5FC3 \u2014 AI \u80FD\u529B\u6D4B\u8BC4\u4E0E\u7B97\u529B\u964D\u672C\u6307\u5357 | Hoxi",
    seoDescription: "\u4E13\u4E3A\u72EC\u7ACB\u5F00\u53D1\u8005\u4E0E\u4E00\u4EBA\u516C\u53F8\u6253\u9020\u7684\u4E94\u7EF4\u80FD\u529B\u6D4B\u8BC4\u3001\u5927\u6A21\u578B\u80FD\u529B\u4E0E\u4EF7\u683C\u5BF9\u6BD4\u3001\u5B9E\u6218\u9879\u76EE\u62C6\u89E3\u4E0E\u5168\u6808\u51FA\u6D77\u5DE5\u5177\u7BB1"
  },
  homeSidebar: {
    authorAvatar: "H",
    authorName: "\u6211\u662F\u53EF\u4E50 (Coller)",
    authorInitial: "C",
    authorRole: "Hoxi \u7AD9\u957F",
    communityBtn: "\u8054\u7CFB\u4E0E\u4EA4\u6D41",
    aboutMe: "\u5173\u4E8E\u6211",
    projectsTitle: "\u6211\u5728\u505A\u7684\u9879\u76EE",
    projectsAll: "\u5168\u90E8\u9879\u76EE",
    dataTitle: "\u6570\u636E",
    dataSummary: "\u5DF2\u6536\u5F55 {models} \u4E2A\u6A21\u578B \xB7 {vendors} \u5BB6\u5382\u5546",
    blogTitle: "\u5B9E\u6218\u535A\u5BA2",
    blogAll: "\u5168\u90E8\u6587\u7AE0"
  },
  homeReadiness: {
    badge: "\u80FD\u529B\u6D4B\u8BC4",
    title: "\u505A\u4E00\u4EBA\u516C\u53F8\uFF0C\u4F60\u8FD8\u5DEE\u54EA\u4E00\u5757\uFF1F",
    subtitle: "12 \u9053\u60C5\u666F\u9898\uFF0C\u770B\u4F60\u5728\u9A8C\u8BC1\u3001\u4EA4\u4ED8\u3001\u5206\u53D1\u3001\u6210\u672C\u548C\u5FC3\u6001\u4E0A\u7684\u77ED\u677F",
    roleLabel: "\u6309\u5C97\u4F4D\u51FA\u9898\uFF1A",
    roleEng: "\u5DE5\u7A0B\u5E08",
    rolePm: "\u4EA7\u54C1\u7ECF\u7406",
    roleDesign: "\u8BBE\u8BA1\u5E08",
    roleGrowth: "\u8FD0\u8425\u589E\u957F",
    roleTrade: "\u5916\u8D38 / \u8DE8\u5883",
    startBtn: "\u5F00\u59CB\u6D4B\u8BC4",
    durationNote: "\u514D\u767B\u5F55 \xB7 \u7EA6 3 \u5206\u949F",
    dimTitle: "\u4E94\u4E2A\u7EF4\u5EA6",
    dimSample: "\u793A\u4F8B",
    dimCta: "\u770B\u770B\u6BCF\u4E2A\u7EF4\u5EA6\u6D4B\u4EC0\u4E48 \u2192",
    dim1Name: "\u5546\u4E1A\u4E0E\u9A8C\u8BC1\u55C5\u89C9",
    dim1Focus: "MVP\u6536\u8D39\u9A8C\u8BC1",
    dim2Name: "\u5168\u6808 AI \u4EA4\u4ED8\u529B",
    dim2Focus: "\u7AEF\u5230\u7AEF\u4EA4\u4ED8",
    dim3Name: "\u6D41\u91CF\u4E0E\u5206\u53D1\u529B",
    dim3Focus: "\u51B7\u542F\u52A8\u5206\u53D1",
    dim4Name: "\u6210\u672C\u6838\u7B97\u4E0E\u6760\u6746",
    dim4Focus: "\u7B97\u529B\u6210\u672C\u6838\u7B97",
    dim5Name: "\u5FC3\u667A\u8DD1\u9053\u4E0E\u97E7\u6027",
    dim5Focus: "\u6297\u632B\u4E0E\u6B62\u635F"
  },
  homeSavings: {
    title: "\u6A21\u578B\u80FD\u529B\u4E0E\u4EF7\u683C\u5BF9\u6BD4",
    subtitle: "\u4E3B\u6D41\u5927\u6A21\u578B\u80FD\u529B\u8BC4\u5206\u3001\u5B98\u65B9\u5E95\u4EF7\u4E0E\u6027\u4EF7\u6BD4\u5BF9\u6BD4",
    viewAll: "\u67E5\u770B\u5168\u90E8\u6A21\u578B",
    dataGlance: "\u5B9E\u6D4B\u6570\u636E\u4E00\u89C8",
    tabGateways: "\u4E2D\u8F6C\u7AD9",
    tabModels: "\u6A21\u578B",
    tabPlans: "\u7F16\u7A0B\u5957\u9910",
    colGateway: "\u4E2D\u8F6C\u7AD9",
    colLatency: "\u5EF6\u8FDF",
    colUptime: "\u5728\u7EBF\u7387",
    colPrice: "\u53C2\u8003\u5355\u4EF7",
    colAction: "\u64CD\u4F5C",
    colModel: "\u6A21\u578B",
    colScenes: "\u6807\u7B7E / \u573A\u666F",
    colScore: "\u7EFC\u5408\u5206",
    colBlended: "\u6DF7\u5408\u5355\u4EF7",
    configureBtn: "\u8BE6\u60C5\u4E0E\u914D\u7F6E",
    detailsLink: "\u8BE6\u60C5 \u2192",
    quotaLink: "\u67E5\u770B\u989D\u5EA6 \u2192",
    overallPrefix: "\u7EFC\u5408"
  },
  homeTools: {
    title: "\u5168\u6808\u5DE5\u5177\u7BB1",
    viewAll: "\u5168\u90E8 {count} \u4E2A",
    freeStart: "\u514D\u8D39\u8D77\u6B65",
    visitSite: "\u5B98\u7F51"
  },
  authDesktop: {
    title: "\u6388\u6743\u767B\u5F55 Hoxi \u684C\u9762\u5BA2\u6237\u7AEF",
    invalidState: "\u65E0\u6548\u7684\u6388\u6743\u94FE\u63A5\uFF08\u7F3A\u5C11\u6216\u683C\u5F0F\u9519\u8BEF\u7684 state \u53C2\u6570\uFF09\u3002\u8BF7\u5728 Hoxi \u5BA2\u6237\u7AEF\u91CD\u65B0\u53D1\u8D77\u6388\u6743",
    cancelled: "\u5DF2\u53D6\u6D88\u6388\u6743\u3002\u60A8\u53EF\u4EE5\u76F4\u63A5\u5173\u95ED\u6B64\u6807\u7B7E\u9875\u5E76\u8FD4\u56DE Hoxi \u5BA2\u6237\u7AEF",
    checkingSession: "\u6B63\u5728\u9A8C\u8BC1\u5B98\u7F51\u767B\u5F55\u72B6\u6001...",
    redirectingLogin: "\u672A\u68C0\u6D4B\u5230\u767B\u5F55\u72B6\u6001\uFF0C\u6B63\u5728\u524D\u5F80\u767B\u5F55\u9875\u9762...",
    subtitle: "Hoxi \u684C\u9762\u7AEF\u6B63\u5728\u7533\u8BF7\u4E0E\u5F53\u524D\u8D26\u53F7\u5EFA\u7ACB\u8FDE\u63A5\u5E76\u540C\u6B65\u5F00\u53D1\u6743\u9650",
    accountLabel: "\u6388\u6743\u767B\u5F55\u8D26\u53F7",
    activeBadge: "Active",
    perm1: "\u540C\u6B65\u60A8\u7684 Hoxi \u8D26\u53F7\u8EAB\u4EFD\u3001\u8FDE\u63A5\u914D\u7F6E\u4E0E\u4F1A\u5458\u79EF\u5206",
    perm2: "\u83B7\u53D6\u6700\u65B0\u7248\u672C\u5728\u7EBF\u66F4\u65B0\u4E0E\u591A\u5E73\u53F0\u955C\u50CF",
    singleDeviceNote: "\u63D0\u793A\uFF1A\u5B8C\u6210\u6388\u6743\u540E\u5C06\u4E3A\u672C\u53F0\u8BBE\u5907\u7B7E\u53D1\u72EC\u5360\u51ED\u8BC1\u3002\u5982\u5728\u5176\u4ED6\u8BBE\u5907\u4E0A\u5DF2\u6709\u6D3B\u8DC3\u767B\u5F55\uFF0C\u65E7\u51ED\u8BC1\u5C06\u81EA\u52A8\u5931\u6548",
    submitting: "\u6B63\u5728\u6388\u6743...",
    confirmBtn: "\u786E\u8BA4\u6388\u6743",
    cancelBtn: "\u53D6\u6D88",
    doneTitle: "\u6388\u6743\u6210\u529F",
    doneDesc: "\u51ED\u8BC1\u5DF2\u6210\u529F\u7B7E\u53D1\uFF0C\u6B63\u5728\u5C1D\u8BD5\u81EA\u52A8\u5524\u9192 Hoxi \u684C\u9762\u5BA2\u6237\u7AEF...",
    openAppBtn: "\u7ACB\u5373\u5524\u9192 Hoxi \u5BA2\u6237\u7AEF",
    closePageHint: "\u5BA2\u6237\u7AEF\u82E5\u5DF2\u81EA\u52A8\u5B8C\u6210\u767B\u5F55\uFF0C\u60A8\u53EF\u76F4\u63A5\u5173\u95ED\u6B64\u9875\u9762"
  },
  auth: {
    loginTitle: "\u767B\u5F55 Hoxi",
    loginSubtitle: "\u4F7F\u7528\u5F00\u53D1\u8005\u8D26\u53F7\u767B\u5F55\uFF0C\u540C\u6B65 Hoxi \u684C\u9762\u5DE5\u4F5C\u53F0\u4E0E\u4E91\u7AEF\u80FD\u529B",
    registerTitle: "\u521B\u5EFA Hoxi \u8D26\u53F7",
    registerSubtitle: "\u6CE8\u518C\u5373\u53EF\u6388\u6743\u767B\u5F55 Hoxi \u684C\u9762\u5BA2\u6237\u7AEF\u5E76\u5F00\u542F\u667A\u80FD\u4F53\u5DE5\u7A0B\u4F53\u9A8C",
    desktopRedirectHint: "\u767B\u5F55\u6210\u529F\u540E\u5C06\u81EA\u52A8\u8FD4\u56DE Hoxi \u684C\u9762\u7AEF\u5B8C\u6210\u8BBE\u5907\u6388\u6743",
    continueWithGithub: "\u4F7F\u7528 GitHub \u7EE7\u7EED",
    continueWithGoogle: "\u4F7F\u7528 Google \u7EE7\u7EED",
    orWithEmail: "\u6216\u4F7F\u7528\u90AE\u7BB1\u8D26\u53F7",
    orWithAccount: "\u6216\u4F7F\u7528\u8D26\u53F7\u5BC6\u7801",
    identifier: "\u90AE\u7BB1\u6216\u7528\u6237\u540D",
    identifierPlaceholder: "\u8F93\u5165\u90AE\u7BB1\u6216\u7528\u6237\u540D",
    username: "\u7528\u6237\u540D\uFF08\u9009\u586B\uFF0C\u7528\u4E8E\u767B\u5F55\u4E0E\u534F\u4F5C\u57DF\u540D\uFF09",
    usernamePlaceholder: "\u4F8B\u5982 coller",
    usernameHint: "3\u201332 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5355\u4E2A\u8FDE\u5B57\u7B26\uFF1B\u8BBE\u7F6E\u540E\u53EF\u7528\u4E8E\u767B\u5F55\u5E76\u81EA\u52A8\u7ED1\u5B9A\u4E3A {host}",
    nickname: "\u6635\u79F0\uFF08\u9009\u586B\uFF09",
    nicknamePlaceholder: "\u4F60\u7684\u5F00\u53D1\u8005\u79F0\u547C",
    email: "\u7535\u5B50\u90AE\u7BB1",
    emailPlaceholder: "\u8F93\u5165\u5E38\u7528\u90AE\u7BB1\u5730\u5740",
    password: "\u5BC6\u7801",
    passwordPlaceholder: "\u8F93\u5165\u767B\u5F55\u5BC6\u7801",
    signIn: "\u767B\u5F55",
    signingIn: "\u6B63\u5728\u767B\u5F55...",
    createAccount: "\u6CE8\u518C\u8D26\u53F7",
    creatingAccount: "\u6B63\u5728\u6CE8\u518C...",
    noAccount: "\u8FD8\u6CA1\u6709\u8D26\u53F7\uFF1F",
    alreadyHaveAccount: "\u5DF2\u6709\u8D26\u53F7\uFF1F",
    loginFailed: "\u767B\u5F55\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u90AE\u7BB1\u6216\u5BC6\u7801\u662F\u5426\u6B63\u786E",
    registerFailed: "\u6CE8\u518C\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u586B\u5199\u4FE1\u606F\u540E\u91CD\u8BD5",
    oauthGithubFailed: "GitHub \u6388\u6743\u767B\u5F55\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u6216\u4F7F\u7528\u90AE\u7BB1\u767B\u5F55",
    oauthGoogleFailed: "Google \u6388\u6743\u767B\u5F55\u672A\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u6216\u4F7F\u7528\u90AE\u7BB1\u767B\u5F55",
    oauthEmailUnverified: "\u7B2C\u4E09\u65B9\u8D26\u53F7\u90AE\u7BB1\u672A\u9A8C\u8BC1\uFF0C\u8BF7\u5148\u9A8C\u8BC1\u90AE\u7BB1\u6216\u76F4\u63A5\u4F7F\u7528\u90AE\u7BB1\u5BC6\u7801\u767B\u5F55",
    agreePrefix: "\u6211\u5DF2\u5E74\u6EE1 16 \u5468\u5C81\uFF0C\u9605\u8BFB\u5E76\u540C\u610F",
    agreeAnd: "\u4E0E",
    agreeRequired: "\u8BF7\u5148\u9605\u8BFB\u5E76\u52FE\u9009\u540C\u610F\u300A\u670D\u52A1\u6761\u6B3E\u300B\u4E0E\u300A\u9690\u79C1\u653F\u7B56\u300B",
    loginLegalPrefix: "\u767B\u5F55\u5373\u8868\u793A\u60A8\u5DF2\u9605\u8BFB\u5E76\u540C\u610F"
  },
  authMobile: {
    invalidState: "\u65E0\u6548\u7684\u767B\u5F55\u94FE\u63A5",
    invalidStateHint: "\u8BF7\u5728 Hoxi \u624B\u673A\u7AEF\u91CD\u65B0\u53D1\u8D77\u767B\u5F55",
    exchanging: "\u6B63\u5728\u628A\u767B\u5F55\u72B6\u6001\u4EA4\u7ED9\u624B\u673A\u2026",
    readyTitle: "\u767B\u5F55\u72B6\u6001\u5DF2\u5C31\u7EEA",
    readyDesc: "\u5F53\u524D\u8D26\u53F7\uFF1A{account}\u3002\u8BF7\u8FD4\u56DE Hoxi \u624B\u673A\u7AEF\u7EE7\u7EED\u64CD\u4F5C",
    openAppBtn: "\u6253\u5F00 Hoxi",
    closeHint: "\u5982\u679C\u6CA1\u6709\u81EA\u52A8\u8DF3\u8F6C\uFF0C\u8BF7\u70B9\u51FB\u4E0A\u9762\u7684\u6309\u94AE\uFF1B\u5B8C\u6210\u540E\u53EF\u5173\u95ED\u6B64\u9875\u9762",
    failedTitle: "\u767B\u5F55\u672A\u5B8C\u6210",
    retryBtn: "\u91CD\u8BD5"
  },
  site: {
    name: "Hoxi"
  },
  member: {
    shell: {
      eyebrow: "Hoxi Member Center",
      title: "\u4F1A\u5458\u4E2D\u5FC3",
      subtitle: "\u7BA1\u7406\u60A8\u7684\u7B7E\u5230\u79EF\u5206\u3001\u7B97\u529B\u989D\u5EA6\u3001API \u5BC6\u94A5\u4E0E\u8C03\u7528\u660E\u7EC6",
      navEntry: "\u4F1A\u5458\u4E2D\u5FC3",
      mainNavigation: "\u4F1A\u5458\u5BFC\u822A",
      exploreModels: "\u6D4F\u89C8\u6A21\u578B\u80FD\u529B\u699C",
      guest: "Hoxi \u5F00\u53D1\u8005",
      rateTitle: "\u79EF\u5206\u7ED3\u7B97\u53E3\u5F84",
      rateHint: "\u79EF\u5206\u76F4\u63A5\u843D\u5165 \u94B1\u5305 points \u6C60\uFF0C\u8C03\u7528\u6A21\u578B\u65F6\u6309\u771F\u5B9E Token \u6D88\u8017\u81EA\u52A8\u62B5\u6263\u3002"
    },
    nav: {
      dashboard: "\u6982\u89C8",
      rewards: "\u6BCF\u65E5\u7B7E\u5230\u4E0E\u79EF\u5206",
      models: "\u53EF\u8C03\u7528\u6A21\u578B",
      keys: "API \u5BC6\u94A5",
      billing: "\u79EF\u5206\u4E0E\u8C03\u7528\u660E\u7EC6",
      tickets: "\u6211\u7684\u54A8\u8BE2\u4E0E\u5DE5\u5355",
      account: "\u8D26\u53F7\u8BBE\u7F6E"
    },
    common: {
      pointsUnit: "\u79EF\u5206",
      loading: "\u6B63\u5728\u52A0\u8F7D...",
      retry: "\u91CD\u8BD5",
      actionFailed: "\u64CD\u4F5C\u672A\u6210\u529F\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
      gatewayUnavailable: "\u7B97\u529B\u7F51\u5173\u6682\u672A\u8FDE\u63A5\u6216\u4E0D\u53EF\u8FBE\uFF0C\u5B9E\u65F6\u4F59\u989D\u4E0E\u5BC6\u94A5\u5217\u8868\u6682\u4E0D\u53EF\u7528\u3002",
      verifyEmailHint: "\u60A8\u7684\u8D26\u53F7\u90AE\u7BB1\u5C1A\u672A\u5B8C\u6210\u9A8C\u8BC1\uFF0C\u5B8C\u6210\u9A8C\u8BC1\u540E\u5373\u53EF\u7B7E\u5230\u9886\u53D6\u79EF\u5206\u5956\u52B1\u3002",
      goVerify: "\u53BB\u9A8C\u8BC1"
    },
    dashboard: {
      title: "\u4F1A\u5458\u6982\u89C8",
      subtitle: "\u5B9E\u65F6\u67E5\u770B\u60A8\u7684 \u7B97\u529B\u79EF\u5206\u4F59\u989D\u3001\u4ECA\u65E5\u7B7E\u5230\u8FDB\u5EA6\u4E0E\u8FD1\u671F\u6A21\u578B\u8C03\u7528\u7EDF\u8BA1",
      hello: "\u60A8\u597D\uFF0C{name}",
      activeDays: "\u6D3B\u8DC3\u4E0E\u7B7E\u5230\u70ED\u529B\u56FE\uFF08\u8FD1 52 \u5468\uFF09",
      less: "\u5C11",
      more: "\u591A",
      tokenUsage: "Token \u6D88\u8017\u603B\u91CF",
      input: "\u8F93\u5165 Tokens",
      output: "\u8F93\u51FA Tokens",
      chatCount: "\u8C03\u7528\u603B\u6B21\u6570",
      availablePoints: "\u53EF\u7528\u79EF\u5206",
      todayCheckin: "\u4ECA\u65E5\u7B7E\u5230",
      earnedPoints: "\u7D2F\u8BA1\u83B7\u5F97\u79EF\u5206",
      spentPoints: "\u7D2F\u8BA1\u6D88\u8017\u79EF\u5206",
      pendingPoints: "\u53D1\u653E\u4E2D",
      allDelivered: "\u5DF2\u5168\u90E8\u5B9E\u65F6\u5165\u8D26",
      consumptionOrder: "\u79EF\u5206\u7ED3\u7B97\u94FE\u8DEF",
      viewBilling: "\u67E5\u770B\u79EF\u5206\u660E\u7EC6",
      viewAll: "\u67E5\u770B\u5168\u90E8",
      manage: "\u7BA1\u7406",
      recentTransactions: "\u8FD1\u671F\u79EF\u5206\u5165\u8D26\u4E0E\u6D88\u8D39\u6D41\u6C34",
      noRecentTransactions: "\u6682\u65E0\u79EF\u5206\u5165\u8D26\u6216\u8C03\u7528\u8BB0\u5F55",
      usageTitle: "\u6A21\u578B\u8C03\u7528\u7EDF\u8BA1",
      usageSubtitle: "\u7EDF\u8BA1\u5468\u671F\u5185\u901A\u8FC7\u60A8\u7684 Hoxi API \u5BC6\u94A5\u53D1\u8D77\u7684\u771F\u5B9E\u8C03\u7528\u6C47\u603B",
      requestsCount: "\u8C03\u7528\u6B21\u6570",
      tokensCount: "\u603B Token \u6570",
      rangePointsSpent: "\u5468\u671F\u6D88\u8017\u79EF\u5206",
      modelBreakdown: "\u6309\u6A21\u578B\u5206\u5E03",
      noUsageYet: "\u6682\u65E0\u6A21\u578B\u8C03\u7528\u8BB0\u5F55\uFF0C\u521B\u5EFA API \u5BC6\u94A5\u540E\u5373\u53EF\u5728 Hoxi \u5BA2\u6237\u7AEF\u6216\u4EFB\u610F OpenAI \u517C\u5BB9\u5DE5\u5177\u4E2D\u8C03\u7528\u3002",
      quickBindTitle: "\u5728 Hoxi \u5BA2\u6237\u7AEF\u4E2D\u7ED1\u5B9A\u4F7F\u7528",
      quickBindDesc: "\u5728 Hoxi \u684C\u9762\u7AEF\u6216\u624B\u673A\u7AEF\u76F4\u63A5\u767B\u5F55\u60A8\u7684 Hoxi \u8D26\u53F7\uFF0C\u5373\u53EF\u81EA\u52A8\u540C\u6B65\u6388\u6743\u72B6\u6001\u3001\u53EF\u7528\u6A21\u578B\u4E0E\u4F1A\u5458\u79EF\u5206\uFF0C\u65E0\u9700\u624B\u52A8\u586B\u5199\u5730\u5740\u3002"
    },
    rewards: {
      title: "\u6BCF\u65E5\u7B7E\u5230\u4E0E\u79EF\u5206",
      subtitle: "\u6BCF\u65E5\u7B7E\u5230\u83B7\u53D6\u771F\u5B9E\u7B97\u529B\u79EF\u5206\uFF0C\u8FDE\u7EED\u7B7E\u5230\u89E3\u9501\u9636\u68AF\u5956\u52B1",
      daysStreak: "\u5929\u8FDE\u7B7E",
      maxStreak: "\u6700\u9AD8\u8FDE\u7B7E",
      todayReward: "\u4ECA\u65E5\u5956\u52B1",
      tomorrowReward: "\u660E\u65E5\u9884\u8BA1",
      checkInNow: "\u7ACB\u5373\u7B7E\u5230\u9886\u79EF\u5206",
      checkInStreakOnly: "\u4ECA\u65E5\u7B7E\u5230\uFF08\u7EF4\u6301\u8FDE\u7B7E\uFF09",
      checkedIn: "\u4ECA\u65E5\u5DF2\u7B7E\u5230",
      deliveryStatus: "\u5165\u8D26\u72B6\u6001",
      statusSucceeded: "\u5DF2\u5165\u8D26",
      statusPending: "\u6B63\u5728\u5165\u8D26",
      statusBlocked: "\u5F85\u7BA1\u7406\u5458\u6838\u5BF9",
      statusCapped: "\u5DF2\u8FBE\u5F53\u6708\u4E0A\u9650\uFF08\u4EC5\u8BB0\u5F55\u7B7E\u5230\uFF09",
      statusCappedShort: "\u5DF2\u8FBE\u4E0A\u9650",
      capNoticeUser: "\u60A8\u672C\u6708\u7B7E\u5230\u79EF\u5206\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u4ECD\u53EF\u6BCF\u65E5\u7B7E\u5230\u4FDD\u6301\u8FDE\u7EED\u8BB0\u5F55\uFF0C\u4E0B\u6708\u81EA\u52A8\u6062\u590D\u79EF\u5206\u5956\u52B1\u3002",
      capNoticeGlobal: "\u5F53\u6708\u7AD9\u70B9\u6D3B\u52A8\u79EF\u5206\u989D\u5EA6\u5DF2\u9886\u5B8C\uFF0C\u60A8\u4ECD\u53EF\u6BCF\u65E5\u7B7E\u5230\u4FDD\u6301\u8FDE\u7EED\u8BB0\u5F55\uFF0C\u4E0B\u6708\u81EA\u52A8\u6062\u590D\u79EF\u5206\u5956\u52B1\u3002",
      capNoticePartialUser: "\u5DF2\u6309\u60A8\u5F53\u6708\u5269\u4F59\u989D\u5EA6\u53D1\u653E\u672C\u6B21\u79EF\u5206\uFF0C\u672C\u6708\u7B7E\u5230\u79EF\u5206\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u540E\u7EED\u7B7E\u5230\u5C06\u7EE7\u7EED\u8BB0\u5F55\u8FDE\u7B7E\u3002",
      capNoticePartialGlobal: "\u5DF2\u6309\u5F53\u6708\u7AD9\u70B9\u5269\u4F59\u989D\u5EA6\u53D1\u653E\u672C\u6B21\u79EF\u5206\uFF0C\u672C\u6708\u6D3B\u52A8\u989D\u5EA6\u5DF2\u9886\u5B8C\uFF0C\u540E\u7EED\u7B7E\u5230\u5C06\u7EE7\u7EED\u8BB0\u5F55\u8FDE\u7B7E\u3002",
      calendarTitle: "\u7B7E\u5230\u65E5\u5386",
      milestonesTitle: "\u8FDE\u7EED\u7B7E\u5230\u91CC\u7A0B\u7891",
      noMilestones: "\u5F53\u524D\u6682\u672A\u5F00\u542F\u8FDE\u7EED\u7B7E\u5230\u91CC\u7A0B\u7891\u52A0\u8D60\u3002",
      ruleNote: "\u57FA\u7840\u6BCF\u65E5 +{base} \u79EF\u5206\uFF0C\u6BCF\u8FDE\u7EED 1 \u5929\u9012\u589E +{step} \u79EF\u5206\uFF0C\u65E5\u5E38\u5355\u65E5\u4E0A\u9650 {max} \u79EF\u5206\uFF1B\u8FBE\u5230\u91CC\u7A0B\u7891\u5929\u6570\u989D\u5916\u53E0\u52A0\u5956\u52B1\u3002",
      ruleRandomNote: "\u6BCF\u65E5\u7B7E\u5230\u968F\u673A\u62BD\u53D6 +{min}~{max} \u79EF\u5206\u76F2\u76D2\uFF1B\u8FBE\u5230\u8FDE\u7EED\u7B7E\u5230\u91CC\u7A0B\u7891\u5929\u6570\u989D\u5916\u53E0\u52A0\u5956\u52B1\u3002",
      historyTitle: "\u8FD1\u671F\u7B7E\u5230\u4E0E\u79EF\u5206\u53D1\u653E\u8BB0\u5F55",
      noHistory: "\u6682\u65E0\u7B7E\u5230\u8BB0\u5F55\uFF0C\u70B9\u51FB\u4E0A\u65B9\u6309\u94AE\u5B8C\u6210\u9996\u6B21\u7B7E\u5230\u3002",
      colDate: "\u7B7E\u5230\u65E5\u671F",
      colPoints: "\u83B7\u5F97\u79EF\u5206"
    },
    models: {
      title: "\u53EF\u8C03\u7528\u6A21\u578B\u4E0E\u79EF\u5206\u5B9A\u4EF7",
      subtitle: "\u5F53\u524D Hoxi \u79DF\u6237\u5F00\u653E\u7684\u771F\u5B9E\u53EF\u8C03\u7528\u6A21\u578B\u6E05\u5355\uFF0810,000 \u79EF\u5206 = $1.00 USD\uFF09",
      searchPlaceholder: "\u641C\u7D22\u6A21\u578B\u540D\u79F0\u6216\u5382\u5546...",
      keyGroupLabel: "\u5F53\u524D\u5206\u7EC4",
      countLabel: "\u5171 {count} \u4E2A\u53EF\u8C03\u7528\u6A21\u578B",
      empty: "\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B",
      colModel: "\u6A21\u578B\u6807\u8BC6",
      colVendor: "\u5382\u5546",
      colMode: "\u8BA1\u8D39\u6A21\u5F0F",
      colInputPoints: "\u8F93\u5165\u4EF7\u683C (\u6BCF\u767E\u4E07 Token)",
      colOutputPoints: "\u8F93\u51FA\u4EF7\u683C (\u6BCF\u767E\u4E07 Token)"
    },
    keys: {
      title: "API \u5BC6\u94A5\u7BA1\u7406",
      subtitle: "\u7BA1\u7406\u4E0E\u60A8\u79EF\u5206\u94B1\u5305\u7ED1\u5B9A\u7684\u4E13\u5C5E API \u5BC6\u94A5\uFF0C\u652F\u6301\u4E00\u952E\u8F6E\u6362\u3001\u9650\u989D\u4E0E\u542F\u505C",
      endpointLabel: "OpenAI \u517C\u5BB9\u63A5\u53E3\u5730\u5740",
      namePlaceholder: "\u8F93\u5165\u5BC6\u94A5\u5907\u6CE8\u540D\u79F0\uFF08\u5982\uFF1AHoxi Mac\uFF09",
      createBtn: "\u65B0\u5EFA\u5BC6\u94A5",
      secretBannerTitle: "\u8BF7\u7ACB\u5373\u590D\u5236\u5E76\u59A5\u5584\u4FDD\u5B58\u60A8\u7684\u5B8C\u6574\u5BC6\u94A5\uFF08\u4EC5\u5C55\u793A\u4E00\u6B21\uFF09",
      copy: "\u590D\u5236",
      copied: "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F",
      hide: "\u9690\u85CF",
      empty: "\u60A8\u8FD8\u6CA1\u6709\u521B\u5EFA API \u5BC6\u94A5\uFF0C\u70B9\u51FB\u53F3\u4E0A\u65B9\u300C\u65B0\u5EFA\u5BC6\u94A5\u300D\u751F\u6210\u7B2C\u4E00\u628A\u5BC6\u94A5\u3002",
      colName: "\u540D\u79F0",
      colKey: "\u5BC6\u94A5\u63A9\u7801",
      colStatus: "\u72B6\u6001",
      colUsedPoints: "\u5DF2\u6D88\u8017\u79EF\u5206",
      colActions: "\u64CD\u4F5C",
      statusEnabled: "\u542F\u7528\u4E2D",
      statusDisabled: "\u5DF2\u7981\u7528",
      reveal: "\u67E5\u770B",
      enable: "\u542F\u7528",
      disable: "\u7981\u7528",
      rotate: "\u91CD\u7F6E",
      delete: "\u5220\u9664"
    },
    billing: {
      title: "\u79EF\u5206\u4E0E\u8C03\u7528\u660E\u7EC6",
      subtitle: "\u900F\u660E\u6838\u5BF9\u6BCF\u4E00\u7B14\u6A21\u578B\u8C03\u7528\u6D88\u8017\u4E0E\u7B7E\u5230\u79EF\u5206\u5165\u8D26\u6D41\u6C34",
      usageProgress: "\u7D2F\u8BA1\u79EF\u5206\u4F7F\u7528\u8FDB\u5EA6",
      usageTrend: "\u8C03\u7528\u91CF\u4E0E\u79EF\u5206\u6D88\u8017\u8D8B\u52BF",
      requestsVsCost: "\u6240\u9009\u5468\u671F\u5185\u6BCF\u65E5\u8BF7\u6C42\u6570\u4E0E\u6D88\u8017\u79EF\u5206\u5BF9\u6BD4",
      modelDistribution: "\u6A21\u578B\u6D88\u8017\u5206\u5E03",
      byEstimatedSpending: "\u6309\u6240\u9009\u5468\u671F\u6D88\u8017\u79EF\u5206\u5360\u6BD4",
      tabConsumption: "\u6A21\u578B\u8C03\u7528\u6D88\u8017",
      tabRewards: "\u79EF\u5206\u5165\u8D26\u6D41\u6C34",
      emptyConsumption: "\u6682\u65E0\u6A21\u578B\u8C03\u7528\u6D88\u8017\u8BB0\u5F55",
      emptyRewards: "\u6682\u65E0\u79EF\u5206\u5165\u8D26\u6D41\u6C34",
      colTime: "\u65F6\u95F4",
      colTokens: "\u8F93\u5165 / \u8F93\u51FA Tokens",
      colPointsSpent: "\u6D88\u8017\u79EF\u5206",
      colRemark: "\u6765\u6E90\u8BF4\u660E",
      colPointsDelta: "\u53D8\u52A8\u79EF\u5206",
      colAfterPoints: "\u53D8\u52A8\u540E\u4F59\u989D"
    },
    account: {
      title: "\u8D26\u53F7\u4E0E\u5B89\u5168\u8BBE\u7F6E",
      subtitle: "\u7BA1\u7406\u60A8\u7684 Hoxi \u8D26\u53F7\u8D44\u6599\u3001\u767B\u5F55\u5BC6\u7801\u4E0E\u4F1A\u8BDD\u72B6\u6001",
      profileTitle: "\u57FA\u672C\u8D44\u6599",
      emailLabel: "\u7ED1\u5B9A\u90AE\u7BB1",
      emailVerifiedStatus: "\u90AE\u7BB1\u5DF2\u9A8C\u8BC1",
      emailUnverifiedHint: "\u60A8\u7684\u90AE\u7BB1\u5C1A\u672A\u5B8C\u6210\u9A8C\u8BC1\uFF0C\u5B8C\u6210\u9A8C\u8BC1\u540E\u5373\u53EF\u7B7E\u5230\u9886\u53D6\u79EF\u5206\u5956\u52B1",
      resendVerify: "\u91CD\u65B0\u53D1\u9001\u9A8C\u8BC1\u90AE\u4EF6",
      resendingVerify: "\u53D1\u9001\u4E2D...",
      resendVerifyCooldown: "\u8BF7\u5728 {sec} \u79D2\u540E\u91CD\u8BD5",
      resendVerifySent: "\u9A8C\u8BC1\u90AE\u4EF6\u5DF2\u53D1\u9001\uFF0C\u8BF7\u67E5\u6536",
      usernameLabel: "\u767B\u5F55\u7528\u6237\u540D\uFF08\u4E13\u5C5E\u4E2D\u7EE7\u57DF\u540D\uFF09",
      usernamePlaceholder: "\u4F8B\u5982 coller",
      usernameHint: "\u652F\u6301 3\u201332 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u548C\u5355\u4E2A\u8FDE\u5B57\u7B26\uFF08\u4E0D\u80FD\u4EE5\u8FDE\u5B57\u7B26\u5F00\u5934\u6216\u7ED3\u5C3E\uFF09\u3002\u53EF\u7528\u4E8E\u76F4\u63A5\u767B\u5F55\uFF0C\u5E76\u81EA\u52A8\u4F5C\u4E3A Hoxi \u684C\u9762\u7AEF\u534F\u4F5C\u4E2D\u7EE7\u57DF\u540D",
      usernameRelayPreview: "\u534F\u4F5C\u4E2D\u7EE7\u5730\u5740",
      usernameChecking: "\u6B63\u5728\u68C0\u67E5\u53EF\u7528\u6027\u2026",
      usernameAvailable: "\u8BE5\u7528\u6237\u540D\u53EF\u7528",
      usernameCurrent: "\u5F53\u524D\u5DF2\u7ED1\u5B9A\u8BE5\u7528\u6237\u540D",
      usernameUnset: "\u672A\u8BBE\u7F6E\u7528\u6237\u540D",
      nicknameLabel: "\u5F00\u53D1\u8005\u6635\u79F0",
      saveProfile: "\u4FDD\u5B58\u8D44\u6599",
      passwordTitle: "\u4FEE\u6539\u767B\u5F55\u5BC6\u7801",
      passwordHint: "\u5B9A\u671F\u66F4\u6362\u9AD8\u5F3A\u5EA6\u5BC6\u7801\u6709\u52A9\u4E8E\u4FDD\u62A4\u60A8\u7684 \u7B97\u529B\u79EF\u5206\u4E0E API \u5BC6\u94A5\u5B89\u5168\u3002",
      changePassword: "\u4FEE\u6539\u5BC6\u7801",
      oldPassword: "\u5F53\u524D\u5BC6\u7801",
      newPassword: "\u65B0\u5BC6\u7801",
      confirmNewPassword: "\u786E\u8BA4\u65B0\u5BC6\u7801",
      passwordMismatch: "\u4E24\u6B21\u8F93\u5165\u7684\u65B0\u5BC6\u7801\u4E0D\u4E00\u81F4",
      updatePassword: "\u66F4\u65B0\u5BC6\u7801",
      accountStatus: "\u8D26\u53F7\u4E0E\u7B97\u529B\u7F51\u5173\u72B6\u6001",
      activeStatus: "\u6B63\u5E38\u5728\u7EBF \xB7 \u79EF\u5206\u6C60\u5DF2\u5C31\u7EEA",
      saved: "\u5DF2\u4FDD\u5B58\u66F4\u65B0",
      logoutTitle: "\u9000\u51FA\u5F53\u524D\u8D26\u53F7",
      logoutDesc: "\u9000\u51FA\u540E\u5C06\u6E05\u9664\u5F53\u524D\u6D4F\u89C8\u5668\u7684\u767B\u5F55\u4F1A\u8BDD",
      logoutBtn: "\u9000\u51FA\u767B\u5F55"
    },
    tickets: {
      title: "\u6211\u7684\u54A8\u8BE2\u4E0E\u5DE5\u5355",
      subtitle: "\u67E5\u770B\u60A8\u63D0\u4EA4\u7684\u552E\u524D\u54A8\u8BE2\u3001\u5408\u4F5C\u7559\u8A00\u4E0E\u6280\u672F\u652F\u6301\u5DE5\u5355\uFF0C\u652F\u6301\u591A\u8F6E\u5F02\u6B65\u5BF9\u8BDD\u8DDF\u8FDB",
      createBtn: "\u53D1\u8D77\u65B0\u54A8\u8BE2 / \u5DE5\u5355",
      empty: "\u60A8\u8FD8\u6CA1\u6709\u63D0\u4EA4\u8FC7\u4EFB\u4F55\u54A8\u8BE2\u6216\u5DE5\u5355",
      emptyDesc: "\u65E0\u8BBA\u662F\u4EA7\u54C1\u54A8\u8BE2\u3001\u5DE5\u5177\u6536\u5F55\u3001\u5546\u52A1\u5408\u4F5C\u8FD8\u662F\u7B97\u529B\u7F51\u5173\u6392\u969C\uFF0C\u90FD\u53EF\u4EE5\u968F\u65F6\u53D1\u8D77\u7559\u8A00\u3002",
      filterAll: "\u5168\u90E8\u72B6\u6001",
      colTicketNo: "\u5355\u53F7",
      colCategory: "\u7C7B\u578B",
      colTitle: "\u4E3B\u9898",
      colStatus: "\u72B6\u6001",
      colUpdated: "\u6700\u540E\u66F4\u65B0",
      titleLabel: "\u54A8\u8BE2 / \u5DE5\u5355\u6807\u9898",
      titlePlaceholder: "\u7B80\u8981\u6982\u62EC\u60A8\u7684\u95EE\u9898\u6216\u5408\u4F5C\u610F\u5411",
      detailTitle: "\u5BF9\u8BDD\u8BE6\u60C5"
    }
  },
  newsletter: {
    badge: "EMAIL UPDATES",
    title: "\u8BA2\u9605\u4E00\u4EBA\u516C\u53F8\u5B9E\u6218\u4E13\u680F\u4E0E\u7B97\u529B\u964D\u4EF7\u5468\u62A5",
    subtitle: "\u6BCF\u5468\u7CBE\u9009\u6DF1\u5EA6\u5B9E\u6218\u590D\u76D8\u3001\u65B0\u6A21\u578B\u4F53\u611F\u8BC4\u6D4B\u4E0E\u7B97\u529B\u964D\u672C\u52A8\u6001\uFF0C\u96F6\u5783\u573E\u90AE\u4EF6\uFF0C\u968F\u65F6\u53EF\u4E00\u952E\u9000\u8BA2\u3002",
    placeholder: "\u8F93\u5165\u60A8\u7684\u5E38\u7528\u90AE\u7BB1\u5730\u5740",
    button: "\u514D\u8D39\u8BA2\u9605",
    submitting: "\u63D0\u4EA4\u4E2D...",
    success: "\u8BA2\u9605\u6210\u529F\uFF01\u6709\u91CD\u8981\u66F4\u65B0\u65F6\u6211\u4EEC\u5C06\u7B2C\u4E00\u65F6\u95F4\u90AE\u4EF6\u901A\u77E5\u60A8\u3002",
    error: "\u8BA2\u9605\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u90AE\u7BB1\u683C\u5F0F\u540E\u91CD\u8BD5\u3002"
  },
  legal: {
    privacy: {
      badge: "PRIVACY POLICY",
      title: "Hoxi \u9690\u79C1\u653F\u7B56",
      meta: "Fastix Limited\uFF08\u4E2D\u56FD\u9999\u6E2F\uFF09 \xB7 \u751F\u6548\u65E5\u671F\uFF1A2026 \u5E74 11 \u6708 30 \u65E5 \xB7 \u9002\u7528\u4E8E Hoxi \u79FB\u52A8\u7AEF\u3001\u684C\u9762\u7AEF\u3001hoxi.ai \u53CA hoxi.work",
      intro: "Hoxi \u662F\u7531 Fastix Limited\uFF08\u4E2D\u56FD\u9999\u6E2F\uFF09\u8FD0\u8425\u7684\u81EA\u6258\u7BA1\u5DE5\u7A0B\u4E0E\u7814\u53D1\u7EC8\u7AEF\u3002\u672C\u653F\u7B56\u8BF4\u660E Hoxi\uFF08\u542B hoxi.ai\u3001hoxi.work \u53CA\u53EF\u9009 *.node.hoxi.work \u4E2D\u7EE7\u57DF\u540D\uFF09\u5904\u7406\u7684\u4FE1\u606F\u8303\u56F4\u3001\u7B2C\u4E09\u65B9\u670D\u52A1\u5982\u4F55\u5904\u7406\u6570\u636E\uFF0C\u4EE5\u53CA\u60A8\u5982\u4F55\u968F\u65F6\u5220\u9664\u8D26\u53F7\u4E0E\u5173\u8054\u6570\u636E\u3002",
      sec1Title: "1. \u81EA\u6258\u7BA1\u67B6\u6784\u4E0E\u8FDE\u63A5\u540C\u6B65\u4FDD\u62A4",
      sec1P1: "\u670D\u52A1\u5668\u4E0E\u684C\u9762\u5DE5\u4F5C\u533A\u7684\u8FDE\u63A5\u914D\u7F6E\u9ED8\u8BA4\u4EC5\u4FDD\u5B58\u5728\u60A8\u8BBE\u5907\u7684\u7CFB\u7EDF\u5B89\u5168\u5B58\u50A8\u4E2D\uFF0C\u9664\u975E\u60A8\u4E3B\u52A8\u5F00\u542F\u300C\u8FDE\u63A5\u540C\u6B65\u300D\uFF0C\u5426\u5219\u4E0D\u4F1A\u4E0A\u4F20\u81F3 hoxi.ai\u3002",
      sec1P2: "\u5F00\u542F\u8FDE\u63A5\u540C\u6B65\u540E\uFF0C\u6240\u9009\u8FDE\u63A5\u8BB0\u5F55\u5728 hoxi.ai \u91C7\u7528\u670D\u52A1\u7AEF\u9759\u6001\u52A0\u5BC6\u4FDD\u5B58\uFF08\u975E\u7AEF\u5230\u7AEF\u52A0\u5BC6\uFF09\u3002\u60A8\u53EF\u968F\u65F6\u5173\u95ED\u540C\u6B65\u5E76\u6E05\u9664\u4E91\u7AEF\u540C\u6B65\u8BB0\u5F55\u3002",
      sec2Title: "2. \u5904\u7406\u7684\u6570\u636E\u7C7B\u522B",
      sec2Item1: "\u8D26\u53F7\u57FA\u7840\u8D44\u6599\uFF1A\u767B\u5F55 hoxi.ai \u65F6\u4F7F\u7528\u7684\u90AE\u7BB1\u5730\u5740\u3001\u53EF\u9009\u7528\u6237\u540D\u4E0E\u6635\u79F0\u3001\u53EF\u9009\u5934\u50CF\uFF0C\u4EE5\u53CA\u7B2C\u4E09\u65B9\u8054\u5408\u767B\u5F55\u6807\u8BC6\uFF08Apple\u3001Google \u6216 GitHub\uFF09\u3002\u672A\u8BBE\u7F6E\u5934\u50CF\u65F6\u4EC5\u5728\u672C\u5730\u663E\u793A\u9996\u5B57\u6BCD\uFF0C\u4E0D\u5411\u7B2C\u4E09\u65B9\u5934\u50CF\u670D\u52A1\u5916\u53D1\u90AE\u7BB1\u3002",
      sec2Item2: "\u7528\u6237\u4E3B\u52A8\u63D0\u4EA4\u7684 AI \u5185\u5BB9\uFF1A\u4F7F\u7528\u5BF9\u8BDD\u6216\u8BED\u97F3\u529F\u80FD\u65F6\u60A8\u4E3B\u52A8\u8F93\u5165\u7684\u6587\u672C\u3001\u9644\u5E26\u7684\u56FE\u7247\uFF0C\u4EE5\u53CA\u8BED\u97F3\u542C\u5199\u6216\u5B9E\u65F6\u901A\u8BDD\u97F3\u9891\u3002",
      sec2Item3: "\u8BCA\u65AD\u3001\u7EDF\u8BA1\u4E0E\u5185\u5BB9\u53CD\u9988\uFF1A\u672C\u673A\u968F\u673A\u751F\u6210\u7684\u5B89\u88C5\u6807\u8BC6\u3001\u7CFB\u7EDF\u7248\u672C\u3001\u5E94\u7528\u7248\u672C\u53CA\u4E3B\u52A8\u63D0\u4EA4\u7684 AI \u5185\u5BB9\u4E3E\u62A5\u8BB0\u5F55\uFF1B\u5B98\u7F51\u516C\u5F00\u9875\u9762\u4F7F\u7528 svgstat.com \u8FDB\u884C\u8F7B\u91CF\u5316\u533F\u540D\u8BBF\u95EE\u7EDF\u8BA1\u3002\u672C\u5E94\u7528\u4E0D\u4F7F\u7528\u5E7F\u544A\u6807\u8BC6\u7B26\u8FDB\u884C\u8DE8\u5E94\u7528\u8FFD\u8E2A\u3002",
      sec2Item4: "\u79EF\u5206\u3001\u5EFA\u7AD9\u4E0E\u5DE5\u5177\u670D\u52A1\u8BB0\u5F55\uFF1A\u6BCF\u65E5\u7B7E\u5230\u8BB0\u5F55\u3001\u79EF\u5206\u6D41\u6C34\u3001\u6A21\u578B/\u5DE5\u5177\u8C03\u7528\u914D\u7F6E\u5143\u6570\u636E\uFF1B\u82E5\u60A8\u4E3B\u52A8\u4F7F\u7528\u5FEB\u901F\u5EFA\u7AD9\u90E8\u7F72\u5230\u4E2A\u4EBA Cloudflare \u8D26\u53F7\uFF0C\u4E34\u65F6\u63D0\u4EA4\u7684 Cloudflare API Token \u4EC5\u5728\u6784\u5EFA\u961F\u5217\u671F\u95F4\u4EE5 AES-256-GCM \u52A0\u5BC6\u6682\u5B58\uFF0C\u4EFB\u52A1\u5B8C\u6210\u6216\u5931\u8D25\u540E\u81EA\u52A8\u6E05\u9664\u3002",
      sec3Title: "3. \u7B2C\u4E09\u65B9 AI \u4E0E\u5DE5\u5177\u670D\u52A1\u5546\u8BF4\u660E",
      sec3P1: "\u5728\u9996\u6B21\u53D1\u8D77\u5BF9\u8BDD\u6216\u8BED\u97F3\u8BF7\u6C42\u524D\uFF0CHoxi \u4F1A\u5C55\u793A\u5916\u53D1\u6570\u636E\u62AB\u9732\u63D0\u793A\u3002\u6839\u636E\u60A8\u6240\u9009\u7684\u6A21\u578B\u3001\u7F51\u5173\u6216\u5DE5\u5177\u63A5\u53E3\uFF0C\u60A8\u63D0\u4EA4\u7684\u63D0\u95EE\u6587\u672C\u3001\u9644\u5E26\u56FE\u7247\u3001\u5DE5\u5177\u8C03\u7528\u53C2\u6570\u53CA\u53D7\u63A7\u8BBE\u5907\u53EA\u8BFB\u72B6\u6001\u6458\u8981\u4F1A\u53D1\u5F80\u60A8\u6240\u9009\u7684\u4E0A\u6E38\u670D\u52A1\u5546\uFF08\u5305\u62EC OpenAI\u3001Anthropic\u3001Google\u3001xAI\u3001DeepSeek\u3001\u963F\u91CC\u4E91\u767E\u70BC\u3001\u667A\u8C31 AI\u3001\u7ECF\u5BA1\u6838\u7684\u7B2C\u4E09\u65B9\u5DE5\u5177 API \u670D\u52A1\u5546\u6216\u60A8\u81EA\u5B9A\u4E49\u7684\u517C\u5BB9\u7AEF\u70B9\uFF09\uFF0C\u4EC5\u7528\u4E8E\u5B8C\u6210\u8BE5\u6B21\u8BF7\u6C42\u3002",
      sec3P2: "Fastix Limited \u4E0D\u4F1A\u5411\u7B2C\u4E09\u65B9\u5E7F\u544A\u5546\u6216\u6570\u636E\u7ECF\u7EAA\u673A\u6784\u51FA\u552E\u60A8\u7684\u4E2A\u4EBA\u4FE1\u606F\u6216\u5BF9\u8BDD\u5185\u5BB9\u3002",
      sec4Title: "4. \u8D26\u53F7\u6CE8\u9500\u4E0E\u6570\u636E\u4FDD\u7559\u671F\u9650",
      sec4P1: "\u60A8\u53EF\u76F4\u63A5\u5728\u624B\u673A\u5E94\u7528\u5185\uFF08\u6211\u7684 \u2192 \u8D26\u53F7 \u2192 \u6CE8\u9500\u8D26\u53F7\uFF09\u53D1\u8D77\u6CE8\u9500\uFF0C\u4E5F\u65E0\u9700\u91CD\u88C5\u5E94\u7528\uFF0C\u76F4\u63A5\u901A\u8FC7 Hoxi \u7F51\u9875\u6CE8\u9500\u9875\u63D0\u4EA4\u6C38\u4E45\u5220\u9664\u7533\u8BF7\u3002",
      sec4P2: "\u9A8C\u8BC1\u901A\u8FC7\u540E\uFF0CHoxi \u5C06\u7ACB\u5373\u540A\u9500\u6D3B\u8DC3\u4F1A\u8BDD\u3001\u7F51\u5173\u5BC6\u94A5\u3001\u540C\u6B65\u8FDE\u63A5\u8BB0\u5F55\u53CA Sign in with Apple \u6388\u6743\u3002\u65E0\u5386\u53F2\u4ED8\u8D39\u8BA2\u5355\u7684\u8D26\u53F7\u5C06\u7ACB\u5373\u5B8C\u6210\u6C38\u4E45\u5F52\u6863\u6E05\u7406\uFF1B\u5B58\u5728\u5386\u53F2\u4ED8\u8D39\u8BA2\u5355\u7684\u8D26\u53F7\u5C06\u5728 7 \u4E2A\u5DE5\u4F5C\u65E5\u5185\u5B8C\u6210\u5F52\u6863\uFF0C\u4EC5\u6309\u8D22\u7A0E\u5408\u89C4\u8981\u6C42\u4FDD\u7559\u8131\u654F\u8D26\u52A1\u8BB0\u5F55\u3002",
      deleteCta: "\u524D\u5F80\u81EA\u52A9\u6CE8\u9500\u8D26\u53F7\u4E0E\u5173\u8054\u6570\u636E\u9875\u9762",
      sec5Title: "5. \u5730\u533A\u9690\u79C1\u6743\u5229\u4E0E\u8054\u7CFB\u65B9\u5F0F",
      sec5P1: "\u4F9D\u636E\u60A8\u6240\u5728\u5730\u533A\u9002\u7528\u6CD5\u89C4\uFF08\u542B GDPR\u3001CCPA/CPRA\u3001PDPO \u53CA\u300A\u4E2A\u4EBA\u4FE1\u606F\u4FDD\u62A4\u6CD5\u300B\uFF09\uFF0C\u60A8\u53EF\u7533\u8BF7\u67E5\u9605\u3001\u66F4\u6B63\u3001\u5BFC\u51FA\u3001\u5220\u9664\u4E2A\u4EBA\u6570\u636E\u6216\u64A4\u56DE\u540C\u610F\u3002Hoxi \u9762\u5411\u4E13\u4E1A\u7814\u53D1\u4E0E\u6210\u5E74\u5F00\u53D1\u8005\u7FA4\u4F53\uFF0C\u4E0D\u9762\u5411 16 \u5468\u5C81\u4EE5\u4E0B\uFF08\u6216\u5F53\u5730\u6CD5\u5B9A\u6700\u4F4E\u540C\u610F\u5E74\u9F84\u4EE5\u4E0B\uFF09\u7684\u672A\u6210\u5E74\u4EBA\u3002",
      contactPrefix: "\u5982\u6709\u9690\u79C1\u7591\u95EE\u6216\u6570\u636E\u8BF7\u6C42\uFF0C\u8BF7\u8054\u7CFB Fastix Limited\uFF1A"
    },
    terms: {
      badge: "TERMS OF SERVICE",
      title: "Hoxi \u7528\u6237\u670D\u52A1\u534F\u8BAE",
      meta: "Fastix Limited\uFF08\u4E2D\u56FD\u9999\u6E2F\uFF09 \xB7 \u751F\u6548\u65E5\u671F\uFF1A2026 \u5E74 11 \u6708 30 \u65E5 \xB7 \u9002\u7528\u4E8E Hoxi \u79FB\u52A8\u7AEF\u3001\u684C\u9762\u7AEF\u3001hoxi.ai \u53CA hoxi.work",
      intro: "\u672C\u534F\u8BAE\u89C4\u8303\u60A8\u5BF9 Fastix Limited\uFF08\u4E2D\u56FD\u9999\u6E2F\uFF09\u8FD0\u8425\u7684 Hoxi \u79FB\u52A8\u7AEF\u3001Hoxi \u684C\u9762\u7AEF\u3001hoxi.ai \u4E0E hoxi.work\uFF08\u542B\u53EF\u9009 *.node.hoxi.work \u534F\u4F5C\u4E2D\u7EE7\u57DF\u540D\uFF09\u53CA\u76F8\u5173\u8D26\u53F7\u670D\u52A1\u7684\u4F7F\u7528\u3002",
      sec1Title: "1. \u670D\u52A1\u8303\u56F4\u4E0E\u7528\u6237\u8D23\u4EFB",
      sec1Body: "Hoxi \u63D0\u4F9B\u7BA1\u7406\u81EA\u6709 GoPanel \u670D\u52A1\u5668\u3001Hoxi \u684C\u9762\u5DE5\u4F5C\u533A\u4E0E AI \u6A21\u578B\u63A5\u5165\u7684\u5DE5\u5177\u3002\u60A8\u5BF9\u81EA\u884C\u63A5\u5165\u7684\u57FA\u7840\u8BBE\u65BD\u4E0E\u7B2C\u4E09\u65B9\u670D\u52A1\u8D1F\u8D23\uFF0C\u5E76\u5728\u786E\u8BA4\u6267\u884C\u53D8\u66F4\u7C7B\u6307\u4EE4\u524D\u8FDB\u884C\u5BA1\u614E\u6838\u5BF9\u3002\u901A\u8FC7\u7B7E\u5230\u6216\u6D3B\u52A8\u83B7\u5F97\u7684\u4F1A\u5458\u79EF\u5206\u4E0D\u53EF\u8F6C\u8BA9\u3001\u65E0\u73B0\u91D1\u5151\u6362\u4EF7\u503C\uFF0C\u4EC5\u9650\u5728 Hoxi \u652F\u6301\u7684\u529F\u80FD\u5185\u4F7F\u7528\u3002",
      sec2Title: "2. AI \u751F\u6210\u8F93\u51FA\u4E0E\u5E94\u7528\u5185\u4E3E\u62A5",
      sec2Body: "AI \u56DE\u590D\u57FA\u4E8E\u6982\u7387\u751F\u6210\uFF0C\u4EC5\u4F9B\u5DE5\u7A0B\u8BCA\u65AD\u53C2\u8003\uFF0C\u6267\u884C\u524D\u8BF7\u4EBA\u5DE5\u6838\u5B9E\u3002\u82E5\u53D1\u73B0\u4E0D\u51C6\u786E\u6216\u4E0D\u5F53\u7684 AI \u56DE\u590D\uFF0C\u60A8\u53EF\u5728\u4EFB\u610F\u52A9\u624B\u6D88\u606F\u5E95\u90E8\u70B9\u51FB\u300C\u4E3E\u62A5\u300D\u6309\u94AE\u76F4\u63A5\u53CD\u9988\u3002",
      sec3Title: "3. \u5408\u89C4\u4F7F\u7528\u89C4\u8303",
      sec3Body: "\u60A8\u987B\u5E74\u6EE1 16 \u5468\u5C81\uFF08\u6216\u8FBE\u5230\u6240\u5728\u5730\u533A\u6CD5\u5B9A\u884C\u4E3A\u80FD\u529B\u5E74\u9F84\uFF09\uFF0C\u540C\u610F\u9075\u5B88\u9002\u7528\u6CD5\u5F8B\u6CD5\u89C4\u53CA\u4E0A\u6E38\u670D\u52A1\u5546\u653F\u7B56\u4F7F\u7528 Hoxi\uFF0C\u4E0D\u5E72\u6270\u5E73\u53F0\u53EF\u7528\u6027\u3001\u4E0D\u4ECE\u4E8B\u8FDD\u89C4\u6293\u53D6\u6216\u6EE5\u7528\u5171\u4EAB\u8D44\u6E90\u3002",
      sec4Title: "4. \u8D26\u53F7\u7EC8\u6B62\u4E0E\u6570\u636E\u6E05\u7406",
      sec4Body: "\u60A8\u53EF\u968F\u65F6\u505C\u6B62\u4F7F\u7528 Hoxi\uFF0C\u5728\u5E94\u7528\u8BBE\u7F6E\u4E2D\u6E05\u9664\u672C\u673A\u6570\u636E\uFF0C\u6216\u901A\u8FC7\u5E94\u7528\u5185\u53CA\u7F51\u9875\u6CE8\u9500\u9875\u9762\u6C38\u4E45\u5220\u9664 hoxi.ai \u8D26\u53F7\u3002",
      sec5Title: "5. \u5F00\u6E90\u7EC4\u4EF6\u3001\u514D\u8D23\u58F0\u660E\u4E0E\u9002\u7528\u6CD5\u5F8B",
      sec5Body: "\u58F0\u660E\u4E3A\u5F00\u6E90\u7684 Hoxi \u7EC4\u4EF6\u6309\u5BF9\u5E94\u4ED3\u5E93\u6807\u6CE8\u7684 Apache License 2.0 \u534F\u8BAE\u5206\u53D1\uFF1B\u7AD9\u5185\u63D0\u53CA\u7684\u7B2C\u4E09\u65B9\u4EA7\u54C1\u540D\u79F0\u3001\u6A21\u578B\u54C1\u724C\u4E0E\u5546\u6807\u5747\u5F52\u5404\u81EA\u6743\u5229\u4EBA\u6240\u6709\uFF0C\u4E0D\u6784\u6210\u4EFB\u4F55\u80CC\u4E66\u6216\u96B6\u5C5E\u5173\u7CFB\u3002\u5728\u6CD5\u5F8B\u5141\u8BB8\u8303\u56F4\u5185\uFF0CHoxi \u6309\u201C\u73B0\u72B6\u201D\u63D0\u4F9B\uFF0C\u4E0D\u5BF9\u670D\u52A1\u4E0D\u4E2D\u65AD\u6216 AI \u8F93\u51FA\u65E0\u8BEF\u4F5C\u62C5\u4FDD\u3002\u672C\u534F\u8BAE\u9002\u7528\u4E2D\u56FD\u9999\u6E2F\u7279\u522B\u884C\u653F\u533A\u6CD5\u5F8B\uFF0C\u4F46\u4E0D\u5F71\u54CD\u60A8\u5C45\u4F4F\u5730\u5F3A\u5236\u6027\u6D88\u8D39\u8005\u4E0E\u6570\u636E\u4FDD\u62A4\u6CD5\u5B9A\u6743\u5229\u3002"
    }
  },
  accountDelete: {
    badge: "ACCOUNT & DATA DELETION",
    title: "\u6CE8\u9500 Hoxi \u8D26\u53F7\u4E0E\u5173\u8054\u6570\u636E",
    subtitle: "\u65E0\u9700\u91CD\u65B0\u5B89\u88C5\u5E94\u7528\uFF0C\u53EF\u76F4\u63A5\u5728\u7F51\u9875\u7AEF\u7533\u8BF7\u6C38\u4E45\u5220\u9664\u60A8\u7684 Hoxi\uFF08hoxi.ai\uFF09\u8D26\u53F7\u53CA\u5173\u8054\u4E91\u7AEF\u8BB0\u5F55\u3002",
    scopeDeletedTitle: "\u9A8C\u8BC1\u901A\u8FC7\u540E\u7ACB\u5373\u79FB\u9664\u7684\u5185\u5BB9",
    scopeDeletedItem1: "\u60A8\u7684 hoxi.ai \u8D26\u53F7\u8D44\u6599\u3001\u6D3B\u8DC3\u767B\u5F55\u4F1A\u8BDD\u53CA\u8054\u5408\u767B\u5F55\u6388\u6743\uFF08\u542B Sign in with Apple\uFF09\u3002",
    scopeDeletedItem2: "\u5728\u300C\u8FDE\u63A5\u540C\u6B65\u300D\u4E0B\u4FDD\u5B58\u7684\u5168\u90E8\u8BBE\u5907\u76EE\u5F55\u4E0E\u52A0\u5BC6\u8FDE\u63A5\u8BB0\u5F55\u3002",
    scopeDeletedItem3: "\u81EA\u52A8\u7B7E\u53D1\u7684\u6A21\u578B\u7F51\u5173\u5BC6\u94A5\u4E0E\u5DF2\u6388\u6743\u8BBE\u5907\u4EE4\u724C\u3002",
    scopeRetainedTitle: "\u4E0D\u53D7\u5F71\u54CD\u7684\u672C\u5730\u73AF\u5883\u4E0E\u6CD5\u5B9A\u4FDD\u7559\u9879",
    scopeRetainedBody: "\u60A8\u81EA\u6258\u7BA1 GoPanel \u670D\u52A1\u5668\u6216 Hoxi \u684C\u9762\u7535\u8111\u4E0A\u7684\u6587\u4EF6\u4E0E\u670D\u52A1\u4E0D\u53D7\u5F71\u54CD\u3002\u82E5\u8D26\u53F7\u5B58\u5728\u5386\u53F2\u4ED8\u8D39\u8BA2\u5355\uFF0C\u4EC5\u6309\u7A0E\u52A1\u8D22\u52A1\u5408\u89C4\u8981\u6C42\u4FDD\u7559\u8131\u654F\u8D26\u52A1\u6D41\u6C34\uFF087 \u4E2A\u5DE5\u4F5C\u65E5\u5185\u5B8C\u6210\u6700\u7EC8\u5F52\u6863\uFF1B\u65E0\u4ED8\u8D39\u8BA2\u5355\u8D26\u53F7\u7ACB\u5373\u5220\u9664\uFF09\u3002",
    inAppPathTitle: "\u5728 Hoxi \u624B\u673A\u5BA2\u6237\u7AEF\u5185\u76F4\u63A5\u6CE8\u9500",
    inAppPathBody: "\u5728 Hoxi \u79FB\u52A8\u7AEF\u6253\u5F00\u300C\u6211\u7684 \u2192 \u8D26\u53F7 \u2192 \u6CE8\u9500\u8D26\u53F7\u300D\u53EF\u76F4\u63A5\u6CE8\u9500\u4E91\u7AEF\u8D26\u53F7\uFF1B\u82E5\u4EC5\u9700\u6E05\u7A7A\u624B\u673A\u672C\u673A\u5B58\u50A8\uFF0C\u53EF\u6253\u5F00\u300C\u6211\u7684 \u2192 \u9690\u79C1\u4E0E\u5173\u4E8E \u2192 \u62B9\u9664\u672C\u5730\u6570\u636E\u300D\u3002",
    signedInAs: "\u5F53\u524D\u5DF2\u767B\u5F55\uFF1A",
    emailLabel: "Hoxi \u8D26\u53F7\u90AE\u7BB1",
    emailPlaceholder: "\u8BF7\u8F93\u5165\u60A8\u7684 Hoxi \u8D26\u53F7\u90AE\u7BB1\u5730\u5740",
    sendCodeBtn: "\u53D1\u9001 6 \u4F4D\u9A8C\u8BC1\u7801",
    sendingCode: "\u53D1\u9001\u4E2D...",
    codeSentHint: "\u82E5\u8BE5\u90AE\u7BB1\u5BF9\u5E94\u6709\u6548 Hoxi \u8D26\u53F7\uFF0C6 \u4F4D\u786E\u8BA4\u7801\u5DF2\u53D1\u9001\u81F3\u6536\u4EF6\u7BB1\uFF0810 \u5206\u949F\u5185\u6709\u6548\uFF09\u3002",
    codeLabel: "6 \u4F4D\u786E\u8BA4\u7801",
    codePlaceholder: "123456",
    reasonLabel: "\u6CE8\u9500\u539F\u56E0\uFF08\u9009\u586B\uFF09",
    reasonPlaceholder: "\u9009\u586B\u5907\u6CE8...",
    confirmCheckbox: "\u6211\u5DF2\u77E5\u6653\u6CE8\u9500\u8D26\u53F7\u5C06\u6C38\u4E45\u540A\u9500\u5168\u90E8\u4F1A\u8BDD\u3001\u7F51\u5173\u5BC6\u94A5\u4E0E\u540C\u6B65\u8BBE\u5907\u8BB0\u5F55\u3002",
    submitBtn: "\u786E\u8BA4\u5220\u9664\u8D26\u53F7\u53CA\u5173\u8054\u6570\u636E",
    submittingBtn: "\u5904\u7406\u4E2D...",
    doneTitle: "\u8D26\u53F7\u6CE8\u9500\u5DF2\u5904\u7406",
    doneDefaultBody: "\u60A8\u7684 Hoxi \u8D26\u53F7\u3001\u6D3B\u8DC3\u4F1A\u8BDD\u3001\u7F51\u5173\u5BC6\u94A5\u53CA\u540C\u6B65\u8FDE\u63A5\u8BB0\u5F55\u5DF2\u79FB\u9664\u3002",
    requestFailed: "\u65E0\u6CD5\u5B8C\u6210\u8BF7\u6C42\uFF0C\u8BF7\u6838\u5BF9\u786E\u8BA4\u7801\u540E\u91CD\u8BD5\u3002",
    memberCardDesc: "\u6C38\u4E45\u5220\u9664\u60A8\u7684 hoxi.ai \u8D26\u53F7\u4E0E\u4E91\u7AEF\u540C\u6B65\u8BB0\u5F55",
    memberCardLink: "\u6CE8\u9500\u8D26\u53F7"
  }
};
const zhHK = {
  brand: {
    name: "Hoxi",
    tagline: "\u672C\u6A5F\u512A\u5148\u7684\u591A Agent \u7814\u767C\u5DE5\u4F5C\u53F0",
    headerSub: "hoxi.ai \xB7 \u539F\u751F AI \u7814\u767C\u5DE5\u4F5C\u53F0"
  },
  nav: {
    home: "Hoxi Code",
    soloBuilder: "\u4E00\u4EBA\u516C\u53F8",
    models: "\u6A21\u578B\u80FD\u529B",
    gateways: "\u4E2D\u8F49\u7AD9",
    plans: "Coding Plan",
    tools: "\u5DE5\u5177\u7BB1",
    skills: "\u6280\u80FD\u5EAB",
    projects: "\u9805\u76EE",
    posts: "\u535A\u5BA2",
    download: "\u4E0B\u8F09",
    about: "\u95DC\u65BC",
    coding: "\u500B\u4EBA\u9AD4\u611F\u6392\u540D",
    cheap: "\u7701\u9322\u6307\u5357",
    savings: "\u7701\u9322\u6307\u5357",
    savingsMenuTitle: "\u7701\u9322\u6307\u5357",
    savingsMenuNote: "\u4E00\u4EBA\u516C\u53F8\u7B97\u529B\u964D\u672C\u8207\u9078\u578B\u65B9\u6848",
    allSavings: "\u67E5\u770B\u5168\u90E8",
    modelsDesc: "\u80FD\u529B\u8A55\u5206\u8207\u5B98\u65B9\u50F9\u683C",
    gatewaysDesc: "\u5EF6\u9072\u3001\u5728\u7DDA\u7387\u8207\u55AE\u50F9",
    plansDesc: "\u5B98\u65B9\u8A02\u95B2\u8207\u8CC7\u6E90\u5305\u7684\u984D\u5EA6",
    switchDesc: "\u9AD8\u50F9\u6A21\u578B\u964D\u672C\u5E73\u66FF\u8DEF\u7DDA",
    changesDesc: "\u5404\u5927\u5EE0\u5546\u6700\u65B0\u964D\u50F9\u8207\u8ABF\u50F9\u6D41\u6C34",
    switch: "\u5E73\u66FF\u65B9\u6848",
    compare: "\u6A21\u578B\u5C0D\u6BD4",
    changes: "\u8ABF\u50F9\u8FFD\u8E64",
    readiness: "\u80FD\u529B\u6E2C\u8A55",
    readinessBadge: "\u6E2C\u6E2C\u770B",
    readinessDesc: "4 \u5927\u5D17\u4F4D 12 \u9053\u60C5\u666F\u984C \xB7 \u4E94\u7DAD\u80FD\u529B\u96F7\u9054",
    soloMenuTitle: "\u4E00\u4EBA\u516C\u53F8",
    allSolo: "\u9032\u5165\u9580\u6237",
    soloPortal: "\u4E00\u4EBA\u516C\u53F8\u5BE6\u6230\u9580\u6237",
    soloPortalDesc: "\u56DB\u6B65\u9589\u74B0\u52D5\u7DDA\u3001\u5BE6\u6230\u535A\u5BA2\u8207\u5DE5\u5177\u68E7",
    toolsMenuTitle: "\u5DE5\u5177\u7BB1",
    toolsCatalog: "Agent \u5DE5\u5177\u8207 API",
    allTools: "\u67E5\u770B\u5168\u90E8",
    toolsDesc: "\u6309\u6B21\u8A08\u8CBB\u7684 Agent \u6578\u64DA\u63A5\u53E3\u8207\u4E00\u4EBA\u516C\u53F8\u5168\u68E7\u5DE5\u5177\u5EAB",
    skillsDesc: "Hoxi \u684C\u9762\u7AEF\u53EF\u4E00\u9375\u5B89\u88DD\u7684 Agent \u6280\u80FD",
    projectsDesc: "\u4E00\u4EBA\u516C\u53F8\u9805\u76EE\u5E95\u5C64\u908F\u8F2F\u3001\u76C8\u5229\u8CEC\u672C\u8207\u5BE6\u64CD\u62C6\u89E3",
    openMenu: "\u6253\u958B\u83DC\u55AE",
    closeMenu: "\u95DC\u9589\u83DC\u55AE",
    comingSoon: "\u5373\u5C07\u4E0A\u7DDA"
  },
  footer: {
    rights: "\u4FDD\u7559\u6240\u6709\u6B0A\u5229",
    dataNote: "\u50F9\u683C\u8207\u8A55\u5206\u5747\u6A19\u8A3B\u4F86\u6E90\u8207\u66F4\u65B0\u6642\u9593",
    community: "\u4E00\u4EBA\u516C\u53F8\u793E\u7FA3",
    privacy: "\u96B1\u79C1\u653F\u7B56",
    terms: "\u670D\u52D9\u689D\u6B3E",
    accountDelete: "\u8A3B\u92B7\u8CEC\u865F"
  },
  common: {
    updatedAt: "\u6578\u64DA\u66F4\u65B0\u65BC {date}",
    viewAll: "\u67E5\u770B\u5168\u90E8",
    readMore: "\u7E7C\u7E8C\u95B2\u8B80",
    empty: "\u66AB\u7121\u6578\u64DA",
    source: "\u6578\u64DA\u4F86\u6E90",
    learnMore: "\u77AD\u89E3\u66F4\u591A"
  },
  plans: {
    title: "AI \u7DE8\u7A0B\u5957\u9910\u5C0D\u6BD4",
    seoTitle: "AI \u7DE8\u7A0B\u5957\u9910\u8207\u5B98\u65B9\u8A02\u95B2\u5C0D\u6BD4 - Coding Plan & Token Plan",
    seoDescription: "\u5C0D\u6BD4\u5404\u5BB6 AI \u7DE8\u7A0B\u8A02\u95B2 (Coding Plan) \u8207 Token \u8CC7\u6E90\u5305\u7684\u50F9\u683C\u3001\u984D\u5EA6\u9650\u5236\u3001\u652F\u6301\u6A21\u578B\u8207\u512A\u7F3A\u9EDE"
  },
  skills: {
    title: "Hoxi Agent \u6280\u80FD\u5EAB",
    subtitle: "\u53EF\u76F4\u63A5\u88DD\u9032 Hoxi \u684C\u9762\u7AEF\u7684 Agent Skill\uFF1A\u6BCF\u689D\u53EA\u767C\u5E03\u5143\u6578\u64DA\uFF0C\u5B89\u88DD\u6642\u4E0B\u8F09 SKILL.md\u3001\u6821\u9A57 SHA-256 \u5F8C\u5BEB\u5165\u672C\u5730",
    seoTitle: "Hoxi Agent \u6280\u80FD\u5EAB - \u53EF\u76F4\u63A5\u5B89\u88DD\u7684 Agent Skills",
    seoDescription: "Hoxi Agent \u6280\u80FD\u76EE\u9304\uFF1A\u6280\u80FD\u5275\u4F5C\u3001\u7DDA\u4E0A\u904B\u7DAD\u7B49\u53EF\u5B89\u88DD\u6280\u80FD\uFF0C\u684C\u9762\u7AEF\u4E00\u9375\u4E0B\u8F09\u4E26\u6821\u9A57\u6458\u8981",
    downloadApp: "\u4E0B\u8F09 Hoxi",
    installNote: "\u684C\u9762\u7AEF\u6253\u958B\u300C\u6AA2\u67E5\u5668 \u2192 \u6280\u80FD \u2192 \u7DDA\u4E0A\u5E02\u96C6\u300D\u5373\u53EF\u5B89\u88DD\u3002Hoxi \u53EA\u4E0B\u8F09 SKILL.md \u4E26\u6821\u9A57\u6458\u8981\uFF0C\u4E0D\u6703\u81EA\u52D5\u5B89\u88DD\uFF0C\u4E5F\u4E0D\u6703\u57F7\u884C\u9060\u7A0B\u8173\u672C\u3002",
    viewSource: "\u67E5\u770B\u6E90\u78BC",
    empty: "\u6280\u80FD\u5EAB\u6B63\u5728\u6574\u7406\u4E2D"
  },
  tools: {
    title: "\u5168\u68E7\u8207 Agent \u5DE5\u5177\u5EAB",
    heroEyebrow: "{tools} \u9805\u5DE5\u5177 \xB7 {endpoints} \u500B\u63A5\u53E3 \xB7 {providers} \u5BB6\u670D\u52D9\u5546",
    heroLine1: "\u5168\u7DB2 Agent \u5DE5\u5177\uFF0C",
    heroLine2: "\u4E00\u500B\u5DE5\u4F5C\u53F0\u7D71\u4E00\u8ABF\u7528\u3002",
    subtitle: "\u4F60\u7684 Agent \u53EF\u76F4\u63A5\u767C\u73FE\u3001\u6821\u9A57\u4E26\u6309\u6B21\u8ABF\u7528\u7684\u5BE6\u6642\u5DE5\u5177\u8207 API \u76EE\u9304\uFF0C\u540C\u6642\u6536\u9304\u7368\u7ACB\u958B\u767C\u8005\u5168\u68E7\u5EFA\u7AD9\u8207\u51FA\u6D77\u5FC5\u5099\u5957\u4EF6\u3002",
    seoTitle: "Tools \u2014 Agent \u5DE5\u5177\u3001\u6578\u64DA API \u8207\u4E00\u4EBA\u516C\u53F8\u5168\u68E7\u5DE5\u5177\u5EAB | Hoxi",
    seoDescription: "\u6536\u9304 {tools} \u9805\u5DE5\u5177\u3001{endpoints} \u500B\u5DF2\u9A57\u8B49\u7684 Agent \u6578\u64DA\u63A5\u53E3\u8207 {providers} \u5BB6\u670D\u52D9\u5546\uFF0C\u652F\u6301\u5728 Hoxi\u3001Claude Code \u8207 MCP \u4E2D\u4E00\u9375\u8ABF\u7528\u3002",
    searchPlaceholder: '\u641C\u7D22\u5DE5\u5177\u76EE\u9304 \u2014 \u8A66\u8A66 "amazon reviews"\u3001"tiktok"\u3001"video gen" \u6216 "apify"',
    allCategories: "\u5168\u90E8",
    showMore: "\u5C55\u958B\u66F4\u591A\u5206\u985E",
    showLess: "\u6536\u8D77\u5206\u985E",
    noMatchTitle: '\u672A\u627E\u5230\u5339\u914D "{query}" \u7684\u5DE5\u5177',
    noMatchDesc: "\u8ACB\u5617\u8A66\u66F4\u63DB\u66F4\u5BEC\u6CDB\u7684\u95DC\u9375\u8A5E\u6216\u5207\u63DB\u5DE6\u5074\u5206\u985E\u3002",
    emptyTitle: "\u66AB\u7121\u5DE5\u5177",
    emptyDesc: "\u8A72\u5206\u985E\u4E0B\u9084\u6C92\u6709\u6536\u9304\u5DE5\u5177\u3002",
    markupFootnote: "* \u5E36\u661F\u865F\u6A19\u8A18\u7684\u5206\u985E\u4E2D\uFF0C\u90E8\u5206\u5DE5\u5177\u5305\u542B\u5C11\u91CF\u5E73\u53F0\u901A\u9053\u8CBB\uFF0C\u9EDE\u64CA\u5361\u7247\u67E5\u770B\u5404\u63A5\u53E3\u660E\u7D30\u3002",
    zeroMarkup: "0 \u52A0\u50F9",
    zeroMarkupTip: "\u96F6\u5E73\u53F0\u52A0\u50F9\uFF0C\u6309\u4E0A\u6E38\u670D\u52D9\u5546\u6A19\u6E96\u55AE\u50F9\u8A08\u8CBB\u3002",
    zeroMarkupPartialTip: "\u8A72\u5206\u985E\u4E0B\u7D55\u5927\u591A\u6578\u63A5\u53E3\u96F6\u5E73\u53F0\u52A0\u50F9\uFF0C\u5C11\u6578\u63A5\u53E3\u542B\u901A\u9053\u8CBB\u3002",
    giveToAgent: "\u8907\u88FD\u4EE5\u4E0B\u6307\u4EE4\u4EA4\u7D66\u4F60\u7684 Agent \u5373\u53EF\u958B\u59CB\u4F7F\u7528",
    copyPrompt: "\u8907\u88FD\u6307\u4EE4",
    copied: "\u5DF2\u8907\u88FD",
    endpointsTitle: "\u53EF\u8ABF\u7528\u63A5\u53E3 (Endpoints)",
    useCasesTitle: "\u7528\u4F60\u7684 Agent \u8A66\u8A66\u9019\u4E9B\u5BE6\u6230\u4EFB\u52D9",
    relatedCategories: "\u6240\u5C6C\u8207\u95DC\u806F\u5206\u985E",
    visitWebsite: "\u8A2A\u554F\u5B98\u7DB2",
    viewDocs: "\u63A5\u53E3\u6587\u6A94",
    closeModal: "\u95DC\u9589\u8A73\u60C5",
    kindCategory: "\u6578\u64DA\u8207\u5DE5\u5177\u96C6",
    kindProvider: "\u8A8D\u8B49\u670D\u52D9\u5546",
    kindSaas: "\u5168\u68E7\u5FC5\u88DD"
  },
  product: {
    menu: "\u7522\u54C1",
    scenarios: "\u4F7F\u7528\u5834\u666F",
    resources: "\u8CC7\u6E90",
    docs: "\u5FEB\u901F\u4E0A\u624B",
    soloGuide: "\u4E00\u4EBA\u516C\u53F8\u6307\u5357",
    practice: "\u5BE6\u6230\u6587\u7AE0",
    download: "\u514D\u8CBB\u4E0B\u8F09 Hoxi",
    mobile: "\u67E5\u770B\u624B\u6A5F\u7248",
    watch: "\u770B {mode} \u793A\u7BC4 \xB7 30 \u79D2",
    close: "\u95DC\u9589\u793A\u7BC4",
    note: "Code \u6838\u5FC3\u958B\u6E90 \xB7 \u5B98\u65B9\u684C\u9762\u7248\u5305\u542B Work",
    example: "\u793A\u4F8B\u5C08\u6848",
    demos: "\u5207\u63DB\u793A\u7BC4",
    codeMode: "Code \u5BEB\u7A0B\u5F0F",
    workMode: "Work \u505A\u71DF\u904B",
    workShowcase: "\u8CE3\u5F97\u6700\u591A\u7684\u5546\u54C1\uFF0C\u771F\u7684\u8CFA\u9322\u55CE\uFF1F",
    workPreview: "\u7528 Hoxi Work \u5206\u6790\u92B7\u552E\u5831\u8868\uFF0C\u627E\u51FA\u8CE3\u4E86 120 \u55AE\u537B\u8667\u4E86 480 \u5143\u7684\u5E06\u5E03\u888B\uFF0C\u8A66\u7B97\u5EE3\u544A\u8CBB\uFF0C\u518D\u8349\u64EC\u63A8\u5EE3\u6587\u6848\u548C\u5546\u54C1\u4E3B\u5716",
    workBody: "\u6211\u628A\u672C\u9031\u92B7\u552E\u5831\u8868\u4EA4\u7D66 Work\uFF0C\u767C\u73FE\u5E06\u5E03\u888B\u8CE3\u4E86 120 \u55AE\uFF0C\u6BCF\u55AE\u537B\u8667 4 \u5143\u3002\u63DB\u500B\u5EE3\u544A\u9810\u7B97\uFF0C\u7B97\u7B97\u6BCF\u55AE\u9084\u5269\u591A\u5C11\uFF0C\u518D\u8B93 Work \u70BA\u4E0A\u73ED\u65CF\u64B0\u5BEB\u6587\u6848\u3001\u88FD\u4F5C\u4E3B\u5716\u8349\u7A3F\u3002",
    workAccess: "\u6B64\u4F8B\u4F7F\u7528\u4E0A\u8F09\u7684\u793A\u4F8B\u5831\u8868\uFF0C\u8A66\u7B97\u4E0D\u4EE3\u8868\u5BE6\u969B\u6536\u76CA\u3002\u76F4\u63A5\u9023\u63A5\u5E97\u8216\u9808\u5B89\u88DD\u5C0D\u61C9\u61C9\u7528\u7A0B\u5F0F\u4E26\u6388\u6B0A\u3002",
    sales: "\u5206\u6790\u92B7\u552E\u5831\u8868",
    breakEven: "\u6536\u652F\u5E73\u8861",
    adBudget: "\u5EE3\u544A\u8CBB\u8A66\u7B97",
    creative: "\u6587\u6848\u8207\u4E3B\u5716",
    unitCost: "\u5E06\u5E03\u888B\u552E\u50F9 \xA559\uFF0C\u5165\u8CA8\u3001\u904B\u8CBB\u548C\u5E73\u53F0\u8CBB\u5408\u5171 \xA536\u3002\u8A66\u8A66\u8ABF\u6574\u6BCF\u55AE\u5EE3\u544A\u8CBB\uFF1A",
    currentSpend: "\u672C\u9031",
    targetSpend: "\u6E2C\u8A66\u76EE\u6A19",
    margin: "\u6263\u9664\u4E0A\u8FF0\u6210\u672C\u5F8C\uFF0C\u6BCF\u55AE\u5269\u9918",
    showcase: "\u7528 Hoxi \u958B\u767C Hoxi",
    preview: "\u7528 Hoxi \u4E26\u884C\u958B\u767C\u81EA\u5DF1\u7684 AI \u7528\u91CF\u5100\u8868\u677F\uFF1A\u67E5\u770B Token \u8DA8\u52E2\u3001\u6A21\u578B\u6210\u672C\u548C\u4EFB\u52D9\u6578\uFF0C\u6BD4\u8F03\u7A0B\u5F0F\u78BC\u4E26\u7528\u624B\u6A5F\u5BE9\u6279",
    pause: "\u66AB\u505C\u9810\u89BD",
    resume: "\u64AD\u653E\u9810\u89BD",
    tour: "\u52A0\u901F\u793A\u7BC4 \xB7 \u793A\u4F8B\u6578\u64DA",
    tools: "\u7E7C\u7E8C\u7528\u4F60\u719F\u6089\u7684\u5DE5\u5177\uFF0C\u4E5F\u53EF\u4EE5\u63A5\u5165\u81EA\u5DF1\u7684\u6A21\u578B",
    parallel: "\u4E26\u884C\u958B\u767C",
    parallelTitle: "\u4E0D\u5FC5\u7B49\u4E0A\u4E00\u500B\u4EFB\u52D9\u7D50\u675F",
    parallelBody: "\u70BA Hoxi \u88FD\u4F5C AI \u7528\u91CF\u5100\u8868\u677F\u3002Claude Code \u7E6A\u88FD Token \u8DA8\u52E2\u5716\uFF0CCodex \u7D71\u8A08\u6A21\u578B\u6210\u672C\uFF0CGemini CLI \u6E2C\u8A66\u684C\u9762\u548C\u624B\u6A5F\u7248\u9762\u3002\u6BCF\u9805\u4EFB\u52D9\u5404\u7528\u4E00\u500B Git \u5DE5\u4F5C\u6A39\uFF0C\u4E0D\u5FC5\u53CD\u8986\u5207\u63DB\u5206\u652F\u3002",
    charts: "\u7E6A\u88FD Token \u8DA8\u52E2\u5716",
    metrics: "\u532F\u7E3D\u6A21\u578B\u6210\u672C",
    responsive: "\u6E2C\u8A66\u8DE8\u88DD\u7F6E\u7248\u9762",
    chartsResult: "\u5DF2\u7E6A\u88FD\u6700\u8FD1 30 \u5929\u7684 Token \u7528\u91CF\u8DA8\u52E2\uFF0C\u6B63\u5728\u8ABF\u6574\u6DF1\u8272\u6A21\u5F0F",
    metricsResult: "\u5DF2\u6309\u6A21\u578B\u532F\u7E3D\u6210\u672C\u548C\u4EFB\u52D9\u6578\uFF0C\u6B63\u5728\u8A08\u7B97\u6BCF\u9805\u4EFB\u52D9\u7684\u5E73\u5747\u6210\u672C",
    responsiveResult: "\u6B63\u5728 390px \u548C 1440px \u5BEC\u7684\u8996\u7A97\u6AA2\u67E5\u5716\u8868\u548C\u6307\u6A19\u5361\u7247\u6709\u5426\u8D85\u51FA\u756B\u9762",
    arena: "\u591A\u6A21\u578B\u6BD4\u8F03",
    arenaTitle: "\u540C\u4E00\u500B\u9700\u6C42\uFF0C\u4E0D\u540C\u7684\u89E3\u6CD5",
    arenaBody: "\u4ECA\u5929\u9084\u672A\u57F7\u884C\u4EFB\u52D9\uFF0C\u5E73\u5747\u6210\u672C\u537B\u986F\u793A\u70BA NaN\u3002\u8B93\u4E09\u500B\u6A21\u578B\u5206\u5225\u4FEE\u6B63\uFF0C\u6BD4\u8F03\u7A0B\u5F0F\u78BC\u5DEE\u7570\u548C\u6E2C\u8A66\u7D50\u679C\uFF0C\u518D\u9078\u4E00\u500B\u65B9\u6848\u3002",
    pick: "\u9078\u64C7\u6B64\u65B9\u6848",
    chosen: "\u5DF2\u9078\u64C7 {model} \u7684\u65B9\u6848",
    previewOnly: "\u50C5\u4F9B\u793A\u7BC4\uFF0C\u4E0D\u6703\u4FEE\u6539\u7A0B\u5F0F\u78BC",
    handoff: "\u8DE8\u5DE5\u5177\u63A5\u529B",
    handoffTitle: "\u63DB\u5DE5\u5177\uFF0C\u63A5\u7E8C\u4E0A\u6B21\u7684\u9032\u5EA6",
    handoffBody: "Claude Code \u984D\u5EA6\u7528\u5B8C\uFF1F\u5C07\u73FE\u6709\u5C0D\u8A71\u4EA4\u7D66 Codex\uFF0C\u5E36\u4E0A\u4EFB\u52D9\u80CC\u666F\u548C\u4FEE\u6539\u8A18\u9304\uFF0C\u7E7C\u7E8C\u6AA2\u67E5\u907A\u6F0F\u7684\u908A\u754C\u60C5\u6CC1\u3002",
    handoffFrom: "Token \u8DA8\u52E2\u5716\u5DF2\u5B8C\u6210\uFF0C\u7B49\u5F85\u8986\u6838",
    handoffTo: "\u6B63\u5728\u6AA2\u67E5\u6C92\u6709\u7528\u91CF\u8A18\u9304\u6642\u7684\u5716\u8868\u986F\u793A",
    continue: "\u4EA4\u7D66 Codex",
    reset: "\u91CD\u65B0\u793A\u7BC4",
    remote: "\u624B\u6A5F\u9059\u63A7",
    remoteTitle: "\u96E2\u958B\u96FB\u8166\uFF0C\u4ECD\u80FD\u628A\u95DC",
    remoteBody: "\u914D\u5C0D\u624B\u6A5F\uFF0C\u67E5\u770B\u4EFB\u52D9\u9032\u5EA6\u548C\u7A0B\u5F0F\u78BC\u5DEE\u7570\u3002\u9700\u8981\u4F60\u78BA\u8A8D\u7684\u64CD\u4F5C\u5148\u66AB\u505C\uFF0C\u7B49\u4F60\u5728\u624B\u6A5F\u4E0A\u5BE9\u6279\u5F8C\u518D\u7E7C\u7E8C\u3002",
    pending: "\u5F85\u5BE9\u6279",
    approved: "\u5DF2\u5141\u8A31\u672C\u6B21\u64CD\u4F5C",
    rejected: "\u5DF2\u62D2\u7D55\u672C\u6B21\u64CD\u4F5C",
    approve: "\u5141\u8A31\u4E00\u6B21",
    reject: "\u62D2\u7D55",
    control: "\u7A0B\u5F0F\u78BC\u3001\u6A21\u578B\u548C\u6B0A\u9650\uFF0C\u7531\u4F60\u638C\u63A7",
    native: "\u539F\u751F\u684C\u9762\u61C9\u7528\u7A0B\u5F0F",
    nativeBody: "\u5167\u7F6E Go \u5F15\u64CE\uFF0C\u7121\u9700\u984D\u5916\u5B89\u88DD\u7DE8\u7A0B CLI\u3002",
    keys: "\u81EA\u5099 API Key \u6216\u57F7\u884C\u672C\u6A5F\u6A21\u578B\uFF0C\u6309\u4EFB\u52D9\u9078\u64C7\u3002",
    source: "\u958B\u6E90\u6838\u5FC3\u53EF\u81EA\u884C\u5EFA\u7F6E\uFF0C\u5BE9\u6279\u8207\u8B8A\u66F4\u8A18\u9304\u53EF\u5728\u672C\u6A5F\u67E5\u770B\u3002",
    architecture: "\u67E5\u770B\u6280\u8853\u67B6\u69CB",
    start: "\u6253\u958B\u5C08\u6848\uFF0C\u8B93\u7B2C\u4E00\u500B Agent \u958B\u5DE5"
  },
  home: {
    heroBadge: "\u672C\u6A5F\u512A\u5148\u7684 AI \u5DE5\u4F5C\u53F0",
    titleLine1: "\u5BEB\u597D\u7A0B\u5F0F\uFF0C",
    titleLine2: "\u505A\u597D\u751F\u610F",
    title: "Hoxi \u2014 \u672C\u6A5F AI \u5DE5\u4F5C\u53F0\uFF1AClaude Code\u3001Codex \u4E26\u884C\u958B\u767C\u8207\u96FB\u5546\u5354\u540C\u71DF\u904B",
    subtitle: "\u5728 Code \u88CF\uFF0C\u8B93 Claude Code \u548C Codex \u540C\u6642\u5BEB\u7A0B\u5F0F\u3001\u8DD1\u6E2C\u8A66\u3002\u5207\u63DB\u5230 Work\uFF0C\u5206\u6790\u8A02\u55AE\u3001\u7B97\u6E05\u5229\u6F64\u3001\u88FD\u4F5C\u63A8\u5EE3\u7D20\u6750\u3002",
    authorIntro: "\u6211\u81EA\u5DF1\u7DAD\u8B77 GoPanel\uFF0C\u4E5F\u5728\u505A\u8F15\u92EA AI \u548C\u9019\u500B\u7AD9",
    sections: {
      codingLeaderboard: "\u{1F3C6} \u500B\u4EBA\u4F7F\u7528\u9AD4\u611F\u6392\u540D",
      codingNote: "\u65E5\u5E38\u5BEB\u4EE3\u78BC\u771F\u5BE6\u9AD4\u611F\u6392\u5E8F\uFF0C\u9644\u5BE6\u6230\u9EDE\u8A55\u8207\u6027\u50F9\u6BD4",
      gateways: "\u5168\u90E8\u4E2D\u8F49\u7AD9",
      gatewaysNote: "\u771F\u5BE6 API \u6301\u7E8C\u63A2\u6E2C\u5EF6\u9072\u3001\u5728\u7DDA\u7387\u8207\u6A21\u578B\u4E00\u81F4\u6027\uFF0C\u7BE9\u9078\u4F4E\u5EF6\u9072\u3001\u9AD8\u6027\u50F9\u6BD4\u7684\u53EF\u9760\u5C08\u7DDA",
      plans: "\u{1F4E6} \u7DE8\u7A0B\u5957\u9910\u8207 Coding Plan",
      plansNote: "\u6309\u91CF\u8207\u5305\u6708\u5C0D\u6BD4\uFF0C\u544A\u5225\u6D77\u5916\u5361\u9580\u6ABB\u548C\u5C01\u865F\u98A8\u96AA",
      posts: "\u5BE6\u6230\u535A\u5BA2",
      postsNote: "\u4E00\u4EBA\u516C\u53F8\u5DE5\u4F5C\u6D41\u3001\u5546\u696D\u8B8A\u73FE\u8986\u76E4\u8207\u907F\u5751\u5BE6\u9304",
      picks: "\u672C\u9031\u63A8\u85A6",
      leaderboard: "\u5168\u91CF\u6A21\u578B\u699C\u55AE",
      about: "\u95DC\u65BC\u7AD9\u9577",
      categories: "\u699C\u55AE\u5206\u985E",
      data: "\u6578\u64DA\u6982\u6CC1"
    },
    moreCodingModels: "\u67E5\u770B\u5B8C\u6574\u4EE3\u78BC\u6A21\u578B\u8A55\u5206",
    viewGateways: "\u67E5\u770B\u4E2D\u8F49\u7AD9\u5BE6\u6E2C\u8207\u8A55\u6E2C",
    viewPlans: "\u67E5\u770B\u5B8C\u6574 Coding Plan \u8207\u7DE8\u7A0B\u5957\u9910",
    picksNote: "\u4EE5\u300C{scene}\u300D\u9019\u500B\u6700\u5E38\u898B\u7684\u5834\u666F\u70BA\u4F8B\uFF0C\u5F9E\u4E0D\u8A08\u6210\u672C\u5230\u6975\u7701\u5404\u7D66\u4E00\u500B\u9078\u64C7\u3002\u5176\u4ED6\u5834\u666F\u898B\u7701\u9322\u6307\u5357",
    moreScenes: "\u67E5\u770B\u5168\u90E8\u5834\u666F\u63A8\u85A6",
    viewFullTable: "\u67E5\u770B\u5B8C\u6574\u699C\u55AE",
    postsEmpty: "\u9084\u6C92\u6709\u6587\u7AE0",
    dataSummary: "\u5DF2\u6536\u9304 {count} \u500B\u6A21\u578B\u3001{vendors} \u5BB6\u5EE0\u5546\uFF0C\u50F9\u683C\u53D6\u81EA\u5EE0\u5546\u5B98\u65B9\u5B9A\u50F9\u9801\uFF0C\u8A55\u5206\u53D6\u81EA Artificial Analysis",
    method: {
      title: "\u6578\u64DA\u5F9E\u54EA\u4F86",
      viewAbout: "\u5B8C\u6574\u53E3\u5F91",
      source: "\u50F9\u683C\u548C\u898F\u683C\u6211\u5F9E\u5EE0\u5546\u5B98\u65B9\u5B9A\u50F9\u9801\u9010\u689D\u6284\u9304\uFF0C\u80FD\u529B\u8A55\u5206\u53D6\u81EA Artificial Analysis\uFF0C\u6BCF\u689D\u90FD\u6A19\u4E86\u6838\u5C0D\u65E5\u671F",
      missing: "\u67E5\u4E0D\u5230\u7684\u5B57\u6BB5\u4E00\u5F8B\u7559\u7A7A\uFF0C\u4E0D\u778E\u731C\u7740\u586B",
      update: "\u6578\u64DA\u6211\u4E00\u500B\u4EBA\u7DAD\u8B77\uFF0C\u6703\u6709\u6EEF\u5F8C\u3002\u6B63\u5F0F\u6838\u7B97\u524D\u8ACB\u4EE5\u5EE0\u5546\u9801\u9762\u70BA\u6E96"
    },
    pending: "\u6578\u64DA\u5C64\u5C07\u5728\u5F8C\u7E8C\u968E\u6BB5\u63A5\u5165\uFF0C\u7576\u524D\u70BA\u9AA8\u67B6\u9810\u89BD"
  },
  categories: {
    overall: "\u7D9C\u5408",
    cheapest: "\u50F9\u683C\u6700\u4F4E\u512A\u5148",
    value: "\u6027\u50F9\u6BD4",
    fastest: "\u6700\u5FEB",
    context: "\u9577\u4E0A\u4E0B\u6587",
    coding: "\u7DE8\u7A0B",
    chinese: "\u4E2D\u6587"
  },
  models: {
    title: "AI \u6A21\u578B\u6392\u884C\u699C",
    subtitle: "\u5927\u6A21\u578B\u8A72\u7528\u54EA\u500B\uFF1F\u54EA\u500B\u6700\u5212\u7B97\uFF1F\u6211\u628A\u5BEB\u4EE3\u78BC\u9AD4\u611F\u3001\u8DD1\u5206\u548C\u771F\u5BE6\u50F9\u683C\u5168\u64FA\u5728\u9019\uFF0C\u76F4\u63A5\u4F86\u6284\u4F5C\u696D",
    seoTitle: "AI \u6A21\u578B\u6392\u884C\u699C - \u80FD\u529B\u8A55\u5206\u8207\u50F9\u683C\u5C0D\u6BD4",
    seoDescription: "\u4E2D\u6587 AI \u6A21\u578B\u6392\u884C\u699C\uFF1A\u7D9C\u5408\u8A55\u5206\u3001\u8F38\u5165\u8F38\u51FA\u50F9\u683C\u3001\u6DF7\u5408\u50F9\u3001\u6027\u50F9\u6BD4\u3001\u8F38\u51FA\u901F\u5EA6\u8207\u4E0A\u4E0B\u6587\u9577\u5EA6\u6A6B\u5411\u5C0D\u6BD4\uFF0C\u6578\u64DA\u6A19\u8A3B\u4F86\u6E90\u8207\u6838\u5C0D\u65E5\u671F",
    tabsLabel: "\u699C\u55AE\u5206\u985E",
    tabs: {
      overall: "\u7D9C\u5408",
      value: "\u6027\u50F9\u6BD4",
      cheapest: "\u50F9\u683C\u6700\u4F4E\u512A\u5148",
      fastest: "\u6700\u5FEB",
      context: "\u9577\u4E0A\u4E0B\u6587"
    },
    columns: {
      model: "\u6A21\u578B",
      overall: "\u7D9C\u5408\u5206",
      input: "\u8F38\u5165\u50F9",
      output: "\u8F38\u51FA\u50F9",
      blended: "\u6DF7\u5408\u50F9",
      value: "\u6027\u50F9\u6BD4",
      tps: "\u901F\u5EA6",
      ttft: "\u9996\u5B57\u5EF6\u9072",
      context: "\u4E0A\u4E0B\u6587"
    },
    filters: {
      vendor: "\u5EE0\u5546",
      reasoning: "\u985E\u578B",
      reasoningOnly: "\u50C5\u63A8\u7406\u6A21\u578B",
      maxPrice: "\u6DF7\u5408\u50F9\u4E0A\u9650",
      noLimit: "\u4E0D\u9650",
      reset: "\u6E05\u7A7A\u7BE9\u9078",
      scenePresets: "\u5834\u666F\u9810\u8A2D\uFF1A"
    },
    count: "\u986F\u793A {shown} / {total} \u500B\u6A21\u578B",
    modelCount: "\u6536\u9304 {count} \u500B\u6A21\u578B",
    searchPlaceholder: "\u641C\u7D22\u6A21\u578B\u540D\u6216\u5EE0\u5546\uFF08\u5982 Claude\u3001DeepSeek\u3001Flash\uFF09...",
    podiumTitle: "\u4E09\u500B\u5E38\u7528\u9078\u64C7",
    podiumDesc: "\u6309\u7D9C\u5408\u5206\u3001\u6027\u50F9\u6BD4\u548C\u901F\u5EA6\u5404\u6311\u4E00\u500B\uFF0C\u90FD\u662F\u5F9E\u699C\u55AE\u6578\u64DA\u88CF\u7B97\u51FA\u4F86\u7684",
    viewMode: {
      table: "\u8868\u683C",
      cards: "\u5361\u7247"
    },
    scenes: {
      all: "\u5168\u90E8",
      coding: "\u5BEB\u4EE3\u78BC\u4E3B\u529B",
      reasoning: "\u6DF1\u5EA6\u601D\u8003",
      budget: "\u767D\u83DC\u50F9\u5E73\u66FF (\u2264\xA52)",
      longContext: "\u767E\u842C\u9577\u6587\u672C"
    },
    compareDrawer: {
      selected: "\u5DF2\u9078 {count} \u6B3E\u6A21\u578B",
      checkedCount: "\u5DF2\u52FE\u9078 {count} \u6B3E\u5C0D\u6BD4",
      pickOneMore: "\u8ACB\u518D\u9078 1 \u6B3E",
      startCompare: "\u958B\u59CB\u6A6B\u5411\u5C0D\u6BD4",
      clear: "\u6E05\u7A7A",
      limitTip: "\u6700\u591A\u53EF\u9078 3 \u6B3E\u6A21\u578B"
    },
    badges: {
      free: "\u514D\u8CBB",
      thinking: "\u601D\u8003",
      deepThinking: "\u6DF1\u5EA6\u601D\u8003"
    },
    card: {
      addedToCompare: "\u5DF2\u52A0\u5C0D\u6BD4",
      addToCompare: "+ \u5C0D\u6BD4",
      overallScore: "\u7D9C\u5408\u5206",
      blendedPrice: "\u6DF7\u5408\u55AE\u50F9",
      inputOutput: "\u8F38\u5165 / \u8F38\u51FA",
      contextWindow: "\u4E0A\u4E0B\u6587\u7A97\u53E3",
      throughput: "\u8F38\u51FA\u541E\u5410\u901F\u5EA6",
      viewReview: "\u67E5\u770B\u5B8C\u6574\u8A55\u6E2C"
    },
    noMatch: "\u6C92\u6709\u7B26\u5408\u7576\u524D\u7BE9\u9078\u689D\u4EF6\u7684\u6A21\u578B\uFF0C\u8A66\u8A66\u653E\u5BEC\u50F9\u683C\u4E0A\u9650\u6216\u53D6\u6D88\u5EE0\u5546\u7BE9\u9078"
  },
  model: {
    seoTitle: "{name} - \u50F9\u683C\u3001\u8A55\u5206\u8207\u9078\u578B\u5EFA\u8B70",
    offerDescription: "\u6BCF\u767E\u842C\u8F38\u5165 tokens \u7684\u5B98\u65B9\u6A19\u50F9",
    scores: "\u80FD\u529B\u8A55\u5206",
    scoreNote: "\u7D9C\u5408\u5206\u53D6\u81EA Artificial Analysis \u7684 Intelligence Index\uFF0C\u5B83\u662F\u4E00\u500B\u7D9C\u5408\u6307\u6578\u800C\u975E\u767E\u5206\u5236\uFF0C\u7576\u524D\u699C\u9996\u7D04 63 \u5206",
    scoreMissing: "\u8A72\u6A21\u578B\u672A\u51FA\u73FE\u5728 Artificial Analysis \u7576\u524D\u699C\u55AE\u524D 25 \u540D\u4E2D\uFF0C\u6240\u4EE5\u6211\u9019\u88CF\u66AB\u6642\u6C92\u6709\u5B83\u7684\u7B2C\u4E09\u65B9\u8A55\u5206\u3002\u9019\u7D55\u4E0D\u4EE3\u8868\u5B83\u80FD\u529B\u5DEE\uFF0C\u53EA\u4EE3\u8868\u7F3A\u5C11\u7D71\u4E00\u7DAD\u5EA6\u7684\u516C\u958B\u6E2C\u8A66\u6578\u64DA",
    scoreDimensions: {
      overall: "\u7D9C\u5408",
      coding: "\u7DE8\u7A0B",
      reasoning: "\u63A8\u7406",
      chinese: "\u4E2D\u6587",
      agentic: "Agent"
    },
    variantNote: "\u6211\u9019\u88CF\u53D6\u7528\u7684\u662F\u300C{variant}\u300D\u63A8\u7406\u6A94\u4F4D\u7684\u6578\u64DA\uFF1B\u540C\u4E00\u6A21\u578B\u63DB\u4E86\u6A94\u4F4D\uFF0C\u901F\u5EA6\u8207\u8868\u73FE\u90FD\u6703\u6709\u660E\u986F\u5DEE\u7570",
    pricing: "\u50F9\u683C\u660E\u7D30",
    priceItem: "\u9805\u76EE",
    priceOfficial: "\u5B98\u65B9\u6A19\u50F9",
    priceInput: "\u8F38\u5165",
    priceOutput: "\u8F38\u51FA",
    priceCacheRead: "\u7DE9\u5B58\u547D\u4E2D",
    priceCacheWrite: "\u7DE9\u5B58\u5BEB\u5165",
    maxOutput: "\u6700\u5927\u8F38\u51FA",
    priceNote: "\u55AE\u4F4D\u70BA\u6BCF\u767E\u842C tokens\u3002\u6298\u7B97\u5F8C\u7684\u6DF7\u5408\u50F9\u70BA \xA5{blended}\uFF08\u7F8E\u5143\u6309 1 USD = {rate} CNY \u8A08\uFF0C\u532F\u7387\u6838\u5C0D\u65BC {date}\uFF09\u3002\u986F\u793A\u70BA\u300C\u2014\u300D\u8868\u793A\u5EE0\u5546\u672A\u516C\u4F48\u8A72\u9805\u6216\u4E0D\u6309\u8A72\u65B9\u5F0F\u8A08\u8CBB",
    perMillion: "\u6BCF\u767E\u842C tokens",
    tpsUnit: "tokens/\u79D2",
    noData: "\u66AB\u7121\u53EF\u6838\u5BE6\u6578\u64DA",
    scenes: "\u9069\u7528\u5834\u666F",
    highlights: "\u512A\u9EDE",
    caveats: "\u6CE8\u610F\u4E8B\u9805",
    backToList: "\u8FD4\u56DE\u699C\u55AE",
    tags: {
      reasoning: "\u63A8\u7406\u6A21\u578B",
      openWeights: "\u958B\u653E\u6B0A\u91CD",
      image: "\u5716\u7247\u8F38\u5165",
      audio: "\u97F3\u983B\u8F38\u5165",
      video: "\u8996\u983B\u8F38\u5165",
      free: "\u514D\u8CBB"
    },
    alternatives: {
      stronger: "\u540C\u50F9\u4F4D\u66F4\u5F37",
      cheaper: "\u540C\u6C34\u5E73\u66F4\u4FBF\u5B9C",
      neighbors: "\u50F9\u683C\u76F8\u8FD1",
      neighborsNote: "\u8A72\u6A21\u578B\u6C92\u6709\u53EF\u6838\u5BE6\u7684\u7D9C\u5408\u5206\uFF0C\u7121\u6CD5\u505A\u80FD\u529B\u5C0D\u6BD4\uFF0C\u9019\u88CF\u6309\u6DF7\u5408\u50F9\u63A5\u8FD1\u7A0B\u5EA6\u63A8\u85A6"
    },
    blendedShort: "\u6DF7\u5408\u50F9",
    scoreShort: "\u7D9C\u5408\u5206"
  },
  compare: {
    title: "\u6A21\u578B\u5C0D\u6BD4",
    subtitle: "\u628A\u5169\u5230\u56DB\u500B\u5019\u9078\u4E26\u6392\u64FA\u958B\u770B\u3002\u9078\u64C7\u6703\u5BEB\u9032\u7DB2\u5740\uFF0C\u4E00\u689D\u93C8\u63A5\u5C31\u80FD\u628A\u5C0D\u6BD4\u7D50\u679C\u767C\u7D66\u5225\u4EBA",
    seoTitle: "AI \u6A21\u578B\u5C0D\u6BD4 - \u53C3\u6578\u8207\u50F9\u683C\u4E26\u6392\u770B",
    seoTitleWith: "{names} \u5C0D\u6BD4",
    seoDescriptionWith: "{names} \u5168\u7DAD\u5EA6\u5C0D\u6BD4\uFF1A\u7D9C\u5408\u5F97\u5206\u3001\u8F38\u5165\u8F38\u51FA\u50F9\u683C\u3001\u6DF7\u5408\u55AE\u50F9\u3001\u4E0A\u4E0B\u6587\u9577\u5EA6\u8207\u63A8\u7406\u901F\u5EA6\u9762\u5C0D\u9762\u6BD4\u5C0D",
    seoKeywords: "AI \u6A21\u578B\u5C0D\u6BD4, \u5927\u6A21\u578B\u50F9\u683C\u5C0D\u6BD4, \u6A21\u578B\u53C3\u6578\u5C0D\u6BD4, API \u55AE\u50F9\u5C0D\u6BD4",
    pick: "\u9078\u64C7\u8981\u5C0D\u6BD4\u7684\u6A21\u578B\uFF08\u6700\u591A {max} \u500B\uFF09",
    overflow: "\u4E00\u6B21\u6700\u591A\u5C0D\u6BD4 {max} \u500B\u6A21\u578B\uFF0C\u591A\u51FA\u7684\u5DF2\u5FFD\u7565\u2014\u2014\u518D\u591A\u5C31\u64E0\u6210\u4E00\u5718\u4E86",
    needMore: "\u81F3\u5C11\u9078\u5169\u500B\u6A21\u578B\u624D\u80FD\u5C0D\u6BD4",
    field: "\u5C0D\u6BD4\u9805",
    modalities: "\u8F38\u5165\u6A21\u614B",
    summary: "\u4E00\u53E5\u8A71",
    yes: "\u662F",
    no: "\u5426",
    billingTitle: "\u8A08\u8CBB\u5DEE\u7570"
  },
  changes: {
    title: "\u6A21\u578B\u8B8A\u66F4\u6D41\u6C34",
    subtitle: "\u50F9\u683C\u8ABF\u6574\u3001\u4FC3\u92B7\u8D77\u6B62\u3001\u65B0\u6536\u9304\u8207\u4E0B\u7DDA\u3002\u9078\u5C0D\u6A21\u578B\u4E4B\u5F8C\uFF0C\u6700\u5BB9\u6613\u8B93\u4EBA\u88AB\u8CEC\u55AE\u6253\u500B\u63AA\u624B\u4E0D\u53CA\u7684\u5C31\u662F\u9019\u4E9B",
    seoTitle: "AI \u6A21\u578B\u50F9\u683C\u8B8A\u66F4\u8A18\u9304\u8207\u9810\u544A",
    seoDescription: "\u8DDF\u8E64\u5404\u5BB6 AI \u6A21\u578B\u7684\u50F9\u683C\u8ABF\u6574\u3001\u4FC3\u92B7\u5230\u671F\u3001\u65B0\u6A21\u578B\u6536\u9304\u8207\u4E0B\u7DDA\uFF0C\u542B\u5DF2\u516C\u4F48\u7684\u672A\u4F86\u8B8A\u5316\u9810\u544A",
    asOf: "\u622A\u81F3 {date}",
    upcoming: "\u5DF2\u77E5\u5C07\u767C\u751F",
    upcomingNote: "\u9019\u4E9B\u662F\u5EE0\u5546\u5DF2\u7D93\u516C\u4F48\u3001\u4F46\u6563\u843D\u5728\u5404\u5BB6\u5B9A\u50F9\u9801\u8173\u8A3B\u88CF\u7684\u8B8A\u5316\u3002\u8DDD\u96E2\u5230\u671F\u4E0D\u5230 30 \u5929\u7684\u6A19\u7D05",
    upcomingEmpty: "\u7576\u524D\u6536\u9304\u7684\u6A21\u578B\u88CF\uFF0C\u6C92\u6709\u5DF2\u516C\u4F48\u78BA\u5207\u65E5\u671F\u7684\u50F9\u683C\u8B8A\u5316",
    history: "\u5DF2\u767C\u751F\u7684\u8B8A\u66F4",
    historyNote: "\u9019\u88CF\u53EA\u8A18\u6211\u81EA\u5DF1\u771F\u5BE6\u6838\u5C0D\u904E\u7684\u8B8A\u5316\uFF0C\u5F9E\u958B\u59CB\u6536\u9304\u90A3\u5929\u7B97\u8D77\uFF0C\u4E0D\u505A\u8FFD\u6EAF\u3002\u7A7A\u767D\u6642\u6BB5\u5C31\u662F\u7A7A\u767D\u2014\u2014\u7DE8\u4E00\u6BB5\u8C50\u6EFF\u7684\u6B77\u53F2\u5F88\u5BB9\u6613\uFF0C\u4F46\u90A3\u6A23\u6211\u81EA\u5DF1\u90FD\u4E0D\u6703\u518D\u4FE1\u9019\u500B\u7AD9",
    historyEmpty: "\u9084\u6C92\u6709\u8A18\u9304\u5230\u8B8A\u66F4",
    daysLeft: "\u9084\u6709 {days} \u5929\uFF08{date}\uFF09",
    today: "\u5C31\u662F\u4ECA\u5929",
    noDate: "\u672A\u516C\u4F48\u5230\u671F\u65E5",
    effect: {
      rise: "\u5230\u671F\u5F8C\u50F9\u683C\u5F9E {from} \u6F32\u5230 {to}\uFF08\u6BCF\u767E\u842C tokens\uFF09",
      riseUnknown: "\u7576\u524D\u50F9 {from}\uFF08\u6BCF\u767E\u842C tokens\uFF09\uFF0C\u5230\u671F\u5F8C\u7684\u50F9\u683C\u5EE0\u5546\u672A\u516C\u4F48",
      discountEnds: "\u9650\u6642\u50F9 {to} \u7D50\u675F\u5F8C\u56DE\u5230\u6A19\u6E96\u50F9 {from}\uFF08\u6BCF\u767E\u842C tokens\uFF09",
      discountEndsUnknown: "\u6A19\u6E96\u50F9 {from}\uFF08\u6BCF\u767E\u842C tokens\uFF09\uFF0C\u9650\u6642\u512A\u60E0\u7D50\u675F\u65E5\u671F\u672A\u516C\u4F48"
    },
    kinds: {
      priceUp: "\u6F32\u50F9",
      priceDown: "\u964D\u50F9",
      modelAdded: "\u65B0\u6536\u9304",
      modelRemoved: "\u4E0B\u7DDA",
      promo: "\u4FC3\u92B7",
      score: "\u8A55\u5206\u66F4\u65B0",
      other: "\u5176\u4ED6"
    }
  },
  switch: {
    indexTitle: "\u63DB\u500B\u66F4\u4FBF\u5B9C\u7684\u6A21\u578B",
    indexSubtitle: "\u9078\u4E00\u500B\u4F60\u6B63\u5728\u7528\u7684\u6A21\u578B\uFF0C\u770B\u770B\u6709\u54EA\u4E9B\u80FD\u66FF\u3001\u80FD\u7701\u591A\u5C11\u3001\u63DB\u904E\u53BB\u8981\u6CE8\u610F\u4EC0\u9EBC",
    indexSeoTitle: "AI \u6A21\u578B\u66FF\u4EE3\u65B9\u6848 - \u63DB\u500B\u66F4\u4FBF\u5B9C\u7684",
    indexNote: "\u6392\u5728\u524D\u9762\u7684\u662F\u55AE\u50F9\u6700\u9AD8\u7684\u6A21\u578B\u2014\u2014\u6703\u770B\u9019\u4E00\u9801\u7684\u4EBA\u591A\u534A\u5728\u70BA\u8CEC\u55AE\u767C\u6101\uFF0C\u90A3\u6279\u7684\u66FF\u4EE3\u7A7A\u9593\u4E5F\u6700\u5927",
    groups: {
      expensive: "\u8CB4\u6A94\uFF08\u6DF7\u5408\u50F9 \xA530 \u4EE5\u4E0A\uFF09",
      mid: "\u4E2D\u6A94\uFF08\xA510\u201330\uFF09",
      cheap: "\u4FBF\u5B9C\u6A94\uFF08\xA510 \u4EE5\u4E0B\uFF09"
    },
    title: "{name} \u7684\u4FBF\u5B9C\u66FF\u4EE3",
    subtitle: "\u548C {name} \u80FD\u529B\u76F8\u7576\u6216\u5920\u7528\u3001\u4F46\u66F4\u4FBF\u5B9C\u7684\u9078\u64C7\uFF0C\u4EE5\u53CA\u63DB\u904E\u53BB\u4E4B\u524D\u8A72\u77E5\u9053\u7684\u8A08\u8CBB\u5DEE\u7570",
    seoTitle: "{name} \u7684\u4FBF\u5B9C\u66FF\u4EE3\u65B9\u6848 - \u80FD\u7701\u591A\u5C11\u3001\u600E\u9EBC\u63DB",
    seoDescription: "{name} \u6709\u54EA\u4E9B\u66F4\u4FBF\u5B9C\u7684\u66FF\u4EE3\u6A21\u578B\uFF1F\u5C0D\u6BD4\u7D9C\u5408\u5206\u3001\u6DF7\u5408\u50F9\u8207\u8A08\u8CBB\u5DEE\u7570\uFF0C\u9644\u63DB\u6A21\u578B\u524D\u7684\u9A57\u8B49\u6B65\u9A5F",
    saves: "\u7701 {percent}%",
    noScore: "\u66AB\u7121\u7D9C\u5408\u5206",
    current: "\u7576\u524D\u6A21\u578B",
    viewDetail: "\u67E5\u770B\u5B8C\u6574\u53C3\u6578",
    otherModels: "\u63DB\u5225\u7684\u6A21\u578B\u770B\u770B",
    none: "\u6309\u7576\u524D\u6578\u64DA\uFF0C\u6C92\u6709\u627E\u5230\u6BD4 {name} \u660E\u986F\u66F4\u4FBF\u5B9C\u53C8\u5920\u7528\u7684\u9078\u64C7\u3002\u5B83\u53EF\u80FD\u672C\u4F86\u5C31\u5728\u6027\u50F9\u6BD4\u524D\u5217",
    sections: {
      cheaper: "\u540C\u6C34\u5E73\u66F4\u4FBF\u5B9C",
      cheaperNote: "\u7D9C\u5408\u5206\u8207\u7576\u524D\u6A21\u578B\u76F8\u7576\u6216\u66F4\u9AD8\uFF0C\u4F46\u50F9\u683C\u66F4\u4F4E\u3002\u9019\u4E00\u6A94\u901A\u5E38\u53EF\u4EE5\u76F4\u63A5\u63DB",
      deepCut: "\u5927\u5E45\u964D\u6A94",
      deepCutNote: "\u4FBF\u5B9C\u5230\u4E94\u5206\u4E4B\u4E00\u4EE5\u4E0B\u3002\u80FD\u529B\u78BA\u5BE6\u6703\u6389\uFF0C\u503C\u4E0D\u503C\u5F97\u53D6\u6C7A\u65BC\u4F60\u7684\u4EFB\u52D9\u2014\u2014\u6211\u624B\u4E0A\u6C92\u6709\u7DE8\u7A0B\u7B49\u5206\u7DAD\u5EA6\u7684\u8A55\u5206\uFF0C\u9019\u500B\u554F\u984C\u6211\u7B54\u4E0D\u4E86\uFF0C\u53EA\u80FD\u9760\u4F60\u81EA\u5DF1\u8A66",
      stronger: "\u540C\u50F9\u4F4D\u66F4\u5F37",
      strongerNote: "\u50F9\u683C\u76F8\u7576\u4F46\u7D9C\u5408\u5206\u66F4\u9AD8\u3002\u5982\u679C\u4F60\u63DB\u6A21\u578B\u7684\u52D5\u6A5F\u662F\u6548\u679C\u4E0D\u5920\uFF0C\u5148\u770B\u9019\u4E00\u6A94",
      neighbors: "\u50F9\u683C\u76F8\u8FD1",
      neighborsNote: "\u7576\u524D\u6A21\u578B\u6C92\u6709\u53EF\u6838\u5BE6\u7684\u7D9C\u5408\u5206\uFF0C\u7121\u6CD5\u505A\u80FD\u529B\u5C0D\u6BD4\uFF0C\u9019\u88CF\u6309\u6DF7\u5408\u50F9\u63A5\u8FD1\u7A0B\u5EA6\u5217\u51FA"
    },
    warnings: {
      tiers: "\u6709\u968E\u68AF\u50F9\uFF1A\u8F38\u5165\u8D85\u904E {value} token \u5F8C\u55AE\u50F9\u6703\u8DF3\u6A94\uFF0C\u9577\u4E0A\u4E0B\u6587\u5834\u666F\u8981\u6309\u5BE6\u969B\u6A94\u4F4D\u91CD\u7B97",
      timeWindows: "\u5206\u6642\u6BB5\u8A08\u50F9\uFF1A{value} \u66F4\u4FBF\u5B9C\uFF0C\u96E2\u7DDA\u4EFB\u52D9\u932F\u5CEF\u8DD1\u80FD\u76F4\u63A5\u7701\u4E00\u622A",
      promo: "{value}",
      batch: "\u6279\u91CF\u63A5\u53E3\u7D04\u70BA\u5E38\u898F\u50F9\u7684 {value}%\uFF0C\u4E0D\u8D95\u6642\u9593\u7684\u4EFB\u52D9\u61C9\u8A72\u8D70\u6279\u91CF",
      cache: "\u7DE9\u5B58\u4E0D\u6309\u5BEB\u5165\u6536\u8CBB\uFF0C\u6539\u6309\u5B58\u5132\u6642\u9577\u8A08\u8CBB\u2014\u2014\u7DE9\u5B58\u7559\u5F97\u8D8A\u4E45\u9019\u7B46\u8D8A\u8CB4\uFF0C\u548C\u6309\u6B21\u6536\u8CBB\u7684\u6A21\u578B\u4E0D\u662F\u4E00\u56DE\u4E8B",
      modality: "{value} \u8F38\u5165\u55AE\u7368\u8A08\u50F9\u4E14\u66F4\u8CB4\uFF0C\u591A\u6A21\u614B\u8CA0\u8F09\u4E0D\u80FD\u6309\u6587\u672C\u55AE\u50F9\u4F30",
      unstructured: "\u8A72\u6A21\u578B\u7684\u8A08\u8CBB\u898F\u5247\u672C\u7AD9\u5C1A\u672A\u7D50\u69CB\u5316\u6838\u5BE6\uFF0C\u53EF\u80FD\u5B58\u5728\u968E\u68AF\u50F9\u6216\u6642\u6BB5\u50F9\uFF0C\u63DB\u4E4B\u524D\u8ACB\u81EA\u884C\u6838\u5C0D\u5B98\u65B9\u5B9A\u50F9\u9801"
    },
    verify: {
      title: "\u63DB\u4E4B\u524D\u5148\u81EA\u5DF1\u9A57\u4E00\u904D",
      step1: "\u6311\u4E09\u5230\u4E94\u500B\u4F60\u771F\u5BE6\u8DD1\u904E\u7684\u4EFB\u52D9\uFF0C\u628A\u539F\u59CB\u8F38\u5165\u539F\u6A23\u9935\u7D66\u5019\u9078\u6A21\u578B",
      step2: "\u4E0D\u770B\u300C\u7B54\u5F97\u597D\u4E0D\u597D\u300D\uFF0C\u53EA\u770B\u300C\u6703\u4E0D\u6703\u7FFB\u8ECA\u300D\uFF1A\u683C\u5F0F\u662F\u5426\u5B88\u7D04\u3001\u9577\u4E0A\u4E0B\u6587\u6709\u6C92\u6709\u4E1F\u7D30\u7BC0\u3001\u5DE5\u5177\u8ABF\u7528\u53C3\u6578\u5C0D\u4E0D\u5C0D",
      step3: "\u628A\u5169\u908A\u8F38\u51FA\u4E26\u6392\u653E\uFF0C\u7FFB\u8ECA\u7387\u8D85\u904E\u4E00\u6210\u5C31\u5225\u63DB\uFF1B\u4E00\u6210\u4EE5\u5167\u53EF\u4EE5\u5148\u5728\u975E\u95DC\u9375\u8DEF\u5F91\u4E0A\u8DD1\u4E00\u9031",
      caveat: "\u9019\u500B\u7D9C\u5408\u5206\u4F86\u81EA\u7B2C\u4E09\u65B9\u901A\u7528\u699C\u55AE\uFF0C\u53CD\u6620\u4E0D\u4E86\u4F60\u624B\u982D\u9019\u500B\u5177\u9AD4\u4EFB\u52D9\u2014\u2014\u9019\u8A71\u6211\u5728\u597D\u5E7E\u9801\u90FD\u8AAC\u904E\uFF0C\u4F46\u9019\u88CF\u6700\u8981\u7DCA\uFF0C\u6240\u4EE5\u518D\u8AAC\u4E00\u904D\u3002\u7701\u4E0B\u7684\u9322\u662F\u5BE6\u6253\u5BE6\u7684\uFF0C\u5920\u4E0D\u5920\u7528\uFF0C\u53EA\u6709\u4F60\u81EA\u5DF1\u8A66\u904E\u624D\u7B97\u6578"
    }
  },
  about: {
    badge: "\u4E00\u4EBA\u516C\u53F8\u767C\u5C55\u6307\u5357",
    title: "\u95DC\u65BC Hoxi",
    subtitle: "\u5584\u7528 AI\uFF0C\u4E00\u4EBA\u6210\u8ECD\uFF0C\u5F9E\u5BB9\u69CB\u5EFA \u2014\u2014 \u4E00\u500B\u5168\u68E7\u5DE5\u7A0B\u5E2B\u7684\u4E00\u4EBA\u516C\u53F8\u5BE6\u8E10\u624B\u8A18",
    seoTitle: "\u95DC\u65BC Hoxi - \u4E00\u4EBA\u516C\u53F8\u767C\u5C55\u6307\u5357\u8207\u7AD9\u9577\u624B\u8A18",
    explore: "\u4E00\u4EBA\u516C\u53F8\u5BE6\u8E10\u5730\u5716",
    githubWriting: "\u500B\u4EBA\u96A8\u7B46\u8207\u300A\u5E95\u5C64\u91CD\u69CB\u300B\uFF08GitHub\uFF09",
    authorName: "\u53EF\u6A02",
    authorRole: "\u4E00\u4EBA\u516C\u53F8\u5BE6\u8E10\u8005",
    authorIntro: "\u6211\u662F\u53EF\u6A02\u3002\u5168\u68E7\u5DE5\u7A0B\u5E2B\uFF0C\u624B\u982D\u7DAD\u8B77\u7740 GoPanel\u3001\u8F15\u92EAAI/\u7368\u7ACB\u7AD9\u7B49\u9805\u76EE\uFF0C\u4EE5\u53CA\u9019\u500B\u7AD9\u9EDE\u3002\u4E0D\u8FFD\u6C42\u878D\u8CC7\u62DB\u4EBA\u7684\u5B8F\u5927\u654D\u4E8B\uFF0C\u6B63\u5728\u8E10\u884C\u9760 AI \u8CE6\u80FD\u7684\u4E00\u4EBA\u516C\u53F8\u9589\u74B0",
    tagSolo: "\u7368\u7ACB\u5168\u68E7\u958B\u767C",
    tagAi: "AI \u964D\u672C\u8207\u6A21\u578B\u9078\u578B",
    tagAudit: "\u771F\u5BE6\u751F\u7522\u5BE6\u6E2C",
    why: {
      title: "\u70BA\u4EC0\u9EBC\u662F\u4E00\u4EBA\u516C\u53F8\uFF1F\u6642\u4EE3\u62D0\u9EDE\u8207\u300C\u4E00\u4EBA\u6210\u8ECD\u300D",
      p1: "\u904E\u53BB\u505A\u8EDF\u4EF6\uFF0C\u7368\u7ACB\u958B\u767C\u8005\u5F80\u5F80\u6703\u649E\u4E0A\u6B98\u9177\u7684\u300C\u4E0D\u53EF\u80FD\u4E09\u89D2\u300D\uFF1A\u61C2\u9700\u6C42\u5BEB\u4E0D\u5B8C\u4EE3\u78BC\uFF0C\u5BEB\u5B8C\u4EE3\u78BC\u4E0D\u6703\u505A\u5BA3\u767C\u7372\u5BA2\uFF0C\u597D\u4E0D\u5BB9\u6613\u4F86\u4E86\u7528\u6237\uFF0C\u53C8\u88AB\u8907\u96DC\u7684\u904B\u7DAD\u76E3\u63A7\u3001\u5BA2\u670D\u5DE5\u55AE\u548C\u9AD8\u6602\u7684\u670D\u52D9\u5668\u8CEC\u55AE\u62D6\u5F97\u7126\u982D\u721B\u984D\u3002\u6700\u5F8C\u4E00\u500B\u4EBA\u6D3B\u6210\u4E86\u4E00\u652F\u968A\u4F0D\uFF0C\u4F46\u7D2F\u5F97\u534A\u6B7B",
      p2: "\u73FE\u5728\u60C5\u6CC1\u8B8A\u4E86\u3002\u4EE5\u5927\u6A21\u578B\u548C Agent \u70BA\u4EE3\u8868\u7684 AI \u6280\u8853\uFF0C\u7B2C\u4E00\u6B21\u628A\u7814\u767C\u548C\u4EA4\u4ED8\u7684\u908A\u969B\u6210\u672C\u58D3\u5230\u4E86\u6975\u4F4E\u3002\u5584\u7528 AI\uFF0C\u4E00\u500B\u4EBA\u7684\u8A8D\u77E5\u548C\u57F7\u884C\u529B\u5C31\u80FD\u88AB\u653E\u5927\u6210\u4E00\u500B 5 \u5230 10 \u4EBA\u7684\u7CBE\u5E79\u6230\u968A\u3002\u300C\u4E00\u4EBA\u6210\u8ECD\u300D\u4E0D\u518D\u662F\u6587\u5B78\u4FEE\u8FAD\uFF0C\u800C\u662F\u6211\u5011\u9019\u4E00\u4EE3\u6280\u8853\u4EBA\u548C\u8D85\u7D1A\u500B\u9AD4\u6700\u771F\u5BE6\u7684\u751F\u5B58\u7BC4\u5F0F"
    },
    pillars: {
      title: "\u9019\u500B\u7AD9\u80FD\u70BA\u4F60\u63D0\u4F9B\u4EC0\u9EBC\uFF1A\u4E00\u4EBA\u516C\u53F8\u7684\u56DB\u6839\u652F\u67F1",
      p1: "1. \u6E2C\u4E00\u6E2C\u80FD\u529B\u77ED\u677F\uFF08\u80FD\u529B\u6E2C\u8A55\uFF09\uFF1A\u5F9E\u6253\u5DE5\u4EBA\u5230\u7368\u7ACB\u7D93\u71DF\uFF0C\u6700\u6015\u7684\u662F\u4E0D\u77E5\u9053\u81EA\u5DF1\u7F3A\u4EC0\u9EBC\u3002\u6211\u628A\u4E00\u4EBA\u516C\u53F8\u7684\u80FD\u529B\u62C6\u6210\u7522\u54C1\u3001\u6280\u8853\u3001\u7372\u5BA2\u548C\u5546\u696D\u5316\u56DB\u500B\u7DAD\u5EA6\uFF0C\u505A\u4E86\u4E00\u5957\u6975\u7C21\u81EA\u6E2C\uFF0C\u5E6B\u4F60\u5FEB\u901F\u770B\u6E05\u7576\u524D\u7684\u5361\u9EDE\u5728\u54EA\u88CF",
      p2: "2. \u628A\u7B97\u529B\u8CEC\u7B97\u5F97\u6E05\u6E05\u695A\u695A\uFF08\u6A21\u578B\u9078\u578B\u8207\u964D\u672C\uFF09\uFF1AAI \u662F\u4E00\u4EBA\u516C\u53F8\u6700\u6838\u5FC3\u7684\u751F\u7522\u8CC7\u6599\uFF0C\u4F46\u4E5F\u6700\u5BB9\u6613\u88AB\u5EE0\u5546\u7684\u8907\u96DC\u8A08\u8CBB\u548C\u96B1\u6027\u52A0\u50F9\u80CC\u523A\u3002\u6211\u628A\u5404\u4E3B\u6D41\u5EE0\u5546\u7684\u771F\u5BE6\u5B98\u65B9\u5E95\u50F9\u3001\u5BE6\u6E2C\u5EF6\u9072\u8207\u96D9\u6A21\u578B\u964D\u672C\u5E73\u66FF\u8DEF\u7DDA\u6574\u7406\u51FA\u4F86\uFF0C\u5E6B\u4F60\u780D\u6389 50% \u5230 80% \u7684\u7B97\u529B\u51A4\u6789\u9322",
      p3: "3. \u6975\u7C21\u5168\u68E7\u88DD\u5099\u5EAB\uFF08\u5DE5\u5177\u7BB1\u8207\u6280\u80FD\u5EAB\uFF09\uFF1A\u5BEB\u4EE3\u78BC\u7528\u4EC0\u9EBC\u5DE5\u5177\u3001\u600E\u9EBC\u914D Agent \u6280\u80FD\u3001\u57DF\u540D\u600E\u9EBC\u6311\u3001\u4EE3\u78BC\u600E\u9EBC\u81EA\u52D5\u69CB\u5EFA\u3001\u6D77\u5916\u5982\u4F55\u5408\u6CD5\u6536\u6B3E\u2026\u2026\u5168\u662F\u6211\u81EA\u5DF1\u5BE6\u64CD\u8E29\u5751\u5F8C\u7559\u4E0B\u7684\u8D81\u624B\u88DD\u5099\uFF0C\u4E0D\u6C42\u5927\u800C\u5168\uFF0C\u53EA\u6C42\u958B\u7BB1\u5373\u7528",
      p4: "4. \u771F\u5BE6\u7684\u5BE6\u6230\u8207\u8E29\u5751\u6D41\u6C34\uFF08\u5DE5\u7A0B\u535A\u5BA2\u8207\u5BE6\u76E4\u8CEC\u672C\uFF09\uFF1A\u6C92\u6709\u7406\u8AD6\u8AAC\u6559\uFF0C\u53EA\u6709\u771F\u5BE6\u7684\u67B6\u69CB\u6F14\u9032\u3001\u5BE6\u76E4\u7B97\u529B\u8CEC\u55AE\u3001\u7522\u54C1\u4E0A\u7DDA\u8986\u76E4\u8207\u9805\u76EE\u62C6\u89E3\u3002\u6BCF\u4E00\u500B\u6210\u529F\u548C\u7FFB\u8ECA\u7684\u7D30\u7BC0\u90FD\u6524\u5728\u967D\u5149\u4E0B\uFF0C\u7D66\u540C\u8DEF\u7684\u4F60\u505A\u500B\u53C3\u8003"
    },
    values: {
      title: "\u6211\u773C\u4E2D\u7684\u4E00\u4EBA\u516C\u53F8\u5FC3\u614B\uFF1A\u505A\u51FA\u771F\u5BE6\u50F9\u503C\uFF0C\u4E5F\u904E\u597D\u81EA\u5DF1\u7684\u751F\u6D3B",
      p1: "\u5F88\u591A\u4EBA\u505A\u7368\u7ACB\u958B\u767C\uFF0C\u505A\u7740\u505A\u7740\u53C8\u628A\u81EA\u5DF1\u903C\u6210\u4E86 7x24 \u5C0F\u6642\u5F85\u547D\u7684\u82E6\u529B\u5916\u5305\uFF0C\u7126\u616E\u5931\u7720\uFF0C\u672C\u672B\u5012\u7F6E",
      p2: "\u6211\u7406\u89E3\u7684\u4E00\u4EBA\u516C\u53F8\uFF0C\u6838\u5FC3\u662F\u627E\u56DE\u5C0D\u751F\u6D3B\u7684\u638C\u63A7\u6B0A\u3002\u85C9\u52A9 AI \u7684\u69D3\u687F\uFF0C\u628A\u4E8B\u60C5\u505A\u6210\u3001\u5275\u9020\u771F\u5BE6\u50F9\u503C\uFF0C\u540C\u6642\u4E0D\u88AB\u865B\u69AE\u6307\u6A19\u7D81\u67B6\uFF0C\u5F9E\u5BB9\u8CFA\u9322\u3001\u904E\u597D\u751F\u6D3B\u3002\u4E00\u4EBA\u6210\u8ECD\uFF0C\u6700\u7D42\u662F\u70BA\u4E86\u8B93\u81EA\u5DF1\u6D3B\u5F97\u66F4\u6709\u9B06\u5F1B\u611F\u548C\u5C0A\u56B4"
    },
    principles: {
      title: "\u6211\u7684\u539F\u5247\uFF1A\u771F\u5BE6\u3001\u900F\u660E\u3001\u4E0D\u8CE3\u7126\u616E",
      p1: "\u4E0D\u756B\u9020\u5BCC\u5927\u9905\uFF1A\u6211\u4E0D\u6703\u5728\u9019\u500B\u7AD9\u4E0A\u8CE3\u300C7\u5929\u9760 AI \u6708\u5165\u5341\u842C\u300D\u7684\u66B4\u5BCC\u795E\u8A71\u3002\u4E00\u4EBA\u516C\u53F8\u662F\u4E00\u5834\u8A8D\u771F\u7684\u5546\u696D\u5BE6\u8E10\uFF0C\u9700\u8981\u5BE6\u6253\u5BE6\u7684\u7522\u54C1\u3001\u4EE3\u78BC\u3001\u7372\u5BA2\u8207\u7B97\u529B\u8CEC\u672C\uFF0C\u6D6E\u8E81\u7684\u6377\u5F91\u6700\u7D42\u90FD\u6703\u88AB\u5E02\u5834\u6233\u7834",
      p2: "\u6578\u64DA\u771F\u5BE6\u53EF\u6838\u5BE6\uFF1A\u699C\u55AE\u4E0A\u6BCF\u500B\u6A21\u578B\u7684\u50F9\u683C\u6211\u5F9E\u5B98\u65B9\u6838\u5C0D\uFF0C\u5DE5\u5177\u548C\u65B9\u6848\u5168\u662F\u6211\u81EA\u5DF1\u7528\u904E\u624D\u63A8\u3002\u51E1\u662F\u6211\u500B\u4EBA\u7684\u4E3B\u89C0\u9AD4\u9A57\uFF0C\u6211\u90FD\u660E\u78BA\u6A19\u8A3B\u300C\u7DE8\u8F2F\u5224\u65B7\u300D\uFF0C\u7D55\u4E0D\u62FF\u500B\u4EBA\u504F\u597D\u5192\u5145\u5BA2\u89C0\u516C\u7406",
      p3: "\u4E00\u4EBA\u6210\u8ECD\uFF0C\u4F46\u4E0D\u5B64\u8ECD\u596E\u6230\uFF1A\u7368\u7ACB\u63A2\u7D22\u7684\u8DEF\u4E0A\u5BB9\u6613\u611F\u5230\u5B64\u7368\u548C\u8FF7\u832B\u3002\u6240\u4EE5\u6211\u5EFA\u4E86\u4E00\u4EBA\u516C\u53F8\u4EA4\u6D41\u793E\u7FA3\uFF0C\u628A\u6709\u540C\u983B\u76EE\u6A19\u3001\u5728\u771F\u5BE6\u4EA4\u4ED8\u7522\u54C1\u7684\u670B\u53CB\u805A\u5728\u4E00\u8D77\u3002\u6211\u5011\u4E92\u901A\u6709\u7121\u3001\u5171\u4EAB\u8CC7\u6E90\u3001\u62B1\u5718\u6210\u9577"
    }
  },
  posts: {
    title: "\u535A\u5BA2",
    subtitle: "AI \u7DE8\u7A0B\u3001\u505A\u7522\u54C1\u548C\u4E00\u4EBA\u516C\u53F8\u7684\u8A18\u9304",
    seoTitle: "\u535A\u5BA2 - Hoxi",
    seoDescription: "\u53EF\u6A02\u95DC\u65BC AI \u7DE8\u7A0B\u3001\u505A\u7522\u54C1\u548C\u4E00\u4EBA\u516C\u53F8\u7684\u8A18\u9304",
    empty: "\u9084\u6C92\u6709\u767C\u4F48\u6587\u7AE0",
    checkBackLater: "\u65B0\u6587\u7AE0\u6703\u653E\u5728\u9019\u88CF",
    allCategories: "\u5168\u90E8",
    category: "\u5206\u985E",
    categoryEmpty: "\u8A72\u5206\u985E\u4E0B\u9084\u6C92\u6709\u6587\u7AE0",
    views: "{count} \u6B21\u95B2\u8B80",
    toc: "\u76EE\u9304",
    pagination: "\u6587\u7AE0\u5206\u9801",
    previous: "\u4E0A\u4E00\u9801",
    next: "\u4E0B\u4E00\u9801",
    backToList: "\u8FD4\u56DE\u6587\u7AE0\u5217\u8868",
    like: "\u9EDE\u8D0A",
    likePrompt: "\u89BA\u5F97\u6709\u6536\u7A6B\uFF0C\u4E0D\u59A8\u9EDE\u500B\u8D0A"
  },
  cheap: {
    title: "AI \u6A21\u578B\u7701\u9322\u6307\u5357",
    subtitle: "\u6309\u4F7F\u7528\u5834\u666F\u7D66\u51FA\u4E09\u6A94\u9078\u64C7\uFF1A\u4E0D\u8A08\u6210\u672C\u7684\u9996\u9078\u3001\u591A\u6578\u4EBA\u8A72\u9078\u7684\u6027\u50F9\u6BD4\u6A94\uFF0C\u4EE5\u53CA\u80FD\u7701\u5230\u4EC0\u9EBC\u7A0B\u5EA6",
    seoTitle: "AI \u6A21\u578B\u7701\u9322\u6307\u5357 - \u4FBF\u5B9C\u597D\u7528\u7684\u6A21\u578B\u600E\u9EBC\u9078",
    seoDescription: "\u6309\u5BEB\u4EE3\u78BC\u3001\u9577\u6587\u6A94\u3001\u6279\u91CF\u8655\u7406\u3001\u7FFB\u8B6F\u7B49\u5834\u666F\u63A8\u85A6\u4FBF\u5B9C\u597D\u7528\u7684 AI \u6A21\u578B\uFF0C\u9644\u50F9\u683C\u5C0D\u6BD4\u8207\u7701\u9322\u6280\u5DE7\u3002\u6BCF\u689D\u63A8\u85A6\u90FD\u6A19\u660E\u4F9D\u64DA\u4F86\u6E90",
    basisTitle: "\u9019\u4E9B\u63A8\u85A6\u662F\u600E\u9EBC\u4F86\u7684",
    basisNote: "\u50F9\u683C\u8207\u4E0A\u4E0B\u6587\u9577\u5EA6\u53D6\u81EA\u5404\u5EE0\u5546\u5B98\u65B9\u5B9A\u50F9\u9801\uFF0C\u7D9C\u5408\u5206\u8207\u901F\u5EA6\u53D6\u81EA Artificial Analysis \u699C\u55AE\u2014\u2014\u9019\u5E7E\u9805\u6211\u80FD\u62CD\u7740\u80F8\u812F\u8AAC\u662F\u53EF\u6838\u5BE6\u7684\u3002\u4F46\u6211\u624B\u982D\u6C92\u6709\u7DE8\u7A0B\u3001\u4E2D\u6587\u3001Agent \u9019\u4E9B\u5206\u7DAD\u5EA6\u7684\u8A55\u5206\uFF0C\u51E1\u662F\u6D89\u53CA\u9019\u4E9B\u80FD\u529B\u7684\u5224\u65B7\uFF0C\u90FD\u662F\u6211\u81EA\u5DF1\u7684\u7DE8\u8F2F\u610F\u898B\uFF0C\u6BCF\u500B\u5834\u666F\u4E0B\u90FD\u55AE\u7368\u6A19\u4E86\u51FA\u4F86\u3002\u771F\u8981\u4E0A\u751F\u7522\uFF0C\u62FF\u4F60\u81EA\u5DF1\u7684\u4EFB\u52D9\u5BE6\u6E2C\u4E00\u904D\u518D\u5B9A\uFF0C\u5225\u7167\u55AE\u5168\u6536",
    basisLabel: "\u63A8\u85A6\u4F9D\u64DA\uFF1A",
    tiers: {
      best: "\u9996\u9078",
      value: "\u6027\u50F9\u6BD4",
      budget: "\u6975\u7701"
    },
    tableTitle: "\u4FBF\u5B9C\u6A21\u578B\u7E3D\u699C",
    tableNote: "\u6309\u6DF7\u5408\u50F9\u5347\u5E8F\u6392\u5217\u7684\u524D 15 \u500B\u6A21\u578B\u3002\u50F9\u683C\u4F4E\u4E0D\u7B49\u65BC\u5920\u7528\uFF0C\u8ACB\u7D50\u5408\u7D9C\u5408\u5206\u4E00\u8D77\u770B\u2014\u2014\u986F\u793A\u70BA\u300C\u2014\u300D\u7684\u8868\u793A\u8A72\u6A21\u578B\u6C92\u6709\u53EF\u6838\u5BE6\u7684\u8A55\u5206\u6578\u64DA",
    viewFullTable: "\u67E5\u770B\u5B8C\u6574\u699C\u55AE",
    tipsTitle: "\u7701\u9322\u6280\u5DE7",
    tips: {
      cache: {
        title: "\u628A\u7A69\u5B9A\u4E0D\u8B8A\u7684\u5167\u5BB9\u653E\u9032\u7DE9\u5B58",
        body: "\u591A\u6578\u5EE0\u5546\u7684\u7DE9\u5B58\u547D\u4E2D\u50F9\u53EA\u6709\u8F38\u5165\u50F9\u7684\u5341\u5206\u4E4B\u4E00\u5DE6\u53F3\u3002\u7CFB\u7D71\u63D0\u793A\u3001\u4EE3\u78BC\u5EAB\u3001\u9577\u6587\u6A94\u9019\u4E9B\u6BCF\u6B21\u90FD\u8981\u5E36\u4E0A\u7684\u5167\u5BB9\uFF0C\u653E\u9032\u7DE9\u5B58\u5F8C\u91CD\u5FA9\u8ABF\u7528\u7684\u6210\u672C\u6703\u5927\u5E45\u4E0B\u964D\u3002\u6CE8\u610F\u5404\u5BB6\u8A08\u8CBB\u65B9\u5F0F\u4E0D\u540C\uFF1A\u6709\u7684\u6536\u7DE9\u5B58\u5BEB\u5165\u8CBB\uFF0C\u6709\u7684\u6309\u7DE9\u5B58\u5B58\u5132\u6642\u9577\u6536\u8CBB"
      },
      routing: {
        title: "\u6309\u96E3\u5EA6\u5206\u6D41\uFF0C\u4E0D\u8981\u4E00\u500B\u6A21\u578B\u8DD1\u5230\u5E95",
        body: "\u628A\u7C21\u55AE\u4EFB\u52D9\uFF08\u5206\u985E\u3001\u62BD\u53D6\u3001\u683C\u5F0F\u5316\uFF09\u4EA4\u7D66\u4FBF\u5B9C\u6A94\uFF0C\u53EA\u628A\u771F\u6B63\u9700\u8981\u63A8\u7406\u7684\u6B65\u9A5F\u4EA4\u7D66\u65D7\u8266\u3002\u591A\u6578 Agent \u93C8\u8DEF\u88CF\uFF0C\u9700\u8981\u9802\u7D1A\u80FD\u529B\u7684\u6B65\u9A5F\u4E0D\u5230\u5169\u6210"
      },
      effort: {
        title: "\u8ABF\u4F4E\u63A8\u7406\u6A94\u4F4D",
        body: "\u540C\u4E00\u500B\u6A21\u578B\u7684 max \u8207 medium \u6A94\uFF0C\u50F9\u683C\u76F8\u540C\u4F46\u8F38\u51FA\u7684\u601D\u8003 token \u6578\u5DEE\u5F88\u591A\uFF0C\u9996\u5B57\u5EF6\u9072\u4E5F\u5DEE\u51FA\u5E7E\u5341\u79D2\u3002\u4E0D\u9700\u8981\u6DF1\u5EA6\u63A8\u7406\u7684\u4EFB\u52D9\u628A\u6A94\u4F4D\u8ABF\u4E0B\u4F86\uFF0C\u7701\u9322\u53C8\u8B8A\u5FEB"
      },
      batch: {
        title: "\u7528\u6279\u91CF\u63A5\u53E3\u548C\u7A7A\u9592\u6642\u6BB5",
        body: "\u591A\u5BB6\u5EE0\u5546\u7684\u6279\u91CF\u8ABF\u7528\u662F\u4E94\u6298\uFF0CDeepSeek \u9084\u6709\u7A7A\u9592\u6642\u6BB5\u534A\u50F9\u3002\u4E0D\u8D95\u6642\u9593\u7684\u96E2\u7DDA\u4EFB\u52D9\u653E\u9032\u6279\u91CF\u6216\u932F\u5CEF\u8DD1\uFF0C\u6210\u672C\u76F4\u63A5\u6E1B\u534A"
      },
      tiers: {
        title: "\u7576\u5FC3\u968E\u68AF\u50F9\u548C\u4FC3\u92B7\u50F9",
        body: "\u4E0D\u5C11\u6A21\u578B\u6309\u8F38\u5165\u9577\u5EA6\u5206\u6A94\uFF0C\u8D85\u904E\u95BE\u503C\u55AE\u50F9\u6703\u8DF3\u4E00\u5230\u5169\u500D\uFF1B\u4E5F\u6709\u6A21\u578B\u73FE\u5728\u7684\u4F4E\u50F9\u662F\u9650\u6642\u4FC3\u92B7\uFF0C\u5230\u671F\u6703\u7FFB\u500D\u3002\u505A\u9577\u671F\u6210\u672C\u4F30\u7B97\u6642\u8981\u6309\u5230\u671F\u5F8C\u7684\u50F9\u683C\u7B97"
      },
      tokenizer: {
        title: "\u5225\u96BB\u770B\u55AE\u50F9\uFF0C\u8981\u770B\u540C\u4E00\u6BB5\u6587\u672C\u5207\u51FA\u591A\u5C11 token",
        body: "\u4E0D\u540C\u5EE0\u5546\u7684\u5206\u8A5E\u5668\u4E0D\u540C\uFF0C\u540C\u6A23\u4E00\u6BB5\u4E2D\u6587\u5207\u51FA\u7684 token \u6578\u53EF\u80FD\u5DEE\u4E09\u6210\u3002\u55AE\u50F9\u4F4E\u4E0D\u7B49\u65BC\u7E3D\u82B1\u8CBB\u4F4E\uFF0C\u6700\u53EF\u9760\u7684\u8FA6\u6CD5\u662F\u62FF\u81EA\u5DF1\u7684\u771F\u5BE6\u8A9E\u6599\u5404\u8DD1\u4E00\u904D\u518D\u6BD4\u7E3D\u8CEC\u55AE"
      }
    }
  },
  gateways: {
    title: "AI \u4E2D\u8F49\u7AD9\u63A8\u85A6",
    seoTitle: "AI \u4E2D\u8F49\u7AD9\u63A8\u85A6 - \u5EF6\u9072\u3001\u5728\u7DDA\u7387\u8207\u55AE\u50F9\u5C0D\u6BD4",
    seoDescription: "\u5BE6\u6E2C\u570B\u5167\u53EF\u7528\u7684 AI API \u4E2D\u8F49\u5C08\u7DDA\uFF1A\u5EF6\u9072\u3001\u5728\u7DDA\u7387\u3001\u652F\u6301\u6A21\u578B\u8207\u55AE\u50F9\uFF0C\u9644 Cursor / Cline \u63A5\u5165\u914D\u7F6E"
  },
  savings: {
    title: "AI \u7B97\u529B\u7701\u9322\u6307\u5357",
    seoTitle: "AI \u7B97\u529B\u7701\u9322\u6307\u5357 - Hoxi",
    seoDescription: "\u4E3B\u6D41\u5927\u6A21\u578B\u5B98\u65B9\u50F9\u683C\u8207\u7DE8\u7A0B\u5957\u9910\u5C0D\u6BD4\uFF0C\u4EE5\u53CA\u6309\u7528\u91CF\u9078\u65B9\u6848\u7684\u7701\u9322\u8FA6\u6CD5",
    decisionBadge: "\u6211\u7684\u9078\u6CD5",
    decisionDesc: "\u9019\u662F\u6211\u81EA\u5DF1\u8E29\u5751\u6478\u7D22\u51FA\u4F86\u7684\u7D93\u9A57\uFF0C\u4E0D\u662F\u642C\u78DA\u5957\u516C\u5F0F",
    rule1Title: "\u5E73\u6642\u7528\u5F97\u5C11\uFF1A\u76F4\u63A5\u6309\u91CF\u8CB7 Token",
    rule1Desc: "\u5982\u679C\u4E0D\u662F\u5929\u5929\u9AD8\u5F37\u5EA6\u5BEB\u4EE3\u78BC\uFF0C$20-40 \u7684\u6708\u8CBB\u591A\u534A\u662F\u767D\u767D\u6D6A\u8CBB\u3002\u7528\u591A\u5C11\u6263\u591A\u5C11\uFF0C\u5E7E\u584A\u9322\u80FD\u7528\u597D\u4E45",
    rule2Title: "\u5929\u5929\u5BEB\u4EE3\u78BC\u91CD\u5EA6\u4F9D\u8CF4\uFF1A\u958B\u7DE8\u7A0B\u5957\u9910",
    rule2Desc: "\u6BCF\u5929\u5927\u91CF\u505A\u4EE3\u78BC\u88DC\u5168\u3001\u6574\u5EAB\u91CD\u69CB\u548C\u4E0A\u4E0B\u6587\u4FEE\u6539\uFF0CCursor\u3001Copilot \u9019\u7A2E\u5305\u6708\u5957\u9910\u7B97\u4E0B\u4F86\u624D\u771F\u5212\u7B97",
    rule3Title: "\u8DD1\u6279\u91CF\u6216\u65E5\u5E38\u5C0F\u6D3B\uFF1A\u512A\u5148\u4FBF\u5B9C\u6A21\u578B",
    rule3Desc: "\u5207\u5716\u3001\u5BEB CRUD\u3001\u9577\u6587\u672C\u6B78\u7D0D\uFF0C\u5148\u62FF\u5E7E\u6BDB\u9322\u7684\u570B\u7522\u6216\u8F15\u91CF\u6A21\u578B\u8DD1\uFF0C\u641E\u5F97\u5B9A\u5C31\u5225\u6D6A\u8CBB\u9322\u4E0A\u5927\u65D7\u8266",
    modelsSectionTitle: "\u6A21\u578B\u80FD\u529B\u8207\u50F9\u683C",
    modelsSectionNote: "\u6309\u6027\u50F9\u6BD4\uFF08\u7D9C\u5408\u5206 \xF7 \u6DF7\u5408\u50F9\uFF09\u6392\u524D\u56DB\uFF0C\u7D9C\u5408\u5206\u53D6\u81EA Artificial Analysis",
    viewAllModels: "\u5B8C\u6574\u699C\u55AE",
    gatewaysSectionTitle: "\u4E2D\u8F49\u7AD9",
    gatewaysSectionNote: "\u5EF6\u9072\u3001\u5728\u7DDA\u7387\u548C\u55AE\u50F9",
    viewAllGateways: "\u5168\u90E8\u4E2D\u8F49\u7AD9",
    plansSectionTitle: "\u7DE8\u7A0B\u5957\u9910",
    plansSectionNote: "\u984D\u5EA6\u3001\u652F\u6301\u7684\u6A21\u578B\u548C\u9650\u5236",
    viewAllPlans: "\u5168\u90E8\u5957\u9910",
    switchCardTitle: "\u9AD8\u50F9\u6A21\u578B\u5E73\u66FF\u7B97\u76E4",
    switchCardDesc: "\u8F38\u5165\u4F60\u60F3\u7528\u7684\u6602\u8CB4\u6A21\u578B\uFF0C\u7ACB\u523B\u627E\u51FA\u80FD\u529B\u63A5\u8FD1\u4F46\u50F9\u683C\u50C5\u9700 1/10 \u7684\u5E73\u66FF\u7D44\u5408",
    changesCardTitle: "\u5EE0\u5546\u8ABF\u50F9\u8FFD\u8E64\u6D41\u6C34",
    changesCardDesc: "\u5BE6\u6642\u8FFD\u8E64\u5404\u5927\u5EE0\u5546\u964D\u50F9\u7BC0\u594F\u8207\u4FC3\u92B7\u52D5\u614B\uFF0C\u7B2C\u4E00\u6642\u9593\u4EAB\u53D7\u7B97\u529B\u7D05\u5229"
  },
  readiness: {
    title: "\u4E00\u4EBA\u516C\u53F8\u80FD\u529B\u6E2C\u8A55",
    subtitle: "\u6E2C\u6E2C\u4F60\u9069\u4E0D\u9069\u5408\u55AE\u5E79\uFF1A12 \u9053\u5BE6\u6230\u96E3\u984C\uFF0C\u770B\u770B\u4F60\u5728\u5BEB\u4EE3\u78BC\u3001\u5546\u696D\u641E\u9322\u9084\u662F\u5FC3\u614B\u4E0A\u6700\u5BB9\u6613\u683D\u8DDF\u982D",
    seoTitle: "\u4E00\u4EBA\u516C\u53F8\u80FD\u529B\u6E2C\u8A55 \xB7 \u6E2C\u6E2C\u4F60\u9069\u4E0D\u9069\u5408\u55AE\u5E79",
    seoDescription: "\u9762\u5411\u7A0B\u5E8F\u54E1\u3001\u7522\u54C1\u7D93\u7406\u7B49 IT \u540C\u884C\uFF1A12 \u9053\u5BE6\u6230\u60C5\u666F\u984C\uFF0C\u770B\u4F60\u5728\u505A\u7522\u54C1\u3001\u5546\u696D\u8B8A\u73FE\u3001\u6D41\u91CF\u7372\u5BA2\u3001\u7B97\u529B\u6210\u672C\u548C\u6297\u632B\u5FC3\u614B\u4E0A\u7684\u771F\u5BE6\u77ED\u677F",
    authorName: "\u53EF\u6A02",
    authorInitial: "\u559C",
    testedCount: "{count} \u4EBA\u5DF2\u6E2C",
    badgeMeta: "12 \u9053\u60C5\u666F\u984C \xB7 \u7D04 3 \u5206\u9418",
    testedShort: "{count} \u4EBA\u5DF2\u6E2C",
    chooseRole: "\u9078\u64C7\u4F60\u7684\u5D17\u4F4D",
    whyTitle: "\u70BA\u4EC0\u9EBC\u6309\u5D17\u4F4D\u51FA\u984C\uFF0C\u800C\u4E0D\u6E2C\u6027\u683C",
    whyP1: "\u5F88\u591A\u5275\u696D\u6E2C\u8A55\u554F\u7684\u662F\u300C\u4F60\u6709\u6C92\u6709\u9818\u5C0E\u529B\u300D\u300C\u8010\u4E0D\u8010\u5F97\u4F4F\u5BC2\u5BDE\u300D\uFF0C\u9019\u7A2E\u984C\u8AB0\u90FD\u6703\u5F80\u597D\u88CF\u9078\u3002\u6211\u66F4\u5728\u610F\u7684\u662F\uFF1A\u4F60\u5F9E\u4EC0\u9EBC\u5D17\u4F4D\u51FA\u4F86\uFF0C\u5C31\u5BB9\u6613\u5E36\u7740\u4EC0\u9EBC\u7FD2\u6163\u3002",
    whyP2Prefix: "\u4E0B\u9762\u662F",
    whyP2Suffix: "\u7684 12 \u9053\u984C\u3002\u6E2C\u5B8C\u6703\u7D66\u4F60\u4E00\u5F35\u4E94\u7DAD\u96F7\u9054\u5716\uFF0C\u4EE5\u53CA\u91DD\u5C0D\u6700\u5F31\u4E00\u9805\u7684 7 \u5929\u884C\u52D5\u6E05\u55AE\u3002",
    resumeBtn: "\u7E7C\u7E8C {role} \u9032\u5EA6 (\u5DF2\u7B54 {answered} / {total} \u984C)",
    restartBtn: "\u91CD\u65B0\u958B\u59CB",
    startBtn: "\u958B\u59CB {role} \u6E2C\u8A55",
    dimensionsTitle: "\u6E2C\u8A55\u770B\u7684\u4E94\u500B\u65B9\u9762",
    currentRole: "\u7576\u524D\u5D17\u4F4D\uFF1A",
    switchRole: "\u5207\u63DB\u5D17\u4F4D",
    progressLabel: "\u6E2C\u8A55\u9032\u5EA6\uFF1A\u7B2C {current} / {total} \u984C",
    jumpTip: "\u8DF3\u8F49\u5230\u7B2C {index} \u984C",
    questionIndex: "\u7B2C {current} / {total} \u984C",
    focusLabel: "\u8003\u5BDF\uFF1A",
    realFeedback: "\u771F\u5BE6\u53CD\u994B\uFF1A",
    prevBtn: "\u4E0A\u4E00\u984C",
    nextBtn: "\u4E0B\u4E00\u984C",
    viewReport: "\u67E5\u770B\u5B8C\u6574\u8A3A\u65B7\u5831\u544A",
    radarLabel: "\u4E00\u4EBA\u516C\u53F8\u4E94\u7DAD\u80FD\u529B\u96F7\u9054\u5716",
    percentilePrefix: "\u9AD8\u65BC",
    percentileSuffix: "% \u7684\u540C\u5D17\u4F4D\u6E2C\u8A55\u8005",
    adviceLabel: "\u53EF\u6A02\u7684\u63D0\u9192\uFF1A",
    dimensionsHeading: "\u4E94\u500B\u7DAD\u5EA6",
    fullScoreNote: "100 \u5206\u6EFF\u5206\u5236",
    scoreValue: "{score} \u5206",
    archetypeHeading: "\u4F60\u662F\u54EA\u4E00\u985E",
    prosLabel: "\u4F60\u7684\u512A\u52E2\uFF1A",
    consLabel: "\u5BB9\u6613\u8E29\u7684\u5751\uFF1A",
    warningHeading: "\u9700\u8981\u7576\u5FC3",
    strongestLabel: "\u6700\u5F37\u7684\u4E00\u9805",
    weakestLabel: "\u6700\u5F31\u7684\u4E00\u9805",
    roleSpecific: "{role}\u5C08\u9805",
    hazardHeading: "\u9019\u500B\u5D17\u4F4D\u5E38\u898B\u7684\u7FD2\u6163",
    prescriptionHeading: "\u600E\u9EBC\u6539",
    blindspotHeading: "\u6700\u5F31\u4E00\u9805 \xB7 7 \u5929\u884C\u52D5\u6E05\u55AE",
    blindspotIntro: "\u91DD\u5C0D\u4F60\u5F97\u5206\u6700\u4F4E\u7684\u7DAD\u5EA6\uFF1A",
    causeLabel: "\u539F\u56E0\uFF1A",
    nextSevenDays: "\u63A5\u4E0B\u4F86 7 \u5929\u53EF\u4EE5\u505A\u7684\u4E8B",
    arsenalHeading: "\u91DD\u5C0D\u77ED\u677F\u7684\u81EA\u7528\u5175\u5668\u8207\u6307\u5357\uFF1A",
    communityBadge: "\u627E\u53EF\u6A02\u804A\u804A",
    communityTitle: "\u60F3\u548C\u5176\u4ED6{role}\u804A\u804A\u4E00\u4EBA\u516C\u53F8\uFF1F",
    communityDesc: "\u52A0\u6211\u5FAE\u4FE1\uFF0C\u62C9\u4F60\u9032\u4E00\u4EBA\u516C\u53F8\u7FA3\u3002",
    communityBtn: "\u52A0\u53EF\u6A02\u5FAE\u4FE1 / \u9032\u7FA3",
    restartOther: "\u63DB\u500B\u5D17\u4F4D\u91CD\u65B0\u6E2C\u4E00\u6B21",
    copyBtn: "\u8907\u88FD\u6E2C\u8A55\u7D50\u679C",
    copiedBtn: "\u5DF2\u8907\u88FD",
    toolboxBtn: "\u5DE5\u5177\u7BB1",
    copyHeader: "\u3010\u4E00\u4EBA\u516C\u53F8\u80FD\u529B\u6E2C\u8A55 \xB7 hoxi.ai\u3011",
    copyRole: "\u5D17\u4F4D\u80CC\u666F\uFF1A{role}",
    copyScore: "\u7D9C\u5408\u5F97\u5206\uFF1A{score} \u5206 \xB7 {tier}",
    copyPercentile: "\u540C\u5D17\u4F4D\u6392\u540D\uFF1A\u9AD8\u65BC {percentile}% \u7684\u6E2C\u8A55\u8005",
    copyArchetype: "\u539F\u578B\u756B\u50CF\uFF1A{name}\uFF08{tagline}\uFF09",
    copyDivider: "--------------------------",
    copyDimensionsTitle: "\u4E94\u7DAD\u80FD\u529B\u5206\u4F48\uFF1A",
    copyDimension: "\u2022 {name}\uFF1A{score}\u5206",
    copyStrongest: "\u6700\u5F37\u512A\u52E2\uFF1A{name}",
    copyWeakest: "\u6700\u5F31\u7684\u4E00\u9805\uFF1A{name}",
    copyAdvice: "\u53EF\u6A02\u53EE\u56D1\uFF1A{advice}",
    copyUrl: "\u6E2C\u8A55\u5730\u5740\uFF1Ahttps://hoxi.ai/readiness",
    matchBadge: "AI \u9805\u76EE\u5951\u5408\u5EA6\u63A8\u85A6 \xB7 5 \u89D2\u8272 \xD7 5 \u7DAD\u5339\u914D",
    matchHeading: "\u6700\u9069\u5408\u4F60\u7684 Top 3 \u8CFA\u9322\u9805\u76EE\u63A8\u85A6",
    matchSubheading: "\u57FA\u65BC\u4F60\u7684\u5D17\u4F4D\u80CC\u666F\u8207\u4E94\u7DAD\u80FD\u529B\u9577\u77ED\u677F\uFF0C\u5F9E\u5BE6\u6230\u9805\u76EE\u5EAB\u8207 Toolify \u9AD8\u8B8A\u73FE\u6A19\u687F\u4E2D\u70BA\u4F60\u7CBE\u6E96\u5339\u914D\uFF0C\u4E26\u7D66\u51FA\u5177\u9AD4\u8CFA\u9322\u8DEF\u5F91\u8207\u7B97\u529B\u8CEC\u672C\uFF1A",
    matchViewAll: "\u67E5\u770B\u5168\u90E8\u62C6\u89E3\u9805\u76EE",
    matchScoreLabel: "\u5951\u5408\u5EA6 {score}%",
    matchWhyLabel: "\u70BA\u4EC0\u9EBC\u9069\u5408\u4F60\uFF1A",
    matchMonetizeLabel: "\u5177\u9AD4\u600E\u9EBC\u7528\u5B83\u8CFA\u9322\uFF1A",
    matchCostLabel: "\u7B97\u529B\u8207\u6210\u672C\u8CEC\u672C\uFF1A",
    matchActionLabel: "\u9996\u9031\u51B7\u555F\u52D5\u52D5\u4F5C\uFF1A",
    matchReadBlogBtn: "\u95B1\u8B80\u8CFA\u9322\u62C6\u89E3\u535A\u5BA2",
    matchInspectBtn: "\u770B\u9805\u76EE"
  },
  projects: {
    title: "\u9805\u76EE\u62C6\u89E3",
    subtitle: "\u628A\u6BCF\u500B\u9805\u76EE\u62C6\u6210\u300C\u5E95\u5C64\u908F\u8F2F \xB7 \u600E\u9EBC\u8CFA\u9322 \xB7 \u9700\u8981\u4EC0\u9EBC\u80FD\u529B \xB7 \u600E\u9EBC\u64CD\u4F5C\u300D\uFF0C\u57FA\u790E\u62C6\u89E3\u770B\u5361\u7247\uFF0C\u6DF1\u5EA6\u5BE6\u64CD\u770B\u535A\u5BA2\u9577\u6587",
    seoTitle: "\u4E00\u4EBA\u516C\u53F8\u9805\u76EE\u62C6\u89E3 \u2014 \u8CFA\u9322\u908F\u8F2F\u3001\u80FD\u529B\u8981\u6C42\u8207\u5BE6\u64CD\u6307\u5357",
    seoDescription: "\u62C6\u89E3\u4E00\u4EBA\u516C\u53F8\u771F\u5BE6\u53EF\u843D\u5730\u7684 AI \u9805\u76EE\uFF1A\u5E95\u5C64\u5546\u696D\u908F\u8F2F\u3001\u76C8\u5229\u6A21\u5F0F\u8207\u7B97\u529B\u8CEC\u672C\u3001\u6240\u9700\u80FD\u529B\u68E7\u53CA\u5F9E 0 \u5230 1 \u5BE6\u64CD\u535A\u5BA2\u6307\u5357",
    badge: "PROJECT PLAYBOOKS \xB7 \u9805\u76EE\u62C6\u89E3",
    highlightsLabel: "\u8CFA\u9322\u908F\u8F2F\u8207\u5BE6\u64CD\u62C6\u89E3",
    internalUse: "\u5167\u90E8\u81EA\u7528\u5E95\u5EA7",
    recommendBtn: "\u4EA4\u6D41\u9805\u76EE",
    recommendTip: "\u9019\u88CF\u62C6\u89E3\u6211\u81EA\u5DF1\u771F\u5BE6\u8DD1\u901A\u7684\u9805\u76EE\u3002\u4F60\u4E5F\u5728\u505A\u4E00\u4EBA\u516C\u53F8\u9805\u76EE\u7684\u8A71\uFF0C\u6B61\u8FCE\u4EA4\u6D41\u5207\u78CB",
    feedbackTitle: "\u5411\u7AD9\u9577\u53CD\u994B / \u63D0\u9700\u6C42",
    feedbackDesc: "\u4F60\u5C0D\u8A72\u9805\u76EE\u6709\u4EFB\u4F55\u529F\u80FD\u5EFA\u8B70\u3001\u5408\u4F5C\u610F\u5411\u6216\u4F7F\u7528\u7591\u60D1\uFF0C\u6B61\u8FCE\u76F4\u63A5\u544A\u8A34\u6211",
    feedbackPlaceholder: "\u5BEB\u4E0B\u4F60\u7684\u5EFA\u8B70\u6216\u60F3\u6E9D\u901A\u7684\u5167\u5BB9...",
    submitFeedback: "\u767C\u9001\u53CD\u994B",
    contactAuthor: "\u8207\u4F5C\u8005\u4EA4\u6D41",
    viewSite: "\u8A2A\u554F\u9805\u76EE\u5B98\u7DB2",
    viewGithub: "GitHub \u6E90\u78BC",
    viewStory: "\u95B2\u8B80\u6DF1\u5EA6\u62C6\u89E3\u535A\u5BA2",
    modelUsed: "\u6838\u5FC3\u6A21\u578B\u8207\u7B97\u529B",
    monthlyCost: "\u8B8A\u73FE\u6A21\u5F0F\u8207\u6210\u672C\u8CEC\u672C",
    techStack: "\u6240\u9700\u80FD\u529B\u8207\u88DD\u5099\u68E7",
    author: "\u5275\u4F5C\u8005",
    emptyTitle: "\u66AB\u7121\u9805\u76EE",
    emptyDesc: "\u9019\u500B\u5206\u985E\u4E0B\u9084\u6C92\u6709\u9805\u76EE",
    loopTitle: "\u4E00\u4EBA\u516C\u53F8\u9805\u76EE\u9589\u74B0\uFF1A\u600E\u9EBC\u7528\u9019\u4E00\u9801\uFF1F",
    loopStep1Title: "01 \xB7 \u770B\u61C2\u9805\u76EE\u908F\u8F2F",
    loopStep1Desc: "\u660E\u78BA\u89E3\u6C7A\u8AB0\u7684\u4EC0\u9EBC\u75DB\u9EDE\uFF0C\u70BA\u4EC0\u9EBC\u4E00\u500B\u4EBA\u52A0 AI \u5C31\u80FD\u8DD1\u901A\u4EA4\u4ED8",
    loopStep2Title: "02 \xB7 \u7B97\u6E05\u600E\u9EBC\u8CFA\u9322",
    loopStep2Desc: "\u770B\u6E05\u5BA2\u55AE\u50F9\u3001\u6536\u8CBB\u65B9\u5F0F\u8207\u6BCF\u6708\u771F\u5BE6 AI \u7B97\u529B\u8CEC\u672C\uFF0C\u4E0D\u6253\u7CCA\u5857\u4ED7",
    loopStep3Title: "03 \xB7 \u5C0D\u7167\u6240\u9700\u80FD\u529B",
    loopStep3Desc: "\u6AA2\u67E5\u505A\u9019\u500B\u9805\u76EE\u9700\u8981\u54EA\u4E9B\u6280\u8853\u3001\u7372\u5BA2\u6216\u904B\u71DF\u80FD\u529B\uFF0C\u6E2C\u6E2C\u77ED\u677F\u5728\u54EA",
    loopStep4Title: "04 \xB7 \u7167\u7740\u535A\u5BA2\u5BE6\u64CD",
    loopStep4Desc: "\u9EDE\u9032\u9805\u76EE\u914D\u5957\u7684\u535A\u5BA2\u62C6\u89E3\u9577\u6587\uFF0C\u9818\u9F4A Hoxi \u6280\u80FD\u8207\u5DE5\u5177\u4E00\u6B65\u6B65\u843D\u5730",
    logicLabel: "\u9805\u76EE\u5E95\u5C64\u908F\u8F2F",
    readinessBtn: "\u6E2C\u6E2C\u6211\u7684\u80FD\u529B\u77ED\u677F",
    blogGuideBtn: "\u5168\u90E8\u62C6\u89E3\u535A\u5BA2"
  },
  comment: {
    title: "\u8A0E\u8AD6\u8207\u53CD\u994B",
    subtitle: "\u6B61\u8FCE\u4EA4\u6D41\u4F7F\u7528\u5FC3\u5F97\u3001\u5834\u666F\u5BE6\u6E2C\u8207\u9078\u578B\u5EFA\u8B70",
    placeholder: "\u6B61\u8FCE\u7559\u4E0B\u4F60\u7684\u770B\u6CD5...",
    authorPlaceholder: "\u4F60\u7684\u66B1\u7A31 *",
    emailPlaceholder: "\u90F5\u7BB1\uFF08\u9078\u586B\uFF0C\u7528\u65BC\u5C55\u793A\u982D\u50CF\uFF09",
    urlPlaceholder: "\u7DB2\u7AD9\u6216 GitHub \u4E3B\u9801\uFF08\u9078\u586B\uFF09",
    loginWithGithub: "\u7528 GitHub \u767B\u9304",
    submit: "\u767C\u8868\u8A55\u8AD6",
    submitting: "\u63D0\u4EA4\u4E2D...",
    reply: "\u56DE\u8986",
    cancel: "\u53D6\u6D88",
    replyTo: "\u56DE\u8986 {name}",
    empty: "\u66AB\u7121\u8A55\u8AD6\uFF0C\u4F86\u767C\u8868\u7B2C\u4E00\u689D\u770B\u6CD5\u5427",
    success: "\u8A55\u8AD6\u767C\u8868\u6210\u529F",
    pendingNotice: "\u8A55\u8AD6\u5DF2\u63D0\u4EA4\uFF0C\u5F85\u7BA1\u7406\u54E1\u5BE9\u6838\u901A\u904E\u5F8C\u5C07\u516C\u958B\u986F\u793A",
    underReview: "\u5BE9\u6838\u4E2D",
    loginAs: "\u5DF2\u767B\u9304\uFF1A{name}",
    requireNickname: "\u8ACB\u586B\u5BEB\u4F60\u7684\u66B1\u7A31",
    v2exDiscussion: "\u4F86\u81EA V2EX \u793E\u5340\u8A0E\u8AD6\uFF0C\u9EDE\u64CA\u67E5\u770B\u539F\u5E16",
    linuxdoDiscussion: "\u4F86\u81EA LINUX DO \u793E\u5340\u8A0E\u8AD6\uFF0C\u9EDE\u64CA\u67E5\u770B\u539F\u5E16",
    viewOriginal: "\u539F\u8A0E\u8AD6"
  },
  blog: {
    notFound: "\u6587\u7AE0\u4E0D\u5B58\u5728",
    notFoundDesc: "\u8A72\u6587\u7AE0\u53EF\u80FD\u5DF2\u88AB\u79FB\u9664\u6216\u5730\u5740\u6709\u8AA4",
    returnBlog: "\u8FD4\u56DE\u535A\u5BA2\u5217\u8868"
  },
  layout: {
    communityBtn: "\u806F\u7E6B",
    communityShort: "\u806F\u7E6B",
    userMenu: "\u8CEC\u865F\u8207\u806F\u7E6B\u83DC\u55AE",
    githubTitle: "GitHub \u5009\u5EAB",
    toggleTheme: "\u5207\u63DB\u914D\u8272\u6A21\u5F0F",
    switchLang: "\u5207\u63DB\u8A9E\u8A00",
    expandSavingsMenu: "\u5C55\u958B\u7701\u9322\u83DC\u55AE"
  },
  contactModal: {
    badge: "\u806F\u7E6B\u4F5C\u8005\u8207\u6280\u8853\u4EA4\u6D41",
    title: "\u806F\u7E6B\u8207\u4EA4\u6D41",
    subtitle: "\u6DFB\u52A0\u500B\u4EBA\u5FAE\u4FE1\u3001\u767C\u9001\u90F5\u4EF6\uFF0C\u6216\u95DC\u6CE8\u516C\u773E\u865F\u7372\u53D6\u6DF1\u5EA6\u6280\u8853\u8986\u76E4",
    wechatTitle: "\u5FAE\u4FE1\u8207\u4EA4\u6D41\u7FA3",
    wechatBadge: "\u76F4\u806F / \u9032\u7FA3",
    wechatIdLabel: "\u5FAE\u4FE1\uFF1A",
    copyWechat: "\u8907\u88FD\u5FAE\u4FE1",
    copied: "\u5DF2\u8907\u88FD",
    emailLabel: "\u90F5\u7BB1\uFF1A",
    copyEmail: "\u8907\u88FD\u90F5\u7BB1",
    tip1: "\u52A0\u597D\u53CB\u5099\u8A3B\u3010Hoxi\u3011\uFF0C\u53EF\u9080\u8ACB\u9032\u5165\u4E00\u4EBA\u516C\u53F8\u4EA4\u6D41\u7FA3",
    tip2: "\u4EA4\u6D41 AI \u7DE8\u7A0B\u3001\u7368\u7ACB\u7522\u54C1\u7814\u767C\u3001\u51FA\u6D77\u8207\u7B97\u529B\u9078\u578B",
    tip3: "\u7D14\u7CB9\u6280\u8853\u8207\u5BE6\u6230\u4EA4\u6D41\uFF0C\u7121\u5EE3\u544A\u6253\u64FE",
    oaTitle: "\u5FAE\u4FE1\u516C\u773E\u865F",
    oaBadge: "\u6DF1\u5EA6\u9577\u6587",
    oaScanTitle: "\u95DC\u6CE8\u3010Hoxi\u3011",
    oaScanDesc: "\u5FAE\u4FE1\u6383\u78BC\uFF0C\u8FFD\u8E64\u5927\u6A21\u578B\u5BE6\u6E2C\u6578\u64DA\u8207\u4E00\u4EBA\u516C\u53F8\u5BE6\u6230\u9577\u6587",
    oaScanNote: "\u5F8C\u53F0\u56DE\u8986\u3010\u9032\u7FA3\u3011\u4EA6\u53EF\u7372\u53D6\u4EA4\u6D41\u7FA3\u5165\u53E3",
    oaFooter: "\u5B9A\u671F\u8986\u76E4\u7368\u7ACB\u7522\u54C1\u771F\u5BE6\u6578\u64DA\u8207\u5DE5\u7A0B\u5BE6\u8E10",
    footerLeft: "\u76F4\u63A5\u6E9D\u901A \xB7 \u7D14\u7CB9\u4EA4\u6D41",
    closeLabel: "\u95DC\u9589",
    tabInquiry: "\u5728\u7DDA\u7559\u8A00\u8AEE\u8A62",
    tabHistory: "\u6211\u7684\u8AEE\u8A62\u8A18\u9304",
    tabDirect: "\u5FAE\u4FE1\u8207\u793E\u7FA3\u76F4\u806F",
    catPresales: "\u552E\u524D\u8207\u7522\u54C1\u8AEE\u8A62",
    catCooperation: "\u5546\u52D9\u8207\u5B9A\u88FD\u5408\u4F5C",
    catFeedback: "\u5DE5\u5177\u6536\u9304\u8207\u5EFA\u8B70",
    catTechnical: "\u6280\u8853\u8207\u8CEC\u865F\u6392\u969C",
    nameLabel: "\u60A8\u7684\u7A31\u547C",
    namePlaceholder: "\u4F8B\u5982\uFF1AAlex / \u67D0\u7368\u7ACB\u958B\u767C\u8005",
    contactEmailLabel: "\u806F\u7E6B\u90F5\u7BB1",
    contactEmailPlaceholder: "\u63A5\u6536\u56DE\u8986\u901A\u77E5\u7684\u90F5\u7BB1\uFF08\u63A8\u85A6\u586B\u5BEB\uFF09",
    contactInfoLabel: "\u5FAE\u4FE1\u865F / \u5176\u4ED6\u806F\u7E6B\u65B9\u5F0F",
    contactInfoPlaceholder: "\u9078\u586B\uFF0C\u4F8B\u5982\u5FAE\u4FE1\u865F\u3001Telegram \u7B49",
    contentLabel: "\u8AEE\u8A62\u6216\u7559\u8A00\u5167\u5BB9",
    contentPlaceholder: "\u8ACB\u63CF\u8FF0\u60A8\u7684\u5177\u9AD4\u8A34\u6C42\u3001\u5408\u4F5C\u8A2D\u60F3\u6216\u9047\u5230\u7684\u554F\u984C\uFF0C\u7AD9\u9577\u6536\u5230\u5F8C\u5C07\u7B2C\u4E00\u6642\u9593\u56DE\u8986\u4E26\u90F5\u4EF6\u901A\u77E5\u60A8...",
    submitBtn: "\u63D0\u4EA4\u7559\u8A00\u8AEE\u8A62",
    submittingBtn: "\u63D0\u4EA4\u4E2D...",
    submitSuccessTitle: "\u7559\u8A00\u5DF2\u63D0\u4EA4\uFF01",
    submitSuccessDesc: "\u60A8\u7684\u8AEE\u8A62\u55AE\u865F\u70BA {ticketNo}\u3002\u5F8C\u53F0\u56DE\u8986\u5F8C\u6703\u81EA\u52D5\u767C\u9001\u90F5\u4EF6\u901A\u77E5\uFF0C\u60A8\u4E5F\u53EF\u4EE5\u96A8\u6642\u5728\u6B64\u67E5\u770B\u9032\u5EA6\u4E26\u7E7C\u7E8C\u5C0D\u8A71\u3002",
    viewThreadBtn: "\u67E5\u770B\u5C0D\u8A71\u9032\u5EA6",
    newInquiryBtn: "\u767C\u8D77\u65B0\u8AEE\u8A62",
    emptyHistory: "\u66AB\u7121\u672C\u5730\u8AEE\u8A62\u8A18\u9304",
    emptyHistoryHint: "\u63D0\u4EA4\u7559\u8A00\u5F8C\uFF0C\u60A8\u7684\u8AEE\u8A62\u55AE\u6703\u81EA\u52D5\u4FDD\u5B58\u5728\u7576\u524D\u700F\u89BD\u5668\u6216\u7D81\u5B9A\u81F3\u60A8\u7684\u767B\u9304\u8CEC\u865F\u3002",
    lookupPlaceholder: "\u8F38\u5165\u8AEE\u8A62\u55AE\u865F (\u5982 TK-20261025-1234)",
    backToList: "\u8FD4\u56DE\u5217\u8868",
    replyPlaceholder: "\u8F38\u5165\u88DC\u5145\u8AAC\u660E\u6216\u7E7C\u7E8C\u8FFD\u554F...",
    sendReplyBtn: "\u767C\u9001\u56DE\u8986",
    sendingReplyBtn: "\u767C\u9001\u4E2D...",
    statusOpen: "\u5F85\u63A5\u5F85",
    statusInProgress: "\u8655\u7406\u4E2D",
    statusWaitingUser: "\u5F85\u60A8\u56DE\u8986",
    statusAutoResolved: "AI \u5DF2\u7B54\u8986",
    statusResolved: "\u5DF2\u89E3\u6C7A",
    statusClosed: "\u5DF2\u95DC\u9589",
    senderUser: "\u6211",
    senderAdmin: "\u53EF\u6A02 (\u7AD9\u9577)",
    senderBot: "\u667A\u80FD\u52A9\u624B",
    senderSystem: "\u7CFB\u7D71\u901A\u77E5"
  },
  homeCta: {
    downloadMac: "\u4E0B\u8F09 Hoxi \u684C\u9762\u7AEF (macOS)",
    leaderboard: "\u5927\u6A21\u578B\u6230\u529B\u699C",
    savings: "\u7B97\u529B\u964D\u672C\u5C0D\u6BD4",
    readiness: "\u9032\u5165\u80FD\u529B\u9AD4\u6AA2",
    blog: "\u5BE6\u6230\u535A\u5BA2\u5FC3\u5F97",
    endorsement: "\u5167\u7F6E Go \u539F\u751F Agent \u5F15\u64CE \xB7 \u539F\u751F Wails \u5BBF\u4E3B \xB7 Git Worktree \u6C99\u7BB1\u9694\u96E2"
  },
  desktop: {
    downloadMacArm64: "\u4E0B\u8F09 macOS \u7248 (Apple Silicon)",
    downloadWindows: "\u4E0B\u8F09 Windows \u7248 (x64)",
    downloadLinux: "\u4E0B\u8F09 Linux \u7248 (x64)",
    downloadDefault: "\u4E0B\u8F09 Hoxi \u684C\u9762\u7AEF",
    platformMac: "macOS (Apple Silicon)",
    platformWindows: "Windows (x64)",
    platformLinux: "Linux (x64)",
    osMac: "macOS",
    osWindows: "Windows",
    osLinux: "Linux",
    morePlatforms: "\u5176\u4ED6\u5E73\u53F0\u5B89\u88DD\u5305",
    mirrorGlobal: "GitHub Releases",
    sourceCode: "GitHub \u6E90\u78BC",
    archBadge: "WORKSPACE",
    archTitle: "\u4E09\u6B04\u539F\u751F\u5DE5\u4F5C\u53F0\uFF0C\u6240\u898B\u5373\u6240\u5F97",
    archSubtitle: "\u5DE6\u5074\u4E26\u884C\u5206\u652F\uFF0C\u4E2D\u9593\u5BE6\u6642\u7CFE\u504F\uFF0C\u53F3\u5074\u5BE9 Diff\u3001\u63A7\u700F\u89BD\u5668\u8207\u7D42\u7AEF",
    mockLeftTitle: "\u5206\u652F\u8207\u6703\u8A71",
    mockCenterTitle: "\u5BE6\u6642\u6642\u9593\u7DDA \xB7 \u96A8\u6642\u7CFE\u504F",
    mockRightTitle: "DIFF \xB7 \u700F\u89BD\u5668 \xB7 \u7D42\u7AEF",
    mockStatusBusy: "\u904B\u884C\u4E2D",
    mockSteerHint: "\u904B\u884C\u4E2D\u96A8\u6642\u63D2\u5165\u7CFE\u504F\u6307\u4EE4\uFF0C\u6216\u6309 Esc \u4E2D\u6B62...",
    mockGateTitle: "\u5B89\u5168\u6514\u622A \xB7 \u9700\u78BA\u8A8D",
    mockMergeBtn: "\u4E00\u9375\u5408\u4F75",
    soloBannerBadge: "SOLO BUILDER",
    soloBannerTitle: "\u4E00\u500B\u4EBA\u505A\u7368\u7ACB\u7522\u54C1\uFF1F",
    soloBannerDesc: "\u80FD\u529B\u6E2C\u8A55\u3001\u6A21\u578B\u5E95\u50F9\u8CEC\u672C\u8207\u4E00\u4EBA\u516C\u53F8\u5BE6\u6230\u8986\u76E4",
    soloBannerCta: "\u9032\u5165\u4E00\u4EBA\u516C\u53F8\u9580\u6237 \u2192",
    bentoDesktopTitle: "Hoxi Desktop",
    bentoDesktopDesc: "\u55AE\u5305\u958B\u7BB1\u5373\u7528\u3002\u591A\u6703\u8A71\u9694\u96E2\u958B\u767C\uFF0C2\u20134 \u500B\u6A21\u578B\u540C\u984C\u8CFD\u99AC\u4E00\u9375\u5408 Diff\u3002",
    bentoStatRam: "~30 MB \u5167\u5B58",
    bentoStatStart: "0.2s \u51B7\u555F\u52D5",
    bentoStatCli: "\u591A CLI \u63A5\u529B",
    bentoStatLicense: "\u514D\u767B\u9304 \xB7 \u96E2\u7DDA\u53EF\u7528",
    bentoArchNote: "macOS (Apple Silicon) \xB7 Windows (x64) \xB7 Linux (x64)",
    bentoCliTitle: "\u591A CLI \u7121\u7E2B\u63A5\u529B",
    bentoCliDesc: "\u9ED8\u8A8D\u8DD1\u5167\u7F6E Go \u5F15\u64CE\uFF0C\u9650\u6D41\u96A8\u6642\u71B1\u5207 Claude Code\u3001Codex \u8207 Gemini\u3002",
    bentoMobileTitle: "\u624B\u6A5F E2EE \u9059\u63A7",
    bentoMobileBadge: "E2EE",
    bentoMobileDesc: "\u6383\u78BC\u76F4\u9023\uFF0C\u96E2\u5E2D\u5BE9 Diff\u3001\u6279\u547D\u4EE4\u3001\u76EF\u670D\u52D9\u5668\uFF0C\u9644\u958B\u6E90 Remote APK\u3002",
    bentoModelTitle: "\u81EA\u5E36 Key \xB7 \u5BE6\u6642\u6A21\u578B\u5E95\u50F9\u699C",
    bentoModelDesc: "\u5B98\u65B9 Key \u8207\u672C\u5730 Ollama \u96F6\u62BD\u6210\uFF0C\u9644\u5BE6\u6E2C\u8DD1\u5206\u8207\u771F\u5BE6\u5E95\u50F9\u5C0D\u6BD4\u3002",
    bentoOpenTitle: "\u514D\u767B\u9304\u958B\u6E90 \xB7 \u6C99\u7BB1\u8B77\u822A",
    bentoOpenDesc: "\u652F\u6301\u7D14\u96E2\u7DDA\u904B\u884C\uFF0C\u9AD8\u5371\u547D\u4EE4\u57F7\u884C\u524D\u6514\u622A\uFF0C\u7121\u4EBA\u503C\u5B88\u9396\u9032\u7CFB\u7D71\u6C99\u7BB1\u3002",
    pillarsBadge: "CORE CAPABILITIES",
    pillarsTitle: "\u70BA\u771F\u5BE6\u5DE5\u7A0B\u6253\u78E8\u7684\u516D\u500B\u7D30\u7BC0",
    pillarsSub: "\u8F15\u91CF\u3001\u9694\u96E2\u3001\u53EF\u63A7\u3001\u7701\u9322\u2014\u2014\u6BCF\u4E00\u9805\u90FD\u80FD\u5728\u672C\u5730\u76F4\u63A5\u9A57\u8B49",
    p1Tag: "\u8F15\u91CF\u5167\u6838",
    p1Title: "30 MB \u5167\u5B58\uFF0C0.2 \u79D2\u51B7\u555F\u52D5",
    p1Desc: "\u5167\u7F6E Go \u539F\u751F\u5F15\u64CE\u8207\u672C\u5730 SQLite\uFF0C\u55AE\u5305\u958B\u7BB1\u5373\u7528\uFF0C\u544A\u5225\u81C3\u816B\u6BBC\u61C9\u7528\uFF0C\u652F\u6301\u514D\u767B\u9304\u7D14\u96E2\u7DDA\u904B\u884C\u3002",
    p2Tag: "\u4E26\u884C\u8CFD\u99AC",
    p2Title: "\u7368\u7ACB Worktree + \u591A\u6A21\u578B\u540C\u984C\u7AF6\u6280",
    p2Desc: "\u6BCF\u500B\u6703\u8A71\u7368\u4F54\u7368\u7ACB\u5206\u652F\u4E92\u4E0D\u5E72\u64FE\uFF1B\u8B93 2\u20134 \u500B\u6A21\u578B\u540C\u984C\u4F5C\u7B54\uFF0C\u5C0D\u7167 Diff \u4E00\u9375\u64C7\u512A\u5408\u4F75\u3002",
    p3Tag: "\u591A\u5F15\u64CE\u63A5\u529B",
    p3Title: "\u9650\u6D41\u96A8\u6642\u63DB\u5F15\u64CE\uFF0C\u4E0D\u65B7\u4E0A\u4E0B\u6587",
    p3Desc: "\u540C\u4E00\u6703\u8A71\u71B1\u5207\u5167\u7F6E\u5F15\u64CE\u8207\u4E3B\u6D41\u7DE8\u7A0B CLI\uFF0C\u4E00\u9375\u5C0E\u5165\u6B77\u53F2\u6703\u8A71\u4E26\u6C89\u6FB1\u672C\u5730\u9805\u76EE\u8A18\u61B6\u3002",
    p4Tag: "\u8D70\u51FA\u804A\u5929\u6846",
    p4Title: "\u5167\u7F6E\u700F\u89BD\u5668\u3001\u96FB\u8166\u63A7\u5236\u8207\u5B9A\u6642\u4EFB\u52D9",
    p4Desc: "\u76F4\u63A5\u9A45\u52D5\u6301\u4E45\u5316 Chrome \u6216\u63A5\u7BA1\u5DF2\u767B\u9304\u6A19\u7C64\u9801\uFF0C\u6309\u55AE\u61C9\u7528\u6388\u6B0A\u63A7\u684C\u9762\u8EDF\u4EF6\u4E26\u81EA\u52D5\u8DD1\u5B9A\u6642\u4EFB\u52D9\u3002",
    p5Tag: "\u7701\u9322\u7A69\u5B9A",
    p5Title: "\u96D9\u6A21\u578B\u7701\u9322\u3001\u4FDD\u7DE9\u5B58\u3001\u672C\u5730\u96F6 502",
    p5Desc: "100% \u81EA\u5E36 Key \u6216\u672C\u5730 Ollama\uFF1B\u5F37\u6A21\u578B\u898F\u5283\u914D\u8F15\u6A21\u578B\u57F7\u884C\u58D3\u4F4E\u8CEC\u55AE\uFF0C\u958B\u4EE3\u7406\u81EA\u52D5\u7E5E\u904E\u56DE\u74B0\u3002",
    p6Tag: "\u5B89\u5168\u9060\u63A7",
    p6Title: "Seatbelt \u6C99\u7BB1 + \u624B\u6A5F\u7AEF E2EE \u5BE9\u6279",
    p6Desc: "\u5168\u5F15\u64CE\u6514\u622A\u522A\u5EAB\u3001\u63D0\u6B0A\u8207\u8B80\u5BC6\u9470\uFF1B\u7121\u4EBA\u503C\u5B88\u9396\u9032\u64CD\u4F5C\u7CFB\u7D71\u6C99\u7BB1\uFF0C\u5916\u51FA\u624B\u6A5F\u7AEF\u52A0\u5BC6\u6279\u547D\u4EE4\u3002",
    tabWorktree: "01 \xB7 \u4E26\u884C & \u8CFD\u99AC",
    tabHandoff: "02 \xB7 \u591A CLI \u63A5\u529B",
    tabAutomation: "03 \xB7 \u700F\u89BD\u5668 & \u96FB\u8166",
    tabSteer: "04 \xB7 Seatbelt \u6C99\u7BB1",
    tabMobile: "05 \xB7 E2EE \u624B\u6A5F\u9060\u63A7",
    faqBadge: "FAQ",
    faqTitle: "\u5E38\u898B\u554F\u984C",
    faqSub: "\u95DC\u65BC\u67B6\u69CB\u3001\u96B1\u79C1\u3001\u96E2\u7DDA\u8207\u6210\u672C\u7684\u76F4\u63A5\u56DE\u7B54",
    faq1Q: "\u9700\u8981\u984D\u5916\u5B89\u88DD OpenCode \u6216\u5916\u90E8 CLI \u55CE\uFF1F",
    faq1A: "\u4E0D\u9700\u8981\u3002Hoxi \u5167\u7F6E\u9032\u7A0B\u5167 Go \u539F\u751F\u5F15\u64CE\uFF0C\u586B\u597D API Key \u6216\u672C\u5730 Ollama \u5373\u53EF\u5BEB\u4EE3\u78BC\uFF1B\u9700\u8981\u6642\u4E5F\u53EF\u96A8\u6642\u5207\u63DB\u6216\u63A5\u7BA1 Claude Code\u3001Codex\u3001Gemini CLI \u7B49\u5DE5\u5177\u3002",
    faq2Q: "\u548C Cursor / Claude Code \u76F8\u6BD4\uFF0C\u6838\u5FC3\u5340\u5225\u662F\u4EC0\u9EBC\uFF1F",
    faq2A: "\u4F60\u53EF\u4EE5\u7E7C\u7E8C\u7528\u539F\u4F86\u7684\u7DE8\u8F2F\u5668\u548C Claude Code\u3002Hoxi \u6574\u5408\u591A\u500B\u5C0D\u8A71\u3001\u7368\u7ACB\u5DE5\u4F5C\u6A39\u3001\u7A0B\u5F0F\u78BC\u5BE9\u67E5\u548C\u5BE9\u6279\uFF0C\u9084\u80FD\u5728\u4E0D\u540C CLI \u4E4B\u9593\u63A5\u529B\u3002",
    faq3Q: "\u9700\u8981\u8A3B\u518A\u55CE\uFF1F\u53EF\u4EE5\u96E2\u7DDA\u4F7F\u7528\u55CE\uFF1F",
    faq3A: "\u672C\u6A5F\u958B\u767C\u7121\u9700\u8A3B\u518A\u3002\u9810\u5148\u8A2D\u5B9A\u597D Ollama \u7B49\u672C\u6A5F\u6A21\u578B\u5F8C\uFF0C\u53EF\u4EE5\u96E2\u7DDA\u5DE5\u4F5C\u3002\u96F2\u7AEF\u6A21\u578B\u3001\u7DDA\u4E0A\u5DE5\u5177\u548C\u8DE8\u7DB2\u9023\u7DDA\u9700\u8981\u7DB2\u7D61\u3002",
    faq4Q: "\u7A0B\u5F0F\u78BC\u6703\u50B3\u5230\u54EA\u88CF\uFF1F\u57F7\u884C\u6B0A\u9650\u5982\u4F55\u63A7\u5236\uFF1F",
    faq4A: "\u5DE5\u4F5C\u5340\u4FDD\u5B58\u5728\u672C\u6A5F\u3002\u4F7F\u7528\u96F2\u7AEF\u6A21\u578B\u6642\uFF0C\u63D0\u793A\u53CA\u76F8\u95DC\u7A0B\u5F0F\u78BC\u6703\u767C\u5F80\u4F60\u9078\u64C7\u7684\u670D\u52D9\u5546\u6216\u9598\u9053\u3002\u654F\u611F\u547D\u4EE4\u53D7\u672C\u6A5F\u5BE9\u6279\u7B56\u7565\u7D04\u675F\uFF0C\u7CFB\u7D71\u6C99\u7BB1\u7684\u53EF\u7528\u6027\u53D6\u6C7A\u65BC\u5E73\u53F0\u3002",
    faq5Q: "\u624B\u6A5F\u7AEF\u600E\u9EBC\u9023\u96FB\u8166\uFF1F\u6578\u64DA\u6703\u7D93\u904E\u7B2C\u4E09\u65B9\u670D\u52D9\u5668\u55CE\uFF1F",
    faq5A: "\u5728\u684C\u9762\u7AEF\u767C\u8D77\u914D\u5C0D\u3002\u624B\u6A5F\u53EF\u4EE5\u900F\u904E\u672C\u6A5F\u7DB2\u7D61\u6216\u5DF2\u8A2D\u5B9A\u7684\u96A7\u9053\u9023\u63A5\u3002\u555F\u7528\u7AEF\u5230\u7AEF\u52A0\u5BC6\u5F8C\uFF0C\u4E2D\u7E7C\u7121\u6CD5\u8B80\u53D6\u696D\u52D9\u5167\u5BB9\uFF0C\u4F46\u4ECD\u53EF\u898B\u6642\u5E8F\u548C\u6D41\u91CF\u5927\u5C0F\u7B49\u5143\u8CC7\u6599\u3002",
    faq6Q: "\u8EDF\u4EF6\u600E\u9EBC\u6536\u8CBB\uFF1F\u8ABF\u7528\u6A21\u578B\u6709\u62BD\u6210\u55CE\uFF1F",
    faq6A: "\u684C\u9762\u7AEF\u548C CLI \u7684\u6838\u5FC3\u6309 Apache-2.0 \u958B\u6E90\u3002\u81EA\u5099 Key \u76F4\u9023\u6642\u7531\u6A21\u578B\u670D\u52D9\u5546\u8A08\u8CBB\uFF0CHoxi \u4E0D\u52A0\u50F9\u3002\u53EF\u9078\u64F4\u5145\u529F\u80FD\u548C\u7DDA\u4E0A\u670D\u52D9\u53EF\u80FD\u53E6\u5916\u6536\u8CBB\u3002"
  },
  download: {
    heroEyebrow: "HOXI DESKTOP \xB7 GO + WAILS \u539F\u751F\u5F15\u64CE",
    title: "\u4E0B\u8F09 Hoxi \u5BA2\u6237\u7AEF",
    subtitle: "\u5167\u7F6E Go \u539F\u751F\u5F15\u64CE\uFF0C\u55AE\u5305\u514D\u767B\u9304\u958B\u7BB1\u5373\u7528\u3002\u5B89\u88DD\u5305\u3001\u4E00\u9375\u8173\u672C\u8207 SHA-256 \u6821\u9A57\u503C\u5BE6\u6642\u540C\u6B65\u3002",
    seoTitle: "\u4E0B\u8F09 Hoxi \u2014 macOS\u3001Windows\u3001Linux\u3001iOS \u548C Android",
    seoDescription: "\u4E0B\u8F09\u9069\u7528\u65BC macOS\u3001Windows \u548C Linux \u7684 Hoxi \u684C\u9762\u7248\uFF0C\u67E5\u770B CLI \u5B89\u88DD\u6307\u4EE4\u3001SHA-256 \u6821\u9A57\u503C\u548C\u7248\u672C\u8A18\u9304\u3002\u53E6\u63D0\u4F9B iOS \u548C Android \u624B\u6A5F\u7248\u53CA\u914D\u5C0D\u8AAA\u660E\u3002",
    latestLine: "\u7576\u524D\u6700\u65B0\u7248\u672C v{version} \xB7 \u767C\u4F48\u65BC {date}",
    latestBadge: "\u6700\u65B0",
    currentDevice: "\u7576\u524D\u8A2D\u5099",
    detectedDevice: "\u5DF2\u8B58\u5225\u7576\u524D\u7CFB\u7D71",
    versionLabel: "\u7248\u672C",
    releasedLabel: "\u767C\u4F48\u65BC",
    sizeLabel: "\u9AD4\u7A4D",
    minSystem: "\u8981\u6C42 macOS {version} \u53CA\u4EE5\u4E0A",
    archMac: "Apple Silicon (arm64, macOS 13+) \xB7 .dmg",
    archMacX64: "Intel (x64, macOS 13+) \xB7 .dmg",
    archWindows: "Windows 10/11 (x64) \xB7 setup.exe / .zip",
    archWindowsArm64: "Windows 11 (ARM64) \xB7 setup.exe / .zip",
    archLinux: "x64 \xB7 \u684C\u9762\u7AEF / \u7121\u982D\u5BBF\u4E3B (.tar.gz)",
    assetMacArm64: "macOS (Apple Silicon)",
    assetMacX64: "macOS (Intel x64)",
    assetWindowsX64: "Windows (x64)",
    assetWindowsArm64: "Windows (ARM64)",
    assetLinuxX64: "Linux (x64)",
    allPackagesTitle: "\u5168\u90E8\u684C\u9762\u7AEF\u5B89\u88DD\u5305",
    allPackagesSub: "\u5B98\u65B9\u76F4\u93C8",
    shaCopied: "\u5DF2\u8907\u88FD",
    altMirror: "\u5099\u7528\u93E1\u50CF",
    browseReleases: "\u524D\u5F80 Releases \u5217\u8868",
    githubAllReleases: "\u5168\u90E8 GitHub Releases",
    checksumNote: "\u5B89\u88DD\u5305\u9AD4\u7A4D\u8207 SHA-256 \u5BE6\u6642\u540C\u6B65\u81EA\u767C\u5E03\u7CFB\u7D71\uFF0C\u4E0B\u8F09\u5F8C\u53EF\u76F4\u63A5\u6838\u5C0D\u3002",
    cliTitle: "\u4E00\u884C\u547D\u4EE4\u5B89\u88DD",
    cliSubtitle: "\u81EA\u52D5\u6821\u9A57 SHA-256\uFF0C\u5B89\u88DD\u61C9\u7528\u4E26\u5C07 hoxi \u52A0\u5165\u7D42\u7AEF PATH\u3002",
    cliUnixLabel: "macOS / Linux",
    cliWindowsLabel: "Windows PowerShell",
    cliCopy: "\u8907\u88FD",
    cliCopied: "\u5DF2\u8907\u88FD",
    cliNote: "\u652F\u6301\u6307\u5B9A\u7248\u672C\u3001\u81EA\u5B9A\u7FA9\u93E1\u50CF\u8207\u4E7E\u6DE8\u5378\u8F09\uFF0C\u5B8C\u6574\u8173\u672C\u516C\u958B\u5728 GitHub \u5009\u5EAB scripts/ \u76EE\u9304\u3002",
    desktopSectionTitle: "Hoxi Desktop \xB7 \u684C\u9762\u5DE5\u4F5C\u53F0",
    mobileBadge: "MOBILE \xB7 E2EE \u9060\u63A7",
    mobileTitle: "\u4E0B\u8F09 Hoxi \u624B\u6A5F\u7248",
    mobileSubtitle: "\u8207\u96FB\u8166\u914D\u5C0D\u5F8C\uFF0C\u7528\u624B\u6A5F\u67E5\u770B\u9032\u5EA6\u3001\u6AA2\u67E5\u7A0B\u5F0F\u78BC\u5DEE\u7570\u548C\u5BE9\u6279\u64CD\u4F5C\u3002\u652F\u63F4\u672C\u6A5F\u7DB2\u7D61\u548C\u52A0\u5BC6\u96A7\u9053\u9023\u63A5\u3002",
    mobileIosTitle: "Hoxi iOS \u7248 (iPhone)",
    mobileIosArch: "\u5BE9\u6279\u901A\u77E5\u53EA\u986F\u793A\u6578\u91CF\uFF0C\u652F\u63F4\u8A9E\u97F3\u8F38\u5165",
    mobileIosIpa: "IPA \u6A94\u6848\u9700\u8981\u6709\u6548\u7C3D\u7F72\uFF0C\u7121\u6CD5\u5728 Safari \u4E2D\u76F4\u63A5\u5B89\u88DD",
    mobileAndroidTitle: "Hoxi Android \u7248",
    mobileAndroidArch: "APK \u76F4\u88DD \xB7 \u5C40\u57DF\u7DB2\u512A\u5148\u8207\u96A7\u9053\u81EA\u52D5\u5207\u63DB",
    mobileStatusBadge: "\u66AB\u672A\u63D0\u4F9B\u4E0B\u8F09",
    mobileRemoteBadge: "\u958B\u6E90\u5B58\u6A94",
    mobileRemoteTitle: "\u5F9E Hoxi Remote \u9077\u79FB",
    mobileRemoteDesc: "\u820A\u7248 Hoxi Remote \u5DF2\u505C\u6B62\u7DAD\u8B77\u3002\u8ACB\u5728\u684C\u9762\u7AEF\u64A4\u92B7\u820A\u914D\u5C0D\uFF0C\u53E6\u884C\u5B89\u88DD\u4E0A\u65B9\u7684 Hoxi \u624B\u6A5F\u7248\u4E26\u91CD\u65B0\u914D\u5C0D\u3002",
    mobileRemoteCta: "\u67E5\u770B\u6E90\u78BC\u5B58\u6A94",
    mobileF1Title: "\u6383\u78BC\u914D\u5C0D \xB7 \u7AEF\u5230\u7AEF\u52A0\u5BC6",
    mobileF1Desc: "\u5728\u684C\u9762\u7AEF\u767C\u8D77\u914D\u5C0D\uFF0C\u53EF\u900F\u904E\u672C\u6A5F\u7DB2\u7D61\u6216\u5DF2\u8A2D\u5B9A\u7684\u96A7\u9053\u9023\u63A5\u3002",
    mobileF2Title: "\u50C5\u8A08\u6578\u5BE9\u6279\u63A8\u9001",
    mobileF2Desc: "Agent \u89F8\u767C\u6514\u622A\u6642\u50C5\u63A8\u9001\u5F85\u8655\u7406\u6578\u91CF\uFF0C\u7D55\u4E0D\u4E0A\u50B3\u4EE3\u78BC\u6216\u547D\u4EE4\u6B63\u6587\uFF0C\u6253\u958B App \u5373\u53EF\u78BA\u8A8D\u3002",
    mobileF3Title: "\u7DE8\u78BC\u6D41 + Diff \u5BE9\u95B1",
    mobileF3Desc: "\u5728\u624B\u6A5F\u4E0A\u8DDF\u9032\u958B\u767C\u9032\u5EA6\uFF0C\u5BE9\u67E5\u5DE5\u4F5C\u6A39\u4E2D\u7684\u7A0B\u5F0F\u78BC\u8B8A\u66F4\u3002",
    mobileNotifyBtn: "\u67E5\u8A62\u53D6\u5F97\u65B9\u5F0F",
    historyTitle: "\u7248\u672C\u6B77\u53F2",
    historySub: "\u6309\u8A9E\u8A00\u5BE6\u6642\u540C\u6B65\u5404\u7248\u672C\u66F4\u65B0\u8AAA\u660E\u8207\u5B98\u65B9\u5B89\u88DD\u5305\u3002",
    upgradeNotesLabel: "\u5347\u7D1A\u63D0\u793A",
    showAllReleases: "\u67E5\u770B\u5168\u90E8 {count} \u500B\u7248\u672C",
    showFewerReleases: "\u6536\u8D77\u65E9\u671F\u7248\u672C",
    historyNoNotes: "\u8A72\u7248\u672C\u672A\u9644\u66F4\u65B0\u8AAC\u660E\u3002",
    historyEmpty: "\u66AB\u7121\u767C\u4F48\u8A18\u9304\u3002",
    allVersions: "\u5168\u90E8\u7248\u672C\u8207\u79FB\u52D5\u7AEF"
  },
  soloPage: {
    badge: "\u4E00\u4EBA\u516C\u53F8 \xB7 \u6E2C\u8A55\u3001\u9078\u578B\u8207\u5BE6\u6230",
    titleLine1: "\u7528 AI \u6B66\u88DD\u81EA\u5DF1\uFF0C",
    titleLine2: "\u6D3B\u6210\u4E00\u652F\u968A\u4F0D",
    subtitle: "\u4E94\u7DAD\u80FD\u529B\u6E2C\u8A55\u3001\u771F\u5BE6\u6A21\u578B\u5E95\u50F9\u8CEC\u672C\u3001\u7368\u7ACB\u958B\u767C\u5DE5\u5177\u7BB1\u8207\u53EF\u8907\u7528\u7684\u5BE6\u6230\u8986\u76E4",
    endorsement: "\u4E00\u4EBA\u516C\u53F8\u5BE6\u6230\u8A18\u9304 \xB7 \u81F4\u656C\u6BCF\u4E00\u4F4D\u7368\u7ACB\u958B\u767C\u8005",
    seoTitle: "\u4E00\u4EBA\u516C\u53F8\u5BE6\u6230\u4E2D\u5FC3 \u2014 AI \u80FD\u529B\u6E2C\u8A55\u8207\u7B97\u529B\u964D\u672C\u6307\u5357 | Hoxi",
    seoDescription: "\u5C08\u70BA\u7368\u7ACB\u958B\u767C\u8005\u8207\u4E00\u4EBA\u516C\u53F8\u6253\u9020\u7684\u4E94\u7DAD\u80FD\u529B\u6E2C\u8A55\u3001\u5927\u6A21\u578B\u80FD\u529B\u8207\u50F9\u683C\u5C0D\u6BD4\u3001\u5BE6\u6230\u9805\u76EE\u62C6\u89E3\u8207\u5168\u68E7\u51FA\u6D77\u5DE5\u5177\u7BB1"
  },
  homeSidebar: {
    authorAvatar: "H",
    authorName: "\u6211\u662F\u53EF\u6A02 (Coller)",
    authorInitial: "C",
    authorRole: "Hoxi \u7AD9\u9577",
    communityBtn: "\u806F\u7E6B\u8207\u4EA4\u6D41",
    aboutMe: "\u95DC\u65BC\u6211",
    projectsTitle: "\u6211\u5728\u505A\u7684\u9805\u76EE",
    projectsAll: "\u5168\u90E8\u9805\u76EE",
    dataTitle: "\u6578\u64DA",
    dataSummary: "\u5DF2\u6536\u9304 {models} \u500B\u6A21\u578B \xB7 {vendors} \u5BB6\u5EE0\u5546",
    blogTitle: "\u5BE6\u6230\u535A\u5BA2",
    blogAll: "\u5168\u90E8\u6587\u7AE0"
  },
  homeReadiness: {
    badge: "\u80FD\u529B\u6E2C\u8A55",
    title: "\u505A\u4E00\u4EBA\u516C\u53F8\uFF0C\u4F60\u9084\u5DEE\u54EA\u4E00\u584A\uFF1F",
    subtitle: "12 \u9053\u60C5\u666F\u984C\uFF0C\u770B\u4F60\u5728\u9A57\u8B49\u3001\u4EA4\u4ED8\u3001\u5206\u767C\u3001\u6210\u672C\u548C\u5FC3\u614B\u4E0A\u7684\u77ED\u677F",
    roleLabel: "\u6309\u5D17\u4F4D\u51FA\u984C\uFF1A",
    roleEng: "\u5DE5\u7A0B\u5E2B",
    rolePm: "\u7522\u54C1\u7D93\u7406",
    roleDesign: "\u8A2D\u8A08\u5E2B",
    roleGrowth: "\u904B\u71DF\u589E\u9577",
    roleTrade: "\u5916\u8CBF / \u8DE8\u5883",
    startBtn: "\u958B\u59CB\u6E2C\u8A55",
    durationNote: "\u514D\u767B\u9304 \xB7 \u7D04 3 \u5206\u9418",
    dimTitle: "\u4E94\u500B\u7DAD\u5EA6",
    dimSample: "\u793A\u4F8B",
    dimCta: "\u770B\u770B\u6BCF\u500B\u7DAD\u5EA6\u6E2C\u4EC0\u9EBC \u2192",
    dim1Name: "\u5546\u696D\u8207\u9A57\u8B49\u55C5\u89BA",
    dim1Focus: "MVP\u6536\u8CBB\u9A57\u8B49",
    dim2Name: "\u5168\u68E7 AI \u4EA4\u4ED8\u529B",
    dim2Focus: "\u7AEF\u5230\u7AEF\u4EA4\u4ED8",
    dim3Name: "\u6D41\u91CF\u8207\u5206\u767C\u529B",
    dim3Focus: "\u51B7\u5553\u52D5\u5206\u767C",
    dim4Name: "\u6210\u672C\u6838\u7B97\u8207\u69D3\u687F",
    dim4Focus: "\u7B97\u529B\u6210\u672C\u6838\u7B97",
    dim5Name: "\u5FC3\u667A\u8DD1\u9053\u8207\u97CC\u6027",
    dim5Focus: "\u6297\u632B\u8207\u6B62\u640D"
  },
  homeSavings: {
    title: "\u6A21\u578B\u80FD\u529B\u8207\u50F9\u683C\u5C0D\u6BD4",
    subtitle: "\u4E3B\u6D41\u5927\u6A21\u578B\u80FD\u529B\u8A55\u5206\u3001\u5B98\u65B9\u5E95\u50F9\u8207\u6027\u50F9\u6BD4\u5C0D\u6BD4",
    viewAll: "\u67E5\u770B\u5168\u90E8\u6A21\u578B",
    dataGlance: "\u5BE6\u6E2C\u6578\u64DA\u4E00\u89BD",
    tabGateways: "\u4E2D\u8F49\u7AD9",
    tabModels: "\u6A21\u578B",
    tabPlans: "\u7DE8\u7A0B\u5957\u9910",
    colGateway: "\u4E2D\u8F49\u7AD9",
    colLatency: "\u5EF6\u9072",
    colUptime: "\u5728\u7DDA\u7387",
    colPrice: "\u53C3\u8003\u55AE\u50F9",
    colAction: "\u64CD\u4F5C",
    colModel: "\u6A21\u578B",
    colScenes: "\u6A19\u7C64 / \u5834\u666F",
    colScore: "\u7D9C\u5408\u5206",
    colBlended: "\u6DF7\u5408\u55AE\u50F9",
    configureBtn: "\u8A73\u60C5\u8207\u914D\u7F6E",
    detailsLink: "\u8A73\u60C5 \u2192",
    quotaLink: "\u67E5\u770B\u984D\u5EA6 \u2192",
    overallPrefix: "\u7D9C\u5408"
  },
  homeTools: {
    title: "\u5168\u68E7\u5DE5\u5177\u7BB1",
    viewAll: "\u5168\u90E8 {count} \u500B",
    freeStart: "\u514D\u8CBB\u8D77\u6B65",
    visitSite: "\u5B98\u7DB2"
  },
  authDesktop: {
    title: "\u6388\u6B0A\u767B\u9304 Hoxi \u684C\u9762\u5BA2\u6237\u7AEF",
    invalidState: "\u7121\u6548\u7684\u6388\u6B0A\u93C8\u63A5\uFF08\u7F3A\u5C11\u6216\u683C\u5F0F\u932F\u8AA4\u7684 state \u53C3\u6578\uFF09\u3002\u8ACB\u5728 Hoxi \u5BA2\u6237\u7AEF\u91CD\u65B0\u767C\u8D77\u6388\u6B0A",
    cancelled: "\u5DF2\u53D6\u6D88\u6388\u6B0A\u3002\u60A8\u53EF\u4EE5\u76F4\u63A5\u95DC\u9589\u6B64\u6A19\u7C64\u9801\u4E26\u8FD4\u56DE Hoxi \u5BA2\u6237\u7AEF",
    checkingSession: "\u6B63\u5728\u9A57\u8B49\u5B98\u7DB2\u767B\u9304\u72C0\u614B...",
    redirectingLogin: "\u672A\u6AA2\u6E2C\u5230\u767B\u9304\u72C0\u614B\uFF0C\u6B63\u5728\u524D\u5F80\u767B\u9304\u9801\u9762...",
    subtitle: "Hoxi \u684C\u9762\u7AEF\u6B63\u5728\u7533\u8ACB\u8207\u7576\u524D\u8CEC\u865F\u5EFA\u7ACB\u9023\u63A5\u4E26\u540C\u6B65\u958B\u767C\u6B0A\u9650",
    accountLabel: "\u6388\u6B0A\u767B\u9304\u8CEC\u865F",
    activeBadge: "Active",
    perm1: "\u540C\u6B65\u60A8\u7684 Hoxi \u8CEC\u865F\u8EAB\u4EFD\u3001\u9023\u63A5\u914D\u7F6E\u8207\u6703\u54E1\u7A4D\u5206",
    perm2: "\u7372\u53D6\u6700\u65B0\u7248\u672C\u5728\u7DDA\u66F4\u65B0\u8207\u591A\u5E73\u53F0\u93E1\u50CF",
    singleDeviceNote: "\u63D0\u793A\uFF1A\u5B8C\u6210\u6388\u6B0A\u5F8C\u5C07\u70BA\u672C\u53F0\u8A2D\u5099\u7C3D\u767C\u7368\u4F54\u6191\u8B49\u3002\u5982\u5728\u5176\u4ED6\u8A2D\u5099\u4E0A\u5DF2\u6709\u6D3B\u8E8D\u767B\u9304\uFF0C\u820A\u6191\u8B49\u5C07\u81EA\u52D5\u5931\u6548",
    submitting: "\u6B63\u5728\u6388\u6B0A...",
    confirmBtn: "\u78BA\u8A8D\u6388\u6B0A",
    cancelBtn: "\u53D6\u6D88",
    doneTitle: "\u6388\u6B0A\u6210\u529F",
    doneDesc: "\u6191\u8B49\u5DF2\u6210\u529F\u7C3D\u767C\uFF0C\u6B63\u5728\u5617\u8A66\u81EA\u52D5\u559A\u9192 Hoxi \u684C\u9762\u5BA2\u6237\u7AEF...",
    openAppBtn: "\u7ACB\u5373\u559A\u9192 Hoxi \u5BA2\u6237\u7AEF",
    closePageHint: "\u5BA2\u6237\u7AEF\u82E5\u5DF2\u81EA\u52D5\u5B8C\u6210\u767B\u9304\uFF0C\u60A8\u53EF\u76F4\u63A5\u95DC\u9589\u6B64\u9801\u9762"
  },
  auth: {
    loginTitle: "\u767B\u9304 Hoxi",
    loginSubtitle: "\u4F7F\u7528\u958B\u767C\u8005\u8CEC\u865F\u767B\u9304\uFF0C\u540C\u6B65 Hoxi \u684C\u9762\u5DE5\u4F5C\u53F0\u8207\u96F2\u7AEF\u80FD\u529B",
    registerTitle: "\u5275\u5EFA Hoxi \u8CEC\u865F",
    registerSubtitle: "\u8A3B\u518A\u5373\u53EF\u6388\u6B0A\u767B\u9304 Hoxi \u684C\u9762\u5BA2\u6237\u7AEF\u4E26\u958B\u5553\u667A\u80FD\u9AD4\u5DE5\u7A0B\u9AD4\u9A57",
    desktopRedirectHint: "\u767B\u9304\u6210\u529F\u5F8C\u5C07\u81EA\u52D5\u8FD4\u56DE Hoxi \u684C\u9762\u7AEF\u5B8C\u6210\u8A2D\u5099\u6388\u6B0A",
    continueWithGithub: "\u4F7F\u7528 GitHub \u7E7C\u7E8C",
    continueWithGoogle: "\u4F7F\u7528 Google \u7E7C\u7E8C",
    orWithEmail: "\u6216\u4F7F\u7528\u90F5\u7BB1\u8CEC\u865F",
    orWithAccount: "\u6216\u4F7F\u7528\u8CEC\u865F\u5BC6\u78BC",
    identifier: "\u96FB\u90F5\u6216\u7528\u6236\u540D",
    identifierPlaceholder: "\u8F38\u5165\u96FB\u90F5\u6216\u7528\u6236\u540D",
    username: "\u7528\u6236\u540D\uFF08\u9078\u586B\uFF0C\u7528\u65BC\u767B\u9304\u8207\u5354\u4F5C\u57DF\u540D\uFF09",
    usernamePlaceholder: "\u4F8B\u5982 coller",
    usernameHint: "3\u201332 \u4F4D\u5C0F\u5BEB\u5B57\u6BCD\u3001\u6578\u5B57\u6216\u55AE\u500B\u9023\u5B57\u7B26\uFF1B\u8A2D\u7F6E\u5F8C\u53EF\u7528\u65BC\u767B\u9304\u4E26\u81EA\u52D5\u7D81\u5B9A\u70BA {host}",
    nickname: "\u66B1\u7A31\uFF08\u9078\u586B\uFF09",
    nicknamePlaceholder: "\u4F60\u7684\u958B\u767C\u8005\u7A31\u547C",
    email: "\u96FB\u5B50\u90F5\u7BB1",
    emailPlaceholder: "\u8F38\u5165\u5E38\u7528\u90F5\u7BB1\u5730\u5740",
    password: "\u5BC6\u78BC",
    passwordPlaceholder: "\u8F38\u5165\u767B\u9304\u5BC6\u78BC",
    signIn: "\u767B\u9304",
    signingIn: "\u6B63\u5728\u767B\u9304...",
    createAccount: "\u8A3B\u518A\u8CEC\u865F",
    creatingAccount: "\u6B63\u5728\u8A3B\u518A...",
    noAccount: "\u9084\u6C92\u6709\u8CEC\u865F\uFF1F",
    alreadyHaveAccount: "\u5DF2\u6709\u8CEC\u865F\uFF1F",
    loginFailed: "\u767B\u9304\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u90F5\u7BB1\u6216\u5BC6\u78BC\u662F\u5426\u6B63\u78BA",
    registerFailed: "\u8A3B\u518A\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u586B\u5BEB\u4FE1\u606F\u5F8C\u91CD\u8A66",
    oauthGithubFailed: "GitHub \u6388\u6B0A\u767B\u9304\u672A\u5B8C\u6210\uFF0C\u8ACB\u91CD\u8A66\u6216\u4F7F\u7528\u90F5\u7BB1\u767B\u9304",
    oauthGoogleFailed: "Google \u6388\u6B0A\u767B\u9304\u672A\u5B8C\u6210\uFF0C\u8ACB\u91CD\u8A66\u6216\u4F7F\u7528\u90F5\u7BB1\u767B\u9304",
    oauthEmailUnverified: "\u7B2C\u4E09\u65B9\u8CEC\u865F\u90F5\u7BB1\u672A\u9A57\u8B49\uFF0C\u8ACB\u5148\u9A57\u8B49\u90F5\u7BB1\u6216\u76F4\u63A5\u4F7F\u7528\u90F5\u7BB1\u5BC6\u78BC\u767B\u9304",
    agreePrefix: "\u6211\u5DF2\u5E74\u6EFF 16 \u6B72\uFF0C\u95B1\u8B80\u4E26\u540C\u610F",
    agreeAnd: "\u8207",
    agreeRequired: "\u8ACB\u5148\u95B1\u8B80\u4E26\u52FE\u9078\u540C\u610F\u300A\u670D\u52D9\u689D\u6B3E\u300B\u8207\u300A\u79C1\u96B1\u653F\u7B56\u300B",
    loginLegalPrefix: "\u767B\u9304\u5373\u8868\u793A\u60A8\u5DF2\u95B1\u8B80\u4E26\u540C\u610F"
  },
  authMobile: {
    invalidState: "\u7121\u6548\u7684\u767B\u9304\u93C8\u63A5",
    invalidStateHint: "\u8ACB\u5728 Hoxi \u624B\u6A5F\u7AEF\u91CD\u65B0\u767C\u8D77\u767B\u9304",
    exchanging: "\u6B63\u5728\u628A\u767B\u9304\u72C0\u614B\u4EA4\u7D66\u624B\u6A5F\u2026",
    readyTitle: "\u767B\u9304\u72C0\u614B\u5DF2\u5C31\u7DD2",
    readyDesc: "\u7576\u524D\u8CEC\u865F\uFF1A{account}\u3002\u8ACB\u8FD4\u56DE Hoxi \u624B\u6A5F\u7AEF\u7E7C\u7E8C\u64CD\u4F5C",
    openAppBtn: "\u6253\u958B Hoxi",
    closeHint: "\u5982\u679C\u6C92\u6709\u81EA\u52D5\u8DF3\u8F49\uFF0C\u8ACB\u9EDE\u64CA\u4E0A\u9762\u7684\u6309\u9215\uFF1B\u5B8C\u6210\u5F8C\u53EF\u95DC\u9589\u6B64\u9801\u9762",
    failedTitle: "\u767B\u9304\u672A\u5B8C\u6210",
    retryBtn: "\u91CD\u8A66"
  },
  site: {
    name: "Hoxi"
  },
  member: {
    shell: {
      eyebrow: "Hoxi Member Center",
      title: "\u6703\u54E1\u4E2D\u5FC3",
      subtitle: "\u7BA1\u7406\u60A8\u7684\u7C3D\u5230\u7A4D\u5206\u3001\u7B97\u529B\u984D\u5EA6\u3001API \u5BC6\u9470\u8207\u8ABF\u7528\u660E\u7D30",
      navEntry: "\u6703\u54E1\u4E2D\u5FC3",
      mainNavigation: "\u6703\u54E1\u5C0E\u822A",
      exploreModels: "\u700F\u89BD\u6A21\u578B\u80FD\u529B\u699C",
      guest: "Hoxi \u958B\u767C\u8005",
      rateTitle: "\u7A4D\u5206\u7D50\u7B97\u53E3\u5F91",
      rateHint: "\u7A4D\u5206\u76F4\u63A5\u843D\u5165 \u9322\u5305 points \u6C60\uFF0C\u8ABF\u7528\u6A21\u578B\u6642\u6309\u771F\u5BE6 Token \u6D88\u8017\u81EA\u52D5\u62B5\u6263\u3002"
    },
    nav: {
      dashboard: "\u6982\u89BD",
      rewards: "\u6BCF\u65E5\u7C3D\u5230\u8207\u7A4D\u5206",
      models: "\u53EF\u8ABF\u7528\u6A21\u578B",
      keys: "API \u5BC6\u9470",
      billing: "\u7A4D\u5206\u8207\u8ABF\u7528\u660E\u7D30",
      tickets: "\u6211\u7684\u8AEE\u8A62\u8207\u5DE5\u55AE",
      account: "\u8CEC\u865F\u8A2D\u7F6E"
    },
    common: {
      pointsUnit: "\u7A4D\u5206",
      loading: "\u6B63\u5728\u52A0\u8F09...",
      retry: "\u91CD\u8A66",
      actionFailed: "\u64CD\u4F5C\u672A\u6210\u529F\uFF0C\u8ACB\u7A0D\u5F8C\u91CD\u8A66",
      gatewayUnavailable: "\u7B97\u529B\u7DB2\u95DC\u66AB\u672A\u9023\u63A5\u6216\u4E0D\u53EF\u9054\uFF0C\u5BE6\u6642\u9918\u984D\u8207\u5BC6\u9470\u5217\u8868\u66AB\u4E0D\u53EF\u7528\u3002",
      verifyEmailHint: "\u60A8\u7684\u8CEC\u865F\u90F5\u7BB1\u5C1A\u672A\u5B8C\u6210\u9A57\u8B49\uFF0C\u5B8C\u6210\u9A57\u8B49\u5F8C\u5373\u53EF\u7C3D\u5230\u9818\u53D6\u7A4D\u5206\u734E\u52F5\u3002",
      goVerify: "\u53BB\u9A57\u8B49"
    },
    dashboard: {
      title: "\u6703\u54E1\u6982\u89BD",
      subtitle: "\u5BE6\u6642\u67E5\u770B\u60A8\u7684 \u7B97\u529B\u79EF\u5206\u9918\u984D\u3001\u4ECA\u65E5\u7C3D\u5230\u9032\u5EA6\u8207\u8FD1\u671F\u6A21\u578B\u8ABF\u7528\u7D71\u8A08",
      hello: "\u60A8\u597D\uFF0C{name}",
      activeDays: "\u6D3B\u8E8D\u8207\u7C3D\u5230\u71B1\u529B\u5716\uFF08\u8FD1 52 \u5468\uFF09",
      less: "\u5C11",
      more: "\u591A",
      tokenUsage: "Token \u6D88\u8017\u7E3D\u91CF",
      input: "\u8F38\u5165 Tokens",
      output: "\u8F38\u51FA Tokens",
      chatCount: "\u8ABF\u7528\u7E3D\u6B21\u6578",
      availablePoints: "\u53EF\u7528\u7A4D\u5206",
      todayCheckin: "\u4ECA\u65E5\u7C3D\u5230",
      earnedPoints: "\u7D2F\u8A08\u7372\u5F97\u7A4D\u5206",
      spentPoints: "\u7D2F\u8A08\u6D88\u8017\u7A4D\u5206",
      pendingPoints: "\u767C\u653E\u4E2D",
      allDelivered: "\u5DF2\u5168\u90E8\u5BE6\u6642\u5165\u8CEC",
      consumptionOrder: "\u7A4D\u5206\u7D50\u7B97\u93C8\u8DEF",
      viewBilling: "\u67E5\u770B\u7A4D\u5206\u660E\u7D30",
      viewAll: "\u67E5\u770B\u5168\u90E8",
      manage: "\u7BA1\u7406",
      recentTransactions: "\u8FD1\u671F\u7A4D\u5206\u5165\u8CEC\u8207\u6D88\u8CBB\u6D41\u6C34",
      noRecentTransactions: "\u66AB\u7121\u7A4D\u5206\u5165\u8CEC\u6216\u8ABF\u7528\u8A18\u9304",
      usageTitle: "\u6A21\u578B\u8ABF\u7528\u7D71\u8A08",
      usageSubtitle: "\u7D71\u8A08\u9031\u671F\u5167\u901A\u904E\u60A8\u7684 Hoxi API \u5BC6\u9470\u767C\u8D77\u7684\u771F\u5BE6\u8ABF\u7528\u532F\u7E3D",
      requestsCount: "\u8ABF\u7528\u6B21\u6578",
      tokensCount: "\u7E3D Token \u6578",
      rangePointsSpent: "\u9031\u671F\u6D88\u8017\u7A4D\u5206",
      modelBreakdown: "\u6309\u6A21\u578B\u5206\u4F48",
      noUsageYet: "\u66AB\u7121\u6A21\u578B\u8ABF\u7528\u8A18\u9304\uFF0C\u5275\u5EFA API \u5BC6\u9470\u5F8C\u5373\u53EF\u5728 Hoxi \u5BA2\u6237\u7AEF\u6216\u4EFB\u610F OpenAI \u517C\u5BB9\u5DE5\u5177\u4E2D\u8ABF\u7528\u3002",
      quickBindTitle: "\u5728 Hoxi \u5BA2\u6237\u7AEF\u4E2D\u7D81\u5B9A\u4F7F\u7528",
      quickBindDesc: "\u5728 Hoxi \u684C\u9762\u7AEF\u6216\u624B\u6A5F\u7AEF\u76F4\u63A5\u767B\u5165\u60A8\u7684 Hoxi \u8CEC\u865F\uFF0C\u5373\u53EF\u81EA\u52D5\u540C\u6B65\u6388\u6B0A\u72C0\u614B\u3001\u53EF\u7528\u6A21\u578B\u8207\u6703\u54E1\u7A4D\u5206\uFF0C\u7121\u9700\u624B\u52D5\u586B\u5BEB\u5730\u5740\u3002"
    },
    rewards: {
      title: "\u6BCF\u65E5\u7C3D\u5230\u8207\u7A4D\u5206",
      subtitle: "\u6BCF\u65E5\u7C3D\u5230\u7372\u53D6\u771F\u5BE6\u7B97\u529B\u7A4D\u5206\uFF0C\u9023\u7E8C\u7C3D\u5230\u89E3\u9396\u968E\u68AF\u734E\u52F5",
      daysStreak: "\u5929\u9023\u7C64",
      maxStreak: "\u6700\u9AD8\u9023\u7C64",
      todayReward: "\u4ECA\u65E5\u734E\u52F5",
      tomorrowReward: "\u660E\u65E5\u9810\u8A08",
      checkInNow: "\u7ACB\u5373\u7C3D\u5230\u9818\u7A4D\u5206",
      checkInStreakOnly: "\u4ECA\u65E5\u7C3D\u5230\uFF08\u7DAD\u6301\u9023\u7C64\uFF09",
      checkedIn: "\u4ECA\u65E5\u5DF2\u7C3D\u5230",
      deliveryStatus: "\u5165\u8CEC\u72C0\u614B",
      statusSucceeded: "\u5DF2\u5165\u8CEC",
      statusPending: "\u6B63\u5728\u5165\u8CEC",
      statusBlocked: "\u5F85\u7BA1\u7406\u54E1\u6838\u5C0D",
      statusCapped: "\u5DF2\u9054\u7576\u6708\u4E0A\u9650\uFF08\u50C5\u8A18\u9304\u7C3D\u5230\uFF09",
      statusCappedShort: "\u5DF2\u9054\u4E0A\u9650",
      capNoticeUser: "\u60A8\u672C\u6708\u7C3D\u5230\u7A4D\u5206\u5DF2\u9054\u4E0A\u9650\uFF0C\u4ECD\u53EF\u6BCF\u65E5\u7C3D\u5230\u4FDD\u6301\u9023\u7E8C\u8A18\u9304\uFF0C\u4E0B\u6708\u81EA\u52D5\u6062\u5FA9\u7A4D\u5206\u734E\u52F5\u3002",
      capNoticeGlobal: "\u7576\u6708\u7AD9\u9EDE\u6D3B\u52D5\u7A4D\u5206\u984D\u5EA6\u5DF2\u9818\u5B8C\uFF0C\u60A8\u4ECD\u53EF\u6BCF\u65E5\u7C3D\u5230\u4FDD\u6301\u9023\u7E8C\u8A18\u9304\uFF0C\u4E0B\u6708\u81EA\u52D5\u6062\u5FA9\u7A4D\u5206\u734E\u52F5\u3002",
      capNoticePartialUser: "\u5DF2\u6309\u60A8\u7576\u6708\u5269\u9918\u984D\u5EA6\u767C\u653E\u672C\u6B21\u7A4D\u5206\uFF0C\u672C\u6708\u7C3D\u5230\u7A4D\u5206\u5DF2\u9054\u4E0A\u9650\uFF0C\u5F8C\u7E8C\u7C3D\u5230\u5C07\u7E7C\u7E8C\u8A18\u9304\u9023\u7C64\u3002",
      capNoticePartialGlobal: "\u5DF2\u6309\u7576\u6708\u7AD9\u9EDE\u5269\u9918\u984D\u5EA6\u767C\u653E\u672C\u6B21\u7A4D\u5206\uFF0C\u672C\u6708\u6D3B\u52D5\u984D\u5EA6\u5DF2\u9818\u5B8C\uFF0C\u5F8C\u7E8C\u7C3D\u5230\u5C07\u7E7C\u7E8C\u8A18\u9304\u9023\u7C64\u3002",
      calendarTitle: "\u7C3D\u5230\u65E5\u66C6",
      milestonesTitle: "\u9023\u7E8C\u7C3D\u5230\u91CC\u7A0B\u7891",
      noMilestones: "\u7576\u524D\u66AB\u672A\u958B\u555F\u9023\u7E8C\u7C3D\u5230\u91CC\u7A0B\u7891\u52A0\u8D08\u3002",
      ruleNote: "\u57FA\u790E\u6BCF\u65E5 +{base} \u7A4D\u5206\uFF0C\u6BCF\u9023\u7E8C 1 \u5929\u905E\u589E +{step} \u7A4D\u5206\uFF0C\u65E5\u5E38\u55AE\u65E5\u4E0A\u9650 {max} \u7A4D\u5206\uFF1B\u9054\u5230\u91CC\u7A0B\u7891\u5929\u6578\u984D\u5916\u758A\u52A0\u734E\u52F5\u3002",
      ruleRandomNote: "\u6BCF\u65E5\u7C3D\u5230\u96A8\u6A5F\u62BD\u53D6 +{min}~{max} \u7A4D\u5206\u76F2\u76D2\uFF1B\u9054\u5230\u9023\u7E8C\u7C3D\u5230\u91CC\u7A0B\u7891\u5929\u6578\u984D\u5916\u758A\u52A0\u734E\u52F5\u3002",
      historyTitle: "\u8FD1\u671F\u7C3D\u5230\u8207\u7A4D\u5206\u767C\u653E\u8A18\u9304",
      noHistory: "\u66AB\u7121\u7C3D\u5230\u8A18\u9304\uFF0C\u9EDE\u64CA\u4E0A\u65B9\u6309\u9215\u5B8C\u6210\u9996\u6B21\u7C3D\u5230\u3002",
      colDate: "\u7C3D\u5230\u65E5\u671F",
      colPoints: "\u7372\u5F97\u7A4D\u5206"
    },
    models: {
      title: "\u53EF\u8ABF\u7528\u6A21\u578B\u8207\u7A4D\u5206\u5B9A\u50F9",
      subtitle: "\u7576\u524D Hoxi \u79DF\u6237\u958B\u653E\u7684\u771F\u5BE6\u53EF\u8ABF\u7528\u6A21\u578B\u6E05\u55AE\uFF0810,000 \u7A4D\u5206 = $1.00 USD\uFF09",
      searchPlaceholder: "\u641C\u7D22\u6A21\u578B\u540D\u7A31\u6216\u5EE0\u5546...",
      keyGroupLabel: "\u7576\u524D\u5206\u7D44",
      countLabel: "\u5171 {count} \u500B\u53EF\u8ABF\u7528\u6A21\u578B",
      empty: "\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u578B",
      colModel: "\u6A21\u578B\u6A19\u8B58",
      colVendor: "\u5EE0\u5546",
      colMode: "\u8A08\u8CBB\u6A21\u5F0F",
      colInputPoints: "\u8F38\u5165\u50F9\u683C (\u6BCF\u767E\u842C Token)",
      colOutputPoints: "\u8F38\u51FA\u50F9\u683C (\u6BCF\u767E\u842C Token)"
    },
    keys: {
      title: "API \u5BC6\u9470\u7BA1\u7406",
      subtitle: "\u7BA1\u7406\u8207\u60A8\u7A4D\u5206\u9322\u5305\u7D81\u5B9A\u7684\u5C08\u5C6C API \u5BC6\u9470\uFF0C\u652F\u6301\u4E00\u9375\u8F2A\u63DB\u3001\u9650\u984D\u8207\u5553\u505C",
      endpointLabel: "OpenAI \u517C\u5BB9\u63A5\u53E3\u5730\u5740",
      namePlaceholder: "\u8F38\u5165\u5BC6\u9470\u5099\u8A3B\u540D\u7A31\uFF08\u5982\uFF1AHoxi Mac\uFF09",
      createBtn: "\u65B0\u5EFA\u5BC6\u9470",
      secretBannerTitle: "\u8ACB\u7ACB\u5373\u8907\u88FD\u4E26\u59A5\u5584\u4FDD\u5B58\u60A8\u7684\u5B8C\u6574\u5BC6\u9470\uFF08\u50C5\u5C55\u793A\u4E00\u6B21\uFF09",
      copy: "\u8907\u88FD",
      copied: "\u5DF2\u8907\u88FD\u5230\u526A\u8CBC\u677F",
      hide: "\u96B1\u85CF",
      empty: "\u60A8\u9084\u6C92\u6709\u5275\u5EFA API \u5BC6\u9470\uFF0C\u9EDE\u64CA\u53F3\u4E0A\u65B9\u300C\u65B0\u5EFA\u5BC6\u9470\u300D\u751F\u6210\u7B2C\u4E00\u628A\u5BC6\u9470\u3002",
      colName: "\u540D\u7A31",
      colKey: "\u5BC6\u9470\u63A9\u78BC",
      colStatus: "\u72C0\u614B",
      colUsedPoints: "\u5DF2\u6D88\u8017\u7A4D\u5206",
      colActions: "\u64CD\u4F5C",
      statusEnabled: "\u5553\u7528\u4E2D",
      statusDisabled: "\u5DF2\u7981\u7528",
      reveal: "\u67E5\u770B",
      enable: "\u5553\u7528",
      disable: "\u7981\u7528",
      rotate: "\u91CD\u7F6E",
      delete: "\u522A\u9664"
    },
    billing: {
      title: "\u7A4D\u5206\u8207\u8ABF\u7528\u660E\u7D30",
      subtitle: "\u900F\u660E\u6838\u5C0D\u6BCF\u4E00\u7B46\u6A21\u578B\u8ABF\u7528\u6D88\u8017\u8207\u7C3D\u5230\u7A4D\u5206\u5165\u8CEC\u6D41\u6C34",
      usageProgress: "\u7D2F\u8A08\u7A4D\u5206\u4F7F\u7528\u9032\u5EA6",
      usageTrend: "\u8ABF\u7528\u91CF\u8207\u7A4D\u5206\u6D88\u8017\u8DA8\u52E2",
      requestsVsCost: "\u6240\u9078\u9031\u671F\u5167\u6BCF\u65E5\u8ACB\u6C42\u6578\u8207\u6D88\u8017\u7A4D\u5206\u5C0D\u6BD4",
      modelDistribution: "\u6A21\u578B\u6D88\u8017\u5206\u4F48",
      byEstimatedSpending: "\u6309\u6240\u9078\u9031\u671F\u6D88\u8017\u7A4D\u5206\u4F54\u6BD4",
      tabConsumption: "\u6A21\u578B\u8ABF\u7528\u6D88\u8017",
      tabRewards: "\u7A4D\u5206\u5165\u8CEC\u6D41\u6C34",
      emptyConsumption: "\u66AB\u7121\u6A21\u578B\u8ABF\u7528\u6D88\u8017\u8A18\u9304",
      emptyRewards: "\u66AB\u7121\u7A4D\u5206\u5165\u8CEC\u6D41\u6C34",
      colTime: "\u6642\u9593",
      colTokens: "\u8F38\u5165 / \u8F38\u51FA Tokens",
      colPointsSpent: "\u6D88\u8017\u7A4D\u5206",
      colRemark: "\u4F86\u6E90\u8AAC\u660E",
      colPointsDelta: "\u8B8A\u52D5\u7A4D\u5206",
      colAfterPoints: "\u8B8A\u52D5\u5F8C\u9918\u984D"
    },
    account: {
      title: "\u8CEC\u865F\u8207\u5B89\u5168\u8A2D\u7F6E",
      subtitle: "\u7BA1\u7406\u60A8\u7684 Hoxi \u8CEC\u865F\u8CC7\u6599\u3001\u767B\u9304\u5BC6\u78BC\u8207\u6703\u8A71\u72C0\u614B",
      profileTitle: "\u57FA\u672C\u8CC7\u6599",
      emailLabel: "\u7D81\u5B9A\u90F5\u7BB1",
      emailVerifiedStatus: "\u90F5\u7BB1\u5DF2\u9A57\u8B49",
      emailUnverifiedHint: "\u60A8\u7684\u90F5\u7BB1\u5C1A\u672A\u5B8C\u6210\u9A57\u8B49\uFF0C\u5B8C\u6210\u9A57\u8B49\u5F8C\u5373\u53EF\u7C3D\u5230\u9818\u53D6\u7A4D\u5206\u734E\u52F5",
      resendVerify: "\u91CD\u65B0\u767C\u9001\u9A57\u8B49\u90F5\u4EF6",
      resendingVerify: "\u767C\u9001\u4E2D...",
      resendVerifyCooldown: "\u8ACB\u5728 {sec} \u79D2\u5F8C\u91CD\u8A66",
      resendVerifySent: "\u9A57\u8B49\u90F5\u4EF6\u5DF2\u767C\u9001\uFF0C\u8ACB\u67E5\u6536",
      usernameLabel: "\u767B\u9304\u7528\u6236\u540D\uFF08\u5C08\u5C6C\u4E2D\u7E7C\u57DF\u540D\uFF09",
      usernamePlaceholder: "\u4F8B\u5982 coller",
      usernameHint: "\u652F\u6301 3\u201332 \u4F4D\u5C0F\u5BEB\u5B57\u6BCD\u3001\u6578\u5B57\u548C\u55AE\u500B\u9023\u5B57\u7B26\uFF08\u4E0D\u80FD\u4EE5\u9023\u5B57\u7B26\u958B\u982D\u6216\u7D50\u5C3E\uFF09\u3002\u53EF\u7528\u65BC\u76F4\u63A5\u767B\u9304\uFF0C\u4E26\u81EA\u52D5\u4F5C\u70BA Hoxi \u684C\u9762\u7AEF\u5354\u4F5C\u4E2D\u7E7C\u57DF\u540D",
      usernameRelayPreview: "\u5354\u4F5C\u4E2D\u7E7C\u5730\u5740",
      usernameChecking: "\u6B63\u5728\u6AA2\u67E5\u53EF\u7528\u6027\u2026",
      usernameAvailable: "\u8A72\u7528\u6236\u540D\u53EF\u7528",
      usernameCurrent: "\u7576\u524D\u5DF2\u7D81\u5B9A\u8A72\u7528\u6236\u540D",
      usernameUnset: "\u672A\u8A2D\u7F6E\u7528\u6236\u540D",
      nicknameLabel: "\u958B\u767C\u8005\u66B1\u7A31",
      saveProfile: "\u4FDD\u5B58\u8CC7\u6599",
      passwordTitle: "\u4FEE\u6539\u767B\u9304\u5BC6\u78BC",
      passwordHint: "\u5B9A\u671F\u66F4\u63DB\u9AD8\u5F37\u5EA6\u5BC6\u78BC\u6709\u52A9\u65BC\u4FDD\u8B77\u60A8\u7684 \u7B97\u529B\u7A4D\u5206\u8207 API \u5BC6\u9470\u5B89\u5168\u3002",
      changePassword: "\u4FEE\u6539\u5BC6\u78BC",
      oldPassword: "\u7576\u524D\u5BC6\u78BC",
      newPassword: "\u65B0\u5BC6\u78BC",
      confirmNewPassword: "\u78BA\u8A8D\u65B0\u5BC6\u78BC",
      passwordMismatch: "\u5169\u6B21\u8F38\u5165\u7684\u65B0\u5BC6\u78BC\u4E0D\u4E00\u81F4",
      updatePassword: "\u66F4\u65B0\u5BC6\u78BC",
      accountStatus: "\u8CEC\u865F\u8207\u7B97\u529B\u7DB2\u95DC\u72C0\u614B",
      activeStatus: "\u6B63\u5E38\u5728\u7DDA \xB7 \u7A4D\u5206\u6C60\u5DF2\u5C31\u7DD2",
      saved: "\u5DF2\u4FDD\u5B58\u66F4\u65B0",
      logoutTitle: "\u9000\u51FA\u7576\u524D\u8CEC\u865F",
      logoutDesc: "\u9000\u51FA\u5F8C\u5C07\u6E05\u9664\u7576\u524D\u700F\u89BD\u5668\u7684\u767B\u9304\u6703\u8A71",
      logoutBtn: "\u9000\u51FA\u767B\u9304"
    },
    tickets: {
      title: "\u6211\u7684\u8AEE\u8A62\u8207\u5DE5\u55AE",
      subtitle: "\u67E5\u770B\u60A8\u63D0\u4EA4\u7684\u552E\u524D\u8AEE\u8A62\u3001\u5408\u4F5C\u7559\u8A00\u8207\u6280\u8853\u652F\u6301\u5DE5\u55AE\uFF0C\u652F\u6301\u591A\u8F2A\u7570\u6B65\u5C0D\u8A71\u8DDF\u9032",
      createBtn: "\u767C\u8D77\u65B0\u8AEE\u8A62 / \u5DE5\u55AE",
      empty: "\u60A8\u9084\u6C92\u6709\u63D0\u4EA4\u904E\u4EFB\u4F55\u8AEE\u8A62\u6216\u5DE5\u55AE",
      emptyDesc: "\u7121\u8AD6\u662F\u7522\u54C1\u8AEE\u8A62\u3001\u5DE5\u5177\u6536\u9304\u3001\u5546\u52D9\u5408\u4F5C\u9084\u662F\u7B97\u529B\u7DB2\u95DC\u6392\u969C\uFF0C\u90FD\u53EF\u4EE5\u96A8\u6642\u767C\u8D77\u7559\u8A00\u3002",
      filterAll: "\u5168\u90E8\u72C0\u614B",
      colTicketNo: "\u55AE\u865F",
      colCategory: "\u985E\u578B",
      colTitle: "\u4E3B\u984C",
      colStatus: "\u72C0\u614B",
      colUpdated: "\u6700\u5F8C\u66F4\u65B0",
      titleLabel: "\u8AEE\u8A62 / \u5DE5\u55AE\u6A19\u984C",
      titlePlaceholder: "\u7C21\u8981\u6982\u62EC\u60A8\u7684\u554F\u984C\u6216\u5408\u4F5C\u610F\u5411",
      detailTitle: "\u5C0D\u8A71\u8A73\u60C5"
    }
  },
  newsletter: {
    badge: "EMAIL UPDATES",
    title: "\u8A02\u95B1\u4E00\u4EBA\u516C\u53F8\u5BE6\u6230\u5C08\u6B04\u8207\u7B97\u529B\u964D\u50F9\u9031\u5831",
    subtitle: "\u6BCF\u9031\u7CBE\u9078\u6DF1\u5EA6\u5BE6\u6230\u5FA9\u76E4\u3001\u65B0\u6A21\u578B\u9AD4\u611F\u8A55\u6E2C\u8207\u7B97\u529B\u964D\u672C\u52D5\u614B\uFF0C\u96F6\u5783\u573E\u90F5\u4EF6\uFF0C\u96A8\u6642\u53EF\u4E00\u9375\u9000\u8A02\u3002",
    placeholder: "\u8F38\u5165\u60A8\u7684\u5E38\u7528\u90F5\u7BB1\u5730\u5740",
    button: "\u514D\u8CBB\u8A02\u95B1",
    submitting: "\u63D0\u4EA4\u4E2D...",
    success: "\u8A02\u95B1\u6210\u529F\uFF01\u6709\u91CD\u8981\u66F4\u65B0\u6642\u6211\u5011\u5C07\u7B2C\u4E00\u6642\u9593\u90F5\u4EF6\u901A\u77E5\u60A8\u3002",
    error: "\u8A02\u95B1\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u90F5\u7BB1\u683C\u5F0F\u5F8C\u91CD\u8A66\u3002"
  },
  legal: {
    privacy: {
      badge: "PRIVACY POLICY",
      title: "Hoxi \u79C1\u96B1\u653F\u7B56",
      meta: "Fastix Limited\uFF08\u4E2D\u570B\u9999\u6E2F\uFF09 \xB7 \u751F\u6548\u65E5\u671F\uFF1A2026 \u5E74 11 \u6708 30 \u65E5 \xB7 \u9069\u7528\u65BC Hoxi \u6D41\u52D5\u7AEF\u3001\u684C\u9762\u7AEF\u3001hoxi.ai \u53CA hoxi.work",
      intro: "Hoxi \u662F\u7531 Fastix Limited\uFF08\u4E2D\u570B\u9999\u6E2F\uFF09\u71DF\u904B\u7684\u81EA\u8A17\u7BA1\u5DE5\u7A0B\u8207\u7814\u767C\u7D42\u7AEF\u3002\u672C\u653F\u7B56\u8AAA\u660E Hoxi\uFF08\u542B hoxi.ai\u3001hoxi.work \u53CA\u53EF\u9078 *.node.hoxi.work \u4E2D\u7E7C\u57DF\u540D\uFF09\u8655\u7406\u7684\u8CC7\u8A0A\u7BC4\u570D\u3001\u7B2C\u4E09\u65B9\u670D\u52D9\u5982\u4F55\u8655\u7406\u8CC7\u6599\uFF0C\u4EE5\u53CA\u60A8\u5982\u4F55\u96A8\u6642\u522A\u9664\u8CEC\u865F\u8207\u95DC\u806F\u8CC7\u6599\u3002",
      sec1Title: "1. \u81EA\u8A17\u7BA1\u67B6\u69CB\u8207\u9023\u63A5\u540C\u6B65\u4FDD\u8B77",
      sec1P1: "\u4F3A\u670D\u5668\u8207\u684C\u9762\u5DE5\u4F5C\u5340\u7684\u9023\u63A5\u914D\u7F6E\u9810\u8A2D\u50C5\u4FDD\u5B58\u5728\u60A8\u88DD\u7F6E\u7684\u7CFB\u7D71\u5B89\u5168\u5132\u5B58\u4E2D\uFF0C\u9664\u975E\u60A8\u4E3B\u52D5\u958B\u555F\u300C\u9023\u63A5\u540C\u6B65\u300D\uFF0C\u5426\u5247\u4E0D\u6703\u4E0A\u50B3\u81F3 hoxi.ai\u3002",
      sec1P2: "\u958B\u555F\u9023\u63A5\u540C\u6B65\u5F8C\uFF0C\u6240\u9078\u9023\u63A5\u8A18\u9304\u5728 hoxi.ai \u63A1\u7528\u4F3A\u670D\u5668\u7AEF\u975C\u614B\u52A0\u5BC6\u4FDD\u5B58\uFF08\u975E\u7AEF\u5C0D\u7AEF\u52A0\u5BC6\uFF09\u3002\u60A8\u53EF\u96A8\u6642\u95DC\u9589\u540C\u6B65\u4E26\u6E05\u9664\u96F2\u7AEF\u540C\u6B65\u8A18\u9304\u3002",
      sec2Title: "2. \u8655\u7406\u7684\u8CC7\u6599\u985E\u5225",
      sec2Item1: "\u8CEC\u865F\u57FA\u672C\u8CC7\u6599\uFF1A\u767B\u5165 hoxi.ai \u6642\u4F7F\u7528\u7684\u96FB\u90F5\u5730\u5740\u3001\u53EF\u9078\u7528\u6236\u540D\u8207\u66B1\u7A31\u3001\u53EF\u9078\u982D\u50CF\uFF0C\u4EE5\u53CA\u7B2C\u4E09\u65B9\u806F\u5408\u767B\u5165\u6A19\u8B58\uFF08Apple\u3001Google \u6216 GitHub\uFF09\u3002\u672A\u8A2D\u5B9A\u982D\u50CF\u6642\u50C5\u5728\u672C\u5730\u986F\u793A\u9996\u5B57\u6BCD\uFF0C\u4E0D\u5411\u7B2C\u4E09\u65B9\u982D\u50CF\u670D\u52D9\u5916\u767C\u96FB\u90F5\u3002",
      sec2Item2: "\u7528\u6236\u4E3B\u52D5\u63D0\u4EA4\u7684 AI \u5167\u5BB9\uFF1A\u4F7F\u7528\u5C0D\u8A71\u6216\u8A9E\u97F3\u529F\u80FD\u6642\u60A8\u4E3B\u52D5\u8F38\u5165\u7684\u6587\u5B57\u3001\u9644\u5E36\u7684\u5716\u7247\uFF0C\u4EE5\u53CA\u8A9E\u97F3\u807D\u5BEB\u6216\u5373\u6642\u901A\u8A71\u97F3\u8A0A\u3002",
      sec2Item3: "\u8A3A\u65B7\u3001\u7D71\u8A08\u8207\u5167\u5BB9\u56DE\u994B\uFF1A\u672C\u6A5F\u96A8\u6A5F\u751F\u6210\u7684\u5B89\u88DD\u6A19\u8B58\u3001\u7CFB\u7D71\u7248\u672C\u3001\u61C9\u7528\u7248\u672C\u53CA\u4E3B\u52D5\u63D0\u4EA4\u7684 AI \u5167\u5BB9\u8209\u5831\u8A18\u9304\uFF1B\u5B98\u7DB2\u516C\u958B\u9801\u9762\u4F7F\u7528 svgstat.com \u9032\u884C\u8F15\u91CF\u5316\u533F\u540D\u8A2A\u554F\u7D71\u8A08\u3002\u672C\u61C9\u7528\u4E0D\u4F7F\u7528\u5EE3\u544A\u8B58\u5225\u78BC\u9032\u884C\u8DE8\u61C9\u7528\u8FFD\u8E64\u3002",
      sec2Item4: "\u7A4D\u5206\u3001\u5EFA\u7AD9\u8207\u5DE5\u5177\u670D\u52D9\u8A18\u9304\uFF1A\u6BCF\u65E5\u7C3D\u5230\u8A18\u9304\u3001\u7A4D\u5206\u6D41\u6C34\u3001\u6A21\u578B/\u5DE5\u5177\u8ABF\u7528\u914D\u7F6E\u5143\u8CC7\u8A0A\uFF1B\u82E5\u60A8\u4E3B\u52D5\u4F7F\u7528\u5FEB\u901F\u5EFA\u7AD9\u90E8\u7F72\u5230\u500B\u4EBA Cloudflare \u8CEC\u865F\uFF0C\u81E8\u6642\u63D0\u4EA4\u7684 Cloudflare API Token \u50C5\u5728\u69CB\u5EFA\u4F47\u5217\u671F\u9593\u4EE5 AES-256-GCM \u52A0\u5BC6\u66AB\u5B58\uFF0C\u4EFB\u52D9\u5B8C\u6210\u6216\u5931\u6557\u5F8C\u81EA\u52D5\u6E05\u9664\u3002",
      sec3Title: "3. \u7B2C\u4E09\u65B9 AI \u8207\u5DE5\u5177\u670D\u52D9\u5546\u8AAA\u660E",
      sec3P1: "\u5728\u9996\u6B21\u767C\u8D77\u5C0D\u8A71\u6216\u8A9E\u97F3\u8ACB\u6C42\u524D\uFF0CHoxi \u6703\u5C55\u793A\u5916\u767C\u8CC7\u6599\u62AB\u9732\u63D0\u793A\u3002\u6839\u64DA\u60A8\u6240\u9078\u7684\u6A21\u578B\u3001\u7DB2\u95DC\u6216\u5DE5\u5177\u4ECB\u9762\uFF0C\u60A8\u63D0\u4EA4\u7684\u63D0\u554F\u6587\u5B57\u3001\u9644\u5E36\u5716\u7247\u3001\u5DE5\u5177\u8ABF\u7528\u53C3\u6578\u53CA\u53D7\u63A7\u88DD\u7F6E\u552F\u8B80\u72C0\u614B\u6458\u8981\u6703\u767C\u5F80\u60A8\u6240\u9078\u7684\u4E0A\u6E38\u670D\u52D9\u5546\uFF08\u5305\u62EC OpenAI\u3001Anthropic\u3001Google\u3001xAI\u3001DeepSeek\u3001\u963F\u91CC\u96F2\u767E\u7149\u3001\u667A\u8B5C AI\u3001\u7D93\u5BE9\u6838\u7684\u7B2C\u4E09\u65B9\u5DE5\u5177 API \u670D\u52D9\u5546\u6216\u60A8\u81EA\u8A02\u7684\u76F8\u5BB9\u7AEF\u9EDE\uFF09\uFF0C\u50C5\u7528\u65BC\u5B8C\u6210\u8A72\u6B21\u8ACB\u6C42\u3002",
      sec3P2: "Fastix Limited \u4E0D\u6703\u5411\u7B2C\u4E09\u65B9\u5EE3\u544A\u5546\u6216\u8CC7\u6599\u7D93\u7D00\u6A5F\u69CB\u51FA\u552E\u60A8\u7684\u500B\u4EBA\u8CC7\u8A0A\u6216\u5C0D\u8A71\u5167\u5BB9\u3002",
      sec4Title: "4. \u8CEC\u865F\u8A3B\u92B7\u8207\u8CC7\u6599\u4FDD\u7559\u671F\u9650",
      sec4P1: "\u60A8\u53EF\u76F4\u63A5\u5728\u624B\u6A5F\u61C9\u7528\u5167\uFF08\u6211\u7684 \u2192 \u8CEC\u865F \u2192 \u8A3B\u92B7\u8CEC\u865F\uFF09\u767C\u8D77\u8A3B\u92B7\uFF0C\u4EA6\u7121\u9700\u91CD\u88DD\u61C9\u7528\uFF0C\u76F4\u63A5\u900F\u904E Hoxi \u7DB2\u9801\u8A3B\u92B7\u9801\u63D0\u4EA4\u6C38\u4E45\u522A\u9664\u7533\u8ACB\u3002",
      sec4P2: "\u9A57\u8B49\u901A\u904E\u5F8C\uFF0CHoxi \u5C07\u7ACB\u5373\u540A\u92B7\u6D3B\u8E8D\u5DE5\u4F5C\u968E\u6BB5\u3001\u7DB2\u95DC\u5BC6\u9470\u3001\u540C\u6B65\u9023\u63A5\u8A18\u9304\u53CA Sign in with Apple \u6388\u6B0A\u3002\u7121\u6B77\u53F2\u4ED8\u8CBB\u8A02\u55AE\u7684\u8CEC\u865F\u5C07\u7ACB\u5373\u5B8C\u6210\u6C38\u4E45\u6B78\u6A94\u6E05\u7406\uFF1B\u5B58\u5728\u6B77\u53F2\u4ED8\u8CBB\u8A02\u55AE\u7684\u8CEC\u865F\u5C07\u5728 7 \u500B\u5DE5\u4F5C\u65E5\u5167\u5B8C\u6210\u6B78\u6A94\uFF0C\u50C5\u6309\u8CA1\u7A05\u5408\u898F\u8981\u6C42\u4FDD\u7559\u812B\u654F\u8CEC\u52D9\u8A18\u9304\u3002",
      deleteCta: "\u524D\u5F80\u81EA\u52A9\u8A3B\u92B7\u8CEC\u865F\u8207\u95DC\u806F\u8CC7\u6599\u9801\u9762",
      sec5Title: "5. \u5730\u5340\u79C1\u96B1\u6B0A\u5229\u8207\u806F\u7D61\u65B9\u5F0F",
      sec5P1: "\u4F9D\u64DA\u60A8\u6240\u5728\u5730\u5340\u9069\u7528\u6CD5\u898F\uFF08\u542B GDPR\u3001CCPA/CPRA\u3001\u9999\u6E2F\u300A\u500B\u4EBA\u8CC7\u6599\uFF08\u79C1\u96B1\uFF09\u689D\u4F8B\u300BPDPO \u53CA\u76F8\u95DC\u6CD5\u898F\uFF09\uFF0C\u60A8\u53EF\u7533\u8ACB\u67E5\u95B1\u3001\u66F4\u6B63\u3001\u532F\u51FA\u3001\u522A\u9664\u500B\u4EBA\u8CC7\u6599\u6216\u64A4\u56DE\u540C\u610F\u3002Hoxi \u9762\u5411\u5C08\u696D\u7814\u767C\u8207\u6210\u5E74\u958B\u767C\u8005\u7FA3\u9AD4\uFF0C\u4E0D\u9762\u5411 16 \u6B72\u4EE5\u4E0B\uFF08\u6216\u7576\u5730\u6CD5\u5B9A\u6700\u4F4E\u540C\u610F\u5E74\u9F61\u4EE5\u4E0B\uFF09\u7684\u672A\u6210\u5E74\u4EBA\u3002",
      contactPrefix: "\u5982\u6709\u79C1\u96B1\u7591\u554F\u6216\u8CC7\u6599\u8ACB\u6C42\uFF0C\u8ACB\u806F\u7D61 Fastix Limited\uFF1A"
    },
    terms: {
      badge: "TERMS OF SERVICE",
      title: "Hoxi \u7528\u6236\u670D\u52D9\u5354\u8B70",
      meta: "Fastix Limited\uFF08\u4E2D\u570B\u9999\u6E2F\uFF09 \xB7 \u751F\u6548\u65E5\u671F\uFF1A2026 \u5E74 11 \u6708 30 \u65E5 \xB7 \u9069\u7528\u65BC Hoxi \u6D41\u52D5\u7AEF\u3001\u684C\u9762\u7AEF\u3001hoxi.ai \u53CA hoxi.work",
      intro: "\u672C\u5354\u8B70\u898F\u7BC4\u60A8\u5C0D Fastix Limited\uFF08\u4E2D\u570B\u9999\u6E2F\uFF09\u71DF\u904B\u7684 Hoxi \u6D41\u52D5\u7AEF\u3001Hoxi \u684C\u9762\u7AEF\u3001hoxi.ai \u8207 hoxi.work\uFF08\u542B\u53EF\u9078 *.node.hoxi.work \u5354\u4F5C\u4E2D\u7E7C\u57DF\u540D\uFF09\u53CA\u76F8\u95DC\u8CEC\u865F\u670D\u52D9\u7684\u4F7F\u7528\u3002",
      sec1Title: "1. \u670D\u52D9\u7BC4\u570D\u8207\u7528\u6236\u8CAC\u4EFB",
      sec1Body: "Hoxi \u63D0\u4F9B\u7BA1\u7406\u81EA\u6709 GoPanel \u4F3A\u670D\u5668\u3001Hoxi \u684C\u9762\u5DE5\u4F5C\u5340\u8207 AI \u6A21\u578B\u63A5\u5165\u7684\u5DE5\u5177\u3002\u60A8\u5C0D\u81EA\u884C\u63A5\u5165\u7684\u57FA\u790E\u8A2D\u65BD\u8207\u7B2C\u4E09\u65B9\u670D\u52D9\u8CA0\u8CAC\uFF0C\u4E26\u5728\u78BA\u8A8D\u57F7\u884C\u8B8A\u66F4\u985E\u6307\u4EE4\u524D\u9032\u884C\u5BE9\u614E\u6838\u5C0D\u3002\u900F\u904E\u7C3D\u5230\u6216\u6D3B\u52D5\u7372\u5F97\u7684\u6703\u54E1\u7A4D\u5206\u4E0D\u53EF\u8F49\u8B93\u3001\u7121\u73FE\u91D1\u514C\u63DB\u50F9\u503C\uFF0C\u50C5\u9650\u5728 Hoxi \u652F\u63F4\u7684\u529F\u80FD\u5167\u4F7F\u7528\u3002",
      sec2Title: "2. AI \u751F\u6210\u8F38\u51FA\u8207\u61C9\u7528\u5167\u8209\u5831",
      sec2Body: "AI \u56DE\u8986\u57FA\u65BC\u6A5F\u7387\u751F\u6210\uFF0C\u50C5\u4F9B\u5DE5\u7A0B\u8A3A\u65B7\u53C3\u8003\uFF0C\u57F7\u884C\u524D\u8ACB\u4EBA\u5DE5\u6838\u5BE6\u3002\u82E5\u767C\u73FE\u4E0D\u6E96\u78BA\u6216\u4E0D\u7576\u7684 AI \u56DE\u8986\uFF0C\u60A8\u53EF\u5728\u4EFB\u610F\u52A9\u624B\u8A0A\u606F\u5E95\u90E8\u9EDE\u64CA\u300C\u8209\u5831\u300D\u6309\u9215\u76F4\u63A5\u56DE\u994B\u3002",
      sec3Title: "3. \u5408\u898F\u4F7F\u7528\u898F\u7BC4",
      sec3Body: "\u60A8\u9808\u5E74\u6EFF 16 \u6B72\uFF08\u6216\u9054\u5230\u6240\u5728\u5730\u5340\u6CD5\u5B9A\u884C\u70BA\u80FD\u529B\u5E74\u9F61\uFF09\uFF0C\u540C\u610F\u9075\u5B88\u9069\u7528\u6CD5\u5F8B\u6CD5\u898F\u53CA\u4E0A\u6E38\u670D\u52D9\u5546\u653F\u7B56\u4F7F\u7528 Hoxi\uFF0C\u4E0D\u5E72\u64FE\u5E73\u53F0\u53EF\u7528\u6027\u3001\u4E0D\u5F9E\u4E8B\u9055\u898F\u6293\u53D6\u6216\u6FEB\u7528\u5171\u4EAB\u8CC7\u6E90\u3002",
      sec4Title: "4. \u8CEC\u865F\u7D42\u6B62\u8207\u8CC7\u6599\u6E05\u7406",
      sec4Body: "\u60A8\u53EF\u96A8\u6642\u505C\u6B62\u4F7F\u7528 Hoxi\uFF0C\u5728\u61C9\u7528\u8A2D\u5B9A\u4E2D\u6E05\u9664\u672C\u6A5F\u6578\u64DA\uFF0C\u6216\u900F\u904E\u61C9\u7528\u5167\u53CA\u7DB2\u9801\u8A3B\u92B7\u9801\u9762\u6C38\u4E45\u522A\u9664 hoxi.ai \u8CEC\u865F\u3002",
      sec5Title: "5. \u958B\u6E90\u7D44\u4EF6\u3001\u514D\u8CAC\u8072\u660E\u8207\u9069\u7528\u6CD5\u5F8B",
      sec5Body: "\u8072\u660E\u70BA\u958B\u6E90\u7684 Hoxi \u7D44\u4EF6\u6309\u5C0D\u61C9\u5009\u5EAB\u6A19\u8A3B\u7684 Apache License 2.0 \u5354\u8B70\u5206\u767C\uFF1B\u7AD9\u5167\u63D0\u53CA\u7684\u7B2C\u4E09\u65B9\u7522\u54C1\u540D\u7A31\u3001\u6A21\u578B\u54C1\u724C\u8207\u5546\u6A19\u5747\u6B78\u5404\u81EA\u6B0A\u5229\u4EBA\u6240\u6709\uFF0C\u4E0D\u69CB\u6210\u4EFB\u4F55\u80CC\u66F8\u6216\u96B8\u5C6C\u95DC\u4FC2\u3002\u5728\u6CD5\u5F8B\u5141\u8A31\u7BC4\u570D\u5167\uFF0CHoxi \u6309\u300C\u73FE\u72C0\u300D\u63D0\u4F9B\uFF0C\u4E0D\u5C0D\u670D\u52D9\u4E0D\u4E2D\u65B7\u6216 AI \u8F38\u51FA\u7121\u8AA4\u4F5C\u64D4\u4FDD\u3002\u672C\u5354\u8B70\u9069\u7528\u4E2D\u570B\u9999\u6E2F\u7279\u5225\u884C\u653F\u5340\u6CD5\u5F8B\uFF0C\u4F46\u4E0D\u5F71\u97FF\u60A8\u5C45\u4F4F\u5730\u5F37\u5236\u6027\u6D88\u8CBB\u8005\u8207\u8CC7\u6599\u4FDD\u8B77\u6CD5\u5B9A\u6B0A\u5229\u3002"
    }
  },
  accountDelete: {
    badge: "ACCOUNT & DATA DELETION",
    title: "\u8A3B\u92B7 Hoxi \u8CEC\u865F\u8207\u95DC\u806F\u8CC7\u6599",
    subtitle: "\u7121\u9700\u91CD\u65B0\u5B89\u88DD\u61C9\u7528\uFF0C\u53EF\u76F4\u63A5\u5728\u7DB2\u9801\u7AEF\u7533\u8ACB\u6C38\u4E45\u522A\u9664\u60A8\u7684 Hoxi\uFF08hoxi.ai\uFF09\u8CEC\u865F\u53CA\u95DC\u806F\u96F2\u7AEF\u8A18\u9304\u3002",
    scopeDeletedTitle: "\u9A57\u8B49\u901A\u904E\u5F8C\u7ACB\u5373\u79FB\u9664\u7684\u5167\u5BB9",
    scopeDeletedItem1: "\u60A8\u7684 hoxi.ai \u8CEC\u865F\u8CC7\u6599\u3001\u6D3B\u8E8D\u767B\u5165\u5DE5\u4F5C\u968E\u6BB5\u53CA\u806F\u5408\u767B\u5165\u6388\u6B0A\uFF08\u542B Sign in with Apple\uFF09\u3002",
    scopeDeletedItem2: "\u5728\u300C\u9023\u63A5\u540C\u6B65\u300D\u4E0B\u4FDD\u5B58\u7684\u5168\u90E8\u88DD\u7F6E\u76EE\u9304\u8207\u52A0\u5BC6\u9023\u63A5\u8A18\u9304\u3002",
    scopeDeletedItem3: "\u81EA\u52D5\u7C3D\u767C\u7684\u6A21\u578B\u7DB2\u95DC\u5BC6\u9470\u8207\u5DF2\u6388\u6B0A\u88DD\u7F6E\u4EE4\u724C\u3002",
    scopeRetainedTitle: "\u4E0D\u53D7\u5F71\u97FF\u7684\u672C\u5730\u74B0\u5883\u8207\u6CD5\u5B9A\u4FDD\u7559\u9805",
    scopeRetainedBody: "\u60A8\u81EA\u8A17\u7BA1 GoPanel \u4F3A\u670D\u5668\u6216 Hoxi \u684C\u9762\u96FB\u8166\u4E0A\u7684\u6A94\u6848\u8207\u670D\u52D9\u4E0D\u53D7\u5F71\u97FF\u3002\u82E5\u8CEC\u865F\u5B58\u5728\u6B77\u53F2\u4ED8\u8CBB\u8A02\u55AE\uFF0C\u50C5\u6309\u7A05\u52D9\u8CA1\u52D9\u5408\u898F\u8981\u6C42\u4FDD\u7559\u812B\u654F\u8CEC\u52D9\u6D41\u6C34\uFF087 \u500B\u5DE5\u4F5C\u65E5\u5167\u5B8C\u6210\u6700\u7D42\u6B78\u6A94\uFF1B\u7121\u4ED8\u8CBB\u8A02\u55AE\u8CEC\u865F\u7ACB\u5373\u522A\u9664\uFF09\u3002",
    inAppPathTitle: "\u5728 Hoxi \u624B\u6A5F\u5BA2\u6236\u7AEF\u5167\u76F4\u63A5\u8A3B\u92B7",
    inAppPathBody: "\u5728 Hoxi \u6D41\u52D5\u7AEF\u6253\u958B\u300C\u6211\u7684 \u2192 \u8CEC\u865F \u2192 \u8A3B\u92B7\u8CEC\u865F\u300D\u53EF\u76F4\u63A5\u8A3B\u92B7\u96F2\u7AEF\u8CEC\u865F\uFF1B\u82E5\u50C5\u9700\u6E05\u7A7A\u624B\u6A5F\u672C\u6A5F\u5132\u5B58\uFF0C\u53EF\u6253\u958B\u300C\u6211\u7684 \u2192 \u96B1\u79C1\u8207\u95DC\u65BC \u2192 \u62B9\u9664\u672C\u5730\u6578\u64DA\u300D\u3002",
    signedInAs: "\u7576\u524D\u5DF2\u767B\u5165\uFF1A",
    emailLabel: "Hoxi \u8CEC\u865F\u96FB\u90F5",
    emailPlaceholder: "\u8ACB\u8F38\u5165\u60A8\u7684 Hoxi \u8CEC\u865F\u96FB\u90F5\u5730\u5740",
    sendCodeBtn: "\u767C\u9001 6 \u4F4D\u9A57\u8B49\u78BC",
    sendingCode: "\u767C\u9001\u4E2D...",
    codeSentHint: "\u82E5\u8A72\u96FB\u90F5\u5C0D\u61C9\u6709\u6548 Hoxi \u8CEC\u865F\uFF0C6 \u4F4D\u78BA\u8A8D\u78BC\u5DF2\u767C\u9001\u81F3\u6536\u4EF6\u7BB1\uFF0810 \u5206\u9418\u5167\u6709\u6548\uFF09\u3002",
    codeLabel: "6 \u4F4D\u78BA\u8A8D\u78BC",
    codePlaceholder: "123456",
    reasonLabel: "\u8A3B\u92B7\u539F\u56E0\uFF08\u9078\u586B\uFF09",
    reasonPlaceholder: "\u9078\u586B\u5099\u8A3B...",
    confirmCheckbox: "\u6211\u5DF2\u77E5\u66C9\u8A3B\u92B7\u8CEC\u865F\u5C07\u6C38\u4E45\u540A\u92B7\u5168\u90E8\u5DE5\u4F5C\u968E\u6BB5\u3001\u7DB2\u95DC\u5BC6\u9470\u8207\u540C\u6B65\u88DD\u7F6E\u8A18\u9304\u3002",
    submitBtn: "\u78BA\u8A8D\u522A\u9664\u8CEC\u865F\u53CA\u95DC\u806F\u8CC7\u6599",
    submittingBtn: "\u8655\u7406\u4E2D...",
    doneTitle: "\u8CEC\u865F\u8A3B\u92B7\u5DF2\u8655\u7406",
    doneDefaultBody: "\u60A8\u7684 Hoxi \u8CEC\u865F\u3001\u6D3B\u8E8D\u5DE5\u4F5C\u968E\u6BB5\u3001\u7DB2\u95DC\u5BC6\u9470\u53CA\u540C\u6B65\u9023\u63A5\u8A18\u9304\u5DF2\u79FB\u9664\u3002",
    requestFailed: "\u7121\u6CD5\u5B8C\u6210\u8ACB\u6C42\uFF0C\u8ACB\u6838\u5C0D\u78BA\u8A8D\u78BC\u5F8C\u91CD\u8A66\u3002",
    memberCardDesc: "\u6C38\u4E45\u522A\u9664\u60A8\u7684 hoxi.ai \u8CEC\u865F\u8207\u96F2\u7AEF\u540C\u6B65\u8A18\u9304",
    memberCardLink: "\u8A3B\u92B7\u8CEC\u865F"
  }
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    useHoxiCommunity();
    const { getSetting } = useSettings();
    const { localePath } = useLocaleRouter();
    const { locale, mergeLocaleMessage, t } = useI18n$1();
    const switchLocalePath = useSwitchLocalePath();
    const { loggedIn, user } = useUserSession();
    const route = useRoute();
    const isMemberRoute = computed(() => /(?:^|\/)user(?:\/|$)/.test(route.path));
    if (mergeLocaleMessage) {
      mergeLocaleMessage("en", { hoxi: en });
      mergeLocaleMessage("zh", { hoxi: zh });
      mergeLocaleMessage("zh-HK", { hoxi: zhHK });
      mergeLocaleMessage("ja", { hoxi: ja });
      mergeLocaleMessage("ko", { hoxi: ko });
    }
    const localeOptions = [
      { code: "en", label: "English", shortLabel: "EN", hreflang: "en-US" },
      { code: "zh", label: "\u7B80\u4F53\u4E2D\u6587", shortLabel: "\u7B80", hreflang: "zh-CN" },
      { code: "zh-HK", label: "\u7E41\u9AD4\u4E2D\u6587", shortLabel: "\u7E41", hreflang: "zh-HK" },
      { code: "ja", label: "\u65E5\u672C\u8A9E", shortLabel: "JA", hreflang: "ja-JP" },
      { code: "ko", label: "\uD55C\uAD6D\uC5B4", shortLabel: "KO", hreflang: "ko-KR" }
    ];
    ref(null);
    const userMenuOpen = ref(false);
    ref(null);
    const langMenuOpen = ref(false);
    const mobileOpen = ref(false);
    const mobileTrigger = ref();
    ref();
    const desktopNav = ref();
    const activeMenu = ref("");
    const mobileSubmenu = ref("");
    function closeMenus(event) {
      var _a, _b, _c;
      if (event instanceof KeyboardEvent) {
        if (mobileOpen.value) (_a = mobileTrigger.value) == null ? void 0 : _a.focus();
        else (_c = (_b = desktopNav.value) == null ? void 0 : _b.querySelector('button[aria-expanded="true"]')) == null ? void 0 : _c.focus();
      }
      activeMenu.value = "";
      mobileSubmenu.value = "";
      mobileOpen.value = false;
      langMenuOpen.value = false;
      userMenuOpen.value = false;
    }
    const userLabel = computed(
      () => {
        var _a, _b, _c;
        return ((_a = user.value) == null ? void 0 : _a.nickName) || ((_b = user.value) == null ? void 0 : _b.nickname) || ((_c = user.value) == null ? void 0 : _c.email) || t("hoxi.member.shell.guest");
      }
    );
    const userEmail = computed(() => {
      var _a;
      return ((_a = user.value) == null ? void 0 : _a.email) || "";
    });
    const userAvatar = computed(() => {
      var _a;
      return String(((_a = user.value) == null ? void 0 : _a.avatarUrl) || "").trim();
    });
    const userInitial = computed(() => String(userLabel.value || "H").trim().charAt(0).toUpperCase() || "H");
    useColorMode();
    const currentLocale = computed(() => {
      const raw = typeof locale === "object" && (locale == null ? void 0 : locale.value) ? String(locale.value) : String(locale || "en");
      const lower = raw.toLowerCase();
      if (raw === "zh-HK" || lower === "zh-hk" || lower === "zh-tw") return "zh-HK";
      if (lower.startsWith("zh")) return "zh";
      if (lower.startsWith("ja")) return "ja";
      if (lower.startsWith("ko")) return "ko";
      return "en";
    });
    const isZhFamily = computed(() => currentLocale.value === "zh" || currentLocale.value === "zh-HK");
    const currentLocaleOption = computed(() => localeOptions.find((opt) => opt.code === currentLocale.value) || localeOptions[0]);
    const localeSwitchTarget = (next) => {
      return switchLocalePath(next) || localePath("/", next);
    };
    const rememberLocaleChoice = (next) => {
      langMenuOpen.value = false;
      mobileOpen.value = false;
    };
    const siteName = computed(() => String(t("hoxi.brand.name") || "Hoxi"));
    const tagline = computed(() => String(currentLocale.value === "zh" && getSetting("site_tagline") || t("hoxi.brand.tagline")));
    const icpBeian = computed(() => String(getSetting("icp_beian") || "").trim());
    const effectiveGithubUrl = computed(() => {
      const url = String(getSetting("github_url") || "").trim();
      return !url || /^https:\/\/github\.com\/hoxiai\/?$/i.test(url) ? "https://github.com/hoxiai/hoxi" : url;
    });
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const svgstatProject = computed(() => {
      const custom = String(getSetting("svgstat_project") || getSetting("analytics_svgstat_project") || "").trim();
      if (custom === "none" || custom === "false" || custom === "off") return "";
      return custom || "hoxi";
    });
    useHead(() => {
      if (!svgstatProject.value) return {};
      return {
        script: [{ src: "https://svgstat.com/sdk.js", defer: true, "data-project": svgstatProject.value }]
      };
    });
    const siteOrigin = computed(() => {
      const configured = String(getSetting("site_url") || "").trim().replace(/\/+$/, "");
      return /^https?:\/\//i.test(configured) ? configured : "https://hoxi.ai";
    });
    const hasOwnPageOgImage = computed(() => {
      const bare = route.path.replace(/^\/(?:en|zh(?:-HK)?|ja|ko)(?=\/|$)/i, "") || "/";
      if (/^\/blog\/(?!category(?:\/|$))[^/]+/.test(bare)) return true;
      if (/^\/(?:auth|user|account)(?:\/|$)/.test(bare)) return true;
      if (/^\/site-builder\/preview(?:\/|$)/.test(bare)) return true;
      return false;
    });
    const defaultOgImageUrl = computed(() => hasOwnPageOgImage.value ? void 0 : buildSiteOgImageUrl(route.path, currentLocale.value, siteOrigin.value));
    useSeoMeta({
      ogSiteName: () => siteName.value,
      ogImage: () => defaultOgImageUrl.value,
      ogImageWidth: () => defaultOgImageUrl.value ? 1200 : void 0,
      ogImageHeight: () => defaultOgImageUrl.value ? 630 : void 0,
      ogImageType: () => defaultOgImageUrl.value ? "image/png" : void 0,
      twitterImage: () => defaultOgImageUrl.value
    });
    function navigationPath(to) {
      if (to.startsWith("https://")) return to;
      const [path, hash] = to.split("#");
      return localePath(path || "/") + (hash ? `#${hash}` : "");
    }
    const memberMenuItems = computed(() => [
      { key: "dashboard", to: "/user/dashboard", label: t("hoxi.member.shell.navEntry"), icon: "ph:squares-four-bold" },
      { key: "rewards", to: "/user/rewards", label: t("hoxi.member.nav.rewards"), icon: "ph:calendar-check-bold" },
      { key: "keys", to: "/user/keys", label: t("hoxi.member.nav.keys"), icon: "ph:key-bold" },
      { key: "tickets", to: "/user/tickets", label: t("hoxi.member.nav.tickets"), icon: "ph:chats-teardrop-bold" },
      { key: "account", to: "/user/account", label: t("hoxi.member.nav.account"), icon: "ph:gear-six-bold" }
    ]);
    const navItems = computed(() => [
      {
        key: "product",
        to: "/",
        label: t("hoxi.product.menu"),
        children: [
          { key: "home", to: "/", label: "Hoxi Desktop", icon: "ph:desktop" },
          { key: "mobile", to: "/download#mobile", label: "Hoxi Mobile", icon: "ph:device-mobile" },
          { key: "cli", to: "/download#cli", label: "Hoxi CLI", icon: "ph:terminal-window" },
          { key: "release", to: "/download#changelog", label: t("hoxi.download.historyTitle"), icon: "ph:clock-counter-clockwise" },
          { key: "faq", to: "/#home-faq", label: t("hoxi.desktop.faqTitle"), icon: "ph:question" }
        ]
      },
      {
        key: "scenarios",
        to: "/",
        label: t("hoxi.product.scenarios"),
        children: [
          { key: "parallel", to: "/#parallel", label: t("hoxi.product.parallel"), icon: "ph:git-branch" },
          { key: "work", to: "/#work", label: t("hoxi.product.workMode"), icon: "ph:chart-line-up" },
          { key: "arena", to: "/#arena", label: t("hoxi.product.arena"), icon: "ph:git-diff" },
          { key: "handoff", to: "/#handoff", label: t("hoxi.product.handoff"), icon: "ph:arrows-left-right" },
          { key: "remote", to: "/#remote", label: t("hoxi.product.remote"), icon: "ph:device-mobile" }
        ]
      },
      {
        key: "resources",
        to: "/tools",
        label: t("hoxi.product.resources"),
        children: [
          { key: "docs", to: "https://github.com/hoxiai/hoxi#readme", label: t("hoxi.product.docs"), icon: "ph:book-open" },
          { key: "models", to: "/models", label: t("hoxi.nav.models"), icon: "ph:chart-bar" },
          { key: "tools", to: "/tools", label: t("hoxi.nav.toolsCatalog"), icon: "ph:wrench" },
          { key: "skills", to: "/skills", label: t("hoxi.nav.skills"), icon: "ph:puzzle-piece" },
          { key: "about", to: "/about", label: t("hoxi.nav.about"), icon: "ph:info" }
        ]
      },
      { key: "projects", to: "/projects", label: t("hoxi.nav.projects") },
      {
        key: "soloBuilder",
        to: "/one-person-company",
        label: t("hoxi.nav.soloBuilder"),
        children: [
          { key: "guide", to: "/one-person-company", label: t("hoxi.product.soloGuide"), icon: "ph:compass" },
          { key: "readiness", to: "/readiness", label: t("hoxi.nav.readiness"), icon: "ph:chart-polar" },
          { key: "practice", to: "/one-person-company#recent-posts", label: t("hoxi.product.practice"), icon: "ph:article" }
        ]
      },
      { key: "posts", to: "/blog", label: t("hoxi.nav.posts") },
      { key: "download", to: "/download", label: t("hoxi.nav.download") }
    ]);
    const desktopNavItems = computed(() => navItems.value.filter((item) => item.key !== "download"));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_EmailVerificationBanner = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_3$3;
      const _component_HoxiWordmark = __nuxt_component_2;
      const _component_UIcon = _sfc_main$10;
      const _component_HoxiCommunityModal = __nuxt_component_4;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300 font-sans transition-colors duration-150",
        style: { "--hoxi-header-offset": "64px" }
      }, _attrs))}>`);
      _push(ssrRenderComponent(_component_EmailVerificationBanner, null, null, _parent));
      _push(`<div class="fixed top-0 left-0 right-0 z-40 bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800"><header><div class="max-w-[1280px] mx-auto px-4 md:px-6"><div class="flex items-center justify-between h-16">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        "aria-label": "Hoxi",
        onClick: closeMenus,
        class: "flex items-center group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_HoxiWordmark, { class: "h-6 w-auto text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-150" }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_HoxiWordmark, { class: "h-6 w-auto text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-150" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden lg:flex items-center gap-3 xl:gap-7 whitespace-nowrap"><!--[-->`);
      ssrRenderList(desktopNavItems.value, (item) => {
        _push(`<!--[-->`);
        if (item.children) {
          _push(`<div class="relative py-2"><button type="button"${ssrRenderAttr("aria-expanded", activeMenu.value === item.key)}${ssrRenderAttr("aria-controls", `menu-${item.key}`)} class="inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"><span>${ssrInterpolate(item.label)}</span>`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:caret-down-bold",
            class: ["size-3 text-slate-400", { "rotate-180": activeMenu.value === item.key }]
          }, null, _parent));
          _push(`</button><div${ssrRenderAttr("id", `menu-${item.key}`)} class="absolute top-full -left-5 pt-2 w-64 whitespace-normal z-50" style="${ssrRenderStyle(activeMenu.value === item.key ? null : { display: "none" })}"><div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-sm"><!--[-->`);
          ssrRenderList(item.children, (sub) => {
            _push(ssrRenderComponent(_component_NuxtLink, {
              key: sub.key,
              to: navigationPath(sub.to),
              class: "flex items-center gap-3 p-3 rounded-lg text-sm hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: sub.icon,
                    class: "size-4 shrink-0 text-slate-500 dark:text-slate-400"
                  }, null, _parent2, _scopeId));
                  _push2(` ${ssrInterpolate(sub.label)}`);
                } else {
                  return [
                    createVNode(_component_UIcon, {
                      name: sub.icon,
                      class: "size-4 shrink-0 text-slate-500 dark:text-slate-400"
                    }, null, 8, ["name"]),
                    createTextVNode(" " + toDisplayString(sub.label), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]--></div></div></div>`);
        } else {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: unref(localePath)(item.to),
            onClick: closeMenus,
            class: "inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors py-2"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span${_scopeId}>${ssrInterpolate(item.label)}</span>`);
              } else {
                return [
                  createVNode("span", null, toDisplayString(item.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></nav><div class="flex items-center gap-2 md:gap-3"><div class="relative group py-1.5"><button type="button" class="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-800 rounded-full hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("hoxi.layout.userMenu"))}${ssrRenderAttr("aria-expanded", userMenuOpen.value)}>`);
      if (unref(loggedIn)) {
        _push(`<span class="relative inline-flex shrink-0">`);
        if (userAvatar.value) {
          _push(`<img${ssrRenderAttr("src", userAvatar.value)}${ssrRenderAttr("alt", userLabel.value)} class="h-6 w-6 rounded-full object-cover border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">`);
        } else {
          _push(`<span class="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-200">${ssrInterpolate(userInitial.value)}</span>`);
        }
        _push(`<span class="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white dark:border-slate-950 bg-emerald-500"></span></span>`);
      } else {
        _push(`<span class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:user-bold",
          class: "w-3.5 h-3.5"
        }, null, _parent));
        _push(`</span>`);
      }
      _push(`<span class="${ssrRenderClass([{ "lg:max-xl:hidden": unref(loggedIn) }, "hidden sm:inline max-w-[96px] truncate"])}">${ssrInterpolate(unref(loggedIn) ? userLabel.value : _ctx.$t("hoxi.auth.signIn"))}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:caret-down-bold",
        class: ["w-3 h-3 text-slate-400 dark:text-slate-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-transform duration-200", userMenuOpen.value ? "rotate-180" : "group-hover:rotate-180"]
      }, null, _parent));
      _push(`</button><div class="${ssrRenderClass([userMenuOpen.value ? "visible opacity-100 pointer-events-auto" : "invisible group-hover:visible opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto", "transition-all duration-150 absolute top-full right-0 pt-2 w-60 z-50"])}"><div class="rounded-xl border border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-2 shadow-xs space-y-1">`);
      if (unref(loggedIn)) {
        _push(`<!--[--><div class="px-2.5 py-2 flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800/80 mb-1">`);
        if (userAvatar.value) {
          _push(`<img${ssrRenderAttr("src", userAvatar.value)}${ssrRenderAttr("alt", userLabel.value)} class="h-8 w-8 shrink-0 rounded-full object-cover border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">`);
        } else {
          _push(`<span class="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">${ssrInterpolate(userInitial.value)}</span>`);
        }
        _push(`<div class="min-w-0 flex-1"><div class="text-xs font-semibold text-slate-900 dark:text-white truncate">${ssrInterpolate(userLabel.value)}</div>`);
        if (userEmail.value) {
          _push(`<div class="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">${ssrInterpolate(userEmail.value)}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><!--[-->`);
        ssrRenderList(memberMenuItems.value, (mItem) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: mItem.key,
            to: unref(localePath)(mItem.to),
            class: "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
            onClick: ($event) => userMenuOpen.value = false
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: mItem.icon,
                  class: "w-4 h-4 text-slate-400 dark:text-slate-500"
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>${ssrInterpolate(mItem.label)}</span>`);
              } else {
                return [
                  createVNode(_component_UIcon, {
                    name: mItem.icon,
                    class: "w-4 h-4 text-slate-400 dark:text-slate-500"
                  }, null, 8, ["name"]),
                  createVNode("span", null, toDisplayString(mItem.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--><div class="border-t border-slate-100 dark:border-slate-800/80 my-1"></div><button type="button" class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer text-left">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:chat-circle-dots-bold",
          class: "w-4 h-4 text-slate-400 dark:text-slate-500"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.layout.communityBtn"))}</span></button><div class="border-t border-slate-100 dark:border-slate-800/80 my-1"></div><button type="button" class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer text-left">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:sign-out-bold",
          class: "w-4 h-4"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.member.account.logoutBtn"))}</span></button><!--]-->`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/auth/login"),
          class: "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
          onClick: ($event) => userMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:sign-in-bold",
                class: "w-4 h-4 text-slate-400 dark:text-slate-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.auth.signIn"))}</span>`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:sign-in-bold",
                  class: "w-4 h-4 text-slate-400 dark:text-slate-500"
                }),
                createVNode("span", null, toDisplayString(_ctx.$t("hoxi.auth.signIn")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)("/auth/register"),
          class: "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors",
          onClick: ($event) => userMenuOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:user-plus-bold",
                class: "w-4 h-4 text-slate-400 dark:text-slate-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.auth.createAccount"))}</span>`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:user-plus-bold",
                  class: "w-4 h-4 text-slate-400 dark:text-slate-500"
                }),
                createVNode("span", null, toDisplayString(_ctx.$t("hoxi.auth.createAccount")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="border-t border-slate-100 dark:border-slate-800/80 my-1"></div><button type="button" class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer text-left">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:chat-circle-dots-bold",
          class: "w-4 h-4 text-slate-400 dark:text-slate-500"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.layout.communityBtn"))}</span></button><!--]-->`);
      }
      _push(`</div></div></div><div class="relative group py-1.5 hidden min-[360px]:block"><button type="button" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"${ssrRenderAttr("title", _ctx.$t("hoxi.layout.switchLang"))}${ssrRenderAttr("aria-label", _ctx.$t("hoxi.layout.switchLang"))}${ssrRenderAttr("aria-expanded", langMenuOpen.value)}>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:translate-bold",
        class: "w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:text-blue-500 dark:group-hover:text-blue-400"
      }, null, _parent));
      _push(`<span>${ssrInterpolate(currentLocaleOption.value.shortLabel)}</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:caret-down-bold",
        class: ["w-2.5 h-2.5 text-slate-400 dark:text-slate-500 transition-transform duration-200", langMenuOpen.value ? "rotate-180" : "group-hover:rotate-180"]
      }, null, _parent));
      _push(`</button><div class="${ssrRenderClass([langMenuOpen.value ? "visible opacity-100 pointer-events-auto" : "invisible group-hover:visible opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto", "transition-all duration-150 absolute top-full right-0 pt-2 w-40 z-50"])}"><div class="rounded-xl border border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-1.5 shadow-xs space-y-0.5"><!--[-->`);
      ssrRenderList(localeOptions, (opt) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: opt.code,
          to: localeSwitchTarget(opt.code),
          hreflang: opt.hreflang,
          class: ["w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors", currentLocale.value === opt.code ? "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-semibold" : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"],
          onClick: ($event) => rememberLocaleChoice(opt.code)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span${_scopeId}>${ssrInterpolate(opt.label)}</span>`);
              if (currentLocale.value === opt.code) {
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:check-bold",
                  class: "w-3.5 h-3.5 text-blue-600 dark:text-blue-400"
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
            } else {
              return [
                createVNode("span", null, toDisplayString(opt.label), 1),
                currentLocale.value === opt.code ? (openBlock(), createBlock(_component_UIcon, {
                  key: 0,
                  name: "ph:check-bold",
                  class: "w-3.5 h-3.5 text-blue-600 dark:text-blue-400"
                })) : createCommentVNode("", true)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></div><a${ssrRenderAttr("href", effectiveGithubUrl.value)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full hover:bg-slate-50 dark:hover:bg-slate-900"${ssrRenderAttr("title", _ctx.$t("hoxi.layout.githubTitle"))} aria-label="GitHub"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.2c-3.34.72-4.04-1.42-4.04-1.42-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.13-.3-.54-1.53.11-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.63-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"></path></svg></a><button type="button" class="inline-flex items-center justify-center p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-full hover:bg-slate-50 dark:hover:bg-slate-900"${ssrRenderAttr("title", _ctx.$t("hoxi.layout.toggleTheme"))}${ssrRenderAttr("aria-label", _ctx.$t("hoxi.layout.toggleTheme"))}><svg class="hidden dark:block w-4 h-4 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg><svg class="block dark:hidden w-4 h-4 text-slate-600 dark:text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2m-7.07-19.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg></button>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/download"),
        class: "hidden lg:inline-flex items-center gap-1.5 rounded-lg bg-slate-950 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-3.5 py-2 text-xs font-semibold text-white transition-colors"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:download-simple-bold",
              class: "w-3.5 h-3.5 shrink-0"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.nav.download"))}</span>`);
          } else {
            return [
              createVNode(_component_UIcon, {
                name: "ph:download-simple-bold",
                class: "w-3.5 h-3.5 shrink-0"
              }),
              createVNode("span", null, toDisplayString(_ctx.$t("hoxi.nav.download")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" aria-controls="hoxi-mobile-nav" class="lg:hidden p-1.5 -mr-1 text-slate-600 dark:text-slate-400"${ssrRenderAttr("aria-label", mobileOpen.value ? _ctx.$t("hoxi.nav.closeMenu") : _ctx.$t("hoxi.nav.openMenu"))}${ssrRenderAttr("aria-expanded", mobileOpen.value)}><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">`);
      if (mobileOpen.value) {
        _push(`<path d="M6 6l12 12M18 6L6 18"></path>`);
      } else {
        _push(`<path d="M4 7h16M4 12h16M4 17h16"></path>`);
      }
      _push(`</svg></button></div></div></div>`);
      if (mobileOpen.value) {
        _push(`<nav id="hoxi-mobile-nav" class="lg:hidden max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950"><div class="max-w-[1280px] mx-auto px-4 py-3 space-y-1"><!--[-->`);
        ssrRenderList(navItems.value, (item) => {
          _push(`<!--[-->`);
          if (item.children) {
            _push(`<div class="space-y-1"><button type="button" class="flex w-full items-center justify-between px-3 py-3 text-sm font-medium"${ssrRenderAttr("aria-expanded", mobileSubmenu.value === item.key)}>${ssrInterpolate(item.label)} `);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:caret-down-bold",
              class: ["size-4", { "rotate-180": mobileSubmenu.value === item.key }]
            }, null, _parent));
            _push(`</button>`);
            if (mobileSubmenu.value === item.key) {
              _push(`<div class="pl-3 pr-1 py-1 space-y-1 border-l-2 border-slate-100 dark:border-slate-800 ml-4"><!--[-->`);
              ssrRenderList(item.children, (sub) => {
                _push(ssrRenderComponent(_component_NuxtLink, {
                  key: sub.key,
                  to: navigationPath(sub.to),
                  class: "flex items-center justify-between px-2.5 py-3 text-sm text-slate-600 dark:text-slate-300 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-500 dark:hover:text-blue-400 transition-colors",
                  onClick: closeMenus
                }, {
                  default: withCtx((_, _push2, _parent2, _scopeId) => {
                    if (_push2) {
                      _push2(`<div class="flex items-center gap-2"${_scopeId}>`);
                      _push2(ssrRenderComponent(_component_UIcon, {
                        name: sub.icon,
                        class: "w-3.5 h-3.5 text-slate-400 dark:text-slate-500"
                      }, null, _parent2, _scopeId));
                      _push2(`<span${_scopeId}>${ssrInterpolate(sub.label)}</span></div>`);
                    } else {
                      return [
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode(_component_UIcon, {
                            name: sub.icon,
                            class: "w-3.5 h-3.5 text-slate-400 dark:text-slate-500"
                          }, null, 8, ["name"]),
                          createVNode("span", null, toDisplayString(sub.label), 1)
                        ])
                      ];
                    }
                  }),
                  _: 2
                }, _parent));
              });
              _push(`<!--]--></div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
          } else {
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)(item.to),
              class: "flex items-center justify-between px-3 py-2 text-sm text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-500 dark:hover:text-blue-400 transition-colors",
              onClick: closeMenus
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`<span${_scopeId}>${ssrInterpolate(item.label)}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(item.label), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          }
          _push(`<!--]-->`);
        });
        _push(`<!--]--><div class="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(localePath)(unref(loggedIn) ? "/user/dashboard" : "/auth/login"),
          class: "flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-500 dark:hover:text-blue-400 transition-colors",
          onClick: ($event) => mobileOpen.value = false
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:user-circle-bold",
                class: "w-4 h-4 text-slate-400 dark:text-slate-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(unref(loggedIn) ? _ctx.$t("hoxi.member.shell.navEntry") : _ctx.$t("hoxi.auth.signIn"))}</span>`);
            } else {
              return [
                createVNode(_component_UIcon, {
                  name: "ph:user-circle-bold",
                  class: "w-4 h-4 text-slate-400 dark:text-slate-500"
                }),
                createVNode("span", null, toDisplayString(unref(loggedIn) ? _ctx.$t("hoxi.member.shell.navEntry") : _ctx.$t("hoxi.auth.signIn")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<button type="button" class="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-500 dark:hover:text-blue-400 transition-colors text-left">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:chat-circle-dots-bold",
          class: "w-4 h-4 text-slate-400 dark:text-slate-500"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.layout.communityBtn"))}</span></button><div class="px-3 py-1.5 flex flex-wrap items-center justify-between gap-2"><span class="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1.5">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:translate-bold",
          class: "w-3.5 h-3.5"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.layout.switchLang"))}</span></span><div class="inline-flex flex-wrap rounded-lg border border-slate-200 dark:border-slate-800 p-0.5 bg-slate-50 dark:bg-slate-900"><!--[-->`);
        ssrRenderList(localeOptions, (opt) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: opt.code,
            to: localeSwitchTarget(opt.code),
            hreflang: opt.hreflang,
            class: ["px-2 py-1 rounded-md text-xs transition-colors", currentLocale.value === opt.code ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-semibold shadow-2xs" : "text-slate-600 dark:text-slate-400"],
            onClick: ($event) => rememberLocaleChoice(opt.code)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(opt.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(opt.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div></div>`);
        if (unref(loggedIn)) {
          _push(`<button type="button" class="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors text-left">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:sign-out-bold",
            class: "w-4 h-4"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.member.account.logoutBtn"))}</span></button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></nav>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header></div><div class="h-16"></div><main class="flex-1">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="${ssrRenderClass([isMemberRoute.value ? "xl:pl-64" : "", "border-t border-slate-100 dark:border-slate-800/80"])}"><div class="max-w-[1280px] mx-auto px-4 md:px-6 py-8"><div class="flex flex-col md:flex-row items-center justify-between gap-4"><p class="text-xs text-slate-500 dark:text-slate-400"> \xA9 ${ssrInterpolate(unref(year))} ${ssrInterpolate(siteName.value)} \xB7 ${ssrInterpolate(tagline.value)}</p><div class="flex flex-wrap items-center justify-center md:justify-end gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">`);
      if (isZhFamily.value) {
        _push(`<button type="button" class="transition-colors hover:text-blue-600 dark:hover:text-blue-400 font-medium">${ssrInterpolate(_ctx.$t("hoxi.footer.community"))}</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<a${ssrRenderAttr("href", effectiveGithubUrl.value)} target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-slate-700 dark:hover:text-slate-200 inline-flex items-center gap-1"><span>GitHub</span></a>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/privacy"),
        class: "transition-colors hover:text-slate-700 dark:hover:text-slate-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("hoxi.footer.privacy"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("hoxi.footer.privacy")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/terms"),
        class: "transition-colors hover:text-slate-700 dark:hover:text-slate-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("hoxi.footer.terms"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("hoxi.footer.terms")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/account/delete"),
        class: "transition-colors hover:text-slate-700 dark:hover:text-slate-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("hoxi.footer.accountDelete"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("hoxi.footer.accountDelete")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      if (unref(route).path.includes("/models") || unref(route).path.includes("/compare")) {
        _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.footer.dataNote"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (icpBeian.value) {
        _push(`<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener" class="hover:text-slate-700 dark:hover:text-slate-200 transition-colors">${ssrInterpolate(icpBeian.value)}</a>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></footer>`);
      _push(ssrRenderComponent(_component_HoxiCommunityModal, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-DBVtc78a.mjs.map
