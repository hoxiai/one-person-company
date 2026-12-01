import { u as useI18n, j as _sfc_main$10 } from './server.mjs';
import { defineComponent, computed, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
import { p as parseReleaseNotes } from './release-notes-DoTQLmA3.mjs';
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
  __name: "HoxiChangelogEntry",
  __ssrInlineRender: true,
  props: {
    release: {},
    isLatest: { type: Boolean, default: false }
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const dateLabel = computed(() => props.release.createdAt ? props.release.createdAt.slice(0, 10) : "");
    const githubTagUrl = computed(() => props.release.version ? `https://github.com/hoxiai/hoxi/releases/tag/v${props.release.version}` : "");
    const sections = computed(() => parseReleaseNotes(props.release.releaseNotes, props.release.version));
    const primarySections = computed(() => sections.value.filter((section) => section.kind !== "upgrade"));
    const upgradeSections = computed(() => sections.value.filter((section) => section.kind === "upgrade"));
    const upgradeBullets = computed(() => upgradeSections.value.flatMap((section) => section.bullets));
    function formatSize(bytes) {
      if (typeof bytes !== "number" || bytes <= 0) return "";
      const mb = bytes / 1024 / 1024;
      return mb >= 1024 ? `${(mb / 1024).toFixed(2)} GB` : `${mb.toFixed(1)} MB`;
    }
    const assetLinks = computed(() => {
      const ordered = [
        { key: "mac-arm64", label: t("hoxi.download.assetMacArm64") },
        { key: "mac-x64", label: t("hoxi.download.assetMacX64") },
        { key: "windows-x64", label: t("hoxi.download.assetWindowsX64") },
        { key: "windows-arm64", label: t("hoxi.download.assetWindowsArm64") },
        { key: "linux-x64", label: t("hoxi.download.assetLinuxX64") }
      ];
      return ordered.flatMap(({ key, label }) => {
        var _a, _b, _c, _d;
        const info = (_a = props.release.platforms) == null ? void 0 : _a[key];
        if (!(info == null ? void 0 : info.downloadUrl)) return [];
        const url = info.downloadUrl || ((_b = info.mirrors) == null ? void 0 : _b.cdn) || ((_c = info.mirrors) == null ? void 0 : _c.cn) || ((_d = info.mirrors) == null ? void 0 : _d.global) || "";
        if (!url) return [];
        return [{ key, label, url, sizeLabel: formatSize(info.size) }];
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$10;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "py-8 md:py-10 first:pt-2" }, _attrs))}><div class="grid gap-5 md:grid-cols-[184px_minmax(0,1fr)] md:gap-10"><div class="md:sticky md:top-24 self-start space-y-2"><div class="flex flex-wrap items-center gap-2"><h3 class="font-mono text-lg md:text-xl font-bold tracking-tight text-slate-950 dark:text-white"> v${ssrInterpolate(__props.release.version)}</h3>`);
      if (__props.isLatest) {
        _push(`<span class="inline-flex items-center rounded border border-blue-200/80 dark:border-blue-500/30 bg-blue-50 dark:bg-blue-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">${ssrInterpolate(_ctx.$t("hoxi.download.latestBadge"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (dateLabel.value) {
        _push(`<p class="font-mono text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(dateLabel.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      if (githubTagUrl.value) {
        _push(`<a${ssrRenderAttr("href", githubTagUrl.value)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 pt-0.5 font-mono text-[11px] text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"><span>GitHub Release</span>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:arrow-up-right",
          class: "w-3 h-3"
        }, null, _parent));
        _push(`</a>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="min-w-0 space-y-5">`);
      if (sections.value.length) {
        _push(`<!--[--><!--[-->`);
        ssrRenderList(primarySections.value, (section, sIdx) => {
          _push(`<div class="space-y-3">`);
          if (section.heading && primarySections.value.length > 1) {
            _push(`<h4 class="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">${ssrInterpolate(section.heading)}</h4>`);
          } else {
            _push(`<!---->`);
          }
          if (section.bullets.length) {
            _push(`<ul class="space-y-3"><!--[-->`);
            ssrRenderList(section.bullets, (item, bIdx) => {
              _push(`<li class="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600/80 dark:bg-blue-400/80"></span><span class="min-w-0">`);
              if (item.lead) {
                _push(`<strong class="font-semibold text-slate-900 dark:text-slate-100">${ssrInterpolate(item.lead)}${ssrInterpolate(item.leadSep || ": ")}</strong>`);
              } else {
                _push(`<!---->`);
              }
              _push(`<!--[-->`);
              ssrRenderList(item.tokens, (tok, tIdx) => {
                _push(`<!--[-->`);
                if (tok.type === "strong") {
                  _push(`<strong class="font-semibold text-slate-900 dark:text-slate-100">${ssrInterpolate(tok.value)}</strong>`);
                } else if (tok.type === "code") {
                  _push(`<code class="rounded bg-slate-100 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/70 px-1.5 py-0.5 font-mono text-[12px] text-slate-800 dark:text-slate-200">${ssrInterpolate(tok.value)}</code>`);
                } else if (tok.type === "link") {
                  _push(`<a${ssrRenderAttr("href", tok.href)} target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-500">${ssrInterpolate(tok.label)}</a>`);
                } else {
                  _push(`<!--[-->${ssrInterpolate(tok.value)}<!--]-->`);
                }
                _push(`<!--]-->`);
              });
              _push(`<!--]--></span></li>`);
            });
            _push(`<!--]--></ul>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--[-->`);
          ssrRenderList(section.paragraphs, (para, pIdx) => {
            _push(`<p class="text-sm leading-relaxed text-slate-600 dark:text-slate-300"><!--[-->`);
            ssrRenderList(para, (tok, tIdx) => {
              _push(`<!--[-->`);
              if (tok.type === "strong") {
                _push(`<strong class="font-semibold text-slate-900 dark:text-slate-100">${ssrInterpolate(tok.value)}</strong>`);
              } else if (tok.type === "code") {
                _push(`<code class="rounded bg-slate-100 dark:bg-slate-800/90 border border-slate-200/70 dark:border-slate-700/70 px-1.5 py-0.5 font-mono text-[12px] text-slate-800 dark:text-slate-200">${ssrInterpolate(tok.value)}</code>`);
              } else if (tok.type === "link") {
                _push(`<a${ssrRenderAttr("href", tok.href)} target="_blank" rel="noopener noreferrer" class="text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-500">${ssrInterpolate(tok.label)}</a>`);
              } else {
                _push(`<!--[-->${ssrInterpolate(tok.value)}<!--]-->`);
              }
              _push(`<!--]-->`);
            });
            _push(`<!--]--></p>`);
          });
          _push(`<!--]--></div>`);
        });
        _push(`<!--]-->`);
        if (upgradeSections.value.length) {
          _push(`<div class="rounded-xl border border-slate-200/70 dark:border-slate-800/90 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 space-y-1.5"><p class="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">${ssrInterpolate(upgradeSections.value[0].heading || _ctx.$t("hoxi.download.upgradeNotesLabel"))}</p><ul class="space-y-1"><!--[-->`);
          ssrRenderList(upgradeBullets.value, (item, uIdx) => {
            _push(`<li class="text-xs leading-relaxed text-slate-500 dark:text-slate-400"><span class="mr-1.5 text-slate-400 dark:text-slate-600">\xB7</span><!--[-->`);
            ssrRenderList(item.tokens, (tok, tIdx) => {
              _push(`<!--[-->`);
              if (tok.type === "code") {
                _push(`<code class="rounded bg-slate-200/60 dark:bg-slate-800 px-1 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300">${ssrInterpolate(tok.value)}</code>`);
              } else {
                _push(`<!--[-->${ssrInterpolate(tok.value)}<!--]-->`);
              }
              _push(`<!--]-->`);
            });
            _push(`<!--]--></li>`);
          });
          _push(`<!--]--></ul></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<p class="text-sm leading-7 text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.download.historyNoNotes"))}</p>`);
      }
      if (assetLinks.value.length) {
        _push(`<div class="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/80"><!--[-->`);
        ssrRenderList(assetLinks.value, (link) => {
          _push(`<a${ssrRenderAttr("href", link.url)} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-blue-500/60 dark:hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-blue-400 px-2.5 py-1 text-xs text-slate-600 dark:text-slate-300 transition-colors">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:download-simple-bold",
            class: "w-3.5 h-3.5 shrink-0"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(link.label)}</span>`);
          if (link.sizeLabel) {
            _push(`<span class="font-mono text-[11px] text-slate-400 dark:text-slate-500">${ssrInterpolate(link.sizeLabel)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</a>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></article>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/components/HoxiChangelogEntry.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = Object.assign(_sfc_main, { __name: "HoxiChangelogEntry" });

export { __nuxt_component_2 as default };
//# sourceMappingURL=HoxiChangelogEntry-BW60WVHb.mjs.map
