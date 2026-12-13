import { d as defineEventHandler, hh as collectGeoCorpus, hi as renderLlmsFullTxt, aY as setHeader, e as createError } from '../nitro/nitro.mjs';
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

const llmsFull_txt_get = defineEventHandler(async (event) => {
  try {
    const corpus = await collectGeoCorpus(event);
    const body = renderLlmsFullTxt(corpus);
    setHeader(event, "content-type", "text/plain; charset=utf-8");
    setHeader(event, "cache-control", "public, max-age=300, stale-while-revalidate=3600");
    setHeader(event, "x-robots-tag", "noindex, follow");
    return body;
  } catch (error) {
    console.error("Failed to generate llms-full.txt:", error);
    throw createError({ statusCode: 503, statusMessage: "llms-full.txt unavailable" });
  }
});

export { llmsFull_txt_get as default };
//# sourceMappingURL=llms-full.txt.get.mjs.map
