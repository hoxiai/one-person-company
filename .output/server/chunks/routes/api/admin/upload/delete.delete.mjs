import { d as defineEventHandler, c as getRequestLocale, g as getQuery, e as createError, dV as resolveUploadObjectStorageConfig, dW as extractUploadKeyFromUrl, dX as deleteObject } from '../../../../nitro/nitro.mjs';
import fs from 'node:fs';
import path from 'node:path';
import 'drizzle-orm';
import 'node:crypto';
import 'node:http2';
import 'zod';
import 'node:fs/promises';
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

const delete_delete = defineEventHandler(async (event) => {
  const locale = getRequestLocale(event);
  const query = getQuery(event);
  const fileUrl = query.url;
  if (!fileUrl) {
    throw createError({ statusCode: 400, message: locale === "zh" ? "URL \u4E0D\u80FD\u4E3A\u7A7A" : "URL is required" });
  }
  const storageCfg = resolveUploadObjectStorageConfig();
  const uploadKey = extractUploadKeyFromUrl(fileUrl, storageCfg);
  const isLegacyBlobUrl = fileUrl.includes("blob.core.windows.net");
  if (!uploadKey && !isLegacyBlobUrl) {
    throw createError({ statusCode: 403, message: locale === "zh" ? "\u7981\u6B62\u8BBF\u95EE" : "Forbidden" });
  }
  if (storageCfg && uploadKey) {
    try {
      await deleteObject(storageCfg, uploadKey);
    } catch (error) {
      console.error("[admin/upload/delete] Object storage delete failed:", error);
      throw createError({
        statusCode: 502,
        message: locale === "zh" ? "\u4ECE\u5BF9\u8C61\u5B58\u50A8\u5220\u9664\u6587\u4EF6\u5931\u8D25" : "Failed to delete file from object storage"
      });
    }
    if (fileUrl.startsWith("/uploads/")) {
      const uploadsRoot2 = path.resolve(process.cwd(), "uploads");
      const relPath = uploadKey.slice("uploads/".length);
      const localPath = path.resolve(uploadsRoot2, relPath);
      if (localPath.startsWith(uploadsRoot2 + path.sep) && fs.existsSync(localPath)) {
        try {
          fs.unlinkSync(localPath);
        } catch {
        }
      }
    }
    return { success: true, message: locale === "zh" ? "\u6587\u4EF6\u5DF2\u4ECE\u5BF9\u8C61\u5B58\u50A8\u5220\u9664" : "File deleted from object storage" };
  }
  const fileName = uploadKey ? uploadKey.slice("uploads/".length) : fileUrl.split("/").pop() || path.basename(fileUrl);
  if (process.env.NUXT_HUB_BLOB || typeof hubBlob === "function") {
    try {
      await hubBlob().delete(`uploads/${fileName}`);
      return { success: true, message: locale === "zh" ? "\u6587\u4EF6\u5DF2\u4ECE Blob \u5B58\u50A8\u5220\u9664" : "File deleted from blob storage" };
    } catch (error) {
      console.warn("Failed to delete from Hub Blob, falling back to local file system:", error);
    }
  }
  const uploadsRoot = path.resolve(process.cwd(), "uploads");
  const legacyRoot = path.resolve(process.cwd(), "public", "uploads");
  const filePath = path.resolve(uploadsRoot, fileName);
  const legacyFilePath = path.resolve(legacyRoot, fileName);
  let targetPath = null;
  if (filePath.startsWith(uploadsRoot + path.sep) && fs.existsSync(filePath)) {
    targetPath = filePath;
  } else if (legacyFilePath.startsWith(legacyRoot + path.sep) && fs.existsSync(legacyFilePath)) {
    targetPath = legacyFilePath;
  }
  if (targetPath) {
    try {
      fs.unlinkSync(targetPath);
      return { success: true, message: locale === "zh" ? "\u6587\u4EF6\u5DF2\u5220\u9664" : "File deleted" };
    } catch (e) {
      console.error("Error deleting file", e);
      throw createError({ statusCode: 500, message: locale === "zh" ? "\u5220\u9664\u6587\u4EF6\u5931\u8D25" : "Failed to delete file" });
    }
  }
  return { success: false, message: locale === "zh" ? "\u6587\u4EF6\u4E0D\u5B58\u5728" : "File not found" };
});

export { delete_delete as default };
//# sourceMappingURL=delete.delete.mjs.map
