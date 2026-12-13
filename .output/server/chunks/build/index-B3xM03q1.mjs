import __nuxt_component_0 from './HoxiContainer-DDAEb0_Y.mjs';
import { am as _export_sfc, u as useI18n$1, v as useLocaleRouter, at as useFetch, br as useSeoMeta, bs as useJsonLd, an as __nuxt_component_3$3, n as _sfc_main$10 } from './server.mjs';
import __nuxt_component_3 from './HoxiHomeWorkspaceShowcase-DTcuruWv.mjs';
import __nuxt_component_4 from './HoxiHomeWorkflows-Dqhp9nFl.mjs';
import __nuxt_component_2 from './HoxiWordmark-DuDKSELP.mjs';
import { defineComponent, computed, ref, withAsyncContext, mergeProps, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { u as useDownloadDevice } from './useDownloadDevice-DiiyZSfb.mjs';
import { b as downloadTarget } from './download-device-DAxZsjpC.mjs';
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

const github = "https://github.com/hoxiai/hoxi";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { locale, t } = useI18n$1();
    const { localePath } = useLocaleRouter();
    const { device, isMobile } = useDownloadDevice();
    const isZh = computed(() => locale.value.startsWith("zh"));
    const spaced = computed(() => locale.value === "en" || locale.value === "ko");
    const demos = computed(() => [
      { mode: "code", name: "Code", icon: "ph:code-bold", label: t("hoxi.product.codeMode") },
      { mode: "work", name: "Work", icon: "ph:chart-line-up-bold", label: t("hoxi.product.workMode") }
    ]);
    const mode = ref("code");
    const paused = ref(false);
    const showcase = ref(null);
    async function playDemo(requested) {
      var _a;
      mode.value = requested;
      await nextTick();
      if (mode.value === requested) (_a = showcase.value) == null ? void 0 : _a.play();
    }
    const { data: latest } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/hoxi/releases",
      {
        key: "hoxi-home-release",
        query: computed(() => ({ lang: locale.value })),
        transform: (payload) => {
          var _a;
          const release = (_a = payload == null ? void 0 : payload.releases) == null ? void 0 : _a[0];
          return release ? { version: release.version, platforms: release.platforms } : null;
        }
      },
      "$cNl5CBoN24"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const target = computed(() => {
      var _a;
      return downloadTarget(device.value, (_a = latest.value) != null ? _a : void 0);
    });
    const downloadHref = computed(() => target.value.build ? target.value.path : localePath(target.value.path));
    const downloadIcon = computed(() => {
      if (isMobile.value) return "ph:device-mobile-bold";
      if (device.value === "mac") return "ph:apple-logo-fill";
      if (target.value.build === "windows-x64") return "ph:windows-logo-fill";
      return "ph:download-simple-bold";
    });
    const downloadLabel = computed(() => {
      if (isMobile.value) return t("hoxi.product.mobile");
      switch (target.value.build) {
        case "windows-x64":
          return t("hoxi.desktop.downloadWindows");
        case "linux-x64":
          return t("hoxi.desktop.downloadLinux");
        default:
          return t("hoxi.product.download");
      }
    });
    const foundations = computed(() => [
      { icon: "ph:desktop", title: t("hoxi.product.native"), body: t("hoxi.product.nativeBody"), link: t("hoxi.product.architecture"), href: `/themes/hoxi/showcase/architecture-${isZh.value ? "zh-CN" : "en"}.svg` },
      { icon: "ph:key", title: "BYOK", body: t("hoxi.product.keys"), link: t("hoxi.footer.privacy"), href: localePath("/privacy") },
      { icon: "ph:git-fork", title: "Apache-2.0", body: t("hoxi.product.source"), link: "GitHub", href: github }
    ]);
    const faqItems = computed(() => [
      { q: t("hoxi.desktop.faq1Q"), a: t("hoxi.desktop.faq1A") },
      { q: t("hoxi.desktop.faq2Q"), a: t("hoxi.desktop.faq2A") },
      { q: t("hoxi.desktop.faq3Q"), a: t("hoxi.desktop.faq3A") },
      { q: t("hoxi.desktop.faq4Q"), a: t("hoxi.desktop.faq4A") },
      { q: t("hoxi.desktop.faq5Q"), a: t("hoxi.desktop.faq5A") },
      { q: t("hoxi.desktop.faq6Q"), a: t("hoxi.desktop.faq6A") }
    ]);
    const title = computed(() => t("hoxi.home.title"));
    const description = computed(() => t("hoxi.home.subtitle"));
    const intro = computed(() => isZh.value ? description.value.match(/[^。]+。?/g) : [description.value]);
    useSeoMeta({
      title: () => title.value,
      description: () => description.value,
      ogTitle: () => title.value,
      ogDescription: () => description.value,
      ogType: "website",
      twitterTitle: () => title.value,
      twitterDescription: () => description.value,
      twitterCard: "summary_large_image"
    });
    useJsonLd("hoxi-home-jsonld", computed(() => {
      var _a;
      return [
        {
          "@type": "SoftwareApplication",
          name: "Hoxi Desktop",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "macOS, Windows, Linux",
          description: description.value,
          softwareVersion: ((_a = latest.value) == null ? void 0 : _a.version) || void 0,
          url: `https://hoxi.ai${localePath("/")}`,
          downloadUrl: `https://hoxi.ai${localePath("/download")}`
        },
        {
          "@type": "FAQPage",
          mainEntity: faqItems.value.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a }
          }))
        }
      ];
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HoxiContainer = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_3$3;
      const _component_UIcon = _sfc_main$10;
      const _component_HoxiHomeWorkspaceShowcase = __nuxt_component_3;
      const _component_HoxiHomeWorkflows = __nuxt_component_4;
      const _component_HoxiWordmark = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "text-slate-950 dark:text-white" }, _attrs))} data-v-bf732cd7><section class="relative isolate overflow-hidden pt-8 sm:pt-11 lg:pt-12" data-v-bf732cd7><div aria-hidden="true" class="hoxi-hero-wash pointer-events-none absolute inset-0 -z-10" data-v-bf732cd7></div><div aria-hidden="true" class="hoxi-hero-grid pointer-events-none absolute inset-0 -z-10" data-v-bf732cd7></div>`);
      _push(ssrRenderComponent(_component_HoxiContainer, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="text-center" data-v-bf732cd7${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: `${unref(localePath)("/download")}#changelog`,
              class: "inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  _push3(`<span class="size-1.5 rounded-full bg-blue-600 dark:bg-blue-400" data-v-bf732cd7${_scopeId2}></span> ${ssrInterpolate(_ctx.$t("hoxi.home.heroBadge"))} <span class="h-3 w-px bg-slate-300 dark:bg-slate-700" data-v-bf732cd7${_scopeId2}></span><span class="font-mono" data-v-bf732cd7${_scopeId2}>${ssrInterpolate(((_a = unref(latest)) == null ? void 0 : _a.version) ? `v${unref(latest).version}` : _ctx.$t("hoxi.download.historyTitle"))}</span>`);
                  _push3(ssrRenderComponent(_component_UIcon, {
                    name: "ph:arrow-up-right-bold",
                    class: "size-3"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode("span", { class: "size-1.5 rounded-full bg-blue-600 dark:bg-blue-400" }),
                    createTextVNode(" " + toDisplayString(_ctx.$t("hoxi.home.heroBadge")) + " ", 1),
                    createVNode("span", { class: "h-3 w-px bg-slate-300 dark:bg-slate-700" }),
                    createVNode("span", { class: "font-mono" }, toDisplayString(((_b = unref(latest)) == null ? void 0 : _b.version) ? `v${unref(latest).version}` : _ctx.$t("hoxi.download.historyTitle")), 1),
                    createVNode(_component_UIcon, {
                      name: "ph:arrow-up-right-bold",
                      class: "size-3"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<h1 class="mt-4 text-[clamp(2.125rem,5.3vw,4.75rem)] font-bold leading-[1.14] tracking-[-0.04em] text-balance" data-v-bf732cd7${_scopeId}><span class="block sm:inline" data-v-bf732cd7${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.home.titleLine1"))}</span>${ssrInterpolate(spaced.value ? " " : "")}<span class="block sm:inline text-slate-600 dark:text-slate-400" data-v-bf732cd7${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.home.titleLine2"))}`);
            if (!spaced.value) {
              _push2(`<span aria-hidden="true" class="inline-block size-[0.115em] bg-blue-600 dark:bg-blue-400 ml-[0.08em]" data-v-bf732cd7${_scopeId}></span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</span></h1><p class="mx-auto mt-4 max-w-[680px] text-balance text-[15px] leading-7 sm:text-lg sm:leading-8 text-slate-600 dark:text-slate-300" data-v-bf732cd7${_scopeId}><!--[-->`);
            ssrRenderList(intro.value, (line, i) => {
              _push2(`<span class="${ssrRenderClass({ "md:block": isZh.value })}" data-v-bf732cd7${_scopeId}>${ssrInterpolate(line)}</span>`);
            });
            _push2(`<!--]--></p><div class="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3" data-v-bf732cd7${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: downloadHref.value,
              external: !!target.value.build,
              "data-download": "hero",
              class: "inline-flex min-h-12 w-full max-w-72 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 sm:w-auto sm:px-5 text-sm sm:text-[15px] font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-500"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_component_UIcon, {
                    name: downloadIcon.value,
                    class: "size-5"
                  }, null, _parent3, _scopeId2));
                  _push3(`${ssrInterpolate(downloadLabel.value)}`);
                } else {
                  return [
                    createVNode(_component_UIcon, {
                      name: downloadIcon.value,
                      class: "size-5"
                    }, null, 8, ["name"]),
                    createTextVNode(toDisplayString(downloadLabel.value), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="grid w-full max-w-72 grid-cols-2 divide-x divide-slate-200 overflow-hidden rounded-lg border border-slate-300 bg-white sm:w-auto sm:max-w-none dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900" data-v-bf732cd7${_scopeId}><!--[-->`);
            ssrRenderList(demos.value, (demo) => {
              _push2(`<button type="button"${ssrRenderAttr("data-tour", demo.mode)} aria-haspopup="dialog" aria-controls="hoxi-tour"${ssrRenderAttr("aria-label", _ctx.$t("hoxi.product.watch", { mode: demo.name }))} class="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 px-2 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-blue-600 sm:px-4 dark:hover:bg-slate-800 dark:hover:text-blue-400" data-v-bf732cd7${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:play-circle",
                class: "size-5"
              }, null, _parent2, _scopeId));
              _push2(`${ssrInterpolate(demo.name)} <span class="text-xs font-normal text-slate-500 dark:text-slate-400" data-v-bf732cd7${_scopeId}>0:30</span></button>`);
            });
            _push2(`<!--]--></div></div><div class="mt-3 flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400" data-v-bf732cd7${_scopeId}><span data-v-bf732cd7${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.product.note"))}</span>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: `${unref(localePath)("/download")}${unref(isMobile) ? "#desktop" : ""}`,
              class: "inline-flex gap-1 items-center hover:text-blue-600 dark:hover:text-blue-400"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(isMobile) ? _ctx.$t("hoxi.desktop.downloadDefault") : _ctx.$t("hoxi.download.allVersions"))} `);
                  _push3(ssrRenderComponent(_component_UIcon, { name: "ph:arrow-right" }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(isMobile) ? _ctx.$t("hoxi.desktop.downloadDefault") : _ctx.$t("hoxi.download.allVersions")) + " ", 1),
                    createVNode(_component_UIcon, { name: "ph:arrow-right" })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div id="home-desktop" class="mx-auto mt-6 max-w-[1120px] scroll-mt-20 sm:mt-8" data-v-bf732cd7${_scopeId}><div class="mb-3 flex items-center justify-center gap-5 sm:justify-between" data-v-bf732cd7${_scopeId}><div role="group"${ssrRenderAttr("aria-label", _ctx.$t("hoxi.product.demos"))} class="inline-flex rounded-full border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900" data-v-bf732cd7${_scopeId}><!--[-->`);
            ssrRenderList(demos.value, (demo) => {
              _push2(`<button type="button"${ssrRenderAttr("data-preview", demo.mode)}${ssrRenderAttr("aria-pressed", mode.value === demo.mode)} class="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 aria-pressed:bg-slate-900 aria-pressed:text-white sm:px-4 dark:text-slate-300 dark:hover:text-blue-400 dark:aria-pressed:bg-white dark:aria-pressed:text-slate-900" data-v-bf732cd7${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: demo.icon,
                class: "size-4"
              }, null, _parent2, _scopeId));
              _push2(`${ssrInterpolate(demo.label)}</button>`);
            });
            _push2(`<!--]--></div><span aria-live="polite" class="hidden text-sm text-slate-600 sm:block dark:text-slate-300" data-v-bf732cd7${_scopeId}>${ssrInterpolate(mode.value === "code" ? _ctx.$t("hoxi.product.showcase") : _ctx.$t("hoxi.product.workShowcase"))}</span></div>`);
            _push2(ssrRenderComponent(_component_HoxiHomeWorkspaceShowcase, {
              key: `${mode.value}-${unref(locale)}`,
              ref_key: "showcase",
              ref: showcase,
              paused: paused.value,
              "onUpdate:paused": ($event) => paused.value = $event,
              mode: mode.value,
              language: isZh.value ? "zh" : "en"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "text-center" }, [
                createVNode(_component_NuxtLink, {
                  to: `${unref(localePath)("/download")}#changelog`,
                  class: "inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                }, {
                  default: withCtx(() => {
                    var _a;
                    return [
                      createVNode("span", { class: "size-1.5 rounded-full bg-blue-600 dark:bg-blue-400" }),
                      createTextVNode(" " + toDisplayString(_ctx.$t("hoxi.home.heroBadge")) + " ", 1),
                      createVNode("span", { class: "h-3 w-px bg-slate-300 dark:bg-slate-700" }),
                      createVNode("span", { class: "font-mono" }, toDisplayString(((_a = unref(latest)) == null ? void 0 : _a.version) ? `v${unref(latest).version}` : _ctx.$t("hoxi.download.historyTitle")), 1),
                      createVNode(_component_UIcon, {
                        name: "ph:arrow-up-right-bold",
                        class: "size-3"
                      })
                    ];
                  }),
                  _: 1
                }, 8, ["to"]),
                createVNode("h1", { class: "mt-4 text-[clamp(2.125rem,5.3vw,4.75rem)] font-bold leading-[1.14] tracking-[-0.04em] text-balance" }, [
                  createVNode("span", { class: "block sm:inline" }, toDisplayString(_ctx.$t("hoxi.home.titleLine1")), 1),
                  createTextVNode(toDisplayString(spaced.value ? " " : ""), 1),
                  createVNode("span", { class: "block sm:inline text-slate-600 dark:text-slate-400" }, [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.home.titleLine2")), 1),
                    !spaced.value ? (openBlock(), createBlock("span", {
                      key: 0,
                      "aria-hidden": "true",
                      class: "inline-block size-[0.115em] bg-blue-600 dark:bg-blue-400 ml-[0.08em]"
                    })) : createCommentVNode("", true)
                  ])
                ]),
                createVNode("p", { class: "mx-auto mt-4 max-w-[680px] text-balance text-[15px] leading-7 sm:text-lg sm:leading-8 text-slate-600 dark:text-slate-300" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(intro.value, (line, i) => {
                    return openBlock(), createBlock("span", {
                      key: i,
                      class: { "md:block": isZh.value }
                    }, toDisplayString(line), 3);
                  }), 128))
                ]),
                createVNode("div", { class: "mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3" }, [
                  createVNode(_component_NuxtLink, {
                    to: downloadHref.value,
                    external: !!target.value.build,
                    "data-download": "hero",
                    class: "inline-flex min-h-12 w-full max-w-72 items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 sm:w-auto sm:px-5 text-sm sm:text-[15px] font-semibold text-white transition-colors hover:bg-blue-700 dark:hover:bg-blue-500"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_UIcon, {
                        name: downloadIcon.value,
                        class: "size-5"
                      }, null, 8, ["name"]),
                      createTextVNode(toDisplayString(downloadLabel.value), 1)
                    ]),
                    _: 1
                  }, 8, ["to", "external"]),
                  createVNode("div", { class: "grid w-full max-w-72 grid-cols-2 divide-x divide-slate-200 overflow-hidden rounded-lg border border-slate-300 bg-white sm:w-auto sm:max-w-none dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(demos.value, (demo) => {
                      return openBlock(), createBlock("button", {
                        key: demo.mode,
                        type: "button",
                        "data-tour": demo.mode,
                        "aria-haspopup": "dialog",
                        "aria-controls": "hoxi-tour",
                        "aria-label": _ctx.$t("hoxi.product.watch", { mode: demo.name }),
                        class: "inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 px-2 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-blue-600 sm:px-4 dark:hover:bg-slate-800 dark:hover:text-blue-400",
                        onClick: ($event) => playDemo(demo.mode)
                      }, [
                        createVNode(_component_UIcon, {
                          name: "ph:play-circle",
                          class: "size-5"
                        }),
                        createTextVNode(toDisplayString(demo.name) + " ", 1),
                        createVNode("span", { class: "text-xs font-normal text-slate-500 dark:text-slate-400" }, "0:30")
                      ], 8, ["data-tour", "aria-label", "onClick"]);
                    }), 128))
                  ])
                ]),
                createVNode("div", { class: "mt-3 flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400" }, [
                  createVNode("span", null, toDisplayString(_ctx.$t("hoxi.product.note")), 1),
                  createVNode(_component_NuxtLink, {
                    to: `${unref(localePath)("/download")}${unref(isMobile) ? "#desktop" : ""}`,
                    class: "inline-flex gap-1 items-center hover:text-blue-600 dark:hover:text-blue-400"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(isMobile) ? _ctx.$t("hoxi.desktop.downloadDefault") : _ctx.$t("hoxi.download.allVersions")) + " ", 1),
                      createVNode(_component_UIcon, { name: "ph:arrow-right" })
                    ]),
                    _: 1
                  }, 8, ["to"])
                ])
              ]),
              createVNode("div", {
                id: "home-desktop",
                class: "mx-auto mt-6 max-w-[1120px] scroll-mt-20 sm:mt-8"
              }, [
                createVNode("div", { class: "mb-3 flex items-center justify-center gap-5 sm:justify-between" }, [
                  createVNode("div", {
                    role: "group",
                    "aria-label": _ctx.$t("hoxi.product.demos"),
                    class: "inline-flex rounded-full border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(demos.value, (demo) => {
                      return openBlock(), createBlock("button", {
                        key: demo.mode,
                        type: "button",
                        "data-preview": demo.mode,
                        "aria-pressed": mode.value === demo.mode,
                        class: "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 aria-pressed:bg-slate-900 aria-pressed:text-white sm:px-4 dark:text-slate-300 dark:hover:text-blue-400 dark:aria-pressed:bg-white dark:aria-pressed:text-slate-900",
                        onClick: ($event) => mode.value = demo.mode
                      }, [
                        createVNode(_component_UIcon, {
                          name: demo.icon,
                          class: "size-4"
                        }, null, 8, ["name"]),
                        createTextVNode(toDisplayString(demo.label), 1)
                      ], 8, ["data-preview", "aria-pressed", "onClick"]);
                    }), 128))
                  ], 8, ["aria-label"]),
                  createVNode("span", {
                    "aria-live": "polite",
                    class: "hidden text-sm text-slate-600 sm:block dark:text-slate-300"
                  }, toDisplayString(mode.value === "code" ? _ctx.$t("hoxi.product.showcase") : _ctx.$t("hoxi.product.workShowcase")), 1)
                ]),
                (openBlock(), createBlock(_component_HoxiHomeWorkspaceShowcase, {
                  key: `${mode.value}-${unref(locale)}`,
                  ref_key: "showcase",
                  ref: showcase,
                  paused: paused.value,
                  "onUpdate:paused": ($event) => paused.value = $event,
                  mode: mode.value,
                  language: isZh.value ? "zh" : "en"
                }, null, 8, ["paused", "onUpdate:paused", "mode", "language"]))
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
            _push2(`<section id="home-savings" class="scroll-mt-20 py-14 md:py-20 text-center" data-v-bf732cd7${_scopeId}><h2 class="text-base font-medium text-slate-600 dark:text-slate-300" data-v-bf732cd7${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.product.tools"))}</h2><ul class="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-7 gap-y-4 md:gap-x-10 text-lg md:text-xl font-semibold tracking-tight" data-v-bf732cd7${_scopeId}><li class="font-mono tracking-tighter" data-v-bf732cd7${_scopeId}>Claude Code</li><li data-v-bf732cd7${_scopeId}>Codex</li><li data-v-bf732cd7${_scopeId}>Gemini CLI</li><li class="font-mono tracking-tighter" data-v-bf732cd7${_scopeId}>OpenCode</li><li data-v-bf732cd7${_scopeId}>DeepSeek</li><li data-v-bf732cd7${_scopeId}>Ollama</li></ul>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: unref(localePath)("/models"),
              class: "mt-6 inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("hoxi.homeSavings.viewAll"))} `);
                  _push3(ssrRenderComponent(_component_UIcon, { name: "ph:arrow-right" }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.homeSavings.viewAll")) + " ", 1),
                    createVNode(_component_UIcon, { name: "ph:arrow-right" })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</section>`);
            _push2(ssrRenderComponent(_component_HoxiHomeWorkflows, {
              onPlayWork: ($event) => playDemo("work")
            }, null, _parent2, _scopeId));
            _push2(`<section id="home-pillars" class="scroll-mt-16 py-14 md:py-24 border-t border-slate-200 dark:border-slate-800" data-v-bf732cd7${_scopeId}><h2 class="text-3xl sm:text-4xl font-semibold tracking-tight text-balance" data-v-bf732cd7${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.product.control"))}</h2><div class="mt-10 grid gap-9 md:grid-cols-3 md:gap-12" data-v-bf732cd7${_scopeId}><!--[-->`);
            ssrRenderList(foundations.value, (feature) => {
              _push2(`<article data-v-bf732cd7${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: feature.icon,
                class: "size-7 text-slate-500 dark:text-slate-400"
              }, null, _parent2, _scopeId));
              _push2(`<h3 class="mt-4 text-lg font-semibold" data-v-bf732cd7${_scopeId}>${ssrInterpolate(feature.title)}</h3><p class="mt-2 text-[15px] leading-7 text-slate-600 dark:text-slate-400" data-v-bf732cd7${_scopeId}>${ssrInterpolate(feature.body)}</p><a${ssrRenderAttr("href", feature.href)} class="mt-3 inline-flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline" data-v-bf732cd7${_scopeId}>${ssrInterpolate(feature.link)} `);
              _push2(ssrRenderComponent(_component_UIcon, { name: "ph:arrow-up-right" }, null, _parent2, _scopeId));
              _push2(`</a></article>`);
            });
            _push2(`<!--]--></div></section><section id="home-faq" class="scroll-mt-16 grid gap-8 md:grid-cols-[1fr_2fr] py-14 md:py-24 border-t border-slate-200 dark:border-slate-800" data-v-bf732cd7${_scopeId}><h2 class="text-3xl font-semibold tracking-tight" data-v-bf732cd7${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.faqTitle"))}</h2><div class="divide-y divide-slate-200 dark:divide-slate-800" data-v-bf732cd7${_scopeId}><!--[-->`);
            ssrRenderList(faqItems.value, (item) => {
              _push2(`<details name="hoxi-faq" class="group first:-mt-4" data-v-bf732cd7${_scopeId}><summary class="flex cursor-pointer items-center justify-between gap-5 py-4 text-base font-medium hover:text-blue-600 dark:hover:text-blue-400 [&amp;::-webkit-details-marker]:hidden" data-v-bf732cd7${_scopeId}>${ssrInterpolate(item.q)} `);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:plus",
                class: "size-5 shrink-0 group-open:rotate-45"
              }, null, _parent2, _scopeId));
              _push2(`</summary><p class="pb-5 pr-6 text-[15px] leading-7 text-slate-600 dark:text-slate-300" data-v-bf732cd7${_scopeId}>${ssrInterpolate(item.a)}</p></details>`);
            });
            _push2(`<!--]--></div></section>`);
          } else {
            return [
              createVNode("section", {
                id: "home-savings",
                class: "scroll-mt-20 py-14 md:py-20 text-center"
              }, [
                createVNode("h2", { class: "text-base font-medium text-slate-600 dark:text-slate-300" }, toDisplayString(_ctx.$t("hoxi.product.tools")), 1),
                createVNode("ul", { class: "mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-7 gap-y-4 md:gap-x-10 text-lg md:text-xl font-semibold tracking-tight" }, [
                  createVNode("li", { class: "font-mono tracking-tighter" }, "Claude Code"),
                  createVNode("li", null, "Codex"),
                  createVNode("li", null, "Gemini CLI"),
                  createVNode("li", { class: "font-mono tracking-tighter" }, "OpenCode"),
                  createVNode("li", null, "DeepSeek"),
                  createVNode("li", null, "Ollama")
                ]),
                createVNode(_component_NuxtLink, {
                  to: unref(localePath)("/models"),
                  class: "mt-6 inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.homeSavings.viewAll")) + " ", 1),
                    createVNode(_component_UIcon, { name: "ph:arrow-right" })
                  ]),
                  _: 1
                }, 8, ["to"])
              ]),
              createVNode(_component_HoxiHomeWorkflows, {
                onPlayWork: ($event) => playDemo("work")
              }, null, 8, ["onPlayWork"]),
              createVNode("section", {
                id: "home-pillars",
                class: "scroll-mt-16 py-14 md:py-24 border-t border-slate-200 dark:border-slate-800"
              }, [
                createVNode("h2", { class: "text-3xl sm:text-4xl font-semibold tracking-tight text-balance" }, toDisplayString(_ctx.$t("hoxi.product.control")), 1),
                createVNode("div", { class: "mt-10 grid gap-9 md:grid-cols-3 md:gap-12" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(foundations.value, (feature) => {
                    return openBlock(), createBlock("article", {
                      key: feature.title
                    }, [
                      createVNode(_component_UIcon, {
                        name: feature.icon,
                        class: "size-7 text-slate-500 dark:text-slate-400"
                      }, null, 8, ["name"]),
                      createVNode("h3", { class: "mt-4 text-lg font-semibold" }, toDisplayString(feature.title), 1),
                      createVNode("p", { class: "mt-2 text-[15px] leading-7 text-slate-600 dark:text-slate-400" }, toDisplayString(feature.body), 1),
                      createVNode("a", {
                        href: feature.href,
                        class: "mt-3 inline-flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                      }, [
                        createTextVNode(toDisplayString(feature.link) + " ", 1),
                        createVNode(_component_UIcon, { name: "ph:arrow-up-right" })
                      ], 8, ["href"])
                    ]);
                  }), 128))
                ])
              ]),
              createVNode("section", {
                id: "home-faq",
                class: "scroll-mt-16 grid gap-8 md:grid-cols-[1fr_2fr] py-14 md:py-24 border-t border-slate-200 dark:border-slate-800"
              }, [
                createVNode("h2", { class: "text-3xl font-semibold tracking-tight" }, toDisplayString(_ctx.$t("hoxi.desktop.faqTitle")), 1),
                createVNode("div", { class: "divide-y divide-slate-200 dark:divide-slate-800" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(faqItems.value, (item) => {
                    return openBlock(), createBlock("details", {
                      key: item.q,
                      name: "hoxi-faq",
                      class: "group first:-mt-4"
                    }, [
                      createVNode("summary", { class: "flex cursor-pointer items-center justify-between gap-5 py-4 text-base font-medium hover:text-blue-600 dark:hover:text-blue-400 [&::-webkit-details-marker]:hidden" }, [
                        createTextVNode(toDisplayString(item.q) + " ", 1),
                        createVNode(_component_UIcon, {
                          name: "ph:plus",
                          class: "size-5 shrink-0 group-open:rotate-45"
                        })
                      ]),
                      createVNode("p", { class: "pb-5 pr-6 text-[15px] leading-7 text-slate-600 dark:text-slate-300" }, toDisplayString(item.a), 1)
                    ]);
                  }), 128))
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<section class="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-4 py-16 sm:py-24 text-center" data-v-bf732cd7>`);
      _push(ssrRenderComponent(_component_HoxiWordmark, { class: "mx-auto h-7 w-auto" }, null, _parent));
      _push(`<h2 class="mt-6 text-balance text-3xl md:text-4xl font-semibold tracking-tight" data-v-bf732cd7>${ssrInterpolate(_ctx.$t("hoxi.product.start"))}</h2><div class="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold" data-v-bf732cd7>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: downloadHref.value,
        external: !!target.value.build,
        "data-download": "footer",
        class: "inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-5 py-3"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UIcon, {
              name: downloadIcon.value,
              class: "size-5"
            }, null, _parent2, _scopeId));
            _push2(`${ssrInterpolate(downloadLabel.value)}`);
          } else {
            return [
              createVNode(_component_UIcon, {
                name: downloadIcon.value,
                class: "size-5"
              }, null, 8, ["name"]),
              createTextVNode(toDisplayString(downloadLabel.value), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a${ssrRenderAttr("href", github)} class="inline-flex gap-2 items-center hover:text-blue-600 dark:hover:text-blue-400" data-v-bf732cd7>GitHub `);
      _push(ssrRenderComponent(_component_UIcon, { name: "ph:arrow-up-right" }, null, _parent));
      _push(`</a></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/download"),
        class: "mt-5 inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` macOS \xB7 Windows \xB7 Linux \xB7 iOS \xB7 Android `);
          } else {
            return [
              createTextVNode(" macOS \xB7 Windows \xB7 Linux \xB7 iOS \xB7 Android ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-bf732cd7"]]);

export { index as default };
//# sourceMappingURL=index-B3xM03q1.mjs.map
