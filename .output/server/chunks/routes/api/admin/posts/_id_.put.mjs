import { d as defineEventHandler, c as getRequestLocale, f as getRouterParam, e as createError, r as readBody, b as db, bp as posts, bq as assertPostMutable, br as normalizePostLocale, bs as notifyIndexNowEntityChange, bt as notifyBaiduEntityChange, bu as notifySubscribersOnPostPublished, bv as findUniqueViolation } from '../../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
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

const normalizePostMetaData = (value) => {
  if (value === null || value === void 0 || value === "") return null;
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch {
      return null;
    }
  }
  return typeof value === "object" ? value : null;
};
const normalizeCategoryId = (value) => {
  if (value === null || value === void 0 || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : null;
};
const _id__put = defineEventHandler(async (event) => {
  const locale = getRequestLocale(event);
  const id = getRouterParam(event, "id");
  if (!id) throw createError({ statusCode: 400, message: locale === "zh" ? "\u7F3A\u5C11 ID" : "Missing id" });
  const body = await readBody(event);
  const existing = await db.select().from(posts).where(eq(posts.id, parseInt(id))).limit(1);
  if (!existing.length) {
    throw createError({ statusCode: 404, message: locale === "zh" ? "\u6587\u7AE0\u4E0D\u5B58\u5728" : "Post not found" });
  }
  assertPostMutable(existing[0], locale);
  if (!body.title || !body.slug) {
    throw createError({ statusCode: 400, message: locale === "zh" ? "\u6807\u9898\u548C slug \u4E0D\u80FD\u4E3A\u7A7A" : "Title and slug are required" });
  }
  try {
    const postType = body.type || "blog";
    const normalizedKey = typeof body.key === "string" ? body.key.trim() : "";
    const normalizedSort = body.sort === "" || body.sort === null || body.sort === void 0 ? null : Number.isFinite(Number(body.sort)) ? Number(body.sort) : null;
    const normalizedLocale = postType === "blog" && typeof body.locale === "string" && body.locale.trim() ? normalizePostLocale(body.locale) || null : null;
    const postData = {
      title: body.title,
      slug: body.slug,
      key: normalizedKey || null,
      sort: normalizedSort,
      locale: normalizedLocale,
      categoryId: body.categoryId === void 0 ? void 0 : normalizeCategoryId(body.categoryId),
      description: body.description || null,
      content: body.content || null,
      type: postType,
      imageUrl: body.imageUrl || null,
      isActive: body.isActive !== void 0 ? Boolean(body.isActive) : void 0,
      // 处理跨数据库布尔值
      metaData: normalizePostMetaData(body.metaData),
      updatedAt: /* @__PURE__ */ new Date()
    };
    const result = await db.update(posts).set(postData).where(eq(posts.id, parseInt(id))).returning();
    const updatedPost = result[0];
    if (updatedPost && updatedPost.isActive && postType === "blog" && updatedPost.slug) {
      const notifyPayload = {
        entityType: "post",
        slug: updatedPost.slug,
        locale: updatedPost.locale,
        metaData: updatedPost.metaData
      };
      notifyIndexNowEntityChange(event, notifyPayload);
      notifyBaiduEntityChange(event, notifyPayload);
    }
    let newsletterResult = null;
    if (updatedPost && updatedPost.isActive && postType === "blog" && Boolean(body.notifySubscribers)) {
      newsletterResult = await notifySubscribersOnPostPublished({
        id: updatedPost.id,
        title: updatedPost.title,
        slug: updatedPost.slug,
        description: updatedPost.description,
        locale: updatedPost.locale,
        type: updatedPost.type
      }).catch((err) => {
        console.error("[Newsletter] Failed to notify subscribers on post update:", err);
        return null;
      });
    }
    return {
      code: 0,
      message: locale === "zh" ? "\u6587\u7AE0\u66F4\u65B0\u6210\u529F" : "Post updated successfully",
      data: updatedPost,
      newsletter: newsletterResult
    };
  } catch (error) {
    console.error("Update post error:", error);
    const duplicate = findUniqueViolation(error);
    if (duplicate) {
      if (/posts[._]slug/.test(duplicate.message)) {
        return { code: 1, message: locale === "zh" ? "\u8BE5 slug \u7684\u6587\u7AE0\u5DF2\u5B58\u5728" : "A post with this slug already exists" };
      }
      return { code: 1, message: locale === "zh" ? "\u5B58\u5728\u91CD\u590D\u7EA6\u675F" : "Duplicate constraint" };
    }
    return { code: 1, message: error.message || (locale === "zh" ? "\u670D\u52A1\u5668\u5185\u90E8\u9519\u8BEF" : "Internal server error") };
  }
});

export { _id__put as default };
//# sourceMappingURL=_id_.put.mjs.map
