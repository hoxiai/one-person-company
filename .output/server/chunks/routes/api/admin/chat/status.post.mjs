import { d as defineEventHandler, r as readBody, J as updateAdminTicketMetadata } from '../../../../nitro/nitro.mjs';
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

const status_post = defineEventHandler(async (event) => {
  var _a, _b, _c;
  const admin = event.context.admin;
  const body = await readBody(event).catch(() => ({}));
  const ticketId = Math.trunc(Number((_c = (_b = (_a = body == null ? void 0 : body.chatId) != null ? _a : body == null ? void 0 : body.id) != null ? _b : body == null ? void 0 : body.ticketId) != null ? _c : 0));
  const data = await updateAdminTicketMetadata({
    ticketId,
    admin,
    status: body == null ? void 0 : body.status,
    priority: body == null ? void 0 : body.priority
  });
  return {
    code: 200,
    message: "\u66F4\u65B0\u6210\u529F",
    data
  };
});

export { status_post as default };
//# sourceMappingURL=status.post.mjs.map
