function formatBytes(bytes) {
  if (typeof bytes !== "number" || bytes <= 0) return "";
  const mb = bytes / 1024 / 1024;
  return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;
}
const defaultBuild = {
  mac: "mac-arm64",
  windows: "windows-x64",
  linux: "linux-x64"
};
function downloadUrls(asset) {
  var _a, _b;
  if (!asset) return [];
  const urls = /* @__PURE__ */ new Set();
  for (const value of [asset.downloadUrl, (_a = asset.mirrors) == null ? void 0 : _a.global, (_b = asset.mirrors) == null ? void 0 : _b.cdn]) {
    if (typeof value !== "string" || !/^https:\/\//i.test(value)) continue;
    try {
      const url = new URL(value);
      if (!url.username && !url.password) urls.add(url.href);
    } catch {
    }
  }
  return [...urls];
}
function downloadTarget(device, release) {
  var _a;
  if (device === "ios" || device === "android") return { path: "/download#mobile", build: null };
  if (device === "unknown" || device === "mac") return { path: "/download", build: null };
  const build = defaultBuild[device];
  const [url] = downloadUrls((_a = release == null ? void 0 : release.platforms) == null ? void 0 : _a[build]);
  return url ? { path: url, build } : { path: "/download", build: null };
}

export { defaultBuild as a, downloadTarget as b, downloadUrls as d, formatBytes as f };
//# sourceMappingURL=download-device-DAxZsjpC.mjs.map
