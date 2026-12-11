import { d as defineEventHandler, bf as invoiceActor, bg as INVOICE_STATUSES, g as getQuery, e as createError, bh as listInvoiceRequests } from '../../../../nitro/nitro.mjs';
import { z } from 'zod';
import 'drizzle-orm';
import 'node:crypto';
import 'node:http2';
import 'node:fs';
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

const invoices_get = defineEventHandler(async (event) => {
  await invoiceActor(event, true);
  const parsed = z.object({
    status: z.enum(INVOICE_STATUSES).optional(),
    page: z.coerce.number().int().min(1).max(1e5).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(10)
  }).safeParse(getQuery(event));
  if (!parsed.success) throw createError({ statusCode: 400, message: "Invalid invoice list query" });
  return listInvoiceRequests(parsed.data);
});

export { invoices_get as default };
//# sourceMappingURL=invoices.get.mjs.map
