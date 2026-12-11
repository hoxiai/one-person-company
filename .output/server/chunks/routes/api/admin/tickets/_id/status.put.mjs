import { d as defineEventHandler, f as getRouterParam, r as readBody, J as updateAdminTicketMetadata } from '../../../../../nitro/nitro.mjs';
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

const status_put = defineEventHandler(async (event) => {
  const admin = event.context.admin;
  const idParam = getRouterParam(event, "id");
  const ticketId = Number.parseInt(String(idParam || ""), 10);
  const body = await readBody(event).catch(() => ({}));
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

export { status_put as default };
//# sourceMappingURL=status.put.mjs.map
