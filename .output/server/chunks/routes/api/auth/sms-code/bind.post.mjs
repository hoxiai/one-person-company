import { d as defineEventHandler, aU as requireTrustedRequestOrigin, c as getRequestLocale, dC as getExactRequestLocale, an as resolveClientIp, d7 as getHeader, e as createError, aP as getUserSession, eE as requireAuthenticatedMember, ev as isSmsAuthEnabled, ao as checkIpRateLimit, r as readBody, cx as validateCnPhone, cy as getPhoneErrorMessage, b as db, w as users, cA as maskPhone, ar as verifyPassword, dy as isUserStatusArchived, ew as verifySmsOtpCode, cD as isUniqueViolation, er as overwriteSessionUser, aK as emitEvent, eA as ACCOUNT_ARCHIVED_CODE } from '../../../../nitro/nitro.mjs';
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

const bind_post = defineEventHandler(async (event) => {
  var _a;
  requireTrustedRequestOrigin(event);
  const locale = getRequestLocale(event);
  const exactLocale = getExactRequestLocale(event);
  const isZh = locale === "zh";
  const clientIp = resolveClientIp(event);
  const authHeader = String(getHeader(event, "authorization") || "");
  if (((_a = event.context) == null ? void 0 : _a.authenticatedFromToken) || /^Bearer\s+/i.test(authHeader) || getHeader(event, "x-api-key")) {
    throw createError({
      statusCode: 403,
      message: isZh ? "\u4EC5\u652F\u6301\u5728\u7F51\u9875\u767B\u5F55\u72B6\u6001\u4E0B\u7ED1\u5B9A\u6216\u66F4\u6362\u624B\u673A\u53F7\uFF0C\u4E0D\u53EF\u4F7F\u7528 API/\u8BBE\u5907\u4EE4\u724C" : "Phone binding requires an interactive web session"
    });
  }
  const session = await getUserSession(event).catch(() => null);
  if (session == null ? void 0 : session.employee) {
    throw createError({
      statusCode: 403,
      message: isZh ? "\u5B50\u8D26\u53F7\u4E0D\u652F\u6301\u7ED1\u5B9A\u4E3B\u8D26\u53F7\u624B\u673A\u53F7" : "Sub-accounts cannot bind the owner phone number"
    });
  }
  const member = await requireAuthenticatedMember(event);
  if (!await isSmsAuthEnabled()) {
    throw createError({
      statusCode: 503,
      message: isZh ? "\u77ED\u4FE1\u9A8C\u8BC1\u670D\u52A1\u6682\u672A\u5F00\u542F" : "SMS verification service is not enabled"
    });
  }
  const ipLimit = checkIpRateLimit(`sms-bind:ip:${clientIp}`, { max: 20, windowMs: 10 * 6e4 });
  if (!ipLimit.ok) {
    throw createError({
      statusCode: 429,
      message: isZh ? "\u64CD\u4F5C\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5" : "Too many requests. Please try again later."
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
  const currentRows = await db.select({
    id: users.id,
    email: users.email,
    phone: users.phone,
    phoneVerifiedAt: users.phoneVerifiedAt,
    passwordHash: users.passwordHash
  }).from(users).where(eq(users.id, member.id)).limit(1);
  const currentUser = currentRows[0];
  if (!currentUser) {
    throw createError({
      statusCode: 404,
      message: isZh ? "\u8D26\u53F7\u4E0D\u5B58\u5728" : "User not found"
    });
  }
  if (currentUser.phone === normalizedPhone && currentUser.phoneVerifiedAt) {
    return {
      success: true,
      phone: normalizedPhone,
      phoneMasked: maskPhone(normalizedPhone),
      phoneVerified: true,
      phoneVerifiedAt: currentUser.phoneVerifiedAt instanceof Date ? currentUser.phoneVerifiedAt.toISOString() : String(currentUser.phoneVerifiedAt)
    };
  }
  const isRebinding = Boolean(currentUser.phone && currentUser.phone !== normalizedPhone);
  if (isRebinding) {
    if (currentUser.passwordHash) {
      const currentPassword = String((body == null ? void 0 : body.currentPassword) || (body == null ? void 0 : body.password) || "");
      if (!currentPassword) {
        throw createError({
          statusCode: 400,
          message: isZh ? "\u66F4\u6362\u5DF2\u7ED1\u5B9A\u624B\u673A\u53F7\u9700\u8F93\u5165\u5F53\u524D\u767B\u5F55\u5BC6\u7801\u786E\u8BA4" : "Current password is required to change your linked phone number",
          data: { code: "REBIND_PASSWORD_REQUIRED" }
        });
      }
      const passwordOk = await verifyPassword(currentUser.passwordHash, currentPassword);
      if (!passwordOk) {
        throw createError({
          statusCode: 401,
          message: isZh ? "\u5F53\u524D\u767B\u5F55\u5BC6\u7801\u4E0D\u6B63\u786E" : "Incorrect current password",
          data: { code: "REBIND_PASSWORD_INVALID" }
        });
      }
    } else {
      const confirmEmail = String((body == null ? void 0 : body.confirmEmail) || "").trim().toLowerCase();
      const expectedEmail = String(currentUser.email || "").trim().toLowerCase();
      if (!confirmEmail || confirmEmail !== expectedEmail) {
        throw createError({
          statusCode: 400,
          message: isZh ? "\u66F4\u6362\u5DF2\u7ED1\u5B9A\u624B\u673A\u53F7\u9700\u8F93\u5165\u5B8C\u6574\u7684\u5F53\u524D\u7ED1\u5B9A\u90AE\u7BB1\u786E\u8BA4" : "Please enter your exact account email to confirm changing your phone number",
          data: { code: "REBIND_EMAIL_CONFIRM_REQUIRED" }
        });
      }
    }
  }
  const existing = await db.select({ id: users.id, status: users.status }).from(users).where(eq(users.phone, normalizedPhone)).limit(1);
  if (existing[0] && Number(existing[0].id) !== member.id) {
    if (isUserStatusArchived(existing[0].status)) {
      throw createError({
        statusCode: 403,
        statusMessage: ACCOUNT_ARCHIVED_CODE,
        message: isZh ? "\u8BE5\u624B\u673A\u53F7\u5173\u8054\u7684\u8D26\u53F7\u5DF2\u6CE8\u9500\u5C01\u5B58\uFF0C\u4E0D\u53EF\u91CD\u590D\u7ED1\u5B9A" : "This phone number belongs to an archived account and cannot be bound",
        data: { code: ACCOUNT_ARCHIVED_CODE }
      });
    }
    throw createError({
      statusCode: 409,
      message: getPhoneErrorMessage("phone_taken", locale)
    });
  }
  const verifyRes = verifySmsOtpCode(normalizedPhone, "bind", code);
  if (!verifyRes.ok) {
    const message = verifyRes.reason === "too_many_attempts" ? isZh ? "\u9A8C\u8BC1\u7801\u9519\u8BEF\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6" : "Too many invalid attempts. Please request a new code." : verifyRes.reason === "expired" ? isZh ? "\u9A8C\u8BC1\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6" : "Verification code expired. Please request a new one." : isZh ? "\u77ED\u4FE1\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E" : "Invalid SMS verification code";
    throw createError({ statusCode: 400, message });
  }
  const now = /* @__PURE__ */ new Date();
  try {
    await db.update(users).set({
      phone: normalizedPhone,
      phoneVerifiedAt: now
    }).where(eq(users.id, member.id));
  } catch (err) {
    if (isUniqueViolation(err)) {
      throw createError({
        statusCode: 409,
        message: getPhoneErrorMessage("phone_taken", locale)
      });
    }
    throw err;
  }
  if ((session == null ? void 0 : session.user) && Number(session.user.id) === member.id) {
    await overwriteSessionUser(event, session, {
      ...session.user,
      phone: normalizedPhone,
      phoneVerified: true,
      phoneVerifiedAt: now
    }).catch(() => {
    });
  }
  let eventTimeout = null;
  try {
    await Promise.race([
      emitEvent("user.phone_verified", {
        id: member.id,
        userId: member.id,
        email: member.email,
        nickname: member.nickname,
        phone: normalizedPhone,
        rebound: isRebinding,
        ip: clientIp,
        locale: exactLocale
      }, { waitForAsync: true }),
      new Promise((resolve) => {
        eventTimeout = setTimeout(resolve, 8e3);
      })
    ]);
  } catch (eventErr) {
    console.warn(`[SMS Bind] user.phone_verified event failed for #${member.id}:`, eventErr);
  } finally {
    if (eventTimeout) clearTimeout(eventTimeout);
  }
  return {
    success: true,
    phone: normalizedPhone,
    phoneMasked: maskPhone(normalizedPhone),
    phoneVerified: true,
    phoneVerifiedAt: now.toISOString()
  };
});

export { bind_post as default };
//# sourceMappingURL=bind.post.mjs.map
