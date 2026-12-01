import { d as defineEventHandler, aU as requireTrustedRequestOrigin, c as getRequestLocale, an as resolveClientIp, eF as getSmsProviderConfig, eG as isSmsConfigComplete, e as createError, ao as checkIpRateLimit, r as readBody, cx as validateCnPhone, cy as getPhoneErrorMessage, aq as consumeCaptchaTicket, d7 as getHeader, aP as getUserSession, eE as requireAuthenticatedMember, b as db, w as users, dy as isUserStatusArchived, e3 as isUserStatusActive, e4 as createAccountUnavailableError, eH as issueSmsOtpCode, eI as sendSmsVerificationCode, eJ as rollbackSmsOtpCode, eA as ACCOUNT_ARCHIVED_CODE } from '../../../../nitro/nitro.mjs';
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

const ALLOWED_PURPOSES = /* @__PURE__ */ new Set(["register", "login", "bind"]);
const send_post = defineEventHandler(async (event) => {
  var _a;
  requireTrustedRequestOrigin(event);
  const locale = getRequestLocale(event);
  const isZh = locale === "zh";
  const clientIp = resolveClientIp(event);
  const smsConfig = await getSmsProviderConfig();
  if (!smsConfig.enabled || !isSmsConfigComplete(smsConfig)) {
    throw createError({
      statusCode: 503,
      message: isZh ? "\u77ED\u4FE1\u9A8C\u8BC1\u7801\u670D\u52A1\u6682\u672A\u5F00\u542F" : "SMS verification service is not enabled"
    });
  }
  const ipRate = checkIpRateLimit(`sms-send:ip:${clientIp}`, { max: 15, windowMs: 10 * 6e4 });
  if (!ipRate.ok) {
    throw createError({
      statusCode: 429,
      message: isZh ? "\u9A8C\u8BC1\u7801\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5" : "Too many SMS requests. Please try again later."
    });
  }
  const body = await readBody(event).catch(() => ({}));
  const rawPurpose = String((body == null ? void 0 : body.purpose) || "login").trim();
  if (!ALLOWED_PURPOSES.has(rawPurpose)) {
    throw createError({
      statusCode: 400,
      message: isZh ? "\u4E0D\u652F\u6301\u7684\u9A8C\u8BC1\u7801\u7528\u9014" : "Unsupported SMS verification purpose"
    });
  }
  const phoneCheck = validateCnPhone(body == null ? void 0 : body.phone);
  if (!phoneCheck.valid || !phoneCheck.normalizedPhone) {
    throw createError({
      statusCode: 400,
      message: getPhoneErrorMessage(phoneCheck.errorKey, locale)
    });
  }
  const normalizedPhone = phoneCheck.normalizedPhone;
  const captchaTicket = typeof (body == null ? void 0 : body.captchaTicket) === "string" ? body.captchaTicket.trim() : "";
  if (!captchaTicket) {
    throw createError({
      statusCode: 403,
      message: isZh ? "\u8BF7\u5148\u5B8C\u6210\u6ED1\u52A8\u5B89\u5168\u9A8C\u8BC1" : "Please complete the security captcha first",
      data: { needCaptcha: true }
    });
  }
  if (!consumeCaptchaTicket(captchaTicket, clientIp)) {
    throw createError({
      statusCode: 403,
      message: isZh ? "\u5B89\u5168\u9A8C\u8BC1\u5DF2\u8FC7\u671F\u6216\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u6ED1\u52A8\u9A8C\u8BC1" : "Security captcha expired or invalid. Please retry.",
      data: { needCaptcha: true }
    });
  }
  if (rawPurpose === "bind") {
    const authHeader = String(getHeader(event, "authorization") || "");
    if (((_a = event.context) == null ? void 0 : _a.authenticatedFromToken) || /^Bearer\s+/i.test(authHeader) || getHeader(event, "x-api-key")) {
      throw createError({
        statusCode: 403,
        message: isZh ? "\u4EC5\u652F\u6301\u5728\u7F51\u9875\u767B\u5F55\u72B6\u6001\u4E0B\u7ED1\u5B9A\u624B\u673A\u53F7\uFF0C\u4E0D\u53EF\u4F7F\u7528 API/\u8BBE\u5907\u4EE4\u724C" : "Phone binding requires an interactive web session"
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
    if (member.phone === normalizedPhone && member.phoneVerified) {
      throw createError({
        statusCode: 409,
        message: isZh ? "\u5F53\u524D\u8D26\u53F7\u5DF2\u7ED1\u5B9A\u8BE5\u624B\u673A\u53F7\uFF0C\u65E0\u9700\u91CD\u590D\u9A8C\u8BC1" : "This phone number is already verified on your account"
      });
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
  } else if (rawPurpose === "register") {
    const existing = await db.select({ id: users.id, status: users.status }).from(users).where(eq(users.phone, normalizedPhone)).limit(1);
    if (existing[0]) {
      if (isUserStatusArchived(existing[0].status)) {
        throw createError({
          statusCode: 403,
          statusMessage: ACCOUNT_ARCHIVED_CODE,
          message: isZh ? "\u8BE5\u624B\u673A\u53F7\u5173\u8054\u7684\u8D26\u53F7\u5DF2\u6CE8\u9500\u5C01\u5B58\uFF0C\u4E0D\u53EF\u91CD\u65B0\u6CE8\u518C" : "This phone number belongs to an archived account and cannot be re-registered",
          data: { code: ACCOUNT_ARCHIVED_CODE }
        });
      }
      throw createError({
        statusCode: 409,
        message: isZh ? "\u8BE5\u624B\u673A\u53F7\u5DF2\u6CE8\u518C\uFF0C\u8BF7\u76F4\u63A5\u767B\u5F55" : "This phone number is already registered. Please sign in."
      });
    }
  } else if (rawPurpose === "login") {
    const existing = await db.select({ id: users.id, status: users.status }).from(users).where(eq(users.phone, normalizedPhone)).limit(1);
    if (!existing[0]) {
      throw createError({
        statusCode: 404,
        message: isZh ? "\u8BE5\u624B\u673A\u53F7\u5C1A\u672A\u7ED1\u5B9A\u8D26\u53F7\uFF0C\u8BF7\u5148\u6CE8\u518C\u6216\u4F7F\u7528\u90AE\u7BB1\u767B\u5F55" : "No account is linked to this phone number"
      });
    }
    if (!isUserStatusActive(existing[0].status)) {
      throw createAccountUnavailableError(existing[0].status, locale, 403);
    }
  }
  const issued = issueSmsOtpCode({
    phone: normalizedPhone,
    purpose: rawPurpose,
    ip: clientIp,
    globalDailyLimit: smsConfig.dailyLimit
  });
  if (!issued.ok || !issued.code) {
    if (issued.reason === "cooldown") {
      throw createError({
        statusCode: 429,
        message: isZh ? `\u53D1\u9001\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7 ${issued.cooldownSeconds || 60} \u79D2\u540E\u518D\u8BD5` : `Please wait ${issued.cooldownSeconds || 60}s before requesting another code`,
        data: { cooldownSeconds: issued.cooldownSeconds || 60 }
      });
    }
    if (issued.reason === "phone_daily_limit") {
      throw createError({
        statusCode: 429,
        message: isZh ? "\u8BE5\u624B\u673A\u53F7\u4ECA\u65E5\u9A8C\u8BC1\u7801\u53D1\u9001\u6B21\u6570\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u8BF7\u660E\u65E5\u518D\u8BD5" : "Daily SMS limit reached for this phone number"
      });
    }
    if (issued.reason === "ip_daily_limit") {
      throw createError({
        statusCode: 429,
        message: isZh ? "\u5F53\u524D\u7F51\u7EDC\u4ECA\u65E5\u9A8C\u8BC1\u7801\u53D1\u9001\u6B21\u6570\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5" : "Daily SMS limit reached for your network"
      });
    }
    throw createError({
      statusCode: 429,
      message: isZh ? "\u4ECA\u65E5\u77ED\u4FE1\u53D1\u9001\u989D\u5EA6\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u6216\u4F7F\u7528\u90AE\u7BB1\u9A8C\u8BC1" : "Daily SMS quota reached. Please try email verification instead."
    });
  }
  const sendRes = await sendSmsVerificationCode(normalizedPhone, issued.code);
  if (!sendRes.ok) {
    rollbackSmsOtpCode({ phone: normalizedPhone, purpose: rawPurpose, ip: clientIp });
    console.error(`[SMS] Failed to send ${rawPurpose} code:`, sendRes.code, sendRes.error);
    throw createError({
      statusCode: 502,
      message: isZh ? sendRes.error || "\u77ED\u4FE1\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5" : "Failed to send SMS verification code. Please try again later."
    });
  }
  return {
    success: true,
    cooldownSeconds: issued.cooldownSeconds || 60,
    expiresInSeconds: issued.expiresInSeconds
  };
});

export { send_post as default };
//# sourceMappingURL=send.post.mjs.map
