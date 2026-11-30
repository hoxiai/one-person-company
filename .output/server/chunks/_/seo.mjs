import { g_ as getEffectiveServerProjects, g$ as getEffectiveServerModels, b as db, h0 as normalizeIsoDate } from '../nitro/nitro.mjs';
import 'drizzle-orm';
import 'node:crypto';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'crypto';
import 'node:path';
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
import 'node:fs/promises';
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

const getSitemapEntries = async (source) => {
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
