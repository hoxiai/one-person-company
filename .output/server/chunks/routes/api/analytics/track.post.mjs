import { d as defineEventHandler, c as getRequestLocale, r as readBody, e as createError, dG as isTrackableVisitorPath, dH as isBotRequest, an as resolveClientIp, ao as checkIpRateLimit, aP as getUserSession, dI as getCookie, dJ as VISITOR_ID_PATTERN, dK as verifyVisitorTicket, dL as trackVisitorEvent, dM as VISITOR_ID_COOKIE, dN as VISITOR_SIG_COOKIE, d0 as getHeader, E as getRequestURL } from '../../../nitro/nitro.mjs';
import 'drizzle-orm';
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

const allowedEvents = /* @__PURE__ */ new Set(["page_view", "product_view"]);
const isCrossOriginBeacon = (event) => {
  var _a;
  try {
    const origin = ((_a = getHeader(event, "origin")) == null ? void 0 : _a.trim()) || "";
    if (!origin) return false;
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = getRequestURL(event).host.toLowerCase();
    return Boolean(originHost && requestHost && originHost !== requestHost);
  } catch {
    return true;
  }
};
const track_post = defineEventHandler(async (event) => {
  var _a, _b, _c, _d, _e;
  const locale = getRequestLocale(event);
  const body = await readBody(event);
  if (!body || typeof body !== "object") {
    throw createError({ statusCode: 400, statusMessage: "Invalid analytics payload" });
  }
  const payload = Object.fromEntries(Object.entries(body));
  const eventName = typeof payload.eventName === "string" ? payload.eventName : "";
  const path = typeof payload.path === "string" ? payload.path : "";
  if (!allowedEvents.has(eventName) || !isTrackableVisitorPath(path)) {
    throw createError({
      statusCode: 400,
      statusMessage: locale === "zh" ? "\u65E0\u6548\u7684\u57CB\u70B9\u4E8B\u4EF6\u6216\u9875\u9762\u8DEF\u5F84" : "Invalid analytics event or page path"
    });
  }
  if (isBotRequest(event) || isCrossOriginBeacon(event)) {
    return { success: false };
  }
  const clientIp = resolveClientIp(event);
  if (clientIp && clientIp !== "unknown" && clientIp !== "127.0.0.1" && clientIp !== "::1") {
    const rate = checkIpRateLimit(`analytics:track:${clientIp}`, { max: 120, windowMs: 6e4 });
    if (!rate.ok) return { success: false };
  }
  const session = await getUserSession(event);
  const sessionUserId = session.user && "id" in session.user ? session.user.id : null;
  const cookieVisitorId = ((_a = getCookie(event, VISITOR_ID_COOKIE)) == null ? void 0 : _a.trim()) || "";
  const cookieVisitorSig = ((_b = getCookie(event, VISITOR_SIG_COOKIE)) == null ? void 0 : _b.trim()) || "";
  if (!sessionUserId) {
    if (!cookieVisitorId || !VISITOR_ID_PATTERN.test(cookieVisitorId)) {
      return { success: false };
    }
    if (cookieVisitorSig && !verifyVisitorTicket(cookieVisitorId, cookieVisitorSig)) {
      return { success: false };
    }
    if (process.env.APAY_REQUIRE_VISITOR_TICKET === "1" && !cookieVisitorSig) {
      return { success: false };
    }
  }
  const hasValidTicket = Boolean(
    cookieVisitorId && cookieVisitorSig && verifyVisitorTicket(cookieVisitorId, cookieVisitorSig)
  );
  const verified = Boolean(sessionUserId) || hasValidTicket && payload.verified === true;
  const success = await trackVisitorEvent(event, {
    visitorId: cookieVisitorId && VISITOR_ID_PATTERN.test(cookieVisitorId) ? cookieVisitorId : void 0,
    eventName,
    verified,
    hasValidTicket,
    productId: typeof payload.productId === "number" && Number.isSafeInteger(payload.productId) && payload.productId > 0 ? payload.productId : null,
    path,
    // Explicit null means no document referrer; the POST's Referer is the current page.
    referrer: typeof payload.referrer === "string" ? payload.referrer : null,
    userId: typeof sessionUserId === "number" ? sessionUserId : null
  }, {
    // 浏览事件攒批写入,见 server/utils/visitorAnalytics.ts。Cloudflare isolate 之间
    // 不共享内存、请求外的定时器也不可靠,保持逐条写入。
    deferred: !(((_c = event.context) == null ? void 0 : _c.cloudflare) || ((_e = (_d = event.context) == null ? void 0 : _d._platform) == null ? void 0 : _e.cloudflare))
  });
  return { success };
});

export { track_post as default };
//# sourceMappingURL=track.post.mjs.map
