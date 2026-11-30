const REFACTORING_SELF_REPO_URL = "https://github.com/hoxiai/Refactoring-the-Self";
const REFACTORING_SELF_BLOB_BASE = `${REFACTORING_SELF_REPO_URL}/blob/main`;
const REFACTORING_SELF_CHAPTER_FILES = [
  "01-kicked-out-for-300.md",
  "02-experimental-class-list.md",
  "03-four-hundred-ducks.md",
  "04-sixing-village-eels.md",
  "05-grandpas-duck-shed.md",
  "06-millennium-first-trip-to-city.md",
  "07-rental-room-anger.md",
  "08-repair-pit.md",
  "09-first-overhaul.md",
  "10-drivers-berth.md",
  "11-before-new-year.md",
  "12-lit-up.md",
  "13-on-the-road.md",
  "14-redleaf-netbar.md",
  "15-first-boundary.md",
  "16-afterglow-of-windfall.md",
  "17-motorcycle-crash.md",
  "18-debt.md",
  "19-war-axe.md",
  "20-sleeping-on-roof.md",
  "21-dump-truck.md",
  "22-lighten-up.md",
  "23-legend-private-server.md",
  "24-html.md",
  "25-video-chat.md"
];
const CHAPTER_SLUG_TO_FILE = {
  // Preserve historical DB slug typo on hoxi.ai (/blog/perimental-class-list)
  "perimental-class-list": "02-experimental-class-list.md"
};
for (const file of REFACTORING_SELF_CHAPTER_FILES) {
  const stem = file.replace(/\.md$/i, "");
  const bare = stem.replace(/^\d+-/, "");
  CHAPTER_SLUG_TO_FILE[stem] = file;
  CHAPTER_SLUG_TO_FILE[bare] = file;
}
const PERSONAL_BLOG_SLUG_TO_FILE = {
  "car-not-started-people-already-gone": "car-not-started-people-already-gone.md",
  "claude-code-account-disabled-twice": "claude-code-account-disabled-twice.md",
  "claude-code-banned-codex-tibo-reset": "claude-code-banned-codex-tibo-reset.md",
  "gopanel-database-management": "gopanel-database-management.md",
  "gopanel-ssl-auto-renew": "gopanel-ssl-auto-renew.md",
  "kill-the-self-absorbed-craftsman": "kill-the-self-absorbed-craftsman.md",
  "life-at-40-three-things": "life-at-40-three-things.md",
  "lightweight-svg-analytics-for-serial-novels": "lightweight-svg-analytics-for-serial-novels.md",
  "lixiang-ideal": "lixiang-ideal.md",
  "my-boss": "my-boss.md",
  "too-poor-for-claude-code": "too-poor-for-claude-code.md"
};
function normalizePostSlug(raw) {
  return String(raw || "").trim().replace(/^\/+|\/+$/g, "").replace(/\.md$/i, "").toLowerCase();
}
function resolveRefactoringSelfIndexUrl() {
  return REFACTORING_SELF_REPO_URL;
}
function resolveRefactoringSelfPostUrl(slug, options = {}) {
  const normalized = normalizePostSlug(slug);
  const candidates = normalized.endsWith("-en") ? [normalized, normalized.slice(0, -3)] : [normalized];
  for (const candidate of candidates) {
    if (!candidate) continue;
    const chapterFile = CHAPTER_SLUG_TO_FILE[candidate];
    if (chapterFile) {
      return `${REFACTORING_SELF_BLOB_BASE}/chapters/${chapterFile}`;
    }
    const blogFile = PERSONAL_BLOG_SLUG_TO_FILE[candidate];
    if (blogFile) {
      return `${REFACTORING_SELF_BLOB_BASE}/blog/${blogFile}`;
    }
  }
  const key = String(options.key || "").trim().toLowerCase();
  if (key === "refactoring-the-self") {
    return resolveRefactoringSelfIndexUrl();
  }
  return null;
}
function isMigratedToRefactoringSelfRepo(post) {
  if (!post) return false;
  return resolveRefactoringSelfPostUrl(post.slug, { key: post.key }) !== null;
}
function isExternalBreakdownPost(post) {
  if (!post) return false;
  const key = String(post.key || "").trim().toLowerCase();
  if (key === "projects") return true;
  if (key === "devpulse") return false;
  const slug = String(post.slug || "").trim().toLowerCase();
  return /-(?:breakdown|breakdown-en)$/.test(slug);
}
function curateSolopreneurHomePosts(posts, limit = 6, maxBreakdowns = 2) {
  if (!Array.isArray(posts) || posts.length === 0 || limit <= 0) return [];
  const originals = [];
  const breakdowns = [];
  for (const item of posts) {
    if (!(item == null ? void 0 : item.slug) || !(item == null ? void 0 : item.title)) continue;
    if (isMigratedToRefactoringSelfRepo(item)) continue;
    if (isExternalBreakdownPost(item)) breakdowns.push(item);
    else originals.push(item);
  }
  const targetOriginals = Math.max(0, limit - maxBreakdowns);
  const pickedOriginals = originals.slice(0, targetOriginals);
  const pickedBreakdowns = breakdowns.slice(0, maxBreakdowns);
  const combined = [...pickedOriginals, ...pickedBreakdowns];
  if (combined.length < limit) {
    const usedSlugs = new Set(combined.map((p) => p.slug));
    for (const extra of [...originals.slice(targetOriginals), ...breakdowns.slice(maxBreakdowns)]) {
      if (combined.length >= limit) break;
      if (extra.slug && !usedSlugs.has(extra.slug)) {
        usedSlugs.add(extra.slug);
        combined.push(extra);
      }
    }
  }
  return combined.slice(0, limit);
}
function filterAndCurateBlogIndexPosts(posts, track = "all", options = {}) {
  var _a, _b;
  if (!Array.isArray(posts) || posts.length === 0) return [];
  const activePosts = posts.filter((p) => !isMigratedToRefactoringSelfRepo(p));
  if (activePosts.length === 0) return [];
  if (track === "original") {
    return activePosts.filter((p) => !isExternalBreakdownPost(p));
  }
  if (track === "audit") {
    return activePosts.filter((p) => isExternalBreakdownPost(p));
  }
  const isFirstPage = (_a = options.isFirstPage) != null ? _a : true;
  const pinCount = (_b = options.pinOriginalCount) != null ? _b : 3;
  if (!isFirstPage || pinCount <= 0) return activePosts;
  const originals = activePosts.filter((p) => !isExternalBreakdownPost(p));
  const breakdowns = activePosts.filter((p) => isExternalBreakdownPost(p));
  if (originals.length === 0 || breakdowns.length === 0) return activePosts;
  const pinned = originals.slice(0, pinCount);
  const pinnedSet = new Set(pinned.map((p) => p.slug));
  const rest = activePosts.filter((p) => !pinnedSet.has(p.slug));
  return [...pinned, ...rest];
}

export { resolveRefactoringSelfPostUrl as a, isExternalBreakdownPost as b, curateSolopreneurHomePosts as c, filterAndCurateBlogIndexPosts as f, isMigratedToRefactoringSelfRepo as i, resolveRefactoringSelfIndexUrl as r };
//# sourceMappingURL=blogFeedCurator-CWi7NuhK.mjs.map
