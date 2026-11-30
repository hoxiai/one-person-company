import { d as defineEventHandler, b as db, x as settings, r as readBody, s as setAuditMeta, c2 as EMAIL_VERIFY_POLICY_KEY, c3 as invalidateEmailVerifyPolicyCache, c4 as SINGLE_WEB_SESSION_POLICY_KEY, c5 as invalidateSingleWebSessionPolicyCache, bw as invalidatePublicSettingsCache, c6 as runtimeExtensionSettingPrefixes, c7 as runtimeThemeSettingPrefixes, c8 as SMS_PROVIDER_CONFIG_KEY, c9 as runtimeExtensionSettingKeys, ca as runtimeThemeSettingKeys } from '../../../nitro/nitro.mjs';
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

const INTERNAL_RUNTIME_SETTING_PREFIXES = [
  "scheduler_state.",
  "extension_migration:",
  "extension_migration_failure:",
  "extension_migration_lock:",
  "extension_migrations:",
  ...runtimeExtensionSettingPrefixes || [],
  ...runtimeThemeSettingPrefixes || []
];
const INTERNAL_RUNTIME_SETTING_KEYS = /* @__PURE__ */ new Set([
  "enabled_extensions",
  SMS_PROVIDER_CONFIG_KEY,
  ...runtimeExtensionSettingKeys || [],
  ...runtimeThemeSettingKeys || []
]);
const isInternalRuntimeSettingKey = (key) => {
  if (INTERNAL_RUNTIME_SETTING_KEYS.has(key)) return true;
  return INTERNAL_RUNTIME_SETTING_PREFIXES.some((prefix) => key.startsWith(prefix));
};
const index = defineEventHandler(async (event) => {
  var _a;
  if (event.method === "GET") {
    const rows = await db.select().from(settings);
    return rows.filter((row) => !isInternalRuntimeSettingKey(row.key));
  }
  if (event.method === "POST") {
    const body = await readBody(event);
    const changes = {};
    for (const [key, value] of Object.entries(body || {})) {
      if (isInternalRuntimeSettingKey(key)) continue;
      const existing = await db.select().from(settings).where(eq(settings.key, key)).limit(1);
      if (existing.length) {
        await db.update(settings).set({ value: String(value) }).where(eq(settings.key, key));
      } else {
        await db.insert(settings).values({ key, value: String(value) });
      }
      const before = existing.length ? (_a = existing[0].value) != null ? _a : null : null;
      if (before !== String(value)) {
        changes[key] = { before, after: String(value) };
      }
    }
    if (EMAIL_VERIFY_POLICY_KEY in body) {
      invalidateEmailVerifyPolicyCache();
    }
    if (SINGLE_WEB_SESSION_POLICY_KEY in body) {
      invalidateSingleWebSessionPolicyCache();
    }
    invalidatePublicSettingsCache();
    setAuditMeta(event, {
      action: "update",
      resource: "settings",
      summary: `Updated ${Object.keys(changes).length} setting(s)`,
      details: { changed: changes }
    });
    return { success: true };
  }
});

export { index as default, isInternalRuntimeSettingKey };
//# sourceMappingURL=index5.mjs.map
