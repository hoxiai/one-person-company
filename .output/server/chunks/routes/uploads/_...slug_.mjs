import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { d as defineEventHandler, aY as setHeader, dy as getHeader, e as createError, fC as setResponseStatus, ht as sendStream, dV as resolveUploadObjectStorageConfig, hu as getUploadObjectResponse } from '../../nitro/nitro.mjs';
import { blob } from '@nuxthub/blob';
import 'drizzle-orm';
import 'node:crypto';
import 'node:http2';
import 'zod';
import 'node:fs/promises';
import 'crypto';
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

const CONTENT_TYPES = {
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".ico": "image/vnd.microsoft.icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".m4v": "video/x-m4v",
  ".mov": "video/quicktime",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".webm": "video/webm",
  ".webp": "image/webp"
};
const ____slug_ = defineEventHandler(async (event) => {
  var _a, _b, _c, _d;
  const notFound = () => createError({ statusCode: 404, statusMessage: "File Not Found" });
  let slug;
  try {
    slug = decodeURIComponent(((_a = event.context.params) == null ? void 0 : _a.slug) || "");
  } catch {
    throw notFound();
  }
  if (/[\\%\u0000-\u001f\u007f]/.test(slug) || slug.split("/").some((segment) => !segment || segment.startsWith("."))) {
    throw notFound();
  }
  const uploadsRoot = path.resolve(process.cwd(), "uploads");
  const filePath = path.resolve(uploadsRoot, slug);
  if (filePath !== uploadsRoot && !filePath.startsWith(uploadsRoot + path.sep)) {
    throw notFound();
  }
  if (fs.existsSync(filePath) && fs.lstatSync(filePath).isFile()) {
    const size = fs.statSync(filePath).size;
    setHeader(event, "X-Content-Type-Options", "nosniff");
    setHeader(event, "Content-Type", CONTENT_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream");
    setHeader(event, "Accept-Ranges", "bytes");
    const range = String(getHeader(event, "range") || "").trim();
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (range && !match) {
      setHeader(event, "Content-Range", `bytes */${size}`);
      throw createError({ statusCode: 416, statusMessage: "Range Not Satisfiable" });
    }
    if (match) {
      const requestedStart = match[1] ? Number(match[1]) : null;
      const requestedEnd = match[2] ? Number(match[2]) : null;
      const start = requestedStart === null ? Math.max(size - (requestedEnd || 0), 0) : requestedStart;
      const end = requestedStart === null ? size - 1 : Math.min(requestedEnd != null ? requestedEnd : size - 1, size - 1);
      if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start > end || start >= size) {
        setHeader(event, "Content-Range", `bytes */${size}`);
        throw createError({ statusCode: 416, statusMessage: "Range Not Satisfiable" });
      }
      setResponseStatus(event, 206);
      setHeader(event, "Content-Range", `bytes ${start}-${end}/${size}`);
      setHeader(event, "Content-Length", String(end - start + 1));
      return sendStream(event, fs.createReadStream(filePath, { start, end }));
    }
    setHeader(event, "Content-Length", String(size));
    return sendStream(event, fs.createReadStream(filePath));
  }
  if (resolveUploadObjectStorageConfig()) {
    const range = String(getHeader(event, "range") || "").trim();
    let upstream = null;
    try {
      upstream = await getUploadObjectResponse(slug, range || void 0);
    } catch (error) {
      console.error("[uploads] Object storage read failed:", error);
      throw createError({ statusCode: 502, statusMessage: "Storage Upstream Error" });
    }
    if (upstream) {
      if (upstream.status === 404) {
        await ((_b = upstream.body) == null ? void 0 : _b.cancel().catch(() => {
        }));
        if (!process.env.NUXT_HUB_BLOB) throw notFound();
      } else if (upstream.status === 416) {
        const contentRange = upstream.headers.get("content-range");
        if (contentRange) setHeader(event, "Content-Range", contentRange);
        await ((_c = upstream.body) == null ? void 0 : _c.cancel().catch(() => {
        }));
        throw createError({ statusCode: 416, statusMessage: "Range Not Satisfiable" });
      } else if ((upstream.status === 200 || upstream.status === 206) && upstream.body) {
        setHeader(event, "X-Content-Type-Options", "nosniff");
        setHeader(event, "Content-Type", CONTENT_TYPES[path.extname(slug).toLowerCase()] || "application/octet-stream");
        setHeader(event, "Accept-Ranges", "bytes");
        const contentLength = upstream.headers.get("content-length");
        if (contentLength) setHeader(event, "Content-Length", contentLength);
        const contentRange = upstream.headers.get("content-range");
        if (contentRange) setHeader(event, "Content-Range", contentRange);
        const etag = upstream.headers.get("etag");
        if (etag) setHeader(event, "ETag", etag);
        setHeader(event, "Cache-Control", upstream.headers.get("cache-control") || "public, max-age=31536000, immutable");
        if (upstream.status === 206) setResponseStatus(event, 206);
        return sendStream(event, Readable.fromWeb(upstream.body));
      } else {
        await ((_d = upstream.body) == null ? void 0 : _d.cancel().catch(() => {
        }));
        throw createError({ statusCode: 502, statusMessage: "Storage Upstream Error" });
      }
    }
  }
  return blob.serve(event, `uploads/${slug}`);
});

export { ____slug_ as default };
//# sourceMappingURL=_...slug_.mjs.map
