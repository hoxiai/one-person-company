import { d as defineEventHandler, aY as setHeader, ct as resolveServerSeoContext, hk as readGeoAiBotsPolicy, hl as renderRobotsTxt, eR as useRuntimeConfig } from '../nitro/nitro.mjs';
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

const robots_txt_get = defineEventHandler(async (event) => {
  var _a;
  setHeader(event, "content-type", "text/plain; charset=utf-8");
  try {
    const [{ origin, theme, locales }, aiBotsPolicy] = await Promise.all([
      resolveServerSeoContext(event),
      readGeoAiBotsPolicy()
    ]);
    setHeader(event, "cache-control", "public, max-age=300, stale-while-revalidate=3600");
    const allowPaths = theme ? [`/api/${theme}/og/`] : [];
    return renderRobotsTxt(origin, locales, { aiBotsPolicy, allowPaths });
  } catch (error) {
    console.error("[robots.txt] Falling back to static directives after error:", error);
    const config = useRuntimeConfig(event);
    const fallbackLocales = (Array.isArray((_a = config == null ? void 0 : config.public) == null ? void 0 : _a.apayLocales) ? config.public.apayLocales : []).flatMap((entry) => {
      if (!entry || typeof entry !== "object") return [];
      const code = String(entry.code || "").trim();
      return code ? [{ code }] : [];
    });
    setHeader(event, "cache-control", "no-store");
    return renderRobotsTxt("", fallbackLocales, { aiBotsPolicy: "allow" });
  }
});

export { robots_txt_get as default };
//# sourceMappingURL=robots.txt.get.mjs.map
