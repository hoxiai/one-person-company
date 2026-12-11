import { d as defineEventHandler, aY as setHeader, aZ as getUserSession, e as createError, f as getRouterParam, r as readBody, aD as getOrderRefund, s as setAuditMeta, a_ as requestOrderRefund, a$ as rejectOrderRefund, b0 as reconcileRefund, b1 as retryFailedOrderRefund, b2 as approveOrderRefund } from '../../../../../nitro/nitro.mjs';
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

const schema = z.object({
  action: z.enum(["refund", "approve", "reject", "reconcile", "retry"]),
  reason: z.string().trim().min(1).max(500).optional(),
  amount: z.number().finite().positive().optional(),
  confirmSubscriptionImpact: z.boolean().optional()
}).strict();
const refund_post = defineEventHandler(async (event) => {
  var _a;
  setHeader(event, "cache-control", "no-store");
  const session = await getUserSession(event);
  const adminId = Number((_a = session.admin) == null ? void 0 : _a.id);
  if (!adminId) throw createError({ statusCode: 401, message: "Administrator required" });
  const id = getRouterParam(event, "id");
  if (!id) throw createError({ statusCode: 400, message: "Missing order ID" });
  const parsed = schema.safeParse(await readBody(event));
  if (!parsed.success) throw createError({ statusCode: 400, message: "Invalid refund action, amount or reason" });
  const body = parsed.data;
  if (body.amount !== void 0 && !["refund", "approve", "retry"].includes(body.action)) {
    throw createError({ statusCode: 400, message: "Refund amount can only be specified when creating, approving, or retrying a failed refund" });
  }
  const before = await getOrderRefund(id);
  setAuditMeta(event, { summary: `Refund ${body.action} for order ${id}`, details: { action: body.action, refundId: before == null ? void 0 : before.id, beforeStatus: before == null ? void 0 : before.status, amount: body.amount, reason: body.reason, confirmSubscriptionImpact: body.confirmSubscriptionImpact === true } });
  if (body.action === "refund" && !before) await requestOrderRefund(id, body.reason, { adminId }, { amount: body.amount });
  const data = body.action === "reject" ? await rejectOrderRefund(id, adminId, body.reason) : body.action === "reconcile" ? await reconcileRefund(id) : body.action === "retry" ? await retryFailedOrderRefund(id, adminId, body.confirmSubscriptionImpact === true, { amount: body.amount }) : await approveOrderRefund(id, adminId, body.confirmSubscriptionImpact === true, { amount: body.amount });
  setAuditMeta(event, { summary: `Refund ${body.action} for order ${id}`, details: { refundId: data == null ? void 0 : data.id, beforeStatus: before == null ? void 0 : before.status, afterStatus: data == null ? void 0 : data.status, amount: data == null ? void 0 : data.amount, effectsError: data == null ? void 0 : data.effectsError } });
  return { data };
});

export { refund_post as default };
//# sourceMappingURL=refund.post.mjs.map
