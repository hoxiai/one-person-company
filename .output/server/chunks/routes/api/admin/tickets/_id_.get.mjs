import { d as defineEventHandler, f as getRouterParam, e as createError, b as db, w as ticketReadColumns, v as tickets, x as users, g as getQuery, dl as parseTicketMessagePageQuery, D as fetchTicketMessagesPage, dm as userWallets, Q as orders, dn as fromScaled, B as ticketUnreadCounts, dp as getWalletBackend, C as serializeTicketReadState } from '../../../../nitro/nitro.mjs';
import { eq, sql, desc } from 'drizzle-orm';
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
  const idParam = getRouterParam(event, "id");
  const ticketId = parseInt(idParam, 10);
  if (!ticketId || isNaN(ticketId)) {
    throw createError({ statusCode: 400, statusMessage: "\u65E0\u6548\u7684\u5DE5\u5355 ID" });
  }
  const [ticket] = await db.select({
    id: tickets.id,
    ticketNo: tickets.ticketNo,
    userId: tickets.userId,
    visitorId: tickets.visitorId,
    contactName: tickets.contactName,
    contactEmail: tickets.contactEmail,
    contactInfo: tickets.contactInfo,
    userEmail: users.email,
    userNickname: users.nickname,
    category: tickets.category,
    title: tickets.title,
    status: tickets.status,
    priority: tickets.priority,
    context: tickets.context,
    lastRepliedAt: tickets.lastRepliedAt,
    lastRepliedBy: tickets.lastRepliedBy,
    createdAt: tickets.createdAt,
    updatedAt: tickets.updatedAt,
    ...ticketReadColumns
  }).from(tickets).leftJoin(users, eq(tickets.userId, users.id)).where(eq(tickets.id, ticketId));
  if (!ticket) {
    throw createError({ statusCode: 404, statusMessage: "\u5DE5\u5355\u4E0D\u5B58\u5728" });
  }
  const query = getQuery(event);
  const pageQuery = parseTicketMessagePageQuery(query);
  const orderLookupEmail = ticket.userEmail || ticket.contactEmail || "";
  const skipSidebarData = pageQuery.messagesOnly;
  const [messagePage, walletRows, recentOrders] = await Promise.all([
    fetchTicketMessagesPage(ticketId, query),
    !skipSidebarData && ticket.userId ? db.select({
      userId: userWallets.userId,
      cashBalance: sql`coalesce(sum(${userWallets.cashBalance}), 0)`,
      grantBalance: sql`coalesce(sum(${userWallets.grantBalance}), 0)`,
      subBalance: sql`coalesce(sum(${userWallets.subBalance}), 0)`,
      pointsBalance: sql`coalesce(sum(${userWallets.pointsBalance}), 0)`,
      tierLevel: sql`coalesce(max(${userWallets.tierLevel}), 0)`,
      subExpiresAt: sql`max(${userWallets.subExpiresAt})`
    }).from(userWallets).where(eq(userWallets.userId, ticket.userId)).groupBy(userWallets.userId).limit(1) : Promise.resolve([]),
    !skipSidebarData && orderLookupEmail ? db.select({
      id: orders.id,
      amount: orders.amount,
      currency: orders.currency,
      payStatus: orders.payStatus,
      payMethod: orders.payMethod,
      createdAt: orders.createdAt
    }).from(orders).where(eq(orders.contactEmail, orderLookupEmail)).orderBy(desc(orders.createdAt)).limit(3) : Promise.resolve([])
  ]);
  const walletRow = walletRows[0];
  const userFinance = walletRow ? {
    cashBalance: fromScaled(walletRow.cashBalance),
    grantBalance: fromScaled(walletRow.grantBalance),
    subBalance: fromScaled(walletRow.subBalance),
    pointsBalance: fromScaled(walletRow.pointsBalance),
    tierLevel: walletRow.tierLevel,
    subExpiresAt: walletRow.subExpiresAt
  } : null;
  const unreadCounts = await ticketUnreadCounts([ticketId], "admin");
  return {
    code: 200,
    data: {
      ticket: { ...ticket, readState: serializeTicketReadState(ticket), unreadCount: unreadCounts.get(ticketId) || 0 },
      messages: messagePage.messages,
      messagesMeta: messagePage.messagesMeta,
      ...skipSidebarData ? {} : {
        userFinance,
        recentOrders,
        // 钱包归属：外部钱包站点补偿只能发充值余额（后台据此限定补偿类型）
        walletBackend: getWalletBackend()
      }
    }
  };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
