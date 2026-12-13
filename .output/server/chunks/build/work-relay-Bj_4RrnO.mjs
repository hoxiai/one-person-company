import { aq as _sfc_main$z, a0 as _sfc_main$q, n as _sfc_main$10, _ as _sfc_main$R, e as _sfc_main$X, g as _sfc_main$D, i as _sfc_main$L } from './server.mjs';
import { defineComponent, ref, computed, mergeProps, withCtx, unref, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, watch, withKeys, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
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

const MIB = 1024 * 1024;
const WORK_RELAY_LIMIT_BOUNDS = {
  portalFileBytes: {
    default: 5 * MIB
  },
  proxyBodyBytes: {
    default: 16 * MIB
  },
  fileTimeoutSeconds: {
    default: 45
  }
};
const DEFAULT_WORK_RELAY_LIMITS = {
  maxPortalFileBytes: WORK_RELAY_LIMIT_BOUNDS.portalFileBytes.default,
  maxProxyBodyBytes: WORK_RELAY_LIMIT_BOUNDS.proxyBodyBytes.default,
  fileTimeoutSeconds: WORK_RELAY_LIMIT_BOUNDS.fileTimeoutSeconds.default
};
function formatMiBLabel(bytes) {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return "\u9ED8\u8BA4";
  const mib = bytes / MIB;
  if (Number.isInteger(mib)) return `${mib} MiB`;
  return `${mib.toFixed(1)} MiB`;
}
function bytesToMiBNumber(bytes) {
  if (bytes === null || bytes === void 0 || !Number.isFinite(bytes) || bytes <= 0) return null;
  return Math.round(bytes / MIB * 100) / 100;
}
function mibToBytes(mib) {
  if (mib === null || mib === void 0 || String(mib).trim() === "") return null;
  const n = Number(mib);
  if (!Number.isFinite(n)) return Number.NaN;
  return Math.round(n * MIB);
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "HoxiWorkRelayUserModal",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean },
    editingItem: {}
  },
  emits: ["update:open", "saved"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const saving = ref(false);
    const modalError = ref("");
    const userSearchQuery = ref("");
    const searchingUsers = ref(false);
    const userCandidates = ref([]);
    const selectedUserLabel = ref("");
    const form = ref({
      userId: 0,
      portalFileMiB: "15",
      proxyBodyMiB: "24",
      fileTimeoutSeconds: "120",
      expiresAtLocal: "",
      note: ""
    });
    function isoToDatetimeLocal(iso) {
      if (!iso) return "";
      const d = new Date(iso);
      if (!Number.isFinite(d.getTime())) return "";
      const pad = (n) => String(n).padStart(2, "0");
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }
    watch(
      () => [props.open, props.editingItem],
      ([isOpen, item]) => {
        if (!isOpen) return;
        modalError.value = "";
        userSearchQuery.value = "";
        userCandidates.value = [];
        if (item) {
          selectedUserLabel.value = `${item.nickname || item.email || `\u7528\u6237 #${item.userId}`} (#${item.userId})`;
          form.value = {
            userId: item.userId,
            portalFileMiB: item.maxPortalFileBytes ? String(bytesToMiBNumber(item.maxPortalFileBytes)) : "",
            proxyBodyMiB: item.maxProxyBodyBytes ? String(bytesToMiBNumber(item.maxProxyBodyBytes)) : "",
            fileTimeoutSeconds: item.fileTimeoutSeconds ? String(item.fileTimeoutSeconds) : "",
            expiresAtLocal: isoToDatetimeLocal(item.expiresAt),
            note: item.note || ""
          };
        } else {
          selectedUserLabel.value = "";
          form.value = {
            userId: 0,
            portalFileMiB: "15",
            proxyBodyMiB: "24",
            fileTimeoutSeconds: "120",
            expiresAtLocal: "",
            note: ""
          };
        }
      }
    );
    function applyPreset(portalMiB, proxyMiB, timeoutSec) {
      form.value.portalFileMiB = String(portalMiB);
      form.value.proxyBodyMiB = String(proxyMiB);
      form.value.fileTimeoutSeconds = String(timeoutSec);
    }
    async function searchUsers() {
      var _a, _b;
      const q = String((_a = userSearchQuery.value) != null ? _a : "").trim();
      if (!q) {
        userCandidates.value = [];
        return;
      }
      searchingUsers.value = true;
      modalError.value = "";
      try {
        const res = await $fetch("/api/admin/hoxi/work-relay/users/search", {
          query: { q }
        });
        userCandidates.value = res.list || [];
        if (userCandidates.value.length === 1) {
          selectCandidate(userCandidates.value[0]);
        }
      } catch (err) {
        modalError.value = ((_b = err == null ? void 0 : err.data) == null ? void 0 : _b.message) || (err == null ? void 0 : err.message) || "\u641C\u7D22\u7528\u6237\u5931\u8D25";
      } finally {
        searchingUsers.value = false;
      }
    }
    function selectCandidate(cand) {
      form.value.userId = cand.userId;
      selectedUserLabel.value = `${cand.nickname || cand.username || cand.email} (${cand.email || "\u65E0\u90AE\u7BB1"}, #${cand.userId})`;
    }
    async function submit() {
      var _a, _b, _c, _d;
      modalError.value = "";
      if (!form.value.userId || form.value.userId <= 0) {
        modalError.value = "\u8BF7\u5148\u67E5\u627E\u5E76\u9009\u62E9\u4E00\u4E2A\u76EE\u6807\u7528\u6237";
        return;
      }
      const maxPortalFileBytes = mibToBytes(form.value.portalFileMiB);
      const maxProxyBodyBytes = mibToBytes(form.value.proxyBodyMiB);
      const rawTimeout = String((_a = form.value.fileTimeoutSeconds) != null ? _a : "").trim();
      const fileTimeoutSeconds = rawTimeout ? Number(rawTimeout) : null;
      const rawExpires = String((_b = form.value.expiresAtLocal) != null ? _b : "").trim();
      let expiresAt = null;
      if (rawExpires) {
        const parsedTs = Date.parse(rawExpires);
        if (!Number.isFinite(parsedTs)) {
          modalError.value = "\u5230\u671F\u65F6\u95F4\u683C\u5F0F\u65E0\u6548\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9";
          return;
        }
        expiresAt = new Date(parsedTs).toISOString();
      }
      saving.value = true;
      try {
        const res = await $fetch("/api/admin/hoxi/work-relay/users", {
          method: "PUT",
          body: {
            userId: form.value.userId,
            maxPortalFileBytes,
            maxProxyBodyBytes,
            fileTimeoutSeconds,
            expiresAt,
            note: String((_c = form.value.note) != null ? _c : "").trim()
          }
        });
        emit("saved", res.item);
        emit("update:open", false);
      } catch (err) {
        modalError.value = ((_d = err == null ? void 0 : err.data) == null ? void 0 : _d.message) || (err == null ? void 0 : err.message) || "\u4FDD\u5B58\u7528\u6237\u9650\u989D\u5931\u8D25";
      } finally {
        saving.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UModal = _sfc_main$L;
      const _component_UAlert = _sfc_main$z;
      const _component_UInput = _sfc_main$D;
      const _component_UButton = _sfc_main$X;
      const _component_UBadge = _sfc_main$R;
      _push(ssrRenderComponent(_component_UModal, mergeProps({
        open: __props.open,
        title: __props.editingItem ? `\u7F16\u8F91\u7528\u6237 #${form.value.userId} \u4E2D\u7EE7\u9650\u989D` : "\u65B0\u589E\u6307\u5B9A\u7528\u6237\u4E2D\u7EE7\u9650\u989D",
        "onUpdate:open": ($event) => emit("update:open", $event)
      }, _attrs), {
        body: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="space-y-4"${_scopeId}>`);
            if (modalError.value) {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "error",
                variant: "subtle",
                title: "\u6821\u9A8C\u5931\u8D25",
                description: modalError.value
              }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (!__props.editingItem) {
              _push2(`<div class="space-y-2"${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300"${_scopeId}> \u641C\u7D22\u5E76\u9009\u62E9 Hoxi \u7528\u6237 </label><div class="flex gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UInput, {
                modelValue: userSearchQuery.value,
                "onUpdate:modelValue": ($event) => userSearchQuery.value = $event,
                size: "sm",
                class: "flex-1",
                placeholder: "\u8F93\u5165\u90AE\u7BB1\u3001\u7528\u6237\u540D\u3001\u6635\u79F0\u6216\u7528\u6237 ID",
                onKeyup: searchUsers
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "outline",
                size: "sm",
                icon: "ph:magnifying-glass",
                loading: searchingUsers.value,
                onClick: searchUsers
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u67E5\u627E `);
                  } else {
                    return [
                      createTextVNode(" \u67E5\u627E ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div>`);
              if (userCandidates.value.length) {
                _push2(`<div class="max-h-40 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
                ssrRenderList(userCandidates.value, (cand) => {
                  _push2(`<button type="button" class="${ssrRenderClass([form.value.userId === cand.userId ? "bg-blue-50 dark:bg-blue-950/60" : "", "w-full px-3 py-2 text-left text-xs hover:bg-blue-50/70 dark:hover:bg-blue-950/40 flex items-center justify-between gap-2 transition-colors"])}"${_scopeId}><div class="min-w-0"${_scopeId}><div class="font-medium text-gray-900 dark:text-white truncate"${_scopeId}>${ssrInterpolate(cand.nickname || cand.username || cand.email)} <span class="font-mono text-gray-400"${_scopeId}>#${ssrInterpolate(cand.userId)}</span></div><div class="text-[11px] text-gray-400 truncate"${_scopeId}>${ssrInterpolate(cand.email)}`);
                  if (cand.username) {
                    _push2(`<span${_scopeId}> \xB7 @${ssrInterpolate(cand.username)}</span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div></div>`);
                  if (form.value.userId === cand.userId) {
                    _push2(ssrRenderComponent(_component_UBadge, {
                      color: "info",
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`\u5DF2\u9009`);
                        } else {
                          return [
                            createTextVNode("\u5DF2\u9009")
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</button>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (selectedUserLabel.value) {
                _push2(`<div class="text-xs text-blue-600 dark:text-blue-400"${_scopeId}> \u5F53\u524D\u5DF2\u9009\uFF1A${ssrInterpolate(selectedUserLabel.value)}</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="space-y-1.5"${_scopeId}><div class="text-xs font-medium text-gray-700 dark:text-gray-300"${_scopeId}>\u5FEB\u6377\u9884\u8BBE</div><div class="flex flex-wrap gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "xs",
              onClick: ($event) => applyPreset(10, 20, 90)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u6807\u51C6\u589E\u5F3A\uFF0810 MiB \u9644\u4EF6 / 20 MiB \u8BF7\u6C42 / 90s\uFF09 `);
                } else {
                  return [
                    createTextVNode(" \u6807\u51C6\u589E\u5F3A\uFF0810 MiB \u9644\u4EF6 / 20 MiB \u8BF7\u6C42 / 90s\uFF09 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "xs",
              onClick: ($event) => applyPreset(15, 24, 120)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u7535\u5546\u4FEE\u56FE\u6EE1\u8840\uFF0815 MiB \u9644\u4EF6 / 24 MiB \u8BF7\u6C42 / 120s\uFF09 `);
                } else {
                  return [
                    createTextVNode(" \u7535\u5546\u4FEE\u56FE\u6EE1\u8840\uFF0815 MiB \u9644\u4EF6 / 24 MiB \u8BF7\u6C42 / 120s\uFF09 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3"${_scopeId}><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u6700\u5927\u9644\u4EF6 / \u6587\u4EF6 (MiB) </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.value.portalFileMiB,
              "onUpdate:modelValue": ($event) => form.value.portalFileMiB = $event,
              type: "number",
              min: "1",
              max: "15",
              step: "1",
              size: "sm",
              placeholder: "\u7559\u7A7A\u7EE7\u627F\u9ED8\u8BA4"
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-[11px] text-gray-400"${_scopeId}>1 ~ 15 MiB</p></div><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u6700\u5927\u4EE3\u7406\u8BF7\u6C42\u4F53 (MiB) </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.value.proxyBodyMiB,
              "onUpdate:modelValue": ($event) => form.value.proxyBodyMiB = $event,
              type: "number",
              min: "1",
              max: "24",
              step: "1",
              size: "sm",
              placeholder: "\u7559\u7A7A\u7EE7\u627F\u9ED8\u8BA4"
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-[11px] text-gray-400"${_scopeId}>1 ~ 24 MiB</p></div><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u6587\u4EF6\u4F20\u8F93\u8D85\u65F6 (\u79D2) </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.value.fileTimeoutSeconds,
              "onUpdate:modelValue": ($event) => form.value.fileTimeoutSeconds = $event,
              type: "number",
              min: "15",
              max: "180",
              step: "5",
              size: "sm",
              placeholder: "\u7559\u7A7A\u7EE7\u627F\u9ED8\u8BA4"
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-[11px] text-gray-400"${_scopeId}>15 ~ 180 \u79D2</p></div></div><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u5230\u671F\u65F6\u95F4\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u8868\u793A\u957F\u671F\u6709\u6548\uFF09 </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.value.expiresAtLocal,
              "onUpdate:modelValue": ($event) => form.value.expiresAtLocal = $event,
              type: "datetime-local",
              size: "sm"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u5907\u6CE8\u8BF4\u660E </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: form.value.note,
              "onUpdate:modelValue": ($event) => form.value.note = $event,
              size: "sm",
              maxlength: "255",
              placeholder: "\u4F8B\u5982\uFF1A1688 \u8FD0\u8425\u8FDC\u7A0B\u4FEE\u56FE\u767D\u540D\u5355"
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-4" }, [
                modalError.value ? (openBlock(), createBlock(_component_UAlert, {
                  key: 0,
                  color: "error",
                  variant: "subtle",
                  title: "\u6821\u9A8C\u5931\u8D25",
                  description: modalError.value
                }, null, 8, ["description"])) : createCommentVNode("", true),
                !__props.editingItem ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "space-y-2"
                }, [
                  createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300" }, " \u641C\u7D22\u5E76\u9009\u62E9 Hoxi \u7528\u6237 "),
                  createVNode("div", { class: "flex gap-2" }, [
                    createVNode(_component_UInput, {
                      modelValue: userSearchQuery.value,
                      "onUpdate:modelValue": ($event) => userSearchQuery.value = $event,
                      size: "sm",
                      class: "flex-1",
                      placeholder: "\u8F93\u5165\u90AE\u7BB1\u3001\u7528\u6237\u540D\u3001\u6635\u79F0\u6216\u7528\u6237 ID",
                      onKeyup: withKeys(searchUsers, ["enter"])
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "sm",
                      icon: "ph:magnifying-glass",
                      loading: searchingUsers.value,
                      onClick: searchUsers
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u67E5\u627E ")
                      ]),
                      _: 1
                    }, 8, ["loading"])
                  ]),
                  userCandidates.value.length ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "max-h-40 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-800"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(userCandidates.value, (cand) => {
                      return openBlock(), createBlock("button", {
                        key: cand.userId,
                        type: "button",
                        class: ["w-full px-3 py-2 text-left text-xs hover:bg-blue-50/70 dark:hover:bg-blue-950/40 flex items-center justify-between gap-2 transition-colors", form.value.userId === cand.userId ? "bg-blue-50 dark:bg-blue-950/60" : ""],
                        onClick: ($event) => selectCandidate(cand)
                      }, [
                        createVNode("div", { class: "min-w-0" }, [
                          createVNode("div", { class: "font-medium text-gray-900 dark:text-white truncate" }, [
                            createTextVNode(toDisplayString(cand.nickname || cand.username || cand.email) + " ", 1),
                            createVNode("span", { class: "font-mono text-gray-400" }, "#" + toDisplayString(cand.userId), 1)
                          ]),
                          createVNode("div", { class: "text-[11px] text-gray-400 truncate" }, [
                            createTextVNode(toDisplayString(cand.email), 1),
                            cand.username ? (openBlock(), createBlock("span", { key: 0 }, " \xB7 @" + toDisplayString(cand.username), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        form.value.userId === cand.userId ? (openBlock(), createBlock(_component_UBadge, {
                          key: 0,
                          color: "info",
                          variant: "subtle",
                          size: "xs"
                        }, {
                          default: withCtx(() => [
                            createTextVNode("\u5DF2\u9009")
                          ]),
                          _: 1
                        })) : createCommentVNode("", true)
                      ], 10, ["onClick"]);
                    }), 128))
                  ])) : createCommentVNode("", true),
                  selectedUserLabel.value ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "text-xs text-blue-600 dark:text-blue-400"
                  }, " \u5F53\u524D\u5DF2\u9009\uFF1A" + toDisplayString(selectedUserLabel.value), 1)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "space-y-1.5" }, [
                  createVNode("div", { class: "text-xs font-medium text-gray-700 dark:text-gray-300" }, "\u5FEB\u6377\u9884\u8BBE"),
                  createVNode("div", { class: "flex flex-wrap gap-2" }, [
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      onClick: ($event) => applyPreset(10, 20, 90)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u6807\u51C6\u589E\u5F3A\uFF0810 MiB \u9644\u4EF6 / 20 MiB \u8BF7\u6C42 / 90s\uFF09 ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      onClick: ($event) => applyPreset(15, 24, 120)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u7535\u5546\u4FEE\u56FE\u6EE1\u8840\uFF0815 MiB \u9644\u4EF6 / 24 MiB \u8BF7\u6C42 / 120s\uFF09 ")
                      ]),
                      _: 1
                    }, 8, ["onClick"])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-3 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1" }, " \u6700\u5927\u9644\u4EF6 / \u6587\u4EF6 (MiB) "),
                    createVNode(_component_UInput, {
                      modelValue: form.value.portalFileMiB,
                      "onUpdate:modelValue": ($event) => form.value.portalFileMiB = $event,
                      type: "number",
                      min: "1",
                      max: "15",
                      step: "1",
                      size: "sm",
                      placeholder: "\u7559\u7A7A\u7EE7\u627F\u9ED8\u8BA4"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode("p", { class: "mt-1 text-[11px] text-gray-400" }, "1 ~ 15 MiB")
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1" }, " \u6700\u5927\u4EE3\u7406\u8BF7\u6C42\u4F53 (MiB) "),
                    createVNode(_component_UInput, {
                      modelValue: form.value.proxyBodyMiB,
                      "onUpdate:modelValue": ($event) => form.value.proxyBodyMiB = $event,
                      type: "number",
                      min: "1",
                      max: "24",
                      step: "1",
                      size: "sm",
                      placeholder: "\u7559\u7A7A\u7EE7\u627F\u9ED8\u8BA4"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode("p", { class: "mt-1 text-[11px] text-gray-400" }, "1 ~ 24 MiB")
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1" }, " \u6587\u4EF6\u4F20\u8F93\u8D85\u65F6 (\u79D2) "),
                    createVNode(_component_UInput, {
                      modelValue: form.value.fileTimeoutSeconds,
                      "onUpdate:modelValue": ($event) => form.value.fileTimeoutSeconds = $event,
                      type: "number",
                      min: "15",
                      max: "180",
                      step: "5",
                      size: "sm",
                      placeholder: "\u7559\u7A7A\u7EE7\u627F\u9ED8\u8BA4"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode("p", { class: "mt-1 text-[11px] text-gray-400" }, "15 ~ 180 \u79D2")
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1" }, " \u5230\u671F\u65F6\u95F4\uFF08\u53EF\u9009\uFF0C\u7559\u7A7A\u8868\u793A\u957F\u671F\u6709\u6548\uFF09 "),
                  createVNode(_component_UInput, {
                    modelValue: form.value.expiresAtLocal,
                    "onUpdate:modelValue": ($event) => form.value.expiresAtLocal = $event,
                    type: "datetime-local",
                    size: "sm"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1" }, " \u5907\u6CE8\u8BF4\u660E "),
                  createVNode(_component_UInput, {
                    modelValue: form.value.note,
                    "onUpdate:modelValue": ($event) => form.value.note = $event,
                    size: "sm",
                    maxlength: "255",
                    placeholder: "\u4F8B\u5982\uFF1A1688 \u8FD0\u8425\u8FDC\u7A0B\u4FEE\u56FE\u767D\u540D\u5355"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex justify-end gap-2 w-full"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "sm",
              onClick: ($event) => emit("update:open", false)
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u53D6\u6D88 `);
                } else {
                  return [
                    createTextVNode(" \u53D6\u6D88 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              size: "sm",
              icon: "ph:check",
              loading: saving.value,
              onClick: submit
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u4FDD\u5B58\u9650\u989D `);
                } else {
                  return [
                    createTextVNode(" \u4FDD\u5B58\u9650\u989D ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex justify-end gap-2 w-full" }, [
                createVNode(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  size: "sm",
                  onClick: ($event) => emit("update:open", false)
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u53D6\u6D88 ")
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_UButton, {
                  color: "primary",
                  size: "sm",
                  icon: "ph:check",
                  loading: saving.value,
                  onClick: submit
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u4FDD\u5B58\u9650\u989D ")
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/components/HoxiWorkRelayUserModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "work-relay",
  __ssrInlineRender: true,
  setup(__props) {
    const loading = ref(false);
    const savingDefaults = ref(false);
    const rotatingSecret = ref(false);
    const deletingUserId = ref(null);
    const errorMsg = ref("");
    const successMsg = ref("");
    const newlyGeneratedSecret = ref("");
    const copiedKey = ref("");
    const defaults = ref({ ...DEFAULT_WORK_RELAY_LIMITS });
    const secret = ref({
      configured: false,
      source: "none",
      envConfigured: false,
      dbConfigured: false,
      maskedSecret: ""
    });
    const policyUrl = ref("https://hoxi.ai/api/hoxi/work/relay-policy");
    const items = ref([]);
    const tableFilter = ref("");
    const defaultForm = ref({
      portalFileMiB: "5",
      proxyBodyMiB: "16",
      fileTimeoutSeconds: "45",
      policySecret: ""
    });
    const modalOpen = ref(false);
    const editingItem = ref(null);
    const activeOverrideCount = computed(() => items.value.filter((i) => !i.expired).length);
    const secretStatusLabel = computed(() => {
      if (secret.value.source === "env") return "\u73AF\u5883\u53D8\u91CF\u751F\u6548\u4E2D";
      if (secret.value.source === "db") return "\u540E\u53F0\u5BC6\u94A5\u751F\u6548\u4E2D";
      return "\u672A\u914D\u7F6E\uFF08\u4E2D\u7EE7\u5C06\u65E0\u6CD5\u62C9\u53D6\uFF09";
    });
    const filteredItems = computed(() => {
      const q = tableFilter.value.trim().toLowerCase();
      if (!q) return items.value;
      return items.value.filter(
        (item) => String(item.userId).includes(q) || item.email.toLowerCase().includes(q) || item.username.toLowerCase().includes(q) || item.nickname.toLowerCase().includes(q) || item.note.toLowerCase().includes(q)
      );
    });
    function syncDefaultForm(d) {
      var _a, _b, _c;
      defaultForm.value = {
        portalFileMiB: String((_a = bytesToMiBNumber(d.maxPortalFileBytes)) != null ? _a : 5),
        proxyBodyMiB: String((_b = bytesToMiBNumber(d.maxProxyBodyBytes)) != null ? _b : 16),
        fileTimeoutSeconds: String((_c = d.fileTimeoutSeconds) != null ? _c : 45),
        policySecret: ""
      };
    }
    function formatDateTime(iso) {
      if (!iso) return "\u2014";
      const d = new Date(iso);
      if (!Number.isFinite(d.getTime())) return String(iso);
      return d.toLocaleString("zh-CN", { hour12: false });
    }
    async function copyText(text, key) {
      try {
        await (void 0).clipboard.writeText(text);
        copiedKey.value = key;
        setTimeout(() => {
          if (copiedKey.value === key) copiedKey.value = "";
        }, 1800);
      } catch {
      }
    }
    async function loadLimits() {
      var _a;
      loading.value = true;
      errorMsg.value = "";
      try {
        const res = await $fetch("/api/admin/hoxi/work-relay/limits");
        defaults.value = res.defaults;
        secret.value = res.secret;
        policyUrl.value = res.policyUrl;
        items.value = res.items || [];
        syncDefaultForm(res.defaults);
      } catch (err) {
        errorMsg.value = ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || "\u52A0\u8F7D\u4E2D\u7EE7\u9650\u989D\u914D\u7F6E\u5931\u8D25";
      } finally {
        loading.value = false;
      }
    }
    async function saveDefaults() {
      var _a, _b;
      savingDefaults.value = true;
      errorMsg.value = "";
      successMsg.value = "";
      try {
        const portalBytes = mibToBytes(defaultForm.value.portalFileMiB);
        const proxyBytes = mibToBytes(defaultForm.value.proxyBodyMiB);
        const timeoutSec = Number(defaultForm.value.fileTimeoutSeconds);
        const res = await $fetch("/api/admin/hoxi/work-relay/defaults", {
          method: "PUT",
          body: {
            maxPortalFileBytes: portalBytes,
            maxProxyBodyBytes: proxyBytes,
            fileTimeoutSeconds: timeoutSec,
            policySecret: String((_a = defaultForm.value.policySecret) != null ? _a : "").trim() || void 0
          }
        });
        defaults.value = res.defaults;
        secret.value = res.secret;
        syncDefaultForm(res.defaults);
        successMsg.value = "\u5168\u5C40\u9ED8\u8BA4\u9650\u989D\u5DF2\u4FDD\u5B58\uFF0Choxi-work-relay \u5C06\u5728\u4E0B\u4E00\u6B21\u8F6E\u8BE2\u5468\u671F\u5185\u70ED\u66F4\u65B0";
      } catch (err) {
        errorMsg.value = ((_b = err == null ? void 0 : err.data) == null ? void 0 : _b.message) || (err == null ? void 0 : err.message) || "\u4FDD\u5B58\u5168\u5C40\u9ED8\u8BA4\u9650\u989D\u5931\u8D25";
      } finally {
        savingDefaults.value = false;
      }
    }
    async function rotatePolicySecret() {
      var _a;
      rotatingSecret.value = true;
      errorMsg.value = "";
      successMsg.value = "";
      try {
        const res = await $fetch("/api/admin/hoxi/work-relay/defaults", {
          method: "PUT",
          body: { rotateSecret: true }
        });
        secret.value = res.secret;
        newlyGeneratedSecret.value = res.generatedSecret || "";
        successMsg.value = res.secret.envConfigured ? "\u5DF2\u751F\u6210\u65B0\u5BC6\u94A5\u5E76\u5199\u5165\u6570\u636E\u5E93\uFF0C\u4F46\u5F53\u524D\u670D\u52A1\u5668\u8BBE\u7F6E\u4E86\u73AF\u5883\u53D8\u91CF HOXI_WORK_RELAY_POLICY_SECRET\uFF08\u73AF\u5883\u53D8\u91CF\u4F18\u5148\u751F\u6548\uFF09\uFF0C\u5982\u9700\u5207\u6362\u8BF7\u540C\u6B65\u66F4\u65B0\u73AF\u5883\u53D8\u91CF" : "\u5DF2\u751F\u6210\u65B0\u7684\u4E2D\u7EE7\u62C9\u53D6\u5BC6\u94A5\uFF0C\u8BF7\u540C\u6B65\u66F4\u65B0\u4E2D\u7EE7\u670D\u52A1\u7AEF\u73AF\u5883\u53D8\u91CF";
      } catch (err) {
        errorMsg.value = ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || "\u8F6E\u6362\u5BC6\u94A5\u5931\u8D25";
      } finally {
        rotatingSecret.value = false;
      }
    }
    function openCreateModal() {
      editingItem.value = null;
      modalOpen.value = true;
    }
    function openEditModal(item) {
      editingItem.value = item;
      modalOpen.value = true;
    }
    function onUserSaved(saved) {
      const idx = items.value.findIndex((i) => i.userId === saved.userId);
      if (idx >= 0) {
        items.value.splice(idx, 1, saved);
      } else {
        items.value.unshift(saved);
      }
      successMsg.value = `\u5DF2\u4FDD\u5B58\u7528\u6237 #${saved.userId} \u7684\u4E2D\u7EE7\u9650\u989D`;
    }
    async function removeUserLimit(item) {
      var _a;
      deletingUserId.value = item.userId;
      errorMsg.value = "";
      successMsg.value = "";
      try {
        await $fetch(`/api/admin/hoxi/work-relay/users/${item.userId}`, {
          method: "DELETE"
        });
        items.value = items.value.filter((i) => i.userId !== item.userId);
        successMsg.value = `\u5DF2\u79FB\u9664\u7528\u6237 #${item.userId} \u7684\u72EC\u7ACB\u914D\u7F6E\uFF0C\u73B0\u6062\u590D\u4F7F\u7528\u5168\u5C40\u9ED8\u8BA4\u9650\u989D`;
      } catch (err) {
        errorMsg.value = ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || (err == null ? void 0 : err.message) || "\u6062\u590D\u9ED8\u8BA4\u9650\u989D\u5931\u8D25";
      } finally {
        deletingUserId.value = null;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UAlert = _sfc_main$z;
      const _component_UCard = _sfc_main$q;
      const _component_UIcon = _sfc_main$10;
      const _component_UBadge = _sfc_main$R;
      const _component_UButton = _sfc_main$X;
      const _component_UInput = _sfc_main$D;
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
      if (successMsg.value) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "success",
          variant: "subtle",
          title: "\u64CD\u4F5C\u6210\u529F",
          description: successMsg.value
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"${_scopeId}><div${_scopeId}><h2 class="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:sliders-horizontal",
              class: "w-5 h-5 text-blue-500"
            }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>\u534F\u4F5C\u4E2D\u7EE7\u9650\u989D\u7BA1\u7406</span>`);
            _push2(ssrRenderComponent(_component_UBadge, {
              color: "info",
              variant: "subtle",
              size: "xs",
              class: "font-mono"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` *.node.hoxi.work `);
                } else {
                  return [
                    createTextVNode(" *.node.hoxi.work ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</h2><p class="mt-1 text-sm text-gray-500 dark:text-gray-400"${_scopeId}> \u914D\u7F6E\u5168\u5C40\u9ED8\u8BA4\u4E0A\u9650\uFF0C\u5E76\u4E3A\u6307\u5B9A Hoxi \u8D26\u53F7\u653E\u5BBD\u516C\u7F51\u534F\u4F5C\u9644\u4EF6\uFF08/op\u3001/pm\u3001/qa\uFF09\u4E0E\u8FDC\u7A0B\u7CBE\u4FEE\u8BF7\u6C42\u4F53\u4E0A\u9650\uFF1B\u4E2D\u7EE7\u670D\u52A1\u7AEF\u6BCF 30 \u79D2\u81EA\u52A8\u70ED\u5237\u65B0\u751F\u6548\u3002 </p></div><div class="flex flex-wrap items-center gap-2 shrink-0"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              icon: "ph:arrow-counter-clockwise",
              size: "sm",
              loading: loading.value,
              onClick: loadLimits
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
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              icon: "ph:user-plus",
              size: "sm",
              onClick: openCreateModal
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u65B0\u589E\u7528\u6237\u9650\u989D `);
                } else {
                  return [
                    createTextVNode(" \u65B0\u589E\u7528\u6237\u9650\u989D ")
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
                      name: "ph:sliders-horizontal",
                      class: "w-5 h-5 text-blue-500"
                    }),
                    createVNode("span", null, "\u534F\u4F5C\u4E2D\u7EE7\u9650\u989D\u7BA1\u7406"),
                    createVNode(_component_UBadge, {
                      color: "info",
                      variant: "subtle",
                      size: "xs",
                      class: "font-mono"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" *.node.hoxi.work ")
                      ]),
                      _: 1
                    })
                  ]),
                  createVNode("p", { class: "mt-1 text-sm text-gray-500 dark:text-gray-400" }, " \u914D\u7F6E\u5168\u5C40\u9ED8\u8BA4\u4E0A\u9650\uFF0C\u5E76\u4E3A\u6307\u5B9A Hoxi \u8D26\u53F7\u653E\u5BBD\u516C\u7F51\u534F\u4F5C\u9644\u4EF6\uFF08/op\u3001/pm\u3001/qa\uFF09\u4E0E\u8FDC\u7A0B\u7CBE\u4FEE\u8BF7\u6C42\u4F53\u4E0A\u9650\uFF1B\u4E2D\u7EE7\u670D\u52A1\u7AEF\u6BCF 30 \u79D2\u81EA\u52A8\u70ED\u5237\u65B0\u751F\u6548\u3002 ")
                ]),
                createVNode("div", { class: "flex flex-wrap items-center gap-2 shrink-0" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "outline",
                    icon: "ph:arrow-counter-clockwise",
                    size: "sm",
                    loading: loading.value,
                    onClick: loadLimits
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u5237\u65B0 ")
                    ]),
                    _: 1
                  }, 8, ["loading"]),
                  createVNode(_component_UButton, {
                    color: "primary",
                    icon: "ph:user-plus",
                    size: "sm",
                    onClick: openCreateModal
                  }, {
                    default: withCtx(() => [
                      createTextVNode(" \u65B0\u589E\u7528\u6237\u9650\u989D ")
                    ]),
                    _: 1
                  })
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs"${_scopeId}><div class="rounded-lg border border-gray-100 dark:border-gray-800 p-3.5 bg-gray-50/50 dark:bg-gray-900/40"${_scopeId}><div class="text-gray-500 dark:text-gray-400"${_scopeId}>\u5F53\u524D\u9ED8\u8BA4\u9644\u4EF6 / \u6587\u4EF6\u4E0A\u9650</div><div class="mt-1 text-lg font-semibold tabular-nums text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(unref(formatMiBLabel)(defaults.value.maxPortalFileBytes))}</div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>\u786C\u5C01\u9876 15 MiB\uFF08\u4E0E\u684C\u9762\u7AEF\u9644\u4EF6\u4E0A\u9650\u5BF9\u9F50\uFF09</div></div><div class="rounded-lg border border-gray-100 dark:border-gray-800 p-3.5 bg-gray-50/50 dark:bg-gray-900/40"${_scopeId}><div class="text-gray-500 dark:text-gray-400"${_scopeId}>\u5F53\u524D\u9ED8\u8BA4\u4EE3\u7406\u8BF7\u6C42\u4F53\u4E0A\u9650</div><div class="mt-1 text-lg font-semibold tabular-nums text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(unref(formatMiBLabel)(defaults.value.maxProxyBodyBytes))}</div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>\u786C\u5C01\u9876 24 MiB\uFF08\u8986\u76D6\u8FDC\u7A0B\u4FEE\u56FE\u4E0E app-service\uFF09</div></div><div class="rounded-lg border border-gray-100 dark:border-gray-800 p-3.5 bg-gray-50/50 dark:bg-gray-900/40"${_scopeId}><div class="text-gray-500 dark:text-gray-400"${_scopeId}>\u751F\u6548\u4E2D\u7684\u7528\u6237\u767D\u540D\u5355</div><div class="mt-1 text-lg font-semibold tabular-nums text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(activeOverrideCount.value)} <span class="text-xs font-normal text-gray-400"${_scopeId}>/ \u5171 ${ssrInterpolate(items.value.length)} \u6761</span></div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}> \u540C\u6B65\u5BC6\u94A5\u72B6\u6001\uFF1A <span class="${ssrRenderClass(secret.value.configured ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400")}"${_scopeId}>${ssrInterpolate(secretStatusLabel.value)}</span></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs" }, [
                createVNode("div", { class: "rounded-lg border border-gray-100 dark:border-gray-800 p-3.5 bg-gray-50/50 dark:bg-gray-900/40" }, [
                  createVNode("div", { class: "text-gray-500 dark:text-gray-400" }, "\u5F53\u524D\u9ED8\u8BA4\u9644\u4EF6 / \u6587\u4EF6\u4E0A\u9650"),
                  createVNode("div", { class: "mt-1 text-lg font-semibold tabular-nums text-gray-900 dark:text-white" }, toDisplayString(unref(formatMiBLabel)(defaults.value.maxPortalFileBytes)), 1),
                  createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, "\u786C\u5C01\u9876 15 MiB\uFF08\u4E0E\u684C\u9762\u7AEF\u9644\u4EF6\u4E0A\u9650\u5BF9\u9F50\uFF09")
                ]),
                createVNode("div", { class: "rounded-lg border border-gray-100 dark:border-gray-800 p-3.5 bg-gray-50/50 dark:bg-gray-900/40" }, [
                  createVNode("div", { class: "text-gray-500 dark:text-gray-400" }, "\u5F53\u524D\u9ED8\u8BA4\u4EE3\u7406\u8BF7\u6C42\u4F53\u4E0A\u9650"),
                  createVNode("div", { class: "mt-1 text-lg font-semibold tabular-nums text-gray-900 dark:text-white" }, toDisplayString(unref(formatMiBLabel)(defaults.value.maxProxyBodyBytes)), 1),
                  createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, "\u786C\u5C01\u9876 24 MiB\uFF08\u8986\u76D6\u8FDC\u7A0B\u4FEE\u56FE\u4E0E app-service\uFF09")
                ]),
                createVNode("div", { class: "rounded-lg border border-gray-100 dark:border-gray-800 p-3.5 bg-gray-50/50 dark:bg-gray-900/40" }, [
                  createVNode("div", { class: "text-gray-500 dark:text-gray-400" }, "\u751F\u6548\u4E2D\u7684\u7528\u6237\u767D\u540D\u5355"),
                  createVNode("div", { class: "mt-1 text-lg font-semibold tabular-nums text-gray-900 dark:text-white" }, [
                    createTextVNode(toDisplayString(activeOverrideCount.value) + " ", 1),
                    createVNode("span", { class: "text-xs font-normal text-gray-400" }, "/ \u5171 " + toDisplayString(items.value.length) + " \u6761", 1)
                  ]),
                  createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, [
                    createTextVNode(" \u540C\u6B65\u5BC6\u94A5\u72B6\u6001\uFF1A "),
                    createVNode("span", {
                      class: secret.value.configured ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                    }, toDisplayString(secretStatusLabel.value), 3)
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2"${_scopeId}><div${_scopeId}><h3 class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}>\u5168\u5C40\u9ED8\u8BA4\u4E0A\u9650\u4E0E\u4E2D\u7EE7\u540C\u6B65\u5BC6\u94A5</h3><p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5"${_scopeId}> \u672A\u5355\u72EC\u914D\u7F6E\u7684\u8D26\u53F7\u5747\u6CBF\u7528\u6B64\u9ED8\u8BA4\u9650\u989D\uFF1B\u4E2D\u7EE7\u8FDB\u7A0B\u901A\u8FC7\u5171\u4EAB\u5BC6\u94A5\u8F6E\u8BE2 <span class="font-mono"${_scopeId}>${ssrInterpolate(policyUrl.value)}</span>\u3002 </p></div>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "primary",
              size: "xs",
              icon: "ph:floppy-disk",
              loading: savingDefaults.value,
              onClick: saveDefaults
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u4FDD\u5B58\u5168\u5C40\u914D\u7F6E `);
                } else {
                  return [
                    createTextVNode(" \u4FDD\u5B58\u5168\u5C40\u914D\u7F6E ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-2" }, [
                createVNode("div", null, [
                  createVNode("h3", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, "\u5168\u5C40\u9ED8\u8BA4\u4E0A\u9650\u4E0E\u4E2D\u7EE7\u540C\u6B65\u5BC6\u94A5"),
                  createVNode("p", { class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5" }, [
                    createTextVNode(" \u672A\u5355\u72EC\u914D\u7F6E\u7684\u8D26\u53F7\u5747\u6CBF\u7528\u6B64\u9ED8\u8BA4\u9650\u989D\uFF1B\u4E2D\u7EE7\u8FDB\u7A0B\u901A\u8FC7\u5171\u4EAB\u5BC6\u94A5\u8F6E\u8BE2 "),
                    createVNode("span", { class: "font-mono" }, toDisplayString(policyUrl.value), 1),
                    createTextVNode("\u3002 ")
                  ])
                ]),
                createVNode(_component_UButton, {
                  color: "primary",
                  size: "xs",
                  icon: "ph:floppy-disk",
                  loading: savingDefaults.value,
                  onClick: saveDefaults
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u4FDD\u5B58\u5168\u5C40\u914D\u7F6E ")
                  ]),
                  _: 1
                }, 8, ["loading"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="grid grid-cols-1 md:grid-cols-3 gap-4"${_scopeId}><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5"${_scopeId}> \u9ED8\u8BA4\u6700\u5927\u9644\u4EF6 / \u6587\u4EF6 (MiB) </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: defaultForm.value.portalFileMiB,
              "onUpdate:modelValue": ($event) => defaultForm.value.portalFileMiB = $event,
              type: "number",
              min: "1",
              max: "15",
              step: "1",
              size: "sm",
              placeholder: "5"
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-[11px] text-gray-400"${_scopeId}>\u8303\u56F4 1 ~ 15 MiB\uFF0C\u4F5C\u7528\u4E8E /portal/attachments \u4E0E /files</p></div><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5"${_scopeId}> \u9ED8\u8BA4\u6700\u5927\u4EE3\u7406\u8BF7\u6C42\u4F53 (MiB) </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: defaultForm.value.proxyBodyMiB,
              "onUpdate:modelValue": ($event) => defaultForm.value.proxyBodyMiB = $event,
              type: "number",
              min: "1",
              max: "24",
              step: "1",
              size: "sm",
              placeholder: "16"
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-[11px] text-gray-400"${_scopeId}>\u8303\u56F4 1 ~ 24 MiB\uFF0C\u4F5C\u7528\u4E8E\u8FDC\u7A0B\u7CBE\u4FEE\u4E0E\u4E1A\u52A1 API</p></div><div${_scopeId}><label class="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5"${_scopeId}> \u9ED8\u8BA4\u6587\u4EF6\u4F20\u8F93\u8D85\u65F6 (\u79D2) </label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: defaultForm.value.fileTimeoutSeconds,
              "onUpdate:modelValue": ($event) => defaultForm.value.fileTimeoutSeconds = $event,
              type: "number",
              min: "15",
              max: "180",
              step: "5",
              size: "sm",
              placeholder: "45"
            }, null, _parent2, _scopeId));
            _push2(`<p class="mt-1 text-[11px] text-gray-400"${_scopeId}>\u8303\u56F4 15 ~ 180 \u79D2\uFF0C\u5927\u6587\u4EF6\u5EFA\u8BAE 90 ~ 120 \u79D2</p></div></div><div class="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3"${_scopeId}><div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3"${_scopeId}><div class="space-y-1"${_scopeId}><div class="flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300"${_scopeId}><span${_scopeId}>\u4E2D\u7EE7\u7B56\u7565\u62C9\u53D6\u5BC6\u94A5</span>`);
            _push2(ssrRenderComponent(_component_UBadge, {
              color: secret.value.configured ? "success" : "warning",
              variant: "subtle",
              size: "xs"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(secretStatusLabel.value)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(secretStatusLabel.value), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (secret.value.maskedSecret) {
              _push2(`<span class="font-mono text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(secret.value.maskedSecret)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><p class="text-[11px] text-gray-400"${_scopeId}> \u82E5\u670D\u52A1\u5668\u5DF2\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF <span class="font-mono"${_scopeId}>HOXI_WORK_RELAY_POLICY_SECRET</span>\uFF0C\u5C06\u4F18\u5148\u4E8E\u540E\u53F0\u4FDD\u5B58\u7684\u5BC6\u94A5\u3002 </p></div><div class="flex flex-wrap items-center gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: defaultForm.value.policySecret,
              "onUpdate:modelValue": ($event) => defaultForm.value.policySecret = $event,
              type: "password",
              size: "xs",
              class: "w-60",
              placeholder: "\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8\uFF0C\u6216\u8F93\u5165\u65B0\u5BC6\u94A5 (\u226516\u4F4D)"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "xs",
              icon: "ph:key",
              loading: rotatingSecret.value,
              onClick: rotatePolicySecret
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u751F\u6210\u5E76\u8F6E\u6362\u5BC6\u94A5 `);
                } else {
                  return [
                    createTextVNode(" \u751F\u6210\u5E76\u8F6E\u6362\u5BC6\u94A5 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
            if (newlyGeneratedSecret.value) {
              _push2(ssrRenderComponent(_component_UAlert, {
                color: "warning",
                variant: "subtle",
                title: "\u65B0\u5BC6\u94A5\u4EC5\u5C55\u793A\u8FD9\u4E00\u6B21\uFF0C\u8BF7\u7ACB\u5373\u914D\u7F6E\u5230 hoxi-work-relay \u73AF\u5883\u53D8\u91CF"
              }, {
                description: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="mt-1.5 flex flex-wrap items-center gap-2"${_scopeId2}><code class="px-2 py-1 rounded bg-white/80 dark:bg-gray-900 font-mono text-xs break-all"${_scopeId2}> HOXI_WORK_RELAY_POLICY_SECRET=${ssrInterpolate(newlyGeneratedSecret.value)}</code>`);
                    _push3(ssrRenderComponent(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      icon: copiedKey.value === "secret" ? "ph:check" : "ph:copy",
                      onClick: ($event) => copyText(newlyGeneratedSecret.value, "secret")
                    }, {
                      default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`${ssrInterpolate(copiedKey.value === "secret" ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5BC6\u94A5")}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(copiedKey.value === "secret" ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5BC6\u94A5"), 1)
                          ];
                        }
                      }),
                      _: 1
                    }, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "mt-1.5 flex flex-wrap items-center gap-2" }, [
                        createVNode("code", { class: "px-2 py-1 rounded bg-white/80 dark:bg-gray-900 font-mono text-xs break-all" }, " HOXI_WORK_RELAY_POLICY_SECRET=" + toDisplayString(newlyGeneratedSecret.value), 1),
                        createVNode(_component_UButton, {
                          color: "neutral",
                          variant: "outline",
                          size: "xs",
                          icon: copiedKey.value === "secret" ? "ph:check" : "ph:copy",
                          onClick: ($event) => copyText(newlyGeneratedSecret.value, "secret")
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(copiedKey.value === "secret" ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5BC6\u94A5"), 1)
                          ]),
                          _: 1
                        }, 8, ["icon", "onClick"])
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="rounded-lg bg-gray-50 dark:bg-gray-900/70 border border-gray-100 dark:border-gray-800 px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]"${_scopeId}><code class="font-mono text-gray-600 dark:text-gray-300 break-all"${_scopeId}> HOXI_WORK_RELAY_POLICY_URL=${ssrInterpolate(policyUrl.value)} HOXI_WORK_RELAY_POLICY_SECRET=&lt;your-secret&gt; hoxi-work-relay -trust-proxy </code>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "xs",
              icon: copiedKey.value === "cmd" ? "ph:check" : "ph:copy",
              onClick: ($event) => copyText(`HOXI_WORK_RELAY_POLICY_URL=${policyUrl.value} HOXI_WORK_RELAY_POLICY_SECRET=<your-secret> hoxi-work-relay -trust-proxy`, "cmd")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(copiedKey.value === "cmd" ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u542F\u52A8\u547D\u4EE4")}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(copiedKey.value === "cmd" ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u542F\u52A8\u547D\u4EE4"), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, [
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5" }, " \u9ED8\u8BA4\u6700\u5927\u9644\u4EF6 / \u6587\u4EF6 (MiB) "),
                  createVNode(_component_UInput, {
                    modelValue: defaultForm.value.portalFileMiB,
                    "onUpdate:modelValue": ($event) => defaultForm.value.portalFileMiB = $event,
                    type: "number",
                    min: "1",
                    max: "15",
                    step: "1",
                    size: "sm",
                    placeholder: "5"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("p", { class: "mt-1 text-[11px] text-gray-400" }, "\u8303\u56F4 1 ~ 15 MiB\uFF0C\u4F5C\u7528\u4E8E /portal/attachments \u4E0E /files")
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5" }, " \u9ED8\u8BA4\u6700\u5927\u4EE3\u7406\u8BF7\u6C42\u4F53 (MiB) "),
                  createVNode(_component_UInput, {
                    modelValue: defaultForm.value.proxyBodyMiB,
                    "onUpdate:modelValue": ($event) => defaultForm.value.proxyBodyMiB = $event,
                    type: "number",
                    min: "1",
                    max: "24",
                    step: "1",
                    size: "sm",
                    placeholder: "16"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("p", { class: "mt-1 text-[11px] text-gray-400" }, "\u8303\u56F4 1 ~ 24 MiB\uFF0C\u4F5C\u7528\u4E8E\u8FDC\u7A0B\u7CBE\u4FEE\u4E0E\u4E1A\u52A1 API")
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5" }, " \u9ED8\u8BA4\u6587\u4EF6\u4F20\u8F93\u8D85\u65F6 (\u79D2) "),
                  createVNode(_component_UInput, {
                    modelValue: defaultForm.value.fileTimeoutSeconds,
                    "onUpdate:modelValue": ($event) => defaultForm.value.fileTimeoutSeconds = $event,
                    type: "number",
                    min: "15",
                    max: "180",
                    step: "5",
                    size: "sm",
                    placeholder: "45"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  createVNode("p", { class: "mt-1 text-[11px] text-gray-400" }, "\u8303\u56F4 15 ~ 180 \u79D2\uFF0C\u5927\u6587\u4EF6\u5EFA\u8BAE 90 ~ 120 \u79D2")
                ])
              ]),
              createVNode("div", { class: "mt-5 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3" }, [
                createVNode("div", { class: "flex flex-col lg:flex-row lg:items-center justify-between gap-3" }, [
                  createVNode("div", { class: "space-y-1" }, [
                    createVNode("div", { class: "flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300" }, [
                      createVNode("span", null, "\u4E2D\u7EE7\u7B56\u7565\u62C9\u53D6\u5BC6\u94A5"),
                      createVNode(_component_UBadge, {
                        color: secret.value.configured ? "success" : "warning",
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(secretStatusLabel.value), 1)
                        ]),
                        _: 1
                      }, 8, ["color"]),
                      secret.value.maskedSecret ? (openBlock(), createBlock("span", {
                        key: 0,
                        class: "font-mono text-[11px] text-gray-400"
                      }, toDisplayString(secret.value.maskedSecret), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("p", { class: "text-[11px] text-gray-400" }, [
                      createTextVNode(" \u82E5\u670D\u52A1\u5668\u5DF2\u8BBE\u7F6E\u73AF\u5883\u53D8\u91CF "),
                      createVNode("span", { class: "font-mono" }, "HOXI_WORK_RELAY_POLICY_SECRET"),
                      createTextVNode("\uFF0C\u5C06\u4F18\u5148\u4E8E\u540E\u53F0\u4FDD\u5B58\u7684\u5BC6\u94A5\u3002 ")
                    ])
                  ]),
                  createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                    createVNode(_component_UInput, {
                      modelValue: defaultForm.value.policySecret,
                      "onUpdate:modelValue": ($event) => defaultForm.value.policySecret = $event,
                      type: "password",
                      size: "xs",
                      class: "w-60",
                      placeholder: "\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8\uFF0C\u6216\u8F93\u5165\u65B0\u5BC6\u94A5 (\u226516\u4F4D)"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      size: "xs",
                      icon: "ph:key",
                      loading: rotatingSecret.value,
                      onClick: rotatePolicySecret
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u751F\u6210\u5E76\u8F6E\u6362\u5BC6\u94A5 ")
                      ]),
                      _: 1
                    }, 8, ["loading"])
                  ])
                ]),
                newlyGeneratedSecret.value ? (openBlock(), createBlock(_component_UAlert, {
                  key: 0,
                  color: "warning",
                  variant: "subtle",
                  title: "\u65B0\u5BC6\u94A5\u4EC5\u5C55\u793A\u8FD9\u4E00\u6B21\uFF0C\u8BF7\u7ACB\u5373\u914D\u7F6E\u5230 hoxi-work-relay \u73AF\u5883\u53D8\u91CF"
                }, {
                  description: withCtx(() => [
                    createVNode("div", { class: "mt-1.5 flex flex-wrap items-center gap-2" }, [
                      createVNode("code", { class: "px-2 py-1 rounded bg-white/80 dark:bg-gray-900 font-mono text-xs break-all" }, " HOXI_WORK_RELAY_POLICY_SECRET=" + toDisplayString(newlyGeneratedSecret.value), 1),
                      createVNode(_component_UButton, {
                        color: "neutral",
                        variant: "outline",
                        size: "xs",
                        icon: copiedKey.value === "secret" ? "ph:check" : "ph:copy",
                        onClick: ($event) => copyText(newlyGeneratedSecret.value, "secret")
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(copiedKey.value === "secret" ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u5BC6\u94A5"), 1)
                        ]),
                        _: 1
                      }, 8, ["icon", "onClick"])
                    ])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode("div", { class: "rounded-lg bg-gray-50 dark:bg-gray-900/70 border border-gray-100 dark:border-gray-800 px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]" }, [
                  createVNode("code", { class: "font-mono text-gray-600 dark:text-gray-300 break-all" }, " HOXI_WORK_RELAY_POLICY_URL=" + toDisplayString(policyUrl.value) + " HOXI_WORK_RELAY_POLICY_SECRET=<your-secret> hoxi-work-relay -trust-proxy ", 1),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "xs",
                    icon: copiedKey.value === "cmd" ? "ph:check" : "ph:copy",
                    onClick: ($event) => copyText(`HOXI_WORK_RELAY_POLICY_URL=${policyUrl.value} HOXI_WORK_RELAY_POLICY_SECRET=<your-secret> hoxi-work-relay -trust-proxy`, "cmd")
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(copiedKey.value === "cmd" ? "\u5DF2\u590D\u5236" : "\u590D\u5236\u542F\u52A8\u547D\u4EE4"), 1)
                    ]),
                    _: 1
                  }, 8, ["icon", "onClick"])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UCard, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3"${_scopeId}><div${_scopeId}><h3 class="text-sm font-semibold text-gray-900 dark:text-white"${_scopeId}>\u6307\u5B9A\u7528\u6237\u9650\u989D\u767D\u540D\u5355</h3><p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5"${_scopeId}> \u6309\u5BBF\u4E3B\u8D26\u53F7\uFF08\u5206\u4EAB\u94FE\u63A5\u7684 Hoxi \u684C\u9762\u7AEF\u8D26\u53F7\uFF09\u72EC\u7ACB\u653E\u5BBD\u6216\u6536\u7D27\u9650\u989D\uFF1B\u672A\u586B\u7684\u5355\u9879\u81EA\u52A8\u7EE7\u627F\u5168\u5C40\u9ED8\u8BA4\u503C\u3002 </p></div>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: tableFilter.value,
              "onUpdate:modelValue": ($event) => tableFilter.value = $event,
              icon: "ph:magnifying-glass",
              size: "xs",
              class: "w-full sm:w-64",
              placeholder: "\u7B5B\u9009\u7528\u6237 ID / \u90AE\u7BB1 / \u6635\u79F0 / \u5907\u6CE8\u2026"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, [
                createVNode("div", null, [
                  createVNode("h3", { class: "text-sm font-semibold text-gray-900 dark:text-white" }, "\u6307\u5B9A\u7528\u6237\u9650\u989D\u767D\u540D\u5355"),
                  createVNode("p", { class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5" }, " \u6309\u5BBF\u4E3B\u8D26\u53F7\uFF08\u5206\u4EAB\u94FE\u63A5\u7684 Hoxi \u684C\u9762\u7AEF\u8D26\u53F7\uFF09\u72EC\u7ACB\u653E\u5BBD\u6216\u6536\u7D27\u9650\u989D\uFF1B\u672A\u586B\u7684\u5355\u9879\u81EA\u52A8\u7EE7\u627F\u5168\u5C40\u9ED8\u8BA4\u503C\u3002 ")
                ]),
                createVNode(_component_UInput, {
                  modelValue: tableFilter.value,
                  "onUpdate:modelValue": ($event) => tableFilter.value = $event,
                  icon: "ph:magnifying-glass",
                  size: "xs",
                  class: "w-full sm:w-64",
                  placeholder: "\u7B5B\u9009\u7528\u6237 ID / \u90AE\u7BB1 / \u6635\u79F0 / \u5907\u6CE8\u2026"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (loading.value && !items.value.length) {
              _push2(`<div class="py-12 text-center text-xs text-gray-400"${_scopeId}> \u6B63\u5728\u52A0\u8F7D\u9650\u989D\u914D\u7F6E\u2026 </div>`);
            } else if (filteredItems.value.length) {
              _push2(`<div class="overflow-x-auto"${_scopeId}><table class="w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><thead class="bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium"${_scopeId}><tr${_scopeId}><th class="px-3 py-2.5"${_scopeId}>\u7528\u6237</th><th class="px-3 py-2.5 text-right"${_scopeId}>\u6700\u5927\u9644\u4EF6 / \u6587\u4EF6</th><th class="px-3 py-2.5 text-right"${_scopeId}>\u6700\u5927\u4EE3\u7406\u8BF7\u6C42\u4F53</th><th class="px-3 py-2.5 text-right"${_scopeId}>\u6587\u4EF6\u8D85\u65F6</th><th class="px-3 py-2.5"${_scopeId}>\u6709\u6548\u671F / \u72B6\u6001</th><th class="px-3 py-2.5"${_scopeId}>\u5907\u6CE8 / \u66F4\u65B0</th><th class="px-3 py-2.5 text-right"${_scopeId}>\u64CD\u4F5C</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-800"${_scopeId}><!--[-->`);
              ssrRenderList(filteredItems.value, (item) => {
                _push2(`<tr class="hover:bg-gray-50/60 dark:hover:bg-gray-800/40 transition-colors"${_scopeId}><td class="px-3 py-2.5"${_scopeId}><div class="flex items-center gap-1.5"${_scopeId}><span class="font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(item.nickname || item.username || item.email || `\u7528\u6237 #${item.userId}`)}</span><span class="font-mono text-[11px] text-gray-400"${_scopeId}>#${ssrInterpolate(item.userId)}</span></div><div class="mt-0.5 text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(item.email || "\u65E0\u90AE\u7BB1")} `);
                if (item.username) {
                  _push2(`<span${_scopeId}> \xB7 @${ssrInterpolate(item.username)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div></td><td class="px-3 py-2.5 text-right tabular-nums"${_scopeId}>`);
                if (item.maxPortalFileBytes) {
                  _push2(`<span class="font-medium text-blue-600 dark:text-blue-400"${_scopeId}>${ssrInterpolate(unref(formatMiBLabel)(item.maxPortalFileBytes))}</span>`);
                } else {
                  _push2(`<span class="text-gray-400"${_scopeId}>\u7EE7\u627F (${ssrInterpolate(unref(formatMiBLabel)(defaults.value.maxPortalFileBytes))})</span>`);
                }
                _push2(`</td><td class="px-3 py-2.5 text-right tabular-nums"${_scopeId}>`);
                if (item.maxProxyBodyBytes) {
                  _push2(`<span class="font-medium text-blue-600 dark:text-blue-400"${_scopeId}>${ssrInterpolate(unref(formatMiBLabel)(item.maxProxyBodyBytes))}</span>`);
                } else {
                  _push2(`<span class="text-gray-400"${_scopeId}>\u7EE7\u627F (${ssrInterpolate(unref(formatMiBLabel)(defaults.value.maxProxyBodyBytes))})</span>`);
                }
                _push2(`</td><td class="px-3 py-2.5 text-right tabular-nums"${_scopeId}>`);
                if (item.fileTimeoutSeconds) {
                  _push2(`<span class="font-medium text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(item.fileTimeoutSeconds)}s </span>`);
                } else {
                  _push2(`<span class="text-gray-400"${_scopeId}>\u7EE7\u627F (${ssrInterpolate(defaults.value.fileTimeoutSeconds)}s)</span>`);
                }
                _push2(`</td><td class="px-3 py-2.5"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UBadge, {
                  color: item.expired ? "warning" : "success",
                  variant: "subtle",
                  size: "xs"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(item.expired ? "\u5DF2\u8FC7\u671F" : "\u751F\u6548\u4E2D")}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(item.expired ? "\u5DF2\u8FC7\u671F" : "\u751F\u6548\u4E2D"), 1)
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`<div class="mt-0.5 text-[11px] text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate(item.expiresAt ? formatDateTime(item.expiresAt) : "\u957F\u671F\u6709\u6548")}</div></td><td class="px-3 py-2.5 max-w-xs"${_scopeId}><div class="text-gray-700 dark:text-gray-300 truncate"${ssrRenderAttr("title", item.note)}${_scopeId}>${ssrInterpolate(item.note || "\u2014")}</div><div class="mt-0.5 text-[11px] text-gray-400 tabular-nums"${_scopeId}>${ssrInterpolate(item.updatedBy || "Admin")} \xB7 ${ssrInterpolate(formatDateTime(item.updatedAt))}</div></td><td class="px-3 py-2.5 text-right whitespace-nowrap space-x-1"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "neutral",
                  variant: "ghost",
                  size: "xs",
                  icon: "ph:pencil-simple",
                  onClick: ($event) => openEditModal(item)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u7F16\u8F91 `);
                    } else {
                      return [
                        createTextVNode(" \u7F16\u8F91 ")
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "error",
                  variant: "ghost",
                  size: "xs",
                  icon: "ph:trash",
                  loading: deletingUserId.value === item.userId,
                  onClick: ($event) => removeUserLimit(item)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u6062\u590D\u9ED8\u8BA4 `);
                    } else {
                      return [
                        createTextVNode(" \u6062\u590D\u9ED8\u8BA4 ")
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</td></tr>`);
              });
              _push2(`<!--]--></tbody></table></div>`);
            } else {
              _push2(`<div class="py-12 text-center text-sm text-gray-400"${_scopeId}>${ssrInterpolate(items.value.length ? "\u6CA1\u6709\u5339\u914D\u7684\u7528\u6237\u9650\u989D\u8BB0\u5F55" : "\u5C1A\u672A\u7ED9\u4EFB\u4F55\u6307\u5B9A\u7528\u6237\u8BBE\u7F6E\u72EC\u7ACB\u9650\u989D\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u65B0\u589E\u7528\u6237\u9650\u989D\u300D\u6DFB\u52A0")}</div>`);
            }
          } else {
            return [
              loading.value && !items.value.length ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-12 text-center text-xs text-gray-400"
              }, " \u6B63\u5728\u52A0\u8F7D\u9650\u989D\u914D\u7F6E\u2026 ")) : filteredItems.value.length ? (openBlock(), createBlock("div", {
                key: 1,
                class: "overflow-x-auto"
              }, [
                createVNode("table", { class: "w-full text-left text-xs divide-y divide-gray-100 dark:divide-gray-800" }, [
                  createVNode("thead", { class: "bg-gray-50/75 dark:bg-gray-800/50 text-gray-500 font-medium" }, [
                    createVNode("tr", null, [
                      createVNode("th", { class: "px-3 py-2.5" }, "\u7528\u6237"),
                      createVNode("th", { class: "px-3 py-2.5 text-right" }, "\u6700\u5927\u9644\u4EF6 / \u6587\u4EF6"),
                      createVNode("th", { class: "px-3 py-2.5 text-right" }, "\u6700\u5927\u4EE3\u7406\u8BF7\u6C42\u4F53"),
                      createVNode("th", { class: "px-3 py-2.5 text-right" }, "\u6587\u4EF6\u8D85\u65F6"),
                      createVNode("th", { class: "px-3 py-2.5" }, "\u6709\u6548\u671F / \u72B6\u6001"),
                      createVNode("th", { class: "px-3 py-2.5" }, "\u5907\u6CE8 / \u66F4\u65B0"),
                      createVNode("th", { class: "px-3 py-2.5 text-right" }, "\u64CD\u4F5C")
                    ])
                  ]),
                  createVNode("tbody", { class: "divide-y divide-gray-100 dark:divide-gray-800" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(filteredItems.value, (item) => {
                      return openBlock(), createBlock("tr", {
                        key: item.userId,
                        class: "hover:bg-gray-50/60 dark:hover:bg-gray-800/40 transition-colors"
                      }, [
                        createVNode("td", { class: "px-3 py-2.5" }, [
                          createVNode("div", { class: "flex items-center gap-1.5" }, [
                            createVNode("span", { class: "font-medium text-gray-900 dark:text-white" }, toDisplayString(item.nickname || item.username || item.email || `\u7528\u6237 #${item.userId}`), 1),
                            createVNode("span", { class: "font-mono text-[11px] text-gray-400" }, "#" + toDisplayString(item.userId), 1)
                          ]),
                          createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400" }, [
                            createTextVNode(toDisplayString(item.email || "\u65E0\u90AE\u7BB1") + " ", 1),
                            item.username ? (openBlock(), createBlock("span", { key: 0 }, " \xB7 @" + toDisplayString(item.username), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("td", { class: "px-3 py-2.5 text-right tabular-nums" }, [
                          item.maxPortalFileBytes ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "font-medium text-blue-600 dark:text-blue-400"
                          }, toDisplayString(unref(formatMiBLabel)(item.maxPortalFileBytes)), 1)) : (openBlock(), createBlock("span", {
                            key: 1,
                            class: "text-gray-400"
                          }, "\u7EE7\u627F (" + toDisplayString(unref(formatMiBLabel)(defaults.value.maxPortalFileBytes)) + ")", 1))
                        ]),
                        createVNode("td", { class: "px-3 py-2.5 text-right tabular-nums" }, [
                          item.maxProxyBodyBytes ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "font-medium text-blue-600 dark:text-blue-400"
                          }, toDisplayString(unref(formatMiBLabel)(item.maxProxyBodyBytes)), 1)) : (openBlock(), createBlock("span", {
                            key: 1,
                            class: "text-gray-400"
                          }, "\u7EE7\u627F (" + toDisplayString(unref(formatMiBLabel)(defaults.value.maxProxyBodyBytes)) + ")", 1))
                        ]),
                        createVNode("td", { class: "px-3 py-2.5 text-right tabular-nums" }, [
                          item.fileTimeoutSeconds ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "font-medium text-gray-800 dark:text-gray-200"
                          }, toDisplayString(item.fileTimeoutSeconds) + "s ", 1)) : (openBlock(), createBlock("span", {
                            key: 1,
                            class: "text-gray-400"
                          }, "\u7EE7\u627F (" + toDisplayString(defaults.value.fileTimeoutSeconds) + "s)", 1))
                        ]),
                        createVNode("td", { class: "px-3 py-2.5" }, [
                          createVNode(_component_UBadge, {
                            color: item.expired ? "warning" : "success",
                            variant: "subtle",
                            size: "xs"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(item.expired ? "\u5DF2\u8FC7\u671F" : "\u751F\u6548\u4E2D"), 1)
                            ]),
                            _: 2
                          }, 1032, ["color"]),
                          createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400 tabular-nums" }, toDisplayString(item.expiresAt ? formatDateTime(item.expiresAt) : "\u957F\u671F\u6709\u6548"), 1)
                        ]),
                        createVNode("td", { class: "px-3 py-2.5 max-w-xs" }, [
                          createVNode("div", {
                            class: "text-gray-700 dark:text-gray-300 truncate",
                            title: item.note
                          }, toDisplayString(item.note || "\u2014"), 9, ["title"]),
                          createVNode("div", { class: "mt-0.5 text-[11px] text-gray-400 tabular-nums" }, toDisplayString(item.updatedBy || "Admin") + " \xB7 " + toDisplayString(formatDateTime(item.updatedAt)), 1)
                        ]),
                        createVNode("td", { class: "px-3 py-2.5 text-right whitespace-nowrap space-x-1" }, [
                          createVNode(_component_UButton, {
                            color: "neutral",
                            variant: "ghost",
                            size: "xs",
                            icon: "ph:pencil-simple",
                            onClick: ($event) => openEditModal(item)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" \u7F16\u8F91 ")
                            ]),
                            _: 1
                          }, 8, ["onClick"]),
                          createVNode(_component_UButton, {
                            color: "error",
                            variant: "ghost",
                            size: "xs",
                            icon: "ph:trash",
                            loading: deletingUserId.value === item.userId,
                            onClick: ($event) => removeUserLimit(item)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" \u6062\u590D\u9ED8\u8BA4 ")
                            ]),
                            _: 1
                          }, 8, ["loading", "onClick"])
                        ])
                      ]);
                    }), 128))
                  ])
                ])
              ])) : (openBlock(), createBlock("div", {
                key: 2,
                class: "py-12 text-center text-sm text-gray-400"
              }, toDisplayString(items.value.length ? "\u6CA1\u6709\u5339\u914D\u7684\u7528\u6237\u9650\u989D\u8BB0\u5F55" : "\u5C1A\u672A\u7ED9\u4EFB\u4F55\u6307\u5B9A\u7528\u6237\u8BBE\u7F6E\u72EC\u7ACB\u9650\u989D\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u300C\u65B0\u589E\u7528\u6237\u9650\u989D\u300D\u6DFB\u52A0"), 1))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        open: modalOpen.value,
        "onUpdate:open": ($event) => modalOpen.value = $event,
        "editing-item": editingItem.value,
        onSaved: onUserSaved
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/admin/pages/work-relay.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=work-relay-Bj_4RrnO.mjs.map
