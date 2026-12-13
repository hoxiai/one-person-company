import { d as defineEventHandler, cN as resolveAdminPushUrls, r as readBody, cJ as submitBaiduPushUrls } from '../../../../nitro/nitro.mjs';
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

const seoBaidu_post = defineEventHandler(async (event) => {
  const { urls, reason } = await resolveAdminPushUrls(event, await readBody(event));
  const result = await submitBaiduPushUrls(event, urls, { reason });
  return {
    code: result.ok ? 0 : 1,
    data: result,
    message: result.message
  };
});

export { seoBaidu_post as default };
//# sourceMappingURL=seo-baidu.post.mjs.map
