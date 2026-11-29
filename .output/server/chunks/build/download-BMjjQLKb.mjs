import __nuxt_component_0 from './HoxiContainer-DDAEb0_Y.mjs';
import __nuxt_component_1 from './HoxiDownloadCard-CEQb9NmB.mjs';
import { u as useI18n, E as useLocaleRouter, y as useFetch, bz as useSeoMeta, bA as useJsonLd, j as _sfc_main$10 } from './server.mjs';
import { defineComponent, computed, ref, withAsyncContext, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, unref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHoxiCommunity } from './useHoxiCommunity-B1Ixx8Su.mjs';
import '../nitro/nitro.mjs';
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
import 'vue-router';
import '@iconify/vue';
import '@iconify/utils/lib/css/icon';
import 'perfect-debounce';
import 'tailwind-variants';
import '@vue/shared';
import 'embla-carousel-vue';
import 'aria-hidden';
import '@floating-ui/vue';
import '@tanstack/vue-table';
import '@tanstack/vue-virtual';
import 'framesync';
import 'popmotion';
import 'style-value-types';
import 'tailwindcss/colors';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "download",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { locale, t } = useI18n();
    const { localePath } = useLocaleRouter();
    const { open: openCommunity } = useHoxiCommunity();
    const currentLocale = computed(() => typeof locale === "object" && (locale == null ? void 0 : locale.value) ? locale.value : String(locale || "en"));
    const isZhFamily = computed(() => currentLocale.value.toLowerCase().startsWith("zh"));
    const activePlatform = ref("mac");
    const cliInstallTab = ref("unix");
    const cliCopied = ref(false);
    const activeCliCommand = computed(() => cliInstallTab.value === "windows" ? "irm https://raw.githubusercontent.com/hoxiai/hoxi/main/scripts/install.ps1 | iex" : "curl -fsSL https://raw.githubusercontent.com/hoxiai/hoxi/main/scripts/install.sh | sh");
    async function copyCliCommand() {
      return;
    }
    const { data: releasesPayload } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/hoxi/releases",
      {
        key: "hoxi-releases-page"
      },
      "$81suP4P1Wo"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const releases = computed(() => {
      var _a;
      return ((_a = releasesPayload.value) == null ? void 0 : _a.releases) || [];
    });
    const latestRelease = computed(() => releases.value[0] || null);
    const mobileReleases = computed(() => {
      var _a;
      return ((_a = releasesPayload.value) == null ? void 0 : _a.mobileReleases) || [];
    });
    const latestMobileRelease = computed(() => mobileReleases.value[0] || null);
    const releaseDateLabel = computed(() => {
      var _a;
      return formatReleaseDate(((_a = latestRelease.value) == null ? void 0 : _a.createdAt) || "");
    });
    const platforms = computed(() => [
      {
        id: "mac",
        key: "mac-arm64",
        label: t("hoxi.desktop.platformMac"),
        arch: t("hoxi.download.archMac"),
        icon: "ph:apple-logo",
        downloadLabel: t("hoxi.desktop.downloadMacArm64")
      },
      {
        id: "windows",
        key: "windows-x64",
        label: t("hoxi.desktop.platformWindows"),
        arch: t("hoxi.download.archWindows"),
        icon: "ph:windows-logo",
        downloadLabel: t("hoxi.desktop.downloadWindows")
      },
      {
        id: "linux",
        key: "linux-x64",
        label: t("hoxi.desktop.platformLinux"),
        arch: t("hoxi.download.archLinux"),
        icon: "ph:linux-logo",
        downloadLabel: t("hoxi.desktop.downloadLinux")
      }
    ]);
    function formatBytes(bytes) {
      if (typeof bytes !== "number" || bytes <= 0) return "";
      const mb = bytes / 1024 / 1024;
      return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;
    }
    function shortSha(sha) {
      return sha ? `${sha.slice(0, 12)}\u2026${sha.slice(-6)}` : "";
    }
    const mobilePlatforms = computed(() => {
      const base = [
        {
          key: "ios",
          title: t("hoxi.download.mobileIosTitle"),
          arch: t("hoxi.download.mobileIosArch"),
          icon: "ph:apple-logo"
        },
        {
          key: "android",
          title: t("hoxi.download.mobileAndroidTitle"),
          arch: t("hoxi.download.mobileAndroidArch"),
          icon: "ph:android-logo-bold"
        }
      ];
      return base.map((item) => {
        var _a, _b, _c;
        const info = (_b = (_a = latestMobileRelease.value) == null ? void 0 : _a.platforms) == null ? void 0 : _b[item.key];
        return {
          ...item,
          downloadUrl: (info == null ? void 0 : info.downloadUrl) || ((_c = info == null ? void 0 : info.mirrors) == null ? void 0 : _c.global) || "",
          sizeLabel: formatBytes(info == null ? void 0 : info.size),
          sha256: (info == null ? void 0 : info.sha256) || "",
          shaShort: shortSha(info == null ? void 0 : info.sha256)
        };
      });
    });
    const mobileFeatures = computed(() => [
      {
        key: "f1",
        icon: "ph:qr-code-bold",
        title: t("hoxi.download.mobileF1Title"),
        desc: t("hoxi.download.mobileF1Desc")
      },
      {
        key: "f2",
        icon: "ph:shield-check-bold",
        title: t("hoxi.download.mobileF2Title"),
        desc: t("hoxi.download.mobileF2Desc")
      },
      {
        key: "f3",
        icon: "ph:squares-four-bold",
        title: t("hoxi.download.mobileF3Title"),
        desc: t("hoxi.download.mobileF3Desc")
      }
    ]);
    function formatReleaseDate(value) {
      return value ? value.slice(0, 10) : "";
    }
    function releaseLinks(release) {
      if (!release) return [];
      const labels = {
        "mac-arm64": t("hoxi.desktop.platformMac"),
        "windows-x64": t("hoxi.desktop.platformWindows"),
        "linux-x64": t("hoxi.desktop.platformLinux")
      };
      return Object.keys(labels).flatMap((key) => {
        var _a, _b, _c, _d;
        const info = (_a = release.platforms) == null ? void 0 : _a[key];
        if (!(info == null ? void 0 : info.downloadUrl)) return [];
        const url = info.downloadUrl || ((_b = info.mirrors) == null ? void 0 : _b.cn) || ((_c = info.mirrors) == null ? void 0 : _c.cdn) || ((_d = info.mirrors) == null ? void 0 : _d.global) || "";
        if (!url) return [];
        return [{ key, label: labels[key], url }];
      });
    }
    useSeoMeta({
      title: () => t("hoxi.download.seoTitle"),
      description: () => t("hoxi.download.seoDescription"),
      ogTitle: () => t("hoxi.download.seoTitle"),
      ogDescription: () => t("hoxi.download.seoDescription"),
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterTitle: () => t("hoxi.download.seoTitle"),
      twitterDescription: () => t("hoxi.download.seoDescription"),
      keywords: () => String(locale.value || "").toLowerCase().startsWith("zh") ? "Hoxi Desktop \u4E0B\u8F7D, Hoxi Remote APK, \u5185\u7F6E Go Agent \u5F15\u64CE, AI \u7F16\u7A0B\u5DE5\u4F5C\u53F0, Git Worktree, Seatbelt \u6C99\u7BB1, E2EE \u8FDC\u7A0B\u63A7\u5236" : "Download Hoxi Desktop, Hoxi Remote APK, Go Native Agent, AI Coding Workspace, Git Worktree, Seatbelt Sandbox, E2EE Remote Control"
    });
    useJsonLd("hoxi-download", computed(() => {
      var _a, _b;
      return [
        {
          "@type": "SoftwareApplication",
          name: "Hoxi Desktop",
          description: t("hoxi.download.seoDescription"),
          url: localePath("/download"),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: ((_a = latestRelease.value) == null ? void 0 : _a.version) || void 0,
          downloadUrl: (_b = releaseLinks(latestRelease.value)[0]) == null ? void 0 : _b.url,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t("hoxi.nav.home"), item: localePath("/") },
            { "@type": "ListItem", position: 2, name: t("hoxi.download.title"), item: localePath("/download") }
          ]
        }
      ];
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HoxiContainer = __nuxt_component_0;
      const _component_HoxiDownloadCard = __nuxt_component_1;
      const _component_UIcon = _sfc_main$10;
      _push(ssrRenderComponent(_component_HoxiContainer, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-10 md:py-16 space-y-10 md:space-y-14"${_scopeId}><div class="text-center max-w-3xl mx-auto"${_scopeId}><h1 class="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.title"))}</h1><p class="mt-4 text-sm md:text-base leading-8 text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.subtitle"))}</p>`);
            if (latestRelease.value) {
              _push2(`<p class="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 px-3 py-1 text-xs font-mono text-slate-500 dark:text-slate-400"${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"${_scopeId}></span><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.latestLine", { version: latestRelease.value.version, date: releaseDateLabel.value }))}</span></p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><section class="space-y-4"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><h2 class="text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.desktopSectionTitle"))}</h2></div><div class="grid gap-5 md:grid-cols-3"${_scopeId}><!--[-->`);
            ssrRenderList(platforms.value, (platform) => {
              _push2(ssrRenderComponent(_component_HoxiDownloadCard, {
                key: platform.key,
                label: platform.label,
                arch: platform.arch,
                icon: platform.icon,
                "download-label": platform.downloadLabel,
                "platform-key": platform.key,
                release: latestRelease.value,
                highlight: activePlatform.value === platform.id
              }, null, _parent2, _scopeId));
            });
            _push2(`<!--]--></div><p class="text-xs text-slate-400 dark:text-slate-500 text-center pt-1"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.checksumNote"))}</p><div class="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-5 sm:p-6 space-y-3.5"${_scopeId}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"${_scopeId}><div${_scopeId}><h3 class="text-sm font-bold text-slate-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliTitle"))}</h3><p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliSubtitle"))}</p></div><div class="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-0.5 text-xs font-mono self-start sm:self-auto"${_scopeId}><button type="button" class="${ssrRenderClass([cliInstallTab.value === "unix" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white", "rounded-md px-3 py-1 transition-colors cursor-pointer"])}"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliUnixLabel"))}</button><button type="button" class="${ssrRenderClass([cliInstallTab.value === "windows" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white", "rounded-md px-3 py-1 transition-colors cursor-pointer"])}"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliWindowsLabel"))}</button></div></div><div class="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b0d12] px-4 py-3 font-mono text-xs text-slate-200 overflow-x-auto"${_scopeId}><code class="whitespace-nowrap select-all"${_scopeId}>${ssrInterpolate(activeCliCommand.value)}</code><button type="button" class="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#12151e] hover:border-blue-500 hover:text-blue-400 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors cursor-pointer"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: cliCopied.value ? "ph:check-bold" : "ph:copy-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(cliCopied.value ? _ctx.$t("hoxi.download.cliCopied") : _ctx.$t("hoxi.download.cliCopy"))}</span></button></div><p class="text-[11px] text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliNote"))}</p></div></section><section id="mobile" class="scroll-mt-24 border-t border-slate-100 dark:border-slate-800 pt-10 md:pt-12 space-y-6"${_scopeId}><div class="flex flex-col md:flex-row md:items-end justify-between gap-4"${_scopeId}><div class="space-y-2 max-w-2xl"${_scopeId}><span class="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/60 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-300"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:device-mobile-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(latestMobileRelease.value ? `v${latestMobileRelease.value.version} \xB7 ${formatReleaseDate(latestMobileRelease.value.createdAt)}` : _ctx.$t("hoxi.download.mobileBadge"))}</span></span><h2 class="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileTitle"))}</h2><p class="text-sm leading-7 text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileSubtitle"))}</p></div>`);
            if (!latestMobileRelease.value && isZhFamily.value) {
              _push2(`<button type="button" class="shrink-0 inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer self-start md:self-auto"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:chat-circle-dots-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileNotifyBtn"))}</span></button>`);
            } else {
              _push2(`<a href="https://github.com/hoxiai/hoxi/releases" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors self-start md:self-auto"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:github-logo-bold",
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteCta"))}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-up-right",
                class: "w-3.5 h-3.5"
              }, null, _parent2, _scopeId));
              _push2(`</a>`);
            }
            _push2(`</div><div class="grid gap-5 md:grid-cols-2"${_scopeId}><!--[-->`);
            ssrRenderList(mobilePlatforms.value, (item) => {
              var _a, _b;
              _push2(`<article class="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 flex flex-col justify-between gap-5"${_scopeId}><div${_scopeId}><div class="flex items-start justify-between gap-3"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: item.icon,
                class: "w-5 h-5 text-blue-600 dark:text-blue-400"
              }, null, _parent2, _scopeId));
              _push2(`</span><div${_scopeId}><h3 class="text-base font-bold text-slate-900 dark:text-white leading-snug"${_scopeId}>${ssrInterpolate(item.title)}</h3><p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(item.arch)}</p></div></div><span class="shrink-0 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-blue-700 dark:text-blue-300"${_scopeId}>${ssrInterpolate(item.downloadUrl && ((_a = latestMobileRelease.value) == null ? void 0 : _a.version) ? `v${latestMobileRelease.value.version}` : _ctx.$t("hoxi.download.mobileStatusBadge"))}</span></div>`);
              if (item.downloadUrl && latestMobileRelease.value) {
                _push2(`<dl class="mt-5 space-y-1.5 text-xs"${_scopeId}><div class="flex items-center justify-between gap-3"${_scopeId}><dt class="text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.versionLabel"))}</dt><dd class="font-mono font-semibold text-slate-900 dark:text-white"${_scopeId}> v${ssrInterpolate(latestMobileRelease.value.version)}</dd></div><div class="flex items-center justify-between gap-3"${_scopeId}><dt class="text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.releasedLabel"))}</dt><dd class="font-mono text-slate-600 dark:text-slate-300"${_scopeId}>${ssrInterpolate(formatReleaseDate(latestMobileRelease.value.createdAt) || "\u2014")}</dd></div>`);
                if (item.sizeLabel) {
                  _push2(`<div class="flex items-center justify-between gap-3"${_scopeId}><dt class="text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.sizeLabel"))}</dt><dd class="font-mono text-slate-600 dark:text-slate-300"${_scopeId}>${ssrInterpolate(item.sizeLabel)}</dd></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (item.shaShort) {
                  _push2(`<div class="flex items-center justify-between gap-3"${_scopeId}><dt class="text-slate-400 dark:text-slate-500"${_scopeId}>SHA-256</dt><dd class="font-mono text-slate-600 dark:text-slate-300 truncate"${ssrRenderAttr("title", item.sha256 || void 0)}${_scopeId}>${ssrInterpolate(item.shaShort)}</dd></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</dl>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
              if (item.downloadUrl) {
                _push2(`<a${ssrRenderAttr("href", item.downloadUrl)} target="_blank" rel="noopener noreferrer" class="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:download-simple-bold",
                  class: "w-4 h-4"
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>${ssrInterpolate(item.title)} \xB7 v${ssrInterpolate((_b = latestMobileRelease.value) == null ? void 0 : _b.version)}</span></a>`);
              } else {
                _push2(`<button type="button" class="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-400/60 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:bell-ringing-bold",
                  class: "w-4 h-4 text-blue-600 dark:text-blue-400"
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileNotifyBtn"))}</span></button>`);
              }
              _push2(`</article>`);
            });
            _push2(`<!--]--></div><div class="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"${_scopeId}><div class="space-y-1.5 max-w-2xl"${_scopeId}><span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:github-logo-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteBadge"))}</span></span><h3 class="text-base font-bold text-slate-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteTitle"))}</h3><p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteDesc"))}</p></div><a href="https://github.com/hoxiai/hoxi/releases" target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors self-start md:self-center"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:download-simple-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteCta"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-up-right",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`</a></div><div class="grid gap-4 md:grid-cols-3"${_scopeId}><!--[-->`);
            ssrRenderList(mobileFeatures.value, (feat) => {
              _push2(`<div class="rounded-2xl border border-slate-100 dark:border-slate-800/90 bg-slate-50/60 dark:bg-slate-900/40 p-5 space-y-2"${_scopeId}><div class="flex items-center gap-2 text-slate-900 dark:text-white font-semibold text-sm"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: feat.icon,
                class: "w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(feat.title)}</span></div><p class="text-xs leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(feat.desc)}</p></div>`);
            });
            _push2(`<!--]--></div></section><section class="space-y-6"${_scopeId}><div class="border-t border-slate-100 dark:border-slate-800 pt-8"${_scopeId}><h2 class="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.historyTitle"))}</h2><p class="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.historySub"))}</p></div>`);
            if (releases.value.length) {
              _push2(`<ol class="space-y-8 md:space-y-10"${_scopeId}><!--[-->`);
              ssrRenderList(releases.value, (release, index) => {
                _push2(`<li class="${ssrRenderClass(index === 0 ? "border-b border-slate-100 dark:border-slate-800 pb-8 md:pb-10" : "")}"${_scopeId}><div class="flex flex-wrap items-center gap-x-3 gap-y-1"${_scopeId}><h3 class="text-[17px] font-semibold leading-snug text-slate-800 dark:text-slate-200"${_scopeId}> v${ssrInterpolate(release.version)}</h3><span class="text-xs font-mono text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(formatReleaseDate(release.createdAt))}</span></div><p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400 whitespace-pre-line"${_scopeId}>${ssrInterpolate(release.releaseNotes || _ctx.$t("hoxi.download.historyNoNotes"))}</p><div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs"${_scopeId}><!--[-->`);
                ssrRenderList(releaseLinks(release), (link) => {
                  _push2(`<a${ssrRenderAttr("href", link.url)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:download-simple-bold",
                    class: "w-3.5 h-3.5"
                  }, null, _parent2, _scopeId));
                  _push2(`<span${_scopeId}>${ssrInterpolate(link.label)}</span></a>`);
                });
                _push2(`<!--]--></div></li>`);
              });
              _push2(`<!--]--></ol>`);
            } else {
              _push2(`<p class="text-sm leading-7 text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.historyEmpty"))}</p>`);
            }
            _push2(`</section></div>`);
          } else {
            return [
              createVNode("div", { class: "py-10 md:py-16 space-y-10 md:space-y-14" }, [
                createVNode("div", { class: "text-center max-w-3xl mx-auto" }, [
                  createVNode("h1", { class: "text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight" }, toDisplayString(_ctx.$t("hoxi.download.title")), 1),
                  createVNode("p", { class: "mt-4 text-sm md:text-base leading-8 text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.subtitle")), 1),
                  latestRelease.value ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "mt-4 inline-flex items-center gap-2 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 px-3 py-1 text-xs font-mono text-slate-500 dark:text-slate-400"
                  }, [
                    createVNode("span", { class: "h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" }),
                    createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.latestLine", { version: latestRelease.value.version, date: releaseDateLabel.value })), 1)
                  ])) : createCommentVNode("", true)
                ]),
                createVNode("section", { class: "space-y-4" }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("h2", { class: "text-lg md:text-xl font-bold text-slate-900 dark:text-white tracking-tight" }, toDisplayString(_ctx.$t("hoxi.download.desktopSectionTitle")), 1)
                  ]),
                  createVNode("div", { class: "grid gap-5 md:grid-cols-3" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(platforms.value, (platform) => {
                      return openBlock(), createBlock(_component_HoxiDownloadCard, {
                        key: platform.key,
                        label: platform.label,
                        arch: platform.arch,
                        icon: platform.icon,
                        "download-label": platform.downloadLabel,
                        "platform-key": platform.key,
                        release: latestRelease.value,
                        highlight: activePlatform.value === platform.id
                      }, null, 8, ["label", "arch", "icon", "download-label", "platform-key", "release", "highlight"]);
                    }), 128))
                  ]),
                  createVNode("p", { class: "text-xs text-slate-400 dark:text-slate-500 text-center pt-1" }, toDisplayString(_ctx.$t("hoxi.download.checksumNote")), 1),
                  createVNode("div", { class: "rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-5 sm:p-6 space-y-3.5" }, [
                    createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, [
                      createVNode("div", null, [
                        createVNode("h3", { class: "text-sm font-bold text-slate-900 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.download.cliTitle")), 1),
                        createVNode("p", { class: "mt-0.5 text-xs text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.cliSubtitle")), 1)
                      ]),
                      createVNode("div", { class: "inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-0.5 text-xs font-mono self-start sm:self-auto" }, [
                        createVNode("button", {
                          type: "button",
                          class: ["rounded-md px-3 py-1 transition-colors cursor-pointer", cliInstallTab.value === "unix" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"],
                          onClick: ($event) => cliInstallTab.value = "unix"
                        }, toDisplayString(_ctx.$t("hoxi.download.cliUnixLabel")), 11, ["onClick"]),
                        createVNode("button", {
                          type: "button",
                          class: ["rounded-md px-3 py-1 transition-colors cursor-pointer", cliInstallTab.value === "windows" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"],
                          onClick: ($event) => cliInstallTab.value = "windows"
                        }, toDisplayString(_ctx.$t("hoxi.download.cliWindowsLabel")), 11, ["onClick"])
                      ])
                    ]),
                    createVNode("div", { class: "flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b0d12] px-4 py-3 font-mono text-xs text-slate-200 overflow-x-auto" }, [
                      createVNode("code", { class: "whitespace-nowrap select-all" }, toDisplayString(activeCliCommand.value), 1),
                      createVNode("button", {
                        type: "button",
                        class: "shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#12151e] hover:border-blue-500 hover:text-blue-400 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors cursor-pointer",
                        onClick: copyCliCommand
                      }, [
                        createVNode(_component_UIcon, {
                          name: cliCopied.value ? "ph:check-bold" : "ph:copy-bold",
                          class: "w-3.5 h-3.5"
                        }, null, 8, ["name"]),
                        createVNode("span", null, toDisplayString(cliCopied.value ? _ctx.$t("hoxi.download.cliCopied") : _ctx.$t("hoxi.download.cliCopy")), 1)
                      ])
                    ]),
                    createVNode("p", { class: "text-[11px] text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.cliNote")), 1)
                  ])
                ]),
                createVNode("section", {
                  id: "mobile",
                  class: "scroll-mt-24 border-t border-slate-100 dark:border-slate-800 pt-10 md:pt-12 space-y-6"
                }, [
                  createVNode("div", { class: "flex flex-col md:flex-row md:items-end justify-between gap-4" }, [
                    createVNode("div", { class: "space-y-2 max-w-2xl" }, [
                      createVNode("span", { class: "inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/70 dark:border-blue-800/60 px-3 py-1 font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-300" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:device-mobile-bold",
                          class: "w-3.5 h-3.5"
                        }),
                        createVNode("span", null, toDisplayString(latestMobileRelease.value ? `v${latestMobileRelease.value.version} \xB7 ${formatReleaseDate(latestMobileRelease.value.createdAt)}` : _ctx.$t("hoxi.download.mobileBadge")), 1)
                      ]),
                      createVNode("h2", { class: "text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight" }, toDisplayString(_ctx.$t("hoxi.download.mobileTitle")), 1),
                      createVNode("p", { class: "text-sm leading-7 text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.mobileSubtitle")), 1)
                    ]),
                    !latestMobileRelease.value && isZhFamily.value ? (openBlock(), createBlock("button", {
                      key: 0,
                      type: "button",
                      class: "shrink-0 inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer self-start md:self-auto",
                      onClick: unref(openCommunity)
                    }, [
                      createVNode(_component_UIcon, {
                        name: "ph:chat-circle-dots-bold",
                        class: "w-4 h-4"
                      }),
                      createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.mobileNotifyBtn")), 1)
                    ], 8, ["onClick"])) : (openBlock(), createBlock("a", {
                      key: 1,
                      href: "https://github.com/hoxiai/hoxi/releases",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      class: "shrink-0 inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors self-start md:self-auto"
                    }, [
                      createVNode(_component_UIcon, {
                        name: "ph:github-logo-bold",
                        class: "w-4 h-4"
                      }),
                      createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteCta")), 1),
                      createVNode(_component_UIcon, {
                        name: "ph:arrow-up-right",
                        class: "w-3.5 h-3.5"
                      })
                    ]))
                  ]),
                  createVNode("div", { class: "grid gap-5 md:grid-cols-2" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(mobilePlatforms.value, (item) => {
                      var _a, _b;
                      return openBlock(), createBlock("article", {
                        key: item.key,
                        class: "rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 flex flex-col justify-between gap-5"
                      }, [
                        createVNode("div", null, [
                          createVNode("div", { class: "flex items-start justify-between gap-3" }, [
                            createVNode("div", { class: "flex items-center gap-3" }, [
                              createVNode("span", { class: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800" }, [
                                createVNode(_component_UIcon, {
                                  name: item.icon,
                                  class: "w-5 h-5 text-blue-600 dark:text-blue-400"
                                }, null, 8, ["name"])
                              ]),
                              createVNode("div", null, [
                                createVNode("h3", { class: "text-base font-bold text-slate-900 dark:text-white leading-snug" }, toDisplayString(item.title), 1),
                                createVNode("p", { class: "mt-0.5 text-xs text-slate-500 dark:text-slate-400" }, toDisplayString(item.arch), 1)
                              ])
                            ]),
                            createVNode("span", { class: "shrink-0 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-blue-700 dark:text-blue-300" }, toDisplayString(item.downloadUrl && ((_a = latestMobileRelease.value) == null ? void 0 : _a.version) ? `v${latestMobileRelease.value.version}` : _ctx.$t("hoxi.download.mobileStatusBadge")), 1)
                          ]),
                          item.downloadUrl && latestMobileRelease.value ? (openBlock(), createBlock("dl", {
                            key: 0,
                            class: "mt-5 space-y-1.5 text-xs"
                          }, [
                            createVNode("div", { class: "flex items-center justify-between gap-3" }, [
                              createVNode("dt", { class: "text-slate-400 dark:text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.versionLabel")), 1),
                              createVNode("dd", { class: "font-mono font-semibold text-slate-900 dark:text-white" }, " v" + toDisplayString(latestMobileRelease.value.version), 1)
                            ]),
                            createVNode("div", { class: "flex items-center justify-between gap-3" }, [
                              createVNode("dt", { class: "text-slate-400 dark:text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.releasedLabel")), 1),
                              createVNode("dd", { class: "font-mono text-slate-600 dark:text-slate-300" }, toDisplayString(formatReleaseDate(latestMobileRelease.value.createdAt) || "\u2014"), 1)
                            ]),
                            item.sizeLabel ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "flex items-center justify-between gap-3"
                            }, [
                              createVNode("dt", { class: "text-slate-400 dark:text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.sizeLabel")), 1),
                              createVNode("dd", { class: "font-mono text-slate-600 dark:text-slate-300" }, toDisplayString(item.sizeLabel), 1)
                            ])) : createCommentVNode("", true),
                            item.shaShort ? (openBlock(), createBlock("div", {
                              key: 1,
                              class: "flex items-center justify-between gap-3"
                            }, [
                              createVNode("dt", { class: "text-slate-400 dark:text-slate-500" }, "SHA-256"),
                              createVNode("dd", {
                                class: "font-mono text-slate-600 dark:text-slate-300 truncate",
                                title: item.sha256 || void 0
                              }, toDisplayString(item.shaShort), 9, ["title"])
                            ])) : createCommentVNode("", true)
                          ])) : createCommentVNode("", true)
                        ]),
                        item.downloadUrl ? (openBlock(), createBlock("a", {
                          key: 0,
                          href: item.downloadUrl,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          class: "flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                        }, [
                          createVNode(_component_UIcon, {
                            name: "ph:download-simple-bold",
                            class: "w-4 h-4"
                          }),
                          createVNode("span", null, toDisplayString(item.title) + " \xB7 v" + toDisplayString((_b = latestMobileRelease.value) == null ? void 0 : _b.version), 1)
                        ], 8, ["href"])) : (openBlock(), createBlock("button", {
                          key: 1,
                          type: "button",
                          class: "flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-400/60 dark:hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer",
                          onClick: unref(openCommunity)
                        }, [
                          createVNode(_component_UIcon, {
                            name: "ph:bell-ringing-bold",
                            class: "w-4 h-4 text-blue-600 dark:text-blue-400"
                          }),
                          createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.mobileNotifyBtn")), 1)
                        ], 8, ["onClick"]))
                      ]);
                    }), 128))
                  ]),
                  createVNode("div", { class: "rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4" }, [
                    createVNode("div", { class: "space-y-1.5 max-w-2xl" }, [
                      createVNode("span", { class: "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-800/60 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:github-logo-bold",
                          class: "w-3.5 h-3.5"
                        }),
                        createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteBadge")), 1)
                      ]),
                      createVNode("h3", { class: "text-base font-bold text-slate-900 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteTitle")), 1),
                      createVNode("p", { class: "text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteDesc")), 1)
                    ]),
                    createVNode("a", {
                      href: "https://github.com/hoxiai/hoxi/releases",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      class: "shrink-0 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 transition-colors self-start md:self-center"
                    }, [
                      createVNode(_component_UIcon, {
                        name: "ph:download-simple-bold",
                        class: "w-4 h-4"
                      }),
                      createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteCta")), 1),
                      createVNode(_component_UIcon, {
                        name: "ph:arrow-up-right",
                        class: "w-3.5 h-3.5"
                      })
                    ])
                  ]),
                  createVNode("div", { class: "grid gap-4 md:grid-cols-3" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(mobileFeatures.value, (feat) => {
                      return openBlock(), createBlock("div", {
                        key: feat.key,
                        class: "rounded-2xl border border-slate-100 dark:border-slate-800/90 bg-slate-50/60 dark:bg-slate-900/40 p-5 space-y-2"
                      }, [
                        createVNode("div", { class: "flex items-center gap-2 text-slate-900 dark:text-white font-semibold text-sm" }, [
                          createVNode(_component_UIcon, {
                            name: feat.icon,
                            class: "w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0"
                          }, null, 8, ["name"]),
                          createVNode("span", null, toDisplayString(feat.title), 1)
                        ]),
                        createVNode("p", { class: "text-xs leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(feat.desc), 1)
                      ]);
                    }), 128))
                  ])
                ]),
                createVNode("section", { class: "space-y-6" }, [
                  createVNode("div", { class: "border-t border-slate-100 dark:border-slate-800 pt-8" }, [
                    createVNode("h2", { class: "text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight" }, toDisplayString(_ctx.$t("hoxi.download.historyTitle")), 1),
                    createVNode("p", { class: "mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.historySub")), 1)
                  ]),
                  releases.value.length ? (openBlock(), createBlock("ol", {
                    key: 0,
                    class: "space-y-8 md:space-y-10"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(releases.value, (release, index) => {
                      return openBlock(), createBlock("li", {
                        key: release.version || release.versionCode,
                        class: index === 0 ? "border-b border-slate-100 dark:border-slate-800 pb-8 md:pb-10" : ""
                      }, [
                        createVNode("div", { class: "flex flex-wrap items-center gap-x-3 gap-y-1" }, [
                          createVNode("h3", { class: "text-[17px] font-semibold leading-snug text-slate-800 dark:text-slate-200" }, " v" + toDisplayString(release.version), 1),
                          createVNode("span", { class: "text-xs font-mono text-slate-400 dark:text-slate-500" }, toDisplayString(formatReleaseDate(release.createdAt)), 1)
                        ]),
                        createVNode("p", { class: "mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400 whitespace-pre-line" }, toDisplayString(release.releaseNotes || _ctx.$t("hoxi.download.historyNoNotes")), 1),
                        createVNode("div", { class: "mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(releaseLinks(release), (link) => {
                            return openBlock(), createBlock("a", {
                              key: link.key,
                              href: link.url,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              class: "inline-flex items-center gap-1 text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                            }, [
                              createVNode(_component_UIcon, {
                                name: "ph:download-simple-bold",
                                class: "w-3.5 h-3.5"
                              }),
                              createVNode("span", null, toDisplayString(link.label), 1)
                            ], 8, ["href"]);
                          }), 128))
                        ])
                      ], 2);
                    }), 128))
                  ])) : (openBlock(), createBlock("p", {
                    key: 1,
                    class: "text-sm leading-7 text-slate-500 dark:text-slate-400"
                  }, toDisplayString(_ctx.$t("hoxi.download.historyEmpty")), 1))
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/pages/download.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=download-BMjjQLKb.mjs.map
