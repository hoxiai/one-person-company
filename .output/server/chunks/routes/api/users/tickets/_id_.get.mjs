import { d as defineEventHandler, aZ as getUserSession, e as createError, f as getRouterParam, v as tickets, b as db, g as getQuery, D as fetchTicketMessagesPage, B as ticketUnreadCounts, C as serializeTicketReadState } from '../../../../nitro/nitro.mjs';
import { or, eq, and } from 'drizzle-orm';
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

const _id__get = defineEventHandler(async (event) => {
  const session = await getUserSession(event).catch(() => null);
  const user = session == null ? void 0 : session.user;
  const userId = user == null ? void 0 : user.id;
  const userEmail = (user == null ? void 0 : user.email) ? String(user.email).trim().toLowerCase() : "";
  if (!userId) {
    throw createError({ statusCode: 401, statusMessage: "Unauthorized" });
  }
  const idParam = getRouterParam(event, "id");
  const ticketId = parseInt(idParam, 10);
  if (!ticketId || isNaN(ticketId)) {
    throw createError({ statusCode: 400, statusMessage: "\u65E0\u6548\u7684\u5DE5\u5355 ID" });
  }
  const ownerCondition = userEmail ? or(eq(tickets.userId, userId), eq(tickets.contactEmail, userEmail)) : eq(tickets.userId, userId);
  const [ticket] = await db.select().from(tickets).where(and(eq(tickets.id, ticketId), ownerCondition));
  if (!ticket) {
    throw createError({ statusCode: 404, statusMessage: "\u5DE5\u5355\u4E0D\u5B58\u5728\u6216\u65E0\u6743\u67E5\u770B" });
  }
  const query = getQuery(event);
  const { messages, messagesMeta } = await fetchTicketMessagesPage(ticketId, query);
  const { accessToken: _omit, ...safeTicket } = ticket;
  const unreadCounts = await ticketUnreadCounts([ticketId], "user");
  return {
    code: 200,
    data: {
      ticket: { ...safeTicket, readState: serializeTicketReadState(ticket), unreadCount: unreadCounts.get(ticketId) || 0 },
      messages,
      messagesMeta
    }
  };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
