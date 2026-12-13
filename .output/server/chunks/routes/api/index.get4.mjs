import { gu as defineCachedEventHandler, g as getQuery, gv as resolvePostRequestLocaleHint, eR as useRuntimeConfig, bp as posts, gw as resolvePostLocaleContext, b as db, bw as postCategories, cK as filterPostTargetLocales, gx as localizePostCategory, gz as loadBlogProjector, ct as resolveServerSeoContext, gB as localizePostRecord } from '../../nitro/nitro.mjs';
import { createHash } from 'node:crypto';
import { eq, or, like, and, desc, asc, inArray, count } from 'drizzle-orm';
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

const index_get = defineCachedEventHandler(async (event) => {
  var _a, _b, _c, _d, _e;
  const query = getQuery(event);
  const rawType = query.type;
  const postKey = (_a = query.key) == null ? void 0 : _a.trim();
  const categorySlug = (_b = query.category) == null ? void 0 : _b.trim();
  const order = query.order;
  const includeContent = query.include_content === "1" || query.include_content === "true" || query.content === "1" || query.content === "true";
  const page = Math.max(parseInt(query.page) || 1, 1);
  const pageSize = Math.min(Math.max(parseInt(query.pageSize) || 12, 1), 100);
  const offset = (page - 1) * pageSize;
  const effectiveType = rawType || (!postKey ? "blog" : "");
  const conditions = [eq(posts.isActive, true)];
  if (rawType) {
    conditions.push(eq(posts.type, rawType));
  } else if (!postKey) {
    conditions.push(eq(posts.type, "blog"));
  }
  let localeContext = null;
  if (effectiveType === "blog") {
    localeContext = await resolvePostLocaleContext(event, query.locale);
  }
  if (postKey) {
    conditions.push(or(eq(posts.key, postKey), like(posts.key, `${postKey}%`)));
  }
  if (categorySlug && categorySlug !== "all") {
    const categoryRow = await db.select({ id: postCategories.id }).from(postCategories).where(and(eq(postCategories.slug, categorySlug), eq(postCategories.isActive, true))).limit(1);
    const categoryId = (_c = categoryRow[0]) == null ? void 0 : _c.id;
    if (!categoryId) {
      return { data: [], total: 0, page, pageSize };
    }
    conditions.push(eq(posts.categoryId, categoryId));
  }
  const whereClause = and(...conditions);
  let orderClause = desc(posts.createdAt);
  if (order === "sort_asc") {
    orderClause = asc(posts.sort);
  } else if (order === "sort_desc") {
    orderClause = desc(posts.sort);
  } else if (order === "asc") {
    orderClause = asc(posts.createdAt);
  } else if (order === "likes_desc" || order === "popular") {
    orderClause = desc(posts.likes);
  } else if (order === "comments_desc") {
    orderClause = desc(posts.comments);
  } else if (order === "views_desc") {
    orderClause = desc(posts.views);
  }
  const selectFields = {
    id: posts.id,
    key: posts.key,
    sort: posts.sort,
    locale: posts.locale,
    slug: posts.slug,
    title: posts.title,
    description: posts.description,
    imageUrl: posts.imageUrl,
    type: posts.type,
    categoryId: posts.categoryId,
    views: posts.views,
    likes: posts.likes,
    comments: posts.comments,
    createdAt: posts.createdAt,
    updatedAt: posts.updatedAt,
    metaData: posts.metaData,
    ...includeContent ? { content: posts.content } : {}
  };
  let total = 0;
  let result = [];
  if (effectiveType === "blog" && (localeContext == null ? void 0 : localeContext.isMultiLocaleEnabled)) {
    const candidates = await db.select({ id: posts.id, locale: posts.locale, metaData: posts.metaData }).from(posts).where(whereClause).orderBy(orderClause);
    const targetLocaleList = [{ code: localeContext.locale }];
    const matchedIds = candidates.filter((row) => filterPostTargetLocales(targetLocaleList, row.locale, row.metaData).length > 0).map((row) => row.id);
    total = matchedIds.length;
    const pageIds = matchedIds.slice(offset, offset + pageSize);
    if (pageIds.length > 0) {
      const fetched = [];
      for (let i = 0; i < pageIds.length; i += 90) {
        const batch = await db.select(selectFields).from(posts).where(inArray(posts.id, pageIds.slice(i, i + 90)));
        fetched.push(...batch);
      }
      const byId = new Map(fetched.map((row) => [row.id, row]));
      result = pageIds.map((id) => byId.get(id)).filter((row) => Boolean(row));
    }
  } else {
    const totalResult = await db.select({ value: count() }).from(posts).where(whereClause);
    total = ((_d = totalResult[0]) == null ? void 0 : _d.value) || 0;
    result = await db.select(selectFields).from(posts).where(whereClause).orderBy(orderClause).limit(pageSize).offset(offset);
  }
  const effectiveLocale = (localeContext == null ? void 0 : localeContext.locale) || ((_e = await resolvePostLocaleContext(event, query.locale)) == null ? void 0 : _e.locale) || "en";
  const categoryIds = Array.from(new Set(result.map((row) => row.categoryId).filter((id) => typeof id === "number")));
  let categoryMap = /* @__PURE__ */ new Map();
  if (categoryIds.length) {
    const rows = await db.select().from(postCategories).where(inArray(postCategories.id, categoryIds));
    categoryMap = new Map(rows.map((row) => [row.id, localizePostCategory(row, effectiveLocale)]));
  }
  const project = result.some((row) => row.type === "blog") ? await loadBlogProjector((await resolveServerSeoContext(event)).theme) : void 0;
  return {
    data: result.map((row) => {
      const publicRow = row.type === "blog" && project ? project(row) : row;
      const localizedRow = localizePostRecord(publicRow, effectiveLocale, { includeContent });
      return {
        ...localizedRow,
        category: row.categoryId != null ? categoryMap.get(row.categoryId) || null : null
      };
    }),
    total,
    page,
    pageSize
  };
}, {
  maxAge: 60,
  // cache for 60 seconds
  swr: true,
  name: "posts-list",
  varies: ["cookie", "accept-language", "referer", "x-apay-ssr-path", "host", "x-forwarded-host"],
  getKey: (event) => {
    var _a;
    const query = getQuery(event);
    const localeKey = resolvePostRequestLocaleHint(event, query.locale);
    const pub = typeof useRuntimeConfig === "function" ? (_a = useRuntimeConfig(event)) == null ? void 0 : _a.public : void 0;
    const themeHint = String((pub == null ? void 0 : pub.apayActiveTheme) || (pub == null ? void 0 : pub.devTheme) || "");
    return createHash("sha256").update(JSON.stringify([
      "posts-v3",
      themeHint,
      String(query.type || ""),
      localeKey,
      String(query.key || ""),
      String(query.category || ""),
      String(query.include_content || query.content || "0"),
      String(query.order || ""),
      String(query.page || 1),
      String(query.pageSize || 12)
    ])).digest("hex");
  }
});

export { index_get as default };
//# sourceMappingURL=index.get4.mjs.map
