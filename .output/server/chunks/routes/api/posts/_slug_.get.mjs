import { gh as defineCachedEventHandler, f as getRouterParam, gi as resolvePostRequestLocaleHint, c as getRequestLocale, e as createError, b as db, bp as posts, dq as getHeader, gl as isBotUserAgent, bv as postCategories, gj as resolvePostLocaleContext, gk as localizePostCategory } from '../../../nitro/nitro.mjs';
import { and, or, eq, sql } from 'drizzle-orm';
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

const _slug__get = defineCachedEventHandler(async (event) => {
  var _a, _b;
  const locale = getRequestLocale(event);
  const slug = getRouterParam(event, "slug");
  if (!slug) {
    throw createError({ statusCode: 400, message: locale === "zh" ? "\u7F3A\u5C11\u6587\u7AE0 slug" : "Missing post slug" });
  }
  let postList = await db.select().from(posts).where(and(or(eq(posts.slug, slug), eq(posts.key, slug)), eq(posts.isActive, true))).limit(1);
  if (!postList[0] && /-en$/i.test(slug) && slug.length > 3) {
    const baseSlug = slug.replace(/-en$/i, "");
    postList = await db.select().from(posts).where(and(or(eq(posts.slug, baseSlug), eq(posts.key, baseSlug)), eq(posts.isActive, true), eq(posts.type, "blog"))).limit(1);
  }
  const post = postList[0];
  if (!post) {
    throw createError({ statusCode: 404, message: locale === "zh" ? "\u6587\u7AE0\u4E0D\u5B58\u5728" : "Post not found" });
  }
  const userAgent = ((_a = getHeader(event, "user-agent")) == null ? void 0 : _a.trim()) || "";
  const isExternalWithoutUa = Boolean(((_b = event.node) == null ? void 0 : _b.req) && !("__unenv__" in event.node.req) && !userAgent);
  if (!isExternalWithoutUa && !isBotUserAgent(userAgent)) {
    event.waitUntil(
      db.update(posts).set({ views: sql`${posts.views} + 1` }).where(eq(posts.id, post.id)).execute().catch((error) => console.error("Failed to increment post views:", error))
    );
  }
  let parsedMetaData = null;
  if (post.metaData) {
    try {
      parsedMetaData = typeof post.metaData === "string" ? JSON.parse(post.metaData) : post.metaData;
    } catch (e) {
      console.error("Failed to parse metaData JSON", e);
    }
  }
  let category = null;
  if (post.categoryId != null) {
    const categoryRows = await db.select().from(postCategories).where(eq(postCategories.id, post.categoryId)).limit(1);
    if (categoryRows[0]) {
      const localeContext = await resolvePostLocaleContext(event);
      category = localizePostCategory(categoryRows[0], localeContext.locale);
    }
  }
  return {
    ...post,
    category,
    metaData: parsedMetaData
  };
}, {
  maxAge: 60,
  // 1 minute
  swr: true,
  name: "post-detail",
  varies: ["cookie", "accept-language", "referer", "x-apay-ssr-path", "host", "x-forwarded-host"],
  getKey: (event) => {
    const slug = getRouterParam(event, "slug") || "unknown";
    const localeKey = resolvePostRequestLocaleHint(event);
    return `${slug}-l-${localeKey}`;
  }
});

export { _slug__get as default };
//# sourceMappingURL=_slug_.get.mjs.map
