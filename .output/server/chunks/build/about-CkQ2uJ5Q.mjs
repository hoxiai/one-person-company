import __nuxt_component_0 from './HoxiContainer-DDAEb0_Y.mjs';
import { u as useI18n$1, v as useLocaleRouter, br as useSeoMeta, bs as useJsonLd, n as _sfc_main$10 } from './server.mjs';
import __nuxt_component_6 from './HoxiHairlineLink-BywOToE4.mjs';
import { defineComponent, computed, withCtx, unref, createTextVNode, toDisplayString, createVNode, openBlock, createBlock, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { u as useHoxiCommunity } from './useHoxiCommunity-DoiKwzcU.mjs';
import { r as resolveRefactoringSelfIndexUrl } from './blogFeedCurator-CWi7NuhK.mjs';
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
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n$1();
    const { localePath } = useLocaleRouter();
    const { open: openCommunity } = useHoxiCommunity();
    const refactoringSelfGithubUrl = resolveRefactoringSelfIndexUrl();
    const sections = computed(() => [
      {
        key: "why",
        index: "01",
        title: t("hoxi.about.why.title"),
        paragraphs: [t("hoxi.about.why.p1"), t("hoxi.about.why.p2")]
      },
      {
        key: "pillars",
        index: "02",
        title: t("hoxi.about.pillars.title"),
        paragraphs: [
          t("hoxi.about.pillars.p1"),
          t("hoxi.about.pillars.p2"),
          t("hoxi.about.pillars.p3"),
          t("hoxi.about.pillars.p4")
        ]
      },
      {
        key: "values",
        index: "03",
        title: t("hoxi.about.values.title"),
        paragraphs: [t("hoxi.about.values.p1"), t("hoxi.about.values.p2")]
      },
      {
        key: "principles",
        index: "04",
        title: t("hoxi.about.principles.title"),
        paragraphs: [t("hoxi.about.principles.p1"), t("hoxi.about.principles.p2"), t("hoxi.about.principles.p3")]
      }
    ]);
    const exploreLinks = computed(() => [
      { to: "/readiness", label: t("hoxi.nav.readiness") },
      { to: "/projects", label: t("hoxi.nav.projects") },
      { to: "/tools", label: t("hoxi.nav.tools") },
      { to: "/skills", label: t("hoxi.nav.skills") },
      { to: "/models", label: t("hoxi.nav.models") },
      { to: "/blog", label: t("hoxi.nav.posts") }
    ]);
    const seoTitle = computed(() => String(t("hoxi.about.seoTitle")));
    const seoDescription = computed(() => String(t("hoxi.about.subtitle")));
    useSeoMeta({
      title: () => seoTitle.value,
      description: () => seoDescription.value,
      ogTitle: () => seoTitle.value,
      ogDescription: () => seoDescription.value,
      ogType: "website",
      twitterCard: "summary_large_image",
      twitterTitle: () => seoTitle.value,
      twitterDescription: () => seoDescription.value
    });
    useJsonLd("hoxi-about-jsonld", computed(() => [
      {
        "@type": "AboutPage",
        name: seoTitle.value,
        description: seoDescription.value,
        url: localePath("/about")
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t("hoxi.nav.home"), item: localePath("/") },
          { "@type": "ListItem", position: 2, name: t("hoxi.nav.about"), item: localePath("/about") }
        ]
      }
    ]));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HoxiContainer = __nuxt_component_0;
      const _component_UIcon = _sfc_main$10;
      const _component_HoxiHairlineLink = __nuxt_component_6;
      _push(ssrRenderComponent(_component_HoxiContainer, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-10 md:py-20 max-w-3xl mx-auto"${_scopeId}><div class="text-center max-w-2xl mx-auto mb-12 md:mb-16"${_scopeId}><span class="inline-block text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full mb-3 border border-blue-200/60 dark:border-blue-800/60"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.badge"))}</span><h1 class="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.title"))}</h1><p class="mt-4 text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.subtitle"))}</p></div><div class="rounded-3xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/60 p-6 md:p-8 mb-12"${_scopeId}><div class="flex flex-col sm:flex-row items-center sm:items-start gap-6"${_scopeId}><div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-black text-2xl shrink-0 shadow-md"${_scopeId}> H </div><div class="text-center sm:text-left flex-1"${_scopeId}><div class="flex flex-col sm:flex-row sm:items-center gap-2"${_scopeId}><h2 class="text-xl font-bold text-slate-900 dark:text-white"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.authorName"))}</h2><span class="inline-block self-center sm:self-auto text-[11px] px-2 py-0.5 rounded-full font-medium text-blue-700 dark:text-blue-300 bg-blue-100/60 dark:bg-blue-900/40 border border-blue-200/60 dark:border-blue-800/60"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.authorRole"))}</span></div><p class="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.authorIntro"))}</p><div class="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-500 dark:text-slate-400"${_scopeId}><span class="flex items-center gap-1.5"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:user-gear-bold",
              class: "w-4 h-4 text-indigo-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.tagSolo"))}</span></span><span class="flex items-center gap-1.5"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:lightning-bold",
              class: "w-4 h-4 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.tagAi"))}</span></span><span class="flex items-center gap-1.5"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:shield-check-bold",
              class: "w-4 h-4 text-emerald-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.tagAudit"))}</span></span><button type="button" class="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:chat-circle-dots-bold",
              class: "w-4 h-4"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.homeSidebar.communityBtn"))}</span></button></div></div></div></div><div class="space-y-12 md:space-y-14"${_scopeId}><!--[-->`);
            ssrRenderList(sections.value, (block) => {
              _push2(`<section class="border-t border-slate-100 dark:border-slate-800/80 pt-8"${_scopeId}><div class="flex items-center gap-2.5 mb-4"${_scopeId}><span class="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-200/60 dark:border-blue-800/60"${_scopeId}>${ssrInterpolate(block.index)}</span><h2 class="text-xl font-bold text-slate-900 dark:text-white"${_scopeId}>${ssrInterpolate(block.title)}</h2></div><div class="space-y-4 text-sm md:text-[15px] leading-8 text-slate-600 dark:text-slate-300"${_scopeId}><!--[-->`);
              ssrRenderList(block.paragraphs, (paragraph, index) => {
                _push2(`<p${_scopeId}>${ssrInterpolate(paragraph)}</p>`);
              });
              _push2(`<!--]--></div></section>`);
            });
            _push2(`<!--]--><section class="border-t border-slate-100 dark:border-slate-800/80 pt-8"${_scopeId}><h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.explore"))}</h2><div class="flex flex-wrap gap-x-6 gap-y-3 text-sm"${_scopeId}><!--[-->`);
            ssrRenderList(exploreLinks.value, (link) => {
              _push2(ssrRenderComponent(_component_HoxiHairlineLink, {
                key: link.to,
                to: unref(localePath)(link.to)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(link.label)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(link.label), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]--><a${ssrRenderAttr("href", unref(refactoringSelfGithubUrl))} target="_blank" rel="noopener noreferrer" class="group inline-flex items-center gap-2 md:gap-3 text-sm text-slate-400 hover:text-blue-500 transition-colors dark:text-slate-500"${_scopeId}><span${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.about.githubWriting"))}</span><span class="hidden md:block h-px w-8 bg-slate-200 group-hover:bg-blue-500 transition-colors dark:bg-slate-700" aria-hidden="true"${_scopeId}></span></a></div></section></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-10 md:py-20 max-w-3xl mx-auto" }, [
                createVNode("div", { class: "text-center max-w-2xl mx-auto mb-12 md:mb-16" }, [
                  createVNode("span", { class: "inline-block text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-3 py-1 rounded-full mb-3 border border-blue-200/60 dark:border-blue-800/60" }, toDisplayString(_ctx.$t("hoxi.about.badge")), 1),
                  createVNode("h1", { class: "text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight" }, toDisplayString(_ctx.$t("hoxi.about.title")), 1),
                  createVNode("p", { class: "mt-4 text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed" }, toDisplayString(_ctx.$t("hoxi.about.subtitle")), 1)
                ]),
                createVNode("div", { class: "rounded-3xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/60 p-6 md:p-8 mb-12" }, [
                  createVNode("div", { class: "flex flex-col sm:flex-row items-center sm:items-start gap-6" }, [
                    createVNode("div", { class: "w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-black text-2xl shrink-0 shadow-md" }, " H "),
                    createVNode("div", { class: "text-center sm:text-left flex-1" }, [
                      createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center gap-2" }, [
                        createVNode("h2", { class: "text-xl font-bold text-slate-900 dark:text-white" }, toDisplayString(_ctx.$t("hoxi.about.authorName")), 1),
                        createVNode("span", { class: "inline-block self-center sm:self-auto text-[11px] px-2 py-0.5 rounded-full font-medium text-blue-700 dark:text-blue-300 bg-blue-100/60 dark:bg-blue-900/40 border border-blue-200/60 dark:border-blue-800/60" }, toDisplayString(_ctx.$t("hoxi.about.authorRole")), 1)
                      ]),
                      createVNode("p", { class: "mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed" }, toDisplayString(_ctx.$t("hoxi.about.authorIntro")), 1),
                      createVNode("div", { class: "mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-500 dark:text-slate-400" }, [
                        createVNode("span", { class: "flex items-center gap-1.5" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:user-gear-bold",
                            class: "w-4 h-4 text-indigo-500"
                          }),
                          createVNode("span", null, toDisplayString(_ctx.$t("hoxi.about.tagSolo")), 1)
                        ]),
                        createVNode("span", { class: "flex items-center gap-1.5" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:lightning-bold",
                            class: "w-4 h-4 text-blue-500"
                          }),
                          createVNode("span", null, toDisplayString(_ctx.$t("hoxi.about.tagAi")), 1)
                        ]),
                        createVNode("span", { class: "flex items-center gap-1.5" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:shield-check-bold",
                            class: "w-4 h-4 text-emerald-500"
                          }),
                          createVNode("span", null, toDisplayString(_ctx.$t("hoxi.about.tagAudit")), 1)
                        ]),
                        createVNode("button", {
                          type: "button",
                          class: "flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer",
                          onClick: unref(openCommunity)
                        }, [
                          createVNode(_component_UIcon, {
                            name: "ph:chat-circle-dots-bold",
                            class: "w-4 h-4"
                          }),
                          createVNode("span", null, toDisplayString(_ctx.$t("hoxi.homeSidebar.communityBtn")), 1)
                        ], 8, ["onClick"])
                      ])
                    ])
                  ])
                ]),
                createVNode("div", { class: "space-y-12 md:space-y-14" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(sections.value, (block) => {
                    return openBlock(), createBlock("section", {
                      key: block.key,
                      class: "border-t border-slate-100 dark:border-slate-800/80 pt-8"
                    }, [
                      createVNode("div", { class: "flex items-center gap-2.5 mb-4" }, [
                        createVNode("span", { class: "font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-200/60 dark:border-blue-800/60" }, toDisplayString(block.index), 1),
                        createVNode("h2", { class: "text-xl font-bold text-slate-900 dark:text-white" }, toDisplayString(block.title), 1)
                      ]),
                      createVNode("div", { class: "space-y-4 text-sm md:text-[15px] leading-8 text-slate-600 dark:text-slate-300" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(block.paragraphs, (paragraph, index) => {
                          return openBlock(), createBlock("p", { key: index }, toDisplayString(paragraph), 1);
                        }), 128))
                      ])
                    ]);
                  }), 128)),
                  createVNode("section", { class: "border-t border-slate-100 dark:border-slate-800/80 pt-8" }, [
                    createVNode("h2", { class: "text-xl font-bold text-slate-900 dark:text-white mb-4" }, toDisplayString(_ctx.$t("hoxi.about.explore")), 1),
                    createVNode("div", { class: "flex flex-wrap gap-x-6 gap-y-3 text-sm" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(exploreLinks.value, (link) => {
                        return openBlock(), createBlock(_component_HoxiHairlineLink, {
                          key: link.to,
                          to: unref(localePath)(link.to)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(link.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["to"]);
                      }), 128)),
                      createVNode("a", {
                        href: unref(refactoringSelfGithubUrl),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        class: "group inline-flex items-center gap-2 md:gap-3 text-sm text-slate-400 hover:text-blue-500 transition-colors dark:text-slate-500"
                      }, [
                        createVNode("span", null, toDisplayString(_ctx.$t("hoxi.about.githubWriting")), 1),
                        createVNode("span", {
                          class: "hidden md:block h-px w-8 bg-slate-200 group-hover:bg-blue-500 transition-colors dark:bg-slate-700",
                          "aria-hidden": "true"
                        })
                      ], 8, ["href"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=about-CkQ2uJ5Q.mjs.map
