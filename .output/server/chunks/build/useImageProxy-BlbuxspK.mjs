import { ig as isPrivateImageProxyTarget, ih as themeImageProxyDirectHostIncludes } from '../nitro/nitro.mjs';

const PROXY_ENDPOINT = "/api/proxy/image";
const PROXIED_IMAGE_HOSTS = [
  "alicdn.com",
  "alibabausercontent.com",
  "1688.com",
  "1688pic.com",
  "tbcdn.cn",
  "taobaocdn.com",
  "pinduoduo.com",
  "yangkeduo.com",
  "aliyuncs.com"
];
const shouldProxyImage = (value) => {
  try {
    const hostname = new URL(value).hostname.toLowerCase();
    if (themeImageProxyDirectHostIncludes.some((value2) => hostname.includes(value2)) || hostname.includes(".oss-") || hostname.startsWith("oss-")) {
      return false;
    }
    return PROXIED_IMAGE_HOSTS.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
  } catch {
    return false;
  }
};
const parseHttpUrl = (value) => {
  try {
    return new URL(value);
  } catch {
    return null;
  }
};
const useImageProxy = () => {
  const buildImageProxyUrl = (value, options) => {
    const raw = String(value || "").replace(/[`'"]/g, "").trim();
    if (!raw) return "";
    const normalized = raw.startsWith("//") ? `https:${raw}` : raw;
    if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
    if (!/^https?:\/\//i.test(normalized)) return normalized;
    const parsed = parseHttpUrl(normalized);
    if (!parsed || isPrivateImageProxyTarget(parsed)) return normalized;
    if (!(options == null ? void 0 : options.force) && !shouldProxyImage(normalized)) return normalized;
    return `${PROXY_ENDPOINT}?url=${encodeURIComponent(normalized)}`;
  };
  return {
    buildImageProxyUrl
  };
};

export { useImageProxy as u };
//# sourceMappingURL=useImageProxy-BlbuxspK.mjs.map
