import { defineComponent, ref, reactive, watch, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderClass, ssrRenderAttr, ssrLooseContain, ssrRenderList, ssrLooseEqual } from 'vue/server-renderer';
import { H as HOXI_MODEL_CATEGORIES } from './model-category-8Z7P4563.mjs';
import { f as formatPoints, c as formatUsdRef, b as formatShortTime } from './useHoxiMember-C59QnZLF.mjs';
import { ba as useI18n } from './server.mjs';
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
  __name: "rewards",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const DEFAULT_MILESTONES = [
      { day: 3, points: 1e4 },
      { day: 7, points: 3e4 },
      { day: 14, points: 6e4 },
      { day: 30, points: 15e4 }
    ];
    const saving = ref(false);
    const retrying = ref(false);
    const statusMsg = ref("");
    const maskedToken = ref("");
    const connection = ref(null);
    const outbox = ref(null);
    const events = ref([]);
    const eventsTotal = ref(0);
    const eventsFilter = reactive({
      q: "",
      sourceType: "",
      status: ""
    });
    const categoryOptions = HOXI_MODEL_CATEGORIES;
    const callableModels = ref([]);
    const effectiveDefaults = ref({});
    const modelCategoryFilter = ref("");
    const grantSearch = ref("");
    const grantSearching = ref(false);
    const grantSubmitting = ref(false);
    const grantUsers = ref([]);
    const selectedGrantUser = ref(null);
    const grantForm = reactive({
      points: 5e3,
      reason: ""
    });
    watch(selectedGrantUser, () => {
    });
    const form = reactive({
      baseUrl: "https://api.ainode.run",
      tenantToken: "",
      clientDefaults: {
        chat: "",
        coding: "",
        tts: "",
        ttsVoice: "longanhuan",
        realtime: "",
        realtimeVoice: "Chelsie",
        asr: "",
        image: "",
        video: "",
        categoryOverrides: {}
      },
      policy: {
        enabled: true,
        ruleVersion: "v1",
        randomEnabled: true,
        randomMinPoints: 5e3,
        randomMaxPoints: 1e5,
        basePoints: 5e3,
        streakStep: 1e3,
        maxPoints: 1e5,
        milestones: DEFAULT_MILESTONES.map((m) => ({ ...m })),
        userMonthlyCapPoints: 5e6,
        globalMonthlyBudgetPoints: 5e8,
        requireVerifiedEmail: true
      }
    });
    const duplicateMilestoneDays = computed(() => {
      const counts = /* @__PURE__ */ new Map();
      for (const item of form.policy.milestones) {
        const day = Math.trunc(Number((item == null ? void 0 : item.day) || 0));
        if (day > 0) {
          counts.set(day, (counts.get(day) || 0) + 1);
        }
      }
      return [...counts.entries()].filter(([, count]) => count > 1).map(([day]) => day).sort((a, b) => a - b);
    });
    const hasInvalidMilestoneRow = computed(() => {
      return form.policy.milestones.some((item) => {
        const day = Math.trunc(Number((item == null ? void 0 : item.day) || 0));
        const points = Math.trunc(Number((item == null ? void 0 : item.points) || 0));
        return !(day > 0 && points > 0);
      });
    });
    function getCategoryLabel(key) {
      switch (key) {
        case "chat":
          return t("hoxi.admin.rewards.catChat");
        case "coding":
          return t("hoxi.admin.rewards.catCoding");
        case "tts":
          return t("hoxi.admin.rewards.catTts");
        case "realtime":
          return t("hoxi.admin.rewards.catRealtime");
        case "asr":
          return t("hoxi.admin.rewards.catAsr");
        case "image":
          return t("hoxi.admin.rewards.catImage");
        case "video":
          return t("hoxi.admin.rewards.catVideo");
        case "embedding":
          return t("hoxi.admin.rewards.catEmbedding");
        default:
          return key;
      }
    }
    function eventStatusLabel(status) {
      switch (status) {
        case "succeeded":
          return t("hoxi.admin.rewards.statusSucceeded");
        case "pending":
          return t("hoxi.admin.rewards.statusPending");
        case "processing":
          return t("hoxi.admin.rewards.statusProcessing");
        case "retry_wait":
          return t("hoxi.admin.rewards.statusRetryWait");
        case "blocked":
          return t("hoxi.admin.rewards.statusBlocked");
        default:
          return status;
      }
    }
    function eventStatusClass(status) {
      switch (status) {
        case "succeeded":
          return "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300";
        case "blocked":
          return "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300";
        case "retry_wait":
        case "pending":
        case "processing":
          return "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300";
        default:
          return "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300";
      }
    }
    function getEffectiveCategoryFor(m) {
      return form.clientDefaults.categoryOverrides[m.modelName] || m.inferredCategory || m.category || "chat";
    }
    function modelsByCategory(cats) {
      return callableModels.value.filter((m) => cats.includes(getEffectiveCategoryFor(m)));
    }
    const filteredCallableModels = computed(() => {
      const q = modelCategoryFilter.value.trim().toLowerCase();
      if (!q) return callableModels.value;
      return callableModels.value.filter((m) => {
        const cat = getEffectiveCategoryFor(m);
        return m.modelName.toLowerCase().includes(q) || m.displayName.toLowerCase().includes(q) || cat.toLowerCase().includes(q);
      });
    });
    function isModelCurrentDefault(modelName, category) {
      if (category === "chat") return (form.clientDefaults.chat || effectiveDefaults.value.chat) === modelName;
      if (category === "coding") return (form.clientDefaults.coding || effectiveDefaults.value.coding) === modelName;
      if (category === "tts") return (form.clientDefaults.tts || effectiveDefaults.value.tts) === modelName;
      if (category === "realtime") return (form.clientDefaults.realtime || effectiveDefaults.value.realtime) === modelName;
      if (category === "asr") return (form.clientDefaults.asr || effectiveDefaults.value.asr) === modelName;
      if (category === "image") return (form.clientDefaults.image || effectiveDefaults.value.image) === modelName;
      if (category === "video") return (form.clientDefaults.video || effectiveDefaults.value.video) === modelName;
      return false;
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "p-6 max-w-6xl mx-auto space-y-6 text-slate-900 dark:text-slate-100" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800"><div><h1 class="text-xl font-bold">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.title"))}</h1><p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.subtitle"))}</p></div><div class="flex items-center gap-2"><button type="button" class="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:border-blue-400"${ssrIncludeBooleanAttr(retrying.value) ? " disabled" : ""}>${ssrInterpolate(retrying.value ? _ctx.$t("hoxi.admin.rewards.loading") : _ctx.$t("hoxi.admin.rewards.retryPendingBtn"))}</button><button type="button" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"${ssrIncludeBooleanAttr(saving.value) ? " disabled" : ""}>${ssrInterpolate(saving.value ? _ctx.$t("hoxi.admin.rewards.loading") : _ctx.$t("hoxi.admin.rewards.saveBtn"))}</button></div></div>`);
      if (statusMsg.value) {
        _push(`<p class="text-xs text-blue-600 dark:text-blue-400">${ssrInterpolate(statusMsg.value)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid grid-cols-1 lg:grid-cols-2 gap-6"><div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"><div class="flex items-center justify-between"><h2 class="text-sm font-semibold">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.ainodeTitle"))}</h2><span class="${ssrRenderClass([((_a = connection.value) == null ? void 0 : _a.reachable) ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300" : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300", "px-2 py-0.5 rounded text-[11px] font-mono"])}">${ssrInterpolate(((_b = connection.value) == null ? void 0 : _b.reachable) ? _ctx.$t("hoxi.admin.rewards.statusConnected") : _ctx.$t("hoxi.admin.rewards.statusUnreachable"))}</span></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.baseUrlLabel"))}</label><input${ssrRenderAttr("value", form.baseUrl)} type="text" placeholder="https://api.ainode.run" class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.tenantTokenLabel"))} (${ssrInterpolate(maskedToken.value || _ctx.$t("hoxi.admin.rewards.tokenNotSet"))}) </label><input${ssrRenderAttr("value", form.tenantToken)} type="password"${ssrRenderAttr("placeholder", _ctx.$t("hoxi.admin.rewards.tenantTokenPlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div>`);
      if ((_c = connection.value) == null ? void 0 : _c.reachable) {
        _push(`<div class="text-xs font-mono text-slate-500 space-y-1"><div>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.keyGroupSummary", {
          name: connection.value.keyGroupName,
          id: connection.value.keyGroupId,
          multiplier: connection.value.groupMultiplier
        }))}</div><div>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.callableModelsSummary", { count: connection.value.modelsCount }))}</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"><div class="flex items-center justify-between gap-2"><h2 class="text-sm font-semibold">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.policyTitle"))}</h2><label class="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer"><input${ssrIncludeBooleanAttr(Array.isArray(form.policy.randomEnabled) ? ssrLooseContain(form.policy.randomEnabled, null) : form.policy.randomEnabled) ? " checked" : ""} type="checkbox" class="rounded border-slate-300 dark:border-slate-700 text-blue-600"><span>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.randomModeLabel"))}</span></label></div><p class="text-[11px] leading-relaxed px-3 py-2 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-slate-600 dark:text-slate-300">${ssrInterpolate(form.policy.randomEnabled ? _ctx.$t("hoxi.admin.rewards.randomModeActiveHint") : _ctx.$t("hoxi.admin.rewards.fixedModeActiveHint"))}</p><div class="grid grid-cols-2 sm:grid-cols-3 gap-3"><div class="${ssrRenderClass(form.policy.randomEnabled ? "" : "opacity-60")}"><label class="flex items-center justify-between text-xs text-slate-500 mb-1"><span>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.randomMinPointsLabel"))}</span><span class="${ssrRenderClass([form.policy.randomEnabled ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300" : "bg-slate-100 dark:bg-slate-800 text-slate-500", "px-1.5 py-0.5 rounded text-[10px]"])}">${ssrInterpolate(form.policy.randomEnabled ? _ctx.$t("hoxi.admin.rewards.modeBadgeActive") : _ctx.$t("hoxi.admin.rewards.modeBadgeInactive"))}</span></label><input${ssrRenderAttr("value", form.policy.randomMinPoints)} type="number" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div class="${ssrRenderClass(form.policy.randomEnabled ? "" : "opacity-60")}"><label class="flex items-center justify-between text-xs text-slate-500 mb-1"><span>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.randomMaxPointsLabel"))}</span><span class="${ssrRenderClass([form.policy.randomEnabled ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300" : "bg-slate-100 dark:bg-slate-800 text-slate-500", "px-1.5 py-0.5 rounded text-[10px]"])}">${ssrInterpolate(form.policy.randomEnabled ? _ctx.$t("hoxi.admin.rewards.modeBadgeActive") : _ctx.$t("hoxi.admin.rewards.modeBadgeInactive"))}</span></label><input${ssrRenderAttr("value", form.policy.randomMaxPoints)} type="number" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div class="${ssrRenderClass(form.policy.randomEnabled ? "opacity-60" : "")}"><label class="flex items-center justify-between text-xs text-slate-500 mb-1"><span>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.basePointsLabel"))}</span><span class="${ssrRenderClass([!form.policy.randomEnabled ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300" : "bg-slate-100 dark:bg-slate-800 text-slate-500", "px-1.5 py-0.5 rounded text-[10px]"])}">${ssrInterpolate(!form.policy.randomEnabled ? _ctx.$t("hoxi.admin.rewards.modeBadgeActive") : _ctx.$t("hoxi.admin.rewards.modeBadgeInactive"))}</span></label><input${ssrRenderAttr("value", form.policy.basePoints)} type="number" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div class="${ssrRenderClass(form.policy.randomEnabled ? "opacity-60" : "")}"><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.streakStepLabel"))}</label><input${ssrRenderAttr("value", form.policy.streakStep)} type="number" min="0" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div class="${ssrRenderClass(form.policy.randomEnabled ? "opacity-60" : "")}"><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.maxDailyPointsLabel"))}</label><input${ssrRenderAttr("value", form.policy.maxPoints)} type="number" min="1" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.userMonthlyCapLabel"))}</label><input${ssrRenderAttr("value", form.policy.userMonthlyCapPoints)} type="number" min="0" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.globalMonthlyCapLabel"))}</label><input${ssrRenderAttr("value", form.policy.globalMonthlyBudgetPoints)} type="number" min="0" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.ruleVersionLabel"))}</label><input${ssrRenderAttr("value", form.policy.ruleVersion)} type="text" class="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div></div></div></div><div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800"><div><h2 class="text-sm font-semibold">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesTitle"))}</h2><p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesHint"))}</p></div><div class="flex items-center gap-2 shrink-0"><button type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:border-blue-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesResetBtn"))}</button><button type="button" class="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"> + ${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesAddBtn"))}</button></div></div>`);
      if (duplicateMilestoneDays.value.length > 0) {
        _push(`<div class="text-xs text-amber-600 dark:text-amber-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesDuplicateWarning", { days: duplicateMilestoneDays.value.join(", ") }))}</div>`);
      } else {
        _push(`<!---->`);
      }
      if (hasInvalidMilestoneRow.value) {
        _push(`<div class="text-xs text-amber-600 dark:text-amber-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesInvalidWarning"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      if (form.policy.milestones.length === 0) {
        _push(`<div class="py-6 text-center text-xs text-slate-500 dark:text-slate-400 rounded-lg border border-dashed border-slate-200 dark:border-slate-800">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesEmpty"))}</div>`);
      } else {
        _push(`<div class="overflow-x-auto rounded-lg border border-slate-100 dark:border-slate-800"><table class="w-full text-left border-collapse text-xs"><thead><tr class="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-500"><th class="py-2 px-3">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesDayCol"))}</th><th class="py-2 px-3">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesPointsCol"))}</th><th class="py-2 px-3">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesUsdCol"))}</th><th class="py-2 px-3 text-right">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colAction"))}</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800"><!--[-->`);
        ssrRenderList(form.policy.milestones, (item, idx) => {
          _push(`<tr><td class="py-2 px-3"><div class="flex items-center gap-2"><input${ssrRenderAttr("value", item.day)} type="number" min="1" max="3650" class="w-28 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono tabular-nums"><span class="text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesDayUnit"))}</span></div></td><td class="py-2 px-3"><input${ssrRenderAttr("value", item.points)} type="number" min="1" class="w-40 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono tabular-nums"></td><td class="py-2 px-3 font-mono tabular-nums text-slate-500"> +${ssrInterpolate(unref(formatPoints)(item.points))} (${ssrInterpolate(unref(formatUsdRef)(item.points))}) </td><td class="py-2 px-3 text-right"><button type="button" class="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs text-rose-600 dark:text-rose-400 hover:border-rose-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.milestonesRemoveBtn"))}</button></td></tr>`);
        });
        _push(`<!--]--></tbody></table></div>`);
      }
      _push(`</div><div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3"><div><h2 class="text-sm font-semibold">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.clientModelsTitle"))}</h2><p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.clientModelsSubtitle"))}</p></div><span class="text-xs font-mono text-slate-500">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.clientModelsAutoHint"))}</span></div><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultChatLabel"))} (<code class="font-mono">chat</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.chat)} list="datalist-chat-models" type="text"${ssrRenderAttr("placeholder", effectiveDefaults.value.chat || _ctx.$t("hoxi.admin.rewards.defaultChatPlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"><datalist id="datalist-chat-models"><!--[-->`);
      ssrRenderList(modelsByCategory(["chat", "coding"]), (m) => {
        _push(`<option${ssrRenderAttr("value", m.modelName)}>${ssrInterpolate(m.displayName)}</option>`);
      });
      _push(`<!--]--></datalist></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultCodingLabel"))} (<code class="font-mono">coding</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.coding)} list="datalist-coding-models" type="text"${ssrRenderAttr("placeholder", effectiveDefaults.value.coding || _ctx.$t("hoxi.admin.rewards.defaultCodingPlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"><datalist id="datalist-coding-models"><!--[-->`);
      ssrRenderList(modelsByCategory(["coding", "chat"]), (m) => {
        _push(`<option${ssrRenderAttr("value", m.modelName)}>${ssrInterpolate(m.displayName)}</option>`);
      });
      _push(`<!--]--></datalist></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultTtsLabel"))} (<code class="font-mono">tts</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.tts)} list="datalist-tts-models" type="text"${ssrRenderAttr("placeholder", effectiveDefaults.value.tts || _ctx.$t("hoxi.admin.rewards.defaultTtsPlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"><datalist id="datalist-tts-models"><!--[-->`);
      ssrRenderList(modelsByCategory(["tts"]), (m) => {
        _push(`<option${ssrRenderAttr("value", m.modelName)}>${ssrInterpolate(m.displayName)}</option>`);
      });
      _push(`<!--]--></datalist></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultTtsVoiceLabel"))} (<code class="font-mono">ttsVoice</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.ttsVoice)} type="text" placeholder="longanhuan / Kore / alloy" class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultRealtimeLabel"))} (<code class="font-mono">realtime</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.realtime)} list="datalist-realtime-models" type="text"${ssrRenderAttr("placeholder", effectiveDefaults.value.realtime || _ctx.$t("hoxi.admin.rewards.defaultRealtimePlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"><datalist id="datalist-realtime-models"><!--[-->`);
      ssrRenderList(modelsByCategory(["realtime"]), (m) => {
        _push(`<option${ssrRenderAttr("value", m.modelName)}>${ssrInterpolate(m.displayName)}</option>`);
      });
      _push(`<!--]--></datalist></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultRealtimeVoiceLabel"))} (<code class="font-mono">realtimeVoice</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.realtimeVoice)} type="text" placeholder="Chelsie" class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultImageLabel"))} (<code class="font-mono">image</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.image)} list="datalist-image-models" type="text"${ssrRenderAttr("placeholder", effectiveDefaults.value.image || _ctx.$t("hoxi.admin.rewards.defaultImagePlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"><datalist id="datalist-image-models"><!--[-->`);
      ssrRenderList(modelsByCategory(["image"]), (m) => {
        _push(`<option${ssrRenderAttr("value", m.modelName)}>${ssrInterpolate(m.displayName)}</option>`);
      });
      _push(`<!--]--></datalist></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.defaultVideoLabel"))} (<code class="font-mono">video</code>) </label><input${ssrRenderAttr("value", form.clientDefaults.video)} list="datalist-video-models" type="text"${ssrRenderAttr("placeholder", effectiveDefaults.value.video || _ctx.$t("hoxi.admin.rewards.defaultVideoPlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"><datalist id="datalist-video-models"><!--[-->`);
      ssrRenderList(modelsByCategory(["video"]), (m) => {
        _push(`<option${ssrRenderAttr("value", m.modelName)}>${ssrInterpolate(m.displayName)}</option>`);
      });
      _push(`<!--]--></datalist></div></div>`);
      if (callableModels.value.length) {
        _push(`<div class="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2"><div class="text-xs font-medium text-slate-600 dark:text-slate-300">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.modelTableTitle", { count: callableModels.value.length }))}</div><input${ssrRenderAttr("value", modelCategoryFilter.value)} type="text"${ssrRenderAttr("placeholder", _ctx.$t("hoxi.admin.rewards.modelFilterPlaceholder"))} class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono w-full sm:w-60"></div><div class="max-h-64 overflow-y-auto rounded-lg border border-slate-100 dark:border-slate-800"><table class="w-full text-left border-collapse text-xs"><thead><tr class="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-500"><th class="py-2 px-3">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.modelColName"))}</th><th class="py-2 px-3">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.modelColModality"))}</th><th class="py-2 px-3">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.modelColInferred"))}</th><th class="py-2 px-3">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.modelColEffective"))}</th><th class="py-2 px-3 text-right">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.modelColAction"))}</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800"><!--[-->`);
        ssrRenderList(filteredCallableModels.value, (m) => {
          _push(`<tr><td class="py-2 px-3 font-mono font-medium">${ssrInterpolate(m.modelName)}</td><td class="py-2 px-3 font-mono text-slate-500">${ssrInterpolate(m.modality)}</td><td class="py-2 px-3 font-mono text-slate-400">${ssrInterpolate(m.inferredCategory)}</td><td class="py-2 px-3"><select${ssrRenderAttr("value", getEffectiveCategoryFor(m))} class="px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono"><!--[-->`);
          ssrRenderList(unref(categoryOptions), (cat) => {
            _push(`<option${ssrRenderAttr("value", cat.key)}>${ssrInterpolate(cat.key)} \xB7 ${ssrInterpolate(getCategoryLabel(cat.key))}</option>`);
          });
          _push(`<!--]--></select></td><td class="py-2 px-3 text-right space-x-1"><button type="button" class="${ssrRenderClass([isModelCurrentDefault(m.modelName, getEffectiveCategoryFor(m)) ? "border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 font-semibold" : "border-slate-200 dark:border-slate-700 text-slate-500 hover:border-blue-400", "px-2 py-0.5 rounded border text-[11px] transition"])}">${ssrInterpolate(isModelCurrentDefault(m.modelName, getEffectiveCategoryFor(m)) ? `\u2713 ${_ctx.$t("hoxi.admin.rewards.modelCurrentDefault")}` : _ctx.$t("hoxi.admin.rewards.modelSetDefault"))}</button></td></tr>`);
        });
        _push(`<!--]--></tbody></table></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"><div class="flex items-center justify-between"><div><h2 class="text-sm font-semibold">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantTitle"))}</h2><p class="mt-1 text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantSubtitle"))}</p></div><span class="text-xs font-mono text-slate-500">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantRateHint"))}</span></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantSearchLabel"))}</label><div class="flex items-center gap-2"><input${ssrRenderAttr("value", grantSearch.value)} type="text"${ssrRenderAttr("placeholder", _ctx.$t("hoxi.admin.rewards.grantSearchPlaceholder"))} class="flex-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"><button type="button" class="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:border-blue-400"${ssrIncludeBooleanAttr(grantSearching.value) ? " disabled" : ""}>${ssrInterpolate(grantSearching.value ? _ctx.$t("hoxi.admin.rewards.loading") : _ctx.$t("hoxi.admin.rewards.grantSearchBtn"))}</button></div></div><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantSelectedLabel"))}</label><div class="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono truncate">`);
      if (selectedGrantUser.value) {
        _push(`<span> #${ssrInterpolate(selectedGrantUser.value.userId)} \xB7 ${ssrInterpolate(selectedGrantUser.value.email || selectedGrantUser.value.nickname)} `);
        if (!selectedGrantUser.value.linked) {
          _push(`<span class="text-amber-600 dark:text-amber-400"> \xB7 ${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantUnlinked"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</span>`);
      } else {
        _push(`<span class="text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantNoneSelected"))}</span>`);
      }
      _push(`</div></div></div>`);
      if (grantUsers.value.length) {
        _push(`<div class="max-h-56 overflow-y-auto rounded-lg border border-slate-100 dark:border-slate-800"><!--[-->`);
        ssrRenderList(grantUsers.value, (user) => {
          var _a2;
          _push(`<button type="button" class="${ssrRenderClass([((_a2 = selectedGrantUser.value) == null ? void 0 : _a2.userId) === user.userId ? "bg-blue-50 dark:bg-blue-950/40" : "", "w-full text-left px-3 py-2 text-xs border-b border-slate-100 dark:border-slate-800 last:border-b-0 hover:bg-slate-50 dark:hover:bg-slate-800/60"])}"><span class="font-mono">#${ssrInterpolate(user.userId)}</span><span class="ml-2">${ssrInterpolate(user.email || user.nickname)}</span>`);
          if (user.nickname && user.email) {
            _push(`<span class="ml-1.5 text-slate-400">(${ssrInterpolate(user.nickname)})</span>`);
          } else {
            _push(`<!---->`);
          }
          if (!user.emailVerified) {
            _push(`<span class="ml-2 text-amber-600 dark:text-amber-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantEmailUnverified"))}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (user.status !== 1) {
            _push(`<span class="ml-2 text-rose-600 dark:text-rose-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantDisabled"))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid grid-cols-1 sm:grid-cols-3 gap-3"><div><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantPointsLabel"))}</label><input${ssrRenderAttr("value", grantForm.points)} type="number" min="1" class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-mono"></div><div class="sm:col-span-2"><label class="block text-xs text-slate-500 mb-1">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantReasonLabel"))}</label><input${ssrRenderAttr("value", grantForm.reason)} type="text" maxlength="200"${ssrRenderAttr("placeholder", _ctx.$t("hoxi.admin.rewards.grantReasonPlaceholder"))} class="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs"></div></div><div class="flex items-center justify-between gap-3"><p class="text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.grantAuditHint"))}</p><button type="button" class="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"${ssrIncludeBooleanAttr(grantSubmitting.value) ? " disabled" : ""}>${ssrInterpolate(grantSubmitting.value ? _ctx.$t("hoxi.admin.rewards.loading") : _ctx.$t("hoxi.admin.rewards.grantSubmitBtn"))}</button></div></div><div class="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"><div class="p-4 border-b border-slate-100 dark:border-slate-800 space-y-3"><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2"><h2 class="text-sm font-semibold">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.outboxTitle"))}</h2><span class="text-xs font-mono text-slate-500">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.outboxSummary", {
        succeeded: ((_f = (_e = (_d = outbox.value) == null ? void 0 : _d.counts) == null ? void 0 : _e.succeeded) == null ? void 0 : _f.count) || 0,
        retryWait: ((_i = (_h = (_g = outbox.value) == null ? void 0 : _g.counts) == null ? void 0 : _h.retry_wait) == null ? void 0 : _i.count) || 0,
        blocked: ((_l = (_k = (_j = outbox.value) == null ? void 0 : _j.counts) == null ? void 0 : _k.blocked) == null ? void 0 : _l.count) || 0
      }))}</span></div><div class="flex flex-wrap items-center gap-2"><input${ssrRenderAttr("value", eventsFilter.q)} type="text"${ssrRenderAttr("placeholder", _ctx.$t("hoxi.admin.rewards.eventsSearchPlaceholder"))} class="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs"><select class="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs"><option value=""${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.sourceType) ? ssrLooseContain(eventsFilter.sourceType, "") : ssrLooseEqual(eventsFilter.sourceType, "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsAllSources"))}</option><option value="checkin"${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.sourceType) ? ssrLooseContain(eventsFilter.sourceType, "checkin") : ssrLooseEqual(eventsFilter.sourceType, "checkin")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsSourceCheckin"))}</option><option value="admin_grant"${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.sourceType) ? ssrLooseContain(eventsFilter.sourceType, "admin_grant") : ssrLooseEqual(eventsFilter.sourceType, "admin_grant")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsSourceAdminGrant"))}</option></select><select class="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs"><option value=""${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.status) ? ssrLooseContain(eventsFilter.status, "") : ssrLooseEqual(eventsFilter.status, "")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsAllStatuses"))}</option><option value="succeeded"${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.status) ? ssrLooseContain(eventsFilter.status, "succeeded") : ssrLooseEqual(eventsFilter.status, "succeeded")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.statusSucceeded"))}</option><option value="pending"${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.status) ? ssrLooseContain(eventsFilter.status, "pending") : ssrLooseEqual(eventsFilter.status, "pending")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.statusPending"))}</option><option value="retry_wait"${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.status) ? ssrLooseContain(eventsFilter.status, "retry_wait") : ssrLooseEqual(eventsFilter.status, "retry_wait")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.statusRetryWait"))}</option><option value="blocked"${ssrIncludeBooleanAttr(Array.isArray(eventsFilter.status) ? ssrLooseContain(eventsFilter.status, "blocked") : ssrLooseEqual(eventsFilter.status, "blocked")) ? " selected" : ""}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.statusBlocked"))}</option></select><button type="button" class="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:border-blue-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsFilterBtn"))}</button>`);
      if (eventsFilter.q || eventsFilter.sourceType || eventsFilter.status) {
        _push(`<button type="button" class="px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsResetFilterBtn"))}</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span class="text-[11px] font-mono text-slate-400 ml-auto">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsTotal", { shown: events.value.length, total: eventsTotal.value }))}</span></div></div>`);
      if (!events.value.length) {
        _push(`<div class="py-10 text-center text-xs text-slate-500 dark:text-slate-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.eventsEmpty"))}</div>`);
      } else {
        _push(`<div class="overflow-x-auto"><table class="w-full text-left border-collapse text-xs"><thead><tr class="border-b border-slate-100 dark:border-slate-800 text-slate-500"><th class="py-2.5 px-4">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colUser"))}</th><th class="py-2.5 px-4">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colSource"))}</th><th class="py-2.5 px-4 text-right">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colPoints"))}</th><th class="py-2.5 px-4">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colStatus"))}</th><th class="py-2.5 px-4">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colTime"))}</th><th class="py-2.5 px-4">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colError"))}</th><th class="py-2.5 px-4 text-right">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colAction"))}</th></tr></thead><tbody class="divide-y divide-slate-100 dark:divide-slate-800"><!--[-->`);
        ssrRenderList(events.value, (ev) => {
          _push(`<tr><td class="py-2.5 px-4"><div class="font-medium text-slate-900 dark:text-slate-100 break-all">${ssrInterpolate(ev.userEmail || ev.userNickname || _ctx.$t("hoxi.admin.rewards.noEmailFallback"))}</div><div class="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 font-mono"><span>#${ssrInterpolate(ev.userId)}</span>`);
          if (ev.userNickname && ev.userEmail) {
            _push(`<span class="font-sans text-slate-400">\xB7 ${ssrInterpolate(ev.userNickname)}</span>`);
          } else if (ev.userUsername && ev.userUsername !== ev.userEmail) {
            _push(`<span class="text-slate-400">\xB7 ${ssrInterpolate(ev.userUsername)}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (ev.userEmail && !ev.userEmailVerified) {
            _push(`<span class="px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-sans text-[10px]">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.emailUnverifiedTag"))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></td><td class="py-2.5 px-4"><div class="flex flex-wrap items-center gap-1.5"><span class="${ssrRenderClass([ev.sourceType === "admin_grant" ? "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300" : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300", "px-1.5 py-0.5 rounded text-[11px] font-medium"])}">${ssrInterpolate(ev.sourceType === "admin_grant" ? _ctx.$t("hoxi.admin.rewards.eventsSourceAdminGrant") : _ctx.$t("hoxi.admin.rewards.eventsSourceCheckin"))}</span>`);
          if (ev.sourceType === "checkin" && ev.checkinDate) {
            _push(`<span class="font-mono text-slate-600 dark:text-slate-300">${ssrInterpolate(ev.checkinDate)}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (ev.sourceType === "checkin" && ev.checkinStreak) {
            _push(`<span class="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.checkinStreakBadge", { days: ev.checkinStreak }))}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (ev.sourceType === "checkin" && ev.checkinBonusPoints > 0) {
            _push(`<span class="px-1.5 py-0.5 rounded bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 font-mono text-[11px]">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.checkinBonusBadge", { points: unref(formatPoints)(ev.checkinBonusPoints) }))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
          if (ev.sourceType === "admin_grant") {
            _push(`<div class="mt-1 text-[11px] text-blue-600 dark:text-blue-400 max-w-xs truncate">${ssrInterpolate(ev.operatorName || "admin")} \xB7 ${ssrInterpolate(ev.remark)}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="mt-0.5 font-mono text-[10px] text-slate-400 truncate max-w-[240px]"${ssrRenderAttr("title", ev.operationId)}>${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.colOperationId"))}: ${ssrInterpolate(ev.operationId)}</div></td><td class="py-2.5 px-4 text-right font-mono tabular-nums font-semibold text-emerald-600 dark:text-emerald-400"> +${ssrInterpolate(unref(formatPoints)(ev.points))}</td><td class="py-2.5 px-4"><span class="${ssrRenderClass([eventStatusClass(ev.status), "inline-flex px-2 py-0.5 rounded text-[11px] font-medium"])}">${ssrInterpolate(eventStatusLabel(ev.status))}</span></td><td class="py-2.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">${ssrInterpolate(unref(formatShortTime)(ev.createdAt))}</td><td class="py-2.5 px-4 text-rose-600 dark:text-rose-400 max-w-xs truncate"${ssrRenderAttr("title", ev.lastError || "")}>${ssrInterpolate(ev.lastError || "\u2014")}</td><td class="py-2.5 px-4 text-right">`);
          if (ev.status !== "succeeded") {
            _push(`<button type="button" class="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-xs hover:border-blue-400">${ssrInterpolate(_ctx.$t("hoxi.admin.rewards.replayBtn"))}</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/pages/rewards.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=rewards-B8FsDPKc.mjs.map
