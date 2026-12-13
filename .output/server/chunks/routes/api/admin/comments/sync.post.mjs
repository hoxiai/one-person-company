import { d as defineEventHandler, r as readBody, e as createError, O as syncExternalComments } from '../../../../nitro/nitro.mjs';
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

const sync_post = defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => null) || {};
  const targetType = String(body.targetType || "post").trim();
  const targetId = String(body.targetId || "").trim();
  const source = String(body.source || "v2ex").trim().toLowerCase();
  const topicIdOrUrl = body.topicIdOrUrl;
  const status = body.status === "pending" ? "pending" : "approved";
  const autoSync = body.autoSync !== false;
  const token = body.token ? String(body.token).trim() : void 0;
  const cookie = body.cookie ? String(body.cookie).trim() : void 0;
  const userAgent = body.userAgent ? String(body.userAgent).trim() : void 0;
  const rawPayload = body.rawPayload ? String(body.rawPayload).trim() : void 0;
  if (!targetId) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "targetId \u4E0D\u80FD\u4E3A\u7A7A\uFF08\u5982\u6587\u7AE0 slug \u6216\u6A21\u578B slug\uFF09"
    });
  }
  if (!topicIdOrUrl && !rawPayload) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "\u8BF7\u63D0\u4F9B\u5916\u90E8\u8BDD\u9898\u94FE\u63A5/ID \u6216\u76F4\u63A5\u7C98\u8D34\u6570\u636E"
    });
  }
  if (source !== "v2ex" && source !== "linuxdo") {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: `\u6682\u4E0D\u652F\u6301\u7684\u6570\u636E\u6E90: ${source}\uFF0C\u5F53\u524D\u652F\u6301 'v2ex' \u4E0E 'linuxdo'`
    });
  }
  try {
    const result = await syncExternalComments({
      source,
      targetType,
      targetId,
      topicIdOrUrl,
      status,
      autoSync,
      token,
      cookie,
      userAgent,
      rawPayload
    });
    const sourceName = source === "linuxdo" ? "LINUX DO" : "V2EX";
    return {
      success: true,
      data: result,
      message: `\u6210\u529F\u6293\u53D6 ${sourceName} \u8BC4\u8BBA ${result.totalFetched} \u6761\uFF0C\u65B0\u589E\u5BFC\u5165 ${result.insertedCount} \u6761\uFF0C\u8DF3\u8FC7\u5DF2\u5B58\u5728 ${result.skippedCount} \u6761`
    };
  } catch (err) {
    const rawCode = Number(err == null ? void 0 : err.statusCode);
    const statusCode = Number.isInteger(rawCode) && rawCode >= 400 && rawCode < 600 ? rawCode : 500;
    const detail = (err == null ? void 0 : err.message) || (err == null ? void 0 : err.statusMessage) || "\u540C\u6B65\u5916\u90E8\u8BC4\u8BBA\u5931\u8D25";
    throw createError({
      statusCode,
      statusMessage: typeof (err == null ? void 0 : err.statusMessage) === "string" && /^[\x20-\x7E]{1,80}$/.test(err.statusMessage) ? err.statusMessage : "External Comment Sync Failed",
      message: detail
    });
  }
});

export { sync_post as default };
//# sourceMappingURL=sync.post.mjs.map
