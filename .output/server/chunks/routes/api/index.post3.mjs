import { d as defineEventHandler, c as getRequestLocale, dy as getHeader, gJ as resolveExpectedReleaseKey, c3 as isValidAppKey, e as createError, gK as matchesReleasePublishKey, r as readBody, gL as REGISTER_SITE_DEPLOYMENT_ACTION, bS as normalizeAppKey, bT as normalizeReleaseChannel, c4 as normalizeReleaseVersion, c5 as isValidSemVer, gM as parseSiteReleaseDeployment, gN as parseSiteReleaseIdentity, gO as normalizeReleaseLocales, gP as inspectSiteReleaseRegistration, c6 as versionToCode, bU as saveCustomReleaseApp, c7 as upsertReleaseRecord, ay as recordOperationFromEvent } from '../../nitro/nitro.mjs';
import 'drizzle-orm';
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

const releasePublishHandler = defineEventHandler(async (event) => {
  var _a, _b, _c, _d;
  const locale = getRequestLocale(event);
  const authHeader = getHeader(event, "authorization") || "";
  const xReleaseKey = getHeader(event, "x-release-key") || getHeader(event, "x-api-key") || "";
  const providedKey = (authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "") || xReleaseKey.trim();
  const regularKey = resolveExpectedReleaseKey();
  const websiteKey = String(process.env.APAY_SITE_RELEASE_KEY || "").trim();
  const websiteApp = String(process.env.APAY_SITE_RELEASE_APP_KEY || "").trim();
  if (!regularKey && (!websiteKey || !isValidAppKey(websiteApp))) {
    throw createError({ statusCode: 500, statusMessage: locale === "zh" ? "\u670D\u52A1\u7AEF\u672A\u914D\u7F6E\u53D1\u7248\u51ED\u636E" : "Server is missing release credentials" });
  }
  const regularAuth = matchesReleasePublishKey(providedKey, regularKey);
  const websiteAuth = isValidAppKey(websiteApp) && websiteKey !== regularKey && matchesReleasePublishKey(providedKey, websiteKey);
  if (!regularAuth && !websiteAuth) {
    throw createError({
      statusCode: 401,
      statusMessage: locale === "zh" ? "\u672A\u6388\u6743\uFF1A\u53D1\u7248\u51ED\u636E\u65E0\u6548\u6216\u7F3A\u5931" : "Unauthorized: invalid or missing release credentials"
    });
  }
  const body = await readBody(event) || {};
  if (body.action && body.action !== "publish" && body.action !== REGISTER_SITE_DEPLOYMENT_ACTION) {
    throw createError({
      statusCode: 400,
      message: locale === "zh" ? "\u7BA1\u7406\u52A8\u4F5C\u5DF2\u7EDF\u4E00\u6536\u655B\u81F3 /api/admin/releases \u63A5\u53E3" : "Management actions must be sent to /api/admin/releases"
    });
  }
  const rawAppKey = String(body.appKey || body.app || "default").trim().toLowerCase();
  if (!isValidAppKey(rawAppKey)) {
    throw createError({
      statusCode: 400,
      message: "Invalid appKey: must start with alphanumeric and contain only lowercase letters, digits, dots, underscores, or hyphens"
    });
  }
  const appKey = normalizeAppKey(rawAppKey);
  const channel = normalizeReleaseChannel(body.channel);
  const version = normalizeReleaseVersion(body.version);
  if (!isValidSemVer(version)) {
    throw createError({
      statusCode: 400,
      message: `Invalid SemVer version "${body.version}": expected X.Y.Z`
    });
  }
  const deploymentAction = body.action === REGISTER_SITE_DEPLOYMENT_ACTION;
  if (deploymentAction ? !websiteAuth || appKey !== websiteApp || body.channel !== "stable" : !regularAuth) {
    throw createError({ statusCode: 403, message: "Release key is not authorized for this app, channel or action" });
  }
  const deployment = deploymentAction ? parseSiteReleaseDeployment(body.siteDeployment) : null;
  const preflight = deploymentAction && body.dryRun === true && body.siteArtifact !== void 0;
  const siteIdentity = preflight ? parseSiteReleaseIdentity(body.siteArtifact) : deployment;
  const siteLocales = deploymentAction ? normalizeReleaseLocales(body.locales) : null;
  if (deploymentAction && (!siteIdentity || !Object.keys(siteLocales || {}).length)) {
    throw createError({ statusCode: 400, message: "Website release requires a deployment receipt and localized notes" });
  }
  if (body.dryRun) {
    const registration = siteIdentity ? await inspectSiteReleaseRegistration(appKey, channel, version, siteIdentity) ? "existing" : "new" : void 0;
    return {
      code: 0,
      dryRun: true,
      message: locale === "zh" ? "\u6F14\u7EC3\u6A21\u5F0F\u6821\u9A8C\u901A\u8FC7\uFF0C\u672A\u5199\u5165\u6570\u636E\u5E93" : "Dry-run validation passed without writing to database",
      data: {
        appKey,
        channel,
        version,
        versionCode: versionToCode(version),
        ...registration ? { registration } : {}
      }
    };
  }
  const appName = typeof body.appName === "string" ? body.appName.trim() : "";
  const metaData = {
    ...body.metaData && typeof body.metaData === "object" ? body.metaData : {},
    ...appName ? { appName } : {}
  };
  if (appName && !deploymentAction) {
    try {
      await saveCustomReleaseApp({
        appKey,
        name: appName,
        nameZh: appName,
        defaultChannel: channel
      });
    } catch {
    }
  }
  const res = await upsertReleaseRecord({
    appKey,
    channel,
    version,
    versionCode: body.versionCode,
    tagName: body.tagName || body.tag_name,
    name: body.name,
    title: body.title,
    summary: body.summary,
    body: body.body,
    items: body.items,
    commit: (_a = deployment == null ? void 0 : deployment.siteBuildCommit) != null ? _a : body.commit,
    htmlUrl: body.htmlUrl || body.html_url,
    highlights: body.highlights,
    locales: siteLocales != null ? siteLocales : body.locales,
    assets: deployment ? [] : body.assets,
    mandatory: deployment ? false : body.mandatory,
    minUpgradeVersion: deployment ? null : body.minUpgradeVersion,
    isActive: deployment ? true : body.isActive,
    releasedAt: body.releasedAt,
    withdrawnAt: deployment ? void 0 : (_b = body.withdrawnAt) != null ? _b : body.withdrawn_at,
    metaData: Object.keys(metaData).length > 0 ? metaData : null,
    strictImmutableAssets: Boolean(body.strictImmutableAssets)
  }, void 0, deployment != null ? deployment : void 0);
  await recordOperationFromEvent(event, {
    actorType: "admin",
    actorName: deployment ? "apay:site-release-key" : "apay:release-key",
    action: res.isNew ? "publish" : "update",
    resource: "releases",
    resourceId: (_c = res.release.id) != null ? _c : `${appKey}:${channel}:${version}`,
    summary: `${res.isNew ? "Published" : "Updated"} ${appKey} v${version} (${channel})`,
    details: {
      appKey,
      channel,
      version,
      isNew: res.isNew,
      assetsCount: ((_d = res.release.assets) == null ? void 0 : _d.length) || 0
    }
  });
  return {
    code: 0,
    message: res.isNew ? locale === "zh" ? "\u65B0\u7248\u672C\u53D1\u5E03\u6210\u529F" : "Release published successfully" : locale === "zh" ? "\u7248\u672C\u8BB0\u5F55\u5DF2\u66F4\u65B0" : "Release updated successfully",
    data: res.release,
    isNew: res.isNew
  };
});

export { releasePublishHandler as default };
//# sourceMappingURL=index.post3.mjs.map
