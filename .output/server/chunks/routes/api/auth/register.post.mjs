import { d as defineEventHandler, ei as validateLoginAuthorization, aU as requireTrustedRequestOrigin, c as getRequestLocale, dC as getExactRequestLocale, an as resolveClientIp, ao as checkIpRateLimit, e as createError, r as readBody, es as mergePromoTracking, et as capturePromoTracking, eu as readPromoTracking, dx as PASSWORD_MIN_LENGTH, dz as validateEmail, e1 as validateUsername, e2 as getUsernameErrorMessage, ev as isSmsAuthEnabled, cx as validateCnPhone, cy as getPhoneErrorMessage, b as db, w as users, dy as isUserStatusArchived, ew as verifySmsOtpCode, l as hashPassword, cD as isUniqueViolation, aV as ensurePromoMember, ex as bindInviteRelation, ey as requestPromoAgentJoin, aK as emitEvent, ez as promoAgentRelations, W as promoInviteRelations, bk as promoMembers, em as issueLoginSession, dT as trackVisitorEvent, en as ensureVisitorId, dt as userTokens, dD as EMAIL_VERIFY_TOKEN_NAME, ak as getLocalizedSettingValue, F as sendEmail, eA as ACCOUNT_ARCHIVED_CODE } from '../../../nitro/nitro.mjs';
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

