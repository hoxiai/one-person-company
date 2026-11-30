import { d as defineEventHandler, r as readBody, cC as saveAdminSmsSettings, s as setAuditMeta } from '../../../../nitro/nitro.mjs';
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

const sms_put = defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}));
  const updated = await saveAdminSmsSettings({
    enabled: typeof (body == null ? void 0 : body.enabled) === "boolean" ? body.enabled : void 0,
    accessKeyId: (body == null ? void 0 : body.accessKeyId) !== void 0 ? String(body.accessKeyId) : void 0,
    accessKeySecret: (body == null ? void 0 : body.accessKeySecret) !== void 0 ? String(body.accessKeySecret) : void 0,
    clearAccessKeySecret: Boolean(body == null ? void 0 : body.clearAccessKeySecret),
    signName: (body == null ? void 0 : body.signName) !== void 0 ? String(body.signName) : void 0,
    templateCode: (body == null ? void 0 : body.templateCode) !== void 0 ? String(body.templateCode) : void 0,
    templateParamKey: (body == null ? void 0 : body.templateParamKey) !== void 0 ? String(body.templateParamKey) : void 0,
    regionId: (body == null ? void 0 : body.regionId) !== void 0 ? String(body.regionId) : void 0,
    endpoint: (body == null ? void 0 : body.endpoint) !== void 0 ? String(body.endpoint) : void 0,
    dailyLimit: (body == null ? void 0 : body.dailyLimit) !== void 0 ? Number(body.dailyLimit) : void 0
  });
  setAuditMeta(event, {
    action: "update",
    resource: "sms_settings",
    summary: `Updated Aliyun SMS settings (enabled=${updated.enabled}, configured=${updated.configured})`,
    details: {
      provider: updated.provider,
      enabled: updated.enabled,
      configured: updated.configured,
      signName: updated.signName,
      templateCode: updated.templateCode,
      templateParamKey: updated.templateParamKey,
      regionId: updated.regionId,
      dailyLimit: updated.dailyLimit,
      secretUpdated: Boolean((body == null ? void 0 : body.accessKeySecret) && !String(body.accessKeySecret).includes("****")) || Boolean(body == null ? void 0 : body.clearAccessKeySecret)
    }
  });
  return {
    success: true,
    data: updated
  };
});

export { sms_put as default };
//# sourceMappingURL=sms.put.mjs.map
