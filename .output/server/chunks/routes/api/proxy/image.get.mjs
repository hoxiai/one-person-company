import { createHash } from 'node:crypto';
import { d as defineEventHandler, dK as setResponseHeader, c as getRequestLocale, g as getQuery, gE as normalizeImageProxyUrl, dy as getHeader, fC as setResponseStatus, gF as fetchPublicProxyImage, e as createError } from '../../../nitro/nitro.mjs';
import 'drizzle-orm';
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

const MAX_CACHE_ENTRIES = 500;
const MAX_CACHE_ENTRY_BYTES = 2 * 1024 * 1024;
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const CACHE_TTL_MS = 24 * 60 * 60 * 1e3;
const imageMemoryCache = /* @__PURE__ */ new Map();
const getFromCache = (key) => {
  const entry = imageMemoryCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    imageMemoryCache.delete(key);
    return null;
  }
  imageMemoryCache.delete(key);
  imageMemoryCache.set(key, entry);
  return entry;
};
const setToCache = (key, entry) => {
  if (imageMemoryCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = imageMemoryCache.keys().next().value;
    if (oldestKey) imageMemoryCache.delete(oldestKey);
  }
  imageMemoryCache.set(key, entry);
};
const applyPublicCacheHeaders = (event, meta) => {
  setResponseHeader(event, "cache-control", "public, max-age=31536000, s-maxage=31536000, immutable");
  setResponseHeader(event, "access-control-allow-origin", "*");
  setResponseHeader(event, "cross-origin-resource-policy", "cross-origin");
  setResponseHeader(event, "x-content-type-options", "nosniff");
  setResponseHeader(event, "x-robots-tag", "noindex");
  setResponseHeader(event, "x-image-proxy-cache", meta.cacheStatus);
  setResponseHeader(event, "etag", meta.etag);
  if (meta.lastModified) setResponseHeader(event, "last-modified", meta.lastModified);
};
const readBoundedBuffer = async (response, maxBytes) => {
  if (!response.body) {
    const ab = await response.arrayBuffer();
    return ab.byteLength > maxBytes ? null : Buffer.from(ab);
  }
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => {
        });
        return null;
      }
      chunks.push(value);
    }
    return Buffer.concat(chunks, total);
  } finally {
    reader.releaseLock();
  }
};
const image_get = defineEventHandler(async (event) => {
  var _a, _b;
  setResponseHeader(event, "cache-control", "private, no-store");
  const locale = getRequestLocale(event);
  const query = getQuery(event);
  const targetUrl = normalizeImageProxyUrl(query.url);
  const cacheKey = targetUrl.toString();
  const cached = getFromCache(cacheKey);
  if (cached) {
    const clientEtag2 = getHeader(event, "if-none-match");
    if (clientEtag2 && (clientEtag2 === cached.etag || clientEtag2 === `W/${cached.etag}`)) {
      applyPublicCacheHeaders(event, { etag: cached.etag, lastModified: cached.lastModified, cacheStatus: "HIT" });
      setResponseStatus(event, 304);
      return null;
    }
    setResponseHeader(event, "content-type", cached.contentType);
    applyPublicCacheHeaders(event, { etag: cached.etag, lastModified: cached.lastModified, cacheStatus: "HIT" });
    return cached.buffer;
  }
  let upstream;
  try {
    upstream = await fetchPublicProxyImage(targetUrl);
  } catch (error) {
    if (error && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    const errName = error instanceof Error ? error.name : "";
    const isTimeout = errName === "TimeoutError" || errName === "AbortError";
    throw createError({
      statusCode: isTimeout ? 504 : 502,
      statusMessage: isTimeout ? "Gateway Timeout" : "Bad Gateway",
      message: locale === "zh" ? isTimeout ? "\u4E0A\u6E38\u56FE\u7247\u8BF7\u6C42\u8D85\u65F6" : "\u4E0A\u6E38\u56FE\u7247\u7F51\u7EDC\u8BF7\u6C42\u5931\u8D25" : isTimeout ? "Upstream image request timed out" : "Upstream image network request failed"
    });
  }
  if (!upstream.ok) {
    throw createError({
      statusCode: upstream.status === 404 ? 404 : 502,
      statusMessage: upstream.status === 404 ? "Not Found" : "Bad Gateway",
      message: locale === "zh" ? `\u4E0A\u6E38\u56FE\u7247\u8BF7\u6C42\u5931\u8D25\uFF08${upstream.status}\uFF09` : `Upstream image request failed (${upstream.status})`
    });
  }
  const rawContentType = (upstream.headers.get("content-type") || "image/jpeg").trim();
  const normalizedContentType = rawContentType.toLowerCase();
  const isSvg = normalizedContentType.startsWith("image/svg");
  if (isSvg || !normalizedContentType.startsWith("image/") && !normalizedContentType.startsWith("application/octet-stream") && !normalizedContentType.startsWith("binary/octet-stream")) {
    await ((_a = upstream.body) == null ? void 0 : _a.cancel().catch(() => {
    }));
    throw createError({
      statusCode: 415,
      statusMessage: "Unsupported Media Type",
      message: locale === "zh" ? "\u4E0A\u6E38\u8FD4\u56DE\u975E\u53D7\u652F\u6301\u7684\u56FE\u7247\u5185\u5BB9" : "Upstream response is not a supported raster image"
    });
  }
  const contentType = normalizedContentType.startsWith("image/") ? rawContentType : "image/jpeg";
  const contentLength = Number(upstream.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_IMAGE_BYTES) {
    await ((_b = upstream.body) == null ? void 0 : _b.cancel().catch(() => {
    }));
    throw createError({
      statusCode: 413,
      statusMessage: "Payload Too Large",
      message: locale === "zh" ? "\u4E0A\u6E38\u56FE\u7247\u4F53\u79EF\u8D85\u51FA\u9650\u5236" : "Upstream image exceeds maximum size"
    });
  }
  let buffer;
  try {
    buffer = await readBoundedBuffer(upstream, MAX_IMAGE_BYTES);
  } catch (error) {
    const errName = error instanceof Error ? error.name : "";
    const isTimeout = errName === "TimeoutError" || errName === "AbortError";
    throw createError({
      statusCode: isTimeout ? 504 : 502,
      statusMessage: isTimeout ? "Gateway Timeout" : "Bad Gateway",
      message: locale === "zh" ? isTimeout ? "\u8BFB\u53D6\u4E0A\u6E38\u56FE\u7247\u8D85\u65F6" : "\u8BFB\u53D6\u4E0A\u6E38\u56FE\u7247\u54CD\u5E94\u5931\u8D25" : isTimeout ? "Timed out reading upstream image" : "Failed to read upstream image response"
    });
  }
  if (!buffer) {
    throw createError({
      statusCode: 413,
      statusMessage: "Payload Too Large",
      message: locale === "zh" ? "\u4E0A\u6E38\u56FE\u7247\u4F53\u79EF\u8D85\u51FA\u9650\u5236" : "Upstream image exceeds maximum size"
    });
  }
  const digest = createHash("md5").update(buffer).digest("hex");
  const etag = `"${digest}"`;
  const lastModified = upstream.headers.get("last-modified") || (/* @__PURE__ */ new Date()).toUTCString();
  if (buffer.byteLength <= MAX_CACHE_ENTRY_BYTES) {
    setToCache(cacheKey, {
      buffer,
      contentType,
      etag,
      lastModified,
      expiresAt: Date.now() + CACHE_TTL_MS
    });
  }
  const clientEtag = getHeader(event, "if-none-match");
  if (clientEtag && (clientEtag === etag || clientEtag === `W/${etag}`)) {
    applyPublicCacheHeaders(event, { etag, lastModified, cacheStatus: "MISS" });
    setResponseStatus(event, 304);
    return null;
  }
  setResponseHeader(event, "content-type", contentType);
  applyPublicCacheHeaders(event, { etag, lastModified, cacheStatus: "MISS" });
  return buffer;
});

export { image_get as default };
//# sourceMappingURL=image.get.mjs.map
