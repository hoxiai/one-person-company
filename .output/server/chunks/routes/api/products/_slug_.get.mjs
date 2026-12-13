import { gq as defineCachedEventHandler, f as getRouterParam, c as getRequestLocale, e as createError, b as db, q as products, dy as getHeader, gw as isBotUserAgent, gy as sanitizePublicProduct } from '../../../nitro/nitro.mjs';
import { createHash } from 'node:crypto';
import { and, eq, ne, sql } from 'drizzle-orm';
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
    throw createError({ statusCode: 400, message: locale === "zh" ? "\u7F3A\u5C11\u5546\u54C1 slug" : "Missing product slug" });
  }
  const productList = await db.select().from(products).where(and(
    eq(products.slug, slug),
    eq(products.isActive, true),
    ne(products.status, "inactive")
  )).limit(1);
  const product = productList[0];
  if (!product) {
    throw createError({ statusCode: 404, message: locale === "zh" ? "\u5546\u54C1\u4E0D\u5B58\u5728" : "Product not found" });
  }
  const userAgent = ((_a = getHeader(event, "user-agent")) == null ? void 0 : _a.trim()) || "";
  const isExternalWithoutUa = Boolean(((_b = event.node) == null ? void 0 : _b.req) && !("__unenv__" in event.node.req) && !userAgent);
  if (!isExternalWithoutUa && !isBotUserAgent(userAgent)) {
    event.waitUntil(
      db.update(products).set({ views: sql`${products.views} + 1` }).where(eq(products.id, product.id)).execute().catch((error) => console.error("Failed to increment product views:", error))
    );
  }
  let parsedImageUrls = [];
  if (product.imageUrls) {
    try {
      parsedImageUrls = typeof product.imageUrls === "string" ? JSON.parse(product.imageUrls) : product.imageUrls;
    } catch (e) {
      console.error("Failed to parse imageUrls JSON", e);
    }
  }
  return sanitizePublicProduct({
    ...product,
    images: parsedImageUrls
  });
}, {
  maxAge: 60,
  // 1 minute
  // An expired public response must not be served after a visibility change.
  swr: false,
  name: "product-detail",
  // Nitro strips non-word characters from custom keys (e.g. pro-plan vs proplan).
  getKey: (event) => createHash("sha256").update(getRouterParam(event, "slug") || "").digest("hex")
});

export { _slug__get as default };
//# sourceMappingURL=_slug_.get.mjs.map
