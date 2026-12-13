import { u as useI18n$1, v as useLocaleRouter, n as _sfc_main$10, an as __nuxt_component_3$3 } from './server.mjs';
import { defineComponent, computed, ref, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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
  __name: "HoxiHomeWorkflows",
  __ssrInlineRender: true,
  emits: ["playWork"],
  setup(__props, { emit: __emit }) {
    const { t } = useI18n$1();
    const { localePath } = useLocaleRouter();
    const scenes = computed(() => [
      { id: "parallel", label: t("hoxi.product.parallel"), title: t("hoxi.product.parallelTitle"), body: t("hoxi.product.parallelBody") },
      { id: "work", label: "Hoxi Work", title: t("hoxi.product.workShowcase"), body: t("hoxi.product.workBody") },
      { id: "arena", label: t("hoxi.product.arena"), title: t("hoxi.product.arenaTitle"), body: t("hoxi.product.arenaBody") },
      { id: "handoff", label: t("hoxi.product.handoff"), title: t("hoxi.product.handoffTitle"), body: t("hoxi.product.handoffBody") },
      { id: "remote", label: t("hoxi.product.remote"), title: t("hoxi.product.remoteTitle"), body: t("hoxi.product.remoteBody") }
    ]);
    const budgets = computed(() => [
      { spend: 27, label: t("hoxi.product.currentSpend") },
      { spend: 23, label: t("hoxi.product.breakEven") },
      { spend: 15, label: t("hoxi.product.targetSpend") }
    ]);
    const spend = ref(27);
    const margin = computed(() => 59 - 36 - spend.value);
    const task = ref(0);
    const tasks = computed(() => [
      { branch: "feat/charts", agent: "Claude Code", icon: "ph:chart-line", label: t("hoxi.product.charts"), result: t("hoxi.product.chartsResult") },
      { branch: "feat/costs", agent: "Codex", icon: "ph:brackets-curly", label: t("hoxi.product.metrics"), result: t("hoxi.product.metricsResult") },
      { branch: "test/layout", agent: "Gemini CLI", icon: "ph:flask", label: t("hoxi.product.responsive"), result: t("hoxi.product.responsiveResult") }
    ]);
    const model = ref(0);
    const choice = ref(null);
    const variants = [
      { name: "Claude", lines: ["if (tasks === 0) return 0", "return cost / tasks"] },
      { name: "Codex", lines: ["return tasks > 0", "  ? cost / tasks", "  : 0"] },
      { name: "DeepSeek", lines: ["const avg = cost / tasks", "return Number.isFinite(avg)", "  ? avg : 0"] }
    ];
    const handedOff = ref(false);
    const handoffSteps = computed(() => [
      { engine: "Claude Code", text: t("hoxi.product.handoffFrom") },
      { engine: "Codex", text: handedOff.value ? t("hoxi.product.handoffTo") : "\u2014" }
    ]);
    const decision = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$10;
      const _component_NuxtLink = __nuxt_component_3$3;
      _push(`<!--[-->`);
      ssrRenderList(scenes.value, (scene, index) => {
        _push(`<section${ssrRenderAttr("id", scene.id)} class="grid scroll-mt-16 items-center gap-8 border-t border-slate-200 py-14 md:grid-cols-2 md:gap-12 md:py-20 lg:gap-24 dark:border-slate-800"><div class="${ssrRenderClass(index % 2 ? "md:order-last" : "")}"><p class="flex items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400"> 0${ssrInterpolate(index + 1)} <span class="h-px w-7 bg-slate-300 dark:bg-slate-700"></span> ${ssrInterpolate(scene.label)}</p><h2 class="mt-5 text-balance text-3xl font-semibold leading-tight tracking-tight lg:text-[40px]">${ssrInterpolate(scene.title)}</h2><p class="mt-5 max-w-lg text-base leading-8 text-slate-600 dark:text-slate-300">${ssrInterpolate(scene.body)}</p>`);
        if (scene.id === "work") {
          _push(`<!--[--><button type="button" aria-controls="hoxi-tour" aria-haspopup="dialog" class="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:play-circle",
            class: "size-5"
          }, null, _parent));
          _push(`${ssrInterpolate(_ctx.$t("hoxi.product.watch", { mode: "Work" }))}</button><p class="mt-4 max-w-lg text-xs leading-5 text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.product.workAccess"))}</p><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (scene.id === "remote") {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `${unref(localePath)("/download")}#mobile`,
            class: "mt-5 inline-flex items-center gap-2 text-sm text-blue-600 hover:underline dark:text-blue-400"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(_ctx.$t("hoxi.product.mobile"))} `);
                _push2(ssrRenderComponent(_component_UIcon, { name: "ph:arrow-right" }, null, _parent2, _scopeId));
              } else {
                return [
                  createTextVNode(toDisplayString(_ctx.$t("hoxi.product.mobile")) + " ", 1),
                  createVNode(_component_UIcon, { name: "ph:arrow-right" })
                ];
              }
            }),
            _: 2
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="min-w-0">`);
        if (scene.id === "parallel") {
          _push(`<div class="rounded-2xl border border-slate-200 dark:border-slate-700 p-3 sm:p-5"><div class="mb-3 flex items-center gap-2 px-3 font-medium">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:folder-open",
            class: "size-5"
          }, null, _parent));
          _push(` Hoxi <span class="ml-auto text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.product.example"))}</span></div><!--[-->`);
          ssrRenderList(tasks.value, (item, n) => {
            _push(`<button type="button"${ssrRenderAttr("aria-pressed", task.value === n)} class="flex w-full flex-wrap cursor-pointer items-center gap-2 rounded-lg px-3 py-3 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800 aria-pressed:bg-blue-50 dark:aria-pressed:bg-blue-950/50">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: item.icon,
              class: "size-4 text-blue-600 dark:text-blue-400"
            }, null, _parent));
            _push(`<span>${ssrInterpolate(item.label)}</span><span class="ml-auto font-mono text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(item.branch)}</span></button>`);
          });
          _push(`<!--]--><div class="mt-3 min-h-24 border-t border-slate-200 dark:border-slate-800 px-3 pt-4 text-sm leading-6" aria-live="polite"><strong>${ssrInterpolate(tasks.value[task.value].agent)}</strong><p class="text-slate-600 dark:text-slate-300">${ssrInterpolate(tasks.value[task.value].result)}</p></div></div>`);
        } else if (scene.id === "work") {
          _push(`<div class="rounded-2xl border border-slate-200 p-5 sm:p-8 dark:border-slate-700"><h3 class="flex items-center gap-2 font-semibold">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:chart-line-up",
            class: "size-5"
          }, null, _parent));
          _push(` ${ssrInterpolate(_ctx.$t("hoxi.product.adBudget"))} <span class="ml-auto text-xs font-normal text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.product.example"))}</span></h3><p class="mt-5 text-sm leading-6 text-slate-600 dark:text-slate-300">${ssrInterpolate(_ctx.$t("hoxi.product.unitCost"))}</p><div class="mt-5 grid grid-cols-3 gap-2"><!--[-->`);
          ssrRenderList(budgets.value, (item) => {
            _push(`<button type="button"${ssrRenderAttr("aria-pressed", spend.value === item.spend)} class="cursor-pointer rounded-lg border border-slate-200 p-2 text-xs hover:border-slate-400 aria-pressed:border-blue-500 aria-pressed:bg-blue-50 sm:p-3 dark:border-slate-700 dark:hover:border-slate-500 dark:aria-pressed:border-blue-400 dark:aria-pressed:bg-blue-950/50">${ssrInterpolate(item.label)}<span class="mt-1 block text-lg font-medium tabular-nums">\xA5${ssrInterpolate(item.spend)}</span></button>`);
          });
          _push(`<!--]--></div><div aria-live="polite" class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 dark:border-slate-700"><span class="text-sm">${ssrInterpolate(_ctx.$t("hoxi.product.margin"))}</span><strong class="${ssrRenderClass([margin.value < 0 ? "text-red-600 dark:text-red-400" : margin.value > 0 ? "text-emerald-600 dark:text-emerald-400" : "", "text-xl tabular-nums"])}">${ssrInterpolate(margin.value < 0 ? "\u2212" : "")}\xA5${ssrInterpolate(Math.abs(margin.value))}</strong></div></div>`);
        } else if (scene.id === "arena") {
          _push(`<div class="rounded-2xl bg-[#0c1423] text-sm text-slate-200 p-4 sm:p-6"><div class="flex flex-wrap gap-1 border-b border-slate-700 pb-3"><!--[-->`);
          ssrRenderList(variants, (variant, n) => {
            _push(`<button type="button"${ssrRenderAttr("aria-pressed", model.value === n)} class="rounded-md px-3 py-2 font-medium text-slate-400 cursor-pointer hover:text-white aria-pressed:text-white aria-pressed:bg-slate-700">${ssrInterpolate(variant.name)}</button>`);
          });
          _push(`<!--]--></div><div class="mt-5 font-mono text-xs leading-6 sm:text-[13px]" aria-live="polite"><div class="flex items-center justify-between gap-2 pb-2 text-slate-300"><span>src/costs.ts</span><span class="text-emerald-300">\u2713 12/12</span></div><div class="bg-rose-500/10 text-rose-300 px-2">- return cost / tasks</div><!--[-->`);
          ssrRenderList(variants[model.value].lines, (line) => {
            _push(`<div class="bg-emerald-500/10 text-emerald-300 px-2 whitespace-pre-wrap break-words">+ ${ssrInterpolate(line)}</div>`);
          });
          _push(`<!--]--></div><div class="flex flex-wrap items-center justify-between gap-2 mt-5"><span class="text-xs text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.product.previewOnly"))}</span><button type="button" class="rounded-lg cursor-pointer bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-white"${ssrRenderAttr("aria-pressed", choice.value === model.value)}>${ssrInterpolate(choice.value === model.value ? _ctx.$t("hoxi.product.chosen", { model: variants[model.value].name }) : _ctx.$t("hoxi.product.pick"))}</button></div></div>`);
        } else if (scene.id === "handoff") {
          _push(`<div class="rounded-2xl bg-slate-50 dark:bg-slate-900 p-6 sm:p-10"><div class="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400"><span class="font-mono">Hoxi / feat/charts</span>${ssrInterpolate(_ctx.$t("hoxi.product.example"))}</div><div class="my-6 space-y-6 border-l border-slate-300 dark:border-slate-700 pl-5 ml-2" aria-live="polite"><!--[-->`);
          ssrRenderList(handoffSteps.value, (step, i) => {
            _push(`<div class="relative"><span class="absolute -left-[31px] top-0.5 flex bg-slate-50 dark:bg-slate-900">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: i === 0 || handedOff.value ? "ph:check-circle-fill" : "ph:circle",
              class: "size-5 text-blue-600 dark:text-blue-400"
            }, null, _parent));
            _push(`</span><strong>${ssrInterpolate(step.engine)}</strong><p class="mt-1 text-sm text-slate-600 dark:text-slate-300">${ssrInterpolate(step.text)}</p></div>`);
          });
          _push(`<!--]--></div><button type="button" class="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-2.5 text-sm font-medium cursor-pointer hover:border-blue-500">${ssrInterpolate(handedOff.value ? _ctx.$t("hoxi.product.reset") : _ctx.$t("hoxi.product.continue"))} `);
          _push(ssrRenderComponent(_component_UIcon, {
            name: handedOff.value ? "ph:arrow-counter-clockwise" : "ph:arrow-right"
          }, null, _parent));
          _push(`</button></div>`);
        } else {
          _push(`<div class="rounded-2xl bg-slate-100 dark:bg-slate-900 overflow-hidden pt-8 px-3"><div class="mx-auto max-w-[304px] rounded-t-[32px] border-[5px] border-b-0 border-slate-800 dark:border-slate-600 bg-white dark:bg-slate-950 px-4 pb-5 pt-3 text-sm"><div class="mx-auto h-1.5 w-16 rounded-full bg-slate-800 dark:bg-slate-600"></div><div class="flex items-center justify-between mt-6 mb-5"><strong>Hoxi Mobile</strong><span class="text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.product.example"))}</span></div><div class="flex items-center gap-2 font-medium" role="status">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:shield-check",
            class: "size-5"
          }, null, _parent));
          _push(` ${ssrInterpolate(decision.value === null ? _ctx.$t("hoxi.product.pending") : decision.value ? _ctx.$t("hoxi.product.approved") : _ctx.$t("hoxi.product.rejected"))}</div><p class="my-3 font-mono text-xs text-slate-500 dark:text-slate-400">Hoxi \xB7 feat/charts</p><code class="block break-all rounded-lg bg-slate-100 p-3 text-xs dark:bg-slate-900">git push origin feat/charts</code><div class="flex gap-2 mt-5 text-xs font-semibold">`);
          if (decision.value === null) {
            _push(`<!--[--><button type="button" class="flex-1 min-h-10 rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer">${ssrInterpolate(_ctx.$t("hoxi.product.reject"))}</button><button type="button" class="flex-1 min-h-10 rounded-lg bg-blue-600 hover:bg-blue-700 text-white cursor-pointer">${ssrInterpolate(_ctx.$t("hoxi.product.approve"))}</button><!--]-->`);
          } else {
            _push(`<button type="button" class="flex-1 min-h-10 cursor-pointer text-blue-600 dark:text-blue-400">${ssrInterpolate(_ctx.$t("hoxi.product.reset"))}</button>`);
          }
          _push(`</div></div></div>`);
        }
        _push(`</div></section>`);
      });
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/components/HoxiHomeWorkflows.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_4 = Object.assign(_sfc_main, { __name: "HoxiHomeWorkflows" });

export { __nuxt_component_4 as default };
//# sourceMappingURL=HoxiHomeWorkflows-Dqhp9nFl.mjs.map
