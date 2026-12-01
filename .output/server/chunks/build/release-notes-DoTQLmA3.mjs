const KNOWN_PLAIN_HEADINGS = /* @__PURE__ */ new Set([
  "\u672C\u6B21\u66F4\u65B0",
  "\u66F4\u65B0\u5185\u5BB9",
  "\u4E3B\u8981\u66F4\u65B0",
  "\u65B0\u589E\u529F\u80FD",
  "\u4FEE\u590D\u4E0E\u4F18\u5316",
  "\u5347\u7EA7\u63D0\u793A",
  "\u5347\u7EA7\u8BF4\u660E",
  "\u6CE8\u610F\u4E8B\u9879",
  "highlights",
  "what's new",
  "whats new",
  "features",
  "improvements",
  "bug fixes",
  "fixes",
  "security",
  "breaking changes",
  "upgrade notes",
  "upgrade tips"
]);
const UPGRADE_HEADINGS = /* @__PURE__ */ new Set([
  "\u5347\u7EA7\u63D0\u793A",
  "\u5347\u7EA7\u8BF4\u660E",
  "\u6CE8\u610F\u4E8B\u9879",
  "upgrade notes",
  "upgrade tips"
]);
const BOILERPLATE_UPGRADE_PATTERNS = [
  /已在\s*v?0\.5\.0\s*及以上版本.*应用内可直接检查/,
  /从\s*v?0\.4\.4\s*及更早版本升级需手动安装/,
  /有任务运行时更新会弹出确认.*仍然更新/,
  /installations?\s+on\s+v?0\.5\.0\s+or\s+later\s+can\s+check\s+for\s+and\s+apply/i,
  /upgrading\s+from\s+v?0\.4\.4\s+or\s+earlier\s+requires\s+a\s+one-time\s+manual\s+install/i,
  /updating\s+while\s+tasks\s+are\s+running\s+prompts\s+for\s+confirmation/i
];
function isBoilerplateUpgradeLine(raw) {
  const normalized = raw.trim();
  return BOILERPLATE_UPGRADE_PATTERNS.some((pattern) => pattern.test(normalized));
}
function isSafeHttpUrl(raw) {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
function parseReleaseInline(input) {
  const tokens = [];
  const pattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\))/g;
  let lastIndex = 0;
  let match;
  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", value: input.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith("`") && raw.endsWith("`")) {
      tokens.push({ type: "code", value: raw.slice(1, -1) });
    } else if (raw.startsWith("**") && raw.endsWith("**")) {
      tokens.push({ type: "strong", value: raw.slice(2, -2) });
    } else if (match[2] && match[3] && isSafeHttpUrl(match[3])) {
      tokens.push({ type: "link", label: match[2], href: match[3] });
    } else {
      tokens.push({ type: "text", value: raw });
    }
    lastIndex = pattern.lastIndex;
  }
  if (lastIndex < input.length) {
    tokens.push({ type: "text", value: input.slice(lastIndex) });
  }
  return tokens;
}
function parseBulletItem(raw) {
  const trimmed = raw.trim();
  const boldLead = trimmed.match(/^\*\*([^*\n]{2,80})\*\*\s*([:：])\s*(.+)$/);
  if (boldLead) {
    return {
      lead: boldLead[1].trim(),
      leadSep: boldLead[2] === "\uFF1A" ? "\uFF1A" : ": ",
      tokens: parseReleaseInline(boldLead[3].trim())
    };
  }
  if (!trimmed.startsWith("**")) {
    const colonMatch = trimmed.match(/^([^:：\n`]{2,48})(：|:\s+)(.+)$/);
    if (colonMatch && !/^https?$/i.test(colonMatch[1].trim())) {
      return {
        lead: colonMatch[1].trim(),
        leadSep: colonMatch[2].startsWith("\uFF1A") ? "\uFF1A" : ": ",
        tokens: parseReleaseInline(colonMatch[3].trim())
      };
    }
  }
  return {
    tokens: parseReleaseInline(trimmed)
  };
}
function classifyHeading(heading) {
  const lower = heading.trim().toLowerCase();
  if (UPGRADE_HEADINGS.has(lower)) return "upgrade";
  if (lower === "highlights" || lower === "\u672C\u6B21\u66F4\u65B0" || lower === "what's new" || lower === "whats new") {
    return "highlights";
  }
  return "default";
}
function stripLeadingDuplicateTitle(lines, version) {
  const clean = [...lines];
  while (clean.length && !clean[0].trim()) clean.shift();
  if (!clean.length) return clean;
  const first = clean[0].trim().replace(/^#+\s*/, "").trim();
  const normVersion = (version || "").replace(/^v/i, "").trim();
  const looksLikeVersionTitle = normVersion ? new RegExp(`^(?:hoxi(?:\\s+desktop)?\\s+)?v?${normVersion.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i").test(first) : /^hoxi(?:\s+desktop)?\s+v\d+\.\d+\.\d+$/i.test(first);
  if (looksLikeVersionTitle) {
    clean.shift();
    while (clean.length && !clean[0].trim()) clean.shift();
  }
  return clean;
}
function parseReleaseNotes(rawNotes, version) {
  var _a;
  if (!rawNotes || !rawNotes.trim()) return [];
  const rawLines = rawNotes.replace(/\r\n/g, "\n").split("\n");
  const lines = stripLeadingDuplicateTitle(rawLines, version);
  if (!lines.length) return [];
  const sections = [];
  let current = null;
  const ensureSection = () => {
    if (!current) {
      current = { heading: null, kind: "default", bullets: [], paragraphs: [] };
      sections.push(current);
    }
    return current;
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const mdHeading = line.match(/^#{1,4}\s+(.+)$/);
    if (mdHeading) {
      const title = mdHeading[1].trim();
      current = {
        heading: title,
        kind: classifyHeading(title),
        bullets: [],
        paragraphs: []
      };
      sections.push(current);
      continue;
    }
    const nextNonEmpty = ((_a = lines.slice(i + 1).find((item) => item.trim().length > 0)) == null ? void 0 : _a.trim()) || "";
    if (KNOWN_PLAIN_HEADINGS.has(line.toLowerCase()) && /^[-*•]\s+/.test(nextNonEmpty)) {
      current = {
        heading: line,
        kind: classifyHeading(line),
        bullets: [],
        paragraphs: []
      };
      sections.push(current);
      continue;
    }
    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch) {
      const target2 = ensureSection();
      if (target2.kind === "upgrade" && isBoilerplateUpgradeLine(bulletMatch[1])) {
        continue;
      }
      target2.bullets.push(parseBulletItem(bulletMatch[1]));
      continue;
    }
    const target = ensureSection();
    if (target.kind === "upgrade" && isBoilerplateUpgradeLine(line)) {
      continue;
    }
    target.paragraphs.push(parseReleaseInline(line));
  }
  return sections.filter((section) => section.bullets.length > 0 || section.paragraphs.length > 0);
}

export { parseReleaseNotes as p };
//# sourceMappingURL=release-notes-DoTQLmA3.mjs.map
