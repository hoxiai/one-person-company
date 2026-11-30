import { d as defineEventHandler, c as getRequestLocale, r as readBody, cx as validateCnPhone, e as createError, cy as getPhoneErrorMessage, cz as sendTestSms, cA as maskPhone } from '../../../../nitro/nitro.mjs';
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

const smsTest_post = defineEventHandler(async (event) => {
  const locale = getRequestLocale(event);
  const body = await readBody(event).catch(() => ({}));
  const phoneCheck = validateCnPhone(body == null ? void 0 : body.phone);
  if (!phoneCheck.valid || !phoneCheck.normalizedPhone) {
    throw createError({
      statusCode: 400,
      message: getPhoneErrorMessage(phoneCheck.errorKey, locale)
    });
  }
  const result = await sendTestSms(phoneCheck.normalizedPhone, {
    accessKeyId: (body == null ? void 0 : body.accessKeyId) !== void 0 ? String(body.accessKeyId) : void 0,
    accessKeySecret: (body == null ? void 0 : body.accessKeySecret) !== void 0 ? String(body.accessKeySecret) : void 0,
    signName: (body == null ? void 0 : body.signName) !== void 0 ? String(body.signName) : void 0,
    templateCode: (body == null ? void 0 : body.templateCode) !== void 0 ? String(body.templateCode) : void 0,
    templateParamKey: (body == null ? void 0 : body.templateParamKey) !== void 0 ? String(body.templateParamKey) : void 0,
    regionId: (body == null ? void 0 : body.regionId) !== void 0 ? String(body.regionId) : void 0,
    endpoint: (body == null ? void 0 : body.endpoint) !== void 0 ? String(body.endpoint) : void 0
  });
  if (!result.ok) {
    throw createError({
      statusCode: 400,
      message: result.error || "\u6D4B\u8BD5\u77ED\u4FE1\u53D1\u9001\u5931\u8D25",
      data: { code: result.code, requestId: result.requestId }
    });
  }
  return {
    success: true,
    phoneMasked: maskPhone(phoneCheck.normalizedPhone),
    bizId: result.bizId,
    requestId: result.requestId
  };
});

export { smsTest_post as default };
//# sourceMappingURL=sms-test.post.mjs.map
