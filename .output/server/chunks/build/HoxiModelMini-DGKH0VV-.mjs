import { v as useLocaleRouter, u as useI18n$1, an as __nuxt_component_3$3 } from './server.mjs';
import __nuxt_component_2 from './HoxiVendorDot-fxt3AAn5.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { c as formatPrice, f as formatScore } from './model-domain-__NCFLwF.mjs';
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
import './models-Dw32LvsO.mjs';
import './vendors-sPFB0I2R.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "HoxiModelMini",
  __ssrInlineRender: true,
  props: {
    model: {}
  },
  setup(__props) {
    const props = __props;
    const { localePath } = useLocaleRouter();
    const { locale } = useI18n$1();
    const isZhLocale = computed(() => {
      const raw = typeof locale === "object" && (locale == null ? void 0 : locale.value) ? String(locale.value) : String(locale || "en");
      return raw.toLowerCase().startsWith("zh");
    });
    const vendorDisplayName = computed(() => {
      var _a, _b;
      return isZhLocale.value ? ((_a = props.model.vendorInfo) == null ? void 0 : _a.nameZh) || props.model.vendor : ((_b = props.model.vendorInfo) == null ? void 0 : _b.name) || props.model.vendor;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$3;
      const _component_HoxiVendorDot = __nuxt_component_2;
      _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
        to: unref(localePath)(`/models/${__props.model.slug}`),
        class: "group block border-t border-slate-100 pt-4 dark:border-slate-800"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="flex items-center gap-1.5"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_HoxiVendorDot, {
              vendor: __props.model.vendorInfo
            }, null, _parent2, _scopeId));
            _push2(`<span class="text-sm font-medium leading-6 text-slate-800 transition-colors group-hover:text-blue-500 dark:text-slate-200"${_scopeId}>${ssrInterpolate(__props.model.name)}</span>`);
            if (__props.model.isFree) {
              _push2(`<span class="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium leading-none text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.model.tags.free"))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</span><span class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400"${_scopeId}><span${_scopeId}>${ssrInterpolate(vendorDisplayName.value)}</span><span class="text-slate-300" aria-hidden="true"${_scopeId}>\xB7</span><span class="tabular-nums"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.model.blendedShort"))} \xA5${ssrInterpolate(unref(formatPrice)(__props.model.blendedPrice))}</span>`);
            if (__props.model.scores.overall !== void 0) {
              _push2(`<!--[--><span class="text-slate-300" aria-hidden="true"${_scopeId}>\xB7</span><span class="tabular-nums"${_scopeId}>${ssrInterpolate(_ctx.$t("hoxi.model.scoreShort"))} ${ssrInterpolate(unref(formatScore)(__props.model.scores.overall))}</span><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</span>`);
          } else {
            return [
              createVNode("span", { class: "flex items-center gap-1.5" }, [
                createVNode(_component_HoxiVendorDot, {
                  vendor: __props.model.vendorInfo
                }, null, 8, ["vendor"]),
                createVNode("span", { class: "text-sm font-medium leading-6 text-slate-800 transition-colors group-hover:text-blue-500 dark:text-slate-200" }, toDisplayString(__props.model.name), 1),
                __props.model.isFree ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium leading-none text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                }, toDisplayString(_ctx.$t("hoxi.model.tags.free")), 1)) : createCommentVNode("", true)
              ]),
              createVNode("span", { class: "mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400" }, [
                createVNode("span", null, toDisplayString(vendorDisplayName.value), 1),
                createVNode("span", {
                  class: "text-slate-300",
                  "aria-hidden": "true"
                }, "\xB7"),
                createVNode("span", { class: "tabular-nums" }, toDisplayString(_ctx.$t("hoxi.model.blendedShort")) + " \xA5" + toDisplayString(unref(formatPrice)(__props.model.blendedPrice)), 1),
                __props.model.scores.overall !== void 0 ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createVNode("span", {
                    class: "text-slate-300",
                    "aria-hidden": "true"
                  }, "\xB7"),
                  createVNode("span", { class: "tabular-nums" }, toDisplayString(_ctx.$t("hoxi.model.scoreShort")) + " " + toDisplayString(unref(formatScore)(__props.model.scores.overall)), 1)
                ], 64)) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/components/HoxiModelMini.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_6 = Object.assign(_sfc_main, { __name: "HoxiModelMini" });

export { __nuxt_component_6 as default };
//# sourceMappingURL=HoxiModelMini-DGKH0VV-.mjs.map
