import __nuxt_component_0 from './HoxiContainer-DDAEb0_Y.mjs';
import { u as useI18n, v as useLocaleRouter, at as useFetch, bq as useSeoMeta, br as useJsonLd, n as _sfc_main$10 } from './server.mjs';
import __nuxt_component_2 from './HoxiChangelogEntry-ByQ2xssi.mjs';
import { defineComponent, computed, ref, withAsyncContext, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, createCommentVNode, renderList, createTextVNode, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHoxiCommunity } from './useHoxiCommunity-c3srS_pb.mjs';
import '../nitro/nitro.mjs';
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
import './release-notes-DoTQLmA3.mjs';

const githubReleasesUrl = "https://github.com/hoxiai/hoxi/releases";
const DEFAULT_VISIBLE_RELEASES = 3;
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
    const detectedOs = ref("mac");
    const activeOs = ref("mac");
    const activeBuildKey = ref("mac-arm64");
    const cliInstallTab = ref("unix");
    const cliCopied = ref(false);
    const shaCopied = ref(false);
    const showAllReleases = ref(false);
    const releaseQuery = computed(() => ({ lang: currentLocale.value }));
    const { data: releasesPayload } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/hoxi/releases",
      {
        key: "hoxi-releases-page",
        query: releaseQuery,
        watch: [currentLocale]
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
    const visibleReleases = computed(() => showAllReleases.value ? releases.value : releases.value.slice(0, DEFAULT_VISIBLE_RELEASES));
    const releaseDateLabel = computed(() => {
      var _a;
      return formatReleaseDate(((_a = latestRelease.value) == null ? void 0 : _a.createdAt) || "");
    });
    const osTabs = [
      { id: "mac", label: "macOS", icon: "ph:apple-logo" },
      { id: "windows", label: "Windows", icon: "ph:windows-logo" },
      { id: "linux", label: "Linux", icon: "ph:linux-logo" }
    ];
    const allBuildDescriptors = computed(() => [
      {
        key: "mac-arm64",
        os: "mac",
        icon: "ph:apple-logo",
        label: t("hoxi.download.assetMacArm64"),
        shortArch: "Apple Silicon (arm64)",
        archNote: t("hoxi.download.archMac"),
        format: "Apple Silicon \xB7 .dmg",
        ext: ".dmg",
        downloadLabel: t("hoxi.desktop.downloadMacArm64")
      },
      {
        key: "mac-x64",
        os: "mac",
        icon: "ph:apple-logo",
        label: t("hoxi.download.assetMacX64"),
        shortArch: "Intel (x64)",
        archNote: t("hoxi.download.archMacX64"),
        format: "Intel x64 \xB7 .dmg",
        ext: ".dmg",
        downloadLabel: t("hoxi.download.assetMacX64")
      },
      {
        key: "windows-x64",
        os: "windows",
        icon: "ph:windows-logo",
        label: t("hoxi.download.assetWindowsX64"),
        shortArch: "x64 (setup.exe)",
        archNote: t("hoxi.download.archWindows"),
        format: "Windows x64 \xB7 .exe",
        ext: ".exe",
        downloadLabel: t("hoxi.desktop.downloadWindows")
      },
      {
        key: "windows-arm64",
        os: "windows",
        icon: "ph:windows-logo",
        label: t("hoxi.download.assetWindowsArm64"),
        shortArch: "ARM64",
        archNote: t("hoxi.download.archWindowsArm64"),
        format: "Windows ARM64 \xB7 .exe",
        ext: ".exe",
        downloadLabel: t("hoxi.download.assetWindowsArm64")
      },
      {
        key: "linux-x64",
        os: "linux",
        icon: "ph:linux-logo",
        label: t("hoxi.download.assetLinuxX64"),
        shortArch: "x64 (.tar.gz)",
        archNote: t("hoxi.download.archLinux"),
        format: "Linux x64 \xB7 .tar.gz",
        ext: ".tar.gz",
        downloadLabel: t("hoxi.desktop.downloadLinux")
      }
    ]);
    function defaultBuildForOs(os) {
      if (os === "windows") return "windows-x64";
      if (os === "linux") return "linux-x64";
      return "mac-arm64";
    }
    function selectOs(os) {
      activeOs.value = os;
      activeBuildKey.value = defaultBuildForOs(os);
      cliInstallTab.value = os === "windows" ? "windows" : "unix";
    }
    function selectBuild(os, key) {
      activeOs.value = os;
      activeBuildKey.value = key;
      cliInstallTab.value = os === "windows" ? "windows" : "unix";
    }
    const currentOsVariants = computed(() => {
      const candidates = allBuildDescriptors.value.filter((item) => item.os === activeOs.value);
      const available = candidates.filter((item) => {
        var _a, _b, _c;
        return Boolean((_c = (_b = (_a = latestRelease.value) == null ? void 0 : _a.platforms) == null ? void 0 : _b[item.key]) == null ? void 0 : _c.downloadUrl);
      });
      return available.length > 0 ? available : [candidates[0]];
    });
    const activeBuild = computed(() => {
      const found = allBuildDescriptors.value.find((item) => item.key === activeBuildKey.value);
      return found || allBuildDescriptors.value[0];
    });
    const activeInfo = computed(() => {
      var _a, _b;
      return ((_b = (_a = latestRelease.value) == null ? void 0 : _a.platforms) == null ? void 0 : _b[activeBuild.value.key]) || null;
    });
    const activeDownloadUrl = computed(() => {
      var _a;
      const info = activeInfo.value;
      if (!(info == null ? void 0 : info.downloadUrl)) return "";
      return info.downloadUrl || ((_a = info.mirrors) == null ? void 0 : _a.global) || "";
    });
    const activeAlternateMirror = computed(() => {
      var _a, _b;
      const info = activeInfo.value;
      if (!(info == null ? void 0 : info.downloadUrl)) return "";
      if (((_a = info.mirrors) == null ? void 0 : _a.global) && info.mirrors.global !== info.downloadUrl) return info.mirrors.global;
      if (((_b = info.mirrors) == null ? void 0 : _b.cdn) && info.mirrors.cdn !== info.downloadUrl) return info.mirrors.cdn;
      return "";
    });
    const activeSizeLabel = computed(() => {
      var _a;
      return formatBytes((_a = activeInfo.value) == null ? void 0 : _a.size);
    });
    const activeMinSystemNote = computed(() => {
      var _a;
      const minimum = (_a = latestRelease.value) == null ? void 0 : _a.minimumMacOS;
      return activeOs.value === "mac" && minimum ? t("hoxi.download.minSystem", { version: minimum }) : "";
    });
    const packageMatrix = computed(() => {
      const coreKeys = ["mac-arm64", "windows-x64", "linux-x64"];
      return allBuildDescriptors.value.filter((item) => {
        var _a, _b, _c;
        return coreKeys.includes(item.key) || Boolean((_c = (_b = (_a = latestRelease.value) == null ? void 0 : _a.platforms) == null ? void 0 : _b[item.key]) == null ? void 0 : _c.downloadUrl);
      }).map((item) => {
        var _a, _b, _c, _d;
        const info = (_b = (_a = latestRelease.value) == null ? void 0 : _a.platforms) == null ? void 0 : _b[item.key];
        const url = (info == null ? void 0 : info.downloadUrl) || ((_c = info == null ? void 0 : info.mirrors) == null ? void 0 : _c.global) || "";
        const fileExt = ((_d = info == null ? void 0 : info.filename) == null ? void 0 : _d.endsWith(".zip")) ? ".zip" : item.ext;
        return {
          ...item,
          ext: fileExt,
          downloadUrl: url,
          sizeLabel: formatBytes(info == null ? void 0 : info.size)
        };
      });
    });
    const activeCliCommand = computed(() => cliInstallTab.value === "windows" ? "irm https://raw.githubusercontent.com/hoxiai/hoxi/main/scripts/install.ps1 | iex" : "curl -fsSL https://raw.githubusercontent.com/hoxiai/hoxi/main/scripts/install.sh | sh");
    async function copyCliCommand() {
      return;
    }
    async function copySha(value) {
      return;
    }
    function formatBytes(bytes) {
      if (typeof bytes !== "number" || bytes <= 0) return "";
      const mb = bytes / 1024 / 1024;
      return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;
    }
    function shortSha(sha) {
      return sha ? `${sha.slice(0, 10)}\u2026${sha.slice(-6)}` : "";
    }
    function formatReleaseDate(value) {
      return value ? value.slice(0, 10) : "";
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
          sizeLabel: formatBytes(info == null ? void 0 : info.size)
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
    useSeoMeta({
      title: () => t("hoxi.download.seoTitle"),
      description: () => t("hoxi.download.seoDescription"),
      ogTitle: () => t("hoxi.download.seoTitle"),
      ogDescription: () => t("hoxi.download.seoDescription"),
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterTitle: () => t("hoxi.download.seoTitle"),
      twitterDescription: () => t("hoxi.download.seoDescription"),
      keywords: () => isZhFamily.value ? "Hoxi \u4E0B\u8F7D,Hoxi Desktop,Hoxi macOS,Hoxi Windows,Hoxi Linux,AI \u7F16\u7A0B\u5DE5\u5177\u4E0B\u8F7D,Claude Code \u5BA2\u6237\u7AEF,Hoxi \u624B\u673A\u7AEF" : "Download Hoxi,Hoxi Desktop,Hoxi macOS,Hoxi Windows,Hoxi Linux,AI coding workbench,Claude Code GUI,Hoxi Remote"
    });
    useJsonLd("hoxi-download-jsonld", computed(() => {
      var _a;
      return [
        {
          "@type": "SoftwareApplication",
          name: "Hoxi Desktop",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: ((_a = latestRelease.value) == null ? void 0 : _a.version) || void 0,
          datePublished: releaseDateLabel.value || void 0,
          downloadUrl: activeDownloadUrl.value || githubReleasesUrl,
          description: t("hoxi.download.seoDescription"),
          url: localePath("/download"),
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
          }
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
      const _component_UIcon = _sfc_main$10;
      const _component_HoxiChangelogEntry = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="w-full relative overflow-hidden bg-white dark:bg-slate-950 pt-8 pb-12 md:pt-12 md:pb-16 border-b border-slate-200/70 dark:border-slate-900"><div class="pointer-events-none absolute left-1/2 -top-36 -translate-x-1/2 h-[300px] w-[640px] rounded-full bg-blue-500/8 dark:bg-blue-500/12 blur-3xl"></div><div class="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40 dark:opacity-35 [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"></div>`);
      _push(ssrRenderComponent(_component_HoxiContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
          if (_push2) {
            _push2(`<div class="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"${_scopeId}><div class="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] px-3 py-1 font-mono text-xs text-slate-600 dark:text-slate-300 mb-5"${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"${_scopeId}></span><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.heroEyebrow"))}</span>`);
            if ((_a = latestRelease.value) == null ? void 0 : _a.version) {
              _push2(`<!--[--><span class="text-slate-300 dark:text-slate-700"${_scopeId}>|</span><span class="font-semibold text-blue-600 dark:text-blue-400"${_scopeId}> v${ssrInterpolate(latestRelease.value.version)}</span>`);
              if (releaseDateLabel.value) {
                _push2(`<span class="hidden sm:inline text-slate-400 dark:text-slate-500"${_scopeId}> \xB7 ${ssrInterpolate(releaseDateLabel.value)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><h1 class="text-3xl sm:text-5xl font-extrabold tracking-tighter text-slate-950 dark:text-white leading-[1.08]"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.title"))}</h1><p class="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.subtitle"))}</p></div><div class="relative z-10 mt-8 md:mt-10 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-4 items-stretch text-left"${_scopeId}><article class="min-w-0 rounded-[14px] border border-slate-800/90 bg-[#0b0d12] text-white p-6 sm:p-7 md:p-8 flex flex-col justify-between gap-6"${_scopeId}><div class="space-y-5"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-3"${_scopeId}><div class="inline-flex flex-wrap items-center gap-1.5"${_scopeId}><!--[-->`);
            ssrRenderList(osTabs, (os) => {
              _push2(`<button type="button" class="${ssrRenderClass([activeOs.value === os.id ? "bg-blue-600/20 border-blue-500 text-blue-400 font-semibold" : "bg-[#12151e] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700", "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer"])}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: os.icon,
                class: "w-3.5 h-3.5 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(os.label)}</span>`);
              if (detectedOs.value === os.id) {
                _push2(`<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"${ssrRenderAttr("title", _ctx.$t("hoxi.download.detectedDevice"))}${_scopeId}></span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</button>`);
            });
            _push2(`<!--]--></div>`);
            if (detectedOs.value === activeOs.value) {
              _push2(`<span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300"${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-emerald-400"${_scopeId}></span><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.currentDevice"))}</span></span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="space-y-2.5"${_scopeId}><div class="flex flex-wrap items-baseline gap-x-3 gap-y-1"${_scopeId}><h2 class="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-white"${_scopeId}>${ssrInterpolate(activeBuild.value.label)}</h2>`);
            if ((_b = latestRelease.value) == null ? void 0 : _b.version) {
              _push2(`<span class="font-mono text-sm text-blue-400"${_scopeId}> v${ssrInterpolate(latestRelease.value.version)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><p class="text-xs sm:text-sm text-slate-400 leading-relaxed"${_scopeId}>${ssrInterpolate(activeBuild.value.archNote)} `);
            if (activeMinSystemNote.value) {
              _push2(`<!--[--> \xB7 ${ssrInterpolate(activeMinSystemNote.value)}<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</p>`);
            if (currentOsVariants.value.length > 1) {
              _push2(`<div class="pt-1 flex flex-wrap items-center gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(currentOsVariants.value, (variant) => {
                _push2(`<button type="button" class="${ssrRenderClass([activeBuildKey.value === variant.key ? "border-slate-500 bg-slate-800 text-white font-semibold" : "border-slate-800 bg-[#12151e] text-slate-400 hover:border-slate-700 hover:text-slate-200", "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer"])}"${_scopeId}>${ssrInterpolate(variant.shortArch)}</button>`);
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="pt-1 flex flex-wrap items-center gap-3.5"${_scopeId}>`);
            if (activeDownloadUrl.value) {
              _push2(`<a${ssrRenderAttr("href", activeDownloadUrl.value)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors cursor-pointer"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:download-simple-bold",
                class: "w-4 h-4 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(activeBuild.value.downloadLabel)}</span></a>`);
            } else {
              _push2(`<a${ssrRenderAttr("href", githubReleasesUrl)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors cursor-pointer"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.browseReleases"))}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-up-right",
                class: "w-4 h-4 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`</a>`);
            }
            if (activeAlternateMirror.value) {
              _push2(`<a${ssrRenderAttr("href", activeAlternateMirror.value)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 py-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.altMirror"))}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-up-right",
                class: "w-3.5 h-3.5"
              }, null, _parent2, _scopeId));
              _push2(`</a>`);
            } else {
              _push2(`<a${ssrRenderAttr("href", githubReleasesUrl)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 py-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.githubAllReleases"))}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-up-right",
                class: "w-3.5 h-3.5"
              }, null, _parent2, _scopeId));
              _push2(`</a>`);
            }
            _push2(`</div></div><div class="rounded-xl border border-slate-800/90 bg-[#10131b] p-4 space-y-3"${_scopeId}><dl class="grid grid-cols-3 gap-3 text-xs"${_scopeId}><div class="min-w-0"${_scopeId}><dt class="font-mono text-[10px] uppercase tracking-wider text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.versionLabel"))}</dt><dd class="mt-0.5 font-mono font-semibold text-slate-200 truncate"${_scopeId}>${ssrInterpolate(((_c = latestRelease.value) == null ? void 0 : _c.version) ? `v${latestRelease.value.version}` : "\u2014")}</dd></div><div class="min-w-0"${_scopeId}><dt class="font-mono text-[10px] uppercase tracking-wider text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.sizeLabel"))}</dt><dd class="mt-0.5 font-mono font-semibold text-slate-200 truncate"${_scopeId}>${ssrInterpolate(activeSizeLabel.value || "\u2014")}</dd></div><div class="min-w-0"${_scopeId}><dt class="font-mono text-[10px] uppercase tracking-wider text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.releasedLabel"))}</dt><dd class="mt-0.5 font-mono font-semibold text-slate-200 truncate"${_scopeId}>${ssrInterpolate(releaseDateLabel.value || "\u2014")}</dd></div></dl><div class="border-t border-slate-800/80 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono"${_scopeId}>`);
            if ((_d = activeInfo.value) == null ? void 0 : _d.filename) {
              _push2(`<span class="min-w-0 truncate text-slate-300"${ssrRenderAttr("title", activeInfo.value.filename)}${_scopeId}>${ssrInterpolate(activeInfo.value.filename)}</span>`);
            } else {
              _push2(`<span class="text-slate-500"${_scopeId}>${ssrInterpolate(activeBuild.value.format)}</span>`);
            }
            if ((_e = activeInfo.value) == null ? void 0 : _e.sha256) {
              _push2(`<button type="button" class="shrink-0 inline-flex items-center gap-1.5 rounded-md border border-slate-700/90 bg-[#161a24] hover:border-blue-500/70 hover:text-blue-300 px-2.5 py-1 text-[11px] text-slate-300 transition-colors cursor-pointer"${ssrRenderAttr("title", activeInfo.value.sha256)}${_scopeId}><span class="text-slate-500"${_scopeId}>SHA-256</span><span${_scopeId}>${ssrInterpolate(shortSha(activeInfo.value.sha256))}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: shaCopied.value ? "ph:check-bold" : "ph:copy-bold",
                class: "w-3.5 h-3.5 text-blue-400"
              }, null, _parent2, _scopeId));
              if (shaCopied.value) {
                _push2(`<span class="text-emerald-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.shaCopied"))}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><p class="text-[11px] leading-relaxed text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.checksumNote"))}</p></div></article><div class="min-w-0 flex flex-col gap-4"${_scopeId}><div class="min-w-0 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#0d0f14] p-5 space-y-3"${_scopeId}><div class="flex items-start justify-between gap-3"${_scopeId}><div class="min-w-0"${_scopeId}><h3 class="font-mono text-sm font-semibold text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliTitle"))}</h3><p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliSubtitle"))}</p></div><div class="inline-flex shrink-0 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-0.5 font-mono text-[11px]"${_scopeId}><button type="button" class="${ssrRenderClass([cliInstallTab.value === "unix" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white", "rounded-md px-2.5 py-1 transition-colors cursor-pointer"])}"${_scopeId}> Unix </button><button type="button" class="${ssrRenderClass([cliInstallTab.value === "windows" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white", "rounded-md px-2.5 py-1 transition-colors cursor-pointer"])}"${_scopeId}> PowerShell </button></div></div><div class="min-w-0 flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b0d12] pl-3.5 pr-2 py-2 font-mono text-[11px] sm:text-xs text-slate-200"${_scopeId}><div class="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden"${_scopeId}><code class="whitespace-nowrap select-all"${_scopeId}>${ssrInterpolate(activeCliCommand.value)}</code></div><button type="button" class="shrink-0 inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#12151e] hover:border-blue-500 hover:text-blue-400 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors cursor-pointer"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: cliCopied.value ? "ph:check-bold" : "ph:copy-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(cliCopied.value ? _ctx.$t("hoxi.download.cliCopied") : _ctx.$t("hoxi.download.cliCopy"))}</span></button></div><p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliNote"))}</p></div><div class="min-w-0 flex-1 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] p-5 flex flex-col justify-between gap-3"${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}><h3 class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.allPackagesTitle"))}</h3><span class="shrink-0 font-mono text-[11px] text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.allPackagesSub"))}</span></div><ul class="divide-y divide-slate-100 dark:divide-slate-800/80"${_scopeId}><!--[-->`);
            ssrRenderList(packageMatrix.value, (row) => {
              _push2(`<li class="py-2 first:pt-0.5 last:pb-0 flex items-center justify-between gap-3 min-w-0"${_scopeId}><button type="button" class="flex items-center gap-2.5 min-w-0 flex-1 text-left group cursor-pointer"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: row.icon,
                class: ["w-4 h-4 shrink-0 transition-colors", activeBuildKey.value === row.key ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300"]
              }, null, _parent2, _scopeId));
              _push2(`<div class="min-w-0"${_scopeId}><p class="${ssrRenderClass([activeBuildKey.value === row.key ? "text-blue-600 dark:text-blue-400" : "text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400", "text-xs sm:text-[13px] font-semibold truncate transition-colors"])}"${_scopeId}>${ssrInterpolate(row.label)}</p><p class="font-mono text-[11px] text-slate-400 dark:text-slate-500 truncate"${_scopeId}>${ssrInterpolate(row.format)}`);
              if (row.sizeLabel) {
                _push2(`<!--[--> \xB7 ${ssrInterpolate(row.sizeLabel)}<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</p></div></button>`);
              if (row.downloadUrl) {
                _push2(`<a${ssrRenderAttr("href", row.downloadUrl)} target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:download-simple-bold",
                  class: "w-3.5 h-3.5"
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>${ssrInterpolate(row.ext)}</span></a>`);
              } else {
                _push2(`<a${ssrRenderAttr("href", githubReleasesUrl)} target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"${_scopeId}><span${_scopeId}>Releases</span>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:arrow-up-right",
                  class: "w-3 h-3"
                }, null, _parent2, _scopeId));
                _push2(`</a>`);
              }
              _push2(`</li>`);
            });
            _push2(`<!--]--></ul></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center" }, [
                createVNode("div", { class: "inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] px-3 py-1 font-mono text-xs text-slate-600 dark:text-slate-300 mb-5" }, [
                  createVNode("span", { class: "h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" }),
                  createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.heroEyebrow")), 1),
                  ((_f = latestRelease.value) == null ? void 0 : _f.version) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    createVNode("span", { class: "text-slate-300 dark:text-slate-700" }, "|"),
                    createVNode("span", { class: "font-semibold text-blue-600 dark:text-blue-400" }, " v" + toDisplayString(latestRelease.value.version), 1),
                    releaseDateLabel.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "hidden sm:inline text-slate-400 dark:text-slate-500"
                    }, " \xB7 " + toDisplayString(releaseDateLabel.value), 1)) : createCommentVNode("", true)
                  ], 64)) : createCommentVNode("", true)
                ]),
                createVNode("h1", { class: "text-3xl sm:text-5xl font-extrabold tracking-tighter text-slate-950 dark:text-white leading-[1.08]" }, toDisplayString(_ctx.$t("hoxi.download.title")), 1),
                createVNode("p", { class: "mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.subtitle")), 1)
              ]),
              createVNode("div", { class: "relative z-10 mt-8 md:mt-10 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-4 items-stretch text-left" }, [
                createVNode("article", { class: "min-w-0 rounded-[14px] border border-slate-800/90 bg-[#0b0d12] text-white p-6 sm:p-7 md:p-8 flex flex-col justify-between gap-6" }, [
                  createVNode("div", { class: "space-y-5" }, [
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3" }, [
                      createVNode("div", { class: "inline-flex flex-wrap items-center gap-1.5" }, [
                        (openBlock(), createBlock(Fragment, null, renderList(osTabs, (os) => {
                          return createVNode("button", {
                            key: os.id,
                            type: "button",
                            class: ["inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer", activeOs.value === os.id ? "bg-blue-600/20 border-blue-500 text-blue-400 font-semibold" : "bg-[#12151e] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"],
                            onClick: ($event) => selectOs(os.id)
                          }, [
                            createVNode(_component_UIcon, {
                              name: os.icon,
                              class: "w-3.5 h-3.5 shrink-0"
                            }, null, 8, ["name"]),
                            createVNode("span", null, toDisplayString(os.label), 1),
                            detectedOs.value === os.id ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "h-1.5 w-1.5 rounded-full bg-emerald-400",
                              title: _ctx.$t("hoxi.download.detectedDevice")
                            }, null, 8, ["title"])) : createCommentVNode("", true)
                          ], 10, ["onClick"]);
                        }), 64))
                      ]),
                      detectedOs.value === activeOs.value ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300"
                      }, [
                        createVNode("span", { class: "h-1.5 w-1.5 rounded-full bg-emerald-400" }),
                        createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.currentDevice")), 1)
                      ])) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "space-y-2.5" }, [
                      createVNode("div", { class: "flex flex-wrap items-baseline gap-x-3 gap-y-1" }, [
                        createVNode("h2", { class: "font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-white" }, toDisplayString(activeBuild.value.label), 1),
                        ((_g = latestRelease.value) == null ? void 0 : _g.version) ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "font-mono text-sm text-blue-400"
                        }, " v" + toDisplayString(latestRelease.value.version), 1)) : createCommentVNode("", true)
                      ]),
                      createVNode("p", { class: "text-xs sm:text-sm text-slate-400 leading-relaxed" }, [
                        createTextVNode(toDisplayString(activeBuild.value.archNote) + " ", 1),
                        activeMinSystemNote.value ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                          createTextVNode(" \xB7 " + toDisplayString(activeMinSystemNote.value), 1)
                        ], 64)) : createCommentVNode("", true)
                      ]),
                      currentOsVariants.value.length > 1 ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "pt-1 flex flex-wrap items-center gap-2"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(currentOsVariants.value, (variant) => {
                          return openBlock(), createBlock("button", {
                            key: variant.key,
                            type: "button",
                            class: ["rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer", activeBuildKey.value === variant.key ? "border-slate-500 bg-slate-800 text-white font-semibold" : "border-slate-800 bg-[#12151e] text-slate-400 hover:border-slate-700 hover:text-slate-200"],
                            onClick: ($event) => activeBuildKey.value = variant.key
                          }, toDisplayString(variant.shortArch), 11, ["onClick"]);
                        }), 128))
                      ])) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "pt-1 flex flex-wrap items-center gap-3.5" }, [
                      activeDownloadUrl.value ? (openBlock(), createBlock("a", {
                        key: 0,
                        href: activeDownloadUrl.value,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "inline-flex items-center gap-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors cursor-pointer"
                      }, [
                        createVNode(_component_UIcon, {
                          name: "ph:download-simple-bold",
                          class: "w-4 h-4 shrink-0"
                        }),
                        createVNode("span", null, toDisplayString(activeBuild.value.downloadLabel), 1)
                      ], 8, ["href"])) : (openBlock(), createBlock("a", {
                        key: 1,
                        href: githubReleasesUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors cursor-pointer"
                      }, [
                        createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.browseReleases")), 1),
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-up-right",
                          class: "w-4 h-4 shrink-0"
                        })
                      ])),
                      activeAlternateMirror.value ? (openBlock(), createBlock("a", {
                        key: 2,
                        href: activeAlternateMirror.value,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "inline-flex items-center gap-1.5 py-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"
                      }, [
                        createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.altMirror")), 1),
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-up-right",
                          class: "w-3.5 h-3.5"
                        })
                      ], 8, ["href"])) : (openBlock(), createBlock("a", {
                        key: 3,
                        href: githubReleasesUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "inline-flex items-center gap-1.5 py-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"
                      }, [
                        createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.githubAllReleases")), 1),
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-up-right",
                          class: "w-3.5 h-3.5"
                        })
                      ]))
                    ])
                  ]),
                  createVNode("div", { class: "rounded-xl border border-slate-800/90 bg-[#10131b] p-4 space-y-3" }, [
                    createVNode("dl", { class: "grid grid-cols-3 gap-3 text-xs" }, [
                      createVNode("div", { class: "min-w-0" }, [
                        createVNode("dt", { class: "font-mono text-[10px] uppercase tracking-wider text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.versionLabel")), 1),
                        createVNode("dd", { class: "mt-0.5 font-mono font-semibold text-slate-200 truncate" }, toDisplayString(((_h = latestRelease.value) == null ? void 0 : _h.version) ? `v${latestRelease.value.version}` : "\u2014"), 1)
                      ]),
                      createVNode("div", { class: "min-w-0" }, [
                        createVNode("dt", { class: "font-mono text-[10px] uppercase tracking-wider text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.sizeLabel")), 1),
                        createVNode("dd", { class: "mt-0.5 font-mono font-semibold text-slate-200 truncate" }, toDisplayString(activeSizeLabel.value || "\u2014"), 1)
                      ]),
                      createVNode("div", { class: "min-w-0" }, [
                        createVNode("dt", { class: "font-mono text-[10px] uppercase tracking-wider text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.releasedLabel")), 1),
                        createVNode("dd", { class: "mt-0.5 font-mono font-semibold text-slate-200 truncate" }, toDisplayString(releaseDateLabel.value || "\u2014"), 1)
                      ])
                    ]),
                    createVNode("div", { class: "border-t border-slate-800/80 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono" }, [
                      ((_i = activeInfo.value) == null ? void 0 : _i.filename) ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "min-w-0 truncate text-slate-300",
                        title: activeInfo.value.filename
                      }, toDisplayString(activeInfo.value.filename), 9, ["title"])) : (openBlock(), createBlock("span", {
                        key: 1,
                        class: "text-slate-500"
                      }, toDisplayString(activeBuild.value.format), 1)),
                      ((_j = activeInfo.value) == null ? void 0 : _j.sha256) ? (openBlock(), createBlock("button", {
                        key: 2,
                        type: "button",
                        class: "shrink-0 inline-flex items-center gap-1.5 rounded-md border border-slate-700/90 bg-[#161a24] hover:border-blue-500/70 hover:text-blue-300 px-2.5 py-1 text-[11px] text-slate-300 transition-colors cursor-pointer",
                        title: activeInfo.value.sha256,
                        onClick: ($event) => copySha(activeInfo.value.sha256)
                      }, [
                        createVNode("span", { class: "text-slate-500" }, "SHA-256"),
                        createVNode("span", null, toDisplayString(shortSha(activeInfo.value.sha256)), 1),
                        createVNode(_component_UIcon, {
                          name: shaCopied.value ? "ph:check-bold" : "ph:copy-bold",
                          class: "w-3.5 h-3.5 text-blue-400"
                        }, null, 8, ["name"]),
                        shaCopied.value ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-emerald-400"
                        }, toDisplayString(_ctx.$t("hoxi.download.shaCopied")), 1)) : createCommentVNode("", true)
                      ], 8, ["title", "onClick"])) : createCommentVNode("", true)
                    ]),
                    createVNode("p", { class: "text-[11px] leading-relaxed text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.checksumNote")), 1)
                  ])
                ]),
                createVNode("div", { class: "min-w-0 flex flex-col gap-4" }, [
                  createVNode("div", { class: "min-w-0 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#0d0f14] p-5 space-y-3" }, [
                    createVNode("div", { class: "flex items-start justify-between gap-3" }, [
                      createVNode("div", { class: "min-w-0" }, [
                        createVNode("h3", { class: "font-mono text-sm font-semibold text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.download.cliTitle")), 1),
                        createVNode("p", { class: "mt-0.5 text-xs text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.cliSubtitle")), 1)
                      ]),
                      createVNode("div", { class: "inline-flex shrink-0 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-0.5 font-mono text-[11px]" }, [
                        createVNode("button", {
                          type: "button",
                          class: ["rounded-md px-2.5 py-1 transition-colors cursor-pointer", cliInstallTab.value === "unix" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"],
                          onClick: ($event) => cliInstallTab.value = "unix"
                        }, " Unix ", 10, ["onClick"]),
                        createVNode("button", {
                          type: "button",
                          class: ["rounded-md px-2.5 py-1 transition-colors cursor-pointer", cliInstallTab.value === "windows" ? "bg-slate-900 text-white dark:bg-blue-600 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"],
                          onClick: ($event) => cliInstallTab.value = "windows"
                        }, " PowerShell ", 10, ["onClick"])
                      ])
                    ]),
                    createVNode("div", { class: "min-w-0 flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b0d12] pl-3.5 pr-2 py-2 font-mono text-[11px] sm:text-xs text-slate-200" }, [
                      createVNode("div", { class: "min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" }, [
                        createVNode("code", { class: "whitespace-nowrap select-all" }, toDisplayString(activeCliCommand.value), 1)
                      ]),
                      createVNode("button", {
                        type: "button",
                        class: "shrink-0 inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#12151e] hover:border-blue-500 hover:text-blue-400 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors cursor-pointer",
                        onClick: copyCliCommand
                      }, [
                        createVNode(_component_UIcon, {
                          name: cliCopied.value ? "ph:check-bold" : "ph:copy-bold",
                          class: "w-3.5 h-3.5"
                        }, null, 8, ["name"]),
                        createVNode("span", null, toDisplayString(cliCopied.value ? _ctx.$t("hoxi.download.cliCopied") : _ctx.$t("hoxi.download.cliCopy")), 1)
                      ])
                    ]),
                    createVNode("p", { class: "text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed" }, toDisplayString(_ctx.$t("hoxi.download.cliNote")), 1)
                  ]),
                  createVNode("div", { class: "min-w-0 flex-1 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] p-5 flex flex-col justify-between gap-3" }, [
                    createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                      createVNode("h3", { class: "font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.allPackagesTitle")), 1),
                      createVNode("span", { class: "shrink-0 font-mono text-[11px] text-slate-400 dark:text-slate-500" }, toDisplayString(_ctx.$t("hoxi.download.allPackagesSub")), 1)
                    ]),
                    createVNode("ul", { class: "divide-y divide-slate-100 dark:divide-slate-800/80" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(packageMatrix.value, (row) => {
                        return openBlock(), createBlock("li", {
                          key: row.key,
                          class: "py-2 first:pt-0.5 last:pb-0 flex items-center justify-between gap-3 min-w-0"
                        }, [
                          createVNode("button", {
                            type: "button",
                            class: "flex items-center gap-2.5 min-w-0 flex-1 text-left group cursor-pointer",
                            onClick: ($event) => selectBuild(row.os, row.key)
                          }, [
                            createVNode(_component_UIcon, {
                              name: row.icon,
                              class: ["w-4 h-4 shrink-0 transition-colors", activeBuildKey.value === row.key ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500 group-hover:text-slate-700 dark:group-hover:text-slate-300"]
                            }, null, 8, ["name", "class"]),
                            createVNode("div", { class: "min-w-0" }, [
                              createVNode("p", {
                                class: ["text-xs sm:text-[13px] font-semibold truncate transition-colors", activeBuildKey.value === row.key ? "text-blue-600 dark:text-blue-400" : "text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400"]
                              }, toDisplayString(row.label), 3),
                              createVNode("p", { class: "font-mono text-[11px] text-slate-400 dark:text-slate-500 truncate" }, [
                                createTextVNode(toDisplayString(row.format), 1),
                                row.sizeLabel ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                                  createTextVNode(" \xB7 " + toDisplayString(row.sizeLabel), 1)
                                ], 64)) : createCommentVNode("", true)
                              ])
                            ])
                          ], 8, ["onClick"]),
                          row.downloadUrl ? (openBlock(), createBlock("a", {
                            key: 0,
                            href: row.downloadUrl,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            class: "shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
                          }, [
                            createVNode(_component_UIcon, {
                              name: "ph:download-simple-bold",
                              class: "w-3.5 h-3.5"
                            }),
                            createVNode("span", null, toDisplayString(row.ext), 1)
                          ], 8, ["href"])) : (openBlock(), createBlock("a", {
                            key: 1,
                            href: githubReleasesUrl,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            class: "shrink-0 inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                          }, [
                            createVNode("span", null, "Releases"),
                            createVNode(_component_UIcon, {
                              name: "ph:arrow-up-right",
                              class: "w-3 h-3"
                            })
                          ]))
                        ]);
                      }), 128))
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section>`);
      _push(ssrRenderComponent(_component_HoxiContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-12 md:py-16 space-y-16 md:space-y-20"${_scopeId}><section id="mobile" class="scroll-mt-24 space-y-6"${_scopeId}><div class="max-w-2xl space-y-2"${_scopeId}><p class="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400"${_scopeId}>${ssrInterpolate(latestMobileRelease.value ? `MOBILE \xB7 v${latestMobileRelease.value.version} \xB7 ${formatReleaseDate(latestMobileRelease.value.createdAt)}` : _ctx.$t("hoxi.download.mobileBadge"))}</p><h2 class="text-2xl md:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileTitle"))}</h2><p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileSubtitle"))}</p></div><div class="grid gap-4 lg:grid-cols-2"${_scopeId}><article class="min-w-0 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] p-6 flex flex-col justify-between gap-6"${_scopeId}><div class="space-y-4"${_scopeId}><div class="divide-y divide-slate-100 dark:divide-slate-800/80"${_scopeId}><!--[-->`);
            ssrRenderList(mobilePlatforms.value, (item) => {
              var _a, _b;
              _push2(`<div class="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"${_scopeId}><div class="flex items-start gap-3 min-w-0"${_scopeId}><span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/90"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: item.icon,
                class: "w-5 h-5 text-blue-600 dark:text-blue-400"
              }, null, _parent2, _scopeId));
              _push2(`</span><div class="min-w-0"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><h3 class="text-sm sm:text-[15px] font-bold text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(item.title)}</h3><span class="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(item.downloadUrl && ((_a = latestMobileRelease.value) == null ? void 0 : _a.version) ? `v${latestMobileRelease.value.version}` : _ctx.$t("hoxi.download.mobileStatusBadge"))}</span></div><p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed"${_scopeId}>${ssrInterpolate(item.arch)} `);
              if (item.sizeLabel) {
                _push2(`<!--[--> \xB7 ${ssrInterpolate(item.sizeLabel)}<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</p></div></div>`);
              if (item.downloadUrl) {
                _push2(`<a${ssrRenderAttr("href", item.downloadUrl)} target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors self-start sm:self-center"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:download-simple-bold",
                  class: "w-3.5 h-3.5"
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>v${ssrInterpolate((_b = latestMobileRelease.value) == null ? void 0 : _b.version)}</span></a>`);
              } else {
                _push2(`<button type="button" class="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer self-start sm:self-center"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:bell-ringing-bold",
                  class: "w-3.5 h-3.5 text-blue-600 dark:text-blue-400"
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileNotifyBtn"))}</span></button>`);
              }
              _push2(`</div>`);
            });
            _push2(`<!--]--></div></div><ul class="border-t border-slate-100 dark:border-slate-800/80 pt-4 grid gap-2 sm:grid-cols-3 text-xs text-slate-500 dark:text-slate-400"${_scopeId}><!--[-->`);
            ssrRenderList(mobileFeatures.value, (feat) => {
              _push2(`<li class="flex items-center gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: feat.icon,
                class: "w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-blue-400"
              }, null, _parent2, _scopeId));
              _push2(`<span class="truncate"${ssrRenderAttr("title", feat.desc)}${_scopeId}>${ssrInterpolate(feat.title)}</span></li>`);
            });
            _push2(`<!--]--></ul></article><article class="min-w-0 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#0d0f14] p-6 flex flex-col justify-between gap-6"${_scopeId}><div class="space-y-3"${_scopeId}><span class="inline-flex items-center gap-1.5 rounded-md border border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:github-logo-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteBadge"))}</span></span><h3 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteTitle"))}</h3><p class="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteDesc"))}</p></div><div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/70 dark:border-slate-800/80"${_scopeId}><span class="font-mono text-xs text-slate-500 dark:text-slate-400"${_scopeId}> Apache-2.0 \xB7 Android APK + iOS Source </span><a${ssrRenderAttr("href", githubReleasesUrl)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:download-simple-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteCta"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-up-right",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`</a></div></article></div></section><section id="changelog" class="scroll-mt-24 border-t border-slate-200/70 dark:border-slate-800/80 pt-12 md:pt-14 space-y-6"${_scopeId}><div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4"${_scopeId}><div class="space-y-1.5"${_scopeId}><p class="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400"${_scopeId}> CHANGELOG </p><h2 class="text-2xl md:text-3xl font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.historyTitle"))}</h2><p class="text-sm leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.historySub"))}</p></div><a${ssrRenderAttr("href", githubReleasesUrl)} target="_blank" rel="noopener noreferrer" class="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-3.5 py-2 font-mono text-xs text-slate-600 dark:text-slate-300 transition-colors self-start sm:self-auto"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:github-logo-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.githubAllReleases"))}</span>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:arrow-up-right",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`</a></div>`);
            if (visibleReleases.value.length) {
              _push2(`<div class="divide-y divide-slate-200/70 dark:divide-slate-800/80"${_scopeId}><!--[-->`);
              ssrRenderList(visibleReleases.value, (release, index) => {
                _push2(ssrRenderComponent(_component_HoxiChangelogEntry, {
                  key: `${release.version || release.versionCode}-${release.lang || currentLocale.value}`,
                  release,
                  "is-latest": index === 0
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (releases.value.length > DEFAULT_VISIBLE_RELEASES) {
              _push2(`<div class="pt-2 flex justify-center"${_scopeId}><button type="button" class="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"${_scopeId}><span${_scopeId}>${ssrInterpolate(showAllReleases.value ? _ctx.$t("hoxi.download.showFewerReleases") : _ctx.$t("hoxi.download.showAllReleases", { count: releases.value.length }))}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: showAllReleases.value ? "ph:caret-up-bold" : "ph:caret-down-bold",
                class: "w-3.5 h-3.5"
              }, null, _parent2, _scopeId));
              _push2(`</button></div>`);
            } else if (!releases.value.length) {
              _push2(`<p class="text-sm leading-7 text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.historyEmpty"))}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</section></div>`);
          } else {
            return [
              createVNode("div", { class: "py-12 md:py-16 space-y-16 md:space-y-20" }, [
                createVNode("section", {
                  id: "mobile",
                  class: "scroll-mt-24 space-y-6"
                }, [
                  createVNode("div", { class: "max-w-2xl space-y-2" }, [
                    createVNode("p", { class: "font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400" }, toDisplayString(latestMobileRelease.value ? `MOBILE \xB7 v${latestMobileRelease.value.version} \xB7 ${formatReleaseDate(latestMobileRelease.value.createdAt)}` : _ctx.$t("hoxi.download.mobileBadge")), 1),
                    createVNode("h2", { class: "text-2xl md:text-3xl font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.download.mobileTitle")), 1),
                    createVNode("p", { class: "text-sm leading-relaxed text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.mobileSubtitle")), 1)
                  ]),
                  createVNode("div", { class: "grid gap-4 lg:grid-cols-2" }, [
                    createVNode("article", { class: "min-w-0 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] p-6 flex flex-col justify-between gap-6" }, [
                      createVNode("div", { class: "space-y-4" }, [
                        createVNode("div", { class: "divide-y divide-slate-100 dark:divide-slate-800/80" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(mobilePlatforms.value, (item) => {
                            var _a, _b;
                            return openBlock(), createBlock("div", {
                              key: item.key,
                              class: "py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            }, [
                              createVNode("div", { class: "flex items-start gap-3 min-w-0" }, [
                                createVNode("span", { class: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800/90" }, [
                                  createVNode(_component_UIcon, {
                                    name: item.icon,
                                    class: "w-5 h-5 text-blue-600 dark:text-blue-400"
                                  }, null, 8, ["name"])
                                ]),
                                createVNode("div", { class: "min-w-0" }, [
                                  createVNode("div", { class: "flex items-center gap-2" }, [
                                    createVNode("h3", { class: "text-sm sm:text-[15px] font-bold text-slate-950 dark:text-white" }, toDisplayString(item.title), 1),
                                    createVNode("span", { class: "rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:text-slate-400" }, toDisplayString(item.downloadUrl && ((_a = latestMobileRelease.value) == null ? void 0 : _a.version) ? `v${latestMobileRelease.value.version}` : _ctx.$t("hoxi.download.mobileStatusBadge")), 1)
                                  ]),
                                  createVNode("p", { class: "mt-0.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed" }, [
                                    createTextVNode(toDisplayString(item.arch) + " ", 1),
                                    item.sizeLabel ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                                      createTextVNode(" \xB7 " + toDisplayString(item.sizeLabel), 1)
                                    ], 64)) : createCommentVNode("", true)
                                  ])
                                ])
                              ]),
                              item.downloadUrl ? (openBlock(), createBlock("a", {
                                key: 0,
                                href: item.downloadUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                class: "shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors self-start sm:self-center"
                              }, [
                                createVNode(_component_UIcon, {
                                  name: "ph:download-simple-bold",
                                  class: "w-3.5 h-3.5"
                                }),
                                createVNode("span", null, "v" + toDisplayString((_b = latestMobileRelease.value) == null ? void 0 : _b.version), 1)
                              ], 8, ["href"])) : (openBlock(), createBlock("button", {
                                key: 1,
                                type: "button",
                                class: "shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer self-start sm:self-center",
                                onClick: unref(openCommunity)
                              }, [
                                createVNode(_component_UIcon, {
                                  name: "ph:bell-ringing-bold",
                                  class: "w-3.5 h-3.5 text-blue-600 dark:text-blue-400"
                                }),
                                createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.mobileNotifyBtn")), 1)
                              ], 8, ["onClick"]))
                            ]);
                          }), 128))
                        ])
                      ]),
                      createVNode("ul", { class: "border-t border-slate-100 dark:border-slate-800/80 pt-4 grid gap-2 sm:grid-cols-3 text-xs text-slate-500 dark:text-slate-400" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(mobileFeatures.value, (feat) => {
                          return openBlock(), createBlock("li", {
                            key: feat.key,
                            class: "flex items-center gap-1.5"
                          }, [
                            createVNode(_component_UIcon, {
                              name: feat.icon,
                              class: "w-3.5 h-3.5 shrink-0 text-blue-600 dark:text-blue-400"
                            }, null, 8, ["name"]),
                            createVNode("span", {
                              class: "truncate",
                              title: feat.desc
                            }, toDisplayString(feat.title), 9, ["title"])
                          ]);
                        }), 128))
                      ])
                    ]),
                    createVNode("article", { class: "min-w-0 rounded-[14px] border border-slate-200/90 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#0d0f14] p-6 flex flex-col justify-between gap-6" }, [
                      createVNode("div", { class: "space-y-3" }, [
                        createVNode("span", { class: "inline-flex items-center gap-1.5 rounded-md border border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:github-logo-bold",
                            class: "w-3.5 h-3.5"
                          }),
                          createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteBadge")), 1)
                        ]),
                        createVNode("h3", { class: "text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteTitle")), 1),
                        createVNode("p", { class: "text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteDesc")), 1)
                      ]),
                      createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/70 dark:border-slate-800/80" }, [
                        createVNode("span", { class: "font-mono text-xs text-slate-500 dark:text-slate-400" }, " Apache-2.0 \xB7 Android APK + iOS Source "),
                        createVNode("a", {
                          href: githubReleasesUrl,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          class: "inline-flex items-center gap-2 rounded-lg bg-slate-900 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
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
                      ])
                    ])
                  ])
                ]),
                createVNode("section", {
                  id: "changelog",
                  class: "scroll-mt-24 border-t border-slate-200/70 dark:border-slate-800/80 pt-12 md:pt-14 space-y-6"
                }, [
                  createVNode("div", { class: "flex flex-col sm:flex-row sm:items-end justify-between gap-4" }, [
                    createVNode("div", { class: "space-y-1.5" }, [
                      createVNode("p", { class: "font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400" }, " CHANGELOG "),
                      createVNode("h2", { class: "text-2xl md:text-3xl font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.download.historyTitle")), 1),
                      createVNode("p", { class: "text-sm leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.historySub")), 1)
                    ]),
                    createVNode("a", {
                      href: githubReleasesUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      class: "shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-3.5 py-2 font-mono text-xs text-slate-600 dark:text-slate-300 transition-colors self-start sm:self-auto"
                    }, [
                      createVNode(_component_UIcon, {
                        name: "ph:github-logo-bold",
                        class: "w-3.5 h-3.5"
                      }),
                      createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.githubAllReleases")), 1),
                      createVNode(_component_UIcon, {
                        name: "ph:arrow-up-right",
                        class: "w-3.5 h-3.5"
                      })
                    ])
                  ]),
                  visibleReleases.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "divide-y divide-slate-200/70 dark:divide-slate-800/80"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(visibleReleases.value, (release, index) => {
                      return openBlock(), createBlock(_component_HoxiChangelogEntry, {
                        key: `${release.version || release.versionCode}-${release.lang || currentLocale.value}`,
                        release,
                        "is-latest": index === 0
                      }, null, 8, ["release", "is-latest"]);
                    }), 128))
                  ])) : createCommentVNode("", true),
                  releases.value.length > DEFAULT_VISIBLE_RELEASES ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "pt-2 flex justify-center"
                  }, [
                    createVNode("button", {
                      type: "button",
                      class: "inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors cursor-pointer",
                      onClick: ($event) => showAllReleases.value = !showAllReleases.value
                    }, [
                      createVNode("span", null, toDisplayString(showAllReleases.value ? _ctx.$t("hoxi.download.showFewerReleases") : _ctx.$t("hoxi.download.showAllReleases", { count: releases.value.length })), 1),
                      createVNode(_component_UIcon, {
                        name: showAllReleases.value ? "ph:caret-up-bold" : "ph:caret-down-bold",
                        class: "w-3.5 h-3.5"
                      }, null, 8, ["name"])
                    ], 8, ["onClick"])
                  ])) : !releases.value.length ? (openBlock(), createBlock("p", {
                    key: 2,
                    class: "text-sm leading-7 text-slate-500 dark:text-slate-400"
                  }, toDisplayString(_ctx.$t("hoxi.download.historyEmpty")), 1)) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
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
//# sourceMappingURL=download-w0QxU6IW.mjs.map
