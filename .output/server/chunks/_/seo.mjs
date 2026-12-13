import { and, eq, isNotNull, asc } from 'drizzle-orm';
import { bp as posts, b as db, hI as normalizeIsoDate, bw as postCategories, hJ as getEffectiveServerProjects, hK as getEffectiveServerModels } from '../nitro/nitro.mjs';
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

const REFACTORING_SELF_REPO_URL = "https://github.com/hoxiai/Refactoring-the-Self";
const REFACTORING_SELF_BLOB_BASE = `${REFACTORING_SELF_REPO_URL}/blob/main`;
const REFACTORING_SELF_CHAPTER_FILES = [
  "01-kicked-out-for-300.md",
  "02-experimental-class-list.md",
  "03-four-hundred-ducks.md",
  "04-sixing-village-eels.md",
  "05-grandpas-duck-shed.md",
  "06-millennium-first-trip-to-city.md",
  "07-rental-room-anger.md",
  "08-repair-pit.md",
  "09-first-overhaul.md",
  "10-drivers-berth.md",
  "11-before-new-year.md",
  "12-lit-up.md",
  "13-on-the-road.md",
  "14-redleaf-netbar.md",
  "15-first-boundary.md",
  "16-afterglow-of-windfall.md",
  "17-motorcycle-crash.md",
  "18-debt.md",
  "19-war-axe.md",
  "20-sleeping-on-roof.md",
  "21-dump-truck.md",
  "22-lighten-up.md",
  "23-legend-private-server.md",
  "24-html.md",
  "25-video-chat.md"
];
const CHAPTER_SLUG_TO_FILE = {
  // Preserve historical DB slug typo on hoxi.ai (/blog/perimental-class-list)
  "perimental-class-list": "02-experimental-class-list.md"
};
for (const file of REFACTORING_SELF_CHAPTER_FILES) {
  const stem = file.replace(/\.md$/i, "");
  const bare = stem.replace(/^\d+-/, "");
  CHAPTER_SLUG_TO_FILE[stem] = file;
  CHAPTER_SLUG_TO_FILE[bare] = file;
}
const PERSONAL_BLOG_SLUG_TO_FILE = {
  "car-not-started-people-already-gone": "car-not-started-people-already-gone.md",
  "claude-code-account-disabled-twice": "claude-code-account-disabled-twice.md",
  "claude-code-banned-codex-tibo-reset": "claude-code-banned-codex-tibo-reset.md",
  "gopanel-database-management": "gopanel-database-management.md",
  "gopanel-ssl-auto-renew": "gopanel-ssl-auto-renew.md",
  "kill-the-self-absorbed-craftsman": "kill-the-self-absorbed-craftsman.md",
  "life-at-40-three-things": "life-at-40-three-things.md",
  "lightweight-svg-analytics-for-serial-novels": "lightweight-svg-analytics-for-serial-novels.md",
  "lixiang-ideal": "lixiang-ideal.md",
  "my-boss": "my-boss.md",
  "too-poor-for-claude-code": "too-poor-for-claude-code.md"
};
function normalizePostSlug(raw) {
  return String(raw || "").trim().replace(/^\/+|\/+$/g, "").replace(/\.md$/i, "").toLowerCase();
}
function resolveRefactoringSelfIndexUrl() {
  return REFACTORING_SELF_REPO_URL;
}
function resolveRefactoringSelfPostUrl(slug, options = {}) {
  const normalized = normalizePostSlug(slug);
  const candidates = normalized.endsWith("-en") ? [normalized, normalized.slice(0, -3)] : [normalized];
  for (const candidate of candidates) {
    if (!candidate) continue;
    const chapterFile = CHAPTER_SLUG_TO_FILE[candidate];
    if (chapterFile) {
      return `${REFACTORING_SELF_BLOB_BASE}/chapters/${chapterFile}`;
    }
    const blogFile = PERSONAL_BLOG_SLUG_TO_FILE[candidate];
    if (blogFile) {
      return `${REFACTORING_SELF_BLOB_BASE}/blog/${blogFile}`;
    }
  }
  const key = String(options.key || "").trim().toLowerCase();
  if (key === "refactoring-the-self") {
    return resolveRefactoringSelfIndexUrl();
  }
  return null;
}
function isMigratedToRefactoringSelfRepo(post) {
  if (!post) return false;
  return resolveRefactoringSelfPostUrl(post.slug, { key: post.key }) !== null;
}

