import __nuxt_component_0$1 from './HoxiContainer-DDAEb0_Y.mjs';
import { u as useI18n$1, n as _sfc_main$10 } from './server.mjs';
import { defineComponent, computed, mergeProps, withCtx, createVNode, resolveDynamicComponent, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, unref, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderVNode, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHoxiCommunity } from './useHoxiCommunity-DoiKwzcU.mjs';
import { d as downloadUrls, f as formatBytes } from './download-device-DAxZsjpC.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "HoxiMobileDownloads",
  __ssrInlineRender: true,
  props: {
    release: {},
    device: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n$1();
    const { open: openCommunity } = useHoxiCommunity();
    const first = computed(() => props.device === "ios" || props.device === "android");
    const platforms = computed(() => {
      const items = [
        { key: "ios", title: t("hoxi.download.mobileIosTitle"), arch: t("hoxi.download.mobileIosArch"), icon: "ph:apple-logo" },
        { key: "android", title: t("hoxi.download.mobileAndroidTitle"), arch: t("hoxi.download.mobileAndroidArch"), icon: "ph:android-logo-bold" }
      ];
      if (props.device === "android") items.reverse();
      return items.map((item) => {
        var _a, _b;
        const info = (_b = (_a = props.release) == null ? void 0 : _a.platforms) == null ? void 0 : _b[item.key];
        const [url] = downloadUrls(info);
        const ipa = item.key === "ios" && !!url && (/\.ipa$/i.test((info == null ? void 0 : info.filename) || "") || /\.ipa$/i.test(new URL(url).pathname));
        const format = ipa ? "IPA" : item.key === "ios" ? "iOS" : "Android";
        return { ...item, url, ipa, format, size: formatBytes(info == null ? void 0 : info.size) };
      });
    });
    const features = computed(() => [
      { icon: "ph:qr-code-bold", title: t("hoxi.download.mobileF1Title"), desc: t("hoxi.download.mobileF1Desc") },
      { icon: "ph:shield-check-bold", title: t("hoxi.download.mobileF2Title"), desc: t("hoxi.download.mobileF2Desc") },
      { icon: "ph:squares-four-bold", title: t("hoxi.download.mobileF3Title"), desc: t("hoxi.download.mobileF3Desc") }
    ]);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HoxiContainer = __nuxt_component_0$1;
      const _component_UIcon = _sfc_main$10;
      _push(ssrRenderComponent(_component_HoxiContainer, mergeProps({ class: "w-full py-10 md:py-16" }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<section id="mobile" class="scroll-mt-24 space-y-6"${_scopeId}><div class="max-w-2xl space-y-2"${_scopeId}><p class="font-mono text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400"${_scopeId}>${ssrInterpolate(((_a = __props.release) == null ? void 0 : _a.version) ? `MOBILE \xB7 v${__props.release.version} \xB7 ${__props.release.createdAt.slice(0, 10)}` : _ctx.$t("hoxi.download.mobileBadge"))}</p>`);
            ssrRenderVNode(_push2, createVNode(resolveDynamicComponent(first.value ? "h1" : "h2"), { class: "text-2xl md:text-3xl font-bold tracking-tight text-slate-950 dark:text-white" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("hoxi.download.mobileTitle"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.download.mobileTitle")), 1)
                  ];
                }
              }),
              _: 1
            }), _parent2, _scopeId);
            _push2(`<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileSubtitle"))}</p></div><div class="grid gap-4 lg:grid-cols-2"${_scopeId}><article class="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6"${_scopeId}><div class="divide-y divide-slate-100 dark:divide-slate-800"${_scopeId}><!--[-->`);
            ssrRenderList(platforms.value, (item) => {
              var _a2, _b2;
              _push2(`<div class="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"${_scopeId}><div class="flex items-start gap-3 min-w-0"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: item.icon,
                class: "size-6 shrink-0 text-slate-700 dark:text-slate-200"
              }, null, _parent2, _scopeId));
              _push2(`<div${_scopeId}><h3 class="text-[15px] font-semibold text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(item.title)} `);
              if (!item.url || ((_a2 = __props.release) == null ? void 0 : _a2.version)) {
                _push2(`<span class="ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(item.url ? `v${(_b2 = __props.release) == null ? void 0 : _b2.version}` : _ctx.$t("hoxi.download.mobileStatusBadge"))}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</h3><p class="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed"${_scopeId}>${ssrInterpolate(item.ipa ? _ctx.$t("hoxi.download.mobileIosIpa") : item.arch)} `);
              if (item.size) {
                _push2(`<span class="whitespace-nowrap"${_scopeId}>\xB7 ${ssrInterpolate(item.size)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</p></div></div>`);
              if (item.url) {
                _push2(`<a${ssrRenderAttr("href", item.url)} target="_blank" rel="noopener noreferrer"${ssrRenderAttr("aria-label", `${_ctx.$t("hoxi.nav.download")} ${item.format} \xB7 ${item.title}`)} class="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 min-h-11 text-sm font-semibold text-white transition-colors"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:download-simple-bold",
                  class: "size-4"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(_ctx.$t("hoxi.nav.download"))} ${ssrInterpolate(item.format)}</a>`);
              } else {
                _push2(`<button type="button" class="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 px-4 min-h-11 text-sm cursor-pointer"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:bell-ringing-bold",
                  class: "size-4"
                }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(_ctx.$t("hoxi.download.mobileNotifyBtn"))}</button>`);
              }
              _push2(`</div>`);
            });
            _push2(`<!--]--></div><ul class="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400"${_scopeId}><!--[-->`);
            ssrRenderList(features.value, (feature) => {
              _push2(`<li class="flex items-center gap-1.5"${ssrRenderAttr("title", feature.desc)}${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: feature.icon,
                class: "size-4 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(feature.title)}</li>`);
            });
            _push2(`<!--]--></ul></article><article class="min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between gap-6"${_scopeId}><div class="space-y-3"${_scopeId}><span class="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:github-logo-bold",
              class: "size-4"
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteBadge"))}</span><h3 class="text-lg font-semibold tracking-tight text-slate-950 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteTitle"))}</h3><p class="text-sm leading-relaxed text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteDesc"))}</p></div><div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800"${_scopeId}><span class="font-mono text-xs text-slate-500 dark:text-slate-400"${_scopeId}>Apache-2.0 \xB7 v0.7.16</span><a href="https://github.com/hoxiai/hoxi/tree/v0.7.16/mobile" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.download.mobileRemoteCta"))} `);
            _push2(ssrRenderComponent(_component_UIcon, { name: "ph:arrow-up-right" }, null, _parent2, _scopeId));
            _push2(`</a></div></article></div>`);
            if (first.value) {
              _push2(`<a href="#desktop" class="inline-block text-sm text-blue-600 dark:text-blue-400 hover:underline"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.desktop.downloadDefault"))} \u2193</a>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</section>`);
          } else {
            return [
              createVNode("section", {
                id: "mobile",
                class: "scroll-mt-24 space-y-6"
              }, [
                createVNode("div", { class: "max-w-2xl space-y-2" }, [
                  createVNode("p", { class: "font-mono text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400" }, toDisplayString(((_b = __props.release) == null ? void 0 : _b.version) ? `MOBILE \xB7 v${__props.release.version} \xB7 ${__props.release.createdAt.slice(0, 10)}` : _ctx.$t("hoxi.download.mobileBadge")), 1),
                  (openBlock(), createBlock(resolveDynamicComponent(first.value ? "h1" : "h2"), { class: "text-2xl md:text-3xl font-bold tracking-tight text-slate-950 dark:text-white" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("hoxi.download.mobileTitle")), 1)
                    ]),
                    _: 1
                  })),
                  createVNode("p", { class: "text-sm leading-relaxed text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.mobileSubtitle")), 1)
                ]),
                createVNode("div", { class: "grid gap-4 lg:grid-cols-2" }, [
                  createVNode("article", { class: "min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6" }, [
                    createVNode("div", { class: "divide-y divide-slate-100 dark:divide-slate-800" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(platforms.value, (item) => {
                        var _a2, _b2;
                        return openBlock(), createBlock("div", {
                          key: item.key,
                          class: "py-4 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        }, [
                          createVNode("div", { class: "flex items-start gap-3 min-w-0" }, [
                            createVNode(_component_UIcon, {
                              name: item.icon,
                              class: "size-6 shrink-0 text-slate-700 dark:text-slate-200"
                            }, null, 8, ["name"]),
                            createVNode("div", null, [
                              createVNode("h3", { class: "text-[15px] font-semibold text-slate-950 dark:text-white" }, [
                                createTextVNode(toDisplayString(item.title) + " ", 1),
                                !item.url || ((_a2 = __props.release) == null ? void 0 : _a2.version) ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400"
                                }, toDisplayString(item.url ? `v${(_b2 = __props.release) == null ? void 0 : _b2.version}` : _ctx.$t("hoxi.download.mobileStatusBadge")), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("p", { class: "mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed" }, [
                                createTextVNode(toDisplayString(item.ipa ? _ctx.$t("hoxi.download.mobileIosIpa") : item.arch) + " ", 1),
                                item.size ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "whitespace-nowrap"
                                }, "\xB7 " + toDisplayString(item.size), 1)) : createCommentVNode("", true)
                              ])
                            ])
                          ]),
                          item.url ? (openBlock(), createBlock("a", {
                            key: 0,
                            href: item.url,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "aria-label": `${_ctx.$t("hoxi.nav.download")} ${item.format} \xB7 ${item.title}`,
                            class: "shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-4 min-h-11 text-sm font-semibold text-white transition-colors"
                          }, [
                            createVNode(_component_UIcon, {
                              name: "ph:download-simple-bold",
                              class: "size-4"
                            }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("hoxi.nav.download")) + " " + toDisplayString(item.format), 1)
                          ], 8, ["href", "aria-label"])) : (openBlock(), createBlock("button", {
                            key: 1,
                            type: "button",
                            class: "shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 px-4 min-h-11 text-sm cursor-pointer",
                            onClick: unref(openCommunity)
                          }, [
                            createVNode(_component_UIcon, {
                              name: "ph:bell-ringing-bold",
                              class: "size-4"
                            }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("hoxi.download.mobileNotifyBtn")), 1)
                          ], 8, ["onClick"]))
                        ]);
                      }), 128))
                    ]),
                    createVNode("ul", { class: "border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(features.value, (feature) => {
                        return openBlock(), createBlock("li", {
                          key: feature.icon,
                          class: "flex items-center gap-1.5",
                          title: feature.desc
                        }, [
                          createVNode(_component_UIcon, {
                            name: feature.icon,
                            class: "size-4 shrink-0"
                          }, null, 8, ["name"]),
                          createTextVNode(" " + toDisplayString(feature.title), 1)
                        ], 8, ["title"]);
                      }), 128))
                    ])
                  ]),
                  createVNode("article", { class: "min-w-0 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-5 sm:p-6 flex flex-col justify-between gap-6" }, [
                    createVNode("div", { class: "space-y-3" }, [
                      createVNode("span", { class: "inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-300" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:github-logo-bold",
                          class: "size-4"
                        }),
                        createTextVNode(" " + toDisplayString(_ctx.$t("hoxi.download.mobileRemoteBadge")), 1)
                      ]),
                      createVNode("h3", { class: "text-lg font-semibold tracking-tight text-slate-950 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteTitle")), 1),
                      createVNode("p", { class: "text-sm leading-relaxed text-slate-600 dark:text-slate-400" }, toDisplayString(_ctx.$t("hoxi.download.mobileRemoteDesc")), 1)
                    ]),
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800" }, [
                      createVNode("span", { class: "font-mono text-xs text-slate-500 dark:text-slate-400" }, "Apache-2.0 \xB7 v0.7.16"),
                      createVNode("a", {
                        href: "https://github.com/hoxiai/hoxi/tree/v0.7.16/mobile",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "inline-flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                      }, [
                        createTextVNode(toDisplayString(_ctx.$t("hoxi.download.mobileRemoteCta")) + " ", 1),
                        createVNode(_component_UIcon, { name: "ph:arrow-up-right" })
                      ])
                    ])
                  ])
                ]),
                first.value ? (openBlock(), createBlock("a", {
                  key: 0,
                  href: "#desktop",
                  class: "inline-block text-sm text-blue-600 dark:text-blue-400 hover:underline"
                }, toDisplayString(_ctx.$t("hoxi.desktop.downloadDefault")) + " \u2193", 1)) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/components/HoxiMobileDownloads.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_0 = Object.assign(_sfc_main, { __name: "HoxiMobileDownloads" });

export { __nuxt_component_0 as default };
//# sourceMappingURL=HoxiMobileDownloads-Cr2DkUa3.mjs.map
