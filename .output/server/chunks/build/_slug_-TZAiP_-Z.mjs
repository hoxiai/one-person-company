import __nuxt_component_0 from './HoxiContainer-DDAEb0_Y.mjs';
import { u as useI18n, E as useLocaleRouter, c as useSettings, y as useFetch, bE as createError, bz as useSeoMeta, bA as useJsonLd, P as __nuxt_component_3$4, j as _sfc_main$10 } from './server.mjs';
import __nuxt_component_4 from './HoxiTag-BKjedtA0.mjs';
import __nuxt_component_7 from './HoxiSectionLabel-Cv4g6RWU.mjs';
import { defineComponent, computed, withAsyncContext, ref, withCtx, unref, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList } from 'vue/server-renderer';
import { useRoute } from 'vue-router';
import { h as hoxiGateways } from './gateways-DfokFoY1.mjs';
import { h as hoxiModels } from './models-Dw32LvsO.mjs';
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
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { locale, t } = useI18n();
    const { localePath } = useLocaleRouter();
    const { getSetting } = useSettings();
    const isZhLocale = computed(() => {
      const raw = typeof locale === "object" && (locale == null ? void 0 : locale.value) ? String(locale.value) : String(locale || "en");
      return raw.toLowerCase().startsWith("zh");
    });
    const slug = computed(() => {
      const raw = route.params.slug;
      const parts = Array.isArray(raw) ? raw : [raw];
      return String(parts.at(-1) || "").trim();
    });
    const { data: dbGateways } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/hoxi/gateways",
      {
        key: "hoxi-db-gateways",
        default: () => null
      },
      "$q-8mPH-VOo"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const effectiveGateways = computed(() => {
      if (dbGateways.value && Array.isArray(dbGateways.value) && dbGateways.value.length > 0) {
        return dbGateways.value;
      }
      try {
        const raw = getSetting("hoxi_gateways_override");
        if (raw && typeof raw === "string") {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch {
      }
      return hoxiGateways;
    });
    const gateway = computed(() => {
      const target = slug.value.toLowerCase();
      return effectiveGateways.value.find((g) => g.id.toLowerCase() === target);
    });
    if (!gateway.value) {
      throw createError({ statusCode: 404, statusMessage: "Gateway not found", fatal: true });
    }
    const gatewayDescription = computed(() => {
      if (!gateway.value) return "";
      const g = gateway.value;
      const own = g.isSelfOperated ? "\u8FD9\u662F\u6211\u81EA\u5DF1\u8FD0\u8425\u7684\u7F51\u5173\u3002" : "";
      return `${own}\u5EF6\u8FDF ${g.latencyMs}ms\uFF0C\u5728\u7EBF\u7387 ${g.uptime}\uFF0C\u652F\u6301 ${g.models.slice(0, 3).join("\u3001")} \u7B49\u6A21\u578B\uFF0C\u5355\u4EF7\u6BD4\u5B98\u65B9\u4F4E\u7EA6 ${g.savingsPercent}%\u3002`;
    });
    const copiedUrl = ref("");
    const copyBaseUrl = (url) => {
    };
    const getModelSlug = (modelName) => {
      const norm = modelName.toLowerCase().replace(/[^a-z0-9]/g, "");
      const found = hoxiModels.find((m) => {
        const mNorm = m.name.toLowerCase().replace(/[^a-z0-9]/g, "");
        return mNorm === norm || mNorm.includes(norm) || norm.includes(mNorm);
      });
      return found ? found.slug : null;
    };
    const getModelApiName = (modelName) => {
      const slug2 = getModelSlug(modelName);
      if (slug2) {
        const found = hoxiModels.find((m) => m.slug === slug2);
        if (found == null ? void 0 : found.apiName) return found.apiName;
      }
      return modelName.toLowerCase().replace(/\s+/g, "-");
    };
    const alternatives = computed(() => {
      if (!gateway.value) return [];
      return effectiveGateways.value.filter((g) => {
        var _a;
        return g.id !== ((_a = gateway.value) == null ? void 0 : _a.id);
      }).slice(0, 3);
    });
    const gatewaySeoTitle = computed(() => {
      const brand = String(t("hoxi.brand.name") || "Hoxi");
      if (!gateway.value) {
        return isZhLocale.value ? `\u4E2D\u8F6C\u7AD9\u8BE6\u60C5 | ${brand}` : `AI Gateway Details | ${brand}`;
      }
      return isZhLocale.value ? `${gateway.value.name}\uFF1A\u5EF6\u8FDF\u3001\u4EF7\u683C\u4E0E\u63A5\u5165\u914D\u7F6E | ${brand}` : `${gateway.value.name} \u2014 Latency, Pricing & Base URL Setup | ${brand}`;
    });
    const gatewaySeoDescription = computed(() => {
      if (!gateway.value) return "";
      const g = gateway.value;
      if (isZhLocale.value) {
        return `${g.name} (${g.domain})\uFF1A\u5728\u7EBF\u7387 ${g.uptime}\uFF0C\u5EF6\u8FDF ${g.latencyMs}ms\uFF0C\u8F93\u5165\u5355\u4EF7 ${g.priceLabel}\uFF0C\u6BD4\u5B98\u65B9\u4EF7\u4F4E\u7EA6 ${g.savingsPercent}%\u3002\u652F\u6301 ${g.models.slice(0, 3).join("\u3001")}\u3002`;
      }
      return `${g.name} (${g.domain}): ${g.uptime} uptime, ${g.latencyMs}ms latency, ${g.priceLabel} input pricing (~${g.savingsPercent}% below list). Supports ${g.models.slice(0, 3).join(", ")}.`;
    });
    useSeoMeta({
      title: () => gatewaySeoTitle.value,
      description: () => gatewaySeoDescription.value,
      ogTitle: () => gatewaySeoTitle.value,
      ogDescription: () => gatewaySeoDescription.value,
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterTitle: () => gatewaySeoTitle.value,
      twitterDescription: () => gatewaySeoDescription.value,
      keywords: () => {
        if (!gateway.value) return "";
        return isZhLocale.value ? `${gateway.value.name}, ${gateway.value.domain}, AI \u4E2D\u8F6C\u7AD9, Cursor Base URL, ${gateway.value.models.join(", ")}` : `${gateway.value.name}, ${gateway.value.domain}, AI API Gateway, OpenAI Base URL, ${gateway.value.models.join(", ")}`;
      }
    });
    useJsonLd("hoxi-gateway-detail", computed(() => {
      if (!gateway.value) return [];
      const g = gateway.value;
      return [
        {
          "@type": "Service",
          name: g.name,
          description: gatewaySeoDescription.value,
          provider: {
            "@type": "Organization",
            name: g.name,
            url: g.url || localePath(`/gateways/${g.id}`)
          },
          offers: {
            "@type": "Offer",
            price: g.pricePerM,
            priceCurrency: "CNY",
            description: isZhLocale.value ? `${g.priceLabel} (\u76F4\u964D ${g.savingsPercent}%)` : `${g.priceLabel} (save ${g.savingsPercent}%)`,
            url: localePath(`/gateways/${g.id}`)
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t("hoxi.nav.home"), item: localePath("/") },
            { "@type": "ListItem", position: 2, name: t("hoxi.nav.gateways"), item: localePath("/gateways") },
            { "@type": "ListItem", position: 3, name: g.name, item: localePath(`/gateways/${g.id}`) }
          ]
        }
      ];
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HoxiContainer = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_3$4;
      const _component_UIcon = _sfc_main$10;
      const _component_HoxiTag = __nuxt_component_4;
      const _component_HoxiSectionLabel = __nuxt_component_7;
      _push(ssrRenderComponent(_component_HoxiContainer, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (gateway.value) {
              _push2(`<div class="py-8 md:py-16"${_scopeId}><div class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)("/"),
                class: "hover:text-slate-900 dark:hover:text-white transition-colors"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u9996\u9875 `);
                  } else {
                    return [
                      createTextVNode(" \u9996\u9875 ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<span${_scopeId}>/</span>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)("/gateways"),
                class: "hover:text-slate-900 dark:hover:text-white transition-colors"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` AI \u4E2D\u8F6C\u7AD9\u5BF9\u6BD4 `);
                  } else {
                    return [
                      createTextVNode(" AI \u4E2D\u8F6C\u7AD9\u5BF9\u6BD4 ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<span${_scopeId}>/</span><span class="text-slate-900 dark:text-white font-medium truncate max-w-[200px] sm:max-w-none"${_scopeId}>${ssrInterpolate(gateway.value.name)}</span></div>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)("/gateways"),
                class: "inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-6"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_UIcon, {
                      name: "ph:arrow-left",
                      class: "w-4 h-4"
                    }, null, _parent3, _scopeId2));
                    _push3(`<span${_scopeId2}>\u8FD4\u56DE\u4E2D\u8F6C\u7AD9\u5BF9\u6BD4</span>`);
                  } else {
                    return [
                      createVNode(_component_UIcon, {
                        name: "ph:arrow-left",
                        class: "w-4 h-4"
                      }),
                      createVNode("span", null, "\u8FD4\u56DE\u4E2D\u8F6C\u7AD9\u5BF9\u6BD4")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-8"${_scopeId}><div class="flex-1"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><span class="inline-block h-3.5 w-3.5 rounded-full bg-emerald-500 shrink-0"${_scopeId}></span><h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight"${_scopeId}>${ssrInterpolate(gateway.value.name)}</h1></div><div class="mt-3 flex flex-wrap items-center gap-2"${_scopeId}>`);
              if (gateway.value.badge) {
                _push2(ssrRenderComponent(_component_HoxiTag, {
                  tone: gateway.value.badgeTone || "positive"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(gateway.value.badge)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(gateway.value.badge), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span class="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-mono text-slate-600 dark:text-slate-300"${_scopeId}>${ssrInterpolate(gateway.value.domain)}</span><span class="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"${_scopeId}><span class="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"${_scopeId}></span><span${_scopeId}>\u5728\u7EBF\u7387 ${ssrInterpolate(gateway.value.uptime)}</span></span><span class="inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 text-xs font-mono font-medium text-blue-700 dark:text-blue-300"${_scopeId}> \u5EF6\u8FDF ${ssrInterpolate(gateway.value.latencyMs)}ms </span></div><p class="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl"${_scopeId}>${ssrInterpolate(gatewayDescription.value)}</p></div><div class="w-full md:w-80 shrink-0 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-5 shadow-xs"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-xs text-slate-400 dark:text-slate-500 font-medium"${_scopeId}>\u5355\u4EF7</span><span class="inline-flex items-center rounded bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40"${_scopeId}> \u7701 ${ssrInterpolate(gateway.value.savingsPercent)}% </span></div><div class="mt-2 flex items-baseline gap-2"${_scopeId}><span class="text-3xl font-black text-slate-900 dark:text-white tracking-tight"${_scopeId}>${ssrInterpolate(gateway.value.priceLabel)}</span><span class="text-xs text-slate-400 dark:text-slate-500 line-through"${_scopeId}>\u5B98\u65B9\u7EA6 \xA5${ssrInterpolate(gateway.value.officialPriceCNY)}/M</span></div><div class="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200/60 dark:border-slate-800 pt-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-slate-400 dark:text-slate-500"${_scopeId}>Base URL\uFF1A</span><span class="font-mono text-emerald-600 dark:text-emerald-400 font-bold truncate max-w-[170px]"${ssrRenderAttr("title", gateway.value.baseUrl)}${_scopeId}>${ssrInterpolate(gateway.value.baseUrl)}</span></div><!--[-->`);
              ssrRenderList(gateway.value.features, (feature) => {
                _push2(`<div class="flex items-center gap-1.5 text-slate-600 dark:text-slate-300"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:check",
                  class: "w-3.5 h-3.5 text-slate-400 dark:text-slate-500"
                }, null, _parent2, _scopeId));
                _push2(`<span${_scopeId}>${ssrInterpolate(feature)}</span></div>`);
              });
              _push2(`<!--]--></div><div class="mt-5 space-y-2"${_scopeId}><button type="button" class="flex items-center justify-center gap-1.5 w-full rounded-xl bg-slate-900 dark:bg-blue-600 py-2.5 text-xs font-semibold text-white hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors shadow-xs cursor-pointer"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:copy",
                class: "w-3.5 h-3.5"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(copiedUrl.value === gateway.value.baseUrl ? "\u5DF2\u590D\u5236 Base URL \u2713" : "\u590D\u5236 Base URL")}</span></button>`);
              if (gateway.value.url) {
                _push2(`<a${ssrRenderAttr("href", gateway.value.url)} target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-slate-400 transition-colors"${_scopeId}><span${_scopeId}>\u524D\u5F80\u5B98\u7F51 \u2197</span></a>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div></div><section class="mt-10 grid gap-4 sm:grid-cols-2"${_scopeId}><div class="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"${_scopeId}><div class="text-xs text-slate-400 font-medium dark:text-slate-500"${_scopeId}>\u5EF6\u8FDF</div><div class="mt-1 text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400"${_scopeId}>${ssrInterpolate(gateway.value.latencyMs)}ms </div></div><div class="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4"${_scopeId}><div class="text-xs text-slate-400 font-medium dark:text-slate-500"${_scopeId}>\u5728\u7EBF\u7387</div><div class="mt-1 text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400"${_scopeId}>${ssrInterpolate(gateway.value.uptime)}</div></div></section><section class="mt-12"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`\u652F\u6301\u7684\u6A21\u578B`);
                  } else {
                    return [
                      createTextVNode("\u652F\u6301\u7684\u6A21\u578B")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="mt-4 overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs"${_scopeId}><table class="w-full text-left text-xs"${_scopeId}><thead class="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 font-medium text-slate-400 dark:text-slate-500"${_scopeId}><tr${_scopeId}><th class="py-3 px-4"${_scopeId}>\u6A21\u578B\u540D\u79F0</th><th class="py-3 px-4"${_scopeId}>API \u8C03\u7528\u6807\u8BC6 (Model Name)</th><th class="py-3 px-4"${_scopeId}>\u5355\u4EF7 (\xA5/M)</th><th class="py-3 px-4"${_scopeId}>\u5B98\u65B9\u539F\u4EF7</th><th class="py-3 px-4"${_scopeId}>\u6BD4\u5B98\u65B9\u4EF7</th><th class="py-3 px-4 text-right"${_scopeId}>\u8BE6\u60C5</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300"${_scopeId}><!--[-->`);
              ssrRenderList(gateway.value.models, (modelName) => {
                _push2(`<tr class="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"${_scopeId}><td class="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100"${_scopeId}><div class="flex items-center gap-1.5"${_scopeId}><span class="h-2 w-2 rounded-full bg-blue-500"${_scopeId}></span><span${_scopeId}>${ssrInterpolate(modelName)}</span></div></td><td class="py-3.5 px-4 font-mono text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(getModelApiName(modelName))}</td><td class="py-3.5 px-4 font-bold text-slate-900 dark:text-white font-mono text-sm"${_scopeId}>${ssrInterpolate(gateway.value.priceLabel)}</td><td class="py-3.5 px-4 font-mono text-slate-400 line-through dark:text-slate-500"${_scopeId}> \xA5${ssrInterpolate(gateway.value.officialPriceCNY)}/M </td><td class="py-3.5 px-4"${_scopeId}><span class="inline-flex items-center rounded bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60"${_scopeId}> \u7701 ${ssrInterpolate(gateway.value.savingsPercent)}% </span></td><td class="py-3.5 px-4 text-right"${_scopeId}>`);
                if (getModelSlug(modelName)) {
                  _push2(ssrRenderComponent(_component_NuxtLink, {
                    to: unref(localePath)(`/models/${getModelSlug(modelName)}`),
                    class: "text-blue-600 dark:text-blue-400 font-medium hover:underline inline-flex items-center gap-1"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`<span${_scopeId2}>\u8BE6\u60C5</span>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:arrow-right",
                          class: "w-3 h-3"
                        }, null, _parent3, _scopeId2));
                      } else {
                        return [
                          createVNode("span", null, "\u8BE6\u60C5"),
                          createVNode(_component_UIcon, {
                            name: "ph:arrow-right",
                            class: "w-3 h-3"
                          })
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<span class="text-slate-300 dark:text-slate-600"${_scopeId}>\u2014</span>`);
                }
                _push2(`</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div></section>`);
              if (alternatives.value.length) {
                _push2(`<section class="mt-14 border-t border-slate-100 dark:border-slate-800 pt-10"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div${_scopeId}>`);
                _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`\u5176\u4ED6\u4E2D\u8F6C\u7AD9`);
                    } else {
                      return [
                        createTextVNode("\u5176\u4ED6\u4E2D\u8F6C\u7AD9")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div>`);
                _push2(ssrRenderComponent(_component_NuxtLink, {
                  to: unref(localePath)("/gateways"),
                  class: "text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<span${_scopeId2}>\u5168\u90E8\u4E2D\u8F6C\u7AD9</span>`);
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: "ph:arrow-right",
                        class: "w-3.5 h-3.5"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode("span", null, "\u5168\u90E8\u4E2D\u8F6C\u7AD9"),
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-right",
                          class: "w-3.5 h-3.5"
                        })
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div><div class="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3"${_scopeId}><!--[-->`);
                ssrRenderList(alternatives.value, (alt) => {
                  _push2(ssrRenderComponent(_component_NuxtLink, {
                    key: alt.id,
                    to: unref(localePath)(`/gateways/${alt.id}`),
                    class: "group rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs block"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`<div class="flex items-center justify-between"${_scopeId2}><div class="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white text-xs"${_scopeId2}><span class="inline-block h-2 w-2 rounded-full bg-emerald-500"${_scopeId2}></span><span${_scopeId2}>${ssrInterpolate(alt.name)}</span></div><span class="text-xs font-bold text-slate-900 dark:text-white font-mono"${_scopeId2}>${ssrInterpolate(alt.priceLabel)}</span></div><p class="mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-1"${_scopeId2}>${ssrInterpolate(alt.features.join(" \xB7 "))}</p><div class="mt-3 flex items-center justify-between text-[11px] text-blue-600 dark:text-blue-400 font-medium"${_scopeId2}><span class="font-mono"${_scopeId2}>${ssrInterpolate(alt.latencyMs)}ms</span><span class="group-hover:translate-x-0.5 transition-transform"${_scopeId2}>\u67E5\u770B\u8BE6\u60C5 \u2192</span></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex items-center justify-between" }, [
                            createVNode("div", { class: "flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white text-xs" }, [
                              createVNode("span", { class: "inline-block h-2 w-2 rounded-full bg-emerald-500" }),
                              createVNode("span", null, toDisplayString(alt.name), 1)
                            ]),
                            createVNode("span", { class: "text-xs font-bold text-slate-900 dark:text-white font-mono" }, toDisplayString(alt.priceLabel), 1)
                          ]),
                          createVNode("p", { class: "mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-1" }, toDisplayString(alt.features.join(" \xB7 ")), 1),
                          createVNode("div", { class: "mt-3 flex items-center justify-between text-[11px] text-blue-600 dark:text-blue-400 font-medium" }, [
                            createVNode("span", { class: "font-mono" }, toDisplayString(alt.latencyMs) + "ms", 1),
                            createVNode("span", { class: "group-hover:translate-x-0.5 transition-transform" }, "\u67E5\u770B\u8BE6\u60C5 \u2192")
                          ])
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                });
                _push2(`<!--]--></div></section>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<div class="py-20 text-center space-y-4"${_scopeId}><h2 class="text-xl font-bold text-slate-900 dark:text-white"${_scopeId}>\u672A\u627E\u5230\u5BF9\u5E94\u4E2D\u8F6C\u4E13\u7EBF</h2><p class="text-xs text-slate-500 dark:text-slate-400"${_scopeId}>\u8BE5\u4E13\u7EBF\u53EF\u80FD\u5DF2\u66F4\u540D\u6216\u4E0B\u67B6</p>`);
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(localePath)("/gateways"),
                class: "inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition-colors"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u8FD4\u56DE\u4E2D\u8F6C\u7AD9\u5BF9\u6BD4 `);
                  } else {
                    return [
                      createTextVNode(" \u8FD4\u56DE\u4E2D\u8F6C\u7AD9\u5BF9\u6BD4 ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
            }
          } else {
            return [
              gateway.value ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-8 md:py-16"
              }, [
                createVNode("div", { class: "flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-6" }, [
                  createVNode(_component_NuxtLink, {
                    to: unref(localePath)("/"),
                    class: "hover:text-slate-900 dark:hover:text-white transition-colors"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u9996\u9875 ")
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  createVNode("span", null, "/"),
                  createVNode(_component_NuxtLink, {
                    to: unref(localePath)("/gateways"),
                    class: "hover:text-slate-900 dark:hover:text-white transition-colors"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" AI \u4E2D\u8F6C\u7AD9\u5BF9\u6BD4 ")
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  createVNode("span", null, "/"),
                  createVNode("span", { class: "text-slate-900 dark:text-white font-medium truncate max-w-[200px] sm:max-w-none" }, toDisplayString(gateway.value.name), 1)
                ]),
                createVNode(_component_NuxtLink, {
                  to: unref(localePath)("/gateways"),
                  class: "inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-6"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_UIcon, {
                      name: "ph:arrow-left",
                      class: "w-4 h-4"
                    }),
                    createVNode("span", null, "\u8FD4\u56DE\u4E2D\u8F6C\u7AD9\u5BF9\u6BD4")
                  ]),
                  _: 1
                }, 8, ["to"]),
                createVNode("div", { class: "flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-8" }, [
                  createVNode("div", { class: "flex-1" }, [
                    createVNode("div", { class: "flex items-center gap-3" }, [
                      createVNode("span", { class: "inline-block h-3.5 w-3.5 rounded-full bg-emerald-500 shrink-0" }),
                      createVNode("h1", { class: "text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight" }, toDisplayString(gateway.value.name), 1)
                    ]),
                    createVNode("div", { class: "mt-3 flex flex-wrap items-center gap-2" }, [
                      gateway.value.badge ? (openBlock(), createBlock(_component_HoxiTag, {
                        key: 0,
                        tone: gateway.value.badgeTone || "positive"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(gateway.value.badge), 1)
                        ]),
                        _: 1
                      }, 8, ["tone"])) : createCommentVNode("", true),
                      createVNode("span", { class: "inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-mono text-slate-600 dark:text-slate-300" }, toDisplayString(gateway.value.domain), 1),
                      createVNode("span", { class: "inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300" }, [
                        createVNode("span", { class: "h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" }),
                        createVNode("span", null, "\u5728\u7EBF\u7387 " + toDisplayString(gateway.value.uptime), 1)
                      ]),
                      createVNode("span", { class: "inline-flex items-center rounded-full bg-blue-50 dark:bg-blue-950/60 px-2.5 py-0.5 text-xs font-mono font-medium text-blue-700 dark:text-blue-300" }, " \u5EF6\u8FDF " + toDisplayString(gateway.value.latencyMs) + "ms ", 1)
                    ]),
                    createVNode("p", { class: "mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl" }, toDisplayString(gatewayDescription.value), 1)
                  ]),
                  createVNode("div", { class: "w-full md:w-80 shrink-0 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 p-5 shadow-xs" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-xs text-slate-400 dark:text-slate-500 font-medium" }, "\u5355\u4EF7"),
                      createVNode("span", { class: "inline-flex items-center rounded bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40" }, " \u7701 " + toDisplayString(gateway.value.savingsPercent) + "% ", 1)
                    ]),
                    createVNode("div", { class: "mt-2 flex items-baseline gap-2" }, [
                      createVNode("span", { class: "text-3xl font-black text-slate-900 dark:text-white tracking-tight" }, toDisplayString(gateway.value.priceLabel), 1),
                      createVNode("span", { class: "text-xs text-slate-400 dark:text-slate-500 line-through" }, "\u5B98\u65B9\u7EA6 \xA5" + toDisplayString(gateway.value.officialPriceCNY) + "/M", 1)
                    ]),
                    createVNode("div", { class: "mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-200/60 dark:border-slate-800 pt-3" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("span", { class: "text-slate-400 dark:text-slate-500" }, "Base URL\uFF1A"),
                        createVNode("span", {
                          class: "font-mono text-emerald-600 dark:text-emerald-400 font-bold truncate max-w-[170px]",
                          title: gateway.value.baseUrl
                        }, toDisplayString(gateway.value.baseUrl), 9, ["title"])
                      ]),
                      (openBlock(true), createBlock(Fragment, null, renderList(gateway.value.features, (feature) => {
                        return openBlock(), createBlock("div", {
                          key: feature,
                          class: "flex items-center gap-1.5 text-slate-600 dark:text-slate-300"
                        }, [
                          createVNode(_component_UIcon, {
                            name: "ph:check",
                            class: "w-3.5 h-3.5 text-slate-400 dark:text-slate-500"
                          }),
                          createVNode("span", null, toDisplayString(feature), 1)
                        ]);
                      }), 128))
                    ]),
                    createVNode("div", { class: "mt-5 space-y-2" }, [
                      createVNode("button", {
                        type: "button",
                        class: "flex items-center justify-center gap-1.5 w-full rounded-xl bg-slate-900 dark:bg-blue-600 py-2.5 text-xs font-semibold text-white hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors shadow-xs cursor-pointer",
                        onClick: ($event) => copyBaseUrl(gateway.value.baseUrl)
                      }, [
                        createVNode(_component_UIcon, {
                          name: "ph:copy",
                          class: "w-3.5 h-3.5"
                        }),
                        createVNode("span", null, toDisplayString(copiedUrl.value === gateway.value.baseUrl ? "\u5DF2\u590D\u5236 Base URL \u2713" : "\u590D\u5236 Base URL"), 1)
                      ], 8, ["onClick"]),
                      gateway.value.url ? (openBlock(), createBlock("a", {
                        key: 0,
                        href: gateway.value.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "flex items-center justify-center gap-1.5 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-slate-400 transition-colors"
                      }, [
                        createVNode("span", null, "\u524D\u5F80\u5B98\u7F51 \u2197")
                      ], 8, ["href"])) : createCommentVNode("", true)
                    ])
                  ])
                ]),
                createVNode("section", { class: "mt-10 grid gap-4 sm:grid-cols-2" }, [
                  createVNode("div", { class: "rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4" }, [
                    createVNode("div", { class: "text-xs text-slate-400 font-medium dark:text-slate-500" }, "\u5EF6\u8FDF"),
                    createVNode("div", { class: "mt-1 text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400" }, toDisplayString(gateway.value.latencyMs) + "ms ", 1)
                  ]),
                  createVNode("div", { class: "rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4" }, [
                    createVNode("div", { class: "text-xs text-slate-400 font-medium dark:text-slate-500" }, "\u5728\u7EBF\u7387"),
                    createVNode("div", { class: "mt-1 text-2xl font-bold font-mono text-emerald-600 dark:text-emerald-400" }, toDisplayString(gateway.value.uptime), 1)
                  ])
                ]),
                createVNode("section", { class: "mt-12" }, [
                  createVNode(_component_HoxiSectionLabel, null, {
                    default: withCtx(() => [
                      createTextVNode("\u652F\u6301\u7684\u6A21\u578B")
                    ]),
                    _: 1
                  }),
                  createVNode("div", { class: "mt-4 overflow-x-auto rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs" }, [
                    createVNode("table", { class: "w-full text-left text-xs" }, [
                      createVNode("thead", { class: "border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 font-medium text-slate-400 dark:text-slate-500" }, [
                        createVNode("tr", null, [
                          createVNode("th", { class: "py-3 px-4" }, "\u6A21\u578B\u540D\u79F0"),
                          createVNode("th", { class: "py-3 px-4" }, "API \u8C03\u7528\u6807\u8BC6 (Model Name)"),
                          createVNode("th", { class: "py-3 px-4" }, "\u5355\u4EF7 (\xA5/M)"),
                          createVNode("th", { class: "py-3 px-4" }, "\u5B98\u65B9\u539F\u4EF7"),
                          createVNode("th", { class: "py-3 px-4" }, "\u6BD4\u5B98\u65B9\u4EF7"),
                          createVNode("th", { class: "py-3 px-4 text-right" }, "\u8BE6\u60C5")
                        ])
                      ]),
                      createVNode("tbody", { class: "divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(gateway.value.models, (modelName) => {
                          return openBlock(), createBlock("tr", {
                            key: modelName,
                            class: "hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                          }, [
                            createVNode("td", { class: "py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100" }, [
                              createVNode("div", { class: "flex items-center gap-1.5" }, [
                                createVNode("span", { class: "h-2 w-2 rounded-full bg-blue-500" }),
                                createVNode("span", null, toDisplayString(modelName), 1)
                              ])
                            ]),
                            createVNode("td", { class: "py-3.5 px-4 font-mono text-slate-500 dark:text-slate-400" }, toDisplayString(getModelApiName(modelName)), 1),
                            createVNode("td", { class: "py-3.5 px-4 font-bold text-slate-900 dark:text-white font-mono text-sm" }, toDisplayString(gateway.value.priceLabel), 1),
                            createVNode("td", { class: "py-3.5 px-4 font-mono text-slate-400 line-through dark:text-slate-500" }, " \xA5" + toDisplayString(gateway.value.officialPriceCNY) + "/M ", 1),
                            createVNode("td", { class: "py-3.5 px-4" }, [
                              createVNode("span", { class: "inline-flex items-center rounded bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60" }, " \u7701 " + toDisplayString(gateway.value.savingsPercent) + "% ", 1)
                            ]),
                            createVNode("td", { class: "py-3.5 px-4 text-right" }, [
                              getModelSlug(modelName) ? (openBlock(), createBlock(_component_NuxtLink, {
                                key: 0,
                                to: unref(localePath)(`/models/${getModelSlug(modelName)}`),
                                class: "text-blue-600 dark:text-blue-400 font-medium hover:underline inline-flex items-center gap-1"
                              }, {
                                default: withCtx(() => [
                                  createVNode("span", null, "\u8BE6\u60C5"),
                                  createVNode(_component_UIcon, {
                                    name: "ph:arrow-right",
                                    class: "w-3 h-3"
                                  })
                                ]),
                                _: 1
                              }, 8, ["to"])) : (openBlock(), createBlock("span", {
                                key: 1,
                                class: "text-slate-300 dark:text-slate-600"
                              }, "\u2014"))
                            ])
                          ]);
                        }), 128))
                      ])
                    ])
                  ])
                ]),
                alternatives.value.length ? (openBlock(), createBlock("section", {
                  key: 0,
                  class: "mt-14 border-t border-slate-100 dark:border-slate-800 pt-10"
                }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", null, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode("\u5176\u4ED6\u4E2D\u8F6C\u7AD9")
                        ]),
                        _: 1
                      })
                    ]),
                    createVNode(_component_NuxtLink, {
                      to: unref(localePath)("/gateways"),
                      class: "text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                    }, {
                      default: withCtx(() => [
                        createVNode("span", null, "\u5168\u90E8\u4E2D\u8F6C\u7AD9"),
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-right",
                          class: "w-3.5 h-3.5"
                        })
                      ]),
                      _: 1
                    }, 8, ["to"])
                  ]),
                  createVNode("div", { class: "mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(alternatives.value, (alt) => {
                      return openBlock(), createBlock(_component_NuxtLink, {
                        key: alt.id,
                        to: unref(localePath)(`/gateways/${alt.id}`),
                        class: "group rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-xs block"
                      }, {
                        default: withCtx(() => [
                          createVNode("div", { class: "flex items-center justify-between" }, [
                            createVNode("div", { class: "flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white text-xs" }, [
                              createVNode("span", { class: "inline-block h-2 w-2 rounded-full bg-emerald-500" }),
                              createVNode("span", null, toDisplayString(alt.name), 1)
                            ]),
                            createVNode("span", { class: "text-xs font-bold text-slate-900 dark:text-white font-mono" }, toDisplayString(alt.priceLabel), 1)
                          ]),
                          createVNode("p", { class: "mt-2 text-xs text-slate-500 dark:text-slate-400 line-clamp-1" }, toDisplayString(alt.features.join(" \xB7 ")), 1),
                          createVNode("div", { class: "mt-3 flex items-center justify-between text-[11px] text-blue-600 dark:text-blue-400 font-medium" }, [
                            createVNode("span", { class: "font-mono" }, toDisplayString(alt.latencyMs) + "ms", 1),
                            createVNode("span", { class: "group-hover:translate-x-0.5 transition-transform" }, "\u67E5\u770B\u8BE6\u60C5 \u2192")
                          ])
                        ]),
                        _: 2
                      }, 1032, ["to"]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true)
              ])) : (openBlock(), createBlock("div", {
                key: 1,
                class: "py-20 text-center space-y-4"
              }, [
                createVNode("h2", { class: "text-xl font-bold text-slate-900 dark:text-white" }, "\u672A\u627E\u5230\u5BF9\u5E94\u4E2D\u8F6C\u4E13\u7EBF"),
                createVNode("p", { class: "text-xs text-slate-500 dark:text-slate-400" }, "\u8BE5\u4E13\u7EBF\u53EF\u80FD\u5DF2\u66F4\u540D\u6216\u4E0B\u67B6"),
                createVNode(_component_NuxtLink, {
                  to: unref(localePath)("/gateways"),
                  class: "inline-flex items-center gap-1.5 rounded-full bg-slate-900 dark:bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600 transition-colors"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u8FD4\u56DE\u4E2D\u8F6C\u7AD9\u5BF9\u6BD4 ")
                  ]),
                  _: 1
                }, 8, ["to"])
              ]))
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/pages/gateways/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-TZAiP_-Z.mjs.map
