import { d as defineEventHandler, eh as validateLoginAuthorization, c as getRequestLocale, an as resolveClientIp, ev as isSmsAuthEnabled, e as createError, ao as checkIpRateLimit, r as readBody, cx as validateCnPhone, cy as getPhoneErrorMessage, ew as verifySmsOtpCode, b as db, w as users, e2 as isUserStatusActive, e3 as createAccountUnavailableError, el as issueLoginSession, dS as trackVisitorEvent, em as ensureVisitorId } from '../../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
import 'node:crypto';
import 'node:http2';
import 'node:fs';
import 'zod';
import 'crypto';
import 'node:path';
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
import 'node:fs/promises';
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

const login_post = defineEventHandler(async (event) => {
  await validateLoginAuthorization(event);
  const locale = getRequestLocale(event);
  const isZh = locale === "zh";
  const clientIp = resolveClientIp(event);
  if (!await isSmsAuthEnabled()) {
    throw createError({
      statusCode: 503,
      message: isZh ? "\u77ED\u4FE1\u9A8C\u8BC1\u7801\u767B\u5F55\u6682\u672A\u5F00\u542F" : "SMS login is not enabled"
    });
  }
  const ipLimit = checkIpRateLimit(`sms-login:ip:${clientIp}`, { max: 20, windowMs: 6e4 });
  if (!ipLimit.ok) {
    throw createError({
      statusCode: 429,
      message: isZh ? "\u767B\u5F55\u5C1D\u8BD5\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5" : "Too many login attempts. Please try again later."
    });
  }
  const body = await readBody(event).catch(() => ({}));
  const phoneCheck = validateCnPhone(body == null ? void 0 : body.phone);
  if (!phoneCheck.valid || !phoneCheck.normalizedPhone) {
    throw createError({
      statusCode: 400,
      message: getPhoneErrorMessage(phoneCheck.errorKey, locale)
    });
  }
  const normalizedPhone = phoneCheck.normalizedPhone;
  const code = String((body == null ? void 0 : body.code) || "").trim();
  if (!/^\d{6}$/.test(code)) {
    throw createError({
      statusCode: 400,
      message: isZh ? "\u8BF7\u8F93\u5165 6 \u4F4D\u77ED\u4FE1\u9A8C\u8BC1\u7801" : "Please enter the 6-digit SMS code"
    });
  }
  const verifyRes = verifySmsOtpCode(normalizedPhone, "login", code);
  if (!verifyRes.ok) {
    const message = verifyRes.reason === "too_many_attempts" ? isZh ? "\u9A8C\u8BC1\u7801\u9519\u8BEF\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6" : "Too many invalid attempts. Please request a new code." : verifyRes.reason === "expired" ? isZh ? "\u9A8C\u8BC1\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6" : "Verification code expired. Please request a new one." : isZh ? "\u77ED\u4FE1\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E" : "Invalid SMS verification code";
    throw createError({ statusCode: 401, message });
  }
  const existing = await db.select().from(users).where(eq(users.phone, normalizedPhone)).limit(1);
  const user = existing[0];
  if (!user) {
    throw createError({
      statusCode: 404,
      message: isZh ? "\u8BE5\u624B\u673A\u53F7\u5C1A\u672A\u7ED1\u5B9A\u8D26\u53F7" : "No account is linked to this phone number"
    });
  }
  if (!isUserStatusActive(user.status)) {
    throw createAccountUnavailableError(user.status, locale, 403);
  }
  let phoneVerifiedAt = user.phoneVerifiedAt;
  if (!phoneVerifiedAt) {
    phoneVerifiedAt = /* @__PURE__ */ new Date();
    await db.update(users).set({ phoneVerifiedAt }).where(eq(users.id, user.id));
  }
  const loginResult = await issueLoginSession(event, {
    ...user,
    phone: normalizedPhone,
    phoneVerified: true,
    phoneVerifiedAt
  }, "sms");
  await trackVisitorEvent(event, {
    visitorId: ensureVisitorId(event),
    userId: user.id,
    eventName: "auth",
    eventAction: "login"
  }).catch(() => {
  });
  return {
    success: true,
    ...loginResult,
    user: {
      id: user.id,
      email: user.email,
      username: user.username || null,
      phone: normalizedPhone,
      phoneVerified: true,
      phoneVerifiedAt,
      nickname: user.nickname,
      avatarUrl: user.avatarUrl || null,
      emailVerified: Boolean(user.emailVerifiedAt),
      emailVerifiedAt: user.emailVerifiedAt || null
    }
  };
});

export { login_post as default };
//# sourceMappingURL=login.post.mjs.map
