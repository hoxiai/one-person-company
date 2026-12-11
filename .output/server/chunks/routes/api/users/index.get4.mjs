import { d as defineEventHandler, aZ as getUserSession, e as createError, g as getQuery, v as tickets, u as parseTicketStatusFilter, b as db, B as ticketUnreadCounts, C as serializeTicketReadState } from '../../../nitro/nitro.mjs';
import { or, eq, inArray, and, count, desc } from 'drizzle-orm';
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

const index_get = defineEventHandler(async (event) => {
  var _a;
  const session = await getUserSession(event).catch(() => null);
  const user = session == null ? void 0 : session.user;
  const userId = user == null ? void 0 : user.id;
  const userEmail = (user == null ? void 0 : user.email) ? String(user.email).trim().toLowerCase() : "";
  if (!userId) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }
  const query = getQuery(event);
  const page = Math.max(parseInt(query.page) || 1, 1);
  const pageSize = Math.min(Math.max(parseInt(query.pageSize) || 15, 1), 50);
  const offset = (page - 1) * pageSize;
  const status = typeof query.status === "string" && query.status.trim() ? query.status.trim() : "";
  const category = typeof query.category === "string" && query.category.trim() ? query.category.trim() : "";
  const ownerCondition = userEmail ? or(eq(tickets.userId, userId), eq(tickets.contactEmail, userEmail)) : eq(tickets.userId, userId);
  const conditions = [ownerCondition];
  if (status) {
    const parsedStatuses = parseTicketStatusFilter(status);
    if (parsedStatuses.length === 1) {
      conditions.push(eq(tickets.status, parsedStatuses[0]));
    } else if (parsedStatuses.length > 1) {
      conditions.push(inArray(tickets.status, parsedStatuses));
    } else {
      conditions.push(eq(tickets.status, status));
    }
  }
  if (category) {
    conditions.push(eq(tickets.category, category));
  }
  const whereClause = and(...conditions);
  const [totalResult, list] = await Promise.all([
    db.select({ total: count() }).from(tickets).where(whereClause),
    db.select().from(tickets).where(whereClause).orderBy(desc(tickets.lastRepliedAt)).limit(pageSize).offset(offset)
  ]);
  const total = Number(((_a = totalResult[0]) == null ? void 0 : _a.total) || 0);
  const unreadCounts = await ticketUnreadCounts(list.map((item) => item.id), "user");
  const safeList = list.map(({ accessToken: _omit, ...item }) => ({
    ...item,
    readState: serializeTicketReadState(item),
    unreadCount: unreadCounts.get(item.id) || 0
  }));
  return {
    code: 200,
    data: safeList,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize)
    }
  };
});

export { index_get as default };
//# sourceMappingURL=index.get4.mjs.map
