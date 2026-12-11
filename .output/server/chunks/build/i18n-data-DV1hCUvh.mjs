const SCENE_EN_MAP = {
  "\u590D\u6742\u63A8\u7406": "Deep Reasoning",
  "\u5199\u4EE3\u7801": "Coding",
  "Agent \u5DE5\u5177\u8C03\u7528": "Agent Tool Use",
  "\u957F\u6587\u6863": "Long Context",
  "\u65E5\u5E38\u95EE\u7B54": "General Chat",
  "\u6279\u91CF\u5904\u7406": "Batch Processing",
  "\u56FE\u7247\u7406\u89E3": "Vision",
  "\u4E2D\u6587\u5199\u4F5C": "Multilingual Writing"
};
const BADGE_EN_MAP = {
  "\u7EFC\u5408\u5206\u7B2C\u4E00": "#1 Overall",
  "\u6781\u7701": "Ultra Low Cost",
  "\u6700\u5FEB": "Fastest TPS",
  "\u56FD\u4EA7\u6027\u4EF7\u6BD4": "Best Value",
  "\u6027\u4EF7\u6BD4\u4E4B\u738B": "Value King",
  "\u514D\u8D39": "Free Tier",
  "\u81EA\u8425\u63A8\u8350": "Official Pick",
  "\u4EE3\u7801\u5E73\u66FF\u738B": "Best for Coding",
  "\u8001\u724C\u4E2D\u8F6C": "Established",
  "\u7A33\u5B9A\u5907\u7528": "Reliable Backup",
  "\u6781\u7AEF\u4FBF\u5B9C": "Budget Pick",
  "\u767D\u83DC\u4EF7": "Ultra Cheap",
  "\u7701 90%": "Save 90%"
};
const MODEL_SUMMARY_EN_MAP = {
  "claude-fable-5": "Ultimate powerhouse for massive architecture design and deep refactoring; always-on deep thinking with higher latency, ideal for complex async tasks.",
  "claude-opus-5": "Top-tier workhorse for multi-file refactoring and agentic tool use; rock-solid reasoning and first-pass code accuracy.",
  "claude-sonnet-5": "Daily full-stack driver for TypeScript, Vue, and Go; low hallucination rate and significantly better value than flagship tiers.",
  "claude-haiku-4-5": "Blazing-fast lightweight model for log analysis and quick code completions; complex multi-file logic may require higher tiers.",
  "gpt-5-6-sol": "Broad domain knowledge and thorough system design; highly reliable logic and code generation, best paired with token budget controls.",
  "gpt-5-6-terra": "Well-balanced for full-stack engineering and long-context refactoring; fast token output speed with longer initial thinking time on max tier.",
  "gpt-5-6-luna": "1M+ context window at a fraction of the cost; ideal for batch testing and long-document triage.",
  "gemini-3-7-flash": "Sub-second TTFT and 360+ TPS; unbeaten value for rapid code completion, multimodal parsing, and everyday CRUD tasks.",
  "gemini-3-1-pro": "Strong 1M+ token repository comprehension; note the 2x tiered pricing step above 200K input tokens.",
  "gemini-3-1-flash-lite": "Ultra-low-cost workhorse for high-volume text and lightweight chat; watch out for audio input surcharges.",
  "deepseek-v4-pro": "Flagship open-ecosystem reasoning model with 1.48s TTFT and sharp debugging accuracy; 50% off during off-peak hours.",
  "deepseek-v4-flash": "Ultra-affordable everyday coding and chat alternative with a 1M context window for high-frequency workloads.",
  "qwen3-8-max": "Top-tier multilingual and vision reasoning model with strong instruction following; slower token output speed on long generations.",
  "qwen3-8-flash": "Sub-cent 1M context with multimodal support and 50% batch discount; great for high-volume content and code scaffolding.",
  "kimi-k3": "Exceptional long-document analysis and full-repo comprehension with automatic context caching.",
  "glm-5-3": "High-value reasoning flagship with 1.57s TTFT and solid code generation at 40% of comparable flagship cost.",
  "glm-5-3-flash": "Near-flagship benchmark score at a fraction of the price with 1.47s TTFT; ideal for everyday feature development.",
  "doubao-seed-2-0-mini": "Ultra-low-cost multimodal model for short inputs; note progressive price tiers above 32K and 128K input tokens.",
  "minimax-m3": "1M context window with 50% flat discount under 512K input tokens; great for large document synthesis."
};
const CLAUDE_TOKENIZER_CAVEAT_EN = "Claude 4.7+ uses a new tokenizer that counts ~30% more tokens for the same text compared with Sonnet 4.6 and earlier. Comparing raw per-1M-token list prices across vendors therefore understates real spend.";
const SOURCE_LABEL_EN_MAP = {
  "Artificial Analysis \u699C\u5355": "Artificial Analysis Leaderboard",
  "Anthropic \u5B98\u65B9\u6A21\u578B\u9875": "Anthropic Official Model Docs",
  "OpenAI \u5B98\u65B9\u6A21\u578B\u9875": "OpenAI Official Model Docs",
  "Google \u5B98\u65B9\u6A21\u578B\u9875": "Google Official Model Docs",
  "DeepSeek \u5B98\u65B9\u5B9A\u4EF7\u9875": "DeepSeek Official Pricing",
  "\u963F\u91CC\u4E91\u767E\u70BC\u5B9A\u4EF7\u9875": "Alibaba Cloud Model Studio Pricing",
  "Kimi \u5B98\u65B9\u5B9A\u4EF7\u9875": "Kimi Official Pricing Docs",
  "\u667A\u8C31\u5F00\u653E\u5E73\u53F0\u5B9A\u4EF7\u9875": "Zhipu AI Open Platform Pricing"
};
const MODEL_DETAILS_EN_MAP = {
  "claude-fable-5": {
    highlights: ["Overall score 62, second only to Opus 5", "1M token context window", "Cache read drops to 1/10 of standard input price"],
    caveats: [
      CLAUDE_TOKENIZER_CAVEAT_EN,
      "Cache writes are billed by TTL tier: $12.50/1M tokens for 5-minute TTL, $20/1M tokens for 1-hour TTL.",
      "Benchmark TTFT reaches ~95s (always-on thinking), making it unsuitable for low-latency interactive UX."
    ]
  },
  "claude-opus-5": {
    highlights: ["Overall score 63, #1 on the leaderboard", "Input $5 / Output $25 \u2014 half the price of Fable 5", "1M token context window"],
    caveats: [
      CLAUDE_TOKENIZER_CAVEAT_EN,
      "Research-preview Fast Mode is billed separately at $10 / $50 per 1M tokens.",
      "Cache writes cost $6.25/1M (5-minute TTL) or $10/1M (1-hour TTL)."
    ]
  },
  "claude-sonnet-5": {
    highlights: ["Input $2 / Output $10 per 1M tokens", "1M token context window", "Vendor confirmed no planned price increase"],
    caveats: [
      CLAUDE_TOKENIZER_CAVEAT_EN,
      "A previously announced increase to $3 / $15 was canceled on Anthropic\u2019s official pricing page; current pricing is permanent.",
      "Max reasoning effort shows ~172s TTFT on the leaderboard; lower reasoning effort for interactive chat."
    ]
  },
  "claude-haiku-4-5": {
    highlights: ["Input $1 / Output $5 per 1M tokens", "Cache read down to $0.10 per 1M tokens"],
    caveats: [
      "200K context window \u2014 one-fifth of the Claude 5 series.",
      "Extended thinking must be enabled explicitly via thinking and budget_tokens (effort parameter not supported).",
      "Not currently in the Artificial Analysis top 25, so no third-party composite score or throughput figure is listed."
    ]
  },
  "gpt-5-6-sol": {
    highlights: ["Overall score 61", "1.05M token context window", "Input $4 / Output $20 per 1M tokens"],
    caveats: [
      "OpenAI does not charge a separate cache-write fee; the dash indicates no such billing item rather than a promotional $0 rate.",
      "Raising reasoning effort from medium to max increases TTFT significantly (~112s at max on the leaderboard)."
    ]
  },
  "gpt-5-6-terra": {
    highlights: ["Input $2 / Output $12 per 1M tokens", "109 tokens/s output speed \u2014 faster than flagship siblings", "1.05M token context window"],
    caveats: ["Max reasoning effort shows ~151s TTFT on the leaderboard, among the slowest first-token waits in its tier."]
  },
  "gpt-5-6-luna": {
    highlights: ["Input $0.20 / Output $1.20 per 1M tokens", "Cache read $0.02 per 1M tokens", "1.05M token context window"],
    caveats: [
      "Reasoning effort can be lowered to none \u2014 start at the lowest effort for cost-sensitive batch runs.",
      "Not currently in the Artificial Analysis top 25, so no third-party composite score or throughput figure is listed."
    ]
  },
  "gemini-3-7-flash": {
    highlights: ["362 tokens/s output throughput \u2014 fastest on the board", "Input $0.75 / Output $3.75 per 1M tokens", "Supports text, image, audio, and video inputs"],
    caveats: [
      "Current promo pricing runs through 2026-12-31. From 2027-01-01, input rises to $1.50, output to $7.50, and cache read to $0.15 (2x).",
      "Google bills context caching by hourly storage ($0.50/1M tokens/hr, rising to $1.00 in 2027) instead of write fees \u2014 not reflected in per-token tables."
    ],
    promoNote: "Current rate is promotional and doubles on 2027-01-01; budget long-term workloads at post-promo rates."
  },
  "deepseek-v4-pro": {
    highlights: ["1.48s time-to-first-token", "Cache read \xA50.30 per 1M tokens", "384K max output tokens"],
    caveats: [
      "Time-of-day billing: Mon\u2013Fri 09:00\u201312:00 & 14:00\u201318:00 CST is peak (listed price); all other hours are 50% off.",
      "Listed prices reflect DeepSeek\u2019s official API; third-party cloud hosts may price differently.",
      "Text input only."
    ],
    timeWindowLabels: {
      "\u9AD8\u5CF0(\u5317\u4EAC\u65F6\u95F4\u5468\u4E00\u81F3\u5468\u4E94 9:00-12:00\u300114:00-18:00)": "Peak (Mon\u2013Fri 09:00\u201312:00 & 14:00\u201318:00 CST)",
      "\u7A7A\u95F2\u65F6\u6BB5(\u5176\u4F59\u5168\u90E8\u65F6\u95F4)": "Off-peak (all other hours, 50% off)"
    }
  },
  "deepseek-v4-flash": {
    highlights: ["Input \xA53 / Output \xA59 per 1M tokens", "Cache read \xA50.10 per 1M tokens", "1M context window, 384K max output"],
    caveats: [
      "Uses the same time-of-day pricing schedule: 50% off outside weekday business peak hours (CST).",
      "Not currently in the Artificial Analysis top 25, so no third-party composite score or throughput figure is listed."
    ],
    timeWindowLabels: {
      "\u9AD8\u5CF0(\u5317\u4EAC\u65F6\u95F4\u5468\u4E00\u81F3\u5468\u4E94 9:00-12:00\u300114:00-18:00)": "Peak (Mon\u2013Fri 09:00\u201312:00 & 14:00\u201318:00 CST)",
      "\u7A7A\u95F2\u65F6\u6BB5(\u5176\u4F59\u5168\u90E8\u65F6\u95F4)": "Off-peak (all other hours, 50% off)"
    }
  },
  "qwen3-8-max": {
    highlights: ["Overall score 58 \u2014 highest among Chinese-vendor models", "Supports text, image, and video inputs", "2.5s time-to-first-token"],
    caveats: [
      "21 tokens/s output speed \u2014 slowest in the tracked catalog, noticeable on long generations.",
      "Prices listed are Beijing region standard list rates; regional rates and console promos may differ.",
      "Explicit context cache incurs a separate \xA515/1M token creation fee in addition to read hits."
    ]
  },
  "qwen3-8-flash": {
    highlights: ["Input \xA50.80 / Output \xA52.70 per 1M tokens", "1M token context window", "50% discount for Batch API workloads"],
    caveats: [
      "Standard list price; regional pricing and console discounts may vary.",
      'Artificial Analysis lists a distinct "Qwen3.8-Flash-Next" entry; we do not copy its score onto this model.'
    ]
  },
  "kimi-k3": {
    highlights: ["Overall score 60", "Exact 1,048,576 token context window", "Automatic context caching"],
    caveats: [
      "Output costs \xA5100/1M tokens \u2014 output-heavy generation workloads scale cost quickly.",
      "Official developer portal migrated from platform.moonshot.cn to platform.kimi.com.",
      "Pricing page omits modality and max-output specs; those fields come from documentation and leaderboards."
    ]
  },
  "glm-5-3": {
    highlights: ["Overall score 60", "Input \xA58 / Output \xA528 per 1M tokens", "1.57s TTFT with 84 tokens/s throughput"],
    caveats: [
      "Always-on thinking with low / high / max effort tiers; listed score reflects the max tier.",
      "Text input only.",
      'Cache storage is currently marked "limited-time free" and will add hourly storage fees once the promo ends.'
    ]
  },
  "glm-5-3-flash": {
    highlights: ["Overall score 57 \u2014 near flagship performance", "Input \xA50.80 / Output \xA52.80 per 1M tokens", "1.47s TTFT \u2014 lowest latency in our catalog"],
    caveats: [
      "Listed at standard price; a temporary 50% promo (\xA50.40 input / \xA51.40 output) is also advertised on the vendor page.",
      "Not yet listed in Zhipu\u2019s full model overview table, so API ID, max output, and reasoning flag remain blank."
    ],
    promoNote: "Vendor offers a temporary 50% discount; standard list price is shown for conservative budgeting."
  }
};
const SKILL_EN_MAP = {
  tools: {
    description: "Discover, inspect, and execute 220+ verified Agent Tools and 2,000+ data/API endpoints through Hoxi Desktop and the Hoxi Tools Gateway.",
    categoryLabel: "Agent Toolkit",
    badge: "Core",
    compatibility: "Works with Hoxi Desktop zero-key local bridge, Hoxi MCP Server, and REST API",
    highlights: [
      "Two-tier cost routing: prefers Hoxi local browser / Chrome Link (0 credits) for public pages and logged-in dashboards",
      "Standard Discover -> Inspect -> Run workflow across 220+ structured commercial data APIs",
      "Zero extra API keys in Hoxi Desktop: reuses your Hoxi session and daily check-in credits"
    ]
  },
  "skill-authoring": {
    description: "Create, modify, validate, or troubleshoot Agent Skills through conversation \u2014 completing SKILL.md frontmatter, trigger descriptions, and structure checks.",
    categoryLabel: "Skill Authoring",
    badge: "Official",
    compatibility: "Requires read/write access to target skill directory and active Git workspace",
    highlights: [
      "Bilingual trigger phrases embedded in description for reliable skill discovery",
      "Completes minimal viable metadata before writing to disk \u2014 no empty templates",
      "Runs validation checks immediately after edits so skills load and trigger cleanly"
    ]
  },
  "shopify-ops": {
    description: "Manage Shopify stores, product and variant listings, Liquid OS 2.0 theme customization, Collections and Metafields, discount campaigns, and order operations.",
    categoryLabel: "E-Commerce",
    badge: "Essential",
    compatibility: "Supports Shopify Admin MCP, Chrome Link admin autofill, Liquid OS 2.0 themes, and store audits",
    highlights: [
      "High-converting Shopify product, variant, Collection, and Metafield authoring",
      "OS 2.0 Dawn Liquid sections, JSON schemas, and mobile CRO optimization",
      "Tiered discounts, cart upsells, and 3-step Abandoned Checkout recovery sequences"
    ]
  },
  "tiktok-shop-ops": {
    description: "Operate TikTok Shop cross-border and local stores: compliant listings, affiliate creator outreach, short-video shopping hooks, livestream runbooks, and GMV Max ad diagnostics.",
    categoryLabel: "Social Commerce",
    badge: "Essential",
    compatibility: "Supports TikTok Shop US/UK/SEA operations, affiliate outreach, Chrome Link autofill, and video scripts",
    highlights: [
      "Compliant TikTok Shop titles, 9-image selling-point scripts, and loss-leader vs. profit SKU pricing",
      "High-reply Affiliate DM/email outreach templates and sample follow-up SOPs",
      "3-second short-video hook matrices, livestream pacing scripts, and GMV Max ROAS diagnostics"
    ]
  },
  "xiaohongshu-ops": {
    description: "Operate Xiaohongshu brand accounts: viral note titles and copywriting, 3:4 cover visual direction, KFS search keyword SEO, and multi-persona KOS/KOC seeding matrices.",
    categoryLabel: "Social Seeding",
    badge: "Essential",
    compatibility: "Supports KFS search ranking, Chrome Link creator autofill, multi-persona matrices, and 3:4 SVG covers",
    highlights: [
      "10 proven cover-title formulas and 3:4 vertical thumbnail visual guidelines",
      "Multi-persona content angles (reviewer, tactical guide, lifestyle, founder) to avoid repetition",
      "KFS long-tail keyword placement, pinned comment hooks, and compliance pre-checks"
    ]
  },
  "amazon-ops": {
    description: "Operate Amazon NA/EU/JP Seller Central stores: COSMO + Rufus semantic Listing SEO, Premium A+ modular scripts, SP/SB/SD PPC negative-keyword optimization, review VOC mining, and FBA restock planning.",
    categoryLabel: "Cross-Border",
    badge: "Flagship",
    compatibility: "Supports Amazon COSMO/Rufus SEO, A+ Content scripts, PPC search-term diagnostics, and Chrome Link",
    highlights: [
      "COSMO intent-graph and Rufus Q&A aligned Titles, 5 bullet points, and 250-byte Search Terms",
      "Premium A+ 5\u20137 module visual scripts and competitor Comparison Tables",
      "High-ACOS PPC negative-keyword triage, VOC negative-review mining, and FBA stockout alerts"
    ]
  },
  "ads-growth-ops": {
    description: "Plan and optimize Meta (Facebook/Instagram), Google Search/PMax/Shopping, and TikTok paid acquisition campaigns: creative matrices, funnel audits, ROAS attribution, and scaling SOPs.",
    categoryLabel: "Paid Growth",
    badge: "Growth Engine",
    compatibility: "Supports Meta / Google PMax / TikTok creative matrices, ROAS funnel diagnostics, and UTM audits",
    highlights: [
      "Meta Advantage+ 6-angle creative testing matrices and Primary Text variations",
      "Google Search high-intent ad groups and full PMax asset-group copy packs",
      "5-stage funnel diagnosis (CTR / CPC / ATC / CVR / ROAS) and controlled budget scaling SOPs"
    ]
  },
  "1688-ops": {
    description: "Operate 1688.com B2B wholesale and source-factory stores: 7-star product listings, tiered MOQ & sample pricing, OEM/ODM quote conversion, digital marketing ads, and cross-border distributor recruitment.",
    categoryLabel: "B2B Sourcing",
    badge: "Factory Direct",
    compatibility: "Supports 1688 flagship stores, OEM/ODM quote generators, Chrome Link workflows, and dropship packs",
    highlights: [
      "High-density B2B wholesale titles, 3-tier MOQ + sample pricing, and 7-star factory-backed detail pages",
      "First-response buyer scripts, tax-inclusive OEM/ODM quote sheets, and 1/3/7-day sample follow-up SOPs",
      "Paid traffic ROI diagnostics and Amazon/TikTok/Shopify cross-border distributor recruitment kits"
    ]
  },
  "shopark-ops": {
    description: "Manage Shopark independent e-commerce stores: rapid storefront setup, high-converting hero sections, GMV & order diagnostics, and flash-sale campaign planning.",
    categoryLabel: "Storefront Ops",
    badge: "Official Sync",
    compatibility: "Supports 1-click Hoxi account SSO, storefront CRO playbooks, and live order/GMV inspection",
    highlights: [
      "Single-prompt storefront Hero layout, trust badges, and category navigation blueprints",
      "Instant SSO inspection of store orders, GMV, subscription entitlements, and support tickets",
      "Storewide tiered discounts, flash promotions, and VIP coupon campaign planning"
    ]
  },
  "qingpu-ops": {
    description: "Operate Qingpu AI MCP for 1688 store sourcing, 7-star quality audits, 1-click background removal and AI studio photography across 9 marketplaces, Ozon/WB 4-layer draft pipelines, and multi-channel listing.",
    categoryLabel: "Smart Listing",
    badge: "Official Sync",
    compatibility: "Supports qingpu.ai OAuth (qingpu-mcp), 1688 7-star audits, 9-marketplace AI imagery, and Ozon/WB drafts",
    highlights: [
      "Saves 1688 product catalogs locally with deterministic 7-star quality checks and volumetric shipping math",
      "Connects directly to qingpu-mcp for clean white backgrounds, HD retouching, and 9-platform product shoots",
      "Drives Ozon and Wildberries 4-layer draft pipelines alongside Amazon, TikTok, and standalone storefronts"
    ]
  },
  "ozon-ops": {
    description: "Operate Ozon cross-border and local Russian stores: attribute-first product card authoring, Rich-content scripts, Ozon Ads \u0414\u0420\u0420 diagnosis, review VOC mining, and promotion planning.",
    categoryLabel: "Russia E-Com",
    badge: "Russia",
    compatibility: "Supports Ozon Seller admin, Chrome Link competitor capture, and Russian keyword tables",
    highlights: [
      "Attribute-first Ozon cards (\u041D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435, full \u0425\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438, and Rich-content modules)",
      "Ozon Ads (Search / Stencils / Brand Shelf) \u0414\u0420\u0420 diagnostics and zero-conversion keyword pruning",
      "\u041E\u0442\u0437\u044B\u0432\u044B & Q&A VOC pain-point mining, negative-review prevention, and \u0410\u043A\u0446\u0438\u0438 promo calendars"
    ]
  },
  "wildberries-ops": {
    description: "Operate Wildberries (WB) cross-border and local stores: subject-attribute card SEO, barcode & \u041A\u0438\u0417 labeling compliance, \u041A\u0413\u0422/\u041C\u0413\u0422 logistics costing, ratings management, and Ads \u0414\u0420\u0420 diagnosis.",
    categoryLabel: "Russia E-Com",
    badge: "Russia",
    compatibility: "Supports WB Seller admin, Chrome Link competitor capture, \u041A\u0438\u0417 checks, and logistics calculators",
    highlights: [
      "\u041F\u0440\u0435\u0434\u043C\u0435\u0442 attribute-indexed WB product cards (\u043D\u0430\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u043D\u0438\u0435 + complete \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438)",
      "Barcode & \u041A\u0438\u0417 labeling compliance, \u041A\u0413\u0422/\u041C\u0413\u0422 logistics tariffs, and net margin calculation",
      "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 health tracking, \u0410\u0432\u0442\u043E\u043F\u0440\u043E\u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435/\u041F\u043E\u0438\u0441\u043A \u0414\u0420\u0420 audits, and \u0410\u043A\u0446\u0438\u0438 participation planning"
    ]
  },
  "xianyu-ops": {
    description: "Operate Xianyu sourcing, continuous new-listing monitoring, AI defect and scam screening, 1688 price-arbitrage calculation, and fast hybrid order locking via xianyu-mcp.",
    categoryLabel: "Resale & Arbitrage",
    badge: "Local Bridge",
    compatibility: "Supports Chrome xianyu-picker extension, local xianyu-mcp bridge, and hoxi ecom margin checks",
    highlights: [
      "24/7 low-frequency monitoring by keyword, price range, required specs, and exclusion filters",
      "Full-detail AI screening to filter reseller bait posts, hidden defects, and shipping-fee traps",
      "Direct-to-checkout order locking with instant price/address checks and multi-SKU fallback"
    ]
  }
};
function localizeSkillEn(skill) {
  var _a, _b, _c;
  const en = SKILL_EN_MAP[skill.slug];
  if (!en) return skill;
  return {
    ...skill,
    description: en.description,
    categoryLabel: en.categoryLabel,
    badge: (_a = en.badge) != null ? _a : skill.badge,
    compatibility: (_b = en.compatibility) != null ? _b : skill.compatibility,
    highlights: (_c = en.highlights) != null ? _c : skill.highlights
  };
}
function translateSceneEn(scene) {
  return SCENE_EN_MAP[scene] || scene;
}
function translateBadgeEn(badge) {
  return BADGE_EN_MAP[badge] || badge;
}
function localizeModelEn(model) {
  const details = MODEL_DETAILS_EN_MAP[model.slug];
  const localizedSources = Array.isArray(model.sources) ? model.sources.map((src) => ({
    ...src,
    label: SOURCE_LABEL_EN_MAP[src.label] || src.label
  })) : model.sources;
  let localizedBilling = model.billing;
  if (model.billing && details) {
    localizedBilling = {
      ...model.billing,
      ...model.billing.promo && details.promoNote ? { promo: { ...model.billing.promo, note: details.promoNote } } : {},
      ...model.billing.timeWindows && details.timeWindowLabels ? {
        timeWindows: model.billing.timeWindows.map((win) => {
          var _a;
          return {
            ...win,
            label: ((_a = details.timeWindowLabels) == null ? void 0 : _a[win.label]) || win.label
          };
        })
      } : {}
    };
  }
  return {
    ...model,
    summary: MODEL_SUMMARY_EN_MAP[model.slug] || model.summary,
    scenes: (model.scenes || []).map(translateSceneEn),
    badges: (model.badges || []).map(translateBadgeEn),
    highlights: (details == null ? void 0 : details.highlights) || model.highlights,
    caveats: (details == null ? void 0 : details.caveats) || model.caveats,
    sources: localizedSources,
    billing: localizedBilling
  };
}

export { localizeSkillEn as a, localizeModelEn as l };
//# sourceMappingURL=i18n-data-DV1hCUvh.mjs.map
