import { d as defineEventHandler, aY as setHeader, f as getRouterParam, e as createError, aD as getOrderRefund, b as db, Q as orders } from '../../../../../nitro/nitro.mjs';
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

const refund_get = defineEventHandler(async (event) => {
  setHeader(event, "cache-control", "no-store");
  const id = getRouterParam(event, "id");
  if (!id) throw createError({ statusCode: 400, message: "Missing order ID" });
  const [data, orderRows] = await Promise.all([
    getOrderRefund(id),
    db.select({ amount: orders.amount, currency: orders.currency }).from(orders).where(eq(orders.id, id)).limit(1)
  ]);
  const order = orderRows[0] ? { amount: Number(orderRows[0].amount), currency: String(orderRows[0].currency) } : null;
  return { data, order };
});

export { refund_get as default };
//# sourceMappingURL=refund.get.mjs.map
