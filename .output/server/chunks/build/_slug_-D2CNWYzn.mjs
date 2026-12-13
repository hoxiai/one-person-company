import __nuxt_component_0 from './HoxiContainer-DDAEb0_Y.mjs';
import __nuxt_component_1 from './HoxiPageHeader-BFh30DFm.mjs';
import __nuxt_component_2 from './HoxiVendorDot-fxt3AAn5.mjs';
import __nuxt_component_4 from './HoxiTag-D8GKmTU2.mjs';
import __nuxt_component_7 from './HoxiSectionLabel-F_3rlytz.mjs';
import __nuxt_component_5 from './HoxiComment-Ca1raxm5.mjs';
import __nuxt_component_6 from './HoxiModelMini-DGKH0VV-.mjs';
import __nuxt_component_6$1 from './HoxiHairlineLink-BywOToE4.mjs';
import { defineComponent, withAsyncContext, computed, withCtx, unref, createVNode, createTextVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHoxiModels } from './useHoxiModels-CU2973kN.mjs';
import { f as formatScore, c as formatPrice, d as formatContext, e as formatTps, g as formatLatency, s as scoreEntries, j as findAlternatives, U as USD_TO_CNY_CHECKED_AT, k as USD_TO_CNY } from './model-domain-__NCFLwF.mjs';
import { ay as useRoute, u as useI18n$1, v as useLocaleRouter, bx as createError, br as useSeoMeta, bs as useJsonLd } from './server.mjs';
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
import './i18n-data-DV1hCUvh.mjs';
import './models-Dw32LvsO.mjs';
import './vendors-sPFB0I2R.mjs';
import './projectMatcher-DmKHCPzy.mjs';
import './blogOgCard-zJSyRMTf.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { locale, t } = useI18n$1();
    const { localePath } = useLocaleRouter();
    const { models, findBySlug, ready } = useHoxiModels();
    [__temp, __restore] = withAsyncContext(() => ready), await __temp, __restore();
    const slugParts = Array.isArray(route.params.slug) ? route.params.slug : [route.params.slug];
    const slug = String(slugParts.at(-1) || "");
    const found = findBySlug(slug);
    if (!found) {
      throw createError({ statusCode: 404, statusMessage: `Model not found: ${slug}`, fatal: true });
    }
    const model = found;
    const usdToCny = USD_TO_CNY;
    const rateCheckedAt = USD_TO_CNY_CHECKED_AT;
    const currencySymbol = model.price.currency === "USD" ? "$" : "\xA5";
    const tags = computed(() => {
      const list = [];
      if (model.reasoning === true) list.push(t("hoxi.model.tags.reasoning"));
      if (model.openWeights === true) list.push(t("hoxi.model.tags.openWeights"));
      const mods = Array.isArray(model.modalities) ? model.modalities : [];
      if (mods.includes("image")) list.push(t("hoxi.model.tags.image"));
      if (mods.includes("audio")) list.push(t("hoxi.model.tags.audio"));
      if (mods.includes("video")) list.push(t("hoxi.model.tags.video"));
      return list;
    });
    const positiveBadges = computed(() => {
      const list = [];
      if (model.isFree) list.push(t("hoxi.model.tags.free"));
      list.push(...model.badges || []);
      return list;
    });
    const stats = computed(() => {
      var _a, _b, _c, _d;
      return [
        {
          label: t("hoxi.models.columns.overall"),
          value: formatScore(model.scores.overall),
          hint: model.scores.overall === void 0 ? t("hoxi.model.noData") : void 0
        },
        {
          label: t("hoxi.models.columns.blended"),
          value: `\xA5${formatPrice(model.blendedPrice)}`,
          hint: t("hoxi.model.perMillion")
        },
        { label: t("hoxi.models.columns.context"), value: formatContext(model.contextWindow) },
        {
          label: t("hoxi.models.columns.tps"),
          value: formatTps((_a = model.perf) == null ? void 0 : _a.tps),
          hint: ((_b = model.perf) == null ? void 0 : _b.tps) === void 0 ? t("hoxi.model.noData") : t("hoxi.model.tpsUnit")
        },
        {
          label: t("hoxi.models.columns.ttft"),
          value: formatLatency((_c = model.perf) == null ? void 0 : _c.ttft),
          hint: ((_d = model.perf) == null ? void 0 : _d.ttft) === void 0 ? t("hoxi.model.noData") : void 0
        }
      ];
    });
    const scoreRows = computed(() => scoreEntries(model));
    const priceRows = computed(() => {
      const money = (value) => value === void 0 ? "\u2014" : `${currencySymbol}${formatPrice(value)}`;
      const rows = [
        { label: t("hoxi.model.priceInput"), value: money(model.price.input) },
        { label: t("hoxi.model.priceOutput"), value: money(model.price.output) },
        { label: t("hoxi.model.priceCacheRead"), value: money(model.price.cacheRead) },
        { label: t("hoxi.model.priceCacheWrite"), value: money(model.price.cacheWrite) }
      ];
      if (model.maxOutputTokens) {
        rows.push({ label: t("hoxi.model.maxOutput"), value: formatContext(model.maxOutputTokens) });
      }
      return rows;
    });
    const alternatives = computed(() => findAlternatives(model, models.value));
    const normalizedLocale = computed(() => {
      const raw = typeof locale === "object" && (locale == null ? void 0 : locale.value) ? String(locale.value) : String(locale || "en");
      const lower = raw.toLowerCase();
      if (lower.startsWith("zh")) return "zh";
      if (lower.startsWith("ja")) return "ja";
      if (lower.startsWith("ko")) return "ko";
      return "en";
    });
    const isZhLocale = computed(() => normalizedLocale.value === "zh");
    const vendorDisplayName = computed(() => {
      var _a, _b;
      return isZhLocale.value ? ((_a = model.vendorInfo) == null ? void 0 : _a.nameZh) || model.vendor : ((_b = model.vendorInfo) == null ? void 0 : _b.name) || model.vendor;
    });
    const modelSeoDescription = computed(() => {
      var _a, _b, _c, _d, _e;
      const vendorName = ((_a = model.vendorInfo) == null ? void 0 : _a.name) || model.vendor;
      if (normalizedLocale.value === "zh") {
        const scoreText2 = ((_b = model.scores) == null ? void 0 : _b.overall) !== void 0 ? `\u7EFC\u5408\u5206 ${formatScore(model.scores.overall)} \u5206\uFF0C` : "";
        const priceText2 = `\u6DF7\u5408\u4EF7\u7EA6 \xA5${formatPrice(model.blendedPrice)}/M\u3002`;
        return `${model.name} (${vendorName}) \u4EF7\u683C\u4E0E\u89C4\u683C\u8BC4\u6D4B\uFF1A${scoreText2}${priceText2}${model.summary || ""}`.trim();
      }
      if (normalizedLocale.value === "ja") {
        const scoreText2 = ((_c = model.scores) == null ? void 0 : _c.overall) !== void 0 ? `\u7DCF\u5408\u30B9\u30B3\u30A2 ${formatScore(model.scores.overall)}\u3001` : "";
        const priceText2 = `\u5165\u529B ${currencySymbol}${formatPrice(model.price.input)}/M\u30FB\u51FA\u529B ${currencySymbol}${formatPrice(model.price.output)}/M\u30FB\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8 ${formatContext(model.contextWindow)}\u3002`;
        return `${model.name} (${vendorName}) \u306E\u516C\u5F0F\u4FA1\u683C\u30FB\u6027\u80FD\u30D9\u30F3\u30C1\u30DE\u30FC\u30AF\uFF1A${scoreText2}${priceText2}`.trim();
      }
      if (normalizedLocale.value === "ko") {
        const scoreText2 = ((_d = model.scores) == null ? void 0 : _d.overall) !== void 0 ? `\uC885\uD569 \uC810\uC218 ${formatScore(model.scores.overall)}, ` : "";
        const priceText2 = `\uC785\uB825 ${currencySymbol}${formatPrice(model.price.input)}/M, \uCD9C\uB825 ${currencySymbol}${formatPrice(model.price.output)}/M, \uCEE8\uD14D\uC2A4\uD2B8 ${formatContext(model.contextWindow)}.`;
        return `${model.name} (${vendorName}) \uACF5\uC2DD \uAC00\uACA9\xB7\uC131\uB2A5 \uBCA4\uCE58\uB9C8\uD06C: ${scoreText2}${priceText2}`.trim();
      }
      const scoreText = ((_e = model.scores) == null ? void 0 : _e.overall) !== void 0 ? `overall score ${formatScore(model.scores.overall)}, ` : "";
      const priceText = `input ${currencySymbol}${formatPrice(model.price.input)}/M, output ${currencySymbol}${formatPrice(model.price.output)}/M, context ${formatContext(model.contextWindow)}.`;
      return `${model.name} (${vendorName}) pricing, benchmarks & specs: ${scoreText}${priceText}`.trim();
    });
    useSeoMeta({
      title: () => t("hoxi.model.seoTitle", { name: model.name }),
      description: () => modelSeoDescription.value,
      ogTitle: () => t("hoxi.model.seoTitle", { name: model.name }),
      ogDescription: () => modelSeoDescription.value,
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterTitle: () => t("hoxi.model.seoTitle", { name: model.name }),
      twitterDescription: () => modelSeoDescription.value,
      keywords: () => {
        var _a, _b;
        return isZhLocale.value ? `${model.name}, ${model.name}\u4EF7\u683C, ${model.name}\u8BC4\u6D4B, ${((_a = model.vendorInfo) == null ? void 0 : _a.name) || model.vendor}, AI\u5927\u6A21\u578B, \u4E0A\u4E0B\u6587\u957F\u5EA6, \u5B98\u65B9API\u5B9A\u4EF7` : `${model.name}, ${model.name} pricing, ${model.name} benchmark, ${((_b = model.vendorInfo) == null ? void 0 : _b.name) || model.vendor}, LLM API, context window`;
      }
    });
    useJsonLd("hoxi-model-detail", computed(() => {
      var _a;
      return [
        {
          "@type": "Service",
          name: model.name,
          serviceType: "Large Language Model API",
          description: modelSeoDescription.value,
          url: localePath(`/models/${model.slug}`),
          provider: {
            "@type": "Organization",
            name: ((_a = model.vendorInfo) == null ? void 0 : _a.name) || model.vendor
          },
          offers: {
            "@type": "Offer",
            priceCurrency: model.price.currency,
            price: model.price.input,
            description: t("hoxi.model.offerDescription"),
            url: localePath(`/models/${model.slug}`)
          }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t("hoxi.nav.home"), item: localePath("/") },
            { "@type": "ListItem", position: 2, name: t("hoxi.models.title"), item: localePath("/models") },
            { "@type": "ListItem", position: 3, name: model.name, item: localePath(`/models/${model.slug}`) }
          ]
        }
      ];
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HoxiContainer = __nuxt_component_0;
      const _component_HoxiPageHeader = __nuxt_component_1;
      const _component_HoxiVendorDot = __nuxt_component_2;
      const _component_HoxiTag = __nuxt_component_4;
      const _component_HoxiSectionLabel = __nuxt_component_7;
      const _component_HoxiComment = __nuxt_component_5;
      const _component_HoxiModelMini = __nuxt_component_6;
      const _component_HoxiHairlineLink = __nuxt_component_6$1;
      _push(ssrRenderComponent(_component_HoxiContainer, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f;
          if (_push2) {
            _push2(`<div class="py-8 md:py-16"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_HoxiPageHeader, {
              title: unref(model).name,
              subtitle: unref(model).summary
            }, {
              meta: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex flex-wrap items-center gap-2"${_scopeId2}><span class="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-0.5 text-xs text-slate-500 dark:bg-slate-900 dark:text-slate-400"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_component_HoxiVendorDot, {
                    vendor: unref(model).vendorInfo
                  }, null, _parent3, _scopeId2));
                  _push3(` ${ssrInterpolate(vendorDisplayName.value)}</span><!--[-->`);
                  ssrRenderList(positiveBadges.value, (badge) => {
                    _push3(ssrRenderComponent(_component_HoxiTag, {
                      key: badge,
                      label: badge,
                      tone: "positive"
                    }, null, _parent3, _scopeId2));
                  });
                  _push3(`<!--]--><!--[-->`);
                  ssrRenderList(tags.value, (tag) => {
                    _push3(ssrRenderComponent(_component_HoxiTag, {
                      key: tag,
                      label: tag
                    }, null, _parent3, _scopeId2));
                  });
                  _push3(`<!--]--></div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                      createVNode("span", { class: "inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-0.5 text-xs text-slate-500 dark:bg-slate-900 dark:text-slate-400" }, [
                        createVNode(_component_HoxiVendorDot, {
                          vendor: unref(model).vendorInfo
                        }, null, 8, ["vendor"]),
                        createTextVNode(" " + toDisplayString(vendorDisplayName.value), 1)
                      ]),
                      (openBlock(true), createBlock(Fragment, null, renderList(positiveBadges.value, (badge) => {
                        return openBlock(), createBlock(_component_HoxiTag, {
                          key: badge,
                          label: badge,
                          tone: "positive"
                        }, null, 8, ["label"]);
                      }), 128)),
                      (openBlock(true), createBlock(Fragment, null, renderList(tags.value, (tag) => {
                        return openBlock(), createBlock(_component_HoxiTag, {
                          key: tag,
                          label: tag
                        }, null, 8, ["label"]);
                      }), 128))
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<section class="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5"${_scopeId}><!--[-->`);
            ssrRenderList(stats.value, (stat) => {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(stat.label)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(stat.label), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
              _push2(`<p class="mt-1 text-lg tabular-nums text-slate-900 dark:text-white font-semibold"${_scopeId}>${ssrInterpolate(stat.value)}</p>`);
              if (stat.hint) {
                _push2(`<p class="mt-1 text-xs leading-5 text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(stat.hint)}</p>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            });
            _push2(`<!--]--></section><div class="mt-12 grid gap-10 md:gap-12 lg:grid-cols-[minmax(0,1fr)_300px]"${_scopeId}><div class="min-w-0 space-y-10 md:space-y-12"${_scopeId}><section${_scopeId}>`);
            _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.scores"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.model.scores")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (scoreRows.value.length) {
              _push2(`<dl class="mt-4 max-w-[520px] space-y-3"${_scopeId}><!--[-->`);
              ssrRenderList(scoreRows.value, (row) => {
                _push2(`<div class="flex items-center gap-4"${_scopeId}><dt class="w-20 shrink-0 text-sm text-slate-500 dark:text-slate-400"${_scopeId}>${ssrInterpolate(_ctx.$t(`hoxi.model.scoreDimensions.${row.key}`))}</dt><dd class="flex flex-1 items-center gap-3"${_scopeId}><span class="h-1 flex-1 rounded-full bg-slate-100 dark:bg-slate-800"${_scopeId}><span class="block h-1 rounded-full bg-blue-500/70" style="${ssrRenderStyle({ width: `${Math.round(row.value)}%` })}"${_scopeId}></span></span><span class="w-8 shrink-0 text-right text-sm tabular-nums text-slate-700 dark:text-slate-300 font-medium"${_scopeId}>${ssrInterpolate(Math.round(row.value))}</span></dd></div>`);
              });
              _push2(`<!--]--></dl>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<p class="mt-4 max-w-[720px] text-xs leading-6 text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(scoreRows.value.length ? _ctx.$t("hoxi.model.scoreNote") : _ctx.$t("hoxi.model.scoreMissing"))} `);
            if (unref(model).benchmarkVariant) {
              _push2(`<!--[-->${ssrInterpolate(_ctx.$t("hoxi.model.variantNote", { variant: unref(model).benchmarkVariant }))}<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</p></section><section${_scopeId}>`);
            _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.pricing"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.model.pricing")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="mt-4 overflow-x-auto"${_scopeId}><table class="w-full min-w-[420px] max-w-[560px] border-collapse text-sm"${_scopeId}><thead${_scopeId}><tr class="border-b border-slate-200 dark:border-slate-800"${_scopeId}><th scope="col" class="py-2 pr-4 text-left text-xs font-medium tracking-wide text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.model.priceItem"))}</th><th scope="col" class="py-2 pl-4 text-right text-xs font-medium tracking-wide text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.model.priceOfficial"))}</th></tr></thead><tbody${_scopeId}><!--[-->`);
            ssrRenderList(priceRows.value, (row) => {
              _push2(`<tr class="border-b border-slate-100 dark:border-slate-800/80"${_scopeId}><th scope="row" class="py-3 pr-4 text-left font-normal text-slate-600 dark:text-slate-400"${_scopeId}>${ssrInterpolate(row.label)}</th><td class="py-3 pl-4 text-right tabular-nums whitespace-nowrap text-slate-700 dark:text-slate-300 font-medium"${_scopeId}>${ssrInterpolate(row.value)}</td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><p class="mt-3 max-w-[720px] text-xs leading-6 text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.model.priceNote", { blended: unref(formatPrice)(unref(model).blendedPrice), rate: unref(usdToCny), date: unref(rateCheckedAt) }))}</p></section>`);
            if ((_a = unref(model).scenes) == null ? void 0 : _a.length) {
              _push2(`<section${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.scenes"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("hoxi.model.scenes")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="mt-4 flex flex-wrap gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(unref(model).scenes, (scene) => {
                _push2(ssrRenderComponent(_component_HoxiTag, {
                  key: scene,
                  label: scene
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div></section>`);
            } else {
              _push2(`<!---->`);
            }
            if ((_b = unref(model).highlights) == null ? void 0 : _b.length) {
              _push2(`<section${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.highlights"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("hoxi.model.highlights")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<ul class="mt-4 max-w-[720px] space-y-2 text-sm leading-7 text-slate-600 dark:text-slate-300"${_scopeId}><!--[-->`);
              ssrRenderList(unref(model).highlights, (item) => {
                _push2(`<li${_scopeId}>${ssrInterpolate(item)}</li>`);
              });
              _push2(`<!--]--></ul></section>`);
            } else {
              _push2(`<!---->`);
            }
            if ((_c = unref(model).caveats) == null ? void 0 : _c.length) {
              _push2(`<section${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.caveats"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("hoxi.model.caveats")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<ul class="mt-4 max-w-[720px] space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300"${_scopeId}><!--[-->`);
              ssrRenderList(unref(model).caveats, (item) => {
                _push2(`<li${_scopeId}>${ssrInterpolate(item)}</li>`);
              });
              _push2(`<!--]--></ul></section>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_component_HoxiComment, {
              "target-type": "model",
              "target-id": unref(model).slug
            }, null, _parent2, _scopeId));
            _push2(`</div><aside class="space-y-10 lg:sticky lg:top-24 lg:self-start"${_scopeId}>`);
            if (alternatives.value.stronger.length) {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.alternatives.stronger"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("hoxi.model.alternatives.stronger")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="mt-4 space-y-4"${_scopeId}><!--[-->`);
              ssrRenderList(alternatives.value.stronger, (item) => {
                _push2(ssrRenderComponent(_component_HoxiModelMini, {
                  key: item.slug,
                  model: item
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (alternatives.value.cheaper.length) {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.alternatives.cheaper"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("hoxi.model.alternatives.cheaper")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<div class="mt-4 space-y-4"${_scopeId}><!--[-->`);
              ssrRenderList(alternatives.value.cheaper, (item) => {
                _push2(ssrRenderComponent(_component_HoxiModelMini, {
                  key: item.slug,
                  model: item
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (alternatives.value.priceNeighbors.length) {
              _push2(`<div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.alternatives.neighbors"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("hoxi.model.alternatives.neighbors")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`<p class="mt-2 text-xs leading-6 text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.model.alternatives.neighborsNote"))}</p><div class="mt-4 space-y-4"${_scopeId}><!--[-->`);
              ssrRenderList(alternatives.value.priceNeighbors, (item) => {
                _push2(ssrRenderComponent(_component_HoxiModelMini, {
                  key: item.slug,
                  model: item
                }, null, _parent2, _scopeId));
              });
              _push2(`<!--]--></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="border-t border-slate-100 dark:border-slate-800 pt-8"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_HoxiSectionLabel, null, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("hoxi.common.source"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.common.source")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<ul class="mt-4 space-y-2 text-xs leading-6 text-slate-500 dark:text-slate-400"${_scopeId}><!--[-->`);
            ssrRenderList(unref(model).sources, (item) => {
              _push2(`<li${_scopeId}><a${ssrRenderAttr("href", item.url)} target="_blank" rel="noopener nofollow" class="text-blue-600 dark:text-blue-400 underline decoration-slate-200 dark:decoration-slate-700 underline-offset-4 transition-colors hover:text-blue-500"${_scopeId}>${ssrInterpolate(item.label)}</a><span class="text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(isZhLocale.value ? `\uFF08${item.checkedAt}\uFF09` : ` (${item.checkedAt})`)}</span></li>`);
            });
            _push2(`<!--]--></ul><p class="mt-3 text-xs text-slate-400 dark:text-slate-500"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.common.updatedAt", { date: unref(model).updatedAt }))}</p></div><div class="border-t border-slate-100 dark:border-slate-800 pt-8"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_HoxiHairlineLink, {
              to: unref(localePath)("/models")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(_ctx.$t("hoxi.model.backToList"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(_ctx.$t("hoxi.model.backToList")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></aside></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-8 md:py-16" }, [
                createVNode(_component_HoxiPageHeader, {
                  title: unref(model).name,
                  subtitle: unref(model).summary
                }, {
                  meta: withCtx(() => [
                    createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                      createVNode("span", { class: "inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-0.5 text-xs text-slate-500 dark:bg-slate-900 dark:text-slate-400" }, [
                        createVNode(_component_HoxiVendorDot, {
                          vendor: unref(model).vendorInfo
                        }, null, 8, ["vendor"]),
                        createTextVNode(" " + toDisplayString(vendorDisplayName.value), 1)
                      ]),
                      (openBlock(true), createBlock(Fragment, null, renderList(positiveBadges.value, (badge) => {
                        return openBlock(), createBlock(_component_HoxiTag, {
                          key: badge,
                          label: badge,
                          tone: "positive"
                        }, null, 8, ["label"]);
                      }), 128)),
                      (openBlock(true), createBlock(Fragment, null, renderList(tags.value, (tag) => {
                        return openBlock(), createBlock(_component_HoxiTag, {
                          key: tag,
                          label: tag
                        }, null, 8, ["label"]);
                      }), 128))
                    ])
                  ]),
                  _: 1
                }, 8, ["title", "subtitle"]),
                createVNode("section", { class: "mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-5" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(stats.value, (stat) => {
                    return openBlock(), createBlock("div", {
                      key: stat.label
                    }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(stat.label), 1)
                        ]),
                        _: 2
                      }, 1024),
                      createVNode("p", { class: "mt-1 text-lg tabular-nums text-slate-900 dark:text-white font-semibold" }, toDisplayString(stat.value), 1),
                      stat.hint ? (openBlock(), createBlock("p", {
                        key: 0,
                        class: "mt-1 text-xs leading-5 text-slate-400 dark:text-slate-500"
                      }, toDisplayString(stat.hint), 1)) : createCommentVNode("", true)
                    ]);
                  }), 128))
                ]),
                createVNode("div", { class: "mt-12 grid gap-10 md:gap-12 lg:grid-cols-[minmax(0,1fr)_300px]" }, [
                  createVNode("div", { class: "min-w-0 space-y-10 md:space-y-12" }, [
                    createVNode("section", null, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.scores")), 1)
                        ]),
                        _: 1
                      }),
                      scoreRows.value.length ? (openBlock(), createBlock("dl", {
                        key: 0,
                        class: "mt-4 max-w-[520px] space-y-3"
                      }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(scoreRows.value, (row) => {
                          return openBlock(), createBlock("div", {
                            key: row.key,
                            class: "flex items-center gap-4"
                          }, [
                            createVNode("dt", { class: "w-20 shrink-0 text-sm text-slate-500 dark:text-slate-400" }, toDisplayString(_ctx.$t(`hoxi.model.scoreDimensions.${row.key}`)), 1),
                            createVNode("dd", { class: "flex flex-1 items-center gap-3" }, [
                              createVNode("span", { class: "h-1 flex-1 rounded-full bg-slate-100 dark:bg-slate-800" }, [
                                createVNode("span", {
                                  class: "block h-1 rounded-full bg-blue-500/70",
                                  style: { width: `${Math.round(row.value)}%` }
                                }, null, 4)
                              ]),
                              createVNode("span", { class: "w-8 shrink-0 text-right text-sm tabular-nums text-slate-700 dark:text-slate-300 font-medium" }, toDisplayString(Math.round(row.value)), 1)
                            ])
                          ]);
                        }), 128))
                      ])) : createCommentVNode("", true),
                      createVNode("p", { class: "mt-4 max-w-[720px] text-xs leading-6 text-slate-400 dark:text-slate-500" }, [
                        createTextVNode(toDisplayString(scoreRows.value.length ? _ctx.$t("hoxi.model.scoreNote") : _ctx.$t("hoxi.model.scoreMissing")) + " ", 1),
                        unref(model).benchmarkVariant ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.variantNote", { variant: unref(model).benchmarkVariant })), 1)
                        ], 64)) : createCommentVNode("", true)
                      ])
                    ]),
                    createVNode("section", null, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.pricing")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("div", { class: "mt-4 overflow-x-auto" }, [
                        createVNode("table", { class: "w-full min-w-[420px] max-w-[560px] border-collapse text-sm" }, [
                          createVNode("thead", null, [
                            createVNode("tr", { class: "border-b border-slate-200 dark:border-slate-800" }, [
                              createVNode("th", {
                                scope: "col",
                                class: "py-2 pr-4 text-left text-xs font-medium tracking-wide text-slate-400 dark:text-slate-500"
                              }, toDisplayString(_ctx.$t("hoxi.model.priceItem")), 1),
                              createVNode("th", {
                                scope: "col",
                                class: "py-2 pl-4 text-right text-xs font-medium tracking-wide text-slate-400 dark:text-slate-500"
                              }, toDisplayString(_ctx.$t("hoxi.model.priceOfficial")), 1)
                            ])
                          ]),
                          createVNode("tbody", null, [
                            (openBlock(true), createBlock(Fragment, null, renderList(priceRows.value, (row) => {
                              return openBlock(), createBlock("tr", {
                                key: row.label,
                                class: "border-b border-slate-100 dark:border-slate-800/80"
                              }, [
                                createVNode("th", {
                                  scope: "row",
                                  class: "py-3 pr-4 text-left font-normal text-slate-600 dark:text-slate-400"
                                }, toDisplayString(row.label), 1),
                                createVNode("td", { class: "py-3 pl-4 text-right tabular-nums whitespace-nowrap text-slate-700 dark:text-slate-300 font-medium" }, toDisplayString(row.value), 1)
                              ]);
                            }), 128))
                          ])
                        ])
                      ]),
                      createVNode("p", { class: "mt-3 max-w-[720px] text-xs leading-6 text-slate-400 dark:text-slate-500" }, toDisplayString(_ctx.$t("hoxi.model.priceNote", { blended: unref(formatPrice)(unref(model).blendedPrice), rate: unref(usdToCny), date: unref(rateCheckedAt) })), 1)
                    ]),
                    ((_d = unref(model).scenes) == null ? void 0 : _d.length) ? (openBlock(), createBlock("section", { key: 0 }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.scenes")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("div", { class: "mt-4 flex flex-wrap gap-2" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(model).scenes, (scene) => {
                          return openBlock(), createBlock(_component_HoxiTag, {
                            key: scene,
                            label: scene
                          }, null, 8, ["label"]);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    ((_e = unref(model).highlights) == null ? void 0 : _e.length) ? (openBlock(), createBlock("section", { key: 1 }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.highlights")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("ul", { class: "mt-4 max-w-[720px] space-y-2 text-sm leading-7 text-slate-600 dark:text-slate-300" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(model).highlights, (item) => {
                          return openBlock(), createBlock("li", { key: item }, toDisplayString(item), 1);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    ((_f = unref(model).caveats) == null ? void 0 : _f.length) ? (openBlock(), createBlock("section", { key: 2 }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.caveats")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("ul", { class: "mt-4 max-w-[720px] space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(model).caveats, (item) => {
                          return openBlock(), createBlock("li", { key: item }, toDisplayString(item), 1);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    createVNode(_component_HoxiComment, {
                      "target-type": "model",
                      "target-id": unref(model).slug
                    }, null, 8, ["target-id"])
                  ]),
                  createVNode("aside", { class: "space-y-10 lg:sticky lg:top-24 lg:self-start" }, [
                    alternatives.value.stronger.length ? (openBlock(), createBlock("div", { key: 0 }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.alternatives.stronger")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("div", { class: "mt-4 space-y-4" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(alternatives.value.stronger, (item) => {
                          return openBlock(), createBlock(_component_HoxiModelMini, {
                            key: item.slug,
                            model: item
                          }, null, 8, ["model"]);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    alternatives.value.cheaper.length ? (openBlock(), createBlock("div", { key: 1 }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.alternatives.cheaper")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("div", { class: "mt-4 space-y-4" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(alternatives.value.cheaper, (item) => {
                          return openBlock(), createBlock(_component_HoxiModelMini, {
                            key: item.slug,
                            model: item
                          }, null, 8, ["model"]);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    alternatives.value.priceNeighbors.length ? (openBlock(), createBlock("div", { key: 2 }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.alternatives.neighbors")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("p", { class: "mt-2 text-xs leading-6 text-slate-400 dark:text-slate-500" }, toDisplayString(_ctx.$t("hoxi.model.alternatives.neighborsNote")), 1),
                      createVNode("div", { class: "mt-4 space-y-4" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(alternatives.value.priceNeighbors, (item) => {
                          return openBlock(), createBlock(_component_HoxiModelMini, {
                            key: item.slug,
                            model: item
                          }, null, 8, ["model"]);
                        }), 128))
                      ])
                    ])) : createCommentVNode("", true),
                    createVNode("div", { class: "border-t border-slate-100 dark:border-slate-800 pt-8" }, [
                      createVNode(_component_HoxiSectionLabel, null, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.common.source")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode("ul", { class: "mt-4 space-y-2 text-xs leading-6 text-slate-500 dark:text-slate-400" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(unref(model).sources, (item) => {
                          return openBlock(), createBlock("li", {
                            key: item.url
                          }, [
                            createVNode("a", {
                              href: item.url,
                              target: "_blank",
                              rel: "noopener nofollow",
                              class: "text-blue-600 dark:text-blue-400 underline decoration-slate-200 dark:decoration-slate-700 underline-offset-4 transition-colors hover:text-blue-500"
                            }, toDisplayString(item.label), 9, ["href"]),
                            createVNode("span", { class: "text-slate-400 dark:text-slate-500" }, toDisplayString(isZhLocale.value ? `\uFF08${item.checkedAt}\uFF09` : ` (${item.checkedAt})`), 1)
                          ]);
                        }), 128))
                      ]),
                      createVNode("p", { class: "mt-3 text-xs text-slate-400 dark:text-slate-500" }, toDisplayString(_ctx.$t("hoxi.common.updatedAt", { date: unref(model).updatedAt })), 1)
                    ]),
                    createVNode("div", { class: "border-t border-slate-100 dark:border-slate-800 pt-8" }, [
                      createVNode(_component_HoxiHairlineLink, {
                        to: unref(localePath)("/models")
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("hoxi.model.backToList")), 1)
                        ]),
                        _: 1
                      }, 8, ["to"])
                    ])
                  ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/pages/models/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-D2CNWYzn.mjs.map
