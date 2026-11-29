function normalizeBlogOgSlug(slug) {
  return String(slug || "solopreneur-audit").trim().replace(/^\/?(?:blog\/)?/, "").replace(/\.(?:svg|png)$/i, "").replace(/\/+$/, "") || "solopreneur-audit";
}
function buildBlogOgCoverUrl(slug, locale) {
  const cleanSlug = normalizeBlogOgSlug(slug);
  const query = locale && locale !== "zh" ? `?locale=${encodeURIComponent(locale)}` : "";
  return `/api/hoxi/og/blog/${encodeURIComponent(cleanSlug)}${query}`;
}
function buildBlogOgSocialPngUrl(slug, locale, origin = "https://hoxi.ai") {
  const cleanOrigin = String(origin || "https://hoxi.ai").replace(/\/+$/, "") || "https://hoxi.ai";
  const cleanSlug = normalizeBlogOgSlug(slug);
  const params = new URLSearchParams({ format: "png" });
  if (locale && locale !== "zh") {
    params.set("locale", locale);
  }
  return `${cleanOrigin}/api/hoxi/og/blog/${encodeURIComponent(cleanSlug)}?${params.toString()}`;
}
function resolveSocialOgImageUrl(imageUrl, slug, locale, origin = "https://hoxi.ai") {
  const cleanOrigin = String(origin || "https://hoxi.ai").replace(/\/+$/, "") || "https://hoxi.ai";
  const trimmed = String(imageUrl || "").trim();
  if (trimmed && !trimmed.includes("/api/hoxi/og/blog/") && !/\.svg(?:$|\?)/i.test(trimmed)) {
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `${cleanOrigin}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
  }
  return buildBlogOgSocialPngUrl(slug, locale, cleanOrigin);
}
const KNOWN_SITE_OG_SECTIONS = /* @__PURE__ */ new Set([
  "home",
  "download",
  "models",
  "gateways",
  "coding-plans",
  "compare",
  "savings",
  "tools",
  "projects",
  "skills",
  "blog",
  "readiness",
  "site-builder",
  "one-person-company",
  "refactoring-the-self",
  "about",
  "privacy",
  "terms"
]);
function resolveSiteOgSection(pathname) {
  var _a;
  const bare = String(pathname || "/").replace(/^\/(?:en|zh(?:-HK)?|ja|ko)(?=\/|$)/i, "").replace(/\/+$/, "") || "/";
  if (bare === "/") return "home";
  const firstSegment = ((_a = bare.split("/").filter(Boolean)[0]) == null ? void 0 : _a.toLowerCase()) || "home";
  return KNOWN_SITE_OG_SECTIONS.has(firstSegment) ? firstSegment : "home";
}
function buildSiteOgImageUrl(pathname, locale, origin = "https://hoxi.ai") {
  const cleanOrigin = String(origin || "https://hoxi.ai").replace(/\/+$/, "") || "https://hoxi.ai";
  const section = resolveSiteOgSection(pathname);
  const params = new URLSearchParams({ page: section });
  const normLoc = String(locale || "en").trim();
  if (normLoc && normLoc !== "en") {
    params.set("locale", normLoc);
  }
  return `${cleanOrigin}/api/hoxi/og/site?${params.toString()}`;
}

export { buildSiteOgImageUrl as a, buildBlogOgCoverUrl as b, resolveSocialOgImageUrl as r };
//# sourceMappingURL=blogOgCard-BvYMp7IC.mjs.map