const extractBoundPostLocales = (boundLocale, rawMeta) => {
  const normalizedBound = boundLocale.trim();
  if (!normalizedBound) return {};
  let metaObj = null;
  if (typeof rawMeta === "string") {
    try {
      const parsed = JSON.parse(rawMeta);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) metaObj = parsed;
    } catch {
      metaObj = null;
    }
  } else if (rawMeta && typeof rawMeta === "object" && !Array.isArray(rawMeta)) {
    metaObj = rawMeta;
  }
  const translations = metaObj == null ? void 0 : metaObj.translations;
  if (!translations || typeof translations !== "object" || Array.isArray(translations)) {
    return { locale: normalizedBound };
  }
  const collected = /* @__PURE__ */ new Set([normalizedBound]);
  for (const [key, entry] of Object.entries(translations)) {
    const code = key.trim();
    if (!code || !entry || typeof entry !== "object" || Array.isArray(entry)) continue;
    const record = entry;
    if (String(record.title || record.content || record.description || "").trim()) {
      collected.add(code);
    }
  }
  return collected.size > 1 ? { locales: [...collected] } : { locale: normalizedBound };
};
const safeDecodeSlug = (raw) => {
  if (!raw) return void 0;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};
const getSitemapEntries = async (source, options) => {
  var _a, _b, _c, _d;
  if (source === "posts") {
    const targetSlug = safeDecodeSlug((_b = (_a = options == null ? void 0 : options.path) == null ? void 0 : _a.match(/^\/blog\/([^/]+)$/)) == null ? void 0 : _b[1]);
    if ((options == null ? void 0 : options.path) && !targetSlug) return [];
    const condition = and(
      eq(posts.isActive, true),
      eq(posts.type, "blog"),
      isNotNull(posts.slug),
      targetSlug ? eq(posts.slug, targetSlug) : void 0
    );
    const rows = await db.select({
      slug: posts.slug,
      key: posts.key,
      locale: posts.locale,
      metaData: posts.metaData,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt
    }).from(posts).where(condition).orderBy(asc(posts.id));
    return rows.flatMap((row) => {
      var _a2;
      const slug = String(row.slug || "").trim();
      if (!slug) return [];
      if (isMigratedToRefactoringSelfRepo({ slug, key: row.key })) return [];
      const localeInfo = ((_a2 = row.locale) == null ? void 0 : _a2.trim()) ? extractBoundPostLocales(row.locale, row.metaData) : {};
      return [{
        path: `/blog/${slug}`,
        lastmod: normalizeIsoDate(row.updatedAt) || normalizeIsoDate(row.createdAt),
        ...localeInfo
      }];
    });
  }
  if (source === "hoxi-blog-categories") {
    const targetSlug = safeDecodeSlug((_d = (_c = options == null ? void 0 : options.path) == null ? void 0 : _c.match(/^\/blog\/category\/([^/]+)$/)) == null ? void 0 : _d[1]);
    if ((options == null ? void 0 : options.path) && !targetSlug) return [];
    const [categoryRows, postRows] = await Promise.all([
      db.select({
        id: postCategories.id,
        slug: postCategories.slug,
        name: postCategories.name,
        description: postCategories.description,
        updatedAt: postCategories.updatedAt,
        createdAt: postCategories.createdAt
      }).from(postCategories).where(and(
        eq(postCategories.isActive, true),
        isNotNull(postCategories.slug),
        targetSlug ? eq(postCategories.slug, targetSlug) : void 0
      )).orderBy(asc(postCategories.sort), asc(postCategories.id)),
      db.select({
        slug: posts.slug,
        key: posts.key,
        categoryId: posts.categoryId
      }).from(posts).where(and(eq(posts.isActive, true), eq(posts.type, "blog"), isNotNull(posts.categoryId)))
    ]);
    const activeCategoryIds = /* @__PURE__ */ new Set();
    for (const row of postRows) {
      if (typeof row.categoryId !== "number") continue;
      if (isMigratedToRefactoringSelfRepo({ slug: row.slug, key: row.key })) continue;
      activeCategoryIds.add(row.categoryId);
    }
    return categoryRows.flatMap((cat) => {
      const slug = String(cat.slug || "").trim();
      if (!slug || !activeCategoryIds.has(cat.id)) return [];
      return [{
        path: `/blog/category/${slug}`,
        lastmod: normalizeIsoDate(cat.updatedAt) || normalizeIsoDate(cat.createdAt),
        title: String(cat.name || slug),
        section: "Blog Categories",
        description: String(cat.description || "").trim() || void 0
      }];
    });
  }
  if (source === "hoxi-projects") {
    const projects = await getEffectiveServerProjects(db);
    return projects.filter((p) => !p.hidden).map((p) => {
      const slug = String(p.slug || p.id);
      const name = String(p.name || slug);
      const description = [p.tagline, p.monthlyCost].filter(Boolean).join(" \u2014 ") || p.description || name;
      const markdown = [
        `- Category: ${p.categoryLabel || p.category}`,
        ...p.modelUsed ? [`- Core Models: ${p.modelUsed}`] : [],
        ...p.monthlyCost ? [`- Monetization & Cost: ${p.monthlyCost}`] : [],
        ...Array.isArray(p.techStack) && p.techStack.length ? [`- Stack: ${p.techStack.join(", ")}`] : [],
        ...p.description ? [`
${p.description}`] : [],
        ...Array.isArray(p.highlights) && p.highlights.length ? [`
#### Breakdown
${p.highlights.map((h) => `- ${h}`).join("\n")}`] : []
      ].join("\n");
      return {
        path: `/projects/${slug}`,
        title: name,
        section: "Solo Company Projects",
        description,
        markdown
      };
    });
  }
  const models = await getEffectiveServerModels(db);
  return models.map((model) => {
    const contextK = Math.round((Number(model.contextWindow) || 0) / 1e3);
    const priceSummary = `${model.price.currency} ${model.price.input}/M input, ${model.price.currency} ${model.price.output}/M output`;
    const description = [
      model.summary,
      `Pricing: ${priceSummary}`,
      contextK > 0 ? `Context: ${contextK}K` : ""
    ].filter(Boolean).join(" \xB7 ");
    const scores = model.scores || {};
    const scoreParts = [
      scores.overall !== void 0 ? `Overall ${scores.overall}` : "",
      scores.coding !== void 0 ? `Coding ${scores.coding}` : "",
      scores.reasoning !== void 0 ? `Reasoning ${scores.reasoning}` : "",
      scores.math !== void 0 ? `Math ${scores.math}` : "",
      scores.writing !== void 0 ? `Writing ${scores.writing}` : ""
    ].filter(Boolean);
    const markdown = [
      `- Vendor: ${model.vendor}`,
      `- Pricing: ${priceSummary}`,
      ...contextK > 0 ? [`- Context Window: ${contextK}K tokens`] : [],
      ...model.maxOutputTokens ? [`- Max Output: ${Math.round(model.maxOutputTokens / 1e3)}K tokens`] : [],
      ...Array.isArray(model.modalities) && model.modalities.length ? [`- Modalities: ${model.modalities.join(", ")}`] : [],
      `- Reasoning: ${model.reasoning ? "Yes" : "No"} | Open Weights: ${model.openWeights ? "Yes" : "No"}`,
      ...scoreParts.length ? [`- Benchmark Scores: ${scoreParts.join(", ")}`] : [],
      ...model.summary ? [`
${model.summary}`] : [],
      ...Array.isArray(model.highlights) && model.highlights.length ? [`
#### Highlights
${model.highlights.map((h) => `- ${h}`).join("\n")}`] : [],
      ...Array.isArray(model.caveats) && model.caveats.length ? [`
#### Caveats
${model.caveats.map((c) => `- ${c}`).join("\n")}`] : []
    ].join("\n");
    return {
      path: `/models/${model.slug}`,
      lastmod: normalizeIsoDate(model.updatedAt),
      title: `${model.name} (${model.vendor})`,
      section: "AI Models",
      description,
      markdown
    };
  });
};

export { getSitemapEntries };
//# sourceMappingURL=seo.mjs.map
