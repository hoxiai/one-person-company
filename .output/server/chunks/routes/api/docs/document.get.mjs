import { d as defineEventHandler, cc as resolveServerSeoContext, ck as seoRouteRegistry, cj as classifySeoRoute, e as createError, g as getQuery, c as getRequestLocale, eV as queryCollection } from '../../../nitro/nitro.mjs';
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

const document_get = defineEventHandler(async (event) => {
  var _a;
  const { theme } = await resolveServerSeoContext(event);
  const manifest = theme ? seoRouteRegistry.themes[theme] : void 0;
  const hasDocsRoute = [...seoRouteRegistry.core.dynamic || [], ...(manifest == null ? void 0 : manifest.dynamic) || []].some((route) => route.pattern === "/docs/**") && classifySeoRoute(seoRouteRegistry, theme, "/docs/getting-started").kind === "public";
  if (!hasDocsRoute) {
    throw createError({ statusCode: 404, statusMessage: "Document not found" });
  }
  const query = getQuery(event);
  const rawPath = query.path;
  const locale = (_a = query.locale) != null ? _a : getRequestLocale(event);
  if (typeof rawPath !== "string" || rawPath.length > 512 || typeof locale !== "string" || !["en", "zh", "zh-HK", "ru", "id", "ja", "ko", "es", "pt", "de", "fr"].includes(locale) || !/^\/docs(?:\/|$)/.test(rawPath) || rawPath.includes("\0") || rawPath.split("/").some((segment) => segment === "." || segment === "..")) {
    throw createError({ statusCode: 400, statusMessage: "Invalid document path or locale" });
  }
  const path = rawPath.replace(/\/+$/, "") || "/docs";
  const collection = locale === "zh" || locale === "zh-HK" ? "docs_zh" : "docs_en";
  const document = await queryCollection(event, collection).path(path).first();
  if (!document) {
    throw createError({ statusCode: 404, statusMessage: "Document not found" });
  }
  return document;
});

export { document_get as default };
//# sourceMappingURL=document.get.mjs.map