const register_post = defineEventHandler(async (event) => {
  await validateLoginAuthorization(event);
  const siteUrl = requireTrustedRequestOrigin(event);
  const locale = getRequestLocale(event);
  const exactLocale = getExactRequestLocale(event);
  const messages = locale === "zh" ? {
    tooManyRequests: "\u6CE8\u518C\u8BF7\u6C42\u8FC7\u4E8E\u9891\u7E41\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5",
    emailPasswordRequired: "\u90AE\u7BB1\u548C\u5BC6\u7801\u4E0D\u80FD\u4E3A\u7A7A",
    passwordTooShort: `\u5BC6\u7801\u957F\u5EA6\u4E0D\u80FD\u5C11\u4E8E ${PASSWORD_MIN_LENGTH} \u4F4D`,
    invalidEmail: "\u8BF7\u8F93\u5165\u6709\u6548\u7684\u7535\u5B50\u90AE\u7BB1\u5730\u5740",
    disposableEmail: "\u7CFB\u7EDF\u4E0D\u652F\u6301\u4E34\u65F6/\u4E00\u6B21\u6027\u90AE\u7BB1\u6CE8\u518C\uFF0C\u8BF7\u4F7F\u7528\u5E38\u7528\u90AE\u7BB1",
    userExists: "\u8BE5\u90AE\u7BB1\u5DF2\u88AB\u6CE8\u518C"
  } : {
    tooManyRequests: "Too many registration attempts. Please try again later.",
    emailPasswordRequired: "Email and password are required",
    passwordTooShort: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
    invalidEmail: "Please enter a valid email address",
    disposableEmail: "Disposable email addresses are not supported. Please use a standard email.",
    userExists: "User with this email already exists"
  };
  const clientIp = resolveClientIp(event);
  const rateLimit = checkIpRateLimit(`register:${clientIp}`, { max: 10, windowMs: 15 * 60 * 1e3 });
  if (!rateLimit.ok) {
    throw createError({
      statusCode: 429,
      message: messages.tooManyRequests
    });
  }
  const body = await readBody(event);
  const { email: rawEmail, password, nickname, username: rawUsername, phone: rawPhone, smsCode: rawSmsCode, inviteCode } = body;
  const promoTracking = mergePromoTracking(
    readPromoTracking(event),
    await capturePromoTracking(event)
  );
  if (!rawEmail || !password) {
    throw createError({
      statusCode: 400,
      message: messages.emailPasswordRequired
    });
  }
  if (typeof password !== "string" || password.length < PASSWORD_MIN_LENGTH) {
    throw createError({
      statusCode: 400,
      message: messages.passwordTooShort
    });
  }
  const emailValidation = validateEmail(rawEmail);
  if (!emailValidation.valid) {
    const errorMsg = emailValidation.errorKey === "email_disposable_rejected" ? messages.disposableEmail : messages.invalidEmail;
    throw createError({
      statusCode: 400,
      message: errorMsg
    });
  }
  const email = emailValidation.normalizedEmail;
  let normalizedUsername = null;
  if (rawUsername !== void 0 && rawUsername !== null && String(rawUsername).trim() !== "") {
    const usernameValidation = validateUsername(String(rawUsername));
    if (!usernameValidation.valid || !usernameValidation.normalizedUsername) {
      throw createError({
        statusCode: 400,
        message: getUsernameErrorMessage(usernameValidation.errorKey, locale)
      });
    }
    normalizedUsername = usernameValidation.normalizedUsername;
  }
  let normalizedPhone = null;
  let phoneVerifiedAt = null;
  const hasPhoneInput = rawPhone !== void 0 && rawPhone !== null && String(rawPhone).trim() !== "";
  const hasSmsCodeInput = rawSmsCode !== void 0 && rawSmsCode !== null && String(rawSmsCode).trim() !== "";
  if (hasPhoneInput || hasSmsCodeInput) {
    if (!await isSmsAuthEnabled()) {
      throw createError({
        statusCode: 503,
        message: locale === "zh" ? "\u77ED\u4FE1\u9A8C\u8BC1\u670D\u52A1\u6682\u672A\u5F00\u542F" : "SMS verification service is not enabled"
      });
    }
    const phoneCheck = validateCnPhone(rawPhone);
    if (!phoneCheck.valid || !phoneCheck.normalizedPhone) {
      throw createError({
        statusCode: 400,
        message: getPhoneErrorMessage(phoneCheck.errorKey, locale)
      });
    }
    const cleanSmsCode = String(rawSmsCode || "").trim();
    if (!/^\d{6}$/.test(cleanSmsCode)) {
      throw createError({
        statusCode: 400,
        message: locale === "zh" ? "\u8BF7\u8F93\u5165 6 \u4F4D\u77ED\u4FE1\u9A8C\u8BC1\u7801" : "Please enter the 6-digit SMS code"
      });
    }
    normalizedPhone = phoneCheck.normalizedPhone;
  }
  const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (existingUser.length > 0) {
    if (isUserStatusArchived(existingUser[0].status)) {
      throw createError({
        statusCode: 403,
        statusMessage: ACCOUNT_ARCHIVED_CODE,
        message: locale === "zh" ? "\u8BE5\u90AE\u7BB1\u5173\u8054\u7684\u8D26\u53F7\u5DF2\u6CE8\u9500\u5C01\u5B58\uFF0C\u4E0D\u53EF\u91CD\u65B0\u6CE8\u518C" : "This email belongs to a permanently archived account and cannot be re-registered",
        data: { code: ACCOUNT_ARCHIVED_CODE }
      });
    }
    throw createError({
      statusCode: 409,
      message: messages.userExists
    });
  }
  if (normalizedUsername) {
    const existingByUsername = await db.select({ id: users.id }).from(users).where(eq(users.username, normalizedUsername)).limit(1);
    if (existingByUsername.length > 0) {
      throw createError({
        statusCode: 409,
        message: getUsernameErrorMessage("username_taken", locale)
      });
    }
  }
  if (normalizedPhone) {
    const existingByPhone = await db.select({ id: users.id, status: users.status }).from(users).where(eq(users.phone, normalizedPhone)).limit(1);
    if (existingByPhone[0]) {
      if (isUserStatusArchived(existingByPhone[0].status)) {
        throw createError({
          statusCode: 403,
          statusMessage: ACCOUNT_ARCHIVED_CODE,
          message: locale === "zh" ? "\u8BE5\u624B\u673A\u53F7\u5173\u8054\u7684\u8D26\u53F7\u5DF2\u6CE8\u9500\u5C01\u5B58\uFF0C\u4E0D\u53EF\u91CD\u65B0\u6CE8\u518C" : "This phone number belongs to a permanently archived account and cannot be re-registered",
          data: { code: ACCOUNT_ARCHIVED_CODE }
        });
      }
      throw createError({
        statusCode: 409,
        message: getPhoneErrorMessage("phone_taken", locale)
      });
    }
    const smsVerify = verifySmsOtpCode(normalizedPhone, "register", String(rawSmsCode || "").trim());
    if (!smsVerify.ok) {
      const smsErrMsg = smsVerify.reason === "too_many_attempts" ? locale === "zh" ? "\u77ED\u4FE1\u9A8C\u8BC1\u7801\u9519\u8BEF\u6B21\u6570\u8FC7\u591A\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6" : "Too many invalid SMS attempts. Please request a new code." : smsVerify.reason === "expired" ? locale === "zh" ? "\u77ED\u4FE1\u9A8C\u8BC1\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u83B7\u53D6" : "SMS verification code expired. Please request a new one." : locale === "zh" ? "\u77ED\u4FE1\u9A8C\u8BC1\u7801\u4E0D\u6B63\u786E" : "Invalid SMS verification code";
      throw createError({ statusCode: 400, message: smsErrMsg });
    }
    phoneVerifiedAt = /* @__PURE__ */ new Date();
  }
  const passwordHash = await hashPassword(password);
  let newUser;
  try {
    newUser = await db.insert(users).values({
      email,
      username: normalizedUsername,
      phone: normalizedPhone,
      phoneVerifiedAt,
      passwordHash,
      nickname: nickname || normalizedUsername || email.split("@")[0]
    }).returning();
  } catch (insertErr) {
    if (isUniqueViolation(insertErr)) {
      if (normalizedUsername) {
        const takenByUsername = await db.select({ id: users.id }).from(users).where(eq(users.username, normalizedUsername)).limit(1);
        if (takenByUsername.length > 0) {
          throw createError({
            statusCode: 409,
            message: getUsernameErrorMessage("username_taken", locale)
          });
        }
      }
      if (normalizedPhone) {
        const takenByPhone = await db.select({ id: users.id }).from(users).where(eq(users.phone, normalizedPhone)).limit(1);
        if (takenByPhone.length > 0) {
          throw createError({
            statusCode: 409,
            message: getPhoneErrorMessage("phone_taken", locale)
          });
        }
      }
      throw createError({
        statusCode: 409,
        message: messages.userExists
      });
    }
    throw insertErr;
  }
  const user = newUser[0];
  if (!user) {
    throw createError({
      statusCode: 500,
      message: locale === "zh" ? "\u521B\u5EFA\u8D26\u53F7\u5931\u8D25" : "Failed to create account"
    });
  }
  await ensurePromoMember(user.id);
  const resolvedInviteCode = String(inviteCode || promoTracking.inviteCode || promoTracking.promoCode || "").trim();
  if (resolvedInviteCode) {
    await bindInviteRelation({
      inviteeUserId: user.id,
      inviteCode: resolvedInviteCode,
      source: "register"
    });
  }
  if (promoTracking.agentCode) {
    await requestPromoAgentJoin({
      userId: user.id,
      agentCode: promoTracking.agentCode});
  }
  try {
    await emitEvent("user.registered", {
      id: user.id,
      userId: user.id,
      email: user.email,
      nickname: user.nickname,
      phone: user.phone || null,
      phoneVerified: Boolean(user.phoneVerifiedAt),
      inviteCode,
      ip: clientIp,
      locale: exactLocale
    });
  } catch (err) {
    console.error("[Register] user.registered sync rule failed, rolling back user:", err);
    try {
      await db.delete(promoAgentRelations).where(eq(promoAgentRelations.agentUserId, user.id));
      await db.delete(promoInviteRelations).where(eq(promoInviteRelations.inviteeUserId, user.id));
      await db.delete(promoMembers).where(eq(promoMembers.userId, user.id));
      await db.delete(users).where(eq(users.id, user.id));
    } catch (cleanupErr) {
      console.error("[Register] Failed to rollback user after sync rule failure:", cleanupErr);
    }
    throw createError({
      statusCode: err.statusCode || 422,
      statusMessage: err.statusMessage || err.message || "\u6CE8\u518C\u524D\u7F6E\u89C4\u5219\u6821\u9A8C\u5931\u8D25\uFF0C\u64CD\u4F5C\u5DF2\u7EC8\u6B62"
    });
  }
  const loginResult = await issueLoginSession(event, user, "register");
  await trackVisitorEvent(event, {
    visitorId: ensureVisitorId(event),
    userId: user.id,
    eventName: "auth",
    eventAction: "register"
  });
  const verifyToken = crypto.randomUUID();
  const verifyExpiresAt = Math.floor(Date.now() / 1e3) + 86400;
  await db.insert(userTokens).values({
    userId: user.id,
    token: verifyToken,
    name: EMAIL_VERIFY_TOKEN_NAME,
    expiresAt: new Date(verifyExpiresAt * 1e3)
  });
  const verifyLink = `${siteUrl}/api/auth/verify-email?token=${verifyToken}&lang=${exactLocale}`;
  const siteName = await getLocalizedSettingValue("site_name", locale, "APay");
  const emailPromise = sendEmail({
    to: user.email,
    templateCode: "verify_email",
    locale,
    variables: {
      nickname: user.nickname || user.email.split("@")[0] || user.email,
      site_name: siteName,
      site_url: siteUrl,
      verify_link: verifyLink
    }
  }).catch((err) => console.error("[Register] Failed to send verification email:", err));
  if (typeof (event == null ? void 0 : event.waitUntil) === "function") {
    event.waitUntil(emailPromise);
  }
  return {
    success: true,
    ...loginResult,
    user: {
      id: user.id,
      email: user.email,
      username: user.username || null,
      phone: user.phone || null,
      nickname: user.nickname,
      emailVerified: false,
      emailVerifiedAt: null,
      phoneVerified: Boolean(user.phoneVerifiedAt),
      phoneVerifiedAt: user.phoneVerifiedAt || null
    }
  };
});

export { register_post as default };
//# sourceMappingURL=register.post.mjs.map
