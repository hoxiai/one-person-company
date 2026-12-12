import { aq as _sfc_main$z, a0 as _sfc_main$q, e as _sfc_main$X, n as _sfc_main$10, i as _sfc_main$L, g as _sfc_main$D, a2 as _sfc_main$u, _ as _sfc_main$R } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, createTextVNode, toDisplayString, unref, createVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderStyle, ssrRenderAttr } from 'vue/server-renderer';
import { useRoute, useRouter } from 'vue-router';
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

const CLIENT_SHANGHAI_TZ = "Asia/Shanghai";
const VALID_PACKAGES = /* @__PURE__ */ new Set(["all", "desktop", "mobile"]);
const VALID_DAYS = /* @__PURE__ */ new Set([7, 30, 90]);
const VALID_ACTIVITIES = /* @__PURE__ */ new Set(["all", "dau", "wau", "mau", "dormant"]);
const VALID_SOURCES = /* @__PURE__ */ new Set(["telemetry", "authorized"]);
const VALID_TABS = /* @__PURE__ */ new Set(["overview", "devices", "distributions", "downloads"]);
function parsePackageFilter(raw) {
  const val = String(raw || "all").trim().toLowerCase();
  return VALID_PACKAGES.has(val) ? val : "all";
}
function parseDaysWindow(raw) {
  const num = Number(raw);
  return VALID_DAYS.has(num) ? num : 30;
}
function parseActivityFilter(raw) {
  const val = String(raw || "all").trim().toLowerCase();
  return VALID_ACTIVITIES.has(val) ? val : "all";
}
function parseDeviceSource(raw) {
  const val = String(raw || "telemetry").trim().toLowerCase();
  return VALID_SOURCES.has(val) ? val : "telemetry";
}
function parseClientsTab(raw) {
  const val = String(raw || "overview").trim().toLowerCase();
  return VALID_TABS.has(val) ? val : "overview";
}
function parseDbTimestamp(value) {
  if (value === null || value === void 0 || value === "") return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === "number" && Number.isFinite(value)) {
    const parsed2 = new Date(value);
    return Number.isNaN(parsed2.getTime()) ? null : parsed2;
  }
  const raw = String(value).trim();
  if (!raw) return null;
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/.test(raw)) {
    const parsed2 = /* @__PURE__ */ new Date(`${raw.slice(0, 19).replace(" ", "T")}Z`);
    return Number.isNaN(parsed2.getTime()) ? null : parsed2;
  }
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
function formatClientPackageLabel(pkg) {
  if (pkg === "desktop") return "\u684C\u9762\u7AEF";
  if (pkg === "mobile") return "\u79FB\u52A8\u7AEF";
  return pkg || "\u672A\u77E5";
}
function formatClientNumber(n) {
  return typeof n === "number" && Number.isFinite(n) ? n.toLocaleString("zh-CN") : "\u2014";
}
function formatClientDateTime(value) {
  if (!value) return "\u2014";
  const date = parseDbTimestamp(value);
  if (!date) return "\u2014";
  return date.toLocaleString("zh-CN", {
    timeZone: CLIENT_SHANGHAI_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}
function formatShortInstallId(installId) {
  const clean = String(installId || "").trim();
  if (clean.length <= 14) return clean || "\u2014";
  return `${clean.slice(0, 8)}\u2026${clean.slice(-4)}`;
}
function calcSharePct(part, total) {
  if (!total || total <= 0 || !part || part <= 0) return 0;
  return Math.round(part / total * 1e3) / 10;
}
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "HoxiClientsDevicesTab",
  __ssrInlineRender: true,
  props: {
    pkg: {},
    source: {},
    activity: {},
    platform: {},
    version: {},
    refreshToken: {}
  },
  emits: ["update:source", "update:activity", "update:platform", "update:version", "loading-change", "loaded"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const loading = ref(false);
    const errorMsg = ref("");
    const response = ref(null);
    const status = ref("all");
    const sort = ref("lastActive");
    const searchInput = ref("");
    const debouncedQ = ref("");
    const page = ref(1);
    const pageSize = ref(25);
    const copiedId = ref("");
    let searchTimer = null;
    let copyTimer = null;
    let requestSeq = 0;
    const fetchDevices = async () => {
      var _a;
      const seq = ++requestSeq;
      loading.value = true;
      emit("loading-change", true);
      try {
        const res = await $fetch("/api/admin/hoxi/clients/devices", {
          query: {
            source: props.source,
            package: props.pkg,
            activity: props.activity,
            status: props.source === "authorized" ? status.value : "all",
            platform: props.platform || void 0,
            version: props.source === "telemetry" && props.version ? props.version : void 0,
            q: debouncedQ.value || void 0,
            sort: sort.value,
            page: page.value,
            pageSize: pageSize.value
          }
        });
        if (seq !== requestSeq) return;
        response.value = res;
        page.value = res.page;
        errorMsg.value = "";
        emit("loaded", { total: res.pkgTotal, generatedAt: res.generatedAt });
      } catch (err) {
        if (seq !== requestSeq) return;
        errorMsg.value = ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || "\u52A0\u8F7D\u8BBE\u5907\u660E\u7EC6\u5931\u8D25";
      } finally {
        if (seq === requestSeq) {
          loading.value = false;
          emit("loading-change", false);
        }
      }
    };
    watch(searchInput, (val) => {
      if (searchTimer) clearTimeout(searchTimer);
      const trimmed = val.trim();
      if (trimmed === debouncedQ.value) return;
      searchTimer = setTimeout(() => {
        debouncedQ.value = trimmed;
        page.value = 1;
        void fetchDevices();
      }, 260);
    });
    watch(
      () => [props.pkg, props.source, props.activity, props.platform, props.version],
      () => {
        if (props.source === "authorized" && sort.value === "activeDays30d") {
          sort.value = "lastActive";
        }
        page.value = 1;
        void fetchDevices();
      }
    );
    watch(() => props.refreshToken, () => {
      void fetchDevices();
    });
    const switchSource = (next) => {
      if (props.source === next) return;
      status.value = "all";
      emit("update:platform", "");
      emit("update:version", "");
      emit("update:source", next);
    };
    const selectActivity = (next) => {
      if (props.activity === next) return;
      emit("update:activity", next);
    };
    const selectStatus = (next) => {
      if (status.value === next) return;
      status.value = next;
      page.value = 1;
      void fetchDevices();
    };
    const onPlatformChange = (val) => {
      const str = String(val || "all");
      emit("update:platform", str === "all" ? "" : str);
    };
    const onVersionChange = (val) => {
      const str = String(val || "all");
      emit("update:version", str === "all" ? "" : str);
    };
    const onSortChange = (val) => {
      sort.value = String(val || "lastActive");
      page.value = 1;
      void fetchDevices();
    };
    const onPageSizeChange = (val) => {
      const next = Number(val) || 25;
      if (pageSize.value === next) return;
      pageSize.value = next;
      page.value = 1;
      void fetchDevices();
    };
    const goPage = (next) => {
      page.value = next;
      void fetchDevices();
    };
    const hasExtraFilters = computed(
      () => Boolean(
        props.activity !== "all" || props.platform || props.source === "telemetry" && props.version || props.source === "authorized" && status.value !== "all" || searchInput.value.trim()
      )
    );
    const clearFilters = () => {
      if (searchTimer) clearTimeout(searchTimer);
      const propsWillChange = props.activity !== "all" || Boolean(props.platform) || props.source === "telemetry" && Boolean(props.version);
      debouncedQ.value = "";
      searchInput.value = "";
      status.value = "all";
      sort.value = "lastActive";
      page.value = 1;
      if (props.activity !== "all") emit("update:activity", "all");
      if (props.platform) emit("update:platform", "");
      if (props.version) emit("update:version", "");
      if (!propsWillChange) {
        void fetchDevices();
      }
    };
    const activityPills = computed(() => {
      var _a, _b, _c, _d, _e;
      return [
        { value: "all", label: "\u5168\u90E8", count: (_a = response.value) == null ? void 0 : _a.counts.all },
        { value: "dau", label: "\u65E5\u6D3B (\u4ECA\u65E5)", count: (_b = response.value) == null ? void 0 : _b.counts.dau },
        { value: "wau", label: "\u5468\u6D3B (7\u65E5)", count: (_c = response.value) == null ? void 0 : _c.counts.wau },
        { value: "mau", label: "\u6708\u6D3B (30\u65E5)", count: (_d = response.value) == null ? void 0 : _d.counts.mau },
        { value: "dormant", label: "\u6C89\u9ED8 (>30\u5929)", count: (_e = response.value) == null ? void 0 : _e.counts.dormant }
      ];
    });
    const statusPills = computed(() => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      return [
        { value: "all", label: "\u5168\u90E8\u72B6\u6001", count: (_b = (_a = response.value) == null ? void 0 : _a.statusCounts) == null ? void 0 : _b.all },
        { value: "valid", label: "\u6709\u6548", count: (_d = (_c = response.value) == null ? void 0 : _c.statusCounts) == null ? void 0 : _d.valid },
        { value: "expired", label: "\u5DF2\u8FC7\u671F", count: (_f = (_e = response.value) == null ? void 0 : _e.statusCounts) == null ? void 0 : _f.expired },
        { value: "revoked", label: "\u5DF2\u540A\u9500", count: (_h = (_g = response.value) == null ? void 0 : _g.statusCounts) == null ? void 0 : _h.revoked }
      ];
    });
    const platformOptions = computed(() => {
      var _a;
      const list = ((_a = response.value) == null ? void 0 : _a.filterOptions.platforms) || [];
      const merged = props.platform && !list.includes(props.platform) ? [props.platform, ...list] : list;
      return [
        { label: "\u5168\u90E8\u5E73\u53F0", value: "all" },
        ...merged.map((p) => ({ label: p, value: p }))
      ];
    });
    const versionOptions = computed(() => {
      var _a;
      const list = ((_a = response.value) == null ? void 0 : _a.filterOptions.versions) || [];
      const merged = props.version && !list.includes(props.version) ? [props.version, ...list] : list;
      return [
        { label: "\u5168\u90E8\u7248\u672C", value: "all" },
        ...merged.map((v) => ({ label: `v${v}`, value: v }))
      ];
    });
    const sortOptions = computed(() => {
      const base = [
        { label: "\u6309\u6700\u8FD1\u6D3B\u8DC3\u6392\u5E8F", value: "lastActive" },
        { label: props.source === "telemetry" ? "\u6309\u9996\u6B21\u5B89\u88C5\u6392\u5E8F" : "\u6309\u6388\u6743\u65F6\u95F4\u6392\u5E8F", value: "firstSeen" }
      ];
      if (props.source === "telemetry") {
        base.push({ label: "\u6309\u8FD1 30 \u5929\u6D3B\u8DC3\u5929\u6570", value: "activeDays30d" });
      }
      return base;
    });
    const pageSizeOptions = [
      { label: "25 \u6761/\u9875", value: "25" },
      { label: "50 \u6761/\u9875", value: "50" },
      { label: "100 \u6761/\u9875", value: "100" }
    ];
    const telemetryItems = computed(
      () => {
        var _a;
        return (((_a = response.value) == null ? void 0 : _a.items) || []).filter((item) => item.source === "telemetry");
      }
    );
    const authorizedItems = computed(
      () => {
        var _a;
        return (((_a = response.value) == null ? void 0 : _a.items) || []).filter((item) => item.source === "authorized");
      }
    );
    const pageStart = computed(() => {
      if (!response.value || !response.value.total) return 0;
      return (response.value.page - 1) * response.value.pageSize + 1;
    });
    const pageEnd = computed(() => {
      if (!response.value || !response.value.total) return 0;
      return Math.min(response.value.total, response.value.page * response.value.pageSize);
    });
    const tierBadge = (tier) => {
      if (tier === "dau") return { label: "\u65E5\u6D3B", color: "success" };
      if (tier === "wau") return { label: "\u5468\u6D3B", color: "info" };
      if (tier === "mau") return { label: "\u6708\u6D3B", color: "primary" };
      if (tier === "inactive") return { label: "\u975E\u6709\u6548", color: "neutral" };
      return { label: "\u6C89\u9ED8", color: "neutral" };
    };
    const copyInstallId = async (id) => {
      try {
        await (void 0).clipboard.writeText(id);
        copiedId.value = id;
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copiedId.value = "";
        }, 1500);
      } catch {
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UAlert = _sfc_main$z;
      const _component_UCard = _sfc_main$q;
      const _component_UIcon = _sfc_main$10;
      const _component_UInput = _sfc_main$D;
      const _component_USelect = _sfc_main$u;
      const _component_UButton = _sfc_main$X;
      const _component_UBadge = _sfc_main$R;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}>`);
      if (errorMsg.value) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          variant: "subtle",
          title: "\u52A0\u8F7D\u8BBE\u5907\u660E\u7EC6\u5931\u8D25",
          description: errorMsg.value
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UCard, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="space-y-4 pb-4 border-b border-gray-100 dark:border-gray-800"${_scopeId}><div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3"${_scopeId}><div class="inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 bg-gray-50 dark:bg-gray-900 text-xs self-start"${_scopeId}><button type="button" class="${ssrRenderClass([
              __props.source === "telemetry" ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200",
              "px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5"
            ])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:devices",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>\u5B89\u88C5\u8BBE\u5907\uFF08\u5168\u91CF\u9065\u6D4B\uFF09</span></button><button type="button" class="${ssrRenderClass([
              __props.source === "authorized" ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200",
              "px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5"
            ])}"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:key",
              class: "w-3.5 h-3.5"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>\u6388\u6743\u8BBE\u5907\uFF08\u8D26\u53F7\u4EE4\u724C\uFF09</span></button></div><div class="text-xs text-gray-500 dark:text-gray-400"${_scopeId}>`);
            if (__props.source === "telemetry") {
              _push2(`<!--[--> \u8986\u76D6\u672A\u767B\u5F55\u4E0E\u5DF2\u767B\u5F55\u5168\u91CF\u53BB\u91CD\u5B89\u88C5\uFF0C\u81EA\u52A8\u5173\u8054\u5DF2\u7ED1\u5B9A\u8D26\u53F7 <!--]-->`);
            } else {
              _push2(`<!--[--> \u4EC5\u542B\u5B8C\u6210\u300C\u4E00\u952E\u6388\u6743\u300D\u7684\u8BBE\u5907\u4EE4\u724C\uFF0C\u65E5\u6D3B/\u5468\u6D3B/\u6708\u6D3B\u4EC5\u8BA1\u6709\u6548\u4EE4\u724C <!--]-->`);
            }
            _push2(`</div></div><div class="flex flex-wrap items-center gap-2"${_scopeId}><!--[-->`);
            ssrRenderList(activityPills.value, (pill) => {
              _push2(`<button type="button" class="${ssrRenderClass([
                __props.activity === pill.value ? "bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800" : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700",
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors"
              ])}"${_scopeId}><span${_scopeId}>${ssrInterpolate(pill.label)}</span><span class="${ssrRenderClass([
                __props.activity === pill.value ? "bg-blue-100 dark:bg-blue-900/70 text-blue-700 dark:text-blue-200" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300",
                "px-1.5 py-0.5 rounded-full text-[10px] font-mono tabular-nums"
              ])}"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(pill.count))}</span></button>`);
            });
            _push2(`<!--]-->`);
            if (__props.source === "authorized" && ((_a = response.value) == null ? void 0 : _a.statusCounts)) {
              _push2(`<!--[--><span class="w-px h-4 bg-gray-200 dark:bg-gray-700 mx-1"${_scopeId}></span><!--[-->`);
              ssrRenderList(statusPills.value, (opt) => {
                _push2(`<button type="button" class="${ssrRenderClass([
                  status.value === opt.value ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white font-medium" : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700",
                  "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border transition-colors"
                ])}"${_scopeId}><span${_scopeId}>${ssrInterpolate(opt.label)}</span><span class="font-mono text-[10px] tabular-nums opacity-80"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(opt.count))}</span></button>`);
              });
              _push2(`<!--]--><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="flex flex-wrap items-center gap-2.5"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: searchInput.value,
              "onUpdate:modelValue": ($event) => searchInput.value = $event,
              icon: "ph:magnifying-glass",
              placeholder: __props.source === "telemetry" ? "\u641C\u7D22\u7528\u6237\u6635\u79F0\u3001\u90AE\u7BB1\u3001ID \u6216 installId\u2026" : "\u641C\u7D22\u7528\u6237\u6635\u79F0\u3001\u90AE\u7BB1\u3001\u7528\u6237 ID \u6216\u5E73\u53F0\u2026",
              size: "sm",
              class: "w-full sm:w-72"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_USelect, {
              "model-value": __props.platform || "all",
              items: platformOptions.value,
              size: "sm",
              class: "w-40",
              "onUpdate:modelValue": onPlatformChange
            }, null, _parent2, _scopeId));
            if (__props.source === "telemetry") {
              _push2(ssrRenderComponent(_component_USelect, {
                "model-value": __props.version || "all",
                items: versionOptions.value,
                size: "sm",
                class: "w-36",
                "onUpdate:modelValue": onVersionChange
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_component_USelect, {
              "model-value": sort.value,
              items: sortOptions.value,
              size: "sm",
              class: "w-40",
              "onUpdate:modelValue": onSortChange
            }, null, _parent2, _scopeId));
            if (hasExtraFilters.value) {
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "xs",
                icon: "ph:x",
                onClick: clearFilters
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u6E05\u7A7A\u7B5B\u9009 `);
                  } else {
                    return [
                      createTextVNode(" \u6E05\u7A7A\u7B5B\u9009 ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            if (response.value && !response.value.available) {
              _push2(`<div class="py-12 text-center text-sm text-amber-600 dark:text-amber-400"${_scopeId}> \u9065\u6D4B\u8868\u6682\u4E0D\u53EF\u7528${ssrInterpolate(response.value.reason ? `\uFF1A${response.value.reason}` : "")}\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u6388\u6743\u8BBE\u5907\u300D\u89C6\u56FE\u3002 </div>`);
            } else {
              _push2(`<!--[-->`);
              if (loading.value && !response.value) {
                _push2(`<div class="py-14 text-center text-xs text-gray-400"${_scopeId}> \u52A0\u8F7D\u8BBE\u5907\u660E\u7EC6\u4E2D\u2026 </div>`);
              } else if (response.value && response.value.items.length) {
                _push2(`<div class="${ssrRenderClass([{ "opacity-60": loading.value }, "overflow-x-auto pt-2"])}"${_scopeId}>`);
                if (__props.source === "telemetry") {
                  _push2(`<table class="w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><thead class="bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium"${_scopeId}><tr${_scopeId}><th class="px-3 py-2.5"${_scopeId}>\u8BBE\u5907 / \u5173\u8054\u7528\u6237</th><th class="px-3 py-2.5"${_scopeId}>\u7AEF / \u5E73\u53F0</th><th class="px-3 py-2.5"${_scopeId}>\u5F53\u524D\u7248\u672C</th><th class="px-3 py-2.5"${_scopeId}>\u6D3B\u8DC3\u5206\u5C42</th><th class="px-3 py-2.5 text-right"${_scopeId}>\u8FD1 30 \u5929\u6D3B\u8DC3</th><th class="px-3 py-2.5"${_scopeId}>\u6700\u8FD1\u6D3B\u8DC3</th><th class="px-3 py-2.5"${_scopeId}>\u9996\u6B21\u5B89\u88C5</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
                  ssrRenderList(telemetryItems.value, (row) => {
                    _push2(`<tr class="hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"${_scopeId}><td class="px-3 py-2.5"${_scopeId}>`);
                    if (row.userId) {
                      _push2(`<!--[--><div class="flex items-center gap-1.5"${_scopeId}><span class="font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(row.nickname || row.email || `\u7528\u6237 #${row.userId}`)}</span>`);
                      _push2(ssrRenderComponent(_component_UBadge, {
                        color: "info",
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                          if (_push3) {
                            _push3(`\u5DF2\u767B\u5F55`);
                          } else {
                            return [
                              createTextVNode("\u5DF2\u767B\u5F55")
                            ];
                          }
                        }),
                        _: 2
                      }, _parent2, _scopeId));
                      _push2(`</div><div class="mt-0.5 flex items-center gap-1.5 text-[11px] text-gray-400"${_scopeId}>`);
                      if (row.email) {
                        _push2(`<span${_scopeId}>${ssrInterpolate(row.email)} \xB7</span>`);
                      } else {
                        _push2(`<!---->`);
                      }
                      _push2(`<span class="font-mono"${ssrRenderAttr("title", row.installId)}${_scopeId}>${ssrInterpolate(unref(formatShortInstallId)(row.installId))}</span><button type="button" class="text-gray-400 hover:text-blue-500 transition-colors"${ssrRenderAttr("title", copiedId.value === row.installId ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5B8C\u6574 installId")}${_scopeId}>`);
                      _push2(ssrRenderComponent(_component_UIcon, {
                        name: copiedId.value === row.installId ? "ph:check" : "ph:copy",
                        class: "w-3 h-3"
                      }, null, _parent2, _scopeId));
                      _push2(`</button></div><!--]-->`);
                    } else {
                      _push2(`<!--[--><div class="flex items-center gap-1.5"${_scopeId}><span class="font-mono text-gray-700 dark:text-gray-200"${ssrRenderAttr("title", row.installId)}${_scopeId}>${ssrInterpolate(unref(formatShortInstallId)(row.installId))}</span>`);
                      _push2(ssrRenderComponent(_component_UBadge, {
                        color: "neutral",
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                          if (_push3) {
                            _push3(`\u533F\u540D`);
                          } else {
                            return [
                              createTextVNode("\u533F\u540D")
                            ];
                          }
                        }),
                        _: 2
                      }, _parent2, _scopeId));
                      _push2(`<button type="button" class="text-gray-400 hover:text-blue-500 transition-colors"${ssrRenderAttr("title", copiedId.value === row.installId ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5B8C\u6574 installId")}${_scopeId}>`);
                      _push2(ssrRenderComponent(_component_UIcon, {
                        name: copiedId.value === row.installId ? "ph:check" : "ph:copy",
                        class: "w-3 h-3"
                      }, null, _parent2, _scopeId));
                      _push2(`</button></div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>\u672A\u7ED1\u5B9A\u8D26\u53F7</div><!--]-->`);
                    }
                    _push2(`</td><td class="px-3 py-2.5 text-gray-600 dark:text-gray-300"${_scopeId}>${ssrInterpolate(unref(formatClientPackageLabel)(row.package))} / <span class="font-mono"${_scopeId}>${ssrInterpolate(row.platform)}</span></td><td class="px-3 py-2.5 font-mono text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(row.version || "\u2014")}</td><td class="px-3 py-2.5"${_scopeId}>`);
                    _push2(ssrRenderComponent(_component_UBadge, {
                      color: tierBadge(row.activityTier).color,
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(tierBadge(row.activityTier).label)}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(tierBadge(row.activityTier).label), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                    _push2(`</td><td class="px-3 py-2.5 text-right tabular-nums text-gray-700 dark:text-gray-200"${_scopeId}><span${_scopeId}>${ssrInterpolate(row.activeDays30d)} \u5929</span><span class="text-gray-400"${_scopeId}> \xB7 ${ssrInterpolate(unref(formatClientNumber)(row.eventCount))} \u6B21</span></td><td class="px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatClientDateTime)(row.lastSeenAt))}</td><td class="px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatClientDateTime)(row.firstSeenAt))}</td></tr>`);
                  });
                  _push2(`<!--]--></tbody></table>`);
                } else {
                  _push2(`<table class="w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><thead class="bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium"${_scopeId}><tr${_scopeId}><th class="px-3 py-2.5"${_scopeId}>\u7528\u6237</th><th class="px-3 py-2.5"${_scopeId}>\u7AEF / \u5E73\u53F0</th><th class="px-3 py-2.5"${_scopeId}>\u6D3B\u8DC3\u5206\u5C42</th><th class="px-3 py-2.5"${_scopeId}>\u6700\u8FD1\u6821\u9A8C</th><th class="px-3 py-2.5"${_scopeId}>\u6388\u6743\u65F6\u95F4</th><th class="px-3 py-2.5"${_scopeId}>\u5230\u671F\u65F6\u95F4</th><th class="px-3 py-2.5 text-right"${_scopeId}>\u4EE4\u724C\u72B6\u6001</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
                  ssrRenderList(authorizedItems.value, (device, idx) => {
                    _push2(`<tr class="hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"${_scopeId}><td class="px-3 py-2.5"${_scopeId}><div class="font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(device.nickname || device.email || `\u7528\u6237 #${device.userId}`)}</div>`);
                    if (device.nickname && device.email) {
                      _push2(`<div class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(device.email)}</div>`);
                    } else {
                      _push2(`<!---->`);
                    }
                    _push2(`</td><td class="px-3 py-2.5 text-gray-600 dark:text-gray-300"${_scopeId}>${ssrInterpolate(unref(formatClientPackageLabel)(device.package))} / <span class="font-mono"${_scopeId}>${ssrInterpolate(device.platform)}</span></td><td class="px-3 py-2.5"${_scopeId}>`);
                    _push2(ssrRenderComponent(_component_UBadge, {
                      color: tierBadge(device.activityTier).color,
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(tierBadge(device.activityTier).label)}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(tierBadge(device.activityTier).label), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                    _push2(`</td><td class="px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatClientDateTime)(device.lastUsedAt))}</td><td class="px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatClientDateTime)(device.createdAt))}</td><td class="px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatClientDateTime)(device.expiresAt))}</td><td class="px-3 py-2.5 text-right"${_scopeId}>`);
                    _push2(ssrRenderComponent(_component_UBadge, {
                      color: device.revoked ? "error" : device.expired ? "warning" : "success",
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(device.revoked ? "\u5DF2\u540A\u9500" : device.expired ? "\u5DF2\u8FC7\u671F" : "\u6709\u6548")}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(device.revoked ? "\u5DF2\u540A\u9500" : device.expired ? "\u5DF2\u8FC7\u671F" : "\u6709\u6548"), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                    _push2(`</td></tr>`);
                  });
                  _push2(`<!--]--></tbody></table>`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<div class="py-12 text-center text-sm text-gray-400"${_scopeId}> \u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5339\u914D\u8BBE\u5907 </div>`);
              }
              if (response.value && response.value.total > 0) {
                _push2(`<div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-500"${_scopeId}><div class="tabular-nums"${_scopeId}> \u7B2C ${ssrInterpolate(pageStart.value)}\u2013${ssrInterpolate(pageEnd.value)} \u6761\uFF0C\u5171 ${ssrInterpolate(unref(formatClientNumber)(response.value.total))} \u6761 `);
                if (response.value.truncated) {
                  _push2(`<span class="text-amber-500"${_scopeId}>\xB7 \u5DF2\u8FBE\u626B\u63CF\u4E0A\u9650</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="flex items-center gap-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_USelect, {
                  "model-value": String(pageSize.value),
                  items: pageSizeOptions,
                  size: "xs",
                  class: "w-24",
                  "onUpdate:modelValue": onPageSizeChange
                }, null, _parent2, _scopeId));
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  size: "xs",
                  icon: "ph:caret-left",
                  disabled: page.value <= 1 || loading.value,
                  onClick: ($event) => goPage(page.value - 1)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u4E0A\u4E00\u9875 `);
                    } else {
                      return [
                        createTextVNode(" \u4E0A\u4E00\u9875 ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`<span class="px-2 tabular-nums text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(response.value.page)} / ${ssrInterpolate(response.value.totalPages)}</span>`);
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  size: "xs",
                  "trailing-icon": "ph:caret-right",
                  disabled: page.value >= response.value.totalPages || loading.value,
                  onClick: ($event) => goPage(page.value + 1)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u4E0B\u4E00\u9875 `);
                    } else {
                      return [
                        createTextVNode(" \u4E0B\u4E00\u9875 ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<!--]-->`);
            }
          } else {
            return [
              createVNode("div", { class: "space-y-4 pb-4 border-b border-gray-100 dark:border-gray-800" }, [
                createVNode("div", { class: "flex flex-col lg:flex-row lg:items-center justify-between gap-3" }, [
                  createVNode("div", { class: "inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 bg-gray-50 dark:bg-gray-900 text-xs self-start" }, [
                    createVNode("button", {
                      type: "button",
                      class: [
                        "px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5",
                        __props.source === "telemetry" ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                      ],
                      onClick: ($event) => switchSource("telemetry")
                    }, [
                      createVNode(_component_UIcon, {
                        name: "ph:devices",
                        class: "w-3.5 h-3.5"
                      }),
                      createVNode("span", null, "\u5B89\u88C5\u8BBE\u5907\uFF08\u5168\u91CF\u9065\u6D4B\uFF09")
                    ], 10, ["onClick"]),
                    createVNode("button", {
                      type: "button",
                      class: [
                        "px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5",
                        __props.source === "authorized" ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                      ],
                      onClick: ($event) => switchSource("authorized")
                    }, [
                      createVNode(_component_UIcon, {
                        name: "ph:key",
                        class: "w-3.5 h-3.5"
                      }),
                      createVNode("span", null, "\u6388\u6743\u8BBE\u5907\uFF08\u8D26\u53F7\u4EE4\u724C\uFF09")
                    ], 10, ["onClick"])
                  ]),
                  createVNode("div", { class: "text-xs text-gray-500 dark:text-gray-400" }, [
                    __props.source === "telemetry" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                      createTextVNode(" \u8986\u76D6\u672A\u767B\u5F55\u4E0E\u5DF2\u767B\u5F55\u5168\u91CF\u53BB\u91CD\u5B89\u88C5\uFF0C\u81EA\u52A8\u5173\u8054\u5DF2\u7ED1\u5B9A\u8D26\u53F7 ")
                    ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                      createTextVNode(" \u4EC5\u542B\u5B8C\u6210\u300C\u4E00\u952E\u6388\u6743\u300D\u7684\u8BBE\u5907\u4EE4\u724C\uFF0C\u65E5\u6D3B/\u5468\u6D3B/\u6708\u6D3B\u4EC5\u8BA1\u6709\u6548\u4EE4\u724C ")
                    ], 64))
                  ])
                ]),
                createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(activityPills.value, (pill) => {
                    return openBlock(), createBlock("button", {
                      key: pill.value,
                      type: "button",
                      class: [
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                        __props.activity === pill.value ? "bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800" : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
                      ],
                      onClick: ($event) => selectActivity(pill.value)
                    }, [
                      createVNode("span", null, toDisplayString(pill.label), 1),
                      createVNode("span", {
                        class: [
                          "px-1.5 py-0.5 rounded-full text-[10px] font-mono tabular-nums",
                          __props.activity === pill.value ? "bg-blue-100 dark:bg-blue-900/70 text-blue-700 dark:text-blue-200" : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
                        ]
                      }, toDisplayString(unref(formatClientNumber)(pill.count)), 3)
                    ], 10, ["onClick"]);
                  }), 128)),
                  __props.source === "authorized" && ((_b = response.value) == null ? void 0 : _b.statusCounts) ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    createVNode("span", { class: "w-px h-4 bg-gray-200 dark:bg-gray-700 mx-1" }),
                    (openBlock(true), createBlock(Fragment, null, renderList(statusPills.value, (opt) => {
                      return openBlock(), createBlock("button", {
                        key: opt.value,
                        type: "button",
                        class: [
                          "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs border transition-colors",
                          status.value === opt.value ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white font-medium" : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"
                        ],
                        onClick: ($event) => selectStatus(opt.value)
                      }, [
                        createVNode("span", null, toDisplayString(opt.label), 1),
                        createVNode("span", { class: "font-mono text-[10px] tabular-nums opacity-80" }, toDisplayString(unref(formatClientNumber)(opt.count)), 1)
                      ], 10, ["onClick"]);
                    }), 128))
                  ], 64)) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "flex flex-wrap items-center gap-2.5" }, [
                  createVNode(_component_UInput, {
                    modelValue: searchInput.value,
                    "onUpdate:modelValue": ($event) => searchInput.value = $event,
                    icon: "ph:magnifying-glass",
                    placeholder: __props.source === "telemetry" ? "\u641C\u7D22\u7528\u6237\u6635\u79F0\u3001\u90AE\u7BB1\u3001ID \u6216 installId\u2026" : "\u641C\u7D22\u7528\u6237\u6635\u79F0\u3001\u90AE\u7BB1\u3001\u7528\u6237 ID \u6216\u5E73\u53F0\u2026",
                    size: "sm",
                    class: "w-full sm:w-72"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                  createVNode(_component_USelect, {
                    "model-value": __props.platform || "all",
                    items: platformOptions.value,
                    size: "sm",
                    class: "w-40",
                    "onUpdate:modelValue": onPlatformChange
                  }, null, 8, ["model-value", "items"]),
                  __props.source === "telemetry" ? (openBlock(), createBlock(_component_USelect, {
                    key: 0,
                    "model-value": __props.version || "all",
                    items: versionOptions.value,
                    size: "sm",
                    class: "w-36",
                    "onUpdate:modelValue": onVersionChange
                  }, null, 8, ["model-value", "items"])) : createCommentVNode("", true),
                  createVNode(_component_USelect, {
                    "model-value": sort.value,
                    items: sortOptions.value,
                    size: "sm",
                    class: "w-40",
                    "onUpdate:modelValue": onSortChange
                  }, null, 8, ["model-value", "items"]),
                  hasExtraFilters.value ? (openBlock(), createBlock(_component_UButton, {
                    key: 1,
                    color: "neutral",
                    variant: "ghost",
                    size: "xs",
                    icon: "ph:x",
                    onClick: clearFilters
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u6E05\u7A7A\u7B5B\u9009 ")
                    ]),
                    _: 1
                  })) : createCommentVNode("", true)
                ])
              ]),
              response.value && !response.value.available ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-12 text-center text-sm text-amber-600 dark:text-amber-400"
              }, " \u9065\u6D4B\u8868\u6682\u4E0D\u53EF\u7528" + toDisplayString(response.value.reason ? `\uFF1A${response.value.reason}` : "") + "\uFF0C\u8BF7\u5207\u6362\u5230\u300C\u6388\u6743\u8BBE\u5907\u300D\u89C6\u56FE\u3002 ", 1)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                loading.value && !response.value ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "py-14 text-center text-xs text-gray-400"
                }, " \u52A0\u8F7D\u8BBE\u5907\u660E\u7EC6\u4E2D\u2026 ")) : response.value && response.value.items.length ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: ["overflow-x-auto pt-2", { "opacity-60": loading.value }]
                }, [
                  __props.source === "telemetry" ? (openBlock(), createBlock("table", {
                    key: 0,
                    class: "w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"
                  }, [
                    createVNode("thead", { class: "bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium" }, [
                      createVNode("tr", null, [
                        createVNode("th", { class: "px-3 py-2.5" }, "\u8BBE\u5907 / \u5173\u8054\u7528\u6237"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u7AEF / \u5E73\u53F0"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u5F53\u524D\u7248\u672C"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u6D3B\u8DC3\u5206\u5C42"),
                        createVNode("th", { class: "px-3 py-2.5 text-right" }, "\u8FD1 30 \u5929\u6D3B\u8DC3"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u6700\u8FD1\u6D3B\u8DC3"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u9996\u6B21\u5B89\u88C5")
                      ])
                    ]),
                    createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(telemetryItems.value, (row) => {
                        return openBlock(), createBlock("tr", {
                          key: row.installId,
                          class: "hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"
                        }, [
                          createVNode("td", { class: "px-3 py-2.5" }, [
                            row.userId ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                              createVNode("div", { class: "flex items-center gap-1.5" }, [
                                createVNode("span", { class: "font-medium text-gray-900 dark:text-white" }, toDisplayString(row.nickname || row.email || `\u7528\u6237 #${row.userId}`), 1),
                                createVNode(_component_UBadge, {
                                  color: "info",
                                  variant: "subtle",
                                  size: "xs"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("\u5DF2\u767B\u5F55")
                                  ]),
                                  _: 1
                                })
                              ]),
                              createVNode("div", { class: "mt-0.5 flex items-center gap-1.5 text-[11px] text-gray-400" }, [
                                row.email ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(row.email) + " \xB7", 1)) : createCommentVNode("", true),
                                createVNode("span", {
                                  class: "font-mono",
                                  title: row.installId
                                }, toDisplayString(unref(formatShortInstallId)(row.installId)), 9, ["title"]),
                                createVNode("button", {
                                  type: "button",
                                  class: "text-gray-400 hover:text-blue-500 transition-colors",
                                  title: copiedId.value === row.installId ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5B8C\u6574 installId",
                                  onClick: ($event) => copyInstallId(row.installId)
                                }, [
                                  createVNode(_component_UIcon, {
                                    name: copiedId.value === row.installId ? "ph:check" : "ph:copy",
                                    class: "w-3 h-3"
                                  }, null, 8, ["name"])
                                ], 8, ["title", "onClick"])
                              ])
                            ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                              createVNode("div", { class: "flex items-center gap-1.5" }, [
                                createVNode("span", {
                                  class: "font-mono text-gray-700 dark:text-gray-200",
                                  title: row.installId
                                }, toDisplayString(unref(formatShortInstallId)(row.installId)), 9, ["title"]),
                                createVNode(_component_UBadge, {
                                  color: "neutral",
                                  variant: "subtle",
                                  size: "xs"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode("\u533F\u540D")
                                  ]),
                                  _: 1
                                }),
                                createVNode("button", {
                                  type: "button",
                                  class: "text-gray-400 hover:text-blue-500 transition-colors",
                                  title: copiedId.value === row.installId ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5B8C\u6574 installId",
                                  onClick: ($event) => copyInstallId(row.installId)
                                }, [
                                  createVNode(_component_UIcon, {
                                    name: copiedId.value === row.installId ? "ph:check" : "ph:copy",
                                    class: "w-3 h-3"
                                  }, null, 8, ["name"])
                                ], 8, ["title", "onClick"])
                              ]),
                              createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, "\u672A\u7ED1\u5B9A\u8D26\u53F7")
                            ], 64))
                          ]),
                          createVNode("td", { class: "px-3 py-2.5 text-gray-600 dark:text-gray-300" }, [
                            createTextVNode(toDisplayString(unref(formatClientPackageLabel)(row.package)) + " / ", 1),
                            createVNode("span", { class: "font-mono" }, toDisplayString(row.platform), 1)
                          ]),
                          createVNode("td", { class: "px-3 py-2.5 font-mono text-gray-900 dark:text-white" }, toDisplayString(row.version || "\u2014"), 1),
                          createVNode("td", { class: "px-3 py-2.5" }, [
                            createVNode(_component_UBadge, {
                              color: tierBadge(row.activityTier).color,
                              variant: "subtle",
                              size: "xs"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(tierBadge(row.activityTier).label), 1)
                              ]),
                              _: 2
                            }, 1032, ["color"])
                          ]),
                          createVNode("td", { class: "px-3 py-2.5 text-right tabular-nums text-gray-700 dark:text-gray-200" }, [
                            createVNode("span", null, toDisplayString(row.activeDays30d) + " \u5929", 1),
                            createVNode("span", { class: "text-gray-400" }, " \xB7 " + toDisplayString(unref(formatClientNumber)(row.eventCount)) + " \u6B21", 1)
                          ]),
                          createVNode("td", { class: "px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums" }, toDisplayString(unref(formatClientDateTime)(row.lastSeenAt)), 1),
                          createVNode("td", { class: "px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums" }, toDisplayString(unref(formatClientDateTime)(row.firstSeenAt)), 1)
                        ]);
                      }), 128))
                    ])
                  ])) : (openBlock(), createBlock("table", {
                    key: 1,
                    class: "w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"
                  }, [
                    createVNode("thead", { class: "bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium" }, [
                      createVNode("tr", null, [
                        createVNode("th", { class: "px-3 py-2.5" }, "\u7528\u6237"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u7AEF / \u5E73\u53F0"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u6D3B\u8DC3\u5206\u5C42"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u6700\u8FD1\u6821\u9A8C"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u6388\u6743\u65F6\u95F4"),
                        createVNode("th", { class: "px-3 py-2.5" }, "\u5230\u671F\u65F6\u95F4"),
                        createVNode("th", { class: "px-3 py-2.5 text-right" }, "\u4EE4\u724C\u72B6\u6001")
                      ])
                    ]),
                    createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(authorizedItems.value, (device, idx) => {
                        return openBlock(), createBlock("tr", {
                          key: `${device.userId}-${device.package}-${device.platform}-${device.createdAt || idx}`,
                          class: "hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"
                        }, [
                          createVNode("td", { class: "px-3 py-2.5" }, [
                            createVNode("div", { class: "font-medium text-gray-900 dark:text-white" }, toDisplayString(device.nickname || device.email || `\u7528\u6237 #${device.userId}`), 1),
                            device.nickname && device.email ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "text-[11px] text-gray-400"
                            }, toDisplayString(device.email), 1)) : createCommentVNode("", true)
                          ]),
                          createVNode("td", { class: "px-3 py-2.5 text-gray-600 dark:text-gray-300" }, [
                            createTextVNode(toDisplayString(unref(formatClientPackageLabel)(device.package)) + " / ", 1),
                            createVNode("span", { class: "font-mono" }, toDisplayString(device.platform), 1)
                          ]),
                          createVNode("td", { class: "px-3 py-2.5" }, [
                            createVNode(_component_UBadge, {
                              color: tierBadge(device.activityTier).color,
                              variant: "subtle",
                              size: "xs"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(tierBadge(device.activityTier).label), 1)
                              ]),
                              _: 2
                            }, 1032, ["color"])
                          ]),
                          createVNode("td", { class: "px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums" }, toDisplayString(unref(formatClientDateTime)(device.lastUsedAt)), 1),
                          createVNode("td", { class: "px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums" }, toDisplayString(unref(formatClientDateTime)(device.createdAt)), 1),
                          createVNode("td", { class: "px-3 py-2.5 text-gray-500 dark:text-gray-400 tabular-nums" }, toDisplayString(unref(formatClientDateTime)(device.expiresAt)), 1),
                          createVNode("td", { class: "px-3 py-2.5 text-right" }, [
                            createVNode(_component_UBadge, {
                              color: device.revoked ? "error" : device.expired ? "warning" : "success",
                              variant: "subtle",
                              size: "xs"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(device.revoked ? "\u5DF2\u540A\u9500" : device.expired ? "\u5DF2\u8FC7\u671F" : "\u6709\u6548"), 1)
                              ]),
                              _: 2
                            }, 1032, ["color"])
                          ])
                        ]);
                      }), 128))
                    ])
                  ]))
                ], 2)) : (openBlock(), createBlock("div", {
                  key: 2,
                  class: "py-12 text-center text-sm text-gray-400"
                }, " \u5F53\u524D\u7B5B\u9009\u6761\u4EF6\u4E0B\u6682\u65E0\u5339\u914D\u8BBE\u5907 ")),
                response.value && response.value.total > 0 ? (openBlock(), createBlock("div", {
                  key: 3,
                  class: "mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-500"
                }, [
                  createVNode("div", { class: "tabular-nums" }, [
                    createTextVNode(" \u7B2C " + toDisplayString(pageStart.value) + "\u2013" + toDisplayString(pageEnd.value) + " \u6761\uFF0C\u5171 " + toDisplayString(unref(formatClientNumber)(response.value.total)) + " \u6761 ", 1),
                    response.value.truncated ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "text-amber-500"
                    }, "\xB7 \u5DF2\u8FBE\u626B\u63CF\u4E0A\u9650")) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode(_component_USelect, {
                      "model-value": String(pageSize.value),
                      items: pageSizeOptions,
                      size: "xs",
                      class: "w-24",
                      "onUpdate:modelValue": onPageSizeChange
                    }, null, 8, ["model-value"]),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      icon: "ph:caret-left",
                      disabled: page.value <= 1 || loading.value,
                      onClick: ($event) => goPage(page.value - 1)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u4E0A\u4E00\u9875 ")
                      ]),
                      _: 1
                    }, 8, ["disabled", "onClick"]),
                    createVNode("span", { class: "px-2 tabular-nums text-gray-700 dark:text-gray-300" }, toDisplayString(response.value.page) + " / " + toDisplayString(response.value.totalPages), 1),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      "trailing-icon": "ph:caret-right",
                      disabled: page.value >= response.value.totalPages || loading.value,
                      onClick: ($event) => goPage(page.value + 1)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u4E0B\u4E00\u9875 ")
                      ]),
                      _: 1
                    }, 8, ["disabled", "onClick"])
                  ])
                ])) : createCommentVNode("", true)
              ], 64))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/components/HoxiClientsDevicesTab.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "HoxiClientsDistributionsTab",
  __ssrInlineRender: true,
  props: {
    data: {},
    days: {},
    loading: { type: Boolean }
  },
  emits: ["inspect-version", "inspect-platform"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const canInspectVersion = computed(() => {
      var _a;
      return ((_a = props.data) == null ? void 0 : _a.versions.source) === "telemetry";
    });
    const versionCountLabel = computed(
      () => canInspectVersion.value ? "\u6D3B\u8DC3\u5B89\u88C5" : "\u542F\u52A8\u6B21\u6570"
    );
    const versionSourceLabel = computed(
      () => canInspectVersion.value ? "\u6765\u6E90\uFF1A\u5BA2\u6237\u7AEF\u9065\u6D4B\uFF08\u53BB\u91CD\u5B89\u88C5\uFF09" : "\u6765\u6E90\uFF1A\u5347\u7EA7\u8BF7\u6C42 query \u53C2\u6570"
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UCard = _sfc_main$q;
      const _component_UBadge = _sfc_main$R;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-1 lg:grid-cols-2 gap-6" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between gap-2"${_scopeId}><div${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}> \u7248\u672C\u5206\u5E03\uFF08\u8FD1 ${ssrInterpolate(__props.days)} \u5929\uFF09 </div><div class="text-[11px] text-gray-400 mt-0.5"${_scopeId}>${ssrInterpolate(versionSourceLabel.value)}`);
            if (canInspectVersion.value) {
              _push2(`<!--[--> \xB7 \u70B9\u51FB\u7248\u672C\u884C\u53EF\u76F4\u63A5\u67E5\u770B\u5BF9\u5E94\u8BBE\u5907<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
            _push2(ssrRenderComponent(_component_UBadge, {
              color: "neutral",
              variant: "subtle",
              size: "xs",
              class: "font-mono tabular-nums"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  _push3(` \u5171 ${ssrInterpolate(unref(formatClientNumber)((_a = __props.data) == null ? void 0 : _a.versions.total))}`);
                } else {
                  return [
                    createTextVNode(" \u5171 " + toDisplayString(unref(formatClientNumber)((_b = __props.data) == null ? void 0 : _b.versions.total)), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, " \u7248\u672C\u5206\u5E03\uFF08\u8FD1 " + toDisplayString(__props.days) + " \u5929\uFF09 ", 1),
                  createVNode("div", { class: "text-[11px] text-gray-400 mt-0.5" }, [
                    createTextVNode(toDisplayString(versionSourceLabel.value), 1),
                    canInspectVersion.value ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                      createTextVNode(" \xB7 \u70B9\u51FB\u7248\u672C\u884C\u53EF\u76F4\u63A5\u67E5\u770B\u5BF9\u5E94\u8BBE\u5907")
                    ], 64)) : createCommentVNode("", true)
                  ])
                ]),
                createVNode(_component_UBadge, {
                  color: "neutral",
                  variant: "subtle",
                  size: "xs",
                  class: "font-mono tabular-nums"
                }, {
                  default: withCtx(() => {
                    var _a;
                    return [
                      createTextVNode(" \u5171 " + toDisplayString(unref(formatClientNumber)((_a = __props.data) == null ? void 0 : _a.versions.total)), 1)
                    ];
                  }),
                  _: 1
                })
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            if (__props.loading && !__props.data) {
              _push2(`<div class="py-12 text-center text-xs text-gray-400"${_scopeId}> \u52A0\u8F7D\u7248\u672C\u5206\u5E03\u4E2D\u2026 </div>`);
            } else if ((_a = __props.data) == null ? void 0 : _a.versions.rows.length) {
              _push2(`<div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><thead class="bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium"${_scopeId}><tr${_scopeId}><th class="px-3 py-2"${_scopeId}>\u7248\u672C</th><th class="px-3 py-2"${_scopeId}>\u7AEF</th><th class="px-3 py-2 w-32"${_scopeId}>\u5360\u6BD4</th><th class="px-3 py-2 text-right"${_scopeId}>${ssrInterpolate(versionCountLabel.value)}</th><th class="px-3 py-2 text-right"${_scopeId}>\u6700\u8FD1\u51FA\u73B0</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
              ssrRenderList(__props.data.versions.rows, (row) => {
                _push2(`<tr class="${ssrRenderClass([{ "cursor-pointer": canInspectVersion.value }, "hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors group"])}"${_scopeId}><td class="${ssrRenderClass([{ "group-hover:text-blue-600 dark:group-hover:text-blue-400": canInspectVersion.value }, "px-3 py-2 font-mono text-gray-900 dark:text-white"])}"${_scopeId}>${ssrInterpolate(row.version)}</td><td class="px-3 py-2 text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(unref(formatClientPackageLabel)(row.package))}</td><td class="px-3 py-2"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><div class="flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden"${_scopeId}><div class="h-full rounded-full bg-blue-500/75" style="${ssrRenderStyle({ width: `${Math.min(100, Math.max(2, row.sharePct))}%` })}"${_scopeId}></div></div><span class="w-10 text-right text-[11px] text-gray-500 tabular-nums"${_scopeId}>${ssrInterpolate(row.sharePct)}%</span></div></td><td class="px-3 py-2 text-right tabular-nums font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(row.count))}</td><td class="px-3 py-2 text-right text-gray-500 tabular-nums"${_scopeId}>${ssrInterpolate(row.lastSeen || "\u2014")}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<div class="py-12 text-center text-sm text-gray-400"${_scopeId}>\u6682\u65E0\u7248\u672C\u6570\u636E</div>`);
            }
          } else {
            return [
              __props.loading && !__props.data ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-12 text-center text-xs text-gray-400"
              }, " \u52A0\u8F7D\u7248\u672C\u5206\u5E03\u4E2D\u2026 ")) : ((_b = __props.data) == null ? void 0 : _b.versions.rows.length) ? (openBlock(), createBlock("div", {
                key: 1,
                class: "overflow-x-auto"
              }, [
                createVNode("table", { class: "w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800" }, [
                  createVNode("thead", { class: "bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium" }, [
                    createVNode("tr", null, [
                      createVNode("th", { class: "px-3 py-2" }, "\u7248\u672C"),
                      createVNode("th", { class: "px-3 py-2" }, "\u7AEF"),
                      createVNode("th", { class: "px-3 py-2 w-32" }, "\u5360\u6BD4"),
                      createVNode("th", { class: "px-3 py-2 text-right" }, toDisplayString(versionCountLabel.value), 1),
                      createVNode("th", { class: "px-3 py-2 text-right" }, "\u6700\u8FD1\u51FA\u73B0")
                    ])
                  ]),
                  createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.data.versions.rows, (row) => {
                      return openBlock(), createBlock("tr", {
                        key: `${row.package}-${row.version}`,
                        class: ["hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors group", { "cursor-pointer": canInspectVersion.value }],
                        onClick: ($event) => canInspectVersion.value && emit("inspect-version", { package: row.package, version: row.version })
                      }, [
                        createVNode("td", {
                          class: ["px-3 py-2 font-mono text-gray-900 dark:text-white", { "group-hover:text-blue-600 dark:group-hover:text-blue-400": canInspectVersion.value }]
                        }, toDisplayString(row.version), 3),
                        createVNode("td", { class: "px-3 py-2 text-gray-500 dark:text-gray-400" }, toDisplayString(unref(formatClientPackageLabel)(row.package)), 1),
                        createVNode("td", { class: "px-3 py-2" }, [
                          createVNode("div", { class: "flex items-center gap-2" }, [
                            createVNode("div", { class: "flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden" }, [
                              createVNode("div", {
                                class: "h-full rounded-full bg-blue-500/75",
                                style: { width: `${Math.min(100, Math.max(2, row.sharePct))}%` }
                              }, null, 4)
                            ]),
                            createVNode("span", { class: "w-10 text-right text-[11px] text-gray-500 tabular-nums" }, toDisplayString(row.sharePct) + "%", 1)
                          ])
                        ]),
                        createVNode("td", { class: "px-3 py-2 text-right tabular-nums font-medium text-gray-900 dark:text-white" }, toDisplayString(unref(formatClientNumber)(row.count)), 1),
                        createVNode("td", { class: "px-3 py-2 text-right text-gray-500 tabular-nums" }, toDisplayString(row.lastSeen || "\u2014"), 1)
                      ], 10, ["onClick"]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("div", {
                key: 2,
                class: "py-12 text-center text-sm text-gray-400"
              }, "\u6682\u65E0\u7248\u672C\u6570\u636E"))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="space-y-6">`);
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between gap-2"${_scopeId}><div${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}> \u5E73\u53F0\u4E0E\u67B6\u6784\u5206\u5E03\uFF08\u53BB\u91CD\u5B89\u88C5\uFF09 </div><div class="text-[11px] text-gray-400 mt-0.5"${_scopeId}> \u6765\u6E90\uFF1A\u5BA2\u6237\u7AEF\u9065\u6D4B os / arch \xB7 \u70B9\u51FB\u884C\u53EF\u4E0B\u94BB\u5230\u8BBE\u5907\u660E\u7EC6 </div></div>`);
            _push2(ssrRenderComponent(_component_UBadge, {
              color: "neutral",
              variant: "subtle",
              size: "xs",
              class: "font-mono tabular-nums"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                var _a, _b;
                if (_push3) {
                  _push3(` \u5171 ${ssrInterpolate(unref(formatClientNumber)((_a = __props.data) == null ? void 0 : _a.telemetryPlatforms.total))}`);
                } else {
                  return [
                    createTextVNode(" \u5171 " + toDisplayString(unref(formatClientNumber)((_b = __props.data) == null ? void 0 : _b.telemetryPlatforms.total)), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, " \u5E73\u53F0\u4E0E\u67B6\u6784\u5206\u5E03\uFF08\u53BB\u91CD\u5B89\u88C5\uFF09 "),
                  createVNode("div", { class: "text-[11px] text-gray-400 mt-0.5" }, " \u6765\u6E90\uFF1A\u5BA2\u6237\u7AEF\u9065\u6D4B os / arch \xB7 \u70B9\u51FB\u884C\u53EF\u4E0B\u94BB\u5230\u8BBE\u5907\u660E\u7EC6 ")
                ]),
                createVNode(_component_UBadge, {
                  color: "neutral",
                  variant: "subtle",
                  size: "xs",
                  class: "font-mono tabular-nums"
                }, {
                  default: withCtx(() => {
                    var _a;
                    return [
                      createTextVNode(" \u5171 " + toDisplayString(unref(formatClientNumber)((_a = __props.data) == null ? void 0 : _a.telemetryPlatforms.total)), 1)
                    ];
                  }),
                  _: 1
                })
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            if (__props.loading && !__props.data) {
              _push2(`<div class="py-10 text-center text-xs text-gray-400"${_scopeId}> \u52A0\u8F7D\u5E73\u53F0\u5206\u5E03\u4E2D\u2026 </div>`);
            } else if (__props.data && !__props.data.telemetryPlatforms.available) {
              _push2(`<div class="py-8 text-center text-xs text-amber-500"${_scopeId}> \u9065\u6D4B\u5E73\u53F0\u5206\u5E03\u6682\u4E0D\u53EF\u7528${ssrInterpolate(__props.data.telemetryPlatforms.reason ? `\uFF1A${__props.data.telemetryPlatforms.reason}` : "")}</div>`);
            } else if ((_a = __props.data) == null ? void 0 : _a.telemetryPlatforms.rows.length) {
              _push2(`<div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><thead class="bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium"${_scopeId}><tr${_scopeId}><th class="px-3 py-2"${_scopeId}>\u5E73\u53F0</th><th class="px-3 py-2"${_scopeId}>\u7AEF</th><th class="px-3 py-2 w-32"${_scopeId}>\u5360\u6BD4</th><th class="px-3 py-2 text-right"${_scopeId}>\u6D3B\u8DC3\u5B89\u88C5</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
              ssrRenderList(__props.data.telemetryPlatforms.rows, (row) => {
                _push2(`<tr class="hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors cursor-pointer group"${_scopeId}><td class="px-3 py-2 font-mono text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400"${_scopeId}>${ssrInterpolate(row.platform)}</td><td class="px-3 py-2 text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(unref(formatClientPackageLabel)(row.package))}</td><td class="px-3 py-2"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><div class="flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden"${_scopeId}><div class="h-full rounded-full bg-emerald-500/75" style="${ssrRenderStyle({ width: `${Math.min(100, Math.max(2, row.sharePct))}%` })}"${_scopeId}></div></div><span class="w-10 text-right text-[11px] text-gray-500 tabular-nums"${_scopeId}>${ssrInterpolate(row.sharePct)}%</span></div></td><td class="px-3 py-2 text-right tabular-nums font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(row.count))}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<div class="py-10 text-center text-sm text-gray-400"${_scopeId}>\u6682\u65E0\u53BB\u91CD\u5E73\u53F0\u6570\u636E</div>`);
            }
          } else {
            return [
              __props.loading && !__props.data ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-10 text-center text-xs text-gray-400"
              }, " \u52A0\u8F7D\u5E73\u53F0\u5206\u5E03\u4E2D\u2026 ")) : __props.data && !__props.data.telemetryPlatforms.available ? (openBlock(), createBlock("div", {
                key: 1,
                class: "py-8 text-center text-xs text-amber-500"
              }, " \u9065\u6D4B\u5E73\u53F0\u5206\u5E03\u6682\u4E0D\u53EF\u7528" + toDisplayString(__props.data.telemetryPlatforms.reason ? `\uFF1A${__props.data.telemetryPlatforms.reason}` : ""), 1)) : ((_b = __props.data) == null ? void 0 : _b.telemetryPlatforms.rows.length) ? (openBlock(), createBlock("div", {
                key: 2,
                class: "overflow-x-auto"
              }, [
                createVNode("table", { class: "w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800" }, [
                  createVNode("thead", { class: "bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium" }, [
                    createVNode("tr", null, [
                      createVNode("th", { class: "px-3 py-2" }, "\u5E73\u53F0"),
                      createVNode("th", { class: "px-3 py-2" }, "\u7AEF"),
                      createVNode("th", { class: "px-3 py-2 w-32" }, "\u5360\u6BD4"),
                      createVNode("th", { class: "px-3 py-2 text-right" }, "\u6D3B\u8DC3\u5B89\u88C5")
                    ])
                  ]),
                  createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.data.telemetryPlatforms.rows, (row) => {
                      return openBlock(), createBlock("tr", {
                        key: `${row.package}-${row.platform}`,
                        class: "hover:bg-gray-50/70 dark:hover:bg-gray-800/40 transition-colors cursor-pointer group",
                        onClick: ($event) => emit("inspect-platform", { package: row.package, platform: row.platform })
                      }, [
                        createVNode("td", { class: "px-3 py-2 font-mono text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400" }, toDisplayString(row.platform), 1),
                        createVNode("td", { class: "px-3 py-2 text-gray-500 dark:text-gray-400" }, toDisplayString(unref(formatClientPackageLabel)(row.package)), 1),
                        createVNode("td", { class: "px-3 py-2" }, [
                          createVNode("div", { class: "flex items-center gap-2" }, [
                            createVNode("div", { class: "flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden" }, [
                              createVNode("div", {
                                class: "h-full rounded-full bg-emerald-500/75",
                                style: { width: `${Math.min(100, Math.max(2, row.sharePct))}%` }
                              }, null, 4)
                            ]),
                            createVNode("span", { class: "w-10 text-right text-[11px] text-gray-500 tabular-nums" }, toDisplayString(row.sharePct) + "%", 1)
                          ])
                        ]),
                        createVNode("td", { class: "px-3 py-2 text-right tabular-nums font-medium text-gray-900 dark:text-white" }, toDisplayString(unref(formatClientNumber)(row.count)), 1)
                      ], 8, ["onClick"]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("div", {
                key: 3,
                class: "py-10 text-center text-sm text-gray-400"
              }, "\u6682\u65E0\u53BB\u91CD\u5E73\u53F0\u6570\u636E"))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="flex items-center justify-between gap-2"${_scopeId}><div${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}> \u5E73\u53F0\u5206\u5E03\uFF08\u542F\u52A8\u68C0\u67E5\u65E5\u5FD7\u5BF9\u7167\uFF09 </div><div class="text-[11px] text-gray-400 mt-0.5"${_scopeId}> \u6765\u6E90\uFF1A/api/hoxi/upgrade \u8BF7\u6C42\u6B21\u6570\uFF08\u975E\u53BB\u91CD\uFF09 </div></div>`);
            if ((_a = __props.data) == null ? void 0 : _a.launchPlatforms.truncated) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "warning",
                variant: "subtle",
                size: "xs"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u65E5\u5FD7\u5DF2\u622A\u65AD `);
                  } else {
                    return [
                      createTextVNode(" \u65E5\u5FD7\u5DF2\u622A\u65AD ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, " \u5E73\u53F0\u5206\u5E03\uFF08\u542F\u52A8\u68C0\u67E5\u65E5\u5FD7\u5BF9\u7167\uFF09 "),
                  createVNode("div", { class: "text-[11px] text-gray-400 mt-0.5" }, " \u6765\u6E90\uFF1A/api/hoxi/upgrade \u8BF7\u6C42\u6B21\u6570\uFF08\u975E\u53BB\u91CD\uFF09 ")
                ]),
                ((_b = __props.data) == null ? void 0 : _b.launchPlatforms.truncated) ? (openBlock(), createBlock(_component_UBadge, {
                  key: 0,
                  color: "warning",
                  variant: "subtle",
                  size: "xs"
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u65E5\u5FD7\u5DF2\u622A\u65AD ")
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            if ((_a = __props.data) == null ? void 0 : _a.launchPlatforms.rows.length) {
              _push2(`<div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><thead class="bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium"${_scopeId}><tr${_scopeId}><th class="px-3 py-2"${_scopeId}>\u5E73\u53F0</th><th class="px-3 py-2"${_scopeId}>\u7AEF</th><th class="px-3 py-2 text-right"${_scopeId}>\u5360\u6BD4</th><th class="px-3 py-2 text-right"${_scopeId}>\u542F\u52A8\u6B21\u6570</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
              ssrRenderList(__props.data.launchPlatforms.rows, (row) => {
                _push2(`<tr class="hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"${_scopeId}><td class="px-3 py-2 font-mono text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(row.platform)}</td><td class="px-3 py-2 text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(unref(formatClientPackageLabel)(row.package))}</td><td class="px-3 py-2 text-right tabular-nums text-gray-500"${_scopeId}>${ssrInterpolate(row.sharePct)}%</td><td class="px-3 py-2 text-right tabular-nums text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(row.count))}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<div class="py-8 text-center text-sm text-gray-400"${_scopeId}>\u6682\u65E0\u542F\u52A8\u68C0\u67E5\u65E5\u5FD7</div>`);
            }
          } else {
            return [
              ((_b = __props.data) == null ? void 0 : _b.launchPlatforms.rows.length) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "overflow-x-auto"
              }, [
                createVNode("table", { class: "w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800" }, [
                  createVNode("thead", { class: "bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium" }, [
                    createVNode("tr", null, [
                      createVNode("th", { class: "px-3 py-2" }, "\u5E73\u53F0"),
                      createVNode("th", { class: "px-3 py-2" }, "\u7AEF"),
                      createVNode("th", { class: "px-3 py-2 text-right" }, "\u5360\u6BD4"),
                      createVNode("th", { class: "px-3 py-2 text-right" }, "\u542F\u52A8\u6B21\u6570")
                    ])
                  ]),
                  createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.data.launchPlatforms.rows, (row) => {
                      return openBlock(), createBlock("tr", {
                        key: `${row.package}-${row.platform}`,
                        class: "hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"
                      }, [
                        createVNode("td", { class: "px-3 py-2 font-mono text-gray-900 dark:text-white" }, toDisplayString(row.platform), 1),
                        createVNode("td", { class: "px-3 py-2 text-gray-500 dark:text-gray-400" }, toDisplayString(unref(formatClientPackageLabel)(row.package)), 1),
                        createVNode("td", { class: "px-3 py-2 text-right tabular-nums text-gray-500" }, toDisplayString(row.sharePct) + "%", 1),
                        createVNode("td", { class: "px-3 py-2 text-right tabular-nums text-gray-900 dark:text-white" }, toDisplayString(unref(formatClientNumber)(row.count)), 1)
                      ]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("div", {
                key: 1,
                class: "py-8 text-center text-sm text-gray-400"
              }, "\u6682\u65E0\u542F\u52A8\u68C0\u67E5\u65E5\u5FD7"))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/components/HoxiClientsDistributionsTab.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "HoxiClientsDownloadsTab",
  __ssrInlineRender: true,
  props: {
    data: {},
    days: {},
    loading: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const releaseRows = computed(() => {
      var _a;
      return ((_a = props.data) == null ? void 0 : _a.downloads.perRelease) || [];
    });
    const UA_META = [
      { key: "app", label: "\u5BA2\u6237\u7AEF (App)", hint: "\u8BA1\u5165\u542F\u52A8\u68C0\u67E5" },
      { key: "sparkle", label: "Sparkle \u8F6E\u8BE2", hint: "macOS \u81EA\u52A8\u66F4\u65B0" },
      { key: "browser", label: "\u6D4F\u89C8\u5668", hint: "\u5DF2\u5254\u9664\u4E0B\u8F7D\u9875\u8BBF\u95EE" },
      { key: "server", label: "\u811A\u672C / \u670D\u52A1\u7AEF", hint: "\u5DF2\u5254\u9664\u63A2\u6D4B\u8BF7\u6C42" },
      { key: "unknown", label: "\u672A\u77E5 UA", hint: "\u517C\u5BB9\u8BA1\u5165\u68C0\u67E5" }
    ];
    const uaSummaryRows = computed(() => {
      var _a;
      const classified = ((_a = props.data) == null ? void 0 : _a.accessLogs.classified) || {};
      const total = Object.values(classified).reduce((sum, n) => sum + (Number(n) || 0), 0);
      return UA_META.map((meta) => {
        const count = Number(classified[meta.key] || 0);
        return {
          ...meta,
          count,
          sharePct: calcSharePct(count, total)
        };
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UCard = _sfc_main$q;
      const _component_UBadge = _sfc_main$R;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="grid grid-cols-1 lg:grid-cols-3 gap-6">`);
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="flex items-center justify-between gap-2"${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}> GitHub Release \u4E0B\u8F7D\u6C47\u603B </div>`);
            if ((_a = __props.data) == null ? void 0 : _a.downloads.fetchedAt) {
              _push2(`<div class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(unref(formatClientDateTime)(__props.data.downloads.fetchedAt))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, " GitHub Release \u4E0B\u8F7D\u6C47\u603B "),
                ((_b = __props.data) == null ? void 0 : _b.downloads.fetchedAt) ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "text-[11px] text-gray-400"
                }, toDisplayString(unref(formatClientDateTime)(__props.data.downloads.fetchedAt)), 1)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d;
          if (_push2) {
            if (__props.loading && !__props.data) {
              _push2(`<div class="py-10 text-center text-xs text-gray-400"${_scopeId}> \u62C9\u53D6 GitHub Release \u7EDF\u8BA1\u4E2D\u2026 </div>`);
            } else if ((_a = __props.data) == null ? void 0 : _a.downloads.available) {
              _push2(`<!--[--><div class="pb-4 mb-4 border-b border-gray-100 dark:border-gray-800"${_scopeId}><div class="text-xs text-gray-500"${_scopeId}>\u6700\u8FD1 20 \u4E2A Release \u7D2F\u8BA1\u4E0B\u8F7D</div><div class="mt-1 text-3xl font-semibold text-gray-900 dark:text-white tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(__props.data.downloads.total))}</div><div class="mt-1 text-[11px] text-gray-400 font-mono"${_scopeId}>${ssrInterpolate(__props.data.downloads.source)}</div></div><div class="space-y-3"${_scopeId}><!--[-->`);
              ssrRenderList(__props.data.downloads.byPlatform || [], (row) => {
                _push2(`<div class="space-y-1"${_scopeId}><div class="flex items-center justify-between text-xs"${_scopeId}><span class="font-mono text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(row.platform)}</span><span class="tabular-nums text-gray-600 dark:text-gray-300"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(row.count))} <span class="text-gray-400"${_scopeId}>(${ssrInterpolate(row.sharePct)}%)</span></span></div><div class="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden"${_scopeId}><div class="h-full rounded-full bg-blue-500/75" style="${ssrRenderStyle({ width: `${Math.min(100, Math.max(2, row.sharePct))}%` })}"${_scopeId}></div></div></div>`);
              });
              _push2(`<!--]--></div><!--]-->`);
            } else {
              _push2(`<div class="py-10 text-center text-sm text-gray-400"${_scopeId}> \u4E0B\u8F7D\u91CF\u6682\u4E0D\u53EF\u7528 `);
              if ((_b = __props.data) == null ? void 0 : _b.downloads.reason) {
                _push2(`<div class="mt-1 text-xs text-amber-500"${_scopeId}>${ssrInterpolate(__props.data.downloads.reason)}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            }
          } else {
            return [
              __props.loading && !__props.data ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-10 text-center text-xs text-gray-400"
              }, " \u62C9\u53D6 GitHub Release \u7EDF\u8BA1\u4E2D\u2026 ")) : ((_c = __props.data) == null ? void 0 : _c.downloads.available) ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                createVNode("div", { class: "pb-4 mb-4 border-b border-gray-100 dark:border-gray-800" }, [
                  createVNode("div", { class: "text-xs text-gray-500" }, "\u6700\u8FD1 20 \u4E2A Release \u7D2F\u8BA1\u4E0B\u8F7D"),
                  createVNode("div", { class: "mt-1 text-3xl font-semibold text-gray-900 dark:text-white tabular-nums" }, toDisplayString(unref(formatClientNumber)(__props.data.downloads.total)), 1),
                  createVNode("div", { class: "mt-1 text-[11px] text-gray-400 font-mono" }, toDisplayString(__props.data.downloads.source), 1)
                ]),
                createVNode("div", { class: "space-y-3" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.data.downloads.byPlatform || [], (row) => {
                    return openBlock(), createBlock("div", {
                      key: row.platform,
                      class: "space-y-1"
                    }, [
                      createVNode("div", { class: "flex items-center justify-between text-xs" }, [
                        createVNode("span", { class: "font-mono text-gray-800 dark:text-gray-200" }, toDisplayString(row.platform), 1),
                        createVNode("span", { class: "tabular-nums text-gray-600 dark:text-gray-300" }, [
                          createTextVNode(toDisplayString(unref(formatClientNumber)(row.count)) + " ", 1),
                          createVNode("span", { class: "text-gray-400" }, "(" + toDisplayString(row.sharePct) + "%)", 1)
                        ])
                      ]),
                      createVNode("div", { class: "h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden" }, [
                        createVNode("div", {
                          class: "h-full rounded-full bg-blue-500/75",
                          style: { width: `${Math.min(100, Math.max(2, row.sharePct))}%` }
                        }, null, 4)
                      ])
                    ]);
                  }), 128))
                ])
              ], 64)) : (openBlock(), createBlock("div", {
                key: 2,
                class: "py-10 text-center text-sm text-gray-400"
              }, [
                createTextVNode(" \u4E0B\u8F7D\u91CF\u6682\u4E0D\u53EF\u7528 "),
                ((_d = __props.data) == null ? void 0 : _d.downloads.reason) ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "mt-1 text-xs text-amber-500"
                }, toDisplayString(__props.data.downloads.reason), 1)) : createCommentVNode("", true)
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, { class: "lg:col-span-2" }, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-between gap-2"${_scopeId}><div${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}> \u6309\u7248\u672C\u4E0B\u8F7D\u660E\u7EC6 </div><div class="text-[11px] text-gray-400 mt-0.5"${_scopeId}> GitHub Releases \u5B98\u65B9\u5B89\u88C5\u5305\u4E0B\u8F7D\u8BA1\u6570\uFF08\u4EC5\u7EDF\u8BA1\u684C\u9762\u7AEF\u5B89\u88C5\u5305\uFF09 </div></div>`);
            if (releaseRows.value.length) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "neutral",
                variant: "subtle",
                size: "xs",
                class: "font-mono tabular-nums"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(releaseRows.value.length)} \u4E2A\u7248\u672C `);
                  } else {
                    return [
                      createTextVNode(toDisplayString(releaseRows.value.length) + " \u4E2A\u7248\u672C ", 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, " \u6309\u7248\u672C\u4E0B\u8F7D\u660E\u7EC6 "),
                  createVNode("div", { class: "text-[11px] text-gray-400 mt-0.5" }, " GitHub Releases \u5B98\u65B9\u5B89\u88C5\u5305\u4E0B\u8F7D\u8BA1\u6570\uFF08\u4EC5\u7EDF\u8BA1\u684C\u9762\u7AEF\u5B89\u88C5\u5305\uFF09 ")
                ]),
                releaseRows.value.length ? (openBlock(), createBlock(_component_UBadge, {
                  key: 0,
                  color: "neutral",
                  variant: "subtle",
                  size: "xs",
                  class: "font-mono tabular-nums"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(releaseRows.value.length) + " \u4E2A\u7248\u672C ", 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (releaseRows.value.length) {
              _push2(`<div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><thead class="bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium"${_scopeId}><tr${_scopeId}><th class="px-3 py-2"${_scopeId}>\u7248\u672C</th><th class="px-3 py-2"${_scopeId}>\u53D1\u5E03\u65F6\u95F4</th><th class="px-3 py-2"${_scopeId}>\u5404\u5E73\u53F0\u5305\u660E\u7EC6</th><th class="px-3 py-2 text-right"${_scopeId}>\u5C0F\u8BA1</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
              ssrRenderList(releaseRows.value, (rel) => {
                _push2(`<tr class="hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"${_scopeId}><td class="px-3 py-2.5 font-mono font-medium text-gray-900 dark:text-white whitespace-nowrap"${_scopeId}> v${ssrInterpolate(rel.version)}</td><td class="px-3 py-2.5 text-gray-500 tabular-nums whitespace-nowrap"${_scopeId}>${ssrInterpolate(unref(formatClientDateTime)(rel.publishedAt))}</td><td class="px-3 py-2.5"${_scopeId}><div class="flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
                ssrRenderList(rel.assets, (asset) => {
                  _push2(`<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[11px] text-gray-600 dark:text-gray-300 font-mono tabular-nums"${ssrRenderAttr("title", asset.name)}${_scopeId}><span${_scopeId}>${ssrInterpolate(asset.platform)}</span><span class="text-gray-400"${_scopeId}>\xB7</span><span class="text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(asset.count))}</span></span>`);
                });
                _push2(`<!--]--></div></td><td class="px-3 py-2.5 text-right tabular-nums font-semibold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(rel.total))}</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<div class="py-10 text-center text-sm text-gray-400"${_scopeId}>\u6682\u65E0\u7248\u672C\u4E0B\u8F7D\u660E\u7EC6</div>`);
            }
          } else {
            return [
              releaseRows.value.length ? (openBlock(), createBlock("div", {
                key: 0,
                class: "overflow-x-auto"
              }, [
                createVNode("table", { class: "w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800" }, [
                  createVNode("thead", { class: "bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium" }, [
                    createVNode("tr", null, [
                      createVNode("th", { class: "px-3 py-2" }, "\u7248\u672C"),
                      createVNode("th", { class: "px-3 py-2" }, "\u53D1\u5E03\u65F6\u95F4"),
                      createVNode("th", { class: "px-3 py-2" }, "\u5404\u5E73\u53F0\u5305\u660E\u7EC6"),
                      createVNode("th", { class: "px-3 py-2 text-right" }, "\u5C0F\u8BA1")
                    ])
                  ]),
                  createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(releaseRows.value, (rel) => {
                      return openBlock(), createBlock("tr", {
                        key: rel.version,
                        class: "hover:bg-gray-50/50 dark:hover:bg-gray-800/40 transition-colors"
                      }, [
                        createVNode("td", { class: "px-3 py-2.5 font-mono font-medium text-gray-900 dark:text-white whitespace-nowrap" }, " v" + toDisplayString(rel.version), 1),
                        createVNode("td", { class: "px-3 py-2.5 text-gray-500 tabular-nums whitespace-nowrap" }, toDisplayString(unref(formatClientDateTime)(rel.publishedAt)), 1),
                        createVNode("td", { class: "px-3 py-2.5" }, [
                          createVNode("div", { class: "flex flex-wrap gap-1.5" }, [
                            (openBlock(true), createBlock(Fragment, null, renderList(rel.assets, (asset) => {
                              return openBlock(), createBlock("span", {
                                key: asset.name,
                                class: "inline-flex items-center gap-1 px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[11px] text-gray-600 dark:text-gray-300 font-mono tabular-nums",
                                title: asset.name
                              }, [
                                createVNode("span", null, toDisplayString(asset.platform), 1),
                                createVNode("span", { class: "text-gray-400" }, "\xB7"),
                                createVNode("span", { class: "text-gray-900 dark:text-white" }, toDisplayString(unref(formatClientNumber)(asset.count)), 1)
                              ], 8, ["title"]);
                            }), 128))
                          ])
                        ]),
                        createVNode("td", { class: "px-3 py-2.5 text-right tabular-nums font-semibold text-gray-900 dark:text-white" }, toDisplayString(unref(formatClientNumber)(rel.total)), 1)
                      ]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("div", {
                key: 1,
                class: "py-10 text-center text-sm text-gray-400"
              }, "\u6682\u65E0\u7248\u672C\u4E0B\u8F7D\u660E\u7EC6"))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d, _e, _f;
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2"${_scopeId}><div${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}> \u5347\u7EA7\u4E0E\u66F4\u65B0\u63A5\u53E3\u65E5\u5FD7\u8BCA\u65AD\uFF08\u8FD1 ${ssrInterpolate(__props.days)} \u5929\uFF09 </div><div class="text-[11px] text-gray-400 mt-0.5"${_scopeId}> \u7528\u4E8E\u6838\u5BF9 /api/hoxi/upgrade \u4E0E /api/hoxi/appcast.xml \u7684 UA \u8FC7\u6EE4\u8D28\u91CF\u4E0E\u626B\u63CF\u6C34\u4F4D </div></div><div class="flex items-center gap-2 text-xs text-gray-500 tabular-nums"${_scopeId}><span${_scopeId}>\u626B\u63CF ${ssrInterpolate(unref(formatClientNumber)((_a = __props.data) == null ? void 0 : _a.accessLogs.scannedRows))} \u884C</span><span${_scopeId}>\xB7</span><span${_scopeId}>Appcast \u8F6E\u8BE2 ${ssrInterpolate(unref(formatClientNumber)((_b = __props.data) == null ? void 0 : _b.accessLogs.appcastTotal))} \u6B21</span>`);
            if ((_c = __props.data) == null ? void 0 : _c.accessLogs.truncated) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "warning",
                variant: "subtle",
                size: "xs"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u5DF2\u8FBE 50,000 \u884C\u4E0A\u9650 `);
                  } else {
                    return [
                      createTextVNode(" \u5DF2\u8FBE 50,000 \u884C\u4E0A\u9650 ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, " \u5347\u7EA7\u4E0E\u66F4\u65B0\u63A5\u53E3\u65E5\u5FD7\u8BCA\u65AD\uFF08\u8FD1 " + toDisplayString(__props.days) + " \u5929\uFF09 ", 1),
                  createVNode("div", { class: "text-[11px] text-gray-400 mt-0.5" }, " \u7528\u4E8E\u6838\u5BF9 /api/hoxi/upgrade \u4E0E /api/hoxi/appcast.xml \u7684 UA \u8FC7\u6EE4\u8D28\u91CF\u4E0E\u626B\u63CF\u6C34\u4F4D ")
                ]),
                createVNode("div", { class: "flex items-center gap-2 text-xs text-gray-500 tabular-nums" }, [
                  createVNode("span", null, "\u626B\u63CF " + toDisplayString(unref(formatClientNumber)((_d = __props.data) == null ? void 0 : _d.accessLogs.scannedRows)) + " \u884C", 1),
                  createVNode("span", null, "\xB7"),
                  createVNode("span", null, "Appcast \u8F6E\u8BE2 " + toDisplayString(unref(formatClientNumber)((_e = __props.data) == null ? void 0 : _e.accessLogs.appcastTotal)) + " \u6B21", 1),
                  ((_f = __props.data) == null ? void 0 : _f.accessLogs.truncated) ? (openBlock(), createBlock(_component_UBadge, {
                    key: 0,
                    color: "warning",
                    variant: "subtle",
                    size: "xs"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u5DF2\u8FBE 50,000 \u884C\u4E0A\u9650 ")
                    ]),
                    _: 1
                  })) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid grid-cols-2 sm:grid-cols-5 gap-3"${_scopeId}><!--[-->`);
            ssrRenderList(uaSummaryRows.value, (item) => {
              _push2(`<div class="rounded-xl border border-gray-100 dark:border-gray-800 p-3"${_scopeId}><div class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(item.label)}</div><div class="mt-1 text-xl font-semibold text-gray-900 dark:text-white tabular-nums"${_scopeId}>${ssrInterpolate(unref(formatClientNumber)(item.count))}</div><div class="mt-1 text-[11px] text-gray-400 tabular-nums"${_scopeId}> \u5360 ${ssrInterpolate(item.sharePct)}% \xB7 ${ssrInterpolate(item.hint)}</div></div>`);
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode("div", { class: "grid grid-cols-2 sm:grid-cols-5 gap-3" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(uaSummaryRows.value, (item) => {
                  return openBlock(), createBlock("div", {
                    key: item.key,
                    class: "rounded-xl border border-gray-100 dark:border-gray-800 p-3"
                  }, [
                    createVNode("div", { class: "text-xs text-gray-500" }, toDisplayString(item.label), 1),
                    createVNode("div", { class: "mt-1 text-xl font-semibold text-gray-900 dark:text-white tabular-nums" }, toDisplayString(unref(formatClientNumber)(item.count)), 1),
                    createVNode("div", { class: "mt-1 text-[11px] text-gray-400 tabular-nums" }, " \u5360 " + toDisplayString(item.sharePct) + "% \xB7 " + toDisplayString(item.hint), 1)
                  ]);
                }), 128))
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
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/components/HoxiClientsDownloadsTab.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "HoxiClientsOverviewTab",
  __ssrInlineRender: true,
  props: {
    data: {},
    days: {},
    loading: { type: Boolean }
  },
  emits: ["drill-devices"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const growthMetric = ref("dau");
    const launchMetric = ref("upgrade");
    const hoveredGrowth = ref(null);
    const hoveredLaunch = ref(null);
    const growthChartOptions = [
      { key: "dau", label: "\u65E5\u6D3B\u5B89\u88C5" },
      { key: "newInstalls", label: "\u65B0\u589E\u5B89\u88C5" },
      { key: "newAuthorized", label: "\u65B0\u589E\u6388\u6743" }
    ];
    const launchChartOptions = [
      { key: "upgrade", label: "\u542F\u52A8\u68C0\u67E5" },
      { key: "appcast", label: "\u66F4\u65B0\u8F6E\u8BE2" }
    ];
    computed(
      () => {
        var _a;
        return ((_a = props.data) == null ? void 0 : _a.telemetry.available) ? "telemetry" : "authorized";
      }
    );
    const primaryDau = computed(
      () => {
        var _a, _b;
        return ((_a = props.data) == null ? void 0 : _a.telemetry.available) ? props.data.telemetry.dauToday : (_b = props.data) == null ? void 0 : _b.authorized.dauToday;
      }
    );
    const primaryWau = computed(
      () => {
        var _a, _b;
        return ((_a = props.data) == null ? void 0 : _a.telemetry.available) ? props.data.telemetry.active7d : (_b = props.data) == null ? void 0 : _b.authorized.active7d;
      }
    );
    const primaryMau = computed(
      () => {
        var _a, _b;
        return ((_a = props.data) == null ? void 0 : _a.telemetry.available) ? props.data.telemetry.active30d : (_b = props.data) == null ? void 0 : _b.authorized.active30d;
      }
    );
    const wauRatioPct = computed(() => {
      var _a, _b;
      const wau = (_a = primaryWau.value) != null ? _a : 0;
      const mau = (_b = primaryMau.value) != null ? _b : 0;
      if (!mau) return null;
      return calcSharePct(wau, mau);
    });
    const dauDelta = computed(() => {
      var _a;
      if (!((_a = props.data) == null ? void 0 : _a.telemetry.available)) return null;
      return props.data.telemetry.dauToday - props.data.telemetry.dauYesterday;
    });
    const dauDeltaLabel = computed(() => {
      if (dauDelta.value === null) return "";
      if (dauDelta.value > 0) return `+${dauDelta.value} \u8F83\u6628\u65E5`;
      if (dauDelta.value < 0) return `${dauDelta.value} \u8F83\u6628\u65E5`;
      return "\u6301\u5E73\u6628\u65E5";
    });
    const dauDeltaClass = computed(() => {
      if (dauDelta.value === null || dauDelta.value === 0) return "text-gray-400";
      return dauDelta.value > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400";
    });
    const growthChartMeta = computed(() => {
      if (growthMetric.value === "newInstalls") {
        return { title: "\u6BCF\u65E5\u65B0\u589E\u5B89\u88C5\uFF08\u53BB\u91CD installId\uFF09", unit: "\u53F0", tone: "emerald" };
      }
      if (growthMetric.value === "newAuthorized") {
        return { title: "\u6BCF\u65E5\u65B0\u589E\u6388\u6743\u8BBE\u5907", unit: "\u53F0", tone: "blue" };
      }
      return { title: "\u6BCF\u65E5\u6D3B\u8DC3\u5B89\u88C5\uFF08DAU \u8D8B\u52BF\uFF09", unit: "\u53F0", tone: "violet" };
    });
    const growthSeries = computed(() => {
      if (!props.data) return [];
      if (growthMetric.value === "newInstalls") return props.data.telemetry.dailyNew;
      if (growthMetric.value === "newAuthorized") return props.data.authorized.dailyNew;
      return props.data.telemetry.dailyActive;
    });
    const growthMax = computed(() => Math.max(1, ...growthSeries.value.map((item) => item.count)));
    const growthPeak = computed(() => growthSeries.value.reduce((max, item) => Math.max(max, item.count), 0));
    const growthSum = computed(() => growthSeries.value.reduce((sum, item) => sum + item.count, 0));
    const growthHoverText = computed(() => {
      if (hoveredGrowth.value) {
        return `${hoveredGrowth.value.date} \xB7 ${formatClientNumber(hoveredGrowth.value.count)} ${growthChartMeta.value.unit}`;
      }
      if (growthMetric.value === "dau") {
        const avg = growthSeries.value.length ? (growthSum.value / growthSeries.value.length).toFixed(1) : "0";
        return `\u8FD1 ${props.days} \u5929\u65E5\u5747 ${avg} ${growthChartMeta.value.unit} \xB7 \u5CF0\u503C ${formatClientNumber(growthPeak.value)} ${growthChartMeta.value.unit}`;
      }
      return `\u8FD1 ${props.days} \u5929\u7D2F\u8BA1 ${formatClientNumber(growthSum.value)} ${growthChartMeta.value.unit} \xB7 \u5355\u65E5\u5CF0\u503C ${formatClientNumber(growthPeak.value)} ${growthChartMeta.value.unit}`;
    });
    const launchChartMeta = computed(() => {
      if (launchMetric.value === "appcast") {
        return { title: "Sparkle \u66F4\u65B0\u8F6E\u8BE2\u8D8B\u52BF", unit: "\u6B21", tone: "amber" };
      }
      return { title: "\u542F\u52A8\u5347\u7EA7\u68C0\u67E5\u8D8B\u52BF", unit: "\u6B21", tone: "blue" };
    });
    const launchSeries = computed(() => {
      if (!props.data) return [];
      return launchMetric.value === "appcast" ? props.data.launches.appcastDaily : props.data.launches.daily;
    });
    const launchMax = computed(() => Math.max(1, ...launchSeries.value.map((item) => item.count)));
    const launchSum = computed(() => launchSeries.value.reduce((sum, item) => sum + item.count, 0));
    const launchHoverText = computed(() => {
      if (hoveredLaunch.value) {
        return `${hoveredLaunch.value.date} \xB7 ${formatClientNumber(hoveredLaunch.value.count)} ${launchChartMeta.value.unit}`;
      }
      const avg = launchSeries.value.length ? (launchSum.value / launchSeries.value.length).toFixed(1) : "0";
      return `\u8FD1 ${props.days} \u5929\u5171 ${formatClientNumber(launchSum.value)} ${launchChartMeta.value.unit} \xB7 \u65E5\u5747 ${avg} ${launchChartMeta.value.unit}`;
    });
    const BAR_CLASSES = {
      blue: { idle: "bg-blue-500/70", active: "bg-blue-600 dark:bg-blue-400" },
      emerald: { idle: "bg-emerald-500/70", active: "bg-emerald-600 dark:bg-emerald-400" },
      violet: { idle: "bg-violet-500/70", active: "bg-violet-600 dark:bg-violet-400" },
      amber: { idle: "bg-amber-500/70", active: "bg-amber-600 dark:bg-amber-400" }
    };
    const barClass = (count, highlighted, tone) => {
      if (!count) return highlighted ? "bg-gray-400 dark:bg-gray-500" : "bg-gray-200 dark:bg-gray-700";
      return highlighted ? BAR_CLASSES[tone].active : BAR_CLASSES[tone].idle;
    };
    const barStyle = (count, max) => ({
      height: count ? `${Math.max(4, Math.round(count / max * 100))}%` : "3px"
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
      const _component_UAlert = _sfc_main$z;
      const _component_UIcon = _sfc_main$10;
      const _component_UCard = _sfc_main$q;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}>`);
      if (__props.data && !__props.data.telemetry.available) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "warning",
          variant: "subtle",
          title: "\u5BA2\u6237\u7AEF\u533F\u540D\u9065\u6D4B\u6682\u4E0D\u53EF\u7528",
          description: __props.data.telemetry.reason || "hoxi_client_events \u8868\u5C1A\u672A\u8FC1\u79FB\uFF0C\u5F53\u524D\u4EC5\u5C55\u793A\u6388\u6743\u8BBE\u5907\u4E0E\u8BBF\u95EE\u65E5\u5FD7\u53E3\u5F84"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"><button type="button" class="group text-left rounded-xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"><div class="flex items-center justify-between gap-2"><span class="text-xs font-medium text-gray-500 dark:text-gray-400">\u65E5\u6D3B (DAU \xB7 \u4ECA\u65E5)</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-up-right",
        class: "w-3.5 h-3.5 text-gray-300 group-hover:text-blue-500 transition-colors"
      }, null, _parent));
      _push(`</div><div class="mt-2 flex items-baseline gap-2"><span class="text-2xl font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)(primaryDau.value))}</span>`);
      if (dauDeltaLabel.value) {
        _push(`<span class="${ssrRenderClass([dauDeltaClass.value, "text-xs tabular-nums"])}">${ssrInterpolate(dauDeltaLabel.value)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">`);
      if ((_a = __props.data) == null ? void 0 : _a.telemetry.available) {
        _push(`<!--[--> \u6628\u65E5 ${ssrInterpolate(unref(formatClientNumber)(__props.data.telemetry.dauYesterday))} \xB7 \u6388\u6743\u65E5\u6D3B ${ssrInterpolate(unref(formatClientNumber)(__props.data.authorized.dauToday))}<!--]-->`);
      } else {
        _push(`<!--[--> \u6388\u6743\u8BBE\u5907\u4ECA\u65E5\u6821\u9A8C\u6D3B\u8DC3 <!--]-->`);
      }
      _push(`</div></button><button type="button" class="group text-left rounded-xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"><div class="flex items-center justify-between gap-2"><span class="text-xs font-medium text-gray-500 dark:text-gray-400">\u5468\u6D3B (WAU \xB7 \u8FD1 7 \u5929)</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-up-right",
        class: "w-3.5 h-3.5 text-gray-300 group-hover:text-blue-500 transition-colors"
      }, null, _parent));
      _push(`</div><div class="mt-2 flex items-baseline gap-2"><span class="text-2xl font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)(primaryWau.value))}</span>`);
      if (wauRatioPct.value !== null) {
        _push(`<span class="text-xs text-gray-400 tabular-nums"> \u5360\u6708\u6D3B ${ssrInterpolate(wauRatioPct.value)}% </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">`);
      if ((_b = __props.data) == null ? void 0 : _b.telemetry.available) {
        _push(`<!--[--> \u6388\u6743\u5468\u6D3B ${ssrInterpolate(unref(formatClientNumber)(__props.data.authorized.active7d))} \xB7 \u70B9\u51FB\u67E5\u770B 7 \u65E5\u6D3B\u8DC3\u8BBE\u5907 <!--]-->`);
      } else {
        _push(`<!--[--> \u6388\u6743\u8BBE\u5907\u8FD1 7 \u5929\u6D3B\u8DC3 <!--]-->`);
      }
      _push(`</div></button><button type="button" class="group text-left rounded-xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"><div class="flex items-center justify-between gap-2"><span class="text-xs font-medium text-gray-500 dark:text-gray-400">\u6708\u6D3B (MAU \xB7 \u8FD1 30 \u5929)</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-up-right",
        class: "w-3.5 h-3.5 text-gray-300 group-hover:text-blue-500 transition-colors"
      }, null, _parent));
      _push(`</div><div class="mt-2 flex items-baseline gap-2"><span class="text-2xl font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)(primaryMau.value))}</span>`);
      if (((_c = __props.data) == null ? void 0 : _c.telemetry.available) && __props.data.telemetry.active30d > 0) {
        _push(`<span class="text-xs text-emerald-600 dark:text-emerald-400 tabular-nums"> \u7C98\u6027 ${ssrInterpolate(__props.data.telemetry.stickinessPct)}% </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">`);
      if ((_d = __props.data) == null ? void 0 : _d.telemetry.available) {
        _push(`<!--[--> \u7D2F\u8BA1\u5B89\u88C5 ${ssrInterpolate(unref(formatClientNumber)(__props.data.telemetry.installsTotal))} \xB7 \u6C89\u9ED8 ${ssrInterpolate(unref(formatClientNumber)(__props.data.telemetry.dormant))}<!--]-->`);
      } else {
        _push(`<!--[--> \u6388\u6743\u8BBE\u5907\u8FD1 30 \u5929\u6D3B\u8DC3 <!--]-->`);
      }
      _push(`</div></button><button type="button" class="group text-left rounded-xl border border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 hover:border-blue-400 dark:hover:border-blue-600 transition-colors"><div class="flex items-center justify-between gap-2"><span class="text-xs font-medium text-gray-500 dark:text-gray-400">\u6709\u6548\u6388\u6743\u8BBE\u5907</span>`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:arrow-up-right",
        class: "w-3.5 h-3.5 text-gray-300 group-hover:text-blue-500 transition-colors"
      }, null, _parent));
      _push(`</div><div class="mt-2 flex items-baseline gap-2"><span class="text-2xl font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)((_e = __props.data) == null ? void 0 : _e.authorized.valid))}</span><span class="text-xs text-gray-400 tabular-nums"> / ${ssrInterpolate(unref(formatClientNumber)((_f = __props.data) == null ? void 0 : _f.authorized.total))}</span></div><div class="mt-1.5 text-xs text-gray-500 dark:text-gray-400"> \u540A\u9500 ${ssrInterpolate(unref(formatClientNumber)((_g = __props.data) == null ? void 0 : _g.authorized.revoked))} \xB7 \u8FC7\u671F ${ssrInterpolate(unref(formatClientNumber)((_h = __props.data) == null ? void 0 : _h.authorized.expired))} \xB7 \u6C89\u9ED8 ${ssrInterpolate(unref(formatClientNumber)((_i = __props.data) == null ? void 0 : _i.authorized.dormant))}</div></button></div><div class="rounded-xl border border-gray-200/80 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/60 px-4 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-gray-600 dark:text-gray-300"><div class="flex flex-wrap items-center gap-x-6 gap-y-1.5"><span> \u8FD1 ${ssrInterpolate(__props.days)} \u5929\u65B0\u589E\u5B89\u88C5\uFF1A <strong class="font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)((_j = __props.data) == null ? void 0 : _j.telemetry.newInstallsInWindow))}</strong></span><span> \u8FD1 ${ssrInterpolate(__props.days)} \u5929\u65B0\u589E\u6388\u6743\uFF1A <strong class="font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)((_k = __props.data) == null ? void 0 : _k.authorized.newDevicesInWindow))}</strong></span><span> \u542F\u52A8\u68C0\u67E5\uFF1A <strong class="font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)((_l = __props.data) == null ? void 0 : _l.launches.total))}</strong><span class="text-gray-400">\uFF08\u65E5\u5747 ${ssrInterpolate((_n = (_m = __props.data) == null ? void 0 : _m.launches.dailyAvg) != null ? _n : 0)}\uFF09</span></span><span> \u66F4\u65B0\u8F6E\u8BE2\uFF1A <strong class="font-semibold text-gray-900 dark:text-white tabular-nums">${ssrInterpolate(unref(formatClientNumber)((_o = __props.data) == null ? void 0 : _o.launches.appcastTotal))}</strong></span></div><div class="text-[11px] text-gray-400">`);
      if ((_p = __props.data) == null ? void 0 : _p.telemetry.lastEventAt) {
        _push(`<!--[--> \u6700\u8FD1\u9065\u6D4B\u4E0A\u62A5 ${ssrInterpolate(unref(formatClientDateTime)(__props.data.telemetry.lastEventAt))}<!--]-->`);
      } else {
        _push(`<!--[--> \u6682\u65E0\u9065\u6D4B\u4E0A\u62A5\u8BB0\u5F55 <!--]-->`);
      }
      _push(`</div></div><div class="grid grid-cols-1 lg:grid-cols-2 gap-6">`);
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2"${_scopeId}><div${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(growthChartMeta.value.title)}</div><div class="text-[11px] text-gray-400 mt-0.5 tabular-nums"${_scopeId}>${ssrInterpolate(growthHoverText.value)}</div></div><div class="inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 bg-gray-50 dark:bg-gray-900 text-[11px]"${_scopeId}><!--[-->`);
            ssrRenderList(growthChartOptions, (opt) => {
              _push2(`<button type="button" class="${ssrRenderClass([
                growthMetric.value === opt.key ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200",
                "px-2.5 py-1 rounded-md transition-colors"
              ])}"${_scopeId}>${ssrInterpolate(opt.label)}</button>`);
            });
            _push2(`<!--]--></div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, toDisplayString(growthChartMeta.value.title), 1),
                  createVNode("div", { class: "text-[11px] text-gray-400 mt-0.5 tabular-nums" }, toDisplayString(growthHoverText.value), 1)
                ]),
                createVNode("div", { class: "inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 bg-gray-50 dark:bg-gray-900 text-[11px]" }, [
                  (openBlock(), createBlock(Fragment, null, renderList(growthChartOptions, (opt) => {
                    return createVNode("button", {
                      key: opt.key,
                      type: "button",
                      class: [
                        "px-2.5 py-1 rounded-md transition-colors",
                        growthMetric.value === opt.key ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                      ],
                      onClick: ($event) => {
                        growthMetric.value = opt.key;
                        hoveredGrowth.value = null;
                      }
                    }, toDisplayString(opt.label), 11, ["onClick"]);
                  }), 64))
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2, _c2, _d2, _e2, _f2;
          if (_push2) {
            if (__props.loading && !__props.data) {
              _push2(`<div class="h-44 flex items-center justify-center text-xs text-gray-400"${_scopeId}> \u52A0\u8F7D\u8D8B\u52BF\u6570\u636E\u4E2D\u2026 </div>`);
            } else {
              _push2(`<!--[--><div class="flex items-end gap-[3px] h-44 pt-2"${_scopeId}><!--[-->`);
              ssrRenderList(growthSeries.value, (item) => {
                var _a3;
                _push2(`<div class="flex-1 h-full flex items-end cursor-crosshair"${_scopeId}><div class="${ssrRenderClass([barClass(item.count, ((_a3 = hoveredGrowth.value) == null ? void 0 : _a3.date) === item.date, growthChartMeta.value.tone), "w-full rounded-t-sm transition-colors"])}" style="${ssrRenderStyle(barStyle(item.count, growthMax.value))}"${_scopeId}></div></div>`);
              });
              _push2(`<!--]--></div><div class="mt-2.5 flex justify-between text-[10px] text-gray-400 tabular-nums"${_scopeId}><span${_scopeId}>${ssrInterpolate(((_a2 = growthSeries.value[0]) == null ? void 0 : _a2.date) || "\u2014")}</span><span${_scopeId}>${ssrInterpolate(((_b2 = growthSeries.value[Math.floor(growthSeries.value.length / 2)]) == null ? void 0 : _b2.date) || "")}</span><span${_scopeId}>${ssrInterpolate(((_c2 = growthSeries.value[growthSeries.value.length - 1]) == null ? void 0 : _c2.date) || "\u2014")}</span></div><!--]-->`);
            }
          } else {
            return [
              __props.loading && !__props.data ? (openBlock(), createBlock("div", {
                key: 0,
                class: "h-44 flex items-center justify-center text-xs text-gray-400"
              }, " \u52A0\u8F7D\u8D8B\u52BF\u6570\u636E\u4E2D\u2026 ")) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                createVNode("div", {
                  class: "flex items-end gap-[3px] h-44 pt-2",
                  onMouseleave: ($event) => hoveredGrowth.value = null
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(growthSeries.value, (item) => {
                    var _a3;
                    return openBlock(), createBlock("div", {
                      key: item.date,
                      class: "flex-1 h-full flex items-end cursor-crosshair",
                      onMouseenter: ($event) => hoveredGrowth.value = item
                    }, [
                      createVNode("div", {
                        class: ["w-full rounded-t-sm transition-colors", barClass(item.count, ((_a3 = hoveredGrowth.value) == null ? void 0 : _a3.date) === item.date, growthChartMeta.value.tone)],
                        style: barStyle(item.count, growthMax.value)
                      }, null, 6)
                    ], 40, ["onMouseenter"]);
                  }), 128))
                ], 40, ["onMouseleave"]),
                createVNode("div", { class: "mt-2.5 flex justify-between text-[10px] text-gray-400 tabular-nums" }, [
                  createVNode("span", null, toDisplayString(((_d2 = growthSeries.value[0]) == null ? void 0 : _d2.date) || "\u2014"), 1),
                  createVNode("span", null, toDisplayString(((_e2 = growthSeries.value[Math.floor(growthSeries.value.length / 2)]) == null ? void 0 : _e2.date) || ""), 1),
                  createVNode("span", null, toDisplayString(((_f2 = growthSeries.value[growthSeries.value.length - 1]) == null ? void 0 : _f2.date) || "\u2014"), 1)
                ])
              ], 64))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2"${_scopeId}><div${_scopeId}><div class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(launchChartMeta.value.title)}</div><div class="text-[11px] text-gray-400 mt-0.5 tabular-nums"${_scopeId}>${ssrInterpolate(launchHoverText.value)}</div></div><div class="inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 bg-gray-50 dark:bg-gray-900 text-[11px]"${_scopeId}><!--[-->`);
            ssrRenderList(launchChartOptions, (opt) => {
              _push2(`<button type="button" class="${ssrRenderClass([
                launchMetric.value === opt.key ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200",
                "px-2.5 py-1 rounded-md transition-colors"
              ])}"${_scopeId}>${ssrInterpolate(opt.label)}</button>`);
            });
            _push2(`<!--]--></div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("div", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, toDisplayString(launchChartMeta.value.title), 1),
                  createVNode("div", { class: "text-[11px] text-gray-400 mt-0.5 tabular-nums" }, toDisplayString(launchHoverText.value), 1)
                ]),
                createVNode("div", { class: "inline-flex rounded-lg border border-gray-200 dark:border-gray-800 p-0.5 bg-gray-50 dark:bg-gray-900 text-[11px]" }, [
                  (openBlock(), createBlock(Fragment, null, renderList(launchChartOptions, (opt) => {
                    return createVNode("button", {
                      key: opt.key,
                      type: "button",
                      class: [
                        "px-2.5 py-1 rounded-md transition-colors",
                        launchMetric.value === opt.key ? "bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium" : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
                      ],
                      onClick: ($event) => {
                        launchMetric.value = opt.key;
                        hoveredLaunch.value = null;
                      }
                    }, toDisplayString(opt.label), 11, ["onClick"]);
                  }), 64))
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2, _c2, _d2, _e2, _f2;
          if (_push2) {
            if (__props.loading && !__props.data) {
              _push2(`<div class="h-44 flex items-center justify-center text-xs text-gray-400"${_scopeId}> \u52A0\u8F7D\u8D8B\u52BF\u6570\u636E\u4E2D\u2026 </div>`);
            } else {
              _push2(`<!--[--><div class="flex items-end gap-[3px] h-44 pt-2"${_scopeId}><!--[-->`);
              ssrRenderList(launchSeries.value, (item) => {
                var _a3;
                _push2(`<div class="flex-1 h-full flex items-end cursor-crosshair"${_scopeId}><div class="${ssrRenderClass([barClass(item.count, ((_a3 = hoveredLaunch.value) == null ? void 0 : _a3.date) === item.date, launchChartMeta.value.tone), "w-full rounded-t-sm transition-colors"])}" style="${ssrRenderStyle(barStyle(item.count, launchMax.value))}"${_scopeId}></div></div>`);
              });
              _push2(`<!--]--></div><div class="mt-2.5 flex justify-between text-[10px] text-gray-400 tabular-nums"${_scopeId}><span${_scopeId}>${ssrInterpolate(((_a2 = launchSeries.value[0]) == null ? void 0 : _a2.date) || "\u2014")}</span><span${_scopeId}>${ssrInterpolate(((_b2 = launchSeries.value[Math.floor(launchSeries.value.length / 2)]) == null ? void 0 : _b2.date) || "")}</span><span${_scopeId}>${ssrInterpolate(((_c2 = launchSeries.value[launchSeries.value.length - 1]) == null ? void 0 : _c2.date) || "\u2014")}</span></div><!--]-->`);
            }
          } else {
            return [
              __props.loading && !__props.data ? (openBlock(), createBlock("div", {
                key: 0,
                class: "h-44 flex items-center justify-center text-xs text-gray-400"
              }, " \u52A0\u8F7D\u8D8B\u52BF\u6570\u636E\u4E2D\u2026 ")) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                createVNode("div", {
                  class: "flex items-end gap-[3px] h-44 pt-2",
                  onMouseleave: ($event) => hoveredLaunch.value = null
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(launchSeries.value, (item) => {
                    var _a3;
                    return openBlock(), createBlock("div", {
                      key: item.date,
                      class: "flex-1 h-full flex items-end cursor-crosshair",
                      onMouseenter: ($event) => hoveredLaunch.value = item
                    }, [
                      createVNode("div", {
                        class: ["w-full rounded-t-sm transition-colors", barClass(item.count, ((_a3 = hoveredLaunch.value) == null ? void 0 : _a3.date) === item.date, launchChartMeta.value.tone)],
                        style: barStyle(item.count, launchMax.value)
                      }, null, 6)
                    ], 40, ["onMouseenter"]);
                  }), 128))
                ], 40, ["onMouseleave"]),
                createVNode("div", { class: "mt-2.5 flex justify-between text-[10px] text-gray-400 tabular-nums" }, [
                  createVNode("span", null, toDisplayString(((_d2 = launchSeries.value[0]) == null ? void 0 : _d2.date) || "\u2014"), 1),
                  createVNode("span", null, toDisplayString(((_e2 = launchSeries.value[Math.floor(launchSeries.value.length / 2)]) == null ? void 0 : _e2.date) || ""), 1),
                  createVNode("span", null, toDisplayString(((_f2 = launchSeries.value[launchSeries.value.length - 1]) == null ? void 0 : _f2.date) || "\u2014"), 1)
                ])
              ], 64))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/components/HoxiClientsOverviewTab.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "clients",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const activeTab = ref(parseClientsTab(route.query.tab));
    const pkgFilter = ref(parsePackageFilter(route.query.pkg));
    const days = ref(parseDaysWindow(route.query.days));
    const deviceSource = ref(parseDeviceSource(route.query.source));
    const deviceActivity = ref(parseActivityFilter(route.query.activity));
    const devicePlatform = ref(String(route.query.platform || ""));
    const deviceVersion = ref(String(route.query.version || ""));
    const devicesRefreshToken = ref(0);
    const devicesLoading = ref(false);
    const devicesBadgeCount = ref(void 0);
    const isGuideOpen = ref(false);
    const errorMsg = ref("");
    const overviewData = ref(null);
    const overviewLoading = ref(false);
    const overviewCacheKey = ref("");
    const distributionsData = ref(null);
    const distributionsLoading = ref(false);
    const distributionsCacheKey = ref("");
    const downloadsData = ref(null);
    const downloadsLoading = ref(false);
    const downloadsCacheKey = ref("");
    const lastDevicesGeneratedAt = ref("");
    const packageOptions = [
      { value: "all", label: "\u5168\u90E8" },
      { value: "desktop", label: "\u684C\u9762\u7AEF" },
      { value: "mobile", label: "\u79FB\u52A8\u7AEF" }
    ];
    const dayOptions = [7, 30, 90];
    let overviewSeq = 0;
    let distributionsSeq = 0;
    let downloadsSeq = 0;
    const syncUrlQuery = () => {
      const query = {};
      if (activeTab.value !== "overview") query.tab = activeTab.value;
      if (pkgFilter.value !== "all") query.pkg = pkgFilter.value;
      if (days.value !== 30) query.days = String(days.value);
      if (activeTab.value === "devices") {
        if (deviceSource.value !== "telemetry") query.source = deviceSource.value;
        if (deviceActivity.value !== "all") query.activity = deviceActivity.value;
        if (devicePlatform.value) query.platform = devicePlatform.value;
        if (deviceVersion.value) query.version = deviceVersion.value;
      }
      void router.replace({ query }).catch(() => {
      });
    };
    const loadOverview = async (force = false) => {
      var _a;
      const key = `${days.value}|${pkgFilter.value}`;
      if (!force && overviewData.value && overviewCacheKey.value === key) return;
      const seq = ++overviewSeq;
      overviewLoading.value = true;
      try {
        const res = await $fetch("/api/admin/hoxi/clients/overview", {
          query: { days: days.value, package: pkgFilter.value }
        });
        if (seq !== overviewSeq) return;
        overviewData.value = res;
        overviewCacheKey.value = key;
        errorMsg.value = "";
      } catch (err) {
        if (seq !== overviewSeq) return;
        errorMsg.value = ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || "\u52A0\u8F7D\u5BA2\u6237\u7AEF\u603B\u89C8\u6570\u636E\u5931\u8D25";
      } finally {
        if (seq === overviewSeq) overviewLoading.value = false;
      }
    };
    const loadDistributions = async (force = false) => {
      var _a;
      const key = `${days.value}|${pkgFilter.value}`;
      if (!force && distributionsData.value && distributionsCacheKey.value === key) return;
      const seq = ++distributionsSeq;
      distributionsLoading.value = true;
      try {
        const res = await $fetch("/api/admin/hoxi/clients/distributions", {
          query: { days: days.value, package: pkgFilter.value }
        });
        if (seq !== distributionsSeq) return;
        distributionsData.value = res;
        distributionsCacheKey.value = key;
        errorMsg.value = "";
      } catch (err) {
        if (seq !== distributionsSeq) return;
        errorMsg.value = ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || "\u52A0\u8F7D\u7248\u672C\u4E0E\u5E73\u53F0\u5206\u5E03\u5931\u8D25";
      } finally {
        if (seq === distributionsSeq) distributionsLoading.value = false;
      }
    };
    const loadDownloads = async (force = false) => {
      var _a;
      const key = `${days.value}`;
      if (!force && downloadsData.value && downloadsCacheKey.value === key) return;
      const seq = ++downloadsSeq;
      downloadsLoading.value = true;
      try {
        const res = await $fetch("/api/admin/hoxi/clients/downloads", {
          query: { days: days.value }
        });
        if (seq !== downloadsSeq) return;
        downloadsData.value = res;
        downloadsCacheKey.value = key;
        errorMsg.value = "";
      } catch (err) {
        if (seq !== downloadsSeq) return;
        errorMsg.value = ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || "\u52A0\u8F7D\u4E0B\u8F7D\u4E0E\u65E5\u5FD7\u8BCA\u65AD\u5931\u8D25";
      } finally {
        if (seq === downloadsSeq) downloadsLoading.value = false;
      }
    };
    const ensureActiveTabLoaded = async (force = false) => {
      if (activeTab.value === "overview") {
        await loadOverview(force);
      } else if (activeTab.value === "distributions") {
        await loadDistributions(force);
      } else if (activeTab.value === "downloads") {
        await loadDownloads(force);
      } else if (activeTab.value === "devices" && force) {
        devicesRefreshToken.value += 1;
      }
    };
    const switchTab = (tab) => {
      if (activeTab.value === tab) return;
      activeTab.value = tab;
      syncUrlQuery();
      void ensureActiveTabLoaded(false);
    };
    const changePackage = (next) => {
      if (pkgFilter.value === next) return;
      pkgFilter.value = next;
      devicesBadgeCount.value = void 0;
      syncUrlQuery();
      void ensureActiveTabLoaded(false);
    };
    const changeDays = (next) => {
      if (days.value === next) return;
      days.value = next;
      syncUrlQuery();
      void ensureActiveTabLoaded(false);
    };
    const refreshActiveTab = () => {
      void ensureActiveTabLoaded(true);
    };
    const onDrillDevices = (payload) => {
      deviceSource.value = payload.source;
      deviceActivity.value = payload.activity;
      devicePlatform.value = "";
      deviceVersion.value = "";
      activeTab.value = "devices";
      syncUrlQuery();
    };
    const onInspectVersion = (payload) => {
      if (payload.package === "desktop" || payload.package === "mobile") {
        pkgFilter.value = payload.package;
      }
      deviceSource.value = "telemetry";
      deviceActivity.value = "all";
      devicePlatform.value = "";
      deviceVersion.value = payload.version;
      activeTab.value = "devices";
      syncUrlQuery();
    };
    const onInspectPlatform = (payload) => {
      if (payload.package === "desktop" || payload.package === "mobile") {
        pkgFilter.value = payload.package;
      }
      deviceSource.value = "telemetry";
      deviceActivity.value = "all";
      deviceVersion.value = "";
      devicePlatform.value = payload.platform;
      activeTab.value = "devices";
      syncUrlQuery();
    };
    const onUpdateSource = (value) => {
      deviceSource.value = value;
      syncUrlQuery();
    };
    const onUpdateActivity = (value) => {
      deviceActivity.value = value;
      syncUrlQuery();
    };
    const onUpdatePlatform = (value) => {
      devicePlatform.value = value;
      syncUrlQuery();
    };
    const onUpdateVersion = (value) => {
      deviceVersion.value = value;
      syncUrlQuery();
    };
    const onDevicesLoaded = (payload) => {
      devicesBadgeCount.value = payload.total;
      lastDevicesGeneratedAt.value = payload.generatedAt;
    };
    const isCurrentTabLoading = computed(() => {
      if (activeTab.value === "overview") return overviewLoading.value;
      if (activeTab.value === "devices") return devicesLoading.value;
      if (activeTab.value === "distributions") return distributionsLoading.value;
      if (activeTab.value === "downloads") return downloadsLoading.value;
      return false;
    });
    const lastGeneratedAt = computed(() => {
      var _a, _b, _c;
      if (activeTab.value === "overview") return ((_a = overviewData.value) == null ? void 0 : _a.generatedAt) || "";
      if (activeTab.value === "distributions") return ((_b = distributionsData.value) == null ? void 0 : _b.generatedAt) || "";
      if (activeTab.value === "downloads") return ((_c = downloadsData.value) == null ? void 0 : _c.generatedAt) || "";
      return lastDevicesGeneratedAt.value;
    });
    const tabs = computed(() => {
      var _a;
      const overviewTotal = overviewData.value ? overviewData.value.telemetry.available ? overviewData.value.telemetry.installsTotal : overviewData.value.authorized.total : void 0;
      const deviceCount = (_a = devicesBadgeCount.value) != null ? _a : overviewTotal;
      return [
        { key: "overview", label: "\u603B\u89C8\u4E0E\u8D8B\u52BF", icon: "ph:chart-line-up" },
        {
          key: "devices",
          label: "\u8BBE\u5907\u660E\u7EC6",
          icon: "ph:devices",
          badge: deviceCount !== void 0 ? formatClientNumber(deviceCount) : void 0
        },
        { key: "distributions", label: "\u7248\u672C\u4E0E\u5E73\u53F0", icon: "ph:stack" },
        { key: "downloads", label: "\u4E0B\u8F7D\u4E0E\u65E5\u5FD7", icon: "ph:cloud-arrow-down" }
      ];
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UAlert = _sfc_main$z;
      const _component_UCard = _sfc_main$q;
      const _component_UIcon = _sfc_main$10;
      const _component_UButton = _sfc_main$X;
      const _component_UModal = _sfc_main$L;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}>`);
      if (errorMsg.value) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          variant: "subtle",
          title: "\u8BF7\u6C42\u5F02\u5E38",
          description: errorMsg.value
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"${_scopeId}><div${_scopeId}><h2 class="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:desktop",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>\u5BA2\u6237\u7AEF\u89C2\u6D4B</span></h2><p class="mt-1 text-sm text-gray-500 dark:text-gray-400"${_scopeId}> \u89C2\u6D4B Hoxi \u684C\u9762\u4E0E\u79FB\u52A8\u5BA2\u6237\u7AEF\u7684\u65E5\u6D3B / \u5468\u6D3B / \u6708\u6D3B\u8BBE\u5907\u3001\u7248\u672C\u8986\u76D6\u3001\u5E73\u53F0\u67B6\u6784\u4E0E Release \u4E0B\u8F7D\u91CF\u3002 </p></div><div class="flex flex-wrap items-center gap-2 shrink-0"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              icon: "ph:info",
              size: "sm",
              onClick: ($event) => isGuideOpen.value = true
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u53E3\u5F84\u8BF4\u660E `);
                } else {
                  return [
                    createTextVNode(" \u53E3\u5F84\u8BF4\u660E ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              icon: "ph:arrow-counter-clockwise",
              size: "sm",
              loading: isCurrentTabLoading.value,
              onClick: refreshActiveTab
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u5237\u65B0 `);
                } else {
                  return [
                    createTextVNode(" \u5237\u65B0 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, [
                createVNode("div", null, [
                  createVNode("h2", { class: "text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:desktop",
                      class: "w-5 h-5 text-blue-500"
                    }),
                    createVNode("span", null, "\u5BA2\u6237\u7AEF\u89C2\u6D4B")
                  ]),
                  createVNode("p", { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, " \u89C2\u6D4B Hoxi \u684C\u9762\u4E0E\u79FB\u52A8\u5BA2\u6237\u7AEF\u7684\u65E5\u6D3B / \u5468\u6D3B / \u6708\u6D3B\u8BBE\u5907\u3001\u7248\u672C\u8986\u76D6\u3001\u5E73\u53F0\u67B6\u6784\u4E0E Release \u4E0B\u8F7D\u91CF\u3002 ")
                ]),
                createVNode("div", { class: "flex flex-wrap items-center gap-2 shrink-0" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:info",
                    size: "sm",
                    onClick: ($event) => isGuideOpen.value = true
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u53E3\u5F84\u8BF4\u660E ")
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "outline",
                    icon: "ph:arrow-counter-clockwise",
                    size: "sm",
                    loading: isCurrentTabLoading.value,
                    onClick: refreshActiveTab
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u5237\u65B0 ")
                    ]),
                    _: 1
                  }, 8, ["loading"])
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-gray-800"${_scopeId}><div class="flex flex-wrap items-center gap-2"${_scopeId}>`);
            if (activeTab.value !== "downloads") {
              _push2(`<!--[-->`);
              ssrRenderList(packageOptions, (opt) => {
                _push2(ssrRenderComponent(_component_UButton, {
                  key: opt.value,
                  color: pkgFilter.value === opt.value ? "primary" : "neutral",
                  variant: pkgFilter.value === opt.value ? "solid" : "outline",
                  size: "xs",
                  onClick: ($event) => changePackage(opt.value)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(opt.label)}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(opt.label), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            if (activeTab.value !== "devices" && activeTab.value !== "downloads") {
              _push2(`<span class="w-px h-4 bg-gray-200 dark:bg-gray-700"${_scopeId}></span>`);
            } else {
              _push2(`<!---->`);
            }
            if (activeTab.value !== "devices") {
              _push2(`<!--[-->`);
              ssrRenderList(dayOptions, (opt) => {
                _push2(ssrRenderComponent(_component_UButton, {
                  key: opt,
                  color: days.value === opt ? "primary" : "neutral",
                  variant: days.value === opt ? "solid" : "outline",
                  size: "xs",
                  onClick: ($event) => changeDays(opt)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u8FD1 ${ssrInterpolate(opt)} \u5929 `);
                    } else {
                      return [
                        createTextVNode(" \u8FD1 " + toDisplayString(opt) + " \u5929 ", 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="text-xs text-gray-500 dark:text-gray-400"${_scopeId}>`);
            if (lastGeneratedAt.value) {
              _push2(`<span${_scopeId}>\u751F\u6210\u4E8E ${ssrInterpolate(unref(formatClientDateTime)(lastGeneratedAt.value))}</span>`);
            } else {
              _push2(`<!---->`);
            }
            if (((_a = overviewData.value) == null ? void 0 : _a.launches.truncated) && activeTab.value === "overview") {
              _push2(`<span class="text-amber-500"${_scopeId}> \xB7 \u65E5\u5FD7\u626B\u63CF\u5DF2\u8FBE\u4E0A\u9650 </span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="pt-4 flex flex-wrap items-center gap-2"${_scopeId}><!--[-->`);
            ssrRenderList(tabs.value, (tab) => {
              _push2(`<button type="button" class="${ssrRenderClass([
                activeTab.value === tab.key ? "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800",
                "inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors"
              ])}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: tab.icon,
                class: "w-4 h-4"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(tab.label)}</span>`);
              if (tab.badge !== void 0) {
                _push2(`<span class="px-1.5 py-0.2 rounded-full text-[10px] font-mono tabular-nums bg-gray-200/70 dark:bg-gray-700 text-gray-700 dark:text-gray-200"${_scopeId}>${ssrInterpolate(tab.badge)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</button>`);
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-gray-800" }, [
                createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                  activeTab.value !== "downloads" ? (openBlock(), createBlock(Fragment, { key: 0 }, renderList(packageOptions, (opt) => {
                    return createVNode(_component_UButton, {
                      key: opt.value,
                      color: pkgFilter.value === opt.value ? "primary" : "neutral",
                      variant: pkgFilter.value === opt.value ? "solid" : "outline",
                      size: "xs",
                      onClick: ($event) => changePackage(opt.value)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(opt.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["color", "variant", "onClick"]);
                  }), 64)) : createCommentVNode("", true),
                  activeTab.value !== "devices" && activeTab.value !== "downloads" ? (openBlock(), createBlock("span", {
                    key: 1,
                    class: "w-px h-4 bg-gray-200 dark:bg-gray-700"
                  })) : createCommentVNode("", true),
                  activeTab.value !== "devices" ? (openBlock(), createBlock(Fragment, { key: 2 }, renderList(dayOptions, (opt) => {
                    return createVNode(_component_UButton, {
                      key: opt,
                      color: days.value === opt ? "primary" : "neutral",
                      variant: days.value === opt ? "solid" : "outline",
                      size: "xs",
                      onClick: ($event) => changeDays(opt)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u8FD1 " + toDisplayString(opt) + " \u5929 ", 1)
                      ]),
                      _: 2
                    }, 1032, ["color", "variant", "onClick"]);
                  }), 64)) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "text-xs text-gray-500 dark:text-gray-400" }, [
                  lastGeneratedAt.value ? (openBlock(), createBlock("span", { key: 0 }, "\u751F\u6210\u4E8E " + toDisplayString(unref(formatClientDateTime)(lastGeneratedAt.value)), 1)) : createCommentVNode("", true),
                  ((_b = overviewData.value) == null ? void 0 : _b.launches.truncated) && activeTab.value === "overview" ? (openBlock(), createBlock("span", {
                    key: 1,
                    class: "text-amber-500"
                  }, " \xB7 \u65E5\u5FD7\u626B\u63CF\u5DF2\u8FBE\u4E0A\u9650 ")) : createCommentVNode("", true)
                ])
              ]),
              createVNode("div", { class: "pt-4 flex flex-wrap items-center gap-2" }, [
                (openBlock(true), createBlock(Fragment, null, renderList(tabs.value, (tab) => {
                  return openBlock(), createBlock("button", {
                    key: tab.key,
                    type: "button",
                    class: [
                      "inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors",
                      activeTab.value === tab.key ? "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800" : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
                    ],
                    onClick: ($event) => switchTab(tab.key)
                  }, [
                    createVNode(_component_UIcon, {
                      name: tab.icon,
                      class: "w-4 h-4"
                    }, null, 8, ["name"]),
                    createVNode("span", null, toDisplayString(tab.label), 1),
                    tab.badge !== void 0 ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "px-1.5 py-0.2 rounded-full text-[10px] font-mono tabular-nums bg-gray-200/70 dark:bg-gray-700 text-gray-700 dark:text-gray-200"
                    }, toDisplayString(tab.badge), 1)) : createCommentVNode("", true)
                  ], 10, ["onClick"]);
                }), 128))
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      if (activeTab.value === "overview") {
        _push(ssrRenderComponent(_sfc_main$1, {
          data: overviewData.value,
          days: days.value,
          loading: overviewLoading.value,
          onDrillDevices
        }, null, _parent));
      } else if (activeTab.value === "devices") {
        _push(ssrRenderComponent(_sfc_main$4, {
          pkg: pkgFilter.value,
          source: deviceSource.value,
          activity: deviceActivity.value,
          platform: devicePlatform.value,
          version: deviceVersion.value,
          "refresh-token": devicesRefreshToken.value,
          "onUpdate:source": onUpdateSource,
          "onUpdate:activity": onUpdateActivity,
          "onUpdate:platform": onUpdatePlatform,
          "onUpdate:version": onUpdateVersion,
          onLoadingChange: ($event) => devicesLoading.value = $event,
          onLoaded: onDevicesLoaded
        }, null, _parent));
      } else if (activeTab.value === "distributions") {
        _push(ssrRenderComponent(_sfc_main$3, {
          data: distributionsData.value,
          days: days.value,
          loading: distributionsLoading.value,
          onInspectVersion,
          onInspectPlatform
        }, null, _parent));
      } else if (activeTab.value === "downloads") {
        _push(ssrRenderComponent(_sfc_main$2, {
          data: downloadsData.value,
          days: days.value,
          loading: downloadsLoading.value
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UModal, {
        open: isGuideOpen.value,
        "onUpdate:open": ($event) => isGuideOpen.value = $event,
        title: "\u6570\u636E\u53E3\u5F84\u8BF4\u660E"
      }, {
        body: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<ul class="space-y-2.5 text-xs text-gray-600 dark:text-gray-300 leading-6 list-disc pl-5 py-1"${_scopeId}><li${_scopeId}><strong${_scopeId}>\u65E5\u6D3B / \u5468\u6D3B / \u6708\u6D3B\u7EDF\u4E00\u53E3\u5F84</strong>\uFF1A\u65E5\u6D3B (DAU) \u4E3A\u5317\u4EAC\u65F6\u95F4\u4ECA\u65E5 00:00 \u81F3\u4ECA\u6D3B\u8DC3\uFF1B\u5468\u6D3B (WAU) \u4E3A\u6EDA\u52A8\u8FD1 7 \u5929\u6D3B\u8DC3\uFF1B\u6708\u6D3B (MAU) \u4E3A\u6EDA\u52A8\u8FD1 30 \u5929\u6D3B\u8DC3\uFF1B\u6C89\u9ED8\u4E3A\u8D85\u8FC7 30 \u5929\u672A\u6D3B\u8DC3\u3002\u6982\u89C8\u5361\u7247\u4E0E\u8BBE\u5907\u660E\u7EC6\u7B5B\u9009\u5171\u4EAB\u540C\u4E00\u65F6\u95F4\u8FB9\u754C\u3002</li><li${_scopeId}><strong${_scopeId}>\u5B89\u88C5\u8BBE\u5907\uFF08\u533F\u540D\u9065\u6D4B\uFF09</strong>\uFF1A\u8F6F\u4EF6\u542F\u52A8\u65F6\u4E0A\u62A5\u968F\u673A <span class="font-mono"${_scopeId}>installId</span> \u4E0E\u7248\u672C\u3001\u7CFB\u7EDF\u67B6\u6784\uFF0C\u8986\u76D6\u672A\u767B\u5F55\u4E0E\u5DF2\u767B\u5F55\u5168\u91CF\u8BBE\u5907\uFF1B\u540C\u4E00 <span class="font-mono"${_scopeId}>installId</span> 10 \u5206\u949F\u5185\u91CD\u590D launch \u53BB\u91CD\uFF0C\u643A\u5E26\u8BBE\u5907\u4EE4\u724C\u65F6\u81EA\u52A8\u5173\u8054\u8D26\u53F7\u3002</li><li${_scopeId}><strong${_scopeId}>\u6388\u6743\u8BBE\u5907\uFF08\u8D26\u53F7\u4EE4\u724C\uFF09</strong>\uFF1A\u6765\u81EA\u300C\u4E00\u952E\u6388\u6743\u300D\u7B7E\u53D1\u7684\u8BBE\u5907\u4EE4\u724C\uFF08<span class="font-mono"${_scopeId}>hoxi_desktop_device:&lt;\u5E73\u53F0&gt;</span>\uFF09\uFF0C\u6309\u6700\u8FD1\u6821\u9A8C\u65F6\u95F4 <span class="font-mono"${_scopeId}>last_used_at</span> \u7EDF\u8BA1\u6D3B\u8DC3\uFF1B\u5DF2\u540A\u9500\u6216\u5DF2\u8FC7\u671F\u4EE4\u724C\u4E0D\u8BA1\u5165\u65E5\u6D3B / \u5468\u6D3B / \u6708\u6D3B\u3002</li><li${_scopeId}><strong${_scopeId}>installId \u91CD\u7F6E\u8BF4\u660E</strong>\uFF1A\u91CD\u88C5\u6216\u5220\u9664 <span class="font-mono"${_scopeId}>~/.hoxi/device-id</span> \u4F1A\u751F\u6210\u65B0\u7684\u533F\u540D ID \u5E76\u8BA1\u4E3A\u65B0\u5B89\u88C5\u3002</li><li${_scopeId}><strong${_scopeId}>\u542F\u52A8\u68C0\u67E5\u4E0E\u7248\u672C\u5206\u5E03</strong>\uFF1A\u5347\u7EA7\u63A5\u53E3 <span class="font-mono"${_scopeId}>/api/hoxi/upgrade</span> \u65E5\u5FD7\u5DF2\u5254\u9664\u6D4F\u89C8\u5668 UA\uFF0C\u5E26 60 \u79D2\u7F13\u5B58\uFF1B\u7248\u672C\u4E0E\u5E73\u53F0\u5206\u5E03\u4F18\u5148\u5C55\u793A\u5BA2\u6237\u7AEF\u9065\u6D4B\u53BB\u91CD\u7ED3\u679C\u3002</li><li${_scopeId}><strong${_scopeId}>\u66F4\u65B0\u8F6E\u8BE2\u4E0E\u4E0B\u8F7D\u91CF</strong>\uFF1AmacOS Sparkle \u8F6E\u8BE2 <span class="font-mono"${_scopeId}>appcast.xml</span> \u8BA1\u4E3A\u66F4\u65B0\u68C0\u67E5\uFF1B\u4E0B\u8F7D\u91CF\u53D6\u81EA GitHub Releases \u5B98\u65B9\u8D44\u4EA7\u8BA1\u6570\uFF0810 \u5206\u949F\u670D\u52A1\u7AEF\u7F13\u5B58\uFF09\uFF0C\u4E0E\u7AD9\u70B9\u542F\u52A8\u65E5\u5FD7\u5206\u5C5E\u4E24\u5957\u53E3\u5F84\u3002</li></ul>`);
          } else {
            return [
              createVNode("ul", { class: "space-y-2.5 text-xs text-gray-600 dark:text-gray-300 leading-6 list-disc pl-5 py-1" }, [
                createVNode("li", null, [
                  createVNode("strong", null, "\u65E5\u6D3B / \u5468\u6D3B / \u6708\u6D3B\u7EDF\u4E00\u53E3\u5F84"),
                  createTextVNode("\uFF1A\u65E5\u6D3B (DAU) \u4E3A\u5317\u4EAC\u65F6\u95F4\u4ECA\u65E5 00:00 \u81F3\u4ECA\u6D3B\u8DC3\uFF1B\u5468\u6D3B (WAU) \u4E3A\u6EDA\u52A8\u8FD1 7 \u5929\u6D3B\u8DC3\uFF1B\u6708\u6D3B (MAU) \u4E3A\u6EDA\u52A8\u8FD1 30 \u5929\u6D3B\u8DC3\uFF1B\u6C89\u9ED8\u4E3A\u8D85\u8FC7 30 \u5929\u672A\u6D3B\u8DC3\u3002\u6982\u89C8\u5361\u7247\u4E0E\u8BBE\u5907\u660E\u7EC6\u7B5B\u9009\u5171\u4EAB\u540C\u4E00\u65F6\u95F4\u8FB9\u754C\u3002")
                ]),
                createVNode("li", null, [
                  createVNode("strong", null, "\u5B89\u88C5\u8BBE\u5907\uFF08\u533F\u540D\u9065\u6D4B\uFF09"),
                  createTextVNode("\uFF1A\u8F6F\u4EF6\u542F\u52A8\u65F6\u4E0A\u62A5\u968F\u673A "),
                  createVNode("span", { class: "font-mono" }, "installId"),
                  createTextVNode(" \u4E0E\u7248\u672C\u3001\u7CFB\u7EDF\u67B6\u6784\uFF0C\u8986\u76D6\u672A\u767B\u5F55\u4E0E\u5DF2\u767B\u5F55\u5168\u91CF\u8BBE\u5907\uFF1B\u540C\u4E00 "),
                  createVNode("span", { class: "font-mono" }, "installId"),
                  createTextVNode(" 10 \u5206\u949F\u5185\u91CD\u590D launch \u53BB\u91CD\uFF0C\u643A\u5E26\u8BBE\u5907\u4EE4\u724C\u65F6\u81EA\u52A8\u5173\u8054\u8D26\u53F7\u3002")
                ]),
                createVNode("li", null, [
                  createVNode("strong", null, "\u6388\u6743\u8BBE\u5907\uFF08\u8D26\u53F7\u4EE4\u724C\uFF09"),
                  createTextVNode("\uFF1A\u6765\u81EA\u300C\u4E00\u952E\u6388\u6743\u300D\u7B7E\u53D1\u7684\u8BBE\u5907\u4EE4\u724C\uFF08"),
                  createVNode("span", { class: "font-mono" }, "hoxi_desktop_device:<\u5E73\u53F0>"),
                  createTextVNode("\uFF09\uFF0C\u6309\u6700\u8FD1\u6821\u9A8C\u65F6\u95F4 "),
                  createVNode("span", { class: "font-mono" }, "last_used_at"),
                  createTextVNode(" \u7EDF\u8BA1\u6D3B\u8DC3\uFF1B\u5DF2\u540A\u9500\u6216\u5DF2\u8FC7\u671F\u4EE4\u724C\u4E0D\u8BA1\u5165\u65E5\u6D3B / \u5468\u6D3B / \u6708\u6D3B\u3002")
                ]),
                createVNode("li", null, [
                  createVNode("strong", null, "installId \u91CD\u7F6E\u8BF4\u660E"),
                  createTextVNode("\uFF1A\u91CD\u88C5\u6216\u5220\u9664 "),
                  createVNode("span", { class: "font-mono" }, "~/.hoxi/device-id"),
                  createTextVNode(" \u4F1A\u751F\u6210\u65B0\u7684\u533F\u540D ID \u5E76\u8BA1\u4E3A\u65B0\u5B89\u88C5\u3002")
                ]),
                createVNode("li", null, [
                  createVNode("strong", null, "\u542F\u52A8\u68C0\u67E5\u4E0E\u7248\u672C\u5206\u5E03"),
                  createTextVNode("\uFF1A\u5347\u7EA7\u63A5\u53E3 "),
                  createVNode("span", { class: "font-mono" }, "/api/hoxi/upgrade"),
                  createTextVNode(" \u65E5\u5FD7\u5DF2\u5254\u9664\u6D4F\u89C8\u5668 UA\uFF0C\u5E26 60 \u79D2\u7F13\u5B58\uFF1B\u7248\u672C\u4E0E\u5E73\u53F0\u5206\u5E03\u4F18\u5148\u5C55\u793A\u5BA2\u6237\u7AEF\u9065\u6D4B\u53BB\u91CD\u7ED3\u679C\u3002")
                ]),
                createVNode("li", null, [
                  createVNode("strong", null, "\u66F4\u65B0\u8F6E\u8BE2\u4E0E\u4E0B\u8F7D\u91CF"),
                  createTextVNode("\uFF1AmacOS Sparkle \u8F6E\u8BE2 "),
                  createVNode("span", { class: "font-mono" }, "appcast.xml"),
                  createTextVNode(" \u8BA1\u4E3A\u66F4\u65B0\u68C0\u67E5\uFF1B\u4E0B\u8F7D\u91CF\u53D6\u81EA GitHub Releases \u5B98\u65B9\u8D44\u4EA7\u8BA1\u6570\uFF0810 \u5206\u949F\u670D\u52A1\u7AEF\u7F13\u5B58\uFF09\uFF0C\u4E0E\u7AD9\u70B9\u542F\u52A8\u65E5\u5FD7\u5206\u5C5E\u4E24\u5957\u53E3\u5F84\u3002")
                ])
              ])
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-end w-full"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "xs",
              onClick: ($event) => isGuideOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u77E5\u9053\u4E86 `);
                } else {
                  return [
                    createTextVNode(" \u77E5\u9053\u4E86 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-end w-full" }, [
                createVNode(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  size: "xs",
                  onClick: ($event) => isGuideOpen.value = false
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u77E5\u9053\u4E86 ")
                  ]),
                  _: 1
                }, 8, ["onClick"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/pages/clients.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=clients-HFiuZEeD.mjs.map
