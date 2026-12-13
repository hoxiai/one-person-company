import { d as defineEventHandler, g as getQuery, eD as sendLocalizedRedirect, b as db, dY as userTokens, e6 as EMAIL_VERIFY_TOKEN_NAME, x as users, Q as orders, aZ as getUserSession, ff as setUserSession, fg as normalizeRawLocale, e5 as getExactRequestLocale, aR as emitEvent, as as resolveClientIp } from '../../../nitro/nitro.mjs';
import { eq, and, isNull } from 'drizzle-orm';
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

const verifyEmail_get = defineEventHandler(async (event) => {
  var _a;
  const query = getQuery(event);
  const token = query.token;
  const lang = query.lang || query.locale;
  if (!token) {
    return sendLocalizedRedirect(event, "/auth/login?verified=missing", lang);
  }
  const tokenRows = await db.select().from(userTokens).where(eq(userTokens.token, token)).limit(1);
  const tokenRecord = tokenRows[0];
  if (!tokenRecord || tokenRecord.name !== EMAIL_VERIFY_TOKEN_NAME) {
    return sendLocalizedRedirect(event, "/auth/login?verified=invalid", lang);
  }
  const userList = await db.select().from(users).where(eq(users.id, tokenRecord.userId)).limit(1);
  const user = userList[0];
  if (!user || Number((_a = user.status) != null ? _a : 1) !== 1) {
    return sendLocalizedRedirect(event, "/auth/login?verified=invalid", lang);
  }
  if (user.emailVerifiedAt) {
    return sendLocalizedRedirect(event, "/auth/login?verified=already", lang);
  }
  const now = /* @__PURE__ */ new Date();
  const isRevoked = tokenRecord.revoked === true || tokenRecord.revoked === 1;
  const isExpired = tokenRecord.expiresAt && new Date(tokenRecord.expiresAt) < now;
  if (isRevoked || isExpired) {
    return sendLocalizedRedirect(event, "/auth/login?verified=expired", lang);
  }
  await db.update(users).set({ emailVerifiedAt: now }).where(eq(users.id, user.id));
  await db.update(userTokens).set({ revoked: true, lastUsedAt: now }).where(eq(userTokens.id, tokenRecord.id));
  await db.update(orders).set({ userId: user.id }).where(and(eq(orders.contactEmail, user.email), isNull(orders.userId)));
  const session = await getUserSession(event).catch(() => null);
  if ((session == null ? void 0 : session.user) && Number(session.user.id) === user.id) {
    await setUserSession(event, {
      ...session,
      user: {
        ...session.user,
        emailVerified: true,
        emailVerifiedAt: now
      }
    });
  }
  const exactLocale = normalizeRawLocale(lang) || getExactRequestLocale(event);
  await emitEvent("user.email_verified", {
    id: user.id,
    userId: user.id,
    email: user.email,
    nickname: user.nickname,
    ip: resolveClientIp(event),
    locale: exactLocale
  }).catch((err) => {
    console.warn("[VerifyEmail] user.email_verified event dispatch failed (non-fatal):", err);
  });
  return sendLocalizedRedirect(event, "/auth/login?verified=success", lang);
});

export { verifyEmail_get as default };
//# sourceMappingURL=verify-email.get.mjs.map
