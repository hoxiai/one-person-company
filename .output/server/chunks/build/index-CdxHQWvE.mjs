import __nuxt_component_0 from './HoxiContainer-DDAEb0_Y.mjs';
import { u as useI18n, E as useLocaleRouter, c as useSettings, y as useFetch, bz as useSeoMeta, bA as useJsonLd, P as __nuxt_component_3$4, j as _sfc_main$10 } from './server.mjs';
import __nuxt_component_3 from './HoxiHomeWorkspaceShowcase-BG3ZqSe8.mjs';
import __nuxt_component_2 from './HoxiVendorDot-fxt3AAn5.mjs';
import __nuxt_component_5 from './HoxiNewsletterBox-CgEB6Sa0.mjs';
import { defineComponent, computed, ref, withAsyncContext, withCtx, unref, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, withDirectives, vShow, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
import { u as useHoxiModels } from './useHoxiModels-CtxtSU3m.mjs';
import { p as parseReleaseNotes } from './release-notes-DoTQLmA3.mjs';
import { s as sortModels, f as formatScore, c as formatPrice } from './model-domain-__NCFLwF.mjs';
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
import './models-Dw32LvsO.mjs';
import './vendors-sPFB0I2R.mjs';
import './projectMatcher-DmKHCPzy.mjs';
import './blogOgCard-zJSyRMTf.mjs';

const releasePageUrl = "https://github.com/hoxiai/hoxi/releases";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { locale, t } = useI18n();
    const { localePath } = useLocaleRouter();
    const { getSetting } = useSettings();
    const { models } = useHoxiModels();
    const currentLocale = computed(() => typeof locale === "object" && (locale == null ? void 0 : locale.value) ? String(locale.value) : String(locale || "en"));
    const isZhFamily = computed(() => currentLocale.value.toLowerCase().startsWith("zh"));
    const openFaqIndex = ref(-1);
    const spotlightModels = computed(() => sortModels(models.value, "overall").slice(0, 3));
    const activePlatform = ref("mac");
    const cliCopied = ref(false);
    const releaseQuery = computed(() => ({ lang: currentLocale.value }));
    const { data: releasesPayload } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/hoxi/releases",
      {
        key: "hoxi-home-releases",
        query: releaseQuery,
        watch: [currentLocale]
      },
      "$MRfyZSLAPA"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const latestRelease = computed(() => {
      var _a, _b;
      return ((_b = (_a = releasesPayload.value) == null ? void 0 : _a.releases) == null ? void 0 : _b[0]) || null;
    });
    const desktopVersion = computed(() => {
      var _a;
      return ((_a = latestRelease.value) == null ? void 0 : _a.version) || "";
    });
    const latestReleaseDate = computed(() => {
      var _a;
      return ((_a = latestRelease.value) == null ? void 0 : _a.createdAt) ? latestRelease.value.createdAt.slice(0, 10) : "";
    });
    const platformList = [
      { key: "mac", label: "macOS" },
      { key: "windows", label: "Windows" },
      { key: "linux", label: "Linux" }
    ];
    const currentPlatformIcon = computed(() => {
      switch (activePlatform.value) {
        case "windows":
          return "ph:windows-logo";
        case "linux":
          return "ph:linux-logo";
        default:
          return "ph:apple-logo";
      }
    });
    const currentPlatformButtonText = computed(() => {
      switch (activePlatform.value) {
        case "windows":
          return t("hoxi.desktop.downloadWindows");
        case "linux":
          return t("hoxi.desktop.downloadLinux");
        default:
          return t("hoxi.desktop.downloadMacArm64");
      }
    });
    const desktopDownloadUrl = computed(() => {
      var _a, _b;
      const platforms = (_a = latestRelease.value) == null ? void 0 : _a.platforms;
      const target = activePlatform.value === "windows" ? platforms == null ? void 0 : platforms["windows-x64"] : activePlatform.value === "linux" ? platforms == null ? void 0 : platforms["linux-x64"] : platforms == null ? void 0 : platforms["mac-arm64"];
      return (target == null ? void 0 : target.downloadUrl) || ((_b = target == null ? void 0 : target.mirrors) == null ? void 0 : _b.global) || releasePageUrl;
    });
    const activeCliCommand = computed(() => activePlatform.value === "windows" ? "irm https://raw.githubusercontent.com/hoxiai/hoxi/main/scripts/install.ps1 | iex" : "curl -fsSL https://raw.githubusercontent.com/hoxiai/hoxi/main/scripts/install.sh | sh");
    async function copyCliCommand() {
      return;
    }
    const whatsNewItems = computed(() => {
      var _a, _b;
      const notes = (_a = latestRelease.value) == null ? void 0 : _a.releaseNotes;
      if (notes) {
        const sections = parseReleaseNotes(notes, (_b = latestRelease.value) == null ? void 0 : _b.version);
        const bullets = sections.filter((section) => section.kind !== "upgrade").flatMap((section) => section.bullets).slice(0, 3);
        if (bullets.length > 0) {
          return bullets.map((bullet) => {
            const rest = bullet.tokens.map((tok) => tok.type === "link" ? tok.label : tok.value).join("").trim();
            if (bullet.lead) {
              return { title: bullet.lead, summary: rest, to: "/download#changelog" };
            }
            return { title: rest, summary: "", to: "/download#changelog" };
          });
        }
      }
      return [
        { title: t("hoxi.desktop.bentoCliTitle"), summary: t("hoxi.desktop.bentoCliDesc"), to: "/download" },
        { title: t("hoxi.desktop.bentoMobileTitle"), summary: t("hoxi.desktop.bentoMobileDesc"), to: "/download#mobile" },
        { title: t("hoxi.desktop.bentoModelTitle"), summary: t("hoxi.desktop.bentoModelDesc"), to: "/models" }
      ];
    });
    const faqItems = computed(() => [
      { q: t("hoxi.desktop.faq1Q"), a: t("hoxi.desktop.faq1A") },
      { q: t("hoxi.desktop.faq2Q"), a: t("hoxi.desktop.faq2A") },
      { q: t("hoxi.desktop.faq3Q"), a: t("hoxi.desktop.faq3A") },
      { q: t("hoxi.desktop.faq4Q"), a: t("hoxi.desktop.faq4A") },
      { q: t("hoxi.desktop.faq5Q"), a: t("hoxi.desktop.faq5A") },
      { q: t("hoxi.desktop.faq6Q"), a: t("hoxi.desktop.faq6A") }
    ]);
    const seoTitle = computed(() => {
      const loc = currentLocale.value;
      const localeKey = `${loc.replace("-", "_")}_site_title`;
      const titleFromSetting = getSetting(localeKey);
      return titleFromSetting ? String(titleFromSetting).trim() : t("hoxi.home.title");
    });
    const seoDescription = computed(() => {
      const loc = currentLocale.value;
      const localeKey = `${loc.replace("-", "_")}_site_description`;
      const descFromSetting = getSetting(localeKey);
      return descFromSetting ? String(descFromSetting).trim() : t("hoxi.home.subtitle");
    });
    useSeoMeta({
      title: () => seoTitle.value,
      description: () => seoDescription.value,
      ogTitle: () => seoTitle.value,
      ogDescription: () => seoDescription.value,
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterTitle: () => seoTitle.value,
      twitterDescription: () => seoDescription.value,
      keywords: "Hoxi Desktop, Hoxi Agent, Go Native Agent, AI Coding Workspace, Git Worktree AI, Multi-Agent Arena, Seatbelt Sandbox, Computer Use, Claude Code, Codex CLI, Hoxi Remote, LLM Leaderboard"
    });
    useJsonLd("hoxi-home-jsonld", computed(() => [
      {
        "@type": "SoftwareApplication",
        name: "Hoxi Desktop",
        operatingSystem: "macOS, Windows, Linux",
        applicationCategory: "DeveloperApplication",
        description: seoDescription.value,
        url: localePath("/")
      },
      {
        "@type": "ItemList",
        name: "LLM Leaderboard",
        itemListElement: models.value.slice(0, 10).map((m, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: m.name,
          item: localePath(`/models/${m.slug}`)
        }))
      },
      {
        "@type": "FAQPage",
        mainEntity: faqItems.value.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        }))
      }
    ]));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HoxiContainer = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_3$4;
      const _component_UIcon = _sfc_main$10;
      const _component_HoxiHomeWorkspaceShowcase = __nuxt_component_3;
      const _component_HoxiVendorDot = __nuxt_component_2;
      const _component_HoxiNewsletterBox = __nuxt_component_5;
      _push(`<div${ssrRenderAttrs(_attrs)}><section class="w-full relative overflow-hidden bg-white dark:bg-slate-950 pt-8 pb-12 md:pt-12 md:pb-16 border-b border-slate-200/70 dark:border-slate-900"><div class="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-35 dark:opacity-30 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"></div>`);
      _push(ssrRenderComponent(_component_HoxiContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_312px] lg:gap-12 items-start"${_scopeId}><div class="min-w-0 text-left"${_scopeId}><div class="inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] px-2.5 py-1 font-mono text-xs text-slate-600 dark:text-slate-300 mb-5"${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400"${_scopeId}></span><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.home.heroBadge"))}</span>`);
            if (desktopVersion.value) {
              _push2(`<!--[--><span class="text-slate-300 dark:text-slate-700"${_scopeId}>|</span>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)("/download#changelog"),
                class: "font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` v${ssrInterpolate(desktopVersion.value)}`);
                  } else {
                    return [
                      createTextVNode(" v" + toDisplayString(desktopVersion.value), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><h1 class="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tighter text-slate-950 dark:text-white leading-[1.12]"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.home.titleLine1"))}</span><span class="block mt-1 text-blue-600 dark:text-blue-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.home.titleLine2"))}</span></h1><p class="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.home.subtitle"))}</p><p class="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400"${_scopeId}><span class="text-slate-800 dark:text-slate-200 font-medium"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.bentoStatRam"))}</span><span class="text-slate-300 dark:text-slate-700" aria-hidden="true"${_scopeId}>\xB7</span><span class="text-slate-800 dark:text-slate-200 font-medium"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.bentoStatStart"))}</span><span class="text-slate-300 dark:text-slate-700" aria-hidden="true"${_scopeId}>\xB7</span><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.bentoStatLicense"))}</span></p><div class="mt-6 space-y-3"${_scopeId}><div class="flex flex-wrap items-center gap-2.5"${_scopeId}><a${ssrRenderAttr("href", desktopDownloadUrl.value)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: currentPlatformIcon.value,
              class: "w-4 h-4 shrink-0"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(currentPlatformButtonText.value)}</span></a>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/download"),
              class: "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span${_scopeId2}>${ssrInterpolate(_ctx.$t("hoxi.download.allVersions"))}</span>`);
                  _push3(ssrRenderComponent(_component_UIcon, {
                    name: "ph:arrow-right",
                    class: "w-3.5 h-3.5"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.allVersions")), 1),
                    createVNode(_component_UIcon, {
                      name: "ph:arrow-right",
                      class: "w-3.5 h-3.5"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="inline-flex items-center rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] p-0.5 font-mono text-[11px]" role="tablist"${_scopeId}><!--[-->`);
            ssrRenderList(platformList, (p) => {
              _push2(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", activePlatform.value === p.key)} class="${ssrRenderClass([activePlatform.value === p.key ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white", "rounded-md px-2.5 py-1 transition-colors cursor-pointer"])}"${_scopeId}>${ssrInterpolate(p.label)}</button>`);
            });
            _push2(`<!--]--></div></div><div class="inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] p-1 pr-1.5 font-mono text-xs"${_scopeId}><span class="shrink-0 rounded-md bg-slate-900 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-white"${_scopeId}> CLI </span><div class="min-w-0 max-w-[230px] sm:max-w-[360px] md:max-w-[440px] overflow-x-auto [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden px-1"${_scopeId}><code class="whitespace-nowrap select-all text-slate-700 dark:text-slate-300"${_scopeId}>${ssrInterpolate(activeCliCommand.value)}</code></div><button type="button" class="shrink-0 inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#181c26] hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-2 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"${ssrRenderAttr("aria-label", _ctx.$t("hoxi.download.cliCopy"))}${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: cliCopied.value ? "ph:check-bold" : "ph:copy-bold",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            if (cliCopied.value) {
              _push2(`<span class="text-emerald-600 dark:text-emerald-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.cliCopied"))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</button></div></div></div><aside class="min-w-0 text-left border-t border-slate-200/80 dark:border-slate-800/80 pt-6 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-8"${_scopeId}><div class="flex items-center justify-between gap-2 mb-3"${_scopeId}><span class="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"${_scopeId}><span class="h-1.5 w-1.5 rounded-xs bg-blue-600 dark:bg-blue-400"${_scopeId}></span><span${_scopeId}>WHAT&#39;S NEW</span></span>`);
            if (latestReleaseDate.value) {
              _push2(`<span class="font-mono text-[11px] text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(latestReleaseDate.value)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><ul class="divide-y divide-slate-200/70 dark:divide-slate-800/80"${_scopeId}><!--[-->`);
            ssrRenderList(whatsNewItems.value, (item, idx) => {
              _push2(`<li class="py-3 first:pt-1 last:pb-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)(item.to),
                class: "group block space-y-1"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<p class="text-[13px] font-semibold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2"${_scopeId2}>${ssrInterpolate(item.title)}</p>`);
                    if (item.summary) {
                      _push3(`<p class="text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2"${_scopeId2}>${ssrInterpolate(item.summary)}</p>`);
                    } else {
                      _push3(`<!---->`);
                    }
                  } else {
                    return [
                      createVNode("p", { class: "text-[13px] font-semibold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2" }, toDisplayString(item.title), 1),
                      item.summary ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2"
                      }, toDisplayString(item.summary), 1)) : createCommentVNode("", true)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`</li>`);
            });
            _push2(`<!--]--></ul><div class="mt-2 pt-3 border-t border-slate-200/70 dark:border-slate-800/80"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/download#changelog"),
              class: "group inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span class="h-px w-5 bg-slate-300 dark:bg-slate-700 group-hover:bg-blue-500 transition-colors"${_scopeId2}></span><span${_scopeId2}>${ssrInterpolate(desktopVersion.value ? `v${desktopVersion.value} \xB7 ` : "")}${ssrInterpolate(_ctx.$t("hoxi.download.historyTitle"))}</span>`);
                  _push3(ssrRenderComponent(_component_UIcon, {
                    name: "ph:arrow-right",
                    class: "w-3 h-3"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode("span", { class: "h-px w-5 bg-slate-300 dark:bg-slate-700 group-hover:bg-blue-500 transition-colors" }),
                    createVNode("span", null, toDisplayString(desktopVersion.value ? `v${desktopVersion.value} \xB7 ` : "") + toDisplayString(_ctx.$t("hoxi.download.historyTitle")), 1),
                    createVNode(_component_UIcon, {
                      name: "ph:arrow-right",
                      class: "w-3 h-3"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></aside></div><div class="relative z-10 mt-10 md:mt-12"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_HoxiHomeWorkspaceShowcase, { compact: "" }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_312px] lg:gap-12 items-start" }, [
                createVNode("div", { class: "min-w-0 text-left" }, [
                  createVNode("div", { class: "inline-flex items-center gap-2 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] px-2.5 py-1 font-mono text-xs text-slate-600 dark:text-slate-300 mb-5" }, [
                    createVNode("span", { class: "h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-blue-400" }),
                    createVNode("span", null, toDisplayString(_ctx.$t("hoxi.home.heroBadge")), 1),
                    desktopVersion.value ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                      createVNode("span", { class: "text-slate-300 dark:text-slate-700" }, "|"),
                      createVNode(_component_NuxtLink, {
                        to: unref(localePath)("/download#changelog"),
                        class: "font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" v" + toDisplayString(desktopVersion.value), 1)
                        ]),
                        _: 1
                      }, 8, ["to"])
                    ], 64)) : createCommentVNode("", true)
                  ]),
                  createVNode("h1", { class: "text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tighter text-slate-950 dark:text-white leading-[1.12]" }, [
                    createVNode("span", null, toDisplayString(_ctx.$t("hoxi.home.titleLine1")), 1),
                    createVNode("span", { class: "block mt-1 text-blue-600 dark:text-blue-400" }, toDisplayString(_ctx.$t("hoxi.home.titleLine2")), 1)
                  ]),
                  createVNode("p", { class: "mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.home.subtitle")), 1),
                  createVNode("p", { class: "mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400" }, [
                    createVNode("span", { class: "text-slate-800 dark:text-slate-200 font-medium" }, toDisplayString(_ctx.$t("hoxi.desktop.bentoStatRam")), 1),
                    createVNode("span", {
                      class: "text-slate-300 dark:text-slate-700",
                      "aria-hidden": "true"
                    }, "\xB7"),
                    createVNode("span", { class: "text-slate-800 dark:text-slate-200 font-medium" }, toDisplayString(_ctx.$t("hoxi.desktop.bentoStatStart")), 1),
                    createVNode("span", {
                      class: "text-slate-300 dark:text-slate-700",
                      "aria-hidden": "true"
                    }, "\xB7"),
                    createVNode("span", null, toDisplayString(_ctx.$t("hoxi.desktop.bentoStatLicense")), 1)
                  ]),
                  createVNode("div", { class: "mt-6 space-y-3" }, [
                    createVNode("div", { class: "flex flex-wrap items-center gap-2.5" }, [
                      createVNode("a", {
                        href: desktopDownloadUrl.value,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                      }, [
                        createVNode(_component_UIcon, {
                          name: currentPlatformIcon.value,
                          class: "w-4 h-4 shrink-0"
                        }, null, 8, ["name"]),
                        createVNode("span", null, toDisplayString(currentPlatformButtonText.value), 1)
                      ], 8, ["href"]),
                      createVNode(_component_NuxtLink, {
                        to: unref(localePath)("/download"),
                        class: "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-blue-500/70 hover:text-blue-600 dark:hover:text-blue-400 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors"
                      }, {
                        default: withCtx(() => [
                          createVNode("span", null, toDisplayString(_ctx.$t("hoxi.download.allVersions")), 1),
                          createVNode(_component_UIcon, {
                            name: "ph:arrow-right",
                            class: "w-3.5 h-3.5"
                          })
                        ]),
                        _: 1
                      }, 8, ["to"]),
                      createVNode("div", {
                        class: "inline-flex items-center rounded-lg border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] p-0.5 font-mono text-[11px]",
                        role: "tablist"
                      }, [
                        (openBlock(), createBlock(Fragment, null, renderList(platformList, (p) => {
                          return createVNode("button", {
                            key: p.key,
                            type: "button",
                            role: "tab",
                            "aria-selected": activePlatform.value === p.key,
                            class: ["rounded-md px-2.5 py-1 transition-colors cursor-pointer", activePlatform.value === p.key ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white font-semibold" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"],
                            onClick: ($event) => activePlatform.value = p.key
                          }, toDisplayString(p.label), 11, ["aria-selected", "onClick"]);
                        }), 64))
                      ])
                    ]),
                    createVNode("div", { class: "inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-[#111319] p-1 pr-1.5 font-mono text-xs" }, [
                      createVNode("span", { class: "shrink-0 rounded-md bg-slate-900 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-white" }, " CLI "),
                      createVNode("div", { class: "min-w-0 max-w-[230px] sm:max-w-[360px] md:max-w-[440px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-1" }, [
                        createVNode("code", { class: "whitespace-nowrap select-all text-slate-700 dark:text-slate-300" }, toDisplayString(activeCliCommand.value), 1)
                      ]),
                      createVNode("button", {
                        type: "button",
                        class: "shrink-0 inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#181c26] hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 px-2 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 transition-colors cursor-pointer",
                        "aria-label": _ctx.$t("hoxi.download.cliCopy"),
                        onClick: copyCliCommand
                      }, [
                        createVNode(_component_UIcon, {
                          name: cliCopied.value ? "ph:check-bold" : "ph:copy-bold",
                          class: "w-3.5 h-3.5"
                        }, null, 8, ["name"]),
                        cliCopied.value ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-emerald-600 dark:text-emerald-400"
                        }, toDisplayString(_ctx.$t("hoxi.download.cliCopied")), 1)) : createCommentVNode("", true)
                      ], 8, ["aria-label"])
                    ])
                  ])
                ]),
                createVNode("aside", { class: "min-w-0 text-left border-t border-slate-200/80 dark:border-slate-800/80 pt-6 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-8" }, [
                  createVNode("div", { class: "flex items-center justify-between gap-2 mb-3" }, [
                    createVNode("span", { class: "inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400" }, [
                      createVNode("span", { class: "h-1.5 w-1.5 rounded-xs bg-blue-600 dark:bg-blue-400" }),
                      createVNode("span", null, "WHAT'S NEW")
                    ]),
                    latestReleaseDate.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "font-mono text-[11px] text-slate-400 dark:text-slate-500"
                    }, toDisplayString(latestReleaseDate.value), 1)) : createCommentVNode("", true)
                  ]),
                  createVNode("ul", { class: "divide-y divide-slate-200/70 dark:divide-slate-800/80" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(whatsNewItems.value, (item, idx) => {
                      return openBlock(), createBlock("li", {
                        key: `wn-${idx}`,
                        class: "py-3 first:pt-1 last:pb-2"
                      }, [
                        createVNode(_component_NuxtLink, {
                          to: unref(localePath)(item.to),
                          class: "group block space-y-1"
                        }, {
                          default: withCtx(() => [
                            createVNode("p", { class: "text-[13px] font-semibold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2" }, toDisplayString(item.title), 1),
                            item.summary ? (openBlock(), createBlock("p", {
                              key: 0,
                              class: "text-xs leading-relaxed text-slate-500 dark:text-slate-400 line-clamp-2"
                            }, toDisplayString(item.summary), 1)) : createCommentVNode("", true)
                          ]),
                          _: 2
                        }, 1032, ["to"])
                      ]);
                    }), 128))
                  ]),
                  createVNode("div", { class: "mt-2 pt-3 border-t border-slate-200/70 dark:border-slate-800/80" }, [
                    createVNode(_component_NuxtLink, {
                      to: unref(localePath)("/download#changelog"),
                      class: "group inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    }, {
                      default: withCtx(() => [
                        createVNode("span", { class: "h-px w-5 bg-slate-300 dark:bg-slate-700 group-hover:bg-blue-500 transition-colors" }),
                        createVNode("span", null, toDisplayString(desktopVersion.value ? `v${desktopVersion.value} \xB7 ` : "") + toDisplayString(_ctx.$t("hoxi.download.historyTitle")), 1),
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-right",
                          class: "w-3 h-3"
                        })
                      ]),
                      _: 1
                    }, 8, ["to"])
                  ])
                ])
              ]),
              createVNode("div", { class: "relative z-10 mt-10 md:mt-12" }, [
                createVNode(_component_HoxiHomeWorkspaceShowcase, { compact: "" })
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
            _push2(`<div class="py-14 md:py-20 space-y-20 md:space-y-24"${_scopeId}><section id="home-pillars"${_scopeId}><div class="text-center max-w-2xl mx-auto mb-9 md:mb-11"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2.5"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.pillarsBadge"))}</p><h2 class="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tighter text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.pillarsTitle"))}</h2><p class="mt-2.5 text-sm md:text-base text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.pillarsSub"))}</p></div><div class="grid md:grid-cols-2 lg:grid-cols-3 rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] overflow-hidden"${_scopeId}><div class="p-7 sm:p-8 border-b border-slate-200 dark:border-slate-800/90 md:border-r"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3"${_scopeId}> 01 / ${ssrInterpolate(_ctx.$t("hoxi.desktop.p1Tag"))}</p><h3 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p1Title"))}</h3><p class="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p1Desc"))}</p></div><div class="p-7 sm:p-8 border-b border-slate-200 dark:border-slate-800/90 lg:border-r"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3"${_scopeId}> 02 / ${ssrInterpolate(_ctx.$t("hoxi.desktop.p2Tag"))}</p><h3 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p2Title"))}</h3><p class="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p2Desc"))}</p></div><div class="p-7 sm:p-8 border-b border-slate-200 dark:border-slate-800/90 md:border-r lg:border-r-0"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3"${_scopeId}> 03 / ${ssrInterpolate(_ctx.$t("hoxi.desktop.p3Tag"))}</p><h3 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p3Title"))}</h3><p class="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p3Desc"))}</p></div><div class="p-7 sm:p-8 border-b lg:border-b-0 border-slate-200 dark:border-slate-800/90 lg:border-r"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3"${_scopeId}> 04 / ${ssrInterpolate(_ctx.$t("hoxi.desktop.p4Tag"))}</p><h3 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p4Title"))}</h3><p class="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p4Desc"))}</p></div><div class="p-7 sm:p-8 border-b md:border-b-0 border-slate-200 dark:border-slate-800/90 md:border-r"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3"${_scopeId}> 05 / ${ssrInterpolate(_ctx.$t("hoxi.desktop.p5Tag"))}</p><h3 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p5Title"))}</h3><p class="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p5Desc"))}</p></div><div class="p-7 sm:p-8"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3"${_scopeId}> 06 / ${ssrInterpolate(_ctx.$t("hoxi.desktop.p6Tag"))}</p><h3 class="text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p6Title"))}</h3><p class="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.p6Desc"))}</p></div></div></section><section id="home-savings" class="rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] p-6 sm:p-7"${_scopeId}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5"${_scopeId}><div${_scopeId}><h2 class="text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.homeSavings.title"))}</h2><p class="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.homeSavings.subtitle"))}</p></div>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/models"),
              class: "shrink-0 inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline self-start sm:self-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span${_scopeId2}>${ssrInterpolate(_ctx.$t("hoxi.homeSavings.viewAll"))}</span>`);
                  _push3(ssrRenderComponent(_component_UIcon, {
                    name: "ph:arrow-right",
                    class: "w-3.5 h-3.5"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode("span", null, toDisplayString(_ctx.$t("hoxi.homeSavings.viewAll")), 1),
                    createVNode(_component_UIcon, {
                      name: "ph:arrow-right",
                      class: "w-3.5 h-3.5"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><div class="grid gap-3 sm:grid-cols-3"${_scopeId}><!--[-->`);
            ssrRenderList(spotlightModels.value, (model) => {
              _push2(ssrRenderComponent(_component_NuxtLink, {
                key: model.slug,
                to: unref(localePath)(`/models/${model.slug}`),
                class: "group rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-[#111319] p-4 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col justify-between gap-3"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  var _a, _b, _c, _d;
                  if (_push3) {
                    _push3(`<div class="flex items-center justify-between gap-2"${_scopeId2}><span class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_HoxiVendorDot, {
                      vendor: model.vendorInfo
                    }, null, _parent3, _scopeId2));
                    _push3(`<span class="truncate"${_scopeId2}>${ssrInterpolate(model.name)}</span></span><span class="shrink-0 font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-white"${_scopeId2}>${ssrInterpolate(unref(formatScore)(model.scores.overall))}</span></div><div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400"${_scopeId2}><span class="truncate"${_scopeId2}>${ssrInterpolate(isZhFamily.value ? ((_a = model.vendorInfo) == null ? void 0 : _a.nameZh) || model.vendor : ((_b = model.vendorInfo) == null ? void 0 : _b.name) || model.vendor)}</span><span class="font-mono font-medium tabular-nums text-emerald-600 dark:text-emerald-400"${_scopeId2}> \xA5${ssrInterpolate(unref(formatPrice)(model.blendedPrice))}/M </span></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                        createVNode("span", { class: "inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate" }, [
                          createVNode(_component_HoxiVendorDot, {
                            vendor: model.vendorInfo
                          }, null, 8, ["vendor"]),
                          createVNode("span", { class: "truncate" }, toDisplayString(model.name), 1)
                        ]),
                        createVNode("span", { class: "shrink-0 font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-white" }, toDisplayString(unref(formatScore)(model.scores.overall)), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between text-xs text-slate-500 dark:text-slate-400" }, [
                        createVNode("span", { class: "truncate" }, toDisplayString(isZhFamily.value ? ((_c = model.vendorInfo) == null ? void 0 : _c.nameZh) || model.vendor : ((_d = model.vendorInfo) == null ? void 0 : _d.name) || model.vendor), 1),
                        createVNode("span", { class: "font-mono font-medium tabular-nums text-emerald-600 dark:text-emerald-400" }, " \xA5" + toDisplayString(unref(formatPrice)(model.blendedPrice)) + "/M ", 1)
                      ])
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]--></div></section><section id="home-faq" class="max-w-3xl mx-auto"${_scopeId}><div class="text-center mb-8"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.faqBadge"))}</p><h2 class="text-2xl sm:text-3xl font-extrabold tracking-tighter text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.faqTitle"))}</h2><p class="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.faqSub"))}</p></div><div class="divide-y divide-slate-200 dark:divide-slate-800/90 rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] overflow-hidden"${_scopeId}><!--[-->`);
            ssrRenderList(faqItems.value, (item, idx) => {
              _push2(`<div${_scopeId}><button type="button" class="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-[#12151e] transition-colors cursor-pointer"${ssrRenderAttr("aria-expanded", openFaqIndex.value === idx)}${_scopeId}><span class="text-sm sm:text-base font-semibold text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(item.q)}</span>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:caret-down-bold",
                class: ["w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200", openFaqIndex.value === idx ? "rotate-180 text-blue-600 dark:text-blue-400" : ""]
              }, null, _parent2, _scopeId));
              _push2(`</button><div class="px-6 pb-4 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/60 pt-3" style="${ssrRenderStyle(openFaqIndex.value === idx ? null : { display: "none" })}"${_scopeId}>${ssrInterpolate(item.a)}</div></div>`);
            });
            _push2(`<!--]--></div></section><section class="rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#0d0f14] p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"${_scopeId}><div class="space-y-1.5 max-w-xl"${_scopeId}><p class="font-mono text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.soloBannerBadge"))}</p><h2 class="text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.soloBannerTitle"))}</h2><p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.soloBannerDesc"))}</p></div>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/one-person-company"),
              class: "shrink-0 inline-flex items-center gap-2 rounded-lg bg-slate-950 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors self-start md:self-center"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span${_scopeId2}>${ssrInterpolate(_ctx.$t("hoxi.desktop.soloBannerCta"))}</span>`);
                } else {
                  return [
                    createVNode("span", null, toDisplayString(_ctx.$t("hoxi.desktop.soloBannerCta")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</section>`);
            _push2(ssrRenderComponent(_component_HoxiNewsletterBox, {
              topic: "hoxi_updates",
              source: "hoxi_home"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "py-14 md:py-20 space-y-20 md:space-y-24" }, [
                createVNode("section", { id: "home-pillars" }, [
                  createVNode("div", { class: "text-center max-w-2xl mx-auto mb-9 md:mb-11" }, [
                    createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2.5" }, toDisplayString(_ctx.$t("hoxi.desktop.pillarsBadge")), 1),
                    createVNode("h2", { class: "text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tighter text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.pillarsTitle")), 1),
                    createVNode("p", { class: "mt-2.5 text-sm md:text-base text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.pillarsSub")), 1)
                  ]),
                  createVNode("div", { class: "grid md:grid-cols-2 lg:grid-cols-3 rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] overflow-hidden" }, [
                    createVNode("div", { class: "p-7 sm:p-8 border-b border-slate-200 dark:border-slate-800/90 md:border-r" }, [
                      createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3" }, " 01 / " + toDisplayString(_ctx.$t("hoxi.desktop.p1Tag")), 1),
                      createVNode("h3", { class: "text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.p1Title")), 1),
                      createVNode("p", { class: "mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.p1Desc")), 1)
                    ]),
                    createVNode("div", { class: "p-7 sm:p-8 border-b border-slate-200 dark:border-slate-800/90 lg:border-r" }, [
                      createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3" }, " 02 / " + toDisplayString(_ctx.$t("hoxi.desktop.p2Tag")), 1),
                      createVNode("h3", { class: "text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.p2Title")), 1),
                      createVNode("p", { class: "mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.p2Desc")), 1)
                    ]),
                    createVNode("div", { class: "p-7 sm:p-8 border-b border-slate-200 dark:border-slate-800/90 md:border-r lg:border-r-0" }, [
                      createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3" }, " 03 / " + toDisplayString(_ctx.$t("hoxi.desktop.p3Tag")), 1),
                      createVNode("h3", { class: "text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.p3Title")), 1),
                      createVNode("p", { class: "mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.p3Desc")), 1)
                    ]),
                    createVNode("div", { class: "p-7 sm:p-8 border-b lg:border-b-0 border-slate-200 dark:border-slate-800/90 lg:border-r" }, [
                      createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3" }, " 04 / " + toDisplayString(_ctx.$t("hoxi.desktop.p4Tag")), 1),
                      createVNode("h3", { class: "text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.p4Title")), 1),
                      createVNode("p", { class: "mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.p4Desc")), 1)
                    ]),
                    createVNode("div", { class: "p-7 sm:p-8 border-b md:border-b-0 border-slate-200 dark:border-slate-800/90 md:border-r" }, [
                      createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3" }, " 05 / " + toDisplayString(_ctx.$t("hoxi.desktop.p5Tag")), 1),
                      createVNode("h3", { class: "text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.p5Title")), 1),
                      createVNode("p", { class: "mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.p5Desc")), 1)
                    ]),
                    createVNode("div", { class: "p-7 sm:p-8" }, [
                      createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3" }, " 06 / " + toDisplayString(_ctx.$t("hoxi.desktop.p6Tag")), 1),
                      createVNode("h3", { class: "text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.p6Title")), 1),
                      createVNode("p", { class: "mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.p6Desc")), 1)
                    ])
                  ])
                ]),
                createVNode("section", {
                  id: "home-savings",
                  class: "rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] p-6 sm:p-7"
                }, [
                  createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5" }, [
                    createVNode("div", null, [
                      createVNode("h2", { class: "text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.homeSavings.title")), 1),
                      createVNode("p", { class: "mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.homeSavings.subtitle")), 1)
                    ]),
                    createVNode(_component_NuxtLink, {
                      to: unref(localePath)("/models"),
                      class: "shrink-0 inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline self-start sm:self-center"
                    }, {
                      default: withCtx(() => [
                        createVNode("span", null, toDisplayString(_ctx.$t("hoxi.homeSavings.viewAll")), 1),
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-right",
                          class: "w-3.5 h-3.5"
                        })
                      ]),
                      _: 1
                    }, 8, ["to"])
                  ]),
                  createVNode("div", { class: "grid gap-3 sm:grid-cols-3" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(spotlightModels.value, (model) => {
                      return openBlock(), createBlock(_component_NuxtLink, {
                        key: model.slug,
                        to: unref(localePath)(`/models/${model.slug}`),
                        class: "group rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-[#111319] p-4 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col justify-between gap-3"
                      }, {
                        default: withCtx(() => {
                          var _a, _b;
                          return [
                            createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                              createVNode("span", { class: "inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate" }, [
                                createVNode(_component_HoxiVendorDot, {
                                  vendor: model.vendorInfo
                                }, null, 8, ["vendor"]),
                                createVNode("span", { class: "truncate" }, toDisplayString(model.name), 1)
                              ]),
                              createVNode("span", { class: "shrink-0 font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-white" }, toDisplayString(unref(formatScore)(model.scores.overall)), 1)
                            ]),
                            createVNode("div", { class: "flex items-center justify-between text-xs text-slate-500 dark:text-slate-400" }, [
                              createVNode("span", { class: "truncate" }, toDisplayString(isZhFamily.value ? ((_a = model.vendorInfo) == null ? void 0 : _a.nameZh) || model.vendor : ((_b = model.vendorInfo) == null ? void 0 : _b.name) || model.vendor), 1),
                              createVNode("span", { class: "font-mono font-medium tabular-nums text-emerald-600 dark:text-emerald-400" }, " \xA5" + toDisplayString(unref(formatPrice)(model.blendedPrice)) + "/M ", 1)
                            ])
                          ];
                        }),
                        _: 2
                      }, 1032, ["to"]);
                    }), 128))
                  ])
                ]),
                createVNode("section", {
                  id: "home-faq",
                  class: "max-w-3xl mx-auto"
                }, [
                  createVNode("div", { class: "text-center mb-8" }, [
                    createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-2" }, toDisplayString(_ctx.$t("hoxi.desktop.faqBadge")), 1),
                    createVNode("h2", { class: "text-2xl sm:text-3xl font-extrabold tracking-tighter text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.faqTitle")), 1),
                    createVNode("p", { class: "mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.faqSub")), 1)
                  ]),
                  createVNode("div", { class: "divide-y divide-slate-200 dark:divide-slate-800/90 rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#0d0f14] overflow-hidden" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(faqItems.value, (item, idx) => {
                      return openBlock(), createBlock("div", { key: idx }, [
                        createVNode("button", {
                          type: "button",
                          class: "w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-[#12151e] transition-colors cursor-pointer",
                          "aria-expanded": openFaqIndex.value === idx,
                          onClick: ($event) => openFaqIndex.value = openFaqIndex.value === idx ? -1 : idx
                        }, [
                          createVNode("span", { class: "text-sm sm:text-base font-semibold text-slate-950 dark:text-white" }, toDisplayString(item.q), 1),
                          createVNode(_component_UIcon, {
                            name: "ph:caret-down-bold",
                            class: ["w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200", openFaqIndex.value === idx ? "rotate-180 text-blue-600 dark:text-blue-400" : ""]
                          }, null, 8, ["class"])
                        ], 8, ["aria-expanded", "onClick"]),
                        withDirectives(createVNode("div", { class: "px-6 pb-4 text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/60 pt-3" }, toDisplayString(item.a), 513), [
                          [vShow, openFaqIndex.value === idx]
                        ])
                      ]);
                    }), 128))
                  ])
                ]),
                createVNode("section", { class: "rounded-[14px] border border-slate-200 dark:border-slate-800/90 bg-slate-50/70 dark:bg-[#0d0f14] p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6" }, [
                  createVNode("div", { class: "space-y-1.5 max-w-xl" }, [
                    createVNode("p", { class: "font-mono text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400" }, toDisplayString(_ctx.$t("hoxi.desktop.soloBannerBadge")), 1),
                    createVNode("h2", { class: "text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.desktop.soloBannerTitle")), 1),
                    createVNode("p", { class: "text-xs sm:text-sm text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.desktop.soloBannerDesc")), 1)
                  ]),
                  createVNode(_component_NuxtLink, {
                    to: unref(localePath)("/one-person-company"),
                    class: "shrink-0 inline-flex items-center gap-2 rounded-lg bg-slate-950 hover:bg-blue-600 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-500 dark:hover:text-white text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors self-start md:self-center"
                  }, {
                    default: withCtx(() => [
                      createVNode("span", null, toDisplayString(_ctx.$t("hoxi.desktop.soloBannerCta")), 1)
                    ]),
                    _: 1
                  }, 8, ["to"])
                ]),
                createVNode(_component_HoxiNewsletterBox, {
                  topic: "hoxi_updates",
                  source: "hoxi_home"
                })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CdxHQWvE.mjs.map
