import { d as defineEventHandler, at as checkIpRateLimit, as as resolveClientIp, e as createError, r as readBody, b as db, dI as customerPushDevices, dH as pushHash } from '../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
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

const revoke_post = defineEventHandler(async (event) => {
  const rate = checkIpRateLimit(`customer-push:revoke:${resolveClientIp(event)}`, { max: 30, windowMs: 6e4 });
  if (!rate.ok) throw createError({ statusCode: 429, statusMessage: "Too many requests" });
  const body = await readBody(event);
  const secret = body && typeof body === "object" && "revokeToken" in body ? body.revokeToken : "";
  if (typeof secret !== "string" || !/^[a-f0-9]{64}$/.test(secret)) throw createError({ statusCode: 400, statusMessage: "Invalid revocation" });
  await db.delete(customerPushDevices).where(eq(customerPushDevices.revokeHash, pushHash(secret)));
  return { code: 200, data: { removed: true } };
});

export { revoke_post as default };
//# sourceMappingURL=revoke.post.mjs.map
