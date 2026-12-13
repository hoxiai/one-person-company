import { u as useI18n$1, af as useFormatTime, ae as useCurrencyFormat, ay as useRoute, al as useRouter, a as useToast, b as useConfirm, aN as useRequestURL, c as useAdminPermissions, aO as useRefundLabels, aP as useLazyFetch, as as usePagination, at as useFetch, _ as _sfc_main$R, e as _sfc_main$X, n as _sfc_main$10, a2 as _sfc_main$u, g as _sfc_main$D, f as _sfc_main$s, an as __nuxt_component_3$3, au as _sfc_main$w, aQ as __nuxt_component_10, a1 as _sfc_main$F, h as _sfc_main$E, ac as _sfc_main$m, aq as _sfc_main$z, aJ as useUserSession, d as useSettings, aR as useLocaleCurrency, i as _sfc_main$L } from './server.mjs';
import { _ as _sfc_main$8 } from './Tabs-BA2WCHVD.mjs';
import { _ as __nuxt_component_6 } from './FullScreenModal-DB95GhJX.mjs';
import { defineComponent, computed, reactive, watch, ref, withAsyncContext, mergeProps, withCtx, createTextVNode, toDisplayString, unref, createSlots, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, withModifiers, isRef, shallowRef, useId, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { dT as TOPUP_MANAGEMENT_ACTIONS, hX as refundStatusColor, hY as isRefundEffectsComplete, bg as INVOICE_STATUSES, h6 as TOPUP_STATUSES, iB as INVOICE_MAX_FILE_BYTES } from '../nitro/nitro.mjs';
import { u as useImageProxy } from './useImageProxy-COOHRx1W.mjs';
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
import './TabsTrigger-kEhFxOSF.mjs';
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

const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "ManualOrderModal",
  __ssrInlineRender: true,
  props: {
    modelValue: { type: Boolean }
  },
  emits: ["update:modelValue", "success"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n$1();
    const toast = useToast();
    useRequestURL();
    const { getSetting, fetchSettings } = useSettings();
    const { baseCurrency } = useLocaleCurrency();
    const isOpen = computed({
      get: () => props.modelValue,
      set: (val) => emit("update:modelValue", val)
    });
    const userMode = ref("select");
    const userQuery = ref("");
    const isSearchingUsers = ref(false);
    const userSearchResults = ref([]);
    const selectedUser = ref(null);
    const customerEmail = ref("");
    const customerNickname = ref("");
    const productsList = ref([]);
    const selectedProductId = ref(void 0);
    const quantity = ref(1);
    const actualAmount = ref(0);
    const currency = ref(baseCurrency.value || "CNY");
    const payStatus = ref("paid");
    const payMethod = ref("manual");
    const tradeNo = ref("");
    const autoFulfill = ref(true);
    const deliveryInfo = ref("");
    const sendEmail = ref(false);
    const isSubmitting = ref(false);
    const createdResult = ref(null);
    const payMethodOptions = computed(() => [
      { value: "manual", label: t("admin.orders.manualOrder.payMethodManual") },
      { value: "bank_transfer", label: t("admin.orders.manualOrder.payMethodBank") },
      { value: "alipay", label: t("admin.orders.manualOrder.payMethodAlipay") },
      { value: "wechat", label: t("admin.orders.manualOrder.payMethodWechat") },
      { value: "stripe", label: t("admin.orders.manualOrder.payMethodStripe") },
      { value: "crypto", label: t("admin.orders.manualOrder.payMethodCrypto") },
      { value: "cash", label: t("admin.orders.manualOrder.payMethodCash") }
    ]);
    const currencyOptions = [
      { value: "CNY", label: "CNY (\u4EBA\u6C11\u5E01 \xA5)" },
      { value: "USD", label: "USD (\u7F8E\u5143 $)" },
      { value: "EUR", label: "EUR (\u6B27\u5143 \u20AC)" },
      { value: "HKD", label: "HKD (\u6E2F\u5E01 HK$)" },
      { value: "JPY", label: "JPY (\u65E5\u5143 \xA5)" }
    ];
    const productOptions = computed(
      () => productsList.value.map((p) => ({
        value: p.id,
        label: `${p.name} \u2014 ${p.price} ${baseCurrency.value || "USD"} (${p.type || "basic"})`
      }))
    );
    const fetchProducts = async () => {
      try {
        const res = await $fetch("/api/admin/products", {
          query: { page: 1, pageSize: 100 }
        });
        productsList.value = ((res == null ? void 0 : res.data) || []).filter((p) => p.isActive !== false);
        if (productsList.value.length > 0 && !selectedProductId.value) {
          selectedProductId.value = productsList.value[0].id;
          handleProductChange(selectedProductId.value);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    };
    let searchTimer = null;
    const handleUserSearchInput = () => {
      clearTimeout(searchTimer);
      const q = userQuery.value.trim();
      if (!q) {
        userSearchResults.value = [];
        return;
      }
      searchTimer = setTimeout(async () => {
        isSearchingUsers.value = true;
        try {
          const res = await $fetch("/api/admin/users", {
            query: { q, page: 1, pageSize: 10 }
          });
          userSearchResults.value = (res == null ? void 0 : res.data) || [];
        } catch (e) {
          userSearchResults.value = [];
        } finally {
          isSearchingUsers.value = false;
        }
      }, 300);
    };
    const selectUser = (user) => {
      selectedUser.value = user;
      userSearchResults.value = [];
      userQuery.value = "";
    };
    const handleProductChange = (productId) => {
      if (!productId) return;
      const prod = productsList.value.find((p) => p.id === Number(productId));
      if (prod) {
        actualAmount.value = Number((Number(prod.price || 0) * (quantity.value || 1)).toFixed(2));
      }
    };
    const handleQuantityChange = () => {
      const q = Math.max(1, quantity.value || 1);
      const prod = productsList.value.find((p) => p.id === Number(selectedProductId.value));
      if (prod) {
        actualAmount.value = Number((Number(prod.price || 0) * q).toFixed(2));
      }
    };
    const resetForm = () => {
      userMode.value = "select";
      userQuery.value = "";
      userSearchResults.value = [];
      selectedUser.value = null;
      customerEmail.value = "";
      customerNickname.value = "";
      quantity.value = 1;
      currency.value = baseCurrency.value || getSetting("currency", "USD") || "CNY";
      payStatus.value = "paid";
      payMethod.value = "manual";
      tradeNo.value = "";
      autoFulfill.value = true;
      deliveryInfo.value = "";
      sendEmail.value = false;
      isSubmitting.value = false;
      createdResult.value = null;
      if (productsList.value.length > 0) {
        selectedProductId.value = productsList.value[0].id;
        handleProductChange(selectedProductId.value);
      }
    };
    watch(
      () => props.modelValue,
      async (open) => {
        if (open) {
          await fetchSettings();
          currency.value = baseCurrency.value || getSetting("currency", "USD") || "CNY";
          resetForm();
          await fetchProducts();
        }
      }
    );
    const copyPaymentUrl = async (url) => {
      try {
        await (void 0).clipboard.writeText(url);
        toast.add({
          title: t("admin.orders.toast.copied"),
          description: t("admin.orders.toast.payment_link_copied"),
          color: "success"
        });
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: "Copy failed",
          color: "error"
        });
      }
    };
    const handleDone = () => {
      var _a;
      isOpen.value = false;
      emit("success", (_a = createdResult.value) == null ? void 0 : _a.order);
    };
    const handleSubmit = async () => {
      var _a;
      let finalEmail = "";
      let finalUserId = void 0;
      if (userMode.value === "select") {
        if (!selectedUser.value) {
          toast.add({
            title: t("admin.orders.toast.error"),
            description: t("admin.orders.manualOrder.validation.emailRequired"),
            color: "error"
          });
          return;
        }
        finalUserId = selectedUser.value.id;
        finalEmail = selectedUser.value.email;
      } else {
        finalEmail = customerEmail.value.trim();
        if (!finalEmail || !finalEmail.includes("@")) {
          toast.add({
            title: t("admin.orders.toast.error"),
            description: t("admin.orders.manualOrder.validation.emailRequired"),
            color: "error"
          });
          return;
        }
      }
      if (!selectedProductId.value) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: t("admin.orders.manualOrder.validation.productRequired"),
          color: "error"
        });
        return;
      }
      isSubmitting.value = true;
      try {
        const payload = {
          userId: finalUserId,
          email: finalEmail,
          nickname: customerNickname.value.trim() || void 0,
          productId: Number(selectedProductId.value),
          quantity: Math.max(1, quantity.value || 1),
          amount: Number(actualAmount.value || 0),
          currency: currency.value,
          payStatus: payStatus.value,
          payMethod: payStatus.value === "paid" ? payMethod.value : "none",
          tradeNo: tradeNo.value.trim() || void 0,
          autoFulfill: autoFulfill.value,
          deliveryInfo: deliveryInfo.value.trim() || void 0,
          sendEmail: sendEmail.value
        };
        const res = await $fetch("/api/admin/orders", {
          method: "POST",
          body: payload
        });
        if (res == null ? void 0 : res.data) {
          createdResult.value = res.data;
          toast.add({
            title: t("admin.orders.toast.success"),
            description: t("admin.orders.manualOrder.successTitle"),
            color: "success"
          });
          emit("success", res.data.order);
        }
      } catch (err) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_a = err.data) == null ? void 0 : _a.message) || err.message || "Create order failed",
          color: "error"
        });
      } finally {
        isSubmitting.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_FullScreenModal = __nuxt_component_6;
      const _component_UIcon = _sfc_main$10;
      const _component_UBadge = _sfc_main$R;
      const _component_UButton = _sfc_main$X;
      const _component_UFormField = _sfc_main$F;
      const _component_UInput = _sfc_main$D;
      const _component_USelect = _sfc_main$u;
      const _component_UCheckbox = _sfc_main$m;
      const _component_UTextarea = _sfc_main$E;
      _push(ssrRenderComponent(_component_FullScreenModal, mergeProps({
        modelValue: isOpen.value,
        "onUpdate:modelValue": ($event) => isOpen.value = $event,
        maxWidth: "sm:max-w-3xl",
        "default-fullscreen": false,
        title: _ctx.$t("admin.orders.manualOrder.title")
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d;
          if (_push2) {
            if (createdResult.value) {
              _push2(`<div class="space-y-6 py-4"${_scopeId}><div class="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/30 p-5"${_scopeId}><div class="flex items-start gap-4"${_scopeId}><div class="p-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-full text-emerald-600 dark:text-emerald-400 shrink-0"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:check-circle-fill",
                class: "w-6 h-6"
              }, null, _parent2, _scopeId));
              _push2(`</div><div class="flex-1 min-w-0"${_scopeId}><h4 class="text-base font-semibold text-emerald-900 dark:text-emerald-200"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.successTitle"))}</h4><p class="text-xs text-emerald-700 dark:text-emerald-300 mt-1 font-mono"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.modal.order_id"))}: ${ssrInterpolate(createdResult.value.id)}</p><p class="text-sm text-emerald-800 dark:text-emerald-300 mt-2"${_scopeId}>`);
              if (((_a = createdResult.value.order) == null ? void 0 : _a.payStatus) === "pending") {
                _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.pendingLinkNotice"))}</span>`);
              } else {
                _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.paidNotice"))}</span>`);
              }
              _push2(`</p></div></div></div>`);
              if (((_b = createdResult.value.order) == null ? void 0 : _b.payStatus) === "pending" && createdResult.value.paymentUrl) {
                _push2(`<div class="p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-[#18181b] space-y-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-xs font-medium text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.modal.payment_link"))}</span>`);
                _push2(ssrRenderComponent(_component_UBadge, {
                  color: "warning",
                  variant: "subtle",
                  size: "xs"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(_ctx.$t("admin.orders.pay_status_pending"))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(_ctx.$t("admin.orders.pay_status_pending")), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div><div class="p-3 bg-white dark:bg-black/40 border border-gray-200 dark:border-gray-700/60 rounded-lg text-xs font-mono text-gray-900 dark:text-gray-200 break-all select-all"${_scopeId}>${ssrInterpolate(createdResult.value.paymentUrl)}</div><div class="flex flex-wrap gap-2 pt-1"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "primary",
                  variant: "solid",
                  icon: "ph:copy",
                  onClick: ($event) => copyPaymentUrl(createdResult.value.paymentUrl)
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.copyLink"))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.copyLink")), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  icon: "ph:arrow-square-out",
                  to: createdResult.value.paymentUrl,
                  target: "_blank"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.openPaymentPage"))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.openPaymentPage")), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="flex justify-end pt-4"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "primary",
                onClick: handleDone
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.close"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.close")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else {
              _push2(`<form class="space-y-6"${_scopeId}><div class="p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] space-y-4"${_scopeId}><div class="flex items-center justify-between border-b border-gray-100 dark:border-gray-800/80 pb-3"${_scopeId}><h4 class="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:user-circle",
                class: "w-4 h-4 text-primary-500"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.userSection"))}</h4><div class="flex bg-gray-100 dark:bg-gray-800/80 p-0.5 rounded-lg text-xs"${_scopeId}><button type="button" class="${ssrRenderClass([userMode.value === "select" ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-medium shadow-xs" : "text-gray-500 hover:text-gray-900 dark:hover:text-white", "px-2.5 py-1 rounded-md transition-colors"])}"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.userModeSelect"))}</button><button type="button" class="${ssrRenderClass([userMode.value === "create" ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-medium shadow-xs" : "text-gray-500 hover:text-gray-900 dark:hover:text-white", "px-2.5 py-1 rounded-md transition-colors"])}"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.userModeCreate"))}</button></div></div>`);
              if (userMode.value === "select") {
                _push2(`<div class="space-y-3"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UFormField, {
                  label: _ctx.$t("admin.orders.manualOrder.searchUser")
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<div class="relative"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UInput, {
                        modelValue: userQuery.value,
                        "onUpdate:modelValue": ($event) => userQuery.value = $event,
                        placeholder: _ctx.$t("admin.orders.manualOrder.searchUser"),
                        icon: "ph:magnifying-glass",
                        class: "w-full",
                        onInput: handleUserSearchInput
                      }, null, _parent3, _scopeId2));
                      if (isSearchingUsers.value) {
                        _push3(`<div class="absolute right-3 top-2.5 text-xs text-gray-400"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.searching"))}</div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div>`);
                    } else {
                      return [
                        createVNode("div", { class: "relative" }, [
                          createVNode(_component_UInput, {
                            modelValue: userQuery.value,
                            "onUpdate:modelValue": ($event) => userQuery.value = $event,
                            placeholder: _ctx.$t("admin.orders.manualOrder.searchUser"),
                            icon: "ph:magnifying-glass",
                            class: "w-full",
                            onInput: handleUserSearchInput
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                          isSearchingUsers.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "absolute right-3 top-2.5 text-xs text-gray-400"
                          }, toDisplayString(_ctx.$t("admin.orders.manualOrder.searching")), 1)) : createCommentVNode("", true)
                        ])
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                if (userSearchResults.value.length > 0) {
                  _push2(`<div class="max-h-48 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-800 bg-gray-50 dark:bg-gray-900/40"${_scopeId}><!--[-->`);
                  ssrRenderList(userSearchResults.value, (user) => {
                    var _a2, _b2, _c2;
                    _push2(`<div class="${ssrRenderClass([((_a2 = selectedUser.value) == null ? void 0 : _a2.id) === user.id ? "bg-primary-50 dark:bg-primary-950/30" : "", "p-2.5 flex items-center justify-between cursor-pointer hover:bg-primary-50/50 dark:hover:bg-primary-950/20 transition-colors"])}"${_scopeId}><div class="flex flex-col min-w-0"${_scopeId}><span class="text-xs font-medium text-gray-900 dark:text-white flex items-center gap-1.5 truncate"${_scopeId}>`);
                    _push2(ssrRenderComponent(_component_UIcon, {
                      name: "ph:user",
                      class: "w-3.5 h-3.5 text-primary-500 shrink-0"
                    }, null, _parent2, _scopeId));
                    _push2(` ${ssrInterpolate(user.email)}</span>`);
                    if (user.nickname) {
                      _push2(`<span class="text-[11px] text-gray-500 truncate"${_scopeId}>${ssrInterpolate(user.nickname)} (ID: ${ssrInterpolate(user.id)}) </span>`);
                    } else {
                      _push2(`<!---->`);
                    }
                    _push2(`</div>`);
                    _push2(ssrRenderComponent(_component_UButton, {
                      size: "xs",
                      color: ((_b2 = selectedUser.value) == null ? void 0 : _b2.id) === user.id ? "primary" : "neutral",
                      variant: ((_c2 = selectedUser.value) == null ? void 0 : _c2.id) === user.id ? "solid" : "ghost"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        var _a3, _b3;
                        if (_push3) {
                          _push3(`${ssrInterpolate(((_a3 = selectedUser.value) == null ? void 0 : _a3.id) === user.id ? "\u2713" : "+")}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(((_b3 = selectedUser.value) == null ? void 0 : _b3.id) === user.id ? "\u2713" : "+"), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                    _push2(`</div>`);
                  });
                  _push2(`<!--]--></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (selectedUser.value) {
                  _push2(`<div class="flex items-center justify-between p-3 rounded-lg border border-primary-200 dark:border-primary-800/60 bg-primary-50/60 dark:bg-primary-950/20"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:check-circle-fill",
                    class: "w-4 h-4 text-primary-600 dark:text-primary-400"
                  }, null, _parent2, _scopeId));
                  _push2(`<span class="text-xs font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(selectedUser.value.email)}</span>`);
                  if (selectedUser.value.nickname) {
                    _push2(`<span class="text-xs text-gray-500"${_scopeId}> (${ssrInterpolate(selectedUser.value.nickname)}) </span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div>`);
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:x",
                    onClick: ($event) => selectedUser.value = null
                  }, null, _parent2, _scopeId));
                  _push2(`</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UFormField, {
                  label: _ctx.$t("admin.orders.manualOrder.email"),
                  required: ""
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_UInput, {
                        modelValue: customerEmail.value,
                        "onUpdate:modelValue": ($event) => customerEmail.value = $event,
                        type: "email",
                        required: "",
                        placeholder: _ctx.$t("admin.orders.manualOrder.emailPlaceholder"),
                        class: "w-full"
                      }, null, _parent3, _scopeId2));
                      _push3(`<p class="text-[11px] text-gray-500 mt-1"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.emailHelp"))}</p>`);
                    } else {
                      return [
                        createVNode(_component_UInput, {
                          modelValue: customerEmail.value,
                          "onUpdate:modelValue": ($event) => customerEmail.value = $event,
                          type: "email",
                          required: "",
                          placeholder: _ctx.$t("admin.orders.manualOrder.emailPlaceholder"),
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                        createVNode("p", { class: "text-[11px] text-gray-500 mt-1" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.emailHelp")), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(ssrRenderComponent(_component_UFormField, {
                  label: _ctx.$t("admin.orders.manualOrder.nickname")
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_UInput, {
                        modelValue: customerNickname.value,
                        "onUpdate:modelValue": ($event) => customerNickname.value = $event,
                        placeholder: _ctx.$t("admin.orders.manualOrder.nicknamePlaceholder"),
                        class: "w-full"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode(_component_UInput, {
                          modelValue: customerNickname.value,
                          "onUpdate:modelValue": ($event) => customerNickname.value = $event,
                          placeholder: _ctx.$t("admin.orders.manualOrder.nicknamePlaceholder"),
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div>`);
              }
              _push2(`</div><div class="p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] space-y-4"${_scopeId}><h4 class="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-gray-800/80 pb-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:package",
                class: "w-4 h-4 text-primary-500"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.productSection"))}</h4><div class="grid grid-cols-1 md:grid-cols-3 gap-4"${_scopeId}><div class="md:col-span-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UFormField, {
                label: _ctx.$t("admin.orders.manualOrder.selectProduct"),
                required: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_USelect, {
                      modelValue: selectedProductId.value,
                      "onUpdate:modelValue": [($event) => selectedProductId.value = $event, handleProductChange],
                      items: productOptions.value,
                      placeholder: _ctx.$t("admin.orders.manualOrder.selectProductPlaceholder"),
                      class: "w-full"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_USelect, {
                        modelValue: selectedProductId.value,
                        "onUpdate:modelValue": [($event) => selectedProductId.value = $event, handleProductChange],
                        items: productOptions.value,
                        placeholder: _ctx.$t("admin.orders.manualOrder.selectProductPlaceholder"),
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "items", "placeholder"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UFormField, {
                label: _ctx.$t("admin.orders.manualOrder.quantity"),
                required: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_UInput, {
                      modelValue: quantity.value,
                      "onUpdate:modelValue": ($event) => quantity.value = $event,
                      modelModifiers: { number: true },
                      type: "number",
                      min: "1",
                      step: "1",
                      required: "",
                      class: "w-full",
                      onInput: handleQuantityChange
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_UInput, {
                        modelValue: quantity.value,
                        "onUpdate:modelValue": ($event) => quantity.value = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        min: "1",
                        step: "1",
                        required: "",
                        class: "w-full",
                        onInput: handleQuantityChange
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div><div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UFormField, {
                label: _ctx.$t("admin.orders.manualOrder.customAmount"),
                required: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_UInput, {
                      modelValue: actualAmount.value,
                      "onUpdate:modelValue": ($event) => actualAmount.value = $event,
                      modelModifiers: { number: true },
                      type: "number",
                      min: "0",
                      step: "0.01",
                      required: "",
                      class: "w-full"
                    }, null, _parent3, _scopeId2));
                    _push3(`<p class="text-[11px] text-gray-500 mt-1"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.customAmountHelp"))}</p>`);
                  } else {
                    return [
                      createVNode(_component_UInput, {
                        modelValue: actualAmount.value,
                        "onUpdate:modelValue": ($event) => actualAmount.value = $event,
                        modelModifiers: { number: true },
                        type: "number",
                        min: "0",
                        step: "0.01",
                        required: "",
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                      createVNode("p", { class: "text-[11px] text-gray-500 mt-1" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.customAmountHelp")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UFormField, {
                label: _ctx.$t("admin.orders.manualOrder.currency")
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_USelect, {
                      modelValue: currency.value,
                      "onUpdate:modelValue": ($event) => currency.value = $event,
                      items: currencyOptions,
                      class: "w-full"
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_USelect, {
                        modelValue: currency.value,
                        "onUpdate:modelValue": ($event) => currency.value = $event,
                        items: currencyOptions,
                        class: "w-full"
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div><div class="p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] space-y-4"${_scopeId}><h4 class="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-gray-800/80 pb-3"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:credit-card",
                class: "w-4 h-4 text-primary-500"
              }, null, _parent2, _scopeId));
              _push2(` ${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.paymentSection"))}</h4>`);
              _push2(ssrRenderComponent(_component_UFormField, {
                label: _ctx.$t("admin.orders.manualOrder.payMode")
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-3"${_scopeId2}><div class="${ssrRenderClass([payStatus.value === "paid" ? "border-primary-500 bg-primary-50/30 dark:bg-primary-950/20 ring-1 ring-primary-500" : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700", "p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3"])}"${_scopeId2}><div class="${ssrRenderClass([payStatus.value === "paid" ? "border-primary-600 bg-primary-600 text-white" : "border-gray-400", "w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0"])}"${_scopeId2}>`);
                    if (payStatus.value === "paid") {
                      _push3(`<div class="w-1.5 h-1.5 rounded-full bg-white"${_scopeId2}></div>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div><div class="flex flex-col"${_scopeId2}><span class="text-xs font-semibold text-gray-900 dark:text-white"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.payModePaid"))}</span><span class="text-[11px] text-gray-500 mt-0.5"${_scopeId2}> \u5DF2\u5728\u7EBF\u4E0B\u6216\u5916\u90E8\u6536\u6B3E\uFF0C\u76F4\u63A5\u6807\u8BB0\u5DF2\u4ED8\u5E76\u53EF\u7ACB\u5373\u5F00\u901A\u670D\u52A1\u3002 </span></div></div><div class="${ssrRenderClass([payStatus.value === "pending" ? "border-primary-500 bg-primary-50/30 dark:bg-primary-950/20 ring-1 ring-primary-500" : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700", "p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3"])}"${_scopeId2}><div class="${ssrRenderClass([payStatus.value === "pending" ? "border-primary-600 bg-primary-600 text-white" : "border-gray-400", "w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0"])}"${_scopeId2}>`);
                    if (payStatus.value === "pending") {
                      _push3(`<div class="w-1.5 h-1.5 rounded-full bg-white"${_scopeId2}></div>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div><div class="flex flex-col"${_scopeId2}><span class="text-xs font-semibold text-gray-900 dark:text-white"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.payModePending"))}</span><span class="text-[11px] text-gray-500 mt-0.5"${_scopeId2}> \u751F\u6210\u5F85\u4ED8\u6B3E\u8BA2\u5355\u4E0E\u4E13\u5C5E\u652F\u4ED8\u94FE\u63A5\uFF0C\u53D1\u7ED9\u5BA2\u6237\u81EA\u884C\u4ED8\u6B3E\u3002 </span></div></div></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-3" }, [
                        createVNode("div", {
                          class: ["p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3", payStatus.value === "paid" ? "border-primary-500 bg-primary-50/30 dark:bg-primary-950/20 ring-1 ring-primary-500" : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"],
                          onClick: ($event) => payStatus.value = "paid"
                        }, [
                          createVNode("div", {
                            class: ["w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0", payStatus.value === "paid" ? "border-primary-600 bg-primary-600 text-white" : "border-gray-400"]
                          }, [
                            payStatus.value === "paid" ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "w-1.5 h-1.5 rounded-full bg-white"
                            })) : createCommentVNode("", true)
                          ], 2),
                          createVNode("div", { class: "flex flex-col" }, [
                            createVNode("span", { class: "text-xs font-semibold text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.payModePaid")), 1),
                            createVNode("span", { class: "text-[11px] text-gray-500 mt-0.5" }, " \u5DF2\u5728\u7EBF\u4E0B\u6216\u5916\u90E8\u6536\u6B3E\uFF0C\u76F4\u63A5\u6807\u8BB0\u5DF2\u4ED8\u5E76\u53EF\u7ACB\u5373\u5F00\u901A\u670D\u52A1\u3002 ")
                          ])
                        ], 10, ["onClick"]),
                        createVNode("div", {
                          class: ["p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3", payStatus.value === "pending" ? "border-primary-500 bg-primary-50/30 dark:bg-primary-950/20 ring-1 ring-primary-500" : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"],
                          onClick: ($event) => payStatus.value = "pending"
                        }, [
                          createVNode("div", {
                            class: ["w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0", payStatus.value === "pending" ? "border-primary-600 bg-primary-600 text-white" : "border-gray-400"]
                          }, [
                            payStatus.value === "pending" ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "w-1.5 h-1.5 rounded-full bg-white"
                            })) : createCommentVNode("", true)
                          ], 2),
                          createVNode("div", { class: "flex flex-col" }, [
                            createVNode("span", { class: "text-xs font-semibold text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.payModePending")), 1),
                            createVNode("span", { class: "text-[11px] text-gray-500 mt-0.5" }, " \u751F\u6210\u5F85\u4ED8\u6B3E\u8BA2\u5355\u4E0E\u4E13\u5C5E\u652F\u4ED8\u94FE\u63A5\uFF0C\u53D1\u7ED9\u5BA2\u6237\u81EA\u884C\u4ED8\u6B3E\u3002 ")
                          ])
                        ], 10, ["onClick"])
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (payStatus.value === "paid") {
                _push2(`<div class="space-y-4 pt-2 border-t border-gray-100 dark:border-gray-800/80"${_scopeId}><div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UFormField, {
                  label: _ctx.$t("admin.orders.manualOrder.payMethod")
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_USelect, {
                        modelValue: payMethod.value,
                        "onUpdate:modelValue": ($event) => payMethod.value = $event,
                        items: payMethodOptions.value,
                        class: "w-full"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode(_component_USelect, {
                          modelValue: payMethod.value,
                          "onUpdate:modelValue": ($event) => payMethod.value = $event,
                          items: payMethodOptions.value,
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(ssrRenderComponent(_component_UFormField, {
                  label: _ctx.$t("admin.orders.manualOrder.tradeNo")
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_UInput, {
                        modelValue: tradeNo.value,
                        "onUpdate:modelValue": ($event) => tradeNo.value = $event,
                        placeholder: _ctx.$t("admin.orders.manualOrder.tradeNoPlaceholder"),
                        class: "w-full"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode(_component_UInput, {
                          modelValue: tradeNo.value,
                          "onUpdate:modelValue": ($event) => tradeNo.value = $event,
                          placeholder: _ctx.$t("admin.orders.manualOrder.tradeNoPlaceholder"),
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div><div class="pt-1"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UCheckbox, {
                  modelValue: autoFulfill.value,
                  "onUpdate:modelValue": ($event) => autoFulfill.value = $event,
                  label: _ctx.$t("admin.orders.manualOrder.autoFulfill"),
                  description: _ctx.$t("admin.orders.manualOrder.autoFulfillHelp")
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
                _push2(ssrRenderComponent(_component_UFormField, {
                  label: _ctx.$t("admin.orders.manualOrder.deliveryInfo")
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(ssrRenderComponent(_component_UTextarea, {
                        modelValue: deliveryInfo.value,
                        "onUpdate:modelValue": ($event) => deliveryInfo.value = $event,
                        rows: 2,
                        placeholder: _ctx.$t("admin.orders.manualOrder.deliveryInfoPlaceholder"),
                        class: "w-full"
                      }, null, _parent3, _scopeId2));
                    } else {
                      return [
                        createVNode(_component_UTextarea, {
                          modelValue: deliveryInfo.value,
                          "onUpdate:modelValue": ($event) => deliveryInfo.value = $event,
                          rows: 2,
                          placeholder: _ctx.$t("admin.orders.manualOrder.deliveryInfoPlaceholder"),
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="pt-2 border-t border-gray-100 dark:border-gray-800/80"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UCheckbox, {
                modelValue: sendEmail.value,
                "onUpdate:modelValue": ($event) => sendEmail.value = $event,
                label: _ctx.$t("admin.orders.manualOrder.sendEmail")
              }, null, _parent2, _scopeId));
              _push2(`</div></div><div class="flex justify-end gap-3 pt-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                onClick: ($event) => isOpen.value = false
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("admin.common.cancel"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("admin.common.cancel")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                type: "submit",
                color: "primary",
                loading: isSubmitting.value
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(_ctx.$t("admin.orders.manualOrder.submit"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.submit")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></form>`);
            }
          } else {
            return [
              createdResult.value ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-6 py-4"
              }, [
                createVNode("div", { class: "rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/30 p-5" }, [
                  createVNode("div", { class: "flex items-start gap-4" }, [
                    createVNode("div", { class: "p-2 bg-emerald-100 dark:bg-emerald-900/50 rounded-full text-emerald-600 dark:text-emerald-400 shrink-0" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:check-circle-fill",
                        class: "w-6 h-6"
                      })
                    ]),
                    createVNode("div", { class: "flex-1 min-w-0" }, [
                      createVNode("h4", { class: "text-base font-semibold text-emerald-900 dark:text-emerald-200" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.successTitle")), 1),
                      createVNode("p", { class: "text-xs text-emerald-700 dark:text-emerald-300 mt-1 font-mono" }, toDisplayString(_ctx.$t("admin.orders.modal.order_id")) + ": " + toDisplayString(createdResult.value.id), 1),
                      createVNode("p", { class: "text-sm text-emerald-800 dark:text-emerald-300 mt-2" }, [
                        ((_c = createdResult.value.order) == null ? void 0 : _c.payStatus) === "pending" ? (openBlock(), createBlock("span", { key: 0 }, toDisplayString(_ctx.$t("admin.orders.manualOrder.pendingLinkNotice")), 1)) : (openBlock(), createBlock("span", { key: 1 }, toDisplayString(_ctx.$t("admin.orders.manualOrder.paidNotice")), 1))
                      ])
                    ])
                  ])
                ]),
                ((_d = createdResult.value.order) == null ? void 0 : _d.payStatus) === "pending" && createdResult.value.paymentUrl ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-[#18181b] space-y-3"
                }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("span", { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, toDisplayString(_ctx.$t("admin.orders.modal.payment_link")), 1),
                    createVNode(_component_UBadge, {
                      color: "warning",
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("admin.orders.pay_status_pending")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  createVNode("div", { class: "p-3 bg-white dark:bg-black/40 border border-gray-200 dark:border-gray-700/60 rounded-lg text-xs font-mono text-gray-900 dark:text-gray-200 break-all select-all" }, toDisplayString(createdResult.value.paymentUrl), 1),
                  createVNode("div", { class: "flex flex-wrap gap-2 pt-1" }, [
                    createVNode(_component_UButton, {
                      color: "primary",
                      variant: "solid",
                      icon: "ph:copy",
                      onClick: ($event) => copyPaymentUrl(createdResult.value.paymentUrl)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.copyLink")), 1)
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "outline",
                      icon: "ph:arrow-square-out",
                      to: createdResult.value.paymentUrl,
                      target: "_blank"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.openPaymentPage")), 1)
                      ]),
                      _: 1
                    }, 8, ["to"])
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "flex justify-end pt-4" }, [
                  createVNode(_component_UButton, {
                    color: "primary",
                    onClick: handleDone
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.close")), 1)
                    ]),
                    _: 1
                  })
                ])
              ])) : (openBlock(), createBlock("form", {
                key: 1,
                onSubmit: withModifiers(handleSubmit, ["prevent"]),
                class: "space-y-6"
              }, [
                createVNode("div", { class: "p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] space-y-4" }, [
                  createVNode("div", { class: "flex items-center justify-between border-b border-gray-100 dark:border-gray-800/80 pb-3" }, [
                    createVNode("h4", { class: "text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:user-circle",
                        class: "w-4 h-4 text-primary-500"
                      }),
                      createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.manualOrder.userSection")), 1)
                    ]),
                    createVNode("div", { class: "flex bg-gray-100 dark:bg-gray-800/80 p-0.5 rounded-lg text-xs" }, [
                      createVNode("button", {
                        type: "button",
                        class: ["px-2.5 py-1 rounded-md transition-colors", userMode.value === "select" ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-medium shadow-xs" : "text-gray-500 hover:text-gray-900 dark:hover:text-white"],
                        onClick: ($event) => userMode.value = "select"
                      }, toDisplayString(_ctx.$t("admin.orders.manualOrder.userModeSelect")), 11, ["onClick"]),
                      createVNode("button", {
                        type: "button",
                        class: ["px-2.5 py-1 rounded-md transition-colors", userMode.value === "create" ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white font-medium shadow-xs" : "text-gray-500 hover:text-gray-900 dark:hover:text-white"],
                        onClick: ($event) => userMode.value = "create"
                      }, toDisplayString(_ctx.$t("admin.orders.manualOrder.userModeCreate")), 11, ["onClick"])
                    ])
                  ]),
                  userMode.value === "select" ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "space-y-3"
                  }, [
                    createVNode(_component_UFormField, {
                      label: _ctx.$t("admin.orders.manualOrder.searchUser")
                    }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "relative" }, [
                          createVNode(_component_UInput, {
                            modelValue: userQuery.value,
                            "onUpdate:modelValue": ($event) => userQuery.value = $event,
                            placeholder: _ctx.$t("admin.orders.manualOrder.searchUser"),
                            icon: "ph:magnifying-glass",
                            class: "w-full",
                            onInput: handleUserSearchInput
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                          isSearchingUsers.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "absolute right-3 top-2.5 text-xs text-gray-400"
                          }, toDisplayString(_ctx.$t("admin.orders.manualOrder.searching")), 1)) : createCommentVNode("", true)
                        ])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    userSearchResults.value.length > 0 ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "max-h-48 overflow-y-auto rounded-lg border border-gray-200 dark:border-gray-700 divide-y divide-gray-100 dark:divide-gray-800 bg-gray-50 dark:bg-gray-900/40"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(userSearchResults.value, (user) => {
                        var _a2, _b2, _c2;
                        return openBlock(), createBlock("div", {
                          key: user.id,
                          class: ["p-2.5 flex items-center justify-between cursor-pointer hover:bg-primary-50/50 dark:hover:bg-primary-950/20 transition-colors", ((_a2 = selectedUser.value) == null ? void 0 : _a2.id) === user.id ? "bg-primary-50 dark:bg-primary-950/30" : ""],
                          onClick: ($event) => selectUser(user)
                        }, [
                          createVNode("div", { class: "flex flex-col min-w-0" }, [
                            createVNode("span", { class: "text-xs font-medium text-gray-900 dark:text-white flex items-center gap-1.5 truncate" }, [
                              createVNode(_component_UIcon, {
                                name: "ph:user",
                                class: "w-3.5 h-3.5 text-primary-500 shrink-0"
                              }),
                              createTextVNode(" " + toDisplayString(user.email), 1)
                            ]),
                            user.nickname ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "text-[11px] text-gray-500 truncate"
                            }, toDisplayString(user.nickname) + " (ID: " + toDisplayString(user.id) + ") ", 1)) : createCommentVNode("", true)
                          ]),
                          createVNode(_component_UButton, {
                            size: "xs",
                            color: ((_b2 = selectedUser.value) == null ? void 0 : _b2.id) === user.id ? "primary" : "neutral",
                            variant: ((_c2 = selectedUser.value) == null ? void 0 : _c2.id) === user.id ? "solid" : "ghost"
                          }, {
                            default: withCtx(() => {
                              var _a3;
                              return [
                                createTextVNode(toDisplayString(((_a3 = selectedUser.value) == null ? void 0 : _a3.id) === user.id ? "\u2713" : "+"), 1)
                              ];
                            }),
                            _: 2
                          }, 1032, ["color", "variant"])
                        ], 10, ["onClick"]);
                      }), 128))
                    ])) : createCommentVNode("", true),
                    selectedUser.value ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "flex items-center justify-between p-3 rounded-lg border border-primary-200 dark:border-primary-800/60 bg-primary-50/60 dark:bg-primary-950/20"
                    }, [
                      createVNode("div", { class: "flex items-center gap-2" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:check-circle-fill",
                          class: "w-4 h-4 text-primary-600 dark:text-primary-400"
                        }),
                        createVNode("span", { class: "text-xs font-medium text-gray-900 dark:text-white" }, toDisplayString(selectedUser.value.email), 1),
                        selectedUser.value.nickname ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-xs text-gray-500"
                        }, " (" + toDisplayString(selectedUser.value.nickname) + ") ", 1)) : createCommentVNode("", true)
                      ]),
                      createVNode(_component_UButton, {
                        size: "xs",
                        color: "neutral",
                        variant: "ghost",
                        icon: "ph:x",
                        onClick: ($event) => selectedUser.value = null
                      }, null, 8, ["onClick"])
                    ])) : createCommentVNode("", true)
                  ])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "grid grid-cols-1 md:grid-cols-2 gap-4"
                  }, [
                    createVNode(_component_UFormField, {
                      label: _ctx.$t("admin.orders.manualOrder.email"),
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: customerEmail.value,
                          "onUpdate:modelValue": ($event) => customerEmail.value = $event,
                          type: "email",
                          required: "",
                          placeholder: _ctx.$t("admin.orders.manualOrder.emailPlaceholder"),
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                        createVNode("p", { class: "text-[11px] text-gray-500 mt-1" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.emailHelp")), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_UFormField, {
                      label: _ctx.$t("admin.orders.manualOrder.nickname")
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: customerNickname.value,
                          "onUpdate:modelValue": ($event) => customerNickname.value = $event,
                          placeholder: _ctx.$t("admin.orders.manualOrder.nicknamePlaceholder"),
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ]))
                ]),
                createVNode("div", { class: "p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] space-y-4" }, [
                  createVNode("h4", { class: "text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-gray-800/80 pb-3" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:package",
                      class: "w-4 h-4 text-primary-500"
                    }),
                    createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.manualOrder.productSection")), 1)
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 md:grid-cols-3 gap-4" }, [
                    createVNode("div", { class: "md:col-span-2" }, [
                      createVNode(_component_UFormField, {
                        label: _ctx.$t("admin.orders.manualOrder.selectProduct"),
                        required: ""
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_USelect, {
                            modelValue: selectedProductId.value,
                            "onUpdate:modelValue": [($event) => selectedProductId.value = $event, handleProductChange],
                            items: productOptions.value,
                            placeholder: _ctx.$t("admin.orders.manualOrder.selectProductPlaceholder"),
                            class: "w-full"
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "items", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    createVNode("div", null, [
                      createVNode(_component_UFormField, {
                        label: _ctx.$t("admin.orders.manualOrder.quantity"),
                        required: ""
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_UInput, {
                            modelValue: quantity.value,
                            "onUpdate:modelValue": ($event) => quantity.value = $event,
                            modelModifiers: { number: true },
                            type: "number",
                            min: "1",
                            step: "1",
                            required: "",
                            class: "w-full",
                            onInput: handleQuantityChange
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ])
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-1" }, [
                    createVNode(_component_UFormField, {
                      label: _ctx.$t("admin.orders.manualOrder.customAmount"),
                      required: ""
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UInput, {
                          modelValue: actualAmount.value,
                          "onUpdate:modelValue": ($event) => actualAmount.value = $event,
                          modelModifiers: { number: true },
                          type: "number",
                          min: "0",
                          step: "0.01",
                          required: "",
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                        createVNode("p", { class: "text-[11px] text-gray-500 mt-1" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.customAmountHelp")), 1)
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    createVNode(_component_UFormField, {
                      label: _ctx.$t("admin.orders.manualOrder.currency")
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_USelect, {
                          modelValue: currency.value,
                          "onUpdate:modelValue": ($event) => currency.value = $event,
                          items: currencyOptions,
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ])
                ]),
                createVNode("div", { class: "p-5 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] space-y-4" }, [
                  createVNode("h4", { class: "text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2 border-b border-gray-100 dark:border-gray-800/80 pb-3" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:credit-card",
                      class: "w-4 h-4 text-primary-500"
                    }),
                    createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.manualOrder.paymentSection")), 1)
                  ]),
                  createVNode(_component_UFormField, {
                    label: _ctx.$t("admin.orders.manualOrder.payMode")
                  }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-3" }, [
                        createVNode("div", {
                          class: ["p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3", payStatus.value === "paid" ? "border-primary-500 bg-primary-50/30 dark:bg-primary-950/20 ring-1 ring-primary-500" : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"],
                          onClick: ($event) => payStatus.value = "paid"
                        }, [
                          createVNode("div", {
                            class: ["w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0", payStatus.value === "paid" ? "border-primary-600 bg-primary-600 text-white" : "border-gray-400"]
                          }, [
                            payStatus.value === "paid" ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "w-1.5 h-1.5 rounded-full bg-white"
                            })) : createCommentVNode("", true)
                          ], 2),
                          createVNode("div", { class: "flex flex-col" }, [
                            createVNode("span", { class: "text-xs font-semibold text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.payModePaid")), 1),
                            createVNode("span", { class: "text-[11px] text-gray-500 mt-0.5" }, " \u5DF2\u5728\u7EBF\u4E0B\u6216\u5916\u90E8\u6536\u6B3E\uFF0C\u76F4\u63A5\u6807\u8BB0\u5DF2\u4ED8\u5E76\u53EF\u7ACB\u5373\u5F00\u901A\u670D\u52A1\u3002 ")
                          ])
                        ], 10, ["onClick"]),
                        createVNode("div", {
                          class: ["p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3", payStatus.value === "pending" ? "border-primary-500 bg-primary-50/30 dark:bg-primary-950/20 ring-1 ring-primary-500" : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700"],
                          onClick: ($event) => payStatus.value = "pending"
                        }, [
                          createVNode("div", {
                            class: ["w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0", payStatus.value === "pending" ? "border-primary-600 bg-primary-600 text-white" : "border-gray-400"]
                          }, [
                            payStatus.value === "pending" ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "w-1.5 h-1.5 rounded-full bg-white"
                            })) : createCommentVNode("", true)
                          ], 2),
                          createVNode("div", { class: "flex flex-col" }, [
                            createVNode("span", { class: "text-xs font-semibold text-gray-900 dark:text-white" }, toDisplayString(_ctx.$t("admin.orders.manualOrder.payModePending")), 1),
                            createVNode("span", { class: "text-[11px] text-gray-500 mt-0.5" }, " \u751F\u6210\u5F85\u4ED8\u6B3E\u8BA2\u5355\u4E0E\u4E13\u5C5E\u652F\u4ED8\u94FE\u63A5\uFF0C\u53D1\u7ED9\u5BA2\u6237\u81EA\u884C\u4ED8\u6B3E\u3002 ")
                          ])
                        ], 10, ["onClick"])
                      ])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  payStatus.value === "paid" ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "space-y-4 pt-2 border-t border-gray-100 dark:border-gray-800/80"
                  }, [
                    createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                      createVNode(_component_UFormField, {
                        label: _ctx.$t("admin.orders.manualOrder.payMethod")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_USelect, {
                            modelValue: payMethod.value,
                            "onUpdate:modelValue": ($event) => payMethod.value = $event,
                            items: payMethodOptions.value,
                            class: "w-full"
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_UFormField, {
                        label: _ctx.$t("admin.orders.manualOrder.tradeNo")
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_UInput, {
                            modelValue: tradeNo.value,
                            "onUpdate:modelValue": ($event) => tradeNo.value = $event,
                            placeholder: _ctx.$t("admin.orders.manualOrder.tradeNoPlaceholder"),
                            class: "w-full"
                          }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                        ]),
                        _: 1
                      }, 8, ["label"])
                    ]),
                    createVNode("div", { class: "pt-1" }, [
                      createVNode(_component_UCheckbox, {
                        modelValue: autoFulfill.value,
                        "onUpdate:modelValue": ($event) => autoFulfill.value = $event,
                        label: _ctx.$t("admin.orders.manualOrder.autoFulfill"),
                        description: _ctx.$t("admin.orders.manualOrder.autoFulfillHelp")
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "description"])
                    ]),
                    createVNode(_component_UFormField, {
                      label: _ctx.$t("admin.orders.manualOrder.deliveryInfo")
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_UTextarea, {
                          modelValue: deliveryInfo.value,
                          "onUpdate:modelValue": ($event) => deliveryInfo.value = $event,
                          rows: 2,
                          placeholder: _ctx.$t("admin.orders.manualOrder.deliveryInfoPlaceholder"),
                          class: "w-full"
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "pt-2 border-t border-gray-100 dark:border-gray-800/80" }, [
                    createVNode(_component_UCheckbox, {
                      modelValue: sendEmail.value,
                      "onUpdate:modelValue": ($event) => sendEmail.value = $event,
                      label: _ctx.$t("admin.orders.manualOrder.sendEmail")
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "label"])
                  ])
                ]),
                createVNode("div", { class: "flex justify-end gap-3 pt-2" }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    onClick: ($event) => isOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("admin.common.cancel")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  createVNode(_component_UButton, {
                    type: "submit",
                    color: "primary",
                    loading: isSubmitting.value
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(_ctx.$t("admin.orders.manualOrder.submit")), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"])
                ])
              ], 32))
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/orders/ManualOrderModal.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const AdminOrdersManualOrderModal = Object.assign(_sfc_main$7, { __name: "AdminOrdersManualOrderModal" });
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "TopupManagementModal",
  __ssrInlineRender: true,
  props: {
    modelValue: { type: Boolean },
    action: {},
    records: {}
  },
  emits: ["update:modelValue", "changed"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n$1();
    const toast = useToast();
    const formId = useId();
    const reason = ref("");
    const saving = ref(false);
    const results = ref(null);
    const open = computed({ get: () => props.modelValue, set: (value) => emit("update:modelValue", value) });
    const title = computed(() => t(`admin.topups.management.${props.action}`));
    const unresolved = computed(() => {
      var _a;
      return ((_a = results.value) == null ? void 0 : _a.filter((row) => row.outcome === "skipped" || row.outcome === "failed")) || [];
    });
    const summary = computed(() => {
      var _a, _b;
      return {
        updated: ((_a = results.value) == null ? void 0 : _a.filter((row) => row.outcome === "updated").length) || 0,
        unchanged: ((_b = results.value) == null ? void 0 : _b.filter((row) => row.outcome === "unchanged").length) || 0,
        skipped: unresolved.value.length
      };
    });
    async function submit() {
      if (saving.value || !reason.value.trim() || !props.records.length) return;
      saving.value = true;
      try {
        const response = await $fetch("/api/admin/topups/manage", {
          method: "POST",
          body: { action: props.action, ids: props.records.map((row) => row.id), reason: reason.value.trim() }
        });
        results.value = response.data.results;
        emit("changed");
        if (!unresolved.value.length) {
          toast.add({ title: t("admin.topups.management.result", summary.value), color: "success" });
          open.value = false;
        }
      } catch (error) {
        toast.add({ title: t("admin.topups.management.failed"), description: error instanceof Error ? error.message : String(error), color: "error" });
      } finally {
        saving.value = false;
      }
    }
    watch(() => props.modelValue, (value) => {
      if (value) {
        reason.value = "";
        results.value = null;
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UModal = _sfc_main$L;
      const _component_UFormField = _sfc_main$F;
      const _component_UTextarea = _sfc_main$E;
      const _component_UButton = _sfc_main$X;
      _push(ssrRenderComponent(_component_UModal, mergeProps({
        open: unref(open),
        "onUpdate:open": ($event) => isRef(open) ? open.value = $event : null,
        title: unref(title),
        dismissible: !unref(saving)
      }, _attrs), {
        body: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (!unref(results)) {
              _push2(`<form${ssrRenderAttr("id", unref(formId))} class="space-y-4"${_scopeId}><p class="text-sm text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)(`admin.topups.management.${__props.action}Hint`, { count: __props.records.length }))}</p>`);
              _push2(ssrRenderComponent(_component_UFormField, {
                label: unref(t)("admin.topups.management.reason"),
                required: ""
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(ssrRenderComponent(_component_UTextarea, {
                      modelValue: unref(reason),
                      "onUpdate:modelValue": ($event) => isRef(reason) ? reason.value = $event : null,
                      class: "w-full",
                      rows: 3,
                      maxlength: 500,
                      required: "",
                      disabled: unref(saving)
                    }, null, _parent3, _scopeId2));
                  } else {
                    return [
                      createVNode(_component_UTextarea, {
                        modelValue: unref(reason),
                        "onUpdate:modelValue": ($event) => isRef(reason) ? reason.value = $event : null,
                        class: "w-full",
                        rows: 3,
                        maxlength: 500,
                        required: "",
                        disabled: unref(saving)
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</form>`);
            } else {
              _push2(`<div class="space-y-3"${_scopeId}><p class="text-sm"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.management.result", unref(summary)))}</p>`);
              if (unref(unresolved).length) {
                _push2(`<ul class="max-h-64 space-y-2 overflow-auto text-sm"${_scopeId}><!--[-->`);
                ssrRenderList(unref(unresolved), (row) => {
                  _push2(`<li class="break-all"${_scopeId}><span class="font-mono"${_scopeId}>${ssrInterpolate(row.orderId || `#${row.id}`)}</span> \u2014 ${ssrInterpolate(unref(t)(`admin.topups.management.errors.${row.reason || "failed"}`))}</li>`);
                });
                _push2(`<!--]--></ul>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            }
          } else {
            return [
              !unref(results) ? (openBlock(), createBlock("form", {
                key: 0,
                id: unref(formId),
                class: "space-y-4",
                onSubmit: withModifiers(submit, ["prevent"])
              }, [
                createVNode("p", { class: "text-sm text-gray-500" }, toDisplayString(unref(t)(`admin.topups.management.${__props.action}Hint`, { count: __props.records.length })), 1),
                createVNode(_component_UFormField, {
                  label: unref(t)("admin.topups.management.reason"),
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_UTextarea, {
                      modelValue: unref(reason),
                      "onUpdate:modelValue": ($event) => isRef(reason) ? reason.value = $event : null,
                      class: "w-full",
                      rows: 3,
                      maxlength: 500,
                      required: "",
                      disabled: unref(saving)
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ], 40, ["id"])) : (openBlock(), createBlock("div", {
                key: 1,
                class: "space-y-3"
              }, [
                createVNode("p", { class: "text-sm" }, toDisplayString(unref(t)("admin.topups.management.result", unref(summary))), 1),
                unref(unresolved).length ? (openBlock(), createBlock("ul", {
                  key: 0,
                  class: "max-h-64 space-y-2 overflow-auto text-sm"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(unref(unresolved), (row) => {
                    return openBlock(), createBlock("li", {
                      key: row.id,
                      class: "break-all"
                    }, [
                      createVNode("span", { class: "font-mono" }, toDisplayString(row.orderId || `#${row.id}`), 1),
                      createTextVNode(" \u2014 " + toDisplayString(unref(t)(`admin.topups.management.errors.${row.reason || "failed"}`)), 1)
                    ]);
                  }), 128))
                ])) : createCommentVNode("", true)
              ]))
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex w-full justify-end gap-2"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              disabled: unref(saving),
              onClick: ($event) => open.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(results) ? unref(t)("admin.common.close") : unref(t)("admin.common.cancel"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(results) ? unref(t)("admin.common.close") : unref(t)("admin.common.cancel")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (!unref(results)) {
              _push2(ssrRenderComponent(_component_UButton, {
                form: unref(formId),
                type: "submit",
                loading: unref(saving),
                disabled: !unref(reason).trim() || !__props.records.length
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(title))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(title)), 1)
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
              createVNode("div", { class: "flex w-full justify-end gap-2" }, [
                createVNode(_component_UButton, {
                  color: "neutral",
                  variant: "outline",
                  disabled: unref(saving),
                  onClick: ($event) => open.value = false
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(results) ? unref(t)("admin.common.close") : unref(t)("admin.common.cancel")), 1)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                !unref(results) ? (openBlock(), createBlock(_component_UButton, {
                  key: 0,
                  form: unref(formId),
                  type: "submit",
                  loading: unref(saving),
                  disabled: !unref(reason).trim() || !__props.records.length
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(title)), 1)
                  ]),
                  _: 1
                }, 8, ["form", "loading", "disabled"])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/topups/TopupManagementModal.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const TopupManagementModal = Object.assign(_sfc_main$6, { __name: "AdminTopupsTopupManagementModal" });
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "TopupDetailModal",
  __ssrInlineRender: true,
  props: {
    modelValue: { type: Boolean },
    topup: {}
  },
  emits: ["update:modelValue", "retried", "changed"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const { t } = useI18n$1();
    const toast = useToast();
    const { formatDateTime } = useFormatTime();
    const { hasPerm: hasAdminPerm } = useAdminPermissions();
    const isOpen = computed({
      get: () => props.modelValue,
      set: (val) => emit("update:modelValue", val)
    });
    const loading = ref(false);
    const retrying = ref(false);
    const fullDetail = ref(null);
    const managementOpen = ref(false);
    const managementAction = ref("archive");
    const currentRecord = computed(() => fullDetail.value || props.topup);
    const managementActions = computed(() => {
      var _a;
      return hasAdminPerm("orders:edit") ? ((_a = currentRecord.value) == null ? void 0 : _a.managementActions) || [] : [];
    });
    function openManagement(action) {
      managementAction.value = action;
      managementOpen.value = true;
    }
    async function handleManaged() {
      if (currentRecord.value) await loadDetail(currentRecord.value.orderId);
      emit("changed");
    }
    const canRetry = computed(() => {
      if (!hasAdminPerm("orders:edit")) return false;
      const r = currentRecord.value;
      if (!r || r.archivedAt || r.orderPayStatus !== "paid" || r.productType !== "topup") return false;
      return ["paid", "credit_failed", "pending", "payment_failed"].includes(r.status);
    });
    const statusLabel = (value) => ({
      pending: t("admin.topups.statusPending", "\u5F85\u652F\u4ED8"),
      payment_failed: t("admin.topups.statusPaymentFailed", "\u652F\u4ED8\u5931\u8D25"),
      paid: t("admin.topups.statusPaid", "\u5DF2\u652F\u4ED8\u5F85\u5165\u8D26"),
      crediting: t("admin.topups.statusCrediting", "\u5230\u8D26\u4E2D"),
      credited: t("admin.topups.statusCredited", "\u5DF2\u5230\u8D26"),
      credit_failed: t("admin.topups.statusCreditFailed", "\u5230\u8D26\u5931\u8D25"),
      review_required: t("admin.topups.statusReviewRequired", "\u5F85\u4EBA\u5DE5\u6838\u5BF9"),
      refunding: t("admin.topups.statusRefunding", "\u9000\u6B3E\u56DE\u6536\u4E2D"),
      refunded: t("admin.topups.statusRefunded", "\u5DF2\u9000\u6B3E"),
      closed: t("admin.topups.management.closed")
    })[value] || value;
    const statusColor = (value) => {
      if (value === "credited") return "success";
      if (["pending", "paid", "crediting", "refunding"].includes(value)) return "warning";
      if (["refunded", "closed"].includes(value)) return "neutral";
      return "error";
    };
    const formatAmount = (amount, currency) => `${Number(amount || 0).toFixed(2)} ${String(currency || "")}`;
    const copyText = (text, label) => {
      if (!text) return;
      (void 0).clipboard.writeText(text);
      toast.add({
        title: `${label || "\u5185\u5BB9"} \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F`,
        color: "success"
      });
    };
    const loadDetail = async (idOrOrderId) => {
      if (!idOrOrderId) return;
      loading.value = true;
      try {
        const res = await $fetch(`/api/admin/topups/${idOrOrderId}`);
        if (res == null ? void 0 : res.data) {
          fullDetail.value = res.data;
        }
      } catch (error) {
        toast.add({ title: t("admin.topups.management.loadFailed"), description: error instanceof Error ? error.message : String(error), color: "error" });
      } finally {
        loading.value = false;
      }
    };
    const retrySingle = async () => {
      var _a, _b, _c;
      if (!((_a = currentRecord.value) == null ? void 0 : _a.orderId)) return;
      retrying.value = true;
      const orderId = currentRecord.value.orderId;
      try {
        const res = await $fetch("/api/admin/topups/retry", {
          method: "POST",
          body: { orderId }
        });
        toast.add({
          title: t("admin.topups.retrySingleSuccess", { outcome: ((_b = res == null ? void 0 : res.data) == null ? void 0 : _b.outcome) || "ok" }),
          description: `\u8BA2\u5355\u53F7: ${orderId}`,
          color: "success"
        });
        await loadDetail(orderId);
        emit("retried", currentRecord.value);
      } catch (error) {
        toast.add({
          title: t("admin.topups.retryFailed", "\u5145\u503C\u8865\u507F\u5931\u8D25"),
          description: String(((_c = error == null ? void 0 : error.data) == null ? void 0 : _c.message) || (error == null ? void 0 : error.message) || ""),
          color: "error"
        });
      } finally {
        retrying.value = false;
      }
    };
    watch(
      () => [props.modelValue, props.topup],
      ([val, topup]) => {
        if (val && topup) {
          fullDetail.value = null;
          loadDetail(topup.orderId || topup.id);
        }
      },
      { immediate: true }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_FullScreenModal = __nuxt_component_6;
      const _component_UIcon = _sfc_main$10;
      const _component_UButton = _sfc_main$X;
      const _component_UBadge = _sfc_main$R;
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_component_FullScreenModal, {
        modelValue: isOpen.value,
        "onUpdate:modelValue": ($event) => isOpen.value = $event,
        title: unref(t)("admin.topups.detailTitle", "\u5145\u503C\u8BB0\u5F55\u8BE6\u60C5"),
        maxWidth: "sm:max-w-4xl",
        defaultFullscreen: false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            _push2(`<div class="flex items-center justify-between w-full"${_scopeId}><span class="text-xs text-gray-400"${_scopeId}> \u6700\u540E\u66F4\u65B0: ${ssrInterpolate(((_a = currentRecord.value) == null ? void 0 : _a.updatedAt) ? unref(formatDateTime)(currentRecord.value.updatedAt) : "\u2014")}</span><div class="flex flex-wrap items-center gap-2"${_scopeId}><!--[-->`);
            ssrRenderList(managementActions.value, (action) => {
              _push2(ssrRenderComponent(_component_UButton, {
                key: action,
                color: "neutral",
                variant: "outline",
                size: "sm",
                onClick: ($event) => openManagement(action)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(t)(`admin.topups.management.${action}`))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(t)(`admin.topups.management.${action}`)), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            });
            _push2(`<!--]-->`);
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "outline",
              size: "sm",
              onClick: ($event) => isOpen.value = false
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("admin.common.close", "\u5173\u95ED"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("admin.common.close", "\u5173\u95ED")), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            if (canRetry.value) {
              _push2(ssrRenderComponent(_component_UButton, {
                color: "primary",
                size: "sm",
                icon: "ph:arrow-counter-clockwise-bold",
                loading: retrying.value,
                onClick: retrySingle
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(t)("admin.topups.retrySingle", "\u7ACB\u5373\u91CD\u8BD5\u5165\u8D26"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(t)("admin.topups.retrySingle", "\u7ACB\u5373\u91CD\u8BD5\u5165\u8D26")), 1)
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
              createVNode("div", { class: "flex items-center justify-between w-full" }, [
                createVNode("span", { class: "text-xs text-gray-400" }, " \u6700\u540E\u66F4\u65B0: " + toDisplayString(((_b = currentRecord.value) == null ? void 0 : _b.updatedAt) ? unref(formatDateTime)(currentRecord.value.updatedAt) : "\u2014"), 1),
                createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(managementActions.value, (action) => {
                    return openBlock(), createBlock(_component_UButton, {
                      key: action,
                      color: "neutral",
                      variant: "outline",
                      size: "sm",
                      onClick: ($event) => openManagement(action)
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)(`admin.topups.management.${action}`)), 1)
                      ]),
                      _: 2
                    }, 1032, ["onClick"]);
                  }), 128)),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "outline",
                    size: "sm",
                    onClick: ($event) => isOpen.value = false
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("admin.common.close", "\u5173\u95ED")), 1)
                    ]),
                    _: 1
                  }, 8, ["onClick"]),
                  canRetry.value ? (openBlock(), createBlock(_component_UButton, {
                    key: 0,
                    color: "primary",
                    size: "sm",
                    icon: "ph:arrow-counter-clockwise-bold",
                    loading: retrying.value,
                    onClick: retrySingle
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("admin.topups.retrySingle", "\u7ACB\u5373\u91CD\u8BD5\u5165\u8D26")), 1)
                    ]),
                    _: 1
                  }, 8, ["loading"])) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b;
          if (_push2) {
            if (loading.value && !__props.topup) {
              _push2(`<div class="py-16 flex items-center justify-center text-gray-400"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:spinner-gap-bold",
                class: "w-6 h-6 animate-spin text-primary-500"
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else if (currentRecord.value) {
              _push2(`<div class="space-y-6"${_scopeId}><div class="flex items-start justify-between gap-4 flex-wrap pb-4 border-b border-gray-100 dark:border-gray-800"${_scopeId}><div${_scopeId}><div class="flex items-center gap-2.5 flex-wrap"${_scopeId}><span class="text-xl font-mono font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(currentRecord.value.orderId)}</span>`);
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                color: "neutral",
                variant: "subtle",
                icon: "ph:copy",
                class: "cursor-pointer",
                onClick: ($event) => copyText(currentRecord.value.orderId, unref(t)("admin.topups.orderId", "\u8BA2\u5355\u53F7"))
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UBadge, {
                color: statusColor(currentRecord.value.status),
                variant: "subtle",
                size: "md"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(statusLabel(currentRecord.value.status))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(statusLabel(currentRecord.value.status)), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (currentRecord.value.archivedAt) {
                _push2(ssrRenderComponent(_component_UBadge, {
                  color: "neutral",
                  variant: "outline",
                  size: "sm"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(unref(t)("admin.topups.management.archived"))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(unref(t)("admin.topups.management.archived")), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "neutral",
                variant: "outline",
                size: "sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(currentRecord.value.balanceType === "grant" ? unref(t)("admin.topups.grantPool", "\u8D60\u9001\u7B97\u529B") : unref(t)("admin.topups.cashPool", "\u73B0\u91D1\u4F59\u989D"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(currentRecord.value.balanceType === "grant" ? unref(t)("admin.topups.grantPool", "\u8D60\u9001\u7B97\u529B") : unref(t)("admin.topups.cashPool", "\u73B0\u91D1\u4F59\u989D")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (currentRecord.value.source) {
                _push2(`<span class="text-xs text-gray-400 font-mono"${_scopeId}> \u6765\u6E90: ${ssrInterpolate(currentRecord.value.source)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div class="mt-1.5 flex items-center gap-3 text-xs text-gray-500"${_scopeId}><span${_scopeId}>\u8BB0\u5F55 ID: #${ssrInterpolate(currentRecord.value.id)}</span><span${_scopeId}>\u2022</span><span${_scopeId}>\u521B\u5EFA\u65F6\u95F4: ${ssrInterpolate(unref(formatDateTime)(currentRecord.value.createdAt))}</span>`);
              if (currentRecord.value.retryCount > 0) {
                _push2(`<span${_scopeId}>\u2022</span>`);
              } else {
                _push2(`<!---->`);
              }
              if (currentRecord.value.retryCount > 0) {
                _push2(`<span class="text-amber-600 dark:text-amber-400 font-medium"${_scopeId}> \u91CD\u8BD5\u6B21\u6570: ${ssrInterpolate(currentRecord.value.retryCount)} \u6B21 </span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div><div class="flex items-center gap-2"${_scopeId}>`);
              if (currentRecord.value.orderId) {
                _push2(ssrRenderComponent(_component_UButton, {
                  size: "sm",
                  color: "neutral",
                  variant: "outline",
                  icon: "ph:receipt",
                  to: `/admin/orders?search=${encodeURIComponent(currentRecord.value.orderId)}`,
                  target: "_blank"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(unref(t)("admin.topups.viewOrder", "\u67E5\u770B\u5173\u8054\u8BA2\u5355"))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(unref(t)("admin.topups.viewOrder", "\u67E5\u770B\u5173\u8054\u8BA2\u5355")), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
              if (currentRecord.value.archivedAt) {
                _push2(`<div class="space-y-1 rounded-xl border border-gray-200/70 p-4 text-sm dark:border-gray-800"${_scopeId}><p class="text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.management.archiveMeta", { time: unref(formatDateTime)(currentRecord.value.archivedAt), admin: currentRecord.value.archivedBy || "\u2014" }))}</p><p class="whitespace-pre-wrap break-words"${_scopeId}>${ssrInterpolate(currentRecord.value.archiveReason)}</p></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId}><div class="p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider"${_scopeId}> \u5916\u90E8\u652F\u4ED8 (Payment) </span>`);
              if (currentRecord.value.orderPayStatus) {
                _push2(ssrRenderComponent(_component_UBadge, {
                  color: currentRecord.value.orderPayStatus === "paid" ? "success" : "neutral",
                  variant: "subtle",
                  size: "xs"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u8BA2\u5355: ${ssrInterpolate(currentRecord.value.orderPayStatus)}`);
                    } else {
                      return [
                        createTextVNode(" \u8BA2\u5355: " + toDisplayString(currentRecord.value.orderPayStatus), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div><div${_scopeId}><div class="text-2xl font-bold text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(formatAmount(currentRecord.value.paymentAmount, currentRecord.value.paymentCurrency))}</div><div class="text-xs text-gray-500 mt-1"${_scopeId}>\u5B9E\u4ED8\u91D1\u989D\u4E0E\u5E01\u79CD</div></div><div class="space-y-1.5 pt-2 border-t border-gray-200/50 dark:border-gray-800/60 text-xs"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.payMethod", "\u652F\u4ED8\u6E20\u9053"))}:</span><span class="font-medium text-gray-900 dark:text-white capitalize"${_scopeId}>${ssrInterpolate(currentRecord.value.payMethod || "\u2014")}</span></div><div class="flex items-center justify-between"${_scopeId}><span class="text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.tradeNo", "\u7F51\u5173\u4EA4\u6613\u53F7"))}:</span>`);
              if (currentRecord.value.tradeNo) {
                _push2(`<div class="flex items-center gap-1"${_scopeId}><span class="font-mono text-gray-900 dark:text-white truncate max-w-[180px]"${ssrRenderAttr("title", currentRecord.value.tradeNo)}${_scopeId}>${ssrInterpolate(currentRecord.value.tradeNo)}</span>`);
                _push2(ssrRenderComponent(_component_UButton, {
                  size: "xs",
                  color: "neutral",
                  variant: "ghost",
                  icon: "ph:copy",
                  onClick: ($event) => copyText(currentRecord.value.tradeNo, unref(t)("admin.topups.tradeNo", "\u7F51\u5173\u4EA4\u6613\u53F7"))
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              } else {
                _push2(`<span class="text-gray-400"${_scopeId}>\u2014</span>`);
              }
              _push2(`</div><div class="flex items-center justify-between"${_scopeId}><span class="text-gray-500"${_scopeId}>\u4ED8\u6B3E\u65F6\u95F4:</span><span class="text-gray-900 dark:text-gray-300"${_scopeId}>${ssrInterpolate(currentRecord.value.paidAt ? unref(formatDateTime)(currentRecord.value.paidAt) : "\u5F85\u652F\u4ED8 / \u672A\u56DE\u4F20")}</span></div></div></div><div class="p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider"${_scopeId}> \u94B1\u5305\u5230\u8D26 (Credit) </span><span class="text-xs text-gray-400 font-mono"${_scopeId}>${ssrInterpolate(currentRecord.value.walletId ? `\u672C\u5730\u94B1\u5305 #${currentRecord.value.walletId}` : "\u5916\u90E8\u7EDF\u4E00\u94B1\u5305")}</span></div><div${_scopeId}><div class="text-2xl font-bold text-emerald-600 dark:text-emerald-400"${_scopeId}> +${ssrInterpolate(formatAmount(currentRecord.value.creditAmount, currentRecord.value.creditCurrency))}</div><div class="text-xs text-gray-500 mt-1"${_scopeId}>\u5165\u8D26\u989D\u5EA6\u4E0E\u5E01\u79CD</div></div><div class="space-y-1.5 pt-2 border-t border-gray-200/50 dark:border-gray-800/60 text-xs"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><span class="text-gray-500"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.exchangeRate", "\u6362\u7B97\u6C47\u7387"))}:</span><span class="font-mono text-gray-900 dark:text-white"${_scopeId}> 1 ${ssrInterpolate(currentRecord.value.paymentCurrency)} = ${ssrInterpolate(currentRecord.value.exchangeRate || 1)} ${ssrInterpolate(currentRecord.value.creditCurrency)}</span></div><div class="flex items-center justify-between"${_scopeId}><span class="text-gray-500"${_scopeId}>\u5165\u8D26\u8D26\u6237\u6C60:</span><span class="font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(currentRecord.value.balanceType === "grant" ? "\u8D60\u9001\u7B97\u529B\u6C60 (Grant)" : "\u73B0\u91D1\u4F59\u989D\u6C60 (Cash)")}</span></div><div class="flex items-center justify-between"${_scopeId}><span class="text-gray-500"${_scopeId}>\u5230\u8D26\u5B8C\u6210\u65F6\u95F4:</span><span class="text-gray-900 dark:text-gray-300"${_scopeId}>${ssrInterpolate(currentRecord.value.creditedAt ? unref(formatDateTime)(currentRecord.value.creditedAt) : currentRecord.value.status === "credit_failed" ? "\u5165\u8D26\u5931\u8D25" : "\u672A\u5165\u8D26")}</span></div></div></div></div>`);
              if (currentRecord.value.shortfall > 0 || ["refunding", "refunded"].includes(currentRecord.value.status)) {
                _push2(`<div class="p-4 rounded-xl border border-red-200/80 bg-red-50/60 dark:border-red-900/50 dark:bg-red-950/20 space-y-2.5"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:warning-circle-bold",
                  class: "w-5 h-5 text-red-600 dark:text-red-400 shrink-0"
                }, null, _parent2, _scopeId));
                _push2(`<span class="text-sm font-semibold text-red-900 dark:text-red-300"${_scopeId}> \u9000\u6B3E\u4E0E\u8D44\u91D1\u56DE\u6536\u72B6\u6001 </span>`);
                _push2(ssrRenderComponent(_component_UBadge, {
                  color: "error",
                  variant: "subtle",
                  size: "xs"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`${ssrInterpolate(statusLabel(currentRecord.value.status))}`);
                    } else {
                      return [
                        createTextVNode(toDisplayString(statusLabel(currentRecord.value.status)), 1)
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
                _push2(`</div>`);
                if (currentRecord.value.shortfall > 0) {
                  _push2(`<div class="text-xs text-red-700 dark:text-red-300 leading-relaxed font-medium"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.shortfallAlert", { amount: formatAmount(currentRecord.value.shortfall, currentRecord.value.creditCurrency) }))}</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-red-200/50 dark:border-red-900/30 text-xs"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><span class="text-red-600/80 dark:text-red-400"${_scopeId}>\u9000\u6B3E\u6D41\u6C34\u53F7:</span><span class="font-mono text-red-900 dark:text-red-200"${_scopeId}>${ssrInterpolate(currentRecord.value.refundEventId || "\u2014")}</span></div><div class="flex items-center gap-2"${_scopeId}><span class="text-red-600/80 dark:text-red-400"${_scopeId}>\u9000\u6B3E\u65F6\u95F4:</span><span class="text-red-900 dark:text-red-200"${_scopeId}>${ssrInterpolate(currentRecord.value.refundedAt ? unref(formatDateTime)(currentRecord.value.refundedAt) : "\u5904\u7406\u4E2D")}</span></div></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-white dark:bg-[#151518]"${_scopeId}><div class="flex items-center justify-between mb-3"${_scopeId}><span class="text-xs font-semibold text-gray-500 uppercase tracking-wider"${_scopeId}>\u5BA2\u6237\u4FE1\u606F</span>`);
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                color: "neutral",
                variant: "ghost",
                icon: "ph:arrow-square-out",
                to: `/admin/customers?search=${encodeURIComponent(currentRecord.value.userEmail || currentRecord.value.userId)}`,
                target: "_blank"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(t)("admin.topups.viewCustomer", "\u67E5\u770B\u5BA2\u6237\u753B\u50CF"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(t)("admin.topups.viewCustomer", "\u67E5\u770B\u5BA2\u6237\u753B\u50CF")), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"${_scopeId}><div${_scopeId}><div class="text-gray-500 mb-0.5"${_scopeId}>\u7528\u6237\u90AE\u7BB1:</div><div class="font-medium text-gray-900 dark:text-white truncate"${ssrRenderAttr("title", currentRecord.value.userEmail || currentRecord.value.contactEmail || "")}${_scopeId}>${ssrInterpolate(currentRecord.value.userEmail || currentRecord.value.contactEmail || "\u2014")}</div></div><div${_scopeId}><div class="text-gray-500 mb-0.5"${_scopeId}>\u7528\u6237\u6635\u79F0:</div><div class="font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(currentRecord.value.userNickname || "\u2014")}</div></div><div${_scopeId}><div class="text-gray-500 mb-0.5"${_scopeId}>\u7528\u6237 ID:</div><div class="font-mono font-medium text-gray-900 dark:text-white"${_scopeId}> #${ssrInterpolate(currentRecord.value.userId)}</div></div></div></div><div class="p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-white dark:bg-[#151518]"${_scopeId}><div class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.timelineTitle", "\u751F\u547D\u5468\u671F\u65F6\u95F4\u7EBF"))}</div><div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs"${_scopeId}><div class="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80"${_scopeId}><div class="text-gray-400 mb-1 flex items-center gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:plus-circle",
                class: "w-3.5 h-3.5 text-primary-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>1. ${ssrInterpolate(unref(t)("admin.topups.timelineCreated", "\u8BA2\u5355\u521B\u5EFA"))}</span></div><div class="font-mono text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(unref(formatDateTime)(currentRecord.value.createdAt))}</div></div><div class="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80"${_scopeId}><div class="text-gray-400 mb-1 flex items-center gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:credit-card",
                class: "w-3.5 h-3.5 text-blue-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>2. ${ssrInterpolate(unref(t)("admin.topups.timelinePaid", "\u5916\u90E8\u4ED8\u6B3E"))}</span></div><div class="font-mono text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(currentRecord.value.paidAt ? unref(formatDateTime)(currentRecord.value.paidAt) : "\u672A\u652F\u4ED8")}</div></div><div class="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80"${_scopeId}><div class="text-gray-400 mb-1 flex items-center gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:wallet",
                class: "w-3.5 h-3.5 text-emerald-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>3. ${ssrInterpolate(unref(t)("admin.topups.timelineCredited", "\u94B1\u5305\u5165\u8D26"))}</span></div><div class="${ssrRenderClass([currentRecord.value.creditedAt ? "text-emerald-600 dark:text-emerald-400 font-medium" : "text-gray-400", "font-mono"])}"${_scopeId}>${ssrInterpolate(currentRecord.value.creditedAt ? unref(formatDateTime)(currentRecord.value.creditedAt) : currentRecord.value.status === "credit_failed" ? "\u5165\u8D26\u5931\u8D25" : "\u5F85\u5904\u7406")}</div></div><div class="p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80"${_scopeId}><div class="text-gray-400 mb-1 flex items-center gap-1.5"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:arrow-counter-clockwise",
                class: "w-3.5 h-3.5 text-neutral-500"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>4. ${ssrInterpolate(unref(t)("admin.topups.timelineRefunded", "\u9000\u6B3E\u5904\u7406"))}</span></div><div class="${ssrRenderClass([currentRecord.value.refundedAt ? "text-neutral-700 dark:text-neutral-300" : "text-gray-400", "font-mono"])}"${_scopeId}>${ssrInterpolate(currentRecord.value.refundedAt ? unref(formatDateTime)(currentRecord.value.refundedAt) : "\u65E0\u9000\u6B3E")}</div></div></div></div>`);
              if (currentRecord.value.lastError || ["credit_failed", "review_required", "payment_failed"].includes(currentRecord.value.status)) {
                _push2(`<div class="p-4 rounded-xl border border-amber-200/70 bg-amber-50/50 dark:border-amber-900/40 dark:bg-amber-950/20 space-y-3"${_scopeId}><div class="flex items-center justify-between"${_scopeId}><div class="flex items-center gap-2"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:bug-bold",
                  class: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0"
                }, null, _parent2, _scopeId));
                _push2(`<span class="text-xs font-semibold text-amber-900 dark:text-amber-300"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.diagnosisTitle", "\u6392\u969C\u8BCA\u65AD\u4E0E\u9519\u8BEF\u8BF4\u660E"))}</span></div>`);
                if (currentRecord.value.lastError) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:copy",
                    onClick: ($event) => copyText(currentRecord.value.lastError, "\u9519\u8BEF\u4FE1\u606F")
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(` \u590D\u5236\u9519\u8BEF `);
                      } else {
                        return [
                          createTextVNode(" \u590D\u5236\u9519\u8BEF ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (currentRecord.value.status === "review_required") {
                  _push2(`<div class="text-xs text-amber-800 dark:text-amber-300/90 leading-relaxed bg-amber-100/60 dark:bg-amber-900/40 p-2.5 rounded-lg border border-amber-300/50 dark:border-amber-800"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.reviewAlert"))}</div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (currentRecord.value.lastError) {
                  _push2(`<div class="p-3 rounded-lg bg-gray-900 text-red-300 font-mono text-xs break-all select-all leading-normal max-h-48 overflow-y-auto"${_scopeId}>${ssrInterpolate(currentRecord.value.lastError)}</div>`);
                } else {
                  _push2(`<div class="text-xs text-gray-500"${_scopeId}> \u5F53\u524D\u72B6\u6001\u6682\u65E0\u5177\u4F53\u9519\u8BEF\u6587\u672C\u8BB0\u5F55\u3002 </div>`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/20 space-y-2 text-xs"${_scopeId}><div class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.auditTitle", "\u6280\u672F\u4E0E\u5BA1\u8BA1\u51ED\u636E"))}</div><div class="grid grid-cols-1 md:grid-cols-2 gap-2 font-mono"${_scopeId}><div class="flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800"${_scopeId}><span class="text-gray-400"${_scopeId}>Credit Event ID:</span><div class="flex items-center gap-1"${_scopeId}><span class="text-gray-700 dark:text-gray-300 truncate max-w-[200px]"${ssrRenderAttr("title", currentRecord.value.creditEventId)}${_scopeId}>${ssrInterpolate(currentRecord.value.creditEventId)}</span>`);
              _push2(ssrRenderComponent(_component_UButton, {
                size: "xs",
                color: "neutral",
                variant: "ghost",
                icon: "ph:copy",
                onClick: ($event) => copyText(currentRecord.value.creditEventId, "Credit Event ID")
              }, null, _parent2, _scopeId));
              _push2(`</div></div><div class="flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800"${_scopeId}><span class="text-gray-400"${_scopeId}>Refund Event ID:</span><div class="flex items-center gap-1"${_scopeId}><span class="text-gray-700 dark:text-gray-300 truncate max-w-[200px]"${ssrRenderAttr("title", currentRecord.value.refundEventId || "\u2014")}${_scopeId}>${ssrInterpolate(currentRecord.value.refundEventId || "\u2014")}</span>`);
              if (currentRecord.value.refundEventId) {
                _push2(ssrRenderComponent(_component_UButton, {
                  size: "xs",
                  color: "neutral",
                  variant: "ghost",
                  icon: "ph:copy",
                  onClick: ($event) => copyText(currentRecord.value.refundEventId, "Refund Event ID")
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div></div></div>`);
              if (((_a = fullDetail.value) == null ? void 0 : _a.balanceLogs) && fullDetail.value.balanceLogs.length > 0) {
                _push2(`<div class="p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-white dark:bg-[#151518]"${_scopeId}><div class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3"${_scopeId}>${ssrInterpolate(unref(t)("admin.topups.balanceLogsTitle", "\u5173\u8054\u94B1\u5305\u8D44\u91D1\u53D8\u52A8"))}</div><div class="divide-y divide-gray-100 dark:divide-gray-800 text-xs"${_scopeId}><!--[-->`);
                ssrRenderList(fullDetail.value.balanceLogs, (log) => {
                  _push2(`<div class="py-2.5 flex items-center justify-between gap-4"${_scopeId}><div${_scopeId}><div class="font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(log.remark || log.actionType)}</div><div class="text-[11px] text-gray-400 font-mono mt-0.5"${_scopeId}>${ssrInterpolate(unref(formatDateTime)(log.createdAt))} \u2022 \u4E8B\u4EF6: ${ssrInterpolate(log.eventId)}</div></div><div class="text-right"${_scopeId}><div class="${ssrRenderClass([log.amount >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-500", "font-mono font-semibold"])}"${_scopeId}>${ssrInterpolate(log.amount >= 0 ? `+${log.amount}` : log.amount)}</div><div class="text-[11px] text-gray-400 font-mono mt-0.5"${_scopeId}> \u4F59\u989D: ${ssrInterpolate(log.beforeBalance)} \u2794 ${ssrInterpolate(log.afterBalance)}</div></div></div>`);
                });
                _push2(`<!--]--></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              loading.value && !__props.topup ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-16 flex items-center justify-center text-gray-400"
              }, [
                createVNode(_component_UIcon, {
                  name: "ph:spinner-gap-bold",
                  class: "w-6 h-6 animate-spin text-primary-500"
                })
              ])) : currentRecord.value ? (openBlock(), createBlock("div", {
                key: 1,
                class: "space-y-6"
              }, [
                createVNode("div", { class: "flex items-start justify-between gap-4 flex-wrap pb-4 border-b border-gray-100 dark:border-gray-800" }, [
                  createVNode("div", null, [
                    createVNode("div", { class: "flex items-center gap-2.5 flex-wrap" }, [
                      createVNode("span", { class: "text-xl font-mono font-bold text-gray-900 dark:text-white" }, toDisplayString(currentRecord.value.orderId), 1),
                      createVNode(_component_UButton, {
                        size: "xs",
                        color: "neutral",
                        variant: "subtle",
                        icon: "ph:copy",
                        class: "cursor-pointer",
                        onClick: ($event) => copyText(currentRecord.value.orderId, unref(t)("admin.topups.orderId", "\u8BA2\u5355\u53F7"))
                      }, null, 8, ["onClick"]),
                      createVNode(_component_UBadge, {
                        color: statusColor(currentRecord.value.status),
                        variant: "subtle",
                        size: "md"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(statusLabel(currentRecord.value.status)), 1)
                        ]),
                        _: 1
                      }, 8, ["color"]),
                      currentRecord.value.archivedAt ? (openBlock(), createBlock(_component_UBadge, {
                        key: 0,
                        color: "neutral",
                        variant: "outline",
                        size: "sm"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("admin.topups.management.archived")), 1)
                        ]),
                        _: 1
                      })) : createCommentVNode("", true),
                      createVNode(_component_UBadge, {
                        color: "neutral",
                        variant: "outline",
                        size: "sm"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(currentRecord.value.balanceType === "grant" ? unref(t)("admin.topups.grantPool", "\u8D60\u9001\u7B97\u529B") : unref(t)("admin.topups.cashPool", "\u73B0\u91D1\u4F59\u989D")), 1)
                        ]),
                        _: 1
                      }),
                      currentRecord.value.source ? (openBlock(), createBlock("span", {
                        key: 1,
                        class: "text-xs text-gray-400 font-mono"
                      }, " \u6765\u6E90: " + toDisplayString(currentRecord.value.source), 1)) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "mt-1.5 flex items-center gap-3 text-xs text-gray-500" }, [
                      createVNode("span", null, "\u8BB0\u5F55 ID: #" + toDisplayString(currentRecord.value.id), 1),
                      createVNode("span", null, "\u2022"),
                      createVNode("span", null, "\u521B\u5EFA\u65F6\u95F4: " + toDisplayString(unref(formatDateTime)(currentRecord.value.createdAt)), 1),
                      currentRecord.value.retryCount > 0 ? (openBlock(), createBlock("span", { key: 0 }, "\u2022")) : createCommentVNode("", true),
                      currentRecord.value.retryCount > 0 ? (openBlock(), createBlock("span", {
                        key: 1,
                        class: "text-amber-600 dark:text-amber-400 font-medium"
                      }, " \u91CD\u8BD5\u6B21\u6570: " + toDisplayString(currentRecord.value.retryCount) + " \u6B21 ", 1)) : createCommentVNode("", true)
                    ])
                  ]),
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    currentRecord.value.orderId ? (openBlock(), createBlock(_component_UButton, {
                      key: 0,
                      size: "sm",
                      color: "neutral",
                      variant: "outline",
                      icon: "ph:receipt",
                      to: `/admin/orders?search=${encodeURIComponent(currentRecord.value.orderId)}`,
                      target: "_blank"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("admin.topups.viewOrder", "\u67E5\u770B\u5173\u8054\u8BA2\u5355")), 1)
                      ]),
                      _: 1
                    }, 8, ["to"])) : createCommentVNode("", true)
                  ])
                ]),
                currentRecord.value.archivedAt ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "space-y-1 rounded-xl border border-gray-200/70 p-4 text-sm dark:border-gray-800"
                }, [
                  createVNode("p", { class: "text-xs text-gray-500" }, toDisplayString(unref(t)("admin.topups.management.archiveMeta", { time: unref(formatDateTime)(currentRecord.value.archivedAt), admin: currentRecord.value.archivedBy || "\u2014" })), 1),
                  createVNode("p", { class: "whitespace-pre-wrap break-words" }, toDisplayString(currentRecord.value.archiveReason), 1)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                  createVNode("div", { class: "p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-3" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider" }, " \u5916\u90E8\u652F\u4ED8 (Payment) "),
                      currentRecord.value.orderPayStatus ? (openBlock(), createBlock(_component_UBadge, {
                        key: 0,
                        color: currentRecord.value.orderPayStatus === "paid" ? "success" : "neutral",
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(" \u8BA2\u5355: " + toDisplayString(currentRecord.value.orderPayStatus), 1)
                        ]),
                        _: 1
                      }, 8, ["color"])) : createCommentVNode("", true)
                    ]),
                    createVNode("div", null, [
                      createVNode("div", { class: "text-2xl font-bold text-gray-900 dark:text-white" }, toDisplayString(formatAmount(currentRecord.value.paymentAmount, currentRecord.value.paymentCurrency)), 1),
                      createVNode("div", { class: "text-xs text-gray-500 mt-1" }, "\u5B9E\u4ED8\u91D1\u989D\u4E0E\u5E01\u79CD")
                    ]),
                    createVNode("div", { class: "space-y-1.5 pt-2 border-t border-gray-200/50 dark:border-gray-800/60 text-xs" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("span", { class: "text-gray-500" }, toDisplayString(unref(t)("admin.topups.payMethod", "\u652F\u4ED8\u6E20\u9053")) + ":", 1),
                        createVNode("span", { class: "font-medium text-gray-900 dark:text-white capitalize" }, toDisplayString(currentRecord.value.payMethod || "\u2014"), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("span", { class: "text-gray-500" }, toDisplayString(unref(t)("admin.topups.tradeNo", "\u7F51\u5173\u4EA4\u6613\u53F7")) + ":", 1),
                        currentRecord.value.tradeNo ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "flex items-center gap-1"
                        }, [
                          createVNode("span", {
                            class: "font-mono text-gray-900 dark:text-white truncate max-w-[180px]",
                            title: currentRecord.value.tradeNo
                          }, toDisplayString(currentRecord.value.tradeNo), 9, ["title"]),
                          createVNode(_component_UButton, {
                            size: "xs",
                            color: "neutral",
                            variant: "ghost",
                            icon: "ph:copy",
                            onClick: ($event) => copyText(currentRecord.value.tradeNo, unref(t)("admin.topups.tradeNo", "\u7F51\u5173\u4EA4\u6613\u53F7"))
                          }, null, 8, ["onClick"])
                        ])) : (openBlock(), createBlock("span", {
                          key: 1,
                          class: "text-gray-400"
                        }, "\u2014"))
                      ]),
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("span", { class: "text-gray-500" }, "\u4ED8\u6B3E\u65F6\u95F4:"),
                        createVNode("span", { class: "text-gray-900 dark:text-gray-300" }, toDisplayString(currentRecord.value.paidAt ? unref(formatDateTime)(currentRecord.value.paidAt) : "\u5F85\u652F\u4ED8 / \u672A\u56DE\u4F20"), 1)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/40 space-y-3" }, [
                    createVNode("div", { class: "flex items-center justify-between" }, [
                      createVNode("span", { class: "text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider" }, " \u94B1\u5305\u5230\u8D26 (Credit) "),
                      createVNode("span", { class: "text-xs text-gray-400 font-mono" }, toDisplayString(currentRecord.value.walletId ? `\u672C\u5730\u94B1\u5305 #${currentRecord.value.walletId}` : "\u5916\u90E8\u7EDF\u4E00\u94B1\u5305"), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("div", { class: "text-2xl font-bold text-emerald-600 dark:text-emerald-400" }, " +" + toDisplayString(formatAmount(currentRecord.value.creditAmount, currentRecord.value.creditCurrency)), 1),
                      createVNode("div", { class: "text-xs text-gray-500 mt-1" }, "\u5165\u8D26\u989D\u5EA6\u4E0E\u5E01\u79CD")
                    ]),
                    createVNode("div", { class: "space-y-1.5 pt-2 border-t border-gray-200/50 dark:border-gray-800/60 text-xs" }, [
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("span", { class: "text-gray-500" }, toDisplayString(unref(t)("admin.topups.exchangeRate", "\u6362\u7B97\u6C47\u7387")) + ":", 1),
                        createVNode("span", { class: "font-mono text-gray-900 dark:text-white" }, " 1 " + toDisplayString(currentRecord.value.paymentCurrency) + " = " + toDisplayString(currentRecord.value.exchangeRate || 1) + " " + toDisplayString(currentRecord.value.creditCurrency), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("span", { class: "text-gray-500" }, "\u5165\u8D26\u8D26\u6237\u6C60:"),
                        createVNode("span", { class: "font-medium text-gray-900 dark:text-white" }, toDisplayString(currentRecord.value.balanceType === "grant" ? "\u8D60\u9001\u7B97\u529B\u6C60 (Grant)" : "\u73B0\u91D1\u4F59\u989D\u6C60 (Cash)"), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between" }, [
                        createVNode("span", { class: "text-gray-500" }, "\u5230\u8D26\u5B8C\u6210\u65F6\u95F4:"),
                        createVNode("span", { class: "text-gray-900 dark:text-gray-300" }, toDisplayString(currentRecord.value.creditedAt ? unref(formatDateTime)(currentRecord.value.creditedAt) : currentRecord.value.status === "credit_failed" ? "\u5165\u8D26\u5931\u8D25" : "\u672A\u5165\u8D26"), 1)
                      ])
                    ])
                  ])
                ]),
                currentRecord.value.shortfall > 0 || ["refunding", "refunded"].includes(currentRecord.value.status) ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "p-4 rounded-xl border border-red-200/80 bg-red-50/60 dark:border-red-900/50 dark:bg-red-950/20 space-y-2.5"
                }, [
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    createVNode(_component_UIcon, {
                      name: "ph:warning-circle-bold",
                      class: "w-5 h-5 text-red-600 dark:text-red-400 shrink-0"
                    }),
                    createVNode("span", { class: "text-sm font-semibold text-red-900 dark:text-red-300" }, " \u9000\u6B3E\u4E0E\u8D44\u91D1\u56DE\u6536\u72B6\u6001 "),
                    createVNode(_component_UBadge, {
                      color: "error",
                      variant: "subtle",
                      size: "xs"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(statusLabel(currentRecord.value.status)), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  currentRecord.value.shortfall > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "text-xs text-red-700 dark:text-red-300 leading-relaxed font-medium"
                  }, toDisplayString(unref(t)("admin.topups.shortfallAlert", { amount: formatAmount(currentRecord.value.shortfall, currentRecord.value.creditCurrency) })), 1)) : createCommentVNode("", true),
                  createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-red-200/50 dark:border-red-900/30 text-xs" }, [
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      createVNode("span", { class: "text-red-600/80 dark:text-red-400" }, "\u9000\u6B3E\u6D41\u6C34\u53F7:"),
                      createVNode("span", { class: "font-mono text-red-900 dark:text-red-200" }, toDisplayString(currentRecord.value.refundEventId || "\u2014"), 1)
                    ]),
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      createVNode("span", { class: "text-red-600/80 dark:text-red-400" }, "\u9000\u6B3E\u65F6\u95F4:"),
                      createVNode("span", { class: "text-red-900 dark:text-red-200" }, toDisplayString(currentRecord.value.refundedAt ? unref(formatDateTime)(currentRecord.value.refundedAt) : "\u5904\u7406\u4E2D"), 1)
                    ])
                  ])
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-white dark:bg-[#151518]" }, [
                  createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                    createVNode("span", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider" }, "\u5BA2\u6237\u4FE1\u606F"),
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:arrow-square-out",
                      to: `/admin/customers?search=${encodeURIComponent(currentRecord.value.userEmail || currentRecord.value.userId)}`,
                      target: "_blank"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(unref(t)("admin.topups.viewCustomer", "\u67E5\u770B\u5BA2\u6237\u753B\u50CF")), 1)
                      ]),
                      _: 1
                    }, 8, ["to"])
                  ]),
                  createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs" }, [
                    createVNode("div", null, [
                      createVNode("div", { class: "text-gray-500 mb-0.5" }, "\u7528\u6237\u90AE\u7BB1:"),
                      createVNode("div", {
                        class: "font-medium text-gray-900 dark:text-white truncate",
                        title: currentRecord.value.userEmail || currentRecord.value.contactEmail || ""
                      }, toDisplayString(currentRecord.value.userEmail || currentRecord.value.contactEmail || "\u2014"), 9, ["title"])
                    ]),
                    createVNode("div", null, [
                      createVNode("div", { class: "text-gray-500 mb-0.5" }, "\u7528\u6237\u6635\u79F0:"),
                      createVNode("div", { class: "font-medium text-gray-900 dark:text-white" }, toDisplayString(currentRecord.value.userNickname || "\u2014"), 1)
                    ]),
                    createVNode("div", null, [
                      createVNode("div", { class: "text-gray-500 mb-0.5" }, "\u7528\u6237 ID:"),
                      createVNode("div", { class: "font-mono font-medium text-gray-900 dark:text-white" }, " #" + toDisplayString(currentRecord.value.userId), 1)
                    ])
                  ])
                ]),
                createVNode("div", { class: "p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-white dark:bg-[#151518]" }, [
                  createVNode("div", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3" }, toDisplayString(unref(t)("admin.topups.timelineTitle", "\u751F\u547D\u5468\u671F\u65F6\u95F4\u7EBF")), 1),
                  createVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-3 text-xs" }, [
                    createVNode("div", { class: "p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80" }, [
                      createVNode("div", { class: "text-gray-400 mb-1 flex items-center gap-1.5" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:plus-circle",
                          class: "w-3.5 h-3.5 text-primary-500"
                        }),
                        createVNode("span", null, "1. " + toDisplayString(unref(t)("admin.topups.timelineCreated", "\u8BA2\u5355\u521B\u5EFA")), 1)
                      ]),
                      createVNode("div", { class: "font-mono text-gray-700 dark:text-gray-300" }, toDisplayString(unref(formatDateTime)(currentRecord.value.createdAt)), 1)
                    ]),
                    createVNode("div", { class: "p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80" }, [
                      createVNode("div", { class: "text-gray-400 mb-1 flex items-center gap-1.5" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:credit-card",
                          class: "w-3.5 h-3.5 text-blue-500"
                        }),
                        createVNode("span", null, "2. " + toDisplayString(unref(t)("admin.topups.timelinePaid", "\u5916\u90E8\u4ED8\u6B3E")), 1)
                      ]),
                      createVNode("div", { class: "font-mono text-gray-700 dark:text-gray-300" }, toDisplayString(currentRecord.value.paidAt ? unref(formatDateTime)(currentRecord.value.paidAt) : "\u672A\u652F\u4ED8"), 1)
                    ]),
                    createVNode("div", { class: "p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80" }, [
                      createVNode("div", { class: "text-gray-400 mb-1 flex items-center gap-1.5" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:wallet",
                          class: "w-3.5 h-3.5 text-emerald-500"
                        }),
                        createVNode("span", null, "3. " + toDisplayString(unref(t)("admin.topups.timelineCredited", "\u94B1\u5305\u5165\u8D26")), 1)
                      ]),
                      createVNode("div", {
                        class: ["font-mono", currentRecord.value.creditedAt ? "text-emerald-600 dark:text-emerald-400 font-medium" : "text-gray-400"]
                      }, toDisplayString(currentRecord.value.creditedAt ? unref(formatDateTime)(currentRecord.value.creditedAt) : currentRecord.value.status === "credit_failed" ? "\u5165\u8D26\u5931\u8D25" : "\u5F85\u5904\u7406"), 3)
                    ]),
                    createVNode("div", { class: "p-2.5 rounded-lg bg-gray-50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-800/80" }, [
                      createVNode("div", { class: "text-gray-400 mb-1 flex items-center gap-1.5" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:arrow-counter-clockwise",
                          class: "w-3.5 h-3.5 text-neutral-500"
                        }),
                        createVNode("span", null, "4. " + toDisplayString(unref(t)("admin.topups.timelineRefunded", "\u9000\u6B3E\u5904\u7406")), 1)
                      ]),
                      createVNode("div", {
                        class: ["font-mono", currentRecord.value.refundedAt ? "text-neutral-700 dark:text-neutral-300" : "text-gray-400"]
                      }, toDisplayString(currentRecord.value.refundedAt ? unref(formatDateTime)(currentRecord.value.refundedAt) : "\u65E0\u9000\u6B3E"), 3)
                    ])
                  ])
                ]),
                currentRecord.value.lastError || ["credit_failed", "review_required", "payment_failed"].includes(currentRecord.value.status) ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "p-4 rounded-xl border border-amber-200/70 bg-amber-50/50 dark:border-amber-900/40 dark:bg-amber-950/20 space-y-3"
                }, [
                  createVNode("div", { class: "flex items-center justify-between" }, [
                    createVNode("div", { class: "flex items-center gap-2" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:bug-bold",
                        class: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0"
                      }),
                      createVNode("span", { class: "text-xs font-semibold text-amber-900 dark:text-amber-300" }, toDisplayString(unref(t)("admin.topups.diagnosisTitle", "\u6392\u969C\u8BCA\u65AD\u4E0E\u9519\u8BEF\u8BF4\u660E")), 1)
                    ]),
                    currentRecord.value.lastError ? (openBlock(), createBlock(_component_UButton, {
                      key: 0,
                      size: "xs",
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:copy",
                      onClick: ($event) => copyText(currentRecord.value.lastError, "\u9519\u8BEF\u4FE1\u606F")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u590D\u5236\u9519\u8BEF ")
                      ]),
                      _: 1
                    }, 8, ["onClick"])) : createCommentVNode("", true)
                  ]),
                  currentRecord.value.status === "review_required" ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "text-xs text-amber-800 dark:text-amber-300/90 leading-relaxed bg-amber-100/60 dark:bg-amber-900/40 p-2.5 rounded-lg border border-amber-300/50 dark:border-amber-800"
                  }, toDisplayString(unref(t)("admin.topups.reviewAlert")), 1)) : createCommentVNode("", true),
                  currentRecord.value.lastError ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "p-3 rounded-lg bg-gray-900 text-red-300 font-mono text-xs break-all select-all leading-normal max-h-48 overflow-y-auto"
                  }, toDisplayString(currentRecord.value.lastError), 1)) : (openBlock(), createBlock("div", {
                    key: 2,
                    class: "text-xs text-gray-500"
                  }, " \u5F53\u524D\u72B6\u6001\u6682\u65E0\u5177\u4F53\u9519\u8BEF\u6587\u672C\u8BB0\u5F55\u3002 "))
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-900/20 space-y-2 text-xs" }, [
                  createVNode("div", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2" }, toDisplayString(unref(t)("admin.topups.auditTitle", "\u6280\u672F\u4E0E\u5BA1\u8BA1\u51ED\u636E")), 1),
                  createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-2 font-mono" }, [
                    createVNode("div", { class: "flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800" }, [
                      createVNode("span", { class: "text-gray-400" }, "Credit Event ID:"),
                      createVNode("div", { class: "flex items-center gap-1" }, [
                        createVNode("span", {
                          class: "text-gray-700 dark:text-gray-300 truncate max-w-[200px]",
                          title: currentRecord.value.creditEventId
                        }, toDisplayString(currentRecord.value.creditEventId), 9, ["title"]),
                        createVNode(_component_UButton, {
                          size: "xs",
                          color: "neutral",
                          variant: "ghost",
                          icon: "ph:copy",
                          onClick: ($event) => copyText(currentRecord.value.creditEventId, "Credit Event ID")
                        }, null, 8, ["onClick"])
                      ])
                    ]),
                    createVNode("div", { class: "flex items-center justify-between p-2 rounded bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800" }, [
                      createVNode("span", { class: "text-gray-400" }, "Refund Event ID:"),
                      createVNode("div", { class: "flex items-center gap-1" }, [
                        createVNode("span", {
                          class: "text-gray-700 dark:text-gray-300 truncate max-w-[200px]",
                          title: currentRecord.value.refundEventId || "\u2014"
                        }, toDisplayString(currentRecord.value.refundEventId || "\u2014"), 9, ["title"]),
                        currentRecord.value.refundEventId ? (openBlock(), createBlock(_component_UButton, {
                          key: 0,
                          size: "xs",
                          color: "neutral",
                          variant: "ghost",
                          icon: "ph:copy",
                          onClick: ($event) => copyText(currentRecord.value.refundEventId, "Refund Event ID")
                        }, null, 8, ["onClick"])) : createCommentVNode("", true)
                      ])
                    ])
                  ])
                ]),
                ((_b = fullDetail.value) == null ? void 0 : _b.balanceLogs) && fullDetail.value.balanceLogs.length > 0 ? (openBlock(), createBlock("div", {
                  key: 3,
                  class: "p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 bg-white dark:bg-[#151518]"
                }, [
                  createVNode("div", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3" }, toDisplayString(unref(t)("admin.topups.balanceLogsTitle", "\u5173\u8054\u94B1\u5305\u8D44\u91D1\u53D8\u52A8")), 1),
                  createVNode("div", { class: "divide-y divide-gray-100 dark:divide-gray-800 text-xs" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(fullDetail.value.balanceLogs, (log) => {
                      return openBlock(), createBlock("div", {
                        key: log.id,
                        class: "py-2.5 flex items-center justify-between gap-4"
                      }, [
                        createVNode("div", null, [
                          createVNode("div", { class: "font-medium text-gray-900 dark:text-white" }, toDisplayString(log.remark || log.actionType), 1),
                          createVNode("div", { class: "text-[11px] text-gray-400 font-mono mt-0.5" }, toDisplayString(unref(formatDateTime)(log.createdAt)) + " \u2022 \u4E8B\u4EF6: " + toDisplayString(log.eventId), 1)
                        ]),
                        createVNode("div", { class: "text-right" }, [
                          createVNode("div", {
                            class: ["font-mono font-semibold", log.amount >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"]
                          }, toDisplayString(log.amount >= 0 ? `+${log.amount}` : log.amount), 3),
                          createVNode("div", { class: "text-[11px] text-gray-400 font-mono mt-0.5" }, " \u4F59\u989D: " + toDisplayString(log.beforeBalance) + " \u2794 " + toDisplayString(log.afterBalance), 1)
                        ])
                      ]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true)
              ])) : createCommentVNode("", true)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(TopupManagementModal, {
        modelValue: managementOpen.value,
        "onUpdate:modelValue": ($event) => managementOpen.value = $event,
        action: managementAction.value,
        records: currentRecord.value ? [currentRecord.value] : [],
        onChanged: handleManaged
      }, null, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/topups/TopupDetailModal.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const TopupDetailModal = Object.assign(_sfc_main$5, { __name: "AdminTopupsTopupDetailModal" });
const pageSize = 20;
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "AdminTopupRecordsPanel",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t } = useI18n$1();
    const toast = useToast();
    const { formatDateTime } = useFormatTime();
    const { hasPerm: hasAdminPerm } = useAdminPermissions();
    const page = ref(1);
    const status = ref("all");
    const searchQuery = ref("");
    const activeSearch = ref("");
    const retrying = ref(false);
    const archive = ref("current");
    const archiveOptions = computed(() => ["current", "archived", "all"].map((value) => ({ value, label: t(`admin.topups.management.filter_${value}`) })));
    const selectedIds = ref([]);
    const selectedRecords = computed(() => rows.value.filter((row) => selectedIds.value.includes(row.id)));
    const selectedActions = computed(() => TOPUP_MANAGEMENT_ACTIONS.filter((action) => selectedRecords.value.some((row) => row.managementActions.includes(action))));
    const selectableRows = computed(() => rows.value.filter((row) => row.managementActions.length));
    const allSelected = computed(() => selectableRows.value.length > 0 && selectableRows.value.every((row) => selectedIds.value.includes(row.id)));
    const managementOpen = ref(false);
    const managementAction = ref("archive");
    const managementRecords = ref([]);
    function togglePage(value) {
      selectedIds.value = value === true ? selectableRows.value.map((row) => row.id) : [];
    }
    function toggleRow(id, selected) {
      selectedIds.value = selected ? [.../* @__PURE__ */ new Set([...selectedIds.value, id])] : selectedIds.value.filter((value) => value !== id);
    }
    function openManagement(action, records) {
      managementAction.value = action;
      managementRecords.value = [...records];
      managementOpen.value = true;
    }
    const isDetailOpen = ref(false);
    const selectedTopup = ref(null);
    let searchDebounceTimer = null;
    watch(searchQuery, (newVal) => {
      if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        activeSearch.value = newVal.trim();
        page.value = 1;
      }, 350);
    });
    const statusKeys = Object.values(TOPUP_STATUSES);
    const statusOptions = computed(() => [
      { label: t("admin.topups.allStatuses", "\u5168\u90E8\u72B6\u6001"), value: "all" },
      ...statusKeys.map((value) => ({ label: statusLabel(value), value }))
    ]);
    const query = computed(() => ({
      page: page.value,
      pageSize,
      archive: archive.value,
      ...status.value !== "all" ? { status: status.value } : {},
      ...activeSearch.value ? { search: activeSearch.value } : {}
    }));
    const { data, pending, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/admin/topups",
      { query },
      "$A5LuJXhLTg"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const rows = computed(() => {
      var _a, _b;
      return ((_b = (_a = data.value) == null ? void 0 : _a.data) == null ? void 0 : _b.list) || [];
    });
    const total = computed(() => {
      var _a, _b;
      return Number(((_b = (_a = data.value) == null ? void 0 : _a.data) == null ? void 0 : _b.total) || 0);
    });
    const columns = computed(() => [
      ...hasAdminPerm("orders:edit") ? [{ id: "select", header: "" }] : [],
      { accessorKey: "orderId", header: t("admin.topups.orderId", "\u5145\u503C\u5355\u53F7") },
      { accessorKey: "user", header: t("admin.topups.user", "\u5145\u503C\u5BA2\u6237") },
      { accessorKey: "payment", header: t("admin.topups.payment", "\u5B9E\u4ED8\u91D1\u989D") },
      { accessorKey: "credit", header: t("admin.topups.credit", "\u5230\u8D26\u7B97\u529B/\u989D\u5EA6") },
      { accessorKey: "status", header: t("admin.topups.status", "\u5145\u503C\u72B6\u6001") },
      { accessorKey: "retryCount", header: t("admin.topups.retryCount", "\u91CD\u8BD5\u6B21\u6570") },
      { accessorKey: "error", header: t("admin.topups.error", "\u5F02\u5E38\u8BF4\u660E") },
      { accessorKey: "time", header: t("admin.topups.time", "\u5145\u503C\u65F6\u95F4") },
      { accessorKey: "actions", header: t("admin.topups.actions", "\u64CD\u4F5C") }
    ]);
    const statusLabel = (value) => ({
      pending: t("admin.topups.statusPending", "\u5F85\u652F\u4ED8"),
      payment_failed: t("admin.topups.statusPaymentFailed", "\u652F\u4ED8\u5931\u8D25"),
      paid: t("admin.topups.statusPaid", "\u5DF2\u652F\u4ED8\u5F85\u5165\u8D26"),
      crediting: t("admin.topups.statusCrediting", "\u5230\u8D26\u4E2D"),
      credited: t("admin.topups.statusCredited", "\u5DF2\u5230\u8D26"),
      credit_failed: t("admin.topups.statusCreditFailed", "\u5230\u8D26\u5931\u8D25"),
      review_required: t("admin.topups.statusReviewRequired", "\u5F85\u4EBA\u5DE5\u6838\u5BF9"),
      refunding: t("admin.topups.statusRefunding", "\u9000\u6B3E\u56DE\u6536\u4E2D"),
      refunded: t("admin.topups.statusRefunded", "\u5DF2\u9000\u6B3E"),
      closed: t("admin.topups.management.closed")
    })[value] || value;
    const statusColor = (value) => {
      if (value === "credited") return "success";
      if (["pending", "paid", "crediting", "refunding"].includes(value)) return "warning";
      if (["refunded", "closed"].includes(value)) return "neutral";
      return "error";
    };
    const formatAmount = (amount, currency) => `${Number(amount || 0).toFixed(2)} ${String(currency || "")}`;
    const copyText = (text, label) => {
      if (!text) return;
      (void 0).clipboard.writeText(text);
      toast.add({
        title: `${label || "\u5185\u5BB9"} \u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F`,
        color: "success"
      });
    };
    const openDetail = (item) => {
      selectedTopup.value = item;
      isDetailOpen.value = true;
    };
    const handleRetried = async () => {
      await refresh();
    };
    const retryIncomplete = async () => {
      var _a;
      retrying.value = true;
      try {
        const response = await $fetch("/api/admin/topups/retry", { method: "POST", body: { limit: 50 } });
        toast.add({
          title: t("admin.topups.retryDone", response.data || {}),
          color: "success"
        });
        await refresh();
      } catch (error) {
        toast.add({
          title: t("admin.topups.retryFailed", "\u5145\u503C\u8865\u507F\u5931\u8D25"),
          description: String(((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || (error == null ? void 0 : error.message) || ""),
          color: "error"
        });
      } finally {
        retrying.value = false;
      }
    };
    watch([status, archive, activeSearch], () => {
      page.value = 1;
      selectedIds.value = [];
    });
    watch(data, () => {
      selectedIds.value = [];
      const lastPage = Math.max(1, Math.ceil(total.value / pageSize));
      if (page.value > lastPage) page.value = lastPage;
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_USelect = _sfc_main$u;
      const _component_UInput = _sfc_main$D;
      const _component_UButton = _sfc_main$X;
      const _component_UTable = _sfc_main$s;
      const _component_UCheckbox = _sfc_main$m;
      const _component_UBadge = _sfc_main$R;
      const _component_UIcon = _sfc_main$10;
      const _component_UPagination = _sfc_main$w;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-0 flex-1 flex-col" }, _attrs))}><div class="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-sm dark:border-gray-800/60 dark:bg-[#121214]"><div class="px-4 py-2.5 border-b border-gray-200/70 dark:border-gray-800/60 bg-gray-50/50 dark:bg-[#18181b]/30 flex shrink-0 flex-wrap items-center justify-between gap-2.5"><div class="flex items-center gap-2 flex-wrap">`);
      _push(ssrRenderComponent(_component_USelect, {
        modelValue: archive.value,
        "onUpdate:modelValue": ($event) => archive.value = $event,
        items: archiveOptions.value,
        "value-key": "value",
        class: "w-36",
        size: "sm"
      }, null, _parent));
      _push(ssrRenderComponent(_component_USelect, {
        modelValue: status.value,
        "onUpdate:modelValue": ($event) => status.value = $event,
        items: statusOptions.value,
        "value-key": "value",
        class: "w-36 text-xs",
        size: "sm"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UInput, {
        modelValue: searchQuery.value,
        "onUpdate:modelValue": ($event) => searchQuery.value = $event,
        icon: "ph:magnifying-glass",
        placeholder: unref(t)("admin.topups.searchPlaceholder", "\u641C\u7D22\u5145\u503C\u5355\u53F7\u3001\u5BA2\u6237\u90AE\u7BB1\u3001\u7F51\u5173\u6D41\u6C34\u53F7..."),
        class: "w-64 sm:w-72 text-xs",
        size: "sm",
        clearable: ""
      }, null, _parent));
      _push(`</div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        icon: "ph:arrows-clockwise",
        size: "sm",
        loading: unref(pending),
        class: "hover:bg-gray-50 dark:hover:bg-gray-800",
        onClick: () => unref(refresh)()
      }, null, _parent));
      if (unref(hasAdminPerm)("orders:edit")) {
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          icon: "ph:arrow-counter-clockwise-bold",
          size: "sm",
          loading: retrying.value,
          class: "bg-purple-600 hover:bg-purple-500 text-white shadow-xs font-medium",
          onClick: retryIncomplete
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("admin.topups.safeRetry", "\u5B89\u5168\u91CD\u8BD5"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("admin.topups.safeRetry", "\u5B89\u5168\u91CD\u8BD5")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (selectedIds.value.length && unref(hasAdminPerm)("orders:edit")) {
        _push(`<div class="flex shrink-0 flex-wrap items-center gap-2 border-b border-gray-200/70 px-4 py-2.5 dark:border-gray-800/60"><span class="text-xs text-gray-500">${ssrInterpolate(unref(t)("admin.topups.management.selected", { count: selectedIds.value.length }))}</span><!--[-->`);
        ssrRenderList(selectedActions.value, (action) => {
          _push(ssrRenderComponent(_component_UButton, {
            key: action,
            size: "sm",
            color: "neutral",
            variant: "outline",
            onClick: ($event) => openManagement(action, selectedRecords.value)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(t)(`admin.topups.management.${action}`))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(t)(`admin.topups.management.${action}`)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex-1 overflow-auto">`);
      _push(ssrRenderComponent(_component_UTable, {
        columns: columns.value,
        data: rows.value,
        loading: unref(pending),
        sticky: ""
      }, {
        "select-header": withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UCheckbox, {
              "model-value": allSelected.value ? true : selectedIds.value.length ? "indeterminate" : false,
              "aria-label": unref(t)("admin.topups.management.selectPage"),
              "onUpdate:modelValue": togglePage
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UCheckbox, {
                "model-value": allSelected.value ? true : selectedIds.value.length ? "indeterminate" : false,
                "aria-label": unref(t)("admin.topups.management.selectPage"),
                "onUpdate:modelValue": togglePage
              }, null, 8, ["model-value", "aria-label"])
            ];
          }
        }),
        "select-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UCheckbox, {
              "model-value": selectedIds.value.includes(row.original.id),
              disabled: !row.original.managementActions.length,
              "aria-label": row.original.orderId,
              "onUpdate:modelValue": (value) => toggleRow(row.original.id, value === true)
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UCheckbox, {
                "model-value": selectedIds.value.includes(row.original.id),
                disabled: !row.original.managementActions.length,
                "aria-label": row.original.orderId,
                "onUpdate:modelValue": (value) => toggleRow(row.original.id, value === true)
              }, null, 8, ["model-value", "disabled", "aria-label", "onUpdate:modelValue"])
            ];
          }
        }),
        "orderId-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col min-w-[140px]"${_scopeId}><div class="flex items-center gap-1.5"${_scopeId}><span class="font-mono text-xs font-semibold text-gray-900 dark:text-white cursor-pointer hover:text-primary-500 transition-colors"${ssrRenderAttr("title", unref(t)("admin.topups.viewDetails", "\u67E5\u770B\u8BE6\u60C5"))}${_scopeId}>${ssrInterpolate(row.original.orderId)}</span>`);
            _push2(ssrRenderComponent(_component_UButton, {
              size: "xs",
              color: "neutral",
              variant: "ghost",
              icon: "ph:copy",
              class: "opacity-0 group-hover:opacity-100 transition-opacity p-0.5",
              onClick: ($event) => copyText(row.original.orderId, unref(t)("admin.topups.orderId", "\u8BA2\u5355\u53F7"))
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
            if (row.original.tradeNo) {
              _push2(`<span class="text-[11px] text-gray-400 font-mono truncate max-w-[160px]"${ssrRenderAttr("title", row.original.tradeNo)}${_scopeId}> \u7F51\u5173: ${ssrInterpolate(row.original.tradeNo)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col min-w-[140px]" }, [
                createVNode("div", { class: "flex items-center gap-1.5" }, [
                  createVNode("span", {
                    class: "font-mono text-xs font-semibold text-gray-900 dark:text-white cursor-pointer hover:text-primary-500 transition-colors",
                    title: unref(t)("admin.topups.viewDetails", "\u67E5\u770B\u8BE6\u60C5"),
                    onClick: ($event) => openDetail(row.original)
                  }, toDisplayString(row.original.orderId), 9, ["title", "onClick"]),
                  createVNode(_component_UButton, {
                    size: "xs",
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:copy",
                    class: "opacity-0 group-hover:opacity-100 transition-opacity p-0.5",
                    onClick: withModifiers(($event) => copyText(row.original.orderId, unref(t)("admin.topups.orderId", "\u8BA2\u5355\u53F7")), ["stop"])
                  }, null, 8, ["onClick"])
                ]),
                row.original.tradeNo ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "text-[11px] text-gray-400 font-mono truncate max-w-[160px]",
                  title: row.original.tradeNo
                }, " \u7F51\u5173: " + toDisplayString(row.original.tradeNo), 9, ["title"])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        "user-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col min-w-[140px]"${_scopeId}><span class="text-sm font-medium text-gray-900 dark:text-white truncate"${ssrRenderAttr("title", row.original.userEmail || "")}${_scopeId}>${ssrInterpolate(row.original.userEmail || `#${row.original.userId}`)}</span><div class="flex items-center gap-1.5 text-xs text-gray-400"${_scopeId}><span${_scopeId}>#${ssrInterpolate(row.original.userId)}</span>`);
            if (row.original.userNickname) {
              _push2(`<span class="truncate max-w-[100px]"${_scopeId}>(${ssrInterpolate(row.original.userNickname)})</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col min-w-[140px]" }, [
                createVNode("span", {
                  class: "text-sm font-medium text-gray-900 dark:text-white truncate",
                  title: row.original.userEmail || ""
                }, toDisplayString(row.original.userEmail || `#${row.original.userId}`), 9, ["title"]),
                createVNode("div", { class: "flex items-center gap-1.5 text-xs text-gray-400" }, [
                  createVNode("span", null, "#" + toDisplayString(row.original.userId), 1),
                  row.original.userNickname ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "truncate max-w-[100px]"
                  }, "(" + toDisplayString(row.original.userNickname) + ")", 1)) : createCommentVNode("", true)
                ])
              ])
            ];
          }
        }),
        "payment-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col"${_scopeId}><span class="text-sm font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(formatAmount(row.original.paymentAmount, row.original.paymentCurrency))}</span>`);
            if (row.original.payMethod) {
              _push2(`<span class="text-[11px] text-gray-400 capitalize"${_scopeId}>${ssrInterpolate(row.original.payMethod)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col" }, [
                createVNode("span", { class: "text-sm font-medium text-gray-900 dark:text-white" }, toDisplayString(formatAmount(row.original.paymentAmount, row.original.paymentCurrency)), 1),
                row.original.payMethod ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "text-[11px] text-gray-400 capitalize"
                }, toDisplayString(row.original.payMethod), 1)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        "credit-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col"${_scopeId}><span class="text-sm font-semibold text-emerald-600 dark:text-emerald-400"${_scopeId}> +${ssrInterpolate(formatAmount(row.original.creditAmount, row.original.creditCurrency))}</span><span class="text-[11px] text-gray-400"${_scopeId}>${ssrInterpolate(row.original.balanceType === "grant" ? unref(t)("admin.topups.grantPool", "\u8D60\u9001\u7B97\u529B") : unref(t)("admin.topups.cashPool", "\u73B0\u91D1"))}</span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col" }, [
                createVNode("span", { class: "text-sm font-semibold text-emerald-600 dark:text-emerald-400" }, " +" + toDisplayString(formatAmount(row.original.creditAmount, row.original.creditCurrency)), 1),
                createVNode("span", { class: "text-[11px] text-gray-400" }, toDisplayString(row.original.balanceType === "grant" ? unref(t)("admin.topups.grantPool", "\u8D60\u9001\u7B97\u529B") : unref(t)("admin.topups.cashPool", "\u73B0\u91D1")), 1)
              ])
            ];
          }
        }),
        "status-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col items-start gap-1"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UBadge, {
              color: statusColor(row.original.status),
              variant: "subtle",
              size: "sm"
            }, {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(statusLabel(row.original.status))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(statusLabel(row.original.status)), 1)
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
            if (row.original.archivedAt) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "neutral",
                variant: "outline",
                size: "xs"
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(t)("admin.topups.management.archived"))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(t)("admin.topups.management.archived")), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            if (row.original.shortfall > 0) {
              _push2(ssrRenderComponent(_component_UBadge, {
                color: "error",
                variant: "subtle",
                size: "xs",
                title: unref(t)("admin.topups.shortfallAlert", { amount: formatAmount(row.original.shortfall, row.original.creditCurrency) })
              }, {
                default: withCtx((_, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u672A\u56DE\u6536: ${ssrInterpolate(row.original.shortfall)}`);
                  } else {
                    return [
                      createTextVNode(" \u672A\u56DE\u6536: " + toDisplayString(row.original.shortfall), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col items-start gap-1" }, [
                createVNode(_component_UBadge, {
                  color: statusColor(row.original.status),
                  variant: "subtle",
                  size: "sm"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(statusLabel(row.original.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["color"]),
                row.original.archivedAt ? (openBlock(), createBlock(_component_UBadge, {
                  key: 0,
                  color: "neutral",
                  variant: "outline",
                  size: "xs"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(t)("admin.topups.management.archived")), 1)
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                row.original.shortfall > 0 ? (openBlock(), createBlock(_component_UBadge, {
                  key: 1,
                  color: "error",
                  variant: "subtle",
                  size: "xs",
                  title: unref(t)("admin.topups.shortfallAlert", { amount: formatAmount(row.original.shortfall, row.original.creditCurrency) })
                }, {
                  default: withCtx(() => [
                    createTextVNode(" \u672A\u56DE\u6536: " + toDisplayString(row.original.shortfall), 1)
                  ]),
                  _: 2
                }, 1032, ["title"])) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        "retryCount-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="${ssrRenderClass([Number(row.original.retryCount || 0) > 0 ? "text-amber-600 dark:text-amber-400 font-semibold" : "text-gray-400", "text-xs font-mono"])}"${_scopeId}>${ssrInterpolate(row.original.retryCount || 0)}</span>`);
          } else {
            return [
              createVNode("span", {
                class: ["text-xs font-mono", Number(row.original.retryCount || 0) > 0 ? "text-amber-600 dark:text-amber-400 font-semibold" : "text-gray-400"]
              }, toDisplayString(row.original.retryCount || 0), 3)
            ];
          }
        }),
        "error-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="${ssrRenderClass([row.original.lastError ? "text-red-500/90 dark:text-red-400/90 font-medium" : "text-gray-400", "block max-w-56 truncate text-xs"])}"${ssrRenderAttr("title", row.original.lastError || "")}${_scopeId}>${ssrInterpolate(row.original.lastError || unref(t)("admin.topups.noError", "\u2014"))}</span>`);
          } else {
            return [
              createVNode("span", {
                class: ["block max-w-56 truncate text-xs", row.original.lastError ? "text-red-500/90 dark:text-red-400/90 font-medium" : "text-gray-400"],
                title: row.original.lastError || ""
              }, toDisplayString(row.original.lastError || unref(t)("admin.topups.noError", "\u2014")), 11, ["title"])
            ];
          }
        }),
        "time-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="whitespace-nowrap text-xs text-gray-500"${_scopeId}>${ssrInterpolate(unref(formatDateTime)(row.original.createdAt))}</span>`);
          } else {
            return [
              createVNode("span", { class: "whitespace-nowrap text-xs text-gray-500" }, toDisplayString(unref(formatDateTime)(row.original.createdAt)), 1)
            ];
          }
        }),
        "actions-cell": withCtx(({ row }, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              size: "xs",
              color: "neutral",
              variant: "ghost",
              icon: "ph:arrow-square-out",
              class: "cursor-pointer",
              onClick: ($event) => openDetail(row.original)
            }, {
              default: withCtx((_, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`${ssrInterpolate(unref(t)("admin.topups.viewDetails", "\u8BE6\u60C5"))}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(t)("admin.topups.viewDetails", "\u8BE6\u60C5")), 1)
                  ];
                }
              }),
              _: 2
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                size: "xs",
                color: "neutral",
                variant: "ghost",
                icon: "ph:arrow-square-out",
                class: "cursor-pointer",
                onClick: withModifiers(($event) => openDetail(row.original), ["stop"])
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(unref(t)("admin.topups.viewDetails", "\u8BE6\u60C5")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ];
          }
        }),
        empty: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex flex-col items-center justify-center py-14 text-center px-4"${_scopeId}><div class="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mb-3"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:wallet",
              class: "w-6 h-6"
            }, null, _parent2, _scopeId));
            _push2(`</div><p class="text-sm font-medium text-gray-900 dark:text-white"${_scopeId}>${ssrInterpolate(status.value !== "all" || activeSearch.value ? unref(t)("admin.topups.noRecordsFound", "\u672A\u627E\u5230\u7B26\u5408\u6761\u4EF6\u7684\u5145\u503C\u8BB0\u5F55") : unref(t)("admin.common.noData", "\u6682\u65E0\u6570\u636E"))}</p></div>`);
          } else {
            return [
              createVNode("div", { class: "flex flex-col items-center justify-center py-14 text-center px-4" }, [
                createVNode("div", { class: "w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mb-3" }, [
                  createVNode(_component_UIcon, {
                    name: "ph:wallet",
                    class: "w-6 h-6"
                  })
                ]),
                createVNode("p", { class: "text-sm font-medium text-gray-900 dark:text-white" }, toDisplayString(status.value !== "all" || activeSearch.value ? unref(t)("admin.topups.noRecordsFound", "\u672A\u627E\u5230\u7B26\u5408\u6761\u4EF6\u7684\u5145\u503C\u8BB0\u5F55") : unref(t)("admin.common.noData", "\u6682\u65E0\u6570\u636E")), 1)
              ])
            ];
          }
        }),
        loading: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center justify-center py-14 text-center px-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_UIcon, {
              name: "ph:spinner-gap-bold",
              class: "w-6 h-6 animate-spin text-primary-500"
            }, null, _parent2, _scopeId));
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center justify-center py-14 text-center px-4" }, [
                createVNode(_component_UIcon, {
                  name: "ph:spinner-gap-bold",
                  class: "w-6 h-6 animate-spin text-primary-500"
                })
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="flex shrink-0 items-center justify-between border-t border-gray-200/80 px-4 py-2.5 dark:border-gray-800/50"><span class="text-xs font-mono text-gray-500">${ssrInterpolate(unref(t)("admin.topups.totalRecords", { total: total.value }))}</span>`);
      _push(ssrRenderComponent(_component_UPagination, {
        page: page.value,
        "onUpdate:page": ($event) => page.value = $event,
        total: total.value,
        "items-per-page": pageSize,
        max: 7,
        size: "sm"
      }, null, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(TopupDetailModal, {
        modelValue: isDetailOpen.value,
        "onUpdate:modelValue": ($event) => isDetailOpen.value = $event,
        topup: selectedTopup.value,
        onRetried: handleRetried,
        onChanged: handleRetried
      }, null, _parent));
      _push(ssrRenderComponent(TopupManagementModal, {
        modelValue: managementOpen.value,
        "onUpdate:modelValue": ($event) => managementOpen.value = $event,
        action: managementAction.value,
        records: managementRecords.value,
        onChanged: handleRetried
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AdminTopupRecordsPanel.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const AdminTopupRecordsPanel = Object.assign(_sfc_main$4, { __name: "AdminTopupRecordsPanel" });
const en = {
  title: "Invoice application",
  requests: "Invoice requests",
  apply: "Request invoice",
  submit: "Submit application",
  hint: "Finance will confirm the issuing entity, invoice type and delivery time for this payment.",
  business: "Business",
  personal: "Individual",
  titleType: "Title type",
  buyerTitle: "Invoice title",
  taxId: "Tax ID (if applicable)",
  email: "Contact email",
  note: "Invoice requirements (optional)",
  requested: "Awaiting review",
  processing: "Processing",
  issued: "Issued",
  rejected: "Rejected",
  empty: "No invoice application",
  refresh: "Refresh",
  download: "Download invoice PDF",
  issuer: "Actual issuing entity",
  invoiceNumber: "Invoice number",
  pdf: "Actual invoice PDF (up to 10 MB)",
  process: "Start processing",
  issue: "Deliver invoice",
  reject: "Reject application",
  rejectionReason: "Reason for rejection (required)",
  confirm: "I have verified the issuer, title, paid amount, currency and attached invoice.",
  reviewHint: "Confirm the actual issuer and supported invoice type before issuing. This action only delivers an existing invoice; it does not issue one through a tax authority.",
  unpaid: "Only paid orders can be invoiced.",
  amount: "Free orders have no invoiceable amount.",
  deleted: "Restore this order before applying.",
  refund: "This order has a refund in progress or has been refunded. Contact finance.",
  refundReview: "The payment changed after invoicing. Contact finance about cancellation or a credit note; the original PDF remains available.",
  error: "Unable to process the invoice request",
  saved: "Invoice application updated",
  all: "All",
  history: "Application history",
  received: "Delivered",
  receipt: "Order receipt",
  receiptDate: "Transaction date",
  receiptHint: "This is an order receipt, not a tax invoice."
};
const zh = {
  title: "\u5F00\u7968\u7533\u8BF7",
  requests: "\u5F00\u7968\u7533\u8BF7",
  apply: "\u7533\u8BF7\u5F00\u7968",
  submit: "\u63D0\u4EA4\u7533\u8BF7",
  hint: "\u5F00\u7968\u4E3B\u4F53\u3001\u7968\u79CD\u548C\u4EA4\u4ED8\u65F6\u95F4\u7531\u8D22\u52A1\u6839\u636E\u5B9E\u9645\u8BA2\u5355\u6838\u5BF9\u786E\u8BA4\u3002",
  business: "\u4F01\u4E1A",
  personal: "\u4E2A\u4EBA",
  titleType: "\u62AC\u5934\u7C7B\u578B",
  buyerTitle: "\u53D1\u7968\u62AC\u5934",
  taxId: "\u7A0E\u53F7\uFF08\u5982\u9002\u7528\uFF09",
  email: "\u8054\u7CFB\u90AE\u7BB1",
  note: "\u5F00\u7968\u8981\u6C42\uFF08\u9009\u586B\uFF09",
  requested: "\u5F85\u5BA1\u6838",
  processing: "\u5904\u7406\u4E2D",
  issued: "\u5DF2\u5F00\u7968",
  rejected: "\u5DF2\u9A73\u56DE",
  empty: "\u6682\u65E0\u5F00\u7968\u7533\u8BF7",
  refresh: "\u5237\u65B0",
  download: "\u4E0B\u8F7D\u53D1\u7968 PDF",
  issuer: "\u5B9E\u9645\u5F00\u7968\u4E3B\u4F53",
  invoiceNumber: "\u53D1\u7968\u53F7\u7801",
  pdf: "\u771F\u5B9E\u53D1\u7968 PDF\uFF08\u4E0D\u8D85\u8FC7 10 MB\uFF09",
  process: "\u5F00\u59CB\u5904\u7406",
  issue: "\u4EA4\u4ED8\u53D1\u7968",
  reject: "\u9A73\u56DE\u7533\u8BF7",
  rejectionReason: "\u9A73\u56DE\u539F\u56E0\uFF08\u5FC5\u586B\uFF09",
  confirm: "\u5DF2\u6838\u5BF9\u5F00\u7968\u4E3B\u4F53\u3001\u62AC\u5934\u3001\u5B9E\u4ED8\u91D1\u989D\u3001\u5E01\u79CD\u548C\u53D1\u7968\u9644\u4EF6\u3002",
  reviewHint: "\u8BF7\u5148\u786E\u8BA4\u5B9E\u9645\u5F00\u7968\u4E3B\u4F53\u548C\u652F\u6301\u7968\u79CD\uFF1B\u6B64\u64CD\u4F5C\u4EC5\u4EA4\u4ED8\u5DF2\u5F00\u5177\u7684\u771F\u5B9E\u7968\u636E\uFF0C\u4E0D\u4F1A\u81EA\u52A8\u8C03\u7528\u7A0E\u52A1\u5F00\u7968\u3002",
  unpaid: "\u4EC5\u5DF2\u652F\u4ED8\u8BA2\u5355\u652F\u6301\u7533\u8BF7\u5F00\u7968\u3002",
  amount: "\u96F6\u5143\u8BA2\u5355\u6CA1\u6709\u53EF\u5F00\u7968\u91D1\u989D\u3002",
  deleted: "\u8BF7\u5148\u6062\u590D\u8BA2\u5355\u518D\u7533\u8BF7\u3002",
  refund: "\u8BA2\u5355\u5B58\u5728\u9000\u6B3E\u6D41\u7A0B\u6216\u5DF2\u9000\u6B3E\uFF0C\u8BF7\u8054\u7CFB\u8D22\u52A1\u6838\u5BF9\u3002",
  refundReview: "\u5F00\u7968\u540E\u8BA2\u5355\u53D1\u751F\u9000\u6B3E\u53D8\u52A8\uFF0C\u8BF7\u8054\u7CFB\u8D22\u52A1\u5904\u7406\u7EA2\u51B2\u6216\u5176\u4ED6\u7968\u636E\u8C03\u6574\uFF1B\u539F\u59CB PDF \u4ECD\u53EF\u4E0B\u8F7D\u3002",
  error: "\u5F00\u7968\u7533\u8BF7\u5904\u7406\u5931\u8D25",
  saved: "\u5F00\u7968\u7533\u8BF7\u5DF2\u66F4\u65B0",
  all: "\u5168\u90E8",
  history: "\u7533\u8BF7\u8BB0\u5F55",
  received: "\u4EA4\u4ED8\u65F6\u95F4",
  receipt: "\u8BA2\u5355\u51ED\u8BC1",
  receiptDate: "\u4EA4\u6613\u65E5\u671F",
  receiptHint: "\u6B64\u9875\u9762\u4E3A\u8BA2\u5355\u4EA4\u6613\u51ED\u8BC1\uFF0C\u4E0D\u4EE3\u66FF\u7A0E\u52A1\u53D1\u7968\u3002"
};
const hk = {
  title: "\u958B\u7968\u7533\u8ACB",
  requests: "\u958B\u7968\u7533\u8ACB",
  apply: "\u7533\u8ACB\u958B\u7968",
  submit: "\u63D0\u4EA4\u7533\u8ACB",
  hint: "\u958B\u7968\u4E3B\u9AD4\u3001\u7968\u7A2E\u548C\u4EA4\u4ED8\u6642\u9593\u7531\u8CA1\u52D9\u6839\u64DA\u5BE6\u969B\u8A02\u55AE\u6838\u5C0D\u78BA\u8A8D\u3002",
  business: "\u4F01\u696D",
  personal: "\u500B\u4EBA",
  titleType: "\u62AC\u982D\u985E\u578B",
  buyerTitle: "\u767C\u7968\u62AC\u982D",
  taxId: "\u7A05\u865F\uFF08\u5982\u9069\u7528\uFF09",
  email: "\u806F\u7D61\u96FB\u90F5",
  note: "\u958B\u7968\u8981\u6C42\uFF08\u9078\u586B\uFF09",
  requested: "\u5F85\u5BE9\u6838",
  processing: "\u8655\u7406\u4E2D",
  issued: "\u5DF2\u958B\u7968",
  rejected: "\u5DF2\u99C1\u56DE",
  empty: "\u66AB\u7121\u958B\u7968\u7533\u8ACB",
  refresh: "\u91CD\u65B0\u6574\u7406",
  download: "\u4E0B\u8F09\u767C\u7968 PDF",
  issuer: "\u5BE6\u969B\u958B\u7968\u4E3B\u9AD4",
  invoiceNumber: "\u767C\u7968\u865F\u78BC",
  pdf: "\u771F\u5BE6\u767C\u7968 PDF\uFF08\u4E0D\u8D85\u904E 10 MB\uFF09",
  process: "\u958B\u59CB\u8655\u7406",
  issue: "\u4EA4\u4ED8\u767C\u7968",
  reject: "\u99C1\u56DE\u7533\u8ACB",
  rejectionReason: "\u99C1\u56DE\u539F\u56E0\uFF08\u5FC5\u586B\uFF09",
  confirm: "\u5DF2\u6838\u5C0D\u958B\u7968\u4E3B\u9AD4\u3001\u62AC\u982D\u3001\u5BE6\u4ED8\u91D1\u984D\u3001\u5E63\u7A2E\u548C\u767C\u7968\u9644\u4EF6\u3002",
  reviewHint: "\u8ACB\u5148\u78BA\u8A8D\u5BE6\u969B\u958B\u7968\u4E3B\u9AD4\u548C\u652F\u63F4\u7968\u7A2E\uFF1B\u6B64\u64CD\u4F5C\u50C5\u4EA4\u4ED8\u5DF2\u958B\u5177\u7684\u771F\u5BE6\u7968\u64DA\uFF0C\u4E0D\u6703\u81EA\u52D5\u547C\u53EB\u7A05\u52D9\u958B\u7968\u3002",
  unpaid: "\u50C5\u5DF2\u4ED8\u6B3E\u8A02\u55AE\u652F\u63F4\u7533\u8ACB\u958B\u7968\u3002",
  amount: "\u96F6\u5143\u8A02\u55AE\u6C92\u6709\u53EF\u958B\u7968\u91D1\u984D\u3002",
  deleted: "\u8ACB\u5148\u6062\u5FA9\u8A02\u55AE\u518D\u7533\u8ACB\u3002",
  refund: "\u8A02\u55AE\u5B58\u5728\u9000\u6B3E\u6D41\u7A0B\u6216\u5DF2\u9000\u6B3E\uFF0C\u8ACB\u806F\u7D61\u8CA1\u52D9\u6838\u5C0D\u3002",
  refundReview: "\u958B\u7968\u5F8C\u8A02\u55AE\u767C\u751F\u9000\u6B3E\u8B8A\u52D5\uFF0C\u8ACB\u806F\u7D61\u8CA1\u52D9\u8655\u7406\u7D05\u6C96\u6216\u5176\u4ED6\u7968\u64DA\u8ABF\u6574\uFF1B\u539F\u59CB PDF \u4ECD\u53EF\u4E0B\u8F09\u3002",
  error: "\u958B\u7968\u7533\u8ACB\u8655\u7406\u5931\u6557",
  saved: "\u958B\u7968\u7533\u8ACB\u5DF2\u66F4\u65B0",
  all: "\u5168\u90E8",
  history: "\u7533\u8ACB\u8A18\u9304",
  received: "\u4EA4\u4ED8\u6642\u9593",
  receipt: "\u8A02\u55AE\u6191\u8B49",
  receiptDate: "\u4EA4\u6613\u65E5\u671F",
  receiptHint: "\u6B64\u9801\u9762\u70BA\u8A02\u55AE\u4EA4\u6613\u6191\u8B49\uFF0C\u4E0D\u4EE3\u66FF\u7A05\u52D9\u767C\u7968\u3002"
};
const ru = {
  title: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0441\u0447\u0451\u0442",
  requests: "\u0417\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0441\u0447\u0435\u0442\u0430",
  apply: "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0447\u0451\u0442",
  submit: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443",
  hint: "\u0411\u0443\u0445\u0433\u0430\u043B\u0442\u0435\u0440\u0438\u044F \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0430\u0446\u0438\u044E-\u044D\u043C\u0438\u0442\u0435\u043D\u0442\u0430, \u0442\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430 \u0438 \u0441\u0440\u043E\u043A \u043F\u043E \u0434\u0430\u043D\u043D\u043E\u043C\u0443 \u043F\u043B\u0430\u0442\u0435\u0436\u0443.",
  business: "\u041A\u043E\u043C\u043F\u0430\u043D\u0438\u044F",
  personal: "\u0424\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u043B\u0438\u0446\u043E",
  titleType: "\u0422\u0438\u043F \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F",
  buyerTitle: "\u041F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C \u0441\u0447\u0451\u0442\u0430",
  taxId: "\u041D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u0439 \u043D\u043E\u043C\u0435\u0440 (\u0435\u0441\u043B\u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u043C\u043E)",
  email: "\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u043D\u044B\u0439 email",
  note: "\u0422\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043A \u0441\u0447\u0451\u0442\u0443 (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)",
  requested: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438",
  processing: "\u0412 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435",
  issued: "\u0412\u044B\u0441\u0442\u0430\u0432\u043B\u0435\u043D",
  rejected: "\u041E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u043E",
  empty: "\u041D\u0435\u0442 \u0437\u0430\u044F\u0432\u043A\u0438 \u043D\u0430 \u0441\u0447\u0451\u0442",
  refresh: "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
  download: "\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0441\u0447\u0451\u0442 PDF",
  issuer: "\u0424\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u044D\u043C\u0438\u0442\u0435\u043D\u0442",
  invoiceNumber: "\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0451\u0442\u0430",
  pdf: "\u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B \u0441\u0447\u0451\u0442\u0430 PDF (\u0434\u043E 10 \u041C\u0411)",
  process: "\u041D\u0430\u0447\u0430\u0442\u044C \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443",
  issue: "\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0441\u0447\u0451\u0442",
  reject: "\u041E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443",
  rejectionReason: "\u041F\u0440\u0438\u0447\u0438\u043D\u0430 \u043E\u0442\u043A\u043B\u043E\u043D\u0435\u043D\u0438\u044F (\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)",
  confirm: "\u042D\u043C\u0438\u0442\u0435\u043D\u0442, \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044C, \u0441\u0443\u043C\u043C\u0430 \u043E\u043F\u043B\u0430\u0442\u044B, \u0432\u0430\u043B\u044E\u0442\u0430 \u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0439 \u0441\u0447\u0451\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B.",
  reviewHint: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u0435 \u044D\u043C\u0438\u0442\u0435\u043D\u0442\u0430 \u0438 \u0442\u0438\u043F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430. \u042D\u0442\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u0433\u043E\u0442\u043E\u0432\u044B\u0439 \u0441\u0447\u0451\u0442, \u0430 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u0451\u0442 \u0435\u0433\u043E \u0432 \u043D\u0430\u043B\u043E\u0433\u043E\u0432\u043E\u0439 \u0441\u0438\u0441\u0442\u0435\u043C\u0435.",
  unpaid: "\u0421\u0447\u0451\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u043E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u044B\u0445 \u0437\u0430\u043A\u0430\u0437\u043E\u0432.",
  amount: "\u0414\u043B\u044F \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E\u0433\u043E \u0437\u0430\u043A\u0430\u0437\u0430 \u0441\u0447\u0451\u0442 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
  deleted: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0437\u0430\u043A\u0430\u0437.",
  refund: "\u0414\u043B\u044F \u0437\u0430\u043A\u0430\u0437\u0430 \u0437\u0430\u043F\u0440\u043E\u0448\u0435\u043D \u0438\u043B\u0438 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D \u0432\u043E\u0437\u0432\u0440\u0430\u0442. \u041E\u0431\u0440\u0430\u0442\u0438\u0442\u0435\u0441\u044C \u0432 \u0431\u0443\u0445\u0433\u0430\u043B\u0442\u0435\u0440\u0438\u044E.",
  refundReview: "\u041F\u043E\u0441\u043B\u0435 \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0441\u0447\u0451\u0442\u0430 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F \u0441\u0442\u0430\u0442\u0443\u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430. \u0423\u0442\u043E\u0447\u043D\u0438\u0442\u0435 \u0432 \u0431\u0443\u0445\u0433\u0430\u043B\u0442\u0435\u0440\u0438\u0438 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u043A\u0443; \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B PDF \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D.",
  error: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443",
  saved: "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0430",
  all: "\u0412\u0441\u0435",
  history: "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u0437\u0430\u044F\u0432\u043A\u0438",
  received: "\u0414\u0430\u0442\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438",
  receipt: "\u041A\u0432\u0438\u0442\u0430\u043D\u0446\u0438\u044F \u0437\u0430\u043A\u0430\u0437\u0430",
  receiptDate: "\u0414\u0430\u0442\u0430 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438",
  receiptHint: "\u042D\u0442\u043E \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0437\u0430\u043A\u0430\u0437\u0430, \u0430 \u043D\u0435 \u043D\u0430\u043B\u043E\u0433\u043E\u0432\u044B\u0439 \u0441\u0447\u0451\u0442."
};
const ja = {
  title: "\u8ACB\u6C42\u66F8\u7533\u8ACB",
  requests: "\u8ACB\u6C42\u66F8\u7533\u8ACB",
  apply: "\u8ACB\u6C42\u66F8\u3092\u7533\u8ACB",
  submit: "\u7533\u8ACB\u3059\u308B",
  hint: "\u767A\u884C\u4E3B\u4F53\u3001\u66F8\u985E\u306E\u7A2E\u985E\u3001\u4EA4\u4ED8\u6642\u671F\u306F\u5B9F\u969B\u306E\u6CE8\u6587\u306B\u57FA\u3065\u304D\u7D4C\u7406\u304C\u78BA\u8A8D\u3057\u307E\u3059\u3002",
  business: "\u6CD5\u4EBA",
  personal: "\u500B\u4EBA",
  titleType: "\u5B9B\u540D\u306E\u7A2E\u985E",
  buyerTitle: "\u8ACB\u6C42\u66F8\u306E\u5B9B\u540D",
  taxId: "\u7A0E\u52D9\u756A\u53F7\uFF08\u8A72\u5F53\u3059\u308B\u5834\u5408\uFF09",
  email: "\u9023\u7D61\u5148\u30E1\u30FC\u30EB",
  note: "\u8ACB\u6C42\u66F8\u306E\u8981\u671B\uFF08\u4EFB\u610F\uFF09",
  requested: "\u5BE9\u67FB\u5F85\u3061",
  processing: "\u51E6\u7406\u4E2D",
  issued: "\u767A\u884C\u6E08\u307F",
  rejected: "\u5374\u4E0B",
  empty: "\u8ACB\u6C42\u66F8\u7533\u8ACB\u306F\u3042\u308A\u307E\u305B\u3093",
  refresh: "\u66F4\u65B0",
  download: "\u8ACB\u6C42\u66F8PDF\u3092\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9",
  issuer: "\u5B9F\u969B\u306E\u767A\u884C\u4E3B\u4F53",
  invoiceNumber: "\u8ACB\u6C42\u66F8\u756A\u53F7",
  pdf: "\u767A\u884C\u6E08\u307F\u8ACB\u6C42\u66F8PDF\uFF0810 MB\u4EE5\u5185\uFF09",
  process: "\u51E6\u7406\u3092\u958B\u59CB",
  issue: "\u8ACB\u6C42\u66F8\u3092\u4EA4\u4ED8",
  reject: "\u7533\u8ACB\u3092\u5374\u4E0B",
  rejectionReason: "\u5374\u4E0B\u7406\u7531\uFF08\u5FC5\u9808\uFF09",
  confirm: "\u767A\u884C\u4E3B\u4F53\u3001\u5B9B\u540D\u3001\u5B9F\u969B\u306E\u652F\u6255\u984D\u3001\u901A\u8CA8\u3001\u6DFB\u4ED8\u66F8\u985E\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002",
  reviewHint: "\u5B9F\u969B\u306E\u767A\u884C\u4E3B\u4F53\u3068\u5BFE\u5FDC\u66F8\u985E\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u767A\u884C\u6E08\u307F\u66F8\u985E\u306E\u4EA4\u4ED8\u306E\u307F\u884C\u3044\u3001\u7A0E\u52D9\u30B7\u30B9\u30C6\u30E0\u306B\u3088\u308B\u81EA\u52D5\u767A\u884C\u306F\u3057\u307E\u305B\u3093\u3002",
  unpaid: "\u652F\u6255\u6E08\u307F\u306E\u6CE8\u6587\u306E\u307F\u7533\u8ACB\u3067\u304D\u307E\u3059\u3002",
  amount: "\u7121\u6599\u6CE8\u6587\u306F\u8ACB\u6C42\u5BFE\u8C61\u984D\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
  deleted: "\u5148\u306B\u6CE8\u6587\u3092\u5FA9\u5143\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  refund: "\u8FD4\u91D1\u51E6\u7406\u4E2D\u307E\u305F\u306F\u8FD4\u91D1\u6E08\u307F\u3067\u3059\u3002\u7D4C\u7406\u306B\u304A\u554F\u3044\u5408\u308F\u305B\u304F\u3060\u3055\u3044\u3002",
  refundReview: "\u767A\u884C\u5F8C\u306B\u8FD4\u91D1\u72B6\u6CC1\u304C\u5909\u308F\u308A\u307E\u3057\u305F\u3002\u8A02\u6B63\u306B\u3064\u3044\u3066\u7D4C\u7406\u306B\u304A\u554F\u3044\u5408\u308F\u305B\u304F\u3060\u3055\u3044\u3002\u5143\u306EPDF\u306F\u4FDD\u5B58\u3055\u308C\u3066\u3044\u307E\u3059\u3002",
  error: "\u8ACB\u6C42\u66F8\u7533\u8ACB\u306E\u51E6\u7406\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
  saved: "\u7533\u8ACB\u3092\u66F4\u65B0\u3057\u307E\u3057\u305F",
  all: "\u3059\u3079\u3066",
  history: "\u7533\u8ACB\u5C65\u6B74",
  received: "\u4EA4\u4ED8\u65E5\u6642",
  receipt: "\u6CE8\u6587\u63A7\u3048",
  receiptDate: "\u53D6\u5F15\u65E5",
  receiptHint: "\u3053\u306E\u30DA\u30FC\u30B8\u306F\u6CE8\u6587\u306E\u63A7\u3048\u3067\u3042\u308A\u3001\u7A0E\u52D9\u4E0A\u306E\u8ACB\u6C42\u66F8\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"
};
const ko = {
  title: "\uC778\uBCF4\uC774\uC2A4 \uC2E0\uCCAD",
  requests: "\uC778\uBCF4\uC774\uC2A4 \uC2E0\uCCAD",
  apply: "\uC778\uBCF4\uC774\uC2A4 \uC2E0\uCCAD",
  submit: "\uC2E0\uCCAD \uC81C\uCD9C",
  hint: "\uBC1C\uD589 \uC8FC\uCCB4, \uBB38\uC11C \uC720\uD615 \uBC0F \uC804\uB2EC \uC2DC\uC810\uC740 \uC2E4\uC81C \uC8FC\uBB38\uC5D0 \uB530\uB77C \uD68C\uACC4 \uB2F4\uB2F9\uC790\uAC00 \uD655\uC778\uD569\uB2C8\uB2E4.",
  business: "\uAE30\uC5C5",
  personal: "\uAC1C\uC778",
  titleType: "\uC218\uC2E0\uC790 \uC720\uD615",
  buyerTitle: "\uC778\uBCF4\uC774\uC2A4 \uBA85\uC758",
  taxId: "\uB0A9\uC138 \uBC88\uD638(\uD574\uB2F9 \uC2DC)",
  email: "\uC5F0\uB77D \uC774\uBA54\uC77C",
  note: "\uC778\uBCF4\uC774\uC2A4 \uC694\uCCAD \uC0AC\uD56D(\uC120\uD0DD)",
  requested: "\uAC80\uD1A0 \uB300\uAE30",
  processing: "\uCC98\uB9AC \uC911",
  issued: "\uBC1C\uD589 \uC644\uB8CC",
  rejected: "\uBC18\uB824\uB428",
  empty: "\uC778\uBCF4\uC774\uC2A4 \uC2E0\uCCAD \uC5C6\uC74C",
  refresh: "\uC0C8\uB85C \uACE0\uCE68",
  download: "\uC778\uBCF4\uC774\uC2A4 PDF \uB2E4\uC6B4\uB85C\uB4DC",
  issuer: "\uC2E4\uC81C \uBC1C\uD589 \uC8FC\uCCB4",
  invoiceNumber: "\uC778\uBCF4\uC774\uC2A4 \uBC88\uD638",
  pdf: "\uBC1C\uD589\uB41C \uC778\uBCF4\uC774\uC2A4 PDF(\uCD5C\uB300 10 MB)",
  process: "\uCC98\uB9AC \uC2DC\uC791",
  issue: "\uC778\uBCF4\uC774\uC2A4 \uC804\uB2EC",
  reject: "\uC2E0\uCCAD \uBC18\uB824",
  rejectionReason: "\uBC18\uB824 \uC0AC\uC720(\uD544\uC218)",
  confirm: "\uBC1C\uD589 \uC8FC\uCCB4, \uBA85\uC758, \uC2E4\uACB0\uC81C \uAE08\uC561, \uD1B5\uD654 \uBC0F \uCCA8\uBD80 \uBB38\uC11C\uB97C \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4.",
  reviewHint: "\uC2E4\uC81C \uBC1C\uD589 \uC8FC\uCCB4\uC640 \uC9C0\uC6D0 \uBB38\uC11C\uB97C \uD655\uC778\uD558\uC138\uC694. \uBC1C\uD589\uB41C \uBB38\uC11C\uB97C \uC804\uB2EC\uD558\uBA70 \uC138\uBB34 \uC2DC\uC2A4\uD15C\uC5D0\uC11C \uC790\uB3D9 \uBC1C\uD589\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
  unpaid: "\uACB0\uC81C\uB41C \uC8FC\uBB38\uB9CC \uC2E0\uCCAD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.",
  amount: "\uBB34\uB8CC \uC8FC\uBB38\uC740 \uCCAD\uAD6C \uAE08\uC561\uC774 \uC5C6\uC2B5\uB2C8\uB2E4.",
  deleted: "\uBA3C\uC800 \uC8FC\uBB38\uC744 \uBCF5\uC6D0\uD558\uC138\uC694.",
  refund: "\uD658\uBD88 \uCC98\uB9AC \uC911\uC774\uAC70\uB098 \uD658\uBD88\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD68C\uACC4 \uB2F4\uB2F9\uC790\uC5D0\uAC8C \uBB38\uC758\uD558\uC138\uC694.",
  refundReview: "\uBC1C\uD589 \uD6C4 \uD658\uBD88 \uC0C1\uD0DC\uAC00 \uBCC0\uACBD\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uC815\uC815\uC740 \uD68C\uACC4 \uB2F4\uB2F9\uC790\uC5D0\uAC8C \uBB38\uC758\uD558\uC138\uC694. \uC6D0\uBCF8 PDF\uB294 \uC720\uC9C0\uB429\uB2C8\uB2E4.",
  error: "\uC778\uBCF4\uC774\uC2A4 \uC2E0\uCCAD \uCC98\uB9AC \uC2E4\uD328",
  saved: "\uC2E0\uCCAD\uC774 \uC5C5\uB370\uC774\uD2B8\uB418\uC5C8\uC2B5\uB2C8\uB2E4",
  all: "\uC804\uCCB4",
  history: "\uC2E0\uCCAD \uAE30\uB85D",
  received: "\uC804\uB2EC \uC2DC\uAC01",
  receipt: "\uC8FC\uBB38 \uC99D\uBE59",
  receiptDate: "\uAC70\uB798 \uC77C\uC790",
  receiptHint: "\uC774 \uD398\uC774\uC9C0\uB294 \uC8FC\uBB38 \uC99D\uBE59\uC774\uBA70 \uC138\uAE08\uACC4\uC0B0\uC11C\uB97C \uB300\uCCB4\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
};
function useInvoiceLabels() {
  const { locale } = useI18n$1();
  return computed(() => locale.value === "zh-HK" ? hk : locale.value.startsWith("zh") ? zh : locale.value.startsWith("ru") ? ru : locale.value.startsWith("ja") ? ja : locale.value.startsWith("ko") ? ko : en);
}
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "OrderInvoicePanel",
  __ssrInlineRender: true,
  props: {
    orderId: {},
    admin: { type: Boolean },
    canEdit: { type: Boolean, default: true }
  },
  emits: ["updated"],
  async setup(__props, { emit: __emit }) {
    var _a;
    let __temp, __restore;
    const props = __props;
    const emit = __emit;
    const labels = useInvoiceLabels();
    const { formatDateTime } = useFormatTime();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { user } = useUserSession();
    const toast = useToast();
    const busy = ref(false), rejectionNote = ref(""), issuerName = ref(""), invoiceNumber = ref(""), confirmed = ref(false);
    const pdf = shallowRef(null), fileInputKey = ref(0);
    const form = reactive({ titleType: "business", title: "", taxId: "", email: ((_a = user.value) == null ? void 0 : _a.email) || "", note: "" });
    const titleTypes = computed(() => [{ value: "business", label: labels.value.business }, { value: "personal", label: labels.value.personal }]);
    const url = computed(() => `/api/${props.admin ? "admin" : "users"}/orders/${encodeURIComponent(props.orderId)}/invoice`);
    const { data, error, status, refresh } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      url,
      "$3_Iva0veyv"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const state = computed(() => {
      var _a2;
      return (_a2 = data.value) == null ? void 0 : _a2.data;
    });
    const invoice = computed(() => {
      var _a2, _b;
      return ((_b = (_a2 = state.value) == null ? void 0 : _a2.invoice) == null ? void 0 : _b.orderId) === props.orderId ? state.value.invoice : null;
    });
    watch(invoice, (value) => {
      if (!value) return;
      Object.assign(form, { titleType: value.titleType, title: value.title, taxId: value.taxId, email: value.email, note: value.note });
    }, { immediate: true });
    function selectPdf(event) {
      var _a2;
      const target = event.target;
      const selected = target instanceof HTMLInputElement ? (_a2 = target.files) == null ? void 0 : _a2[0] : null;
      pdf.value = null;
      if (!selected) return;
      if (selected.size > INVOICE_MAX_FILE_BYTES || !selected.name.toLowerCase().endsWith(".pdf")) {
        toast.add({ title: labels.value.pdf, color: "error" });
        fileInputKey.value++;
        return;
      }
      pdf.value = selected;
    }
    async function mutate(body) {
      var _a2;
      if (busy.value) return;
      busy.value = true;
      const target = url.value;
      try {
        await $fetch(target, { method: "POST", body });
        pdf.value = null;
        confirmed.value = false;
        rejectionNote.value = "";
        fileInputKey.value++;
        await refresh();
        emit("updated");
        toast.add({ title: labels.value.saved, color: "success" });
      } catch (error2) {
        const failure = error2;
        toast.add({ title: labels.value.error, description: (_a2 = failure.data) == null ? void 0 : _a2.message, color: "error" });
        await refresh();
      } finally {
        busy.value = false;
      }
    }
    function review(action) {
      if (!invoice.value) return;
      return mutate(action === "reject" ? { action, revision: invoice.value.revision, note: rejectionNote.value.trim() } : { action, revision: invoice.value.revision });
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UButton = _sfc_main$X;
      const _component_UAlert = _sfc_main$z;
      const _component_UBadge = _sfc_main$R;
      const _component_UFormField = _sfc_main$F;
      const _component_USelect = _sfc_main$u;
      const _component_UInput = _sfc_main$D;
      const _component_UTextarea = _sfc_main$E;
      const _component_UCheckbox = _sfc_main$m;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "rounded-xl border border-gray-200 dark:border-white/10 p-5 space-y-4" }, _attrs))}><div class="flex items-center justify-between gap-3"><h3 class="font-semibold">${ssrInterpolate(unref(labels).title)}</h3>`);
      _push(ssrRenderComponent(_component_UButton, {
        size: "xs",
        color: "neutral",
        variant: "ghost",
        loading: unref(status) === "pending",
        disabled: unref(busy),
        onClick: ($event) => unref(refresh)()
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(labels).refresh)}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(labels).refresh), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(error)) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          title: unref(labels).error
        }, null, _parent));
      } else if (unref(state)) {
        _push(`<!--[-->`);
        if (unref(state).requiresRefundReview) {
          _push(ssrRenderComponent(_component_UAlert, {
            color: "warning",
            title: unref(labels).refundReview
          }, null, _parent));
        } else if (unref(state).blockedReason) {
          _push(`<p class="text-sm text-gray-500">${ssrInterpolate(unref(labels)[unref(state).blockedReason])}</p>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(invoice)) {
          _push(`<!--[--><div class="flex flex-wrap items-center gap-3 text-sm">`);
          _push(ssrRenderComponent(_component_UBadge, {
            color: unref(invoice).status === "issued" ? "success" : unref(invoice).status === "rejected" ? "error" : "warning"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels)[unref(invoice).status])}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels)[unref(invoice).status]), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<span>${ssrInterpolate(unref(formatCurrencyAmount)(unref(invoice).amount, unref(invoice).currency))}</span></div><dl class="grid gap-2 text-sm sm:grid-cols-2"><div><dt class="text-gray-500">${ssrInterpolate(unref(labels).buyerTitle)}</dt><dd class="break-words">${ssrInterpolate(unref(invoice).title)}</dd></div><div><dt class="text-gray-500">${ssrInterpolate(unref(labels).email)}</dt><dd class="break-all">${ssrInterpolate(unref(invoice).email)}</dd></div>`);
          if (unref(invoice).taxId) {
            _push(`<div><dt class="text-gray-500">${ssrInterpolate(unref(labels).taxId)}</dt><dd>${ssrInterpolate(unref(invoice).taxId)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(invoice).issuerName) {
            _push(`<div><dt class="text-gray-500">${ssrInterpolate(unref(labels).issuer)}</dt><dd>${ssrInterpolate(unref(invoice).issuerName)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(invoice).invoiceNumber) {
            _push(`<div><dt class="text-gray-500">${ssrInterpolate(unref(labels).invoiceNumber)}</dt><dd>${ssrInterpolate(unref(invoice).invoiceNumber)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(invoice).issuedAt) {
            _push(`<div><dt class="text-gray-500">${ssrInterpolate(unref(labels).received)}</dt><dd>${ssrInterpolate(unref(formatDateTime)(unref(invoice).issuedAt))}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</dl>`);
          if (unref(invoice).note) {
            _push(`<p class="text-sm whitespace-pre-wrap">${ssrInterpolate(unref(invoice).note)}</p>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(invoice).reviewNote) {
            _push(ssrRenderComponent(_component_UAlert, {
              color: "warning",
              title: unref(invoice).reviewNote
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          if (unref(invoice).canDownload) {
            _push(ssrRenderComponent(_component_UButton, {
              to: `${unref(url)}/file`,
              external: "",
              icon: "ph:download-simple"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(labels).download)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(labels).download), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          if (unref(invoice).history.length > 1) {
            _push(`<details class="text-sm"><summary class="cursor-pointer text-gray-500">${ssrInterpolate(unref(labels).history)}</summary><ul class="mt-2 space-y-2"><!--[-->`);
            ssrRenderList(unref(invoice).history, (event, index) => {
              _push(`<li>${ssrInterpolate(unref(formatDateTime)(event.at))} \xB7 ${ssrInterpolate(unref(labels)[event.status])}`);
              if (event.note) {
                _push(`<span> \xB7 ${ssrInterpolate(event.note)}</span>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</li>`);
            });
            _push(`<!--]--></ul></details>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (!__props.admin && unref(state).canApply) {
          _push(`<form class="grid gap-4 sm:grid-cols-2"><p class="text-sm text-gray-500 sm:col-span-2">${ssrInterpolate(unref(labels).hint)}</p>`);
          _push(ssrRenderComponent(_component_UFormField, {
            label: unref(labels).titleType
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_USelect, {
                  modelValue: unref(form).titleType,
                  "onUpdate:modelValue": ($event) => unref(form).titleType = $event,
                  items: unref(titleTypes),
                  class: "w-full",
                  disabled: unref(busy)
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(_component_USelect, {
                    modelValue: unref(form).titleType,
                    "onUpdate:modelValue": ($event) => unref(form).titleType = $event,
                    items: unref(titleTypes),
                    class: "w-full",
                    disabled: unref(busy)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "items", "disabled"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_UFormField, {
            label: unref(labels).buyerTitle,
            required: ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UInput, {
                  modelValue: unref(form).title,
                  "onUpdate:modelValue": ($event) => unref(form).title = $event,
                  maxlength: 200,
                  required: "",
                  class: "w-full",
                  disabled: unref(busy)
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(_component_UInput, {
                    modelValue: unref(form).title,
                    "onUpdate:modelValue": ($event) => unref(form).title = $event,
                    maxlength: 200,
                    required: "",
                    class: "w-full",
                    disabled: unref(busy)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_UFormField, {
            label: unref(labels).taxId
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UInput, {
                  modelValue: unref(form).taxId,
                  "onUpdate:modelValue": ($event) => unref(form).taxId = $event,
                  maxlength: 64,
                  class: "w-full",
                  disabled: unref(busy)
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(_component_UInput, {
                    modelValue: unref(form).taxId,
                    "onUpdate:modelValue": ($event) => unref(form).taxId = $event,
                    maxlength: 64,
                    class: "w-full",
                    disabled: unref(busy)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_UFormField, {
            label: unref(labels).email,
            required: ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UInput, {
                  modelValue: unref(form).email,
                  "onUpdate:modelValue": ($event) => unref(form).email = $event,
                  type: "email",
                  maxlength: 254,
                  required: "",
                  class: "w-full",
                  disabled: unref(busy)
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(_component_UInput, {
                    modelValue: unref(form).email,
                    "onUpdate:modelValue": ($event) => unref(form).email = $event,
                    type: "email",
                    maxlength: 254,
                    required: "",
                    class: "w-full",
                    disabled: unref(busy)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_component_UFormField, {
            label: unref(labels).note,
            class: "sm:col-span-2"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_UTextarea, {
                  modelValue: unref(form).note,
                  "onUpdate:modelValue": ($event) => unref(form).note = $event,
                  maxlength: 1e3,
                  class: "w-full",
                  disabled: unref(busy)
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(_component_UTextarea, {
                    modelValue: unref(form).note,
                    "onUpdate:modelValue": ($event) => unref(form).note = $event,
                    maxlength: 1e3,
                    class: "w-full",
                    disabled: unref(busy)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<div class="sm:col-span-2">`);
          _push(ssrRenderComponent(_component_UButton, {
            type: "submit",
            loading: unref(busy),
            disabled: !unref(form).title.trim() || !unref(form).email.trim()
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels).submit)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels).submit), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></form>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.admin && __props.canEdit && unref(invoice) && ["requested", "processing"].includes(unref(invoice).status)) {
          _push(`<!--[--><p class="text-sm text-gray-500">${ssrInterpolate(unref(labels).reviewHint)}</p>`);
          if (unref(invoice).status === "requested" && !unref(state).blockedReason) {
            _push(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              loading: unref(busy),
              onClick: ($event) => review("process")
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(labels).process)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(labels).process), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
          } else {
            _push(`<!---->`);
          }
          if (!unref(state).blockedReason) {
            _push(`<form class="grid gap-4 sm:grid-cols-2">`);
            _push(ssrRenderComponent(_component_UFormField, {
              label: unref(labels).issuer,
              required: ""
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(issuerName),
                    "onUpdate:modelValue": ($event) => isRef(issuerName) ? issuerName.value = $event : null,
                    maxlength: 200,
                    required: "",
                    class: "w-full",
                    disabled: unref(busy)
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: unref(issuerName),
                      "onUpdate:modelValue": ($event) => isRef(issuerName) ? issuerName.value = $event : null,
                      maxlength: 200,
                      required: "",
                      class: "w-full",
                      disabled: unref(busy)
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(ssrRenderComponent(_component_UFormField, {
              label: unref(labels).invoiceNumber,
              required: ""
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UInput, {
                    modelValue: unref(invoiceNumber),
                    "onUpdate:modelValue": ($event) => isRef(invoiceNumber) ? invoiceNumber.value = $event : null,
                    maxlength: 100,
                    required: "",
                    class: "w-full",
                    disabled: unref(busy)
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    createVNode(_component_UInput, {
                      modelValue: unref(invoiceNumber),
                      "onUpdate:modelValue": ($event) => isRef(invoiceNumber) ? invoiceNumber.value = $event : null,
                      maxlength: 100,
                      required: "",
                      class: "w-full",
                      disabled: unref(busy)
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"])
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(ssrRenderComponent(_component_UFormField, {
              label: unref(labels).pdf,
              required: "",
              class: "sm:col-span-2"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_UInput, {
                    key: unref(fileInputKey),
                    type: "file",
                    accept: "application/pdf,.pdf",
                    required: "",
                    class: "w-full",
                    disabled: unref(busy),
                    onChange: selectPdf
                  }, null, _parent2, _scopeId));
                } else {
                  return [
                    (openBlock(), createBlock(_component_UInput, {
                      key: unref(fileInputKey),
                      type: "file",
                      accept: "application/pdf,.pdf",
                      required: "",
                      class: "w-full",
                      disabled: unref(busy),
                      onChange: selectPdf
                    }, null, 8, ["disabled"]))
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(ssrRenderComponent(_component_UCheckbox, {
              modelValue: unref(confirmed),
              "onUpdate:modelValue": ($event) => isRef(confirmed) ? confirmed.value = $event : null,
              label: unref(labels).confirm,
              class: "sm:col-span-2",
              disabled: unref(busy)
            }, null, _parent));
            _push(`<div class="sm:col-span-2">`);
            _push(ssrRenderComponent(_component_UButton, {
              type: "submit",
              loading: unref(busy),
              disabled: !unref(confirmed) || !unref(pdf) || !unref(issuerName).trim() || !unref(invoiceNumber).trim()
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(unref(labels).issue)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(unref(labels).issue), 1)
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(`</div></form>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="flex flex-col gap-2 border-t border-gray-200 dark:border-white/10 pt-4">`);
          _push(ssrRenderComponent(_component_UTextarea, {
            modelValue: unref(rejectionNote),
            "onUpdate:modelValue": ($event) => isRef(rejectionNote) ? rejectionNote.value = $event : null,
            placeholder: unref(labels).rejectionReason,
            maxlength: 1e3,
            disabled: unref(busy)
          }, null, _parent));
          _push(`<div>`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "error",
            variant: "soft",
            loading: unref(busy),
            disabled: !unref(rejectionNote).trim(),
            onClick: ($event) => review("reject")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(labels).reject)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(labels).reject), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></div><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/OrderInvoicePanel.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const OrderInvoicePanel = Object.assign(_sfc_main$3, { __name: "OrderInvoicePanel" });
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "InvoiceRequestsPanel",
  __ssrInlineRender: true,
  props: {
    active: { type: Boolean },
    canEdit: { type: Boolean }
  },
  emits: ["refresh", "updated"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const labels = useInvoiceLabels();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const filter = ref("requested");
    const { page, pageSize: pageSize2, clampPage } = usePagination(10);
    const filters = computed(() => [{ value: "all", label: labels.value.all }, ...INVOICE_STATUSES.map((value) => ({ value, label: labels.value[value] }))]);
    const { data, error, status, refresh } = useLazyFetch(
      "/api/admin/orders/invoices",
      {
        query: computed(() => ({ page: page.value, pageSize: pageSize2.value, status: filter.value === "all" ? void 0 : filter.value }))
      },
      "$E1GDvCpuvR"
      /* nuxt-injected */
    );
    watch(filter, () => {
      page.value = 1;
    }, { flush: "sync" });
    watch(data, (list) => {
      if (!list) return;
      if (list.total === 0) page.value = 1;
      else clampPage(list.total, list.data.length);
    });
    watch(() => props.active, (active) => {
      if (active) void refresh();
    });
    function refreshRequests() {
      void refresh();
      emit("refresh");
    }
    function onUpdated() {
      void refresh();
      emit("updated");
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_USelect = _sfc_main$u;
      const _component_UButton = _sfc_main$X;
      const _component_UAlert = _sfc_main$z;
      const _component_UPagination = _sfc_main$w;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "min-h-0 flex-1 overflow-y-auto rounded-xl border border-gray-200 dark:border-gray-800 p-4" }, _attrs))}><div class="space-y-3"${ssrRenderAttr("aria-busy", unref(status) === "pending")}><div class="flex flex-wrap gap-3 items-center">`);
      _push(ssrRenderComponent(_component_USelect, {
        modelValue: unref(filter),
        "onUpdate:modelValue": ($event) => isRef(filter) ? filter.value = $event : null,
        items: unref(filters),
        "aria-label": _ctx.$t("admin.common.status"),
        class: "w-48"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        size: "sm",
        color: "neutral",
        loading: unref(status) === "pending",
        onClick: refreshRequests
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(labels).refresh)}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(labels).refresh), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(error)) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          title: unref(labels).error
        }, null, _parent));
      } else if (unref(status) === "success" && !((_a = unref(data)) == null ? void 0 : _a.data.length)) {
        _push(`<p class="text-sm text-gray-500">${ssrInterpolate(unref(labels).empty)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList((_b = unref(data)) == null ? void 0 : _b.data, (row) => {
        _push(`<details class="border border-gray-200 dark:border-gray-800 rounded-lg p-3"><summary class="cursor-pointer text-sm break-words">${ssrInterpolate(row.title)} \xB7 ${ssrInterpolate(unref(formatCurrencyAmount)(row.amount, row.currency))} \xB7 ${ssrInterpolate(unref(labels)[row.status])} \xB7 ${ssrInterpolate(row.orderId)}</summary>`);
        _push(ssrRenderComponent(OrderInvoicePanel, {
          key: row.orderId,
          class: "mt-3",
          "order-id": row.orderId,
          admin: "",
          "can-edit": __props.canEdit,
          onUpdated
        }, null, _parent));
        _push(`</details>`);
      });
      _push(`<!--]-->`);
      if (unref(data) && unref(data).total > unref(pageSize2)) {
        _push(ssrRenderComponent(_component_UPagination, {
          page: unref(page),
          "onUpdate:page": ($event) => isRef(page) ? page.value = $event : null,
          total: unref(data).total,
          "items-per-page": unref(pageSize2)
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/InvoiceRequestsPanel.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const AdminInvoiceRequestsPanel = Object.assign(_sfc_main$2, { __name: "AdminInvoiceRequestsPanel" });
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "RefundRequestsPanel",
  __ssrInlineRender: true,
  props: {
    active: { type: Boolean },
    canEdit: { type: Boolean }
  },
  emits: ["refresh", "updated"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const labels = useRefundLabels();
    const filter = ref("attention");
    const { page, pageSize: pageSize2, clampPage } = usePagination(10);
    const filters = computed(() => [
      { value: "attention", label: labels.value.attention },
      { value: "all", label: labels.value.all },
      ...["requested", "processing", "unknown", "failed", "succeeded", "rejected"].map((value) => ({ value, label: labels.value[value] }))
    ]);
    const { data, error, status, refresh } = useLazyFetch(
      "/api/admin/orders/refunds",
      {
        query: computed(() => ({ page: page.value, pageSize: pageSize2.value, status: filter.value === "all" ? void 0 : filter.value }))
      },
      "$tOPUOJF5Ye"
      /* nuxt-injected */
    );
    const rows = computed(() => {
      var _a, _b;
      return (_b = (_a = data.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    watch(filter, () => {
      page.value = 1;
    }, { flush: "sync" });
    watch(data, (list) => {
      if (!list) return;
      if (list.total === 0) page.value = 1;
      else clampPage(list.total, list.data.length);
    });
    watch(() => props.active, (active) => {
      if (active) void refresh();
    });
    function refreshRequests() {
      void refresh();
      emit("refresh");
    }
    function onUpdated() {
      void refresh();
      emit("updated");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_USelect = _sfc_main$u;
      const _component_UButton = _sfc_main$X;
      const _component_UAlert = _sfc_main$z;
      const _component_UBadge = _sfc_main$R;
      const _component_OrderRefundPanel = __nuxt_component_10;
      const _component_UPagination = _sfc_main$w;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "min-h-0 flex-1 overflow-y-auto rounded-xl border border-gray-200 dark:border-gray-800 p-4" }, _attrs))}><div class="space-y-3"${ssrRenderAttr("aria-busy", unref(status) === "pending")}><div class="flex flex-wrap gap-3 items-center">`);
      _push(ssrRenderComponent(_component_USelect, {
        modelValue: unref(filter),
        "onUpdate:modelValue": ($event) => isRef(filter) ? filter.value = $event : null,
        items: unref(filters),
        "aria-label": _ctx.$t("admin.common.status"),
        class: "w-64 max-w-full"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        size: "sm",
        color: "neutral",
        loading: unref(status) === "pending",
        onClick: refreshRequests
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(labels).refresh)}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(labels).refresh), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(error)) {
        _push(ssrRenderComponent(_component_UAlert, {
          color: "error",
          title: unref(labels).error
        }, null, _parent));
      } else if (unref(status) === "success" && !unref(rows).length) {
        _push(`<p class="text-sm text-gray-500">${ssrInterpolate(unref(labels).empty)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<!--[-->`);
      ssrRenderList(unref(rows), (row) => {
        _push(`<details class="border border-gray-200 dark:border-gray-800 rounded-lg p-3"><summary class="cursor-pointer text-sm break-words flex flex-wrap items-center gap-2"><span class="font-mono">${ssrInterpolate(row.orderId)}</span><span>\xB7 ${ssrInterpolate(row.amount)} ${ssrInterpolate(row.currency)}</span>`);
        _push(ssrRenderComponent(_component_UBadge, {
          color: unref(refundStatusColor)(row),
          size: "xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(labels)[row.status])}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(labels)[row.status]), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        if (row.status === "succeeded" && !unref(isRefundEffectsComplete)(row)) {
          _push(`<span class="text-xs text-amber-600 dark:text-amber-400">${ssrInterpolate(unref(labels).followup)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</summary>`);
        _push(ssrRenderComponent(_component_OrderRefundPanel, {
          "order-id": row.orderId,
          admin: "",
          "can-edit": __props.canEdit,
          onUpdated
        }, null, _parent));
        _push(`</details>`);
      });
      _push(`<!--]-->`);
      if (unref(data) && unref(data).total > unref(pageSize2)) {
        _push(ssrRenderComponent(_component_UPagination, {
          page: unref(page),
          "onUpdate:page": ($event) => isRef(page) ? page.value = $event : null,
          total: unref(data).total,
          "items-per-page": unref(pageSize2)
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/RefundRequestsPanel.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const AdminRefundRequestsPanel = Object.assign(_sfc_main$1, { __name: "AdminRefundRequestsPanel" });
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "orders",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { t, te } = useI18n$1();
    const { formatDateTime } = useFormatTime();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { buildImageProxyUrl } = useImageProxy();
    const route = useRoute();
    const router = useRouter();
    const toast = useToast();
    const { confirm } = useConfirm();
    const requestUrl = useRequestURL();
    const { hasPerm: hasAdminPerm } = useAdminPermissions();
    function resolveTab(tab) {
      return tab === "topups" || tab === "refunds" || tab === "invoices" ? tab : "orders";
    }
    const activeTab = computed(() => resolveTab(route.query.tab));
    const switchTab = (value) => {
      const tab = resolveTab(value);
      if (tab === activeTab.value) return;
      void router.replace({ query: { ...route.query, tab: tab === "orders" ? void 0 : tab } });
    };
    const refundLabels = useRefundLabels();
    const invoiceLabels = useInvoiceLabels();
    const refundAttentionQuery = { status: "attention", page: 1, pageSize: 1 };
    const reviewQuery = { status: "requested", page: 1, pageSize: 1 };
    const { data: refundReview, refresh: refreshRefundCount } = useLazyFetch(
      "/api/admin/orders/refunds",
      {
        query: refundAttentionQuery,
        pick: ["total"]
      },
      "$7Vcticpudm"
      /* nuxt-injected */
    );
    const { data: invoiceReview, refresh: refreshInvoiceCount } = useLazyFetch(
      "/api/admin/orders/invoices",
      {
        query: reviewQuery,
        pick: ["total"]
      },
      "$n9sYiDbeS_"
      /* nuxt-injected */
    );
    function reviewBadge(total) {
      return total && total > 0 ? { label: total, color: "warning", variant: "subtle", size: "xs" } : void 0;
    }
    const tabs = computed(() => {
      var _a, _b;
      return [
        { value: "orders", slot: "orders", label: t("admin.orders.tab_orders"), icon: "ph:shopping-cart-bold" },
        { value: "topups", slot: "topups", label: t("admin.topups.title"), icon: "ph:wallet-bold" },
        { value: "refunds", slot: "refunds", label: refundLabels.value.requests, icon: "ph:arrow-counter-clockwise-bold", badge: reviewBadge((_a = refundReview.value) == null ? void 0 : _a.total) },
        { value: "invoices", slot: "invoices", label: invoiceLabels.value.requests, icon: "ph:receipt-bold", badge: reviewBadge((_b = invoiceReview.value) == null ? void 0 : _b.total) }
      ];
    });
    const visitedRequestTabs = reactive(/* @__PURE__ */ new Set());
    watch(activeTab, (tab, previous) => {
      if (tab !== "refunds" && tab !== "invoices") return;
      visitedRequestTabs.add(tab);
      if (!previous) return;
      void (tab === "refunds" ? refreshRefundCount() : refreshInvoiceCount());
    }, { immediate: true });
    const columns = computed(() => [
      { accessorKey: "id", header: t("admin.orders.id") },
      { accessorKey: "productName", header: t("admin.dashboard.product") },
      { accessorKey: "user", header: t("admin.orders.user") },
      {
        accessorKey: "actions",
        header: t("admin.common.actions"),
        meta: {
          class: {
            th: "text-right sticky right-0 z-30 bg-white/95 backdrop-blur-md dark:bg-[#121214]/95 before:absolute before:inset-y-0 before:-left-4 before:w-4 before:bg-gradient-to-r before:from-transparent before:to-white dark:before:from-transparent dark:before:to-[#121214]",
            td: "text-right font-medium sticky right-0 bg-white dark:bg-[#121214] z-10 before:absolute before:inset-y-0 before:-left-4 before:w-4 before:bg-gradient-to-r before:from-transparent before:to-white dark:before:from-transparent dark:before:to-[#121214]"
          }
        }
      }
    ]);
    const { page, pageSize: pageCount, onPageChange } = usePagination(15);
    const activePayStatus = ref("all");
    const activeFulfillmentStatus = ref("all");
    const searchInput = ref("");
    const searchKeyword = ref("");
    let searchDebounceTimer = null;
    watch(searchInput, (val) => {
      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        searchKeyword.value = (val || "").trim();
        page.value = 1;
      }, 350);
    });
    const isFiltered = computed(() => activePayStatus.value !== "all" || activeFulfillmentStatus.value !== "all" || !!searchKeyword.value);
    const selectPayStatus = (val) => {
      activePayStatus.value = val;
      page.value = 1;
    };
    const resetFilters = () => {
      activePayStatus.value = "all";
      activeFulfillmentStatus.value = "all";
      searchInput.value = "";
      searchKeyword.value = "";
      page.value = 1;
    };
    const {
      data: ordersData,
      pending,
      refresh
    } = ([__temp, __restore] = withAsyncContext(() => useFetch(
      "/api/admin/orders",
      {
        query: computed(() => ({
          page: page.value,
          pageSize: pageCount.value,
          payStatus: activePayStatus.value !== "all" ? activePayStatus.value : void 0,
          status: activeFulfillmentStatus.value !== "all" ? activeFulfillmentStatus.value : void 0,
          search: searchKeyword.value || void 0
        })),
        watch: [page, activePayStatus, activeFulfillmentStatus, searchKeyword],
        onResponseError({ response }) {
          if (response.status === 401) {
            useRouter().push("/admin/login");
          }
        }
      },
      "$F_PyxVfS_B"
      /* nuxt-injected */
    )), __temp = await __temp, __restore(), __temp);
    const orders = computed(() => {
      var _a;
      return ((_a = ordersData.value) == null ? void 0 : _a.data) || [];
    });
    function onRequestUpdated(tab) {
      void refresh();
      void (tab === "refunds" ? refreshRefundCount() : refreshInvoiceCount());
    }
    const totalItems = computed(() => {
      var _a;
      return ((_a = ordersData.value) == null ? void 0 : _a.total) || 0;
    });
    const stats = computed(() => {
      var _a;
      return ((_a = ordersData.value) == null ? void 0 : _a.stats) || { total: 0, paid: 0, pending: 0, failed: 0, refunded: 0, deleted: 0 };
    });
    const frontendOrigin = computed(() => requestUrl.origin.replace(/\/$/, ""));
    const payStatusPills = computed(() => [
      { value: "all", label: t("admin.orders.all"), count: stats.value.total, dotColor: "" },
      { value: "paid", label: t("admin.orders.pay_status_paid"), count: stats.value.paid, dotColor: "bg-emerald-500" },
      { value: "pending", label: t("admin.orders.pay_status_pending"), count: stats.value.pending, dotColor: "bg-amber-500" },
      { value: "failed", label: t("admin.orders.pay_status_failed"), count: stats.value.failed, dotColor: "bg-red-500" },
      { value: "refunded", label: t("admin.orders.pay_status_refunded"), count: stats.value.refunded, dotColor: "bg-purple-500" }
    ]);
    const fulfillmentFilterOptions = computed(() => [
      { value: "all", label: t("admin.orders.all_fulfillment") },
      { value: "processing", label: t("admin.orders.status_processing") },
      { value: "active", label: t("admin.orders.status_active") },
      { value: "delivered", label: t("admin.orders.status_delivered") },
      { value: "completed", label: t("admin.orders.status_completed") },
      { value: "failed", label: t("admin.orders.status_failed") },
      { value: "none", label: t("admin.orders.status_none") }
    ]);
    const isModalOpen = ref(false);
    const isManualOrderOpen = ref(false);
    const selectedOrder = ref(null);
    const isSaving = ref(false);
    const isReconciling = ref(false);
    const isFulfilling = ref(false);
    const isActionWorking = ref(false);
    const actionLoadingId = ref(null);
    const reconcileLoadingId = ref(null);
    const getPayStatusLabel = (payStatus) => {
      const status = payStatus || "pending";
      const key = `admin.orders.pay_status_${status}`;
      return te(key) ? t(key) : status;
    };
    const getStatusLabel = (status) => {
      const s = status || "none";
      const key = `admin.orders.status_${s}`;
      return te(key) ? t(key) : s;
    };
    const orderStatusValues = ["none", "processing", "active", "delivered", "completed", "failed", "expired"];
    const orderStatusOptions = computed(() => orderStatusValues.map((value) => ({ value, label: getStatusLabel(value) })));
    const payStatusValues = ["pending", "paid", "refunded", "cancelled", "failed"];
    const payStatusOptions = computed(() => payStatusValues.filter((value) => {
      var _a, _b;
      return value === ((_a = selectedOrder.value) == null ? void 0 : _a.payStatus) || value !== "refunded" && !["paid", "refunded"].includes((_b = selectedOrder.value) == null ? void 0 : _b.payStatus);
    }).map((value) => ({ value, label: getPayStatusLabel(value) })));
    const editStatus = ref("none");
    const editPayStatus = ref("pending");
    const editDeliveryInfo = ref("");
    const isMetaExpanded = ref(false);
    const formatMetaData = (metaData) => {
      if (!metaData) return "";
      try {
        const obj = typeof metaData === "string" ? JSON.parse(metaData) : metaData;
        return JSON.stringify(obj, null, 2);
      } catch (e) {
        return String(metaData);
      }
    };
    const getOrderQuantity = (order) => {
      if (!order) return 1;
      let meta = order.metaData;
      if (typeof meta === "string") {
        try {
          meta = JSON.parse(meta);
        } catch {
          meta = {};
        }
      }
      return (meta == null ? void 0 : meta.order_quantity) || 1;
    };
    const handleManualOrderSuccess = async () => {
      await refresh();
    };
    const normalizeStatus = (status) => {
      return status && orderStatusValues.includes(status) ? status : "none";
    };
    const normalizePayStatus = (payStatus) => {
      return payStatus && payStatusValues.includes(payStatus) ? payStatus : "pending";
    };
    const viewDetails = (order) => {
      selectedOrder.value = { ...order };
      editStatus.value = normalizeStatus(order.status);
      editPayStatus.value = normalizePayStatus(order.payStatus);
      editDeliveryInfo.value = order.deliveryInfo || "";
      isMetaExpanded.value = false;
      isModalOpen.value = true;
      void fetchFullOrderDetail(order.id);
    };
    const fetchFullOrderDetail = async (id) => {
      var _a;
      try {
        const res = await $fetch(`/api/admin/orders/${id}`);
        if ((res == null ? void 0 : res.data) && ((_a = selectedOrder.value) == null ? void 0 : _a.id) === id) {
          selectedOrder.value = { ...res.data };
          editStatus.value = normalizeStatus(res.data.status);
          editPayStatus.value = normalizePayStatus(res.data.payStatus);
          editDeliveryInfo.value = res.data.deliveryInfo || "";
        }
      } catch {
      }
    };
    const putOrder = (orderId, payload) => $fetch(`/api/admin/orders/${orderId}`, {
      method: "PUT",
      body: payload
    });
    const saveOrderForm = async () => {
      var _a, _b, _c;
      if (!selectedOrder.value) return;
      const order = selectedOrder.value;
      isSaving.value = true;
      try {
        const payload = {
          status: editStatus.value,
          payStatus: editPayStatus.value,
          deliveryInfo: editDeliveryInfo.value
        };
        try {
          await putOrder(order.id, payload);
        } catch (e) {
          if (((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.data) == null ? void 0 : _b.code) !== "SUBSCRIPTION_REFUND_IMPACT") throw e;
          if (!await confirm({ title: t("admin.common.warning"), description: e.data.message })) return;
          await putOrder(order.id, { ...payload, confirmSubscriptionImpact: true });
        }
        toast.add({
          title: t("admin.orders.toast.success"),
          description: t("admin.orders.toast.order_updated"),
          color: "success"
        });
        await refresh();
        await fetchFullOrderDetail(order.id);
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_c = e.data) == null ? void 0 : _c.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        isSaving.value = false;
      }
    };
    const trashOrder = async (order) => {
      var _a, _b;
      const isPaid = order.payStatus === "paid";
      const confirmed = await confirm({
        title: t("admin.orders.actions.confirm_trash_title"),
        description: isPaid ? t("admin.orders.actions.confirm_trash_paid_desc", { id: order.id }) : t("admin.orders.actions.confirm_trash_desc", { id: order.id }),
        confirmColor: isPaid ? "warning" : "error"
      });
      if (!confirmed) return;
      actionLoadingId.value = order.id;
      isActionWorking.value = true;
      try {
        await $fetch(`/api/admin/orders/${order.id}`, { method: "DELETE" });
        toast.add({
          title: t("admin.orders.toast.success"),
          description: t("admin.orders.toast.trashed"),
          color: "success"
        });
        await refresh();
        if (((_a = selectedOrder.value) == null ? void 0 : _a.id) === order.id) {
          isModalOpen.value = false;
        }
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_b = e.data) == null ? void 0 : _b.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        actionLoadingId.value = null;
        isActionWorking.value = false;
      }
    };
    const restoreOrder = async (order) => {
      var _a, _b;
      const confirmed = await confirm({
        title: t("admin.orders.actions.confirm_restore_title"),
        description: t("admin.orders.actions.confirm_restore_desc", { id: order.id }),
        confirmColor: "primary"
      });
      if (!confirmed) return;
      actionLoadingId.value = order.id;
      isActionWorking.value = true;
      try {
        await $fetch(`/api/admin/orders/${order.id}/restore`, { method: "POST" });
        toast.add({
          title: t("admin.orders.toast.success"),
          description: t("admin.orders.toast.restored"),
          color: "success"
        });
        await refresh();
        if (((_a = selectedOrder.value) == null ? void 0 : _a.id) === order.id) {
          await fetchFullOrderDetail(order.id);
        }
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_b = e.data) == null ? void 0 : _b.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        actionLoadingId.value = null;
        isActionWorking.value = false;
      }
    };
    const hardDeleteOrder = async (order) => {
      var _a, _b;
      if (order.payStatus === "paid") {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: "\u5DF2\u652F\u4ED8\u8BA2\u5355\u6D89\u53CA\u8D22\u52A1\u4E0E\u6D41\u6C34\u5BF9\u8D26\uFF0C\u7981\u6B62\u7269\u7406\u5220\u9664",
          color: "error"
        });
        return;
      }
      const confirmed = await confirm({
        title: t("admin.orders.actions.confirm_hard_delete_title"),
        description: t("admin.orders.actions.confirm_hard_delete_desc", { id: order.id }),
        confirmColor: "error"
      });
      if (!confirmed) return;
      actionLoadingId.value = order.id;
      isActionWorking.value = true;
      try {
        await $fetch(`/api/admin/orders/${order.id}?hard=true`, { method: "DELETE" });
        toast.add({
          title: t("admin.orders.toast.success"),
          description: t("admin.orders.toast.hard_deleted"),
          color: "success"
        });
        await refresh();
        if (((_a = selectedOrder.value) == null ? void 0 : _a.id) === order.id) {
          isModalOpen.value = false;
        }
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_b = e.data) == null ? void 0 : _b.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        actionLoadingId.value = null;
        isActionWorking.value = false;
      }
    };
    const reconcileOrder = async (order) => {
      var _a, _b;
      reconcileLoadingId.value = order.id;
      isReconciling.value = true;
      try {
        const res = await $fetch(`/api/admin/orders/${order.id}/reconcile`, { method: "POST" });
        toast.add({
          title: (res == null ? void 0 : res.code) === 0 ? t("admin.orders.toast.success") : t("admin.orders.toast.error"),
          description: (res == null ? void 0 : res.message) || t("admin.orders.toast.reconciled"),
          color: (res == null ? void 0 : res.code) === 0 ? "success" : "warning"
        });
        await refresh();
        if (((_a = selectedOrder.value) == null ? void 0 : _a.id) === order.id) {
          await fetchFullOrderDetail(order.id);
        }
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_b = e.data) == null ? void 0 : _b.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        reconcileLoadingId.value = null;
        isReconciling.value = false;
      }
    };
    const fulfillOrderAction = async (order) => {
      var _a, _b;
      isFulfilling.value = true;
      try {
        const res = await $fetch(`/api/admin/orders/${order.id}/fulfill`, { method: "POST" });
        toast.add({
          title: t("admin.orders.toast.success"),
          description: (res == null ? void 0 : res.message) || t("admin.orders.toast.fulfilled"),
          color: "success"
        });
        await refresh();
        if (((_a = selectedOrder.value) == null ? void 0 : _a.id) === order.id) {
          await fetchFullOrderDetail(order.id);
        }
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_b = e.data) == null ? void 0 : _b.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        isFulfilling.value = false;
      }
    };
    const markOrderPaid = async (order) => {
      var _a, _b;
      const confirmed = await confirm({
        title: t("admin.orders.actions.confirm_mark_paid_title"),
        description: t("admin.orders.actions.confirm_mark_paid_desc"),
        confirmColor: "success"
      });
      if (!confirmed) return;
      isActionWorking.value = true;
      try {
        await putOrder(order.id, { payStatus: "paid" });
        toast.add({
          title: t("admin.orders.toast.success"),
          description: t("admin.orders.toast.order_updated"),
          color: "success"
        });
        await refresh();
        if (((_a = selectedOrder.value) == null ? void 0 : _a.id) === order.id) {
          await fetchFullOrderDetail(order.id);
        }
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_b = e.data) == null ? void 0 : _b.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        isActionWorking.value = false;
      }
    };
    const cancelOrder = async (order) => {
      var _a, _b;
      const confirmed = await confirm({
        title: t("admin.orders.actions.confirm_cancel_title"),
        description: t("admin.orders.actions.confirm_cancel_desc"),
        confirmColor: "neutral"
      });
      if (!confirmed) return;
      isActionWorking.value = true;
      try {
        await putOrder(order.id, { payStatus: "cancelled" });
        toast.add({
          title: t("admin.orders.toast.success"),
          description: t("admin.orders.toast.order_updated"),
          color: "success"
        });
        await refresh();
        if (((_a = selectedOrder.value) == null ? void 0 : _a.id) === order.id) {
          await fetchFullOrderDetail(order.id);
        }
      } catch (e) {
        toast.add({
          title: t("admin.orders.toast.error"),
          description: ((_b = e.data) == null ? void 0 : _b.message) || t("admin.orders.toast.update_failed"),
          color: "error"
        });
      } finally {
        isActionWorking.value = false;
      }
    };
    const paginatedOrders = computed(() => {
      return orders.value;
    });
    const getPayStatusColor = (payStatus) => {
      switch (payStatus) {
        case "pending":
          return "warning";
        case "paid":
          return "success";
        case "failed":
        case "deleted":
        case "expired":
          return "error";
        case "refunded":
        case "cancelled":
        case "closed":
          return "info";
        default:
          return "neutral";
      }
    };
    const getStatusColor = (status) => {
      switch (status) {
        case "processing":
        case "active":
          return "warning";
        case "delivered":
        case "completed":
          return "success";
        case "expired":
        case "failed":
        case "deleted":
          return "error";
        case "cancelled":
          return "info";
        default:
          return "neutral";
      }
    };
    const copyVisitorId = (id) => {
      if (!id) return;
      (void 0).clipboard.writeText(id);
      toast.add({
        title: t("admin.orders.toast.copied"),
        description: t("admin.orders.toast.visitor_id_copied"),
        color: "success"
      });
    };
    const copyToClipboard = (text, label) => {
      if (!text) return;
      (void 0).clipboard.writeText(text);
      toast.add({
        title: t("admin.orders.toast.copied"),
        description: t("admin.orders.toast.copied_to_clipboard", { label }),
        color: "success"
      });
    };
    const getFrontendPaymentPath = (orderId) => `/payment/${orderId || ""}`;
    const getFrontendPaymentUrl = (orderId) => `${frontendOrigin.value}${getFrontendPaymentPath(orderId)}`;
    const copyFrontendPaymentUrl = (orderId) => {
      if (!orderId) return;
      (void 0).clipboard.writeText(getFrontendPaymentUrl(orderId));
      toast.add({
        title: t("admin.orders.toast.copied"),
        description: t("admin.orders.toast.payment_link_copied"),
        color: "success"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UBadge = _sfc_main$R;
      const _component_UButton = _sfc_main$X;
      const _component_UTabs = _sfc_main$8;
      const _component_UIcon = _sfc_main$10;
      const _component_USelect = _sfc_main$u;
      const _component_UInput = _sfc_main$D;
      const _component_UTable = _sfc_main$s;
      const _component_NuxtLink = __nuxt_component_3$3;
      const _component_UPagination = _sfc_main$w;
      const _component_FullScreenModal = __nuxt_component_6;
      const _component_OrderRefundPanel = __nuxt_component_10;
      const _component_UFormField = _sfc_main$F;
      const _component_UTextarea = _sfc_main$E;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "h-[calc(100vh-6.25rem)] flex flex-col gap-3" }, _attrs))}><div class="flex flex-wrap items-center justify-between gap-3 shrink-0"><div class="flex items-center gap-2.5 min-w-0"><h1 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight truncate">${ssrInterpolate(_ctx.$t("admin.orders.title", "\u8BA2\u5355\u7BA1\u7406"))}</h1>`);
      if (activeTab.value === "orders") {
        _push(ssrRenderComponent(_component_UBadge, {
          color: "primary",
          variant: "subtle",
          size: "xs",
          class: "font-mono font-semibold"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(stats.value.total)}`);
            } else {
              return [
                createTextVNode(toDisplayString(stats.value.total), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (activeTab.value === "orders" && unref(hasAdminPerm)("orders:edit")) {
        _push(ssrRenderComponent(_component_UButton, {
          color: "primary",
          icon: "ph:plus-bold",
          size: "sm",
          class: "bg-purple-600 hover:bg-purple-500 text-white shadow-xs font-medium",
          onClick: ($event) => isManualOrderOpen.value = true
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(_ctx.$t("admin.orders.createOrder"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(_ctx.$t("admin.orders.createOrder")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_UTabs, {
        "model-value": activeTab.value,
        items: tabs.value,
        "unmount-on-hide": false,
        "activation-mode": "manual",
        size: "sm",
        class: "min-h-0 flex-1 items-stretch",
        ui: { list: "w-fit max-w-full self-start shrink-0 overflow-x-auto", trigger: "shrink-0", content: "min-h-0 flex-1 data-[state=active]:flex data-[state=active]:flex-col" },
        "onUpdate:modelValue": switchTab
      }, createSlots({ _: 2 }, [
        activeTab.value === "topups" ? {
          name: "topups",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(AdminTopupRecordsPanel, null, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(AdminTopupRecordsPanel)
              ];
            }
          }),
          key: "0"
        } : void 0,
        visitedRequestTabs.has("refunds") ? {
          name: "refunds",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(AdminRefundRequestsPanel, {
                active: activeTab.value === "refunds",
                "can-edit": unref(hasAdminPerm)("orders:edit"),
                onRefresh: ($event) => unref(refreshRefundCount)(),
                onUpdated: ($event) => onRequestUpdated("refunds")
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(AdminRefundRequestsPanel, {
                  active: activeTab.value === "refunds",
                  "can-edit": unref(hasAdminPerm)("orders:edit"),
                  onRefresh: ($event) => unref(refreshRefundCount)(),
                  onUpdated: ($event) => onRequestUpdated("refunds")
                }, null, 8, ["active", "can-edit", "onRefresh", "onUpdated"])
              ];
            }
          }),
          key: "1"
        } : void 0,
        visitedRequestTabs.has("invoices") ? {
          name: "invoices",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(AdminInvoiceRequestsPanel, {
                active: activeTab.value === "invoices",
                "can-edit": unref(hasAdminPerm)("orders:edit"),
                onRefresh: ($event) => unref(refreshInvoiceCount)(),
                onUpdated: ($event) => onRequestUpdated("invoices")
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode(AdminInvoiceRequestsPanel, {
                  active: activeTab.value === "invoices",
                  "can-edit": unref(hasAdminPerm)("orders:edit"),
                  onRefresh: ($event) => unref(refreshInvoiceCount)(),
                  onUpdated: ($event) => onRequestUpdated("invoices")
                }, null, 8, ["active", "can-edit", "onRefresh", "onUpdated"])
              ];
            }
          }),
          key: "2"
        } : void 0,
        activeTab.value === "orders" ? {
          name: "orders",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="bg-white dark:bg-[#121214] border border-gray-200/70 dark:border-gray-800/60 rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-0"${_scopeId}><div class="px-4 py-2.5 border-b border-gray-200/70 dark:border-gray-800/60 bg-gray-50/50 dark:bg-[#18181b]/30 flex flex-wrap items-center justify-between gap-2.5 shrink-0"${_scopeId}><div class="flex items-center gap-1 overflow-x-auto custom-scrollbar"${_scopeId}><!--[-->`);
              ssrRenderList(payStatusPills.value, (pill) => {
                _push2(`<button type="button" class="${ssrRenderClass([activePayStatus.value === pill.value ? "bg-white dark:bg-[#1e1e24] text-gray-900 dark:text-white ring-1 ring-gray-200 dark:ring-gray-700 font-semibold shadow-2xs" : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/80 dark:hover:bg-white/[0.04]", "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition shrink-0 cursor-pointer select-none"])}"${_scopeId}>`);
                if (pill.dotColor) {
                  _push2(`<span class="${ssrRenderClass([pill.dotColor, "w-1.5 h-1.5 rounded-full shrink-0"])}"${_scopeId}></span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<span${_scopeId}>${ssrInterpolate(pill.label)}</span>`);
                if (pill.count !== void 0) {
                  _push2(`<span class="text-[10px] font-mono opacity-75"${_scopeId}>${ssrInterpolate(pill.count)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</button>`);
              });
              _push2(`<!--]--><div class="h-3.5 w-px bg-gray-200 dark:bg-gray-800 mx-0.5 shrink-0"${_scopeId}></div><button type="button" class="${ssrRenderClass([activePayStatus.value === "deleted" ? "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 ring-1 ring-red-500/30 font-semibold" : "text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50/50 dark:hover:bg-red-950/20", "flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition shrink-0 cursor-pointer select-none"])}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:trash",
                class: "w-3.5 h-3.5 shrink-0"
              }, null, _parent2, _scopeId));
              _push2(`<span${_scopeId}>${ssrInterpolate(_ctx.$t("admin.orders.pay_status_deleted"))}</span><span class="text-[10px] font-mono opacity-75"${_scopeId}>${ssrInterpolate(stats.value.deleted)}</span></button></div><div class="flex items-center gap-2 flex-wrap sm:flex-nowrap w-full xl:w-auto justify-end"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_USelect, {
                modelValue: activeFulfillmentStatus.value,
                "onUpdate:modelValue": [($event) => activeFulfillmentStatus.value = $event, () => {
                  page.value = 1;
                }],
                items: fulfillmentFilterOptions.value,
                class: "w-32 text-xs shrink-0",
                size: "sm"
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UInput, {
                modelValue: searchInput.value,
                "onUpdate:modelValue": ($event) => searchInput.value = $event,
                icon: "ph:magnifying-glass",
                placeholder: _ctx.$t("admin.orders.search", "\u641C\u7D22\u5355\u53F7\u3001\u90AE\u7BB1\u3001\u5546\u54C1..."),
                size: "sm",
                class: "w-full sm:w-60 text-xs"
              }, createSlots({ _: 2 }, [
                searchInput.value ? {
                  name: "trailing",
                  fn: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`<button type="button" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: "ph:x-circle-fill",
                        class: "w-3.5 h-3.5"
                      }, null, _parent3, _scopeId2));
                      _push3(`</button>`);
                    } else {
                      return [
                        createVNode("button", {
                          type: "button",
                          class: "text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer",
                          onClick: ($event) => searchInput.value = ""
                        }, [
                          createVNode(_component_UIcon, {
                            name: "ph:x-circle-fill",
                            class: "w-3.5 h-3.5"
                          })
                        ], 8, ["onClick"])
                      ];
                    }
                  }),
                  key: "0"
                } : void 0
              ]), _parent2, _scopeId));
              if (isFiltered.value) {
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "neutral",
                  variant: "ghost",
                  size: "sm",
                  icon: "ph:arrow-counter-clockwise",
                  title: _ctx.$t("admin.orders.reset_filters"),
                  onClick: resetFilters
                }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "outline",
                icon: "ph:arrows-clockwise",
                size: "sm",
                loading: unref(pending),
                class: "hover:bg-gray-50 dark:hover:bg-gray-800 shrink-0",
                onClick: () => unref(refresh)()
              }, null, _parent2, _scopeId));
              _push2(`</div></div><div class="flex-1 overflow-auto custom-scrollbar"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UTable, {
                columns: columns.value,
                data: paginatedOrders.value,
                loading: unref(pending),
                sticky: "",
                class: "min-w-full"
              }, {
                "id-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex flex-col min-w-[160px] py-0.5"${_scopeId2}><span class="text-sm font-mono font-medium text-gray-900 dark:text-white cursor-pointer hover:text-primary-500 transition-colors flex items-center gap-1.5"${ssrRenderAttr("title", row.original.id)}${_scopeId2}>${ssrInterpolate(row.original.id)} `);
                    _push3(ssrRenderComponent(_component_UIcon, {
                      name: "ph:copy-simple",
                      class: "w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-primary-500 transition-opacity"
                    }, null, _parent3, _scopeId2));
                    _push3(`</span>`);
                    if (row.original.payMethod || row.original.tradeNo) {
                      _push3(`<div class="flex items-center gap-1.5 mt-1 text-xs text-gray-500"${_scopeId2}>`);
                      if (row.original.payMethod) {
                        _push3(`<span class="capitalize px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800/80 rounded text-[10px] font-medium text-gray-600 dark:text-gray-300"${_scopeId2}>${ssrInterpolate(row.original.payMethod)}</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (row.original.tradeNo) {
                        _push3(`<!--[--><span class="text-gray-400"${_scopeId2}>\u2022</span>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:receipt",
                          class: "w-3.5 h-3.5 text-gray-400 shrink-0"
                        }, null, _parent3, _scopeId2));
                        _push3(`<span class="font-mono text-[11px] truncate max-w-[120px] cursor-pointer hover:text-primary-500 transition-colors"${ssrRenderAttr("title", _ctx.$t("admin.orders.modal.trade_no") + ": " + row.original.tradeNo)}${_scopeId2}>${ssrInterpolate(row.original.tradeNo)}</span><!--]-->`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex flex-col min-w-[160px] py-0.5" }, [
                        createVNode("span", {
                          class: "text-sm font-mono font-medium text-gray-900 dark:text-white cursor-pointer hover:text-primary-500 transition-colors flex items-center gap-1.5",
                          title: row.original.id,
                          onClick: ($event) => copyToClipboard(row.original.id, unref(t)("admin.orders.modal.order_id"))
                        }, [
                          createTextVNode(toDisplayString(row.original.id) + " ", 1),
                          createVNode(_component_UIcon, {
                            name: "ph:copy-simple",
                            class: "w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-primary-500 transition-opacity"
                          })
                        ], 8, ["title", "onClick"]),
                        row.original.payMethod || row.original.tradeNo ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "flex items-center gap-1.5 mt-1 text-xs text-gray-500"
                        }, [
                          row.original.payMethod ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "capitalize px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800/80 rounded text-[10px] font-medium text-gray-600 dark:text-gray-300"
                          }, toDisplayString(row.original.payMethod), 1)) : createCommentVNode("", true),
                          row.original.tradeNo ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                            createVNode("span", { class: "text-gray-400" }, "\u2022"),
                            createVNode(_component_UIcon, {
                              name: "ph:receipt",
                              class: "w-3.5 h-3.5 text-gray-400 shrink-0"
                            }),
                            createVNode("span", {
                              class: "font-mono text-[11px] truncate max-w-[120px] cursor-pointer hover:text-primary-500 transition-colors",
                              title: _ctx.$t("admin.orders.modal.trade_no") + ": " + row.original.tradeNo,
                              onClick: ($event) => copyToClipboard(row.original.tradeNo, unref(t)("admin.orders.modal.trade_no"))
                            }, toDisplayString(row.original.tradeNo), 9, ["title", "onClick"])
                          ], 64)) : createCommentVNode("", true)
                        ])) : createCommentVNode("", true)
                      ])
                    ];
                  }
                }),
                "productName-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center gap-3 py-0.5"${_scopeId2}><div class="w-10 h-10 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0 flex items-center justify-center border border-gray-200/80 dark:border-gray-800 shadow-2xs"${_scopeId2}>`);
                    if (row.original.productImage) {
                      _push3(`<img${ssrRenderAttr("src", unref(buildImageProxyUrl)(row.original.productImage))}${ssrRenderAttr("alt", row.original.productName || "")} class="w-full h-full object-cover"${_scopeId2}>`);
                    } else {
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: "ph:package",
                        class: "text-gray-400 w-5 h-5"
                      }, null, _parent3, _scopeId2));
                    }
                    _push3(`</div><div class="flex flex-col min-w-0"${_scopeId2}>`);
                    if (row.original.productId) {
                      _push3(ssrRenderComponent(_component_NuxtLink, {
                        to: `/products/${row.original.productSlug || row.original.productId}`,
                        target: "_blank",
                        class: "text-sm font-medium text-gray-900 dark:text-white hover:text-primary-500 hover:underline truncate",
                        title: row.original.productName || void 0
                      }, {
                        default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`${ssrInterpolate(row.original.productName)}`);
                          } else {
                            return [
                              createTextVNode(toDisplayString(row.original.productName), 1)
                            ];
                          }
                        }),
                        _: 2
                      }, _parent3, _scopeId2));
                    } else {
                      _push3(`<span class="text-sm font-medium text-gray-900 dark:text-white truncate"${_scopeId2}>${ssrInterpolate(row.original.productName || _ctx.$t("admin.orders.unknown_product"))}</span>`);
                    }
                    _push3(`<div class="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400"${_scopeId2}>`);
                    if (row.original.productType) {
                      _push3(`<span class="capitalize px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px] font-mono"${_scopeId2}>${ssrInterpolate(row.original.productType)}</span>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`<span class="text-emerald-500 font-semibold font-mono"${_scopeId2}>${ssrInterpolate(unref(formatCurrencyAmount)(row.original.amount, row.original.currency))}</span></div></div></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center gap-3 py-0.5" }, [
                        createVNode("div", { class: "w-10 h-10 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0 flex items-center justify-center border border-gray-200/80 dark:border-gray-800 shadow-2xs" }, [
                          row.original.productImage ? (openBlock(), createBlock("img", {
                            key: 0,
                            src: unref(buildImageProxyUrl)(row.original.productImage),
                            alt: row.original.productName || "",
                            class: "w-full h-full object-cover"
                          }, null, 8, ["src", "alt"])) : (openBlock(), createBlock(_component_UIcon, {
                            key: 1,
                            name: "ph:package",
                            class: "text-gray-400 w-5 h-5"
                          }))
                        ]),
                        createVNode("div", { class: "flex flex-col min-w-0" }, [
                          row.original.productId ? (openBlock(), createBlock(_component_NuxtLink, {
                            key: 0,
                            to: `/products/${row.original.productSlug || row.original.productId}`,
                            target: "_blank",
                            class: "text-sm font-medium text-gray-900 dark:text-white hover:text-primary-500 hover:underline truncate",
                            title: row.original.productName || void 0
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.original.productName), 1)
                            ]),
                            _: 2
                          }, 1032, ["to", "title"])) : (openBlock(), createBlock("span", {
                            key: 1,
                            class: "text-sm font-medium text-gray-900 dark:text-white truncate"
                          }, toDisplayString(row.original.productName || _ctx.$t("admin.orders.unknown_product")), 1)),
                          createVNode("div", { class: "flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400" }, [
                            row.original.productType ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "capitalize px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px] font-mono"
                            }, toDisplayString(row.original.productType), 1)) : createCommentVNode("", true),
                            createVNode("span", { class: "text-emerald-500 font-semibold font-mono" }, toDisplayString(unref(formatCurrencyAmount)(row.original.amount, row.original.currency)), 1)
                          ])
                        ])
                      ])
                    ];
                  }
                }),
                "user-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex flex-col py-0.5"${_scopeId2}>`);
                    if (row.original.userEmail || row.original.userId) {
                      _push3(`<!--[--><span class="text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1.5"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: "ph:user-circle-fill",
                        class: "w-4 h-4 text-purple-500 shrink-0"
                      }, null, _parent3, _scopeId2));
                      _push3(` ${ssrInterpolate(row.original.userNickname || String(row.original.userEmail || "").split("@")[0])}</span><span class="text-xs text-gray-500 mt-0.5 font-mono"${_scopeId2}>${ssrInterpolate(row.original.userEmail || row.original.contactEmail)}</span><!--]-->`);
                    } else {
                      _push3(`<!--[--><span class="text-sm text-gray-700 dark:text-gray-300 font-mono"${_scopeId2}>${ssrInterpolate(row.original.contactEmail || _ctx.$t("admin.orders.na"))}</span><div class="flex items-center gap-1.5 mt-0.5"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: "ph:ghost",
                        class: "w-3.5 h-3.5 text-gray-400 shrink-0"
                      }, null, _parent3, _scopeId2));
                      if (row.original.visitorId) {
                        _push3(`<span class="text-xs text-gray-500 font-mono cursor-pointer hover:text-primary-500 transition-colors"${ssrRenderAttr("title", String(row.original.visitorId))}${_scopeId2}>${ssrInterpolate(String(row.original.visitorId).substring(0, 8))}... </span>`);
                      } else {
                        _push3(`<span class="text-xs text-gray-400"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.no_visitor_id"))}</span>`);
                      }
                      _push3(`</div><!--]-->`);
                    }
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex flex-col py-0.5" }, [
                        row.original.userEmail || row.original.userId ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                          createVNode("span", { class: "text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1.5" }, [
                            createVNode(_component_UIcon, {
                              name: "ph:user-circle-fill",
                              class: "w-4 h-4 text-purple-500 shrink-0"
                            }),
                            createTextVNode(" " + toDisplayString(row.original.userNickname || String(row.original.userEmail || "").split("@")[0]), 1)
                          ]),
                          createVNode("span", { class: "text-xs text-gray-500 mt-0.5 font-mono" }, toDisplayString(row.original.userEmail || row.original.contactEmail), 1)
                        ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                          createVNode("span", { class: "text-sm text-gray-700 dark:text-gray-300 font-mono" }, toDisplayString(row.original.contactEmail || _ctx.$t("admin.orders.na")), 1),
                          createVNode("div", { class: "flex items-center gap-1.5 mt-0.5" }, [
                            createVNode(_component_UIcon, {
                              name: "ph:ghost",
                              class: "w-3.5 h-3.5 text-gray-400 shrink-0"
                            }),
                            row.original.visitorId ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "text-xs text-gray-500 font-mono cursor-pointer hover:text-primary-500 transition-colors",
                              title: String(row.original.visitorId),
                              onClick: ($event) => copyVisitorId(String(row.original.visitorId))
                            }, toDisplayString(String(row.original.visitorId).substring(0, 8)) + "... ", 9, ["title", "onClick"])) : (openBlock(), createBlock("span", {
                              key: 1,
                              class: "text-xs text-gray-400"
                            }, toDisplayString(_ctx.$t("admin.orders.no_visitor_id")), 1))
                          ])
                        ], 64))
                      ])
                    ];
                  }
                }),
                "actions-cell": withCtx(({ row }, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center justify-end gap-2 py-0.5"${_scopeId2}><div class="flex flex-col items-end"${_scopeId2}><span class="text-xs text-gray-400 dark:text-gray-500 mb-1 font-mono"${_scopeId2}>${ssrInterpolate(unref(formatDateTime)(row.original.createdAt))}</span><div class="flex items-center gap-1.5"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_UBadge, {
                      color: getPayStatusColor(String(row.original.payStatus || "pending")),
                      variant: "subtle",
                      class: "capitalize whitespace-nowrap text-[11px] px-2 py-0.5 font-medium",
                      title: _ctx.$t("admin.orders.payment_label") + ": " + (row.original.payStatus || "pending")
                    }, {
                      default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`${ssrInterpolate(getPayStatusLabel(row.original.payStatus))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(getPayStatusLabel(row.original.payStatus)), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(ssrRenderComponent(_component_UBadge, {
                      color: getStatusColor(String(row.original.status || "none")),
                      variant: "subtle",
                      class: "capitalize whitespace-nowrap text-[11px] px-2 py-0.5 font-medium",
                      title: _ctx.$t("admin.orders.fulfillment_label") + ": " + (row.original.status || "none")
                    }, {
                      default: withCtx((_2, _push4, _parent4, _scopeId3) => {
                        if (_push4) {
                          _push4(`${ssrInterpolate(getStatusLabel(row.original.status))}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(getStatusLabel(row.original.status)), 1)
                          ];
                        }
                      }),
                      _: 2
                    }, _parent3, _scopeId2));
                    _push3(`</div></div><div class="flex items-center gap-1 pl-1"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:eye",
                      size: "sm",
                      class: "hover:bg-gray-100 dark:hover:bg-gray-800",
                      title: _ctx.$t("admin.orders.modal.title"),
                      onClick: ($event) => viewDetails(row.original)
                    }, null, _parent3, _scopeId2));
                    if (activePayStatus.value === "deleted") {
                      _push3(`<!--[-->`);
                      if (unref(hasAdminPerm)("orders:edit")) {
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "success",
                          variant: "ghost",
                          icon: "ph:arrow-u-up-left",
                          size: "sm",
                          loading: actionLoadingId.value === row.original.id,
                          title: _ctx.$t("admin.orders.actions.restore"),
                          onClick: ($event) => restoreOrder(row.original)
                        }, null, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(hasAdminPerm)("orders:edit")) {
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "error",
                          variant: "ghost",
                          icon: "ph:trash-simple-bold",
                          size: "sm",
                          loading: actionLoadingId.value === row.original.id,
                          disabled: row.original.payStatus === "paid",
                          title: row.original.payStatus === "paid" ? "\u5DF2\u652F\u4ED8\u8BA2\u5355\u4E0D\u53EF\u5F7B\u5E95\u5220\u9664" : _ctx.$t("admin.orders.actions.hard_delete"),
                          onClick: ($event) => hardDeleteOrder(row.original)
                        }, null, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`<!--]-->`);
                    } else {
                      _push3(`<!--[-->`);
                      if (unref(hasAdminPerm)("orders:edit")) {
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "neutral",
                          variant: "ghost",
                          icon: "ph:arrows-clockwise",
                          size: "sm",
                          loading: reconcileLoadingId.value === row.original.id,
                          title: _ctx.$t("admin.orders.actions.reconcile_tip"),
                          onClick: ($event) => reconcileOrder(row.original)
                        }, null, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(hasAdminPerm)("orders:edit")) {
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "error",
                          variant: "ghost",
                          icon: "ph:trash",
                          size: "sm",
                          loading: actionLoadingId.value === row.original.id,
                          title: _ctx.$t("admin.orders.actions.trash"),
                          onClick: ($event) => trashOrder(row.original)
                        }, null, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`<!--]-->`);
                    }
                    _push3(`</div></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center justify-end gap-2 py-0.5" }, [
                        createVNode("div", { class: "flex flex-col items-end" }, [
                          createVNode("span", { class: "text-xs text-gray-400 dark:text-gray-500 mb-1 font-mono" }, toDisplayString(unref(formatDateTime)(row.original.createdAt)), 1),
                          createVNode("div", { class: "flex items-center gap-1.5" }, [
                            createVNode(_component_UBadge, {
                              color: getPayStatusColor(String(row.original.payStatus || "pending")),
                              variant: "subtle",
                              class: "capitalize whitespace-nowrap text-[11px] px-2 py-0.5 font-medium",
                              title: _ctx.$t("admin.orders.payment_label") + ": " + (row.original.payStatus || "pending")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(getPayStatusLabel(row.original.payStatus)), 1)
                              ]),
                              _: 2
                            }, 1032, ["color", "title"]),
                            createVNode(_component_UBadge, {
                              color: getStatusColor(String(row.original.status || "none")),
                              variant: "subtle",
                              class: "capitalize whitespace-nowrap text-[11px] px-2 py-0.5 font-medium",
                              title: _ctx.$t("admin.orders.fulfillment_label") + ": " + (row.original.status || "none")
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(getStatusLabel(row.original.status)), 1)
                              ]),
                              _: 2
                            }, 1032, ["color", "title"])
                          ])
                        ]),
                        createVNode("div", { class: "flex items-center gap-1 pl-1" }, [
                          createVNode(_component_UButton, {
                            color: "neutral",
                            variant: "ghost",
                            icon: "ph:eye",
                            size: "sm",
                            class: "hover:bg-gray-100 dark:hover:bg-gray-800",
                            title: _ctx.$t("admin.orders.modal.title"),
                            onClick: ($event) => viewDetails(row.original)
                          }, null, 8, ["title", "onClick"]),
                          activePayStatus.value === "deleted" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                            unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                              key: 0,
                              color: "success",
                              variant: "ghost",
                              icon: "ph:arrow-u-up-left",
                              size: "sm",
                              loading: actionLoadingId.value === row.original.id,
                              title: _ctx.$t("admin.orders.actions.restore"),
                              onClick: ($event) => restoreOrder(row.original)
                            }, null, 8, ["loading", "title", "onClick"])) : createCommentVNode("", true),
                            unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                              key: 1,
                              color: "error",
                              variant: "ghost",
                              icon: "ph:trash-simple-bold",
                              size: "sm",
                              loading: actionLoadingId.value === row.original.id,
                              disabled: row.original.payStatus === "paid",
                              title: row.original.payStatus === "paid" ? "\u5DF2\u652F\u4ED8\u8BA2\u5355\u4E0D\u53EF\u5F7B\u5E95\u5220\u9664" : _ctx.$t("admin.orders.actions.hard_delete"),
                              onClick: ($event) => hardDeleteOrder(row.original)
                            }, null, 8, ["loading", "disabled", "title", "onClick"])) : createCommentVNode("", true)
                          ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                            unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                              key: 0,
                              color: "neutral",
                              variant: "ghost",
                              icon: "ph:arrows-clockwise",
                              size: "sm",
                              loading: reconcileLoadingId.value === row.original.id,
                              title: _ctx.$t("admin.orders.actions.reconcile_tip"),
                              onClick: ($event) => reconcileOrder(row.original)
                            }, null, 8, ["loading", "title", "onClick"])) : createCommentVNode("", true),
                            unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                              key: 1,
                              color: "error",
                              variant: "ghost",
                              icon: "ph:trash",
                              size: "sm",
                              loading: actionLoadingId.value === row.original.id,
                              title: _ctx.$t("admin.orders.actions.trash"),
                              onClick: ($event) => trashOrder(row.original)
                            }, null, 8, ["loading", "title", "onClick"])) : createCommentVNode("", true)
                          ], 64))
                        ])
                      ])
                    ];
                  }
                }),
                empty: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex flex-col items-center justify-center py-16 text-center px-4"${_scopeId2}><div class="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mb-3"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_UIcon, {
                      name: "ph:shopping-bag-open",
                      class: "w-6 h-6"
                    }, null, _parent3, _scopeId2));
                    _push3(`</div><p class="text-sm font-medium text-gray-900 dark:text-white"${_scopeId2}>${ssrInterpolate(isFiltered.value ? _ctx.$t("admin.orders.no_orders_found") : _ctx.$t("admin.common.noData"))}</p>`);
                    if (isFiltered.value) {
                      _push3(`<p class="text-xs text-gray-500 mt-1 max-w-sm"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.clear_filters"))}</p>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    if (isFiltered.value) {
                      _push3(ssrRenderComponent(_component_UButton, {
                        color: "primary",
                        variant: "soft",
                        size: "xs",
                        class: "mt-3",
                        icon: "ph:arrow-counter-clockwise",
                        onClick: resetFilters
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`${ssrInterpolate(_ctx.$t("admin.orders.reset_filters"))}`);
                          } else {
                            return [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.reset_filters")), 1)
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex flex-col items-center justify-center py-16 text-center px-4" }, [
                        createVNode("div", { class: "w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mb-3" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:shopping-bag-open",
                            class: "w-6 h-6"
                          })
                        ]),
                        createVNode("p", { class: "text-sm font-medium text-gray-900 dark:text-white" }, toDisplayString(isFiltered.value ? _ctx.$t("admin.orders.no_orders_found") : _ctx.$t("admin.common.noData")), 1),
                        isFiltered.value ? (openBlock(), createBlock("p", {
                          key: 0,
                          class: "text-xs text-gray-500 mt-1 max-w-sm"
                        }, toDisplayString(_ctx.$t("admin.orders.clear_filters")), 1)) : createCommentVNode("", true),
                        isFiltered.value ? (openBlock(), createBlock(_component_UButton, {
                          key: 1,
                          color: "primary",
                          variant: "soft",
                          size: "xs",
                          class: "mt-3",
                          icon: "ph:arrow-counter-clockwise",
                          onClick: resetFilters
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("admin.orders.reset_filters")), 1)
                          ]),
                          _: 1
                        })) : createCommentVNode("", true)
                      ])
                    ];
                  }
                }),
                loading: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center justify-center py-16 text-center px-4"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_UIcon, {
                      name: "ph:spinner-gap-bold",
                      class: "w-6 h-6 animate-spin text-primary-500"
                    }, null, _parent3, _scopeId2));
                    _push3(`</div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center justify-center py-16 text-center px-4" }, [
                        createVNode(_component_UIcon, {
                          name: "ph:spinner-gap-bold",
                          class: "w-6 h-6 animate-spin text-primary-500"
                        })
                      ])
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div class="px-4 py-2.5 border-t border-gray-200/80 dark:border-gray-800/60 flex flex-col sm:flex-row justify-between items-center gap-2 shrink-0 bg-white dark:bg-[#121214] rounded-b-2xl"${_scopeId}><div class="text-xs font-mono text-gray-500 dark:text-gray-400"${_scopeId}>${ssrInterpolate(_ctx.$t("admin.common.showing"))} <span class="text-gray-900 dark:text-white font-semibold"${_scopeId}>${ssrInterpolate(totalItems.value > 0 ? Math.min(totalItems.value, (unref(page) - 1) * unref(pageCount) + 1) : 0)}</span> ${ssrInterpolate(_ctx.$t("admin.common.to"))} <span class="text-gray-900 dark:text-white font-semibold"${_scopeId}>${ssrInterpolate(Math.min(unref(page) * unref(pageCount), totalItems.value))}</span> ${ssrInterpolate(_ctx.$t("admin.common.of"))} <span class="text-gray-900 dark:text-white font-semibold"${_scopeId}>${ssrInterpolate(totalItems.value)}</span> ${ssrInterpolate(_ctx.$t("admin.common.results"))}</div>`);
              _push2(ssrRenderComponent(_component_UPagination, {
                page: unref(page),
                total: totalItems.value,
                "items-per-page": unref(pageCount),
                size: "sm",
                "onUpdate:page": (val) => unref(onPageChange)(val, () => unref(refresh)())
              }, null, _parent2, _scopeId));
              _push2(`</div></div>`);
              _push2(ssrRenderComponent(_component_FullScreenModal, {
                modelValue: isModalOpen.value,
                "onUpdate:modelValue": ($event) => isModalOpen.value = $event,
                maxWidth: "sm:max-w-4xl",
                title: _ctx.$t("admin.orders.modal.title")
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    if (selectedOrder.value) {
                      _push3(`<div class="space-y-5 p-6"${_scopeId2}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-gray-200/80 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-black/20"${_scopeId2}><div class="flex items-center gap-3"${_scopeId2}><div class="p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: "ph:receipt-bold",
                        class: "w-6 h-6"
                      }, null, _parent3, _scopeId2));
                      _push3(`</div><div${_scopeId2}><div class="flex items-center gap-2"${_scopeId2}><span class="text-base font-mono font-bold text-gray-900 dark:text-white"${_scopeId2}>${ssrInterpolate(selectedOrder.value.id)}</span>`);
                      _push3(ssrRenderComponent(_component_UButton, {
                        color: "neutral",
                        variant: "ghost",
                        icon: "ph:copy-simple",
                        size: "xs",
                        onClick: ($event) => copyToClipboard(selectedOrder.value.id, unref(t)("admin.orders.modal.order_id"))
                      }, null, _parent3, _scopeId2));
                      if (selectedOrder.value.source) {
                        _push3(ssrRenderComponent(_component_UBadge, {
                          variant: "subtle",
                          color: "neutral",
                          size: "sm",
                          class: "font-mono text-[10px]"
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(selectedOrder.value.source)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(selectedOrder.value.source), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div><div class="flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-500"${_scopeId2}><span${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.created_at"))}: ${ssrInterpolate(unref(formatDateTime)(selectedOrder.value.createdAt))}</span>`);
                      if (selectedOrder.value.paidAt) {
                        _push3(`<span class="text-emerald-600 dark:text-emerald-400"${_scopeId2}>\u2022 ${ssrInterpolate(_ctx.$t("admin.orders.modal.paid_at"))}: ${ssrInterpolate(unref(formatDateTime)(selectedOrder.value.paidAt))}</span>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div></div></div><div class="flex flex-wrap items-center gap-2"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UBadge, {
                        color: getPayStatusColor(selectedOrder.value.payStatus),
                        variant: "subtle",
                        size: "md",
                        class: "capitalize font-medium px-2.5 py-1"
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`${ssrInterpolate(_ctx.$t("admin.orders.payment_label"))}: ${ssrInterpolate(getPayStatusLabel(selectedOrder.value.payStatus))}`);
                          } else {
                            return [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.payment_label")) + ": " + toDisplayString(getPayStatusLabel(selectedOrder.value.payStatus)), 1)
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                      _push3(ssrRenderComponent(_component_UBadge, {
                        color: getStatusColor(selectedOrder.value.status),
                        variant: "subtle",
                        size: "md",
                        class: "capitalize font-medium px-2.5 py-1"
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`${ssrInterpolate(_ctx.$t("admin.orders.fulfillment_label"))}: ${ssrInterpolate(getStatusLabel(selectedOrder.value.status))}`);
                          } else {
                            return [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.fulfillment_label")) + ": " + toDisplayString(getStatusLabel(selectedOrder.value.status)), 1)
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                      _push3(`</div></div>`);
                      if (unref(hasAdminPerm)("orders:edit")) {
                        _push3(`<div class="flex flex-wrap items-center justify-between gap-2 p-3 bg-gray-50 dark:bg-[#161618] rounded-xl border border-gray-200 dark:border-gray-800"${_scopeId2}><span class="text-xs font-medium text-gray-500 dark:text-gray-400"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.common.actions"))}\uFF1A</span><div class="flex flex-wrap items-center gap-2"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "neutral",
                          variant: "outline",
                          size: "xs",
                          icon: "ph:arrows-clockwise",
                          loading: isReconciling.value,
                          onClick: ($event) => reconcileOrder(selectedOrder.value)
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(_ctx.$t("admin.orders.actions.reconcile"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.reconcile")), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                        if (selectedOrder.value.payStatus === "pending") {
                          _push3(ssrRenderComponent(_component_UButton, {
                            color: "success",
                            variant: "soft",
                            size: "xs",
                            icon: "ph:check-circle",
                            loading: isActionWorking.value,
                            onClick: ($event) => markOrderPaid(selectedOrder.value)
                          }, {
                            default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(`${ssrInterpolate(_ctx.$t("admin.orders.actions.mark_paid"))}`);
                              } else {
                                return [
                                  createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.mark_paid")), 1)
                                ];
                              }
                            }),
                            _: 1
                          }, _parent3, _scopeId2));
                        } else {
                          _push3(`<!---->`);
                        }
                        if (selectedOrder.value.payStatus === "pending") {
                          _push3(ssrRenderComponent(_component_UButton, {
                            color: "neutral",
                            variant: "ghost",
                            size: "xs",
                            icon: "ph:x-circle",
                            loading: isActionWorking.value,
                            onClick: ($event) => cancelOrder(selectedOrder.value)
                          }, {
                            default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(`${ssrInterpolate(_ctx.$t("admin.orders.actions.cancel"))}`);
                              } else {
                                return [
                                  createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.cancel")), 1)
                                ];
                              }
                            }),
                            _: 1
                          }, _parent3, _scopeId2));
                        } else {
                          _push3(`<!---->`);
                        }
                        if (selectedOrder.value.payStatus === "paid") {
                          _push3(ssrRenderComponent(_component_UButton, {
                            color: "primary",
                            variant: "soft",
                            size: "xs",
                            icon: "ph:paper-plane-tilt",
                            loading: isFulfilling.value,
                            onClick: ($event) => fulfillOrderAction(selectedOrder.value)
                          }, {
                            default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(`${ssrInterpolate(_ctx.$t("admin.orders.actions.fulfill"))}`);
                              } else {
                                return [
                                  createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.fulfill")), 1)
                                ];
                              }
                            }),
                            _: 1
                          }, _parent3, _scopeId2));
                        } else {
                          _push3(`<!---->`);
                        }
                        if (selectedOrder.value.status === "deleted" || selectedOrder.value.payStatus === "deleted") {
                          _push3(ssrRenderComponent(_component_UButton, {
                            color: "success",
                            variant: "outline",
                            size: "xs",
                            icon: "ph:arrow-u-up-left",
                            loading: isActionWorking.value,
                            onClick: ($event) => restoreOrder(selectedOrder.value)
                          }, {
                            default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(`${ssrInterpolate(_ctx.$t("admin.orders.actions.restore"))}`);
                              } else {
                                return [
                                  createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.restore")), 1)
                                ];
                              }
                            }),
                            _: 1
                          }, _parent3, _scopeId2));
                        } else {
                          _push3(ssrRenderComponent(_component_UButton, {
                            color: "error",
                            variant: "ghost",
                            size: "xs",
                            icon: "ph:trash",
                            loading: isActionWorking.value,
                            onClick: ($event) => trashOrder(selectedOrder.value)
                          }, {
                            default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(`${ssrInterpolate(_ctx.$t("admin.orders.actions.trash"))}`);
                              } else {
                                return [
                                  createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.trash")), 1)
                                ];
                              }
                            }),
                            _: 1
                          }, _parent3, _scopeId2));
                        }
                        _push3(`</div></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(ssrRenderComponent(_component_OrderRefundPanel, {
                        "order-id": selectedOrder.value.id,
                        "pay-status": selectedOrder.value.payStatus,
                        "order-amount": selectedOrder.value.amount,
                        "order-currency": selectedOrder.value.currency,
                        admin: "",
                        "can-edit": unref(hasAdminPerm)("orders:edit"),
                        onUpdated: ($event) => {
                          onRequestUpdated("refunds");
                          fetchFullOrderDetail(selectedOrder.value.id);
                        }
                      }, null, _parent3, _scopeId2));
                      _push3(ssrRenderComponent(OrderInvoicePanel, {
                        key: `invoice-${selectedOrder.value.id}`,
                        "order-id": selectedOrder.value.id,
                        admin: "",
                        "can-edit": unref(hasAdminPerm)("orders:edit"),
                        onUpdated: ($event) => {
                          onRequestUpdated("invoices");
                          fetchFullOrderDetail(selectedOrder.value.id);
                        }
                      }, null, _parent3, _scopeId2));
                      _push3(`<div class="grid grid-cols-1 md:grid-cols-2 gap-4"${_scopeId2}><div class="p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] flex flex-col justify-between"${_scopeId2}><div${_scopeId2}><div class="flex items-center justify-between mb-3"${_scopeId2}><h4 class="text-xs font-semibold text-gray-500 uppercase tracking-wider"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.product_info"))}</h4>`);
                      if (selectedOrder.value.productType) {
                        _push3(ssrRenderComponent(_component_UBadge, {
                          variant: "subtle",
                          color: "neutral",
                          size: "xs",
                          class: "font-mono uppercase"
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(selectedOrder.value.productType)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(selectedOrder.value.productType), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div><div class="flex items-center gap-3"${_scopeId2}><div class="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0 border border-gray-200 dark:border-gray-800 flex items-center justify-center"${_scopeId2}>`);
                      if (selectedOrder.value.productImage) {
                        _push3(`<img${ssrRenderAttr("src", unref(buildImageProxyUrl)(selectedOrder.value.productImage))}${ssrRenderAttr("alt", selectedOrder.value.productName || "")} class="w-full h-full object-cover"${_scopeId2}>`);
                      } else {
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:package",
                          class: "w-6 h-6 text-gray-400"
                        }, null, _parent3, _scopeId2));
                      }
                      _push3(`</div><div class="min-w-0 flex-1"${_scopeId2}>`);
                      if (selectedOrder.value.productId) {
                        _push3(ssrRenderComponent(_component_NuxtLink, {
                          to: `/products/${selectedOrder.value.productSlug || selectedOrder.value.productId}`,
                          target: "_blank",
                          class: "text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-500 hover:underline line-clamp-1"
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(selectedOrder.value.productName)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(selectedOrder.value.productName), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else {
                        _push3(`<p class="text-sm font-semibold text-gray-900 dark:text-white truncate"${_scopeId2}>${ssrInterpolate(selectedOrder.value.productName || _ctx.$t("admin.orders.unknown_product"))}</p>`);
                      }
                      _push3(`<div class="flex items-center gap-3 mt-1 text-xs text-gray-500"${_scopeId2}><span${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.quantity"))}: <strong class="text-gray-900 dark:text-white font-mono"${_scopeId2}>${ssrInterpolate(getOrderQuantity(selectedOrder.value))}</strong></span></div></div></div></div><div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between"${_scopeId2}><span class="text-xs text-gray-500"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.amount"))}</span><span class="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400"${_scopeId2}>${ssrInterpolate(unref(formatCurrencyAmount)(selectedOrder.value.amount, selectedOrder.value.currency))}</span></div></div><div class="p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] flex flex-col justify-between"${_scopeId2}><div${_scopeId2}><div class="flex items-center justify-between mb-3"${_scopeId2}><h4 class="text-xs font-semibold text-gray-500 uppercase tracking-wider"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.customer_info"))}</h4>`);
                      _push3(ssrRenderComponent(_component_UBadge, {
                        color: selectedOrder.value.userId ? "primary" : "neutral",
                        variant: "subtle",
                        size: "xs"
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`${ssrInterpolate(selectedOrder.value.userId ? _ctx.$t("admin.orders.modal.buyer_type_registered") : _ctx.$t("admin.orders.modal.buyer_type_guest"))}`);
                          } else {
                            return [
                              createTextVNode(toDisplayString(selectedOrder.value.userId ? _ctx.$t("admin.orders.modal.buyer_type_registered") : _ctx.$t("admin.orders.modal.buyer_type_guest")), 1)
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                      _push3(`</div>`);
                      if (selectedOrder.value.userId || selectedOrder.value.userEmail) {
                        _push3(`<div class="space-y-1.5"${_scopeId2}><div class="flex items-center gap-2"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:user-circle-fill",
                          class: "w-4 h-4 text-purple-500"
                        }, null, _parent3, _scopeId2));
                        _push3(`<span class="text-sm font-medium text-gray-900 dark:text-white"${_scopeId2}>${ssrInterpolate(selectedOrder.value.userNickname || String(selectedOrder.value.userEmail || "").split("@")[0])}</span>`);
                        if (selectedOrder.value.userId) {
                          _push3(`<span class="text-xs font-mono text-gray-400"${_scopeId2}>#${ssrInterpolate(selectedOrder.value.userId)}</span>`);
                        } else {
                          _push3(`<!---->`);
                        }
                        _push3(`</div><div class="text-xs text-gray-500 font-mono"${_scopeId2}>${ssrInterpolate(selectedOrder.value.userEmail || selectedOrder.value.contactEmail)}</div></div>`);
                      } else {
                        _push3(`<div class="space-y-1.5"${_scopeId2}><div class="flex items-center gap-2 text-xs font-mono text-gray-700 dark:text-gray-300"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:envelope-simple",
                          class: "w-4 h-4 text-gray-400"
                        }, null, _parent3, _scopeId2));
                        _push3(`<span${_scopeId2}>${ssrInterpolate(selectedOrder.value.contactEmail || _ctx.$t("admin.orders.na"))}</span></div>`);
                        if (selectedOrder.value.visitorId) {
                          _push3(`<div class="flex items-center gap-2 text-xs text-gray-500 font-mono"${_scopeId2}>`);
                          _push3(ssrRenderComponent(_component_UIcon, {
                            name: "ph:ghost",
                            class: "w-4 h-4 text-gray-400"
                          }, null, _parent3, _scopeId2));
                          _push3(`<span class="cursor-pointer hover:text-primary-500 transition-colors"${_scopeId2}>${ssrInterpolate(selectedOrder.value.visitorId)}</span></div>`);
                        } else {
                          _push3(`<!---->`);
                        }
                        _push3(`</div>`);
                      }
                      _push3(`</div><div class="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 space-y-1 text-xs"${_scopeId2}><div class="flex items-center justify-between"${_scopeId2}><span class="text-gray-500"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.payment_method"))}</span><span class="font-medium text-gray-900 dark:text-white capitalize"${_scopeId2}>${ssrInterpolate(selectedOrder.value.payMethod || _ctx.$t("admin.orders.na"))}</span></div><div class="flex items-center justify-between"${_scopeId2}><span class="text-gray-500"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.trade_no"))}</span><span class="font-mono text-gray-900 dark:text-white truncate max-w-[200px]"${ssrRenderAttr("title", selectedOrder.value.tradeNo || "")}${_scopeId2}>${ssrInterpolate(selectedOrder.value.tradeNo || _ctx.$t("admin.orders.na"))}</span></div></div></div></div>`);
                      if (selectedOrder.value.payStatus === "pending") {
                        _push3(`<div class="p-4 border border-amber-500/30 rounded-xl bg-amber-50/40 dark:bg-amber-950/20"${_scopeId2}><h3 class="text-xs font-semibold text-amber-800 dark:text-amber-300 mb-2 flex items-center gap-1.5"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:link",
                          class: "w-4 h-4"
                        }, null, _parent3, _scopeId2));
                        _push3(` ${ssrInterpolate(_ctx.$t("admin.orders.modal.payment_link_title"))}</h3><div class="space-y-3"${_scopeId2}><div class="rounded-lg border border-amber-200 dark:border-amber-900/50 bg-white/80 dark:bg-black/40 px-3 py-2"${_scopeId2}><p class="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.payment_link"))}</p><p class="text-xs font-mono text-gray-900 dark:text-white break-all select-all"${_scopeId2}>${ssrInterpolate(getFrontendPaymentUrl(selectedOrder.value.id))}</p></div><div class="flex flex-wrap gap-2"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "primary",
                          variant: "soft",
                          size: "xs",
                          icon: "ph:credit-card",
                          to: getFrontendPaymentPath(selectedOrder.value.id),
                          target: "_blank"
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(_ctx.$t("admin.orders.modal.open_payment_page"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.open_payment_page")), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "neutral",
                          variant: "outline",
                          size: "xs",
                          icon: "ph:copy",
                          onClick: ($event) => copyFrontendPaymentUrl(selectedOrder.value.id)
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(_ctx.$t("admin.orders.modal.copy_payment_link"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.copy_payment_link")), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                        _push3(`</div></div></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`<div class="p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618]"${_scopeId2}><div class="flex items-center justify-between mb-2"${_scopeId2}><h3 class="text-xs font-semibold text-gray-900 dark:text-white flex items-center gap-1.5"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: "ph:key",
                        class: "w-4 h-4 text-primary-500"
                      }, null, _parent3, _scopeId2));
                      _push3(` ${ssrInterpolate(_ctx.$t("admin.orders.modal.delivery_content"))}</h3>`);
                      if (selectedOrder.value.deliveryInfo) {
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "neutral",
                          variant: "outline",
                          size: "xs",
                          icon: "ph:copy",
                          onClick: ($event) => copyToClipboard(selectedOrder.value.deliveryInfo, unref(t)("admin.orders.modal.delivery_content"))
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(_ctx.$t("admin.orders.actions.copy_delivery"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.copy_delivery")), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div>`);
                      if (selectedOrder.value.deliveryInfo) {
                        _push3(`<div class="mb-3 p-3 rounded-lg bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-800 text-xs font-mono text-gray-800 dark:text-gray-200 whitespace-pre-wrap select-all"${_scopeId2}>${ssrInterpolate(selectedOrder.value.deliveryInfo)}</div>`);
                      } else {
                        _push3(`<div class="mb-3 p-3 rounded-lg bg-gray-50/50 dark:bg-black/10 border border-dashed border-gray-200 dark:border-gray-800 text-xs text-gray-400 text-center"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.no_delivery_info"))}</div>`);
                      }
                      if (unref(hasAdminPerm)("orders:edit")) {
                        _push3(`<div${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UFormField, {
                          label: _ctx.$t("admin.orders.modal.delivery_info_edit")
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_UTextarea, {
                                modelValue: editDeliveryInfo.value,
                                "onUpdate:modelValue": ($event) => editDeliveryInfo.value = $event,
                                rows: 2,
                                class: "text-gray-900 dark:text-white w-full text-xs font-mono",
                                placeholder: "\u4EBA\u5DE5\u5907\u6CE8\u3001\u5361\u5BC6\u6216\u8865\u53D1\u4FE1\u606F..."
                              }, null, _parent4, _scopeId3));
                            } else {
                              return [
                                createVNode(_component_UTextarea, {
                                  modelValue: editDeliveryInfo.value,
                                  "onUpdate:modelValue": ($event) => editDeliveryInfo.value = $event,
                                  rows: 2,
                                  class: "text-gray-900 dark:text-white w-full text-xs font-mono",
                                  placeholder: "\u4EBA\u5DE5\u5907\u6CE8\u3001\u5361\u5BC6\u6216\u8865\u53D1\u4FE1\u606F..."
                                }, null, 8, ["modelValue", "onUpdate:modelValue"])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                        _push3(`</div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div>`);
                      if (selectedOrder.value.metaData) {
                        _push3(`<div class="border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-[#161618]"${_scopeId2}><button type="button" class="w-full flex items-center justify-between p-4 text-xs font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition cursor-pointer"${_scopeId2}><span class="flex items-center gap-1.5"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:code-bold",
                          class: "w-4 h-4 text-gray-400"
                        }, null, _parent3, _scopeId2));
                        _push3(` ${ssrInterpolate(_ctx.$t("admin.orders.modal.meta_data"))}</span>`);
                        _push3(ssrRenderComponent(_component_UIcon, {
                          name: "ph:caret-down-bold",
                          class: ["w-3.5 h-3.5 text-gray-400 transition-transform", { "rotate-180": isMetaExpanded.value }]
                        }, null, _parent3, _scopeId2));
                        _push3(`</button>`);
                        if (isMetaExpanded.value) {
                          _push3(`<div class="p-4 pt-0 border-t border-gray-100 dark:border-gray-800/80"${_scopeId2}><div class="flex justify-end mb-2"${_scopeId2}>`);
                          _push3(ssrRenderComponent(_component_UButton, {
                            color: "neutral",
                            variant: "ghost",
                            size: "xs",
                            icon: "ph:copy",
                            onClick: ($event) => copyToClipboard(formatMetaData(selectedOrder.value.metaData), unref(t)("admin.orders.modal.meta_data"))
                          }, null, _parent3, _scopeId2));
                          _push3(`</div><pre class="text-xs text-gray-700 dark:text-gray-300 overflow-auto whitespace-pre-wrap font-mono p-3 bg-gray-50 dark:bg-black/30 rounded-lg max-h-60"${_scopeId2}>${ssrInterpolate(formatMetaData(selectedOrder.value.metaData))}</pre></div>`);
                        } else {
                          _push3(`<!---->`);
                        }
                        _push3(`</div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      if (unref(hasAdminPerm)("orders:edit")) {
                        _push3(`<div class="p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618]"${_scopeId2}><h3 class="text-xs font-semibold text-gray-900 dark:text-white mb-2"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.fulfillment_title"))}</h3><p class="text-[11px] text-gray-400 mb-3"${_scopeId2}>${ssrInterpolate(_ctx.$t("admin.orders.modal.status_notice"))}</p><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UFormField, {
                          label: _ctx.$t("admin.orders.modal.update_fulfillment")
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_USelect, {
                                modelValue: editStatus.value,
                                "onUpdate:modelValue": ($event) => editStatus.value = $event,
                                class: "w-full text-xs",
                                items: orderStatusOptions.value
                              }, null, _parent4, _scopeId3));
                            } else {
                              return [
                                createVNode(_component_USelect, {
                                  modelValue: editStatus.value,
                                  "onUpdate:modelValue": ($event) => editStatus.value = $event,
                                  class: "w-full text-xs",
                                  items: orderStatusOptions.value
                                }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                        _push3(ssrRenderComponent(_component_UFormField, {
                          label: _ctx.$t("admin.orders.modal.update_payment")
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(ssrRenderComponent(_component_USelect, {
                                modelValue: editPayStatus.value,
                                "onUpdate:modelValue": ($event) => editPayStatus.value = $event,
                                class: "w-full text-xs",
                                items: payStatusOptions.value
                              }, null, _parent4, _scopeId3));
                            } else {
                              return [
                                createVNode(_component_USelect, {
                                  modelValue: editPayStatus.value,
                                  "onUpdate:modelValue": ($event) => editPayStatus.value = $event,
                                  class: "w-full text-xs",
                                  items: payStatusOptions.value
                                }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                        _push3(`</div><div class="flex justify-end mt-4"${_scopeId2}>`);
                        _push3(ssrRenderComponent(_component_UButton, {
                          color: "primary",
                          loading: isSaving.value,
                          onClick: saveOrderForm
                        }, {
                          default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                            if (_push4) {
                              _push4(`${ssrInterpolate(_ctx.$t("admin.orders.modal.update_order"))}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.update_order")), 1)
                              ];
                            }
                          }),
                          _: 1
                        }, _parent3, _scopeId2));
                        _push3(`</div></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(`</div>`);
                    } else {
                      _push3(`<!---->`);
                    }
                  } else {
                    return [
                      selectedOrder.value ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "space-y-5 p-6"
                      }, [
                        createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-gray-200/80 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-black/20" }, [
                          createVNode("div", { class: "flex items-center gap-3" }, [
                            createVNode("div", { class: "p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0" }, [
                              createVNode(_component_UIcon, {
                                name: "ph:receipt-bold",
                                class: "w-6 h-6"
                              })
                            ]),
                            createVNode("div", null, [
                              createVNode("div", { class: "flex items-center gap-2" }, [
                                createVNode("span", { class: "text-base font-mono font-bold text-gray-900 dark:text-white" }, toDisplayString(selectedOrder.value.id), 1),
                                createVNode(_component_UButton, {
                                  color: "neutral",
                                  variant: "ghost",
                                  icon: "ph:copy-simple",
                                  size: "xs",
                                  onClick: ($event) => copyToClipboard(selectedOrder.value.id, unref(t)("admin.orders.modal.order_id"))
                                }, null, 8, ["onClick"]),
                                selectedOrder.value.source ? (openBlock(), createBlock(_component_UBadge, {
                                  key: 0,
                                  variant: "subtle",
                                  color: "neutral",
                                  size: "sm",
                                  class: "font-mono text-[10px]"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedOrder.value.source), 1)
                                  ]),
                                  _: 1
                                })) : createCommentVNode("", true)
                              ]),
                              createVNode("div", { class: "flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-500" }, [
                                createVNode("span", null, toDisplayString(_ctx.$t("admin.orders.modal.created_at")) + ": " + toDisplayString(unref(formatDateTime)(selectedOrder.value.createdAt)), 1),
                                selectedOrder.value.paidAt ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "text-emerald-600 dark:text-emerald-400"
                                }, "\u2022 " + toDisplayString(_ctx.$t("admin.orders.modal.paid_at")) + ": " + toDisplayString(unref(formatDateTime)(selectedOrder.value.paidAt)), 1)) : createCommentVNode("", true)
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                            createVNode(_component_UBadge, {
                              color: getPayStatusColor(selectedOrder.value.payStatus),
                              variant: "subtle",
                              size: "md",
                              class: "capitalize font-medium px-2.5 py-1"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.payment_label")) + ": " + toDisplayString(getPayStatusLabel(selectedOrder.value.payStatus)), 1)
                              ]),
                              _: 1
                            }, 8, ["color"]),
                            createVNode(_component_UBadge, {
                              color: getStatusColor(selectedOrder.value.status),
                              variant: "subtle",
                              size: "md",
                              class: "capitalize font-medium px-2.5 py-1"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.fulfillment_label")) + ": " + toDisplayString(getStatusLabel(selectedOrder.value.status)), 1)
                              ]),
                              _: 1
                            }, 8, ["color"])
                          ])
                        ]),
                        unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "flex flex-wrap items-center justify-between gap-2 p-3 bg-gray-50 dark:bg-[#161618] rounded-xl border border-gray-200 dark:border-gray-800"
                        }, [
                          createVNode("span", { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, toDisplayString(_ctx.$t("admin.common.actions")) + "\uFF1A", 1),
                          createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                            createVNode(_component_UButton, {
                              color: "neutral",
                              variant: "outline",
                              size: "xs",
                              icon: "ph:arrows-clockwise",
                              loading: isReconciling.value,
                              onClick: ($event) => reconcileOrder(selectedOrder.value)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.reconcile")), 1)
                              ]),
                              _: 1
                            }, 8, ["loading", "onClick"]),
                            selectedOrder.value.payStatus === "pending" ? (openBlock(), createBlock(_component_UButton, {
                              key: 0,
                              color: "success",
                              variant: "soft",
                              size: "xs",
                              icon: "ph:check-circle",
                              loading: isActionWorking.value,
                              onClick: ($event) => markOrderPaid(selectedOrder.value)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.mark_paid")), 1)
                              ]),
                              _: 1
                            }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                            selectedOrder.value.payStatus === "pending" ? (openBlock(), createBlock(_component_UButton, {
                              key: 1,
                              color: "neutral",
                              variant: "ghost",
                              size: "xs",
                              icon: "ph:x-circle",
                              loading: isActionWorking.value,
                              onClick: ($event) => cancelOrder(selectedOrder.value)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.cancel")), 1)
                              ]),
                              _: 1
                            }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                            selectedOrder.value.payStatus === "paid" ? (openBlock(), createBlock(_component_UButton, {
                              key: 2,
                              color: "primary",
                              variant: "soft",
                              size: "xs",
                              icon: "ph:paper-plane-tilt",
                              loading: isFulfilling.value,
                              onClick: ($event) => fulfillOrderAction(selectedOrder.value)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.fulfill")), 1)
                              ]),
                              _: 1
                            }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                            selectedOrder.value.status === "deleted" || selectedOrder.value.payStatus === "deleted" ? (openBlock(), createBlock(_component_UButton, {
                              key: 3,
                              color: "success",
                              variant: "outline",
                              size: "xs",
                              icon: "ph:arrow-u-up-left",
                              loading: isActionWorking.value,
                              onClick: ($event) => restoreOrder(selectedOrder.value)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.restore")), 1)
                              ]),
                              _: 1
                            }, 8, ["loading", "onClick"])) : (openBlock(), createBlock(_component_UButton, {
                              key: 4,
                              color: "error",
                              variant: "ghost",
                              size: "xs",
                              icon: "ph:trash",
                              loading: isActionWorking.value,
                              onClick: ($event) => trashOrder(selectedOrder.value)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.trash")), 1)
                              ]),
                              _: 1
                            }, 8, ["loading", "onClick"]))
                          ])
                        ])) : createCommentVNode("", true),
                        createVNode(_component_OrderRefundPanel, {
                          "order-id": selectedOrder.value.id,
                          "pay-status": selectedOrder.value.payStatus,
                          "order-amount": selectedOrder.value.amount,
                          "order-currency": selectedOrder.value.currency,
                          admin: "",
                          "can-edit": unref(hasAdminPerm)("orders:edit"),
                          onUpdated: ($event) => {
                            onRequestUpdated("refunds");
                            fetchFullOrderDetail(selectedOrder.value.id);
                          }
                        }, null, 8, ["order-id", "pay-status", "order-amount", "order-currency", "can-edit", "onUpdated"]),
                        (openBlock(), createBlock(OrderInvoicePanel, {
                          key: `invoice-${selectedOrder.value.id}`,
                          "order-id": selectedOrder.value.id,
                          admin: "",
                          "can-edit": unref(hasAdminPerm)("orders:edit"),
                          onUpdated: ($event) => {
                            onRequestUpdated("invoices");
                            fetchFullOrderDetail(selectedOrder.value.id);
                          }
                        }, null, 8, ["order-id", "can-edit", "onUpdated"])),
                        createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                          createVNode("div", { class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] flex flex-col justify-between" }, [
                            createVNode("div", null, [
                              createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                                createVNode("h4", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider" }, toDisplayString(_ctx.$t("admin.orders.modal.product_info")), 1),
                                selectedOrder.value.productType ? (openBlock(), createBlock(_component_UBadge, {
                                  key: 0,
                                  variant: "subtle",
                                  color: "neutral",
                                  size: "xs",
                                  class: "font-mono uppercase"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedOrder.value.productType), 1)
                                  ]),
                                  _: 1
                                })) : createCommentVNode("", true)
                              ]),
                              createVNode("div", { class: "flex items-center gap-3" }, [
                                createVNode("div", { class: "w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0 border border-gray-200 dark:border-gray-800 flex items-center justify-center" }, [
                                  selectedOrder.value.productImage ? (openBlock(), createBlock("img", {
                                    key: 0,
                                    src: unref(buildImageProxyUrl)(selectedOrder.value.productImage),
                                    alt: selectedOrder.value.productName || "",
                                    class: "w-full h-full object-cover"
                                  }, null, 8, ["src", "alt"])) : (openBlock(), createBlock(_component_UIcon, {
                                    key: 1,
                                    name: "ph:package",
                                    class: "w-6 h-6 text-gray-400"
                                  }))
                                ]),
                                createVNode("div", { class: "min-w-0 flex-1" }, [
                                  selectedOrder.value.productId ? (openBlock(), createBlock(_component_NuxtLink, {
                                    key: 0,
                                    to: `/products/${selectedOrder.value.productSlug || selectedOrder.value.productId}`,
                                    target: "_blank",
                                    class: "text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-500 hover:underline line-clamp-1"
                                  }, {
                                    default: withCtx(() => [
                                      createTextVNode(toDisplayString(selectedOrder.value.productName), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["to"])) : (openBlock(), createBlock("p", {
                                    key: 1,
                                    class: "text-sm font-semibold text-gray-900 dark:text-white truncate"
                                  }, toDisplayString(selectedOrder.value.productName || _ctx.$t("admin.orders.unknown_product")), 1)),
                                  createVNode("div", { class: "flex items-center gap-3 mt-1 text-xs text-gray-500" }, [
                                    createVNode("span", null, [
                                      createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.quantity")) + ": ", 1),
                                      createVNode("strong", { class: "text-gray-900 dark:text-white font-mono" }, toDisplayString(getOrderQuantity(selectedOrder.value)), 1)
                                    ])
                                  ])
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between" }, [
                              createVNode("span", { class: "text-xs text-gray-500" }, toDisplayString(_ctx.$t("admin.orders.modal.amount")), 1),
                              createVNode("span", { class: "text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400" }, toDisplayString(unref(formatCurrencyAmount)(selectedOrder.value.amount, selectedOrder.value.currency)), 1)
                            ])
                          ]),
                          createVNode("div", { class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] flex flex-col justify-between" }, [
                            createVNode("div", null, [
                              createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                                createVNode("h4", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider" }, toDisplayString(_ctx.$t("admin.orders.modal.customer_info")), 1),
                                createVNode(_component_UBadge, {
                                  color: selectedOrder.value.userId ? "primary" : "neutral",
                                  variant: "subtle",
                                  size: "xs"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedOrder.value.userId ? _ctx.$t("admin.orders.modal.buyer_type_registered") : _ctx.$t("admin.orders.modal.buyer_type_guest")), 1)
                                  ]),
                                  _: 1
                                }, 8, ["color"])
                              ]),
                              selectedOrder.value.userId || selectedOrder.value.userEmail ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "space-y-1.5"
                              }, [
                                createVNode("div", { class: "flex items-center gap-2" }, [
                                  createVNode(_component_UIcon, {
                                    name: "ph:user-circle-fill",
                                    class: "w-4 h-4 text-purple-500"
                                  }),
                                  createVNode("span", { class: "text-sm font-medium text-gray-900 dark:text-white" }, toDisplayString(selectedOrder.value.userNickname || String(selectedOrder.value.userEmail || "").split("@")[0]), 1),
                                  selectedOrder.value.userId ? (openBlock(), createBlock("span", {
                                    key: 0,
                                    class: "text-xs font-mono text-gray-400"
                                  }, "#" + toDisplayString(selectedOrder.value.userId), 1)) : createCommentVNode("", true)
                                ]),
                                createVNode("div", { class: "text-xs text-gray-500 font-mono" }, toDisplayString(selectedOrder.value.userEmail || selectedOrder.value.contactEmail), 1)
                              ])) : (openBlock(), createBlock("div", {
                                key: 1,
                                class: "space-y-1.5"
                              }, [
                                createVNode("div", { class: "flex items-center gap-2 text-xs font-mono text-gray-700 dark:text-gray-300" }, [
                                  createVNode(_component_UIcon, {
                                    name: "ph:envelope-simple",
                                    class: "w-4 h-4 text-gray-400"
                                  }),
                                  createVNode("span", null, toDisplayString(selectedOrder.value.contactEmail || _ctx.$t("admin.orders.na")), 1)
                                ]),
                                selectedOrder.value.visitorId ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "flex items-center gap-2 text-xs text-gray-500 font-mono"
                                }, [
                                  createVNode(_component_UIcon, {
                                    name: "ph:ghost",
                                    class: "w-4 h-4 text-gray-400"
                                  }),
                                  createVNode("span", {
                                    class: "cursor-pointer hover:text-primary-500 transition-colors",
                                    onClick: ($event) => copyVisitorId(selectedOrder.value.visitorId)
                                  }, toDisplayString(selectedOrder.value.visitorId), 9, ["onClick"])
                                ])) : createCommentVNode("", true)
                              ]))
                            ]),
                            createVNode("div", { class: "mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 space-y-1 text-xs" }, [
                              createVNode("div", { class: "flex items-center justify-between" }, [
                                createVNode("span", { class: "text-gray-500" }, toDisplayString(_ctx.$t("admin.orders.modal.payment_method")), 1),
                                createVNode("span", { class: "font-medium text-gray-900 dark:text-white capitalize" }, toDisplayString(selectedOrder.value.payMethod || _ctx.$t("admin.orders.na")), 1)
                              ]),
                              createVNode("div", { class: "flex items-center justify-between" }, [
                                createVNode("span", { class: "text-gray-500" }, toDisplayString(_ctx.$t("admin.orders.modal.trade_no")), 1),
                                createVNode("span", {
                                  class: "font-mono text-gray-900 dark:text-white truncate max-w-[200px]",
                                  title: selectedOrder.value.tradeNo || ""
                                }, toDisplayString(selectedOrder.value.tradeNo || _ctx.$t("admin.orders.na")), 9, ["title"])
                              ])
                            ])
                          ])
                        ]),
                        selectedOrder.value.payStatus === "pending" ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "p-4 border border-amber-500/30 rounded-xl bg-amber-50/40 dark:bg-amber-950/20"
                        }, [
                          createVNode("h3", { class: "text-xs font-semibold text-amber-800 dark:text-amber-300 mb-2 flex items-center gap-1.5" }, [
                            createVNode(_component_UIcon, {
                              name: "ph:link",
                              class: "w-4 h-4"
                            }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.modal.payment_link_title")), 1)
                          ]),
                          createVNode("div", { class: "space-y-3" }, [
                            createVNode("div", { class: "rounded-lg border border-amber-200 dark:border-amber-900/50 bg-white/80 dark:bg-black/40 px-3 py-2" }, [
                              createVNode("p", { class: "text-[10px] text-gray-500 dark:text-gray-400 mb-0.5" }, toDisplayString(_ctx.$t("admin.orders.modal.payment_link")), 1),
                              createVNode("p", { class: "text-xs font-mono text-gray-900 dark:text-white break-all select-all" }, toDisplayString(getFrontendPaymentUrl(selectedOrder.value.id)), 1)
                            ]),
                            createVNode("div", { class: "flex flex-wrap gap-2" }, [
                              createVNode(_component_UButton, {
                                color: "primary",
                                variant: "soft",
                                size: "xs",
                                icon: "ph:credit-card",
                                to: getFrontendPaymentPath(selectedOrder.value.id),
                                target: "_blank"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.open_payment_page")), 1)
                                ]),
                                _: 1
                              }, 8, ["to"]),
                              createVNode(_component_UButton, {
                                color: "neutral",
                                variant: "outline",
                                size: "xs",
                                icon: "ph:copy",
                                onClick: ($event) => copyFrontendPaymentUrl(selectedOrder.value.id)
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.copy_payment_link")), 1)
                                ]),
                                _: 1
                              }, 8, ["onClick"])
                            ])
                          ])
                        ])) : createCommentVNode("", true),
                        createVNode("div", { class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618]" }, [
                          createVNode("div", { class: "flex items-center justify-between mb-2" }, [
                            createVNode("h3", { class: "text-xs font-semibold text-gray-900 dark:text-white flex items-center gap-1.5" }, [
                              createVNode(_component_UIcon, {
                                name: "ph:key",
                                class: "w-4 h-4 text-primary-500"
                              }),
                              createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.modal.delivery_content")), 1)
                            ]),
                            selectedOrder.value.deliveryInfo ? (openBlock(), createBlock(_component_UButton, {
                              key: 0,
                              color: "neutral",
                              variant: "outline",
                              size: "xs",
                              icon: "ph:copy",
                              onClick: ($event) => copyToClipboard(selectedOrder.value.deliveryInfo, unref(t)("admin.orders.modal.delivery_content"))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.copy_delivery")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])) : createCommentVNode("", true)
                          ]),
                          selectedOrder.value.deliveryInfo ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "mb-3 p-3 rounded-lg bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-800 text-xs font-mono text-gray-800 dark:text-gray-200 whitespace-pre-wrap select-all"
                          }, toDisplayString(selectedOrder.value.deliveryInfo), 1)) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "mb-3 p-3 rounded-lg bg-gray-50/50 dark:bg-black/10 border border-dashed border-gray-200 dark:border-gray-800 text-xs text-gray-400 text-center"
                          }, toDisplayString(_ctx.$t("admin.orders.modal.no_delivery_info")), 1)),
                          unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock("div", { key: 2 }, [
                            createVNode(_component_UFormField, {
                              label: _ctx.$t("admin.orders.modal.delivery_info_edit")
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_UTextarea, {
                                  modelValue: editDeliveryInfo.value,
                                  "onUpdate:modelValue": ($event) => editDeliveryInfo.value = $event,
                                  rows: 2,
                                  class: "text-gray-900 dark:text-white w-full text-xs font-mono",
                                  placeholder: "\u4EBA\u5DE5\u5907\u6CE8\u3001\u5361\u5BC6\u6216\u8865\u53D1\u4FE1\u606F..."
                                }, null, 8, ["modelValue", "onUpdate:modelValue"])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ])) : createCommentVNode("", true)
                        ]),
                        selectedOrder.value.metaData ? (openBlock(), createBlock("div", {
                          key: 2,
                          class: "border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-[#161618]"
                        }, [
                          createVNode("button", {
                            type: "button",
                            class: "w-full flex items-center justify-between p-4 text-xs font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition cursor-pointer",
                            onClick: ($event) => isMetaExpanded.value = !isMetaExpanded.value
                          }, [
                            createVNode("span", { class: "flex items-center gap-1.5" }, [
                              createVNode(_component_UIcon, {
                                name: "ph:code-bold",
                                class: "w-4 h-4 text-gray-400"
                              }),
                              createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.modal.meta_data")), 1)
                            ]),
                            createVNode(_component_UIcon, {
                              name: "ph:caret-down-bold",
                              class: ["w-3.5 h-3.5 text-gray-400 transition-transform", { "rotate-180": isMetaExpanded.value }]
                            }, null, 8, ["class"])
                          ], 8, ["onClick"]),
                          isMetaExpanded.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "p-4 pt-0 border-t border-gray-100 dark:border-gray-800/80"
                          }, [
                            createVNode("div", { class: "flex justify-end mb-2" }, [
                              createVNode(_component_UButton, {
                                color: "neutral",
                                variant: "ghost",
                                size: "xs",
                                icon: "ph:copy",
                                onClick: ($event) => copyToClipboard(formatMetaData(selectedOrder.value.metaData), unref(t)("admin.orders.modal.meta_data"))
                              }, null, 8, ["onClick"])
                            ]),
                            createVNode("pre", { class: "text-xs text-gray-700 dark:text-gray-300 overflow-auto whitespace-pre-wrap font-mono p-3 bg-gray-50 dark:bg-black/30 rounded-lg max-h-60" }, toDisplayString(formatMetaData(selectedOrder.value.metaData)), 1)
                          ])) : createCommentVNode("", true)
                        ])) : createCommentVNode("", true),
                        unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock("div", {
                          key: 3,
                          class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618]"
                        }, [
                          createVNode("h3", { class: "text-xs font-semibold text-gray-900 dark:text-white mb-2" }, toDisplayString(_ctx.$t("admin.orders.modal.fulfillment_title")), 1),
                          createVNode("p", { class: "text-[11px] text-gray-400 mb-3" }, toDisplayString(_ctx.$t("admin.orders.modal.status_notice")), 1),
                          createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, [
                            createVNode(_component_UFormField, {
                              label: _ctx.$t("admin.orders.modal.update_fulfillment")
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_USelect, {
                                  modelValue: editStatus.value,
                                  "onUpdate:modelValue": ($event) => editStatus.value = $event,
                                  class: "w-full text-xs",
                                  items: orderStatusOptions.value
                                }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_UFormField, {
                              label: _ctx.$t("admin.orders.modal.update_payment")
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_USelect, {
                                  modelValue: editPayStatus.value,
                                  "onUpdate:modelValue": ($event) => editPayStatus.value = $event,
                                  class: "w-full text-xs",
                                  items: payStatusOptions.value
                                }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                              ]),
                              _: 1
                            }, 8, ["label"])
                          ]),
                          createVNode("div", { class: "flex justify-end mt-4" }, [
                            createVNode(_component_UButton, {
                              color: "primary",
                              loading: isSaving.value,
                              onClick: saveOrderForm
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.update_order")), 1)
                              ]),
                              _: 1
                            }, 8, ["loading"])
                          ])
                        ])) : createCommentVNode("", true)
                      ])) : createCommentVNode("", true)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(AdminOrdersManualOrderModal, {
                modelValue: isManualOrderOpen.value,
                "onUpdate:modelValue": ($event) => isManualOrderOpen.value = $event,
                onSuccess: handleManualOrderSuccess
              }, null, _parent2, _scopeId));
            } else {
              return [
                createVNode("div", { class: "bg-white dark:bg-[#121214] border border-gray-200/70 dark:border-gray-800/60 rounded-2xl shadow-sm overflow-hidden flex flex-col flex-1 min-h-0" }, [
                  createVNode("div", { class: "px-4 py-2.5 border-b border-gray-200/70 dark:border-gray-800/60 bg-gray-50/50 dark:bg-[#18181b]/30 flex flex-wrap items-center justify-between gap-2.5 shrink-0" }, [
                    createVNode("div", { class: "flex items-center gap-1 overflow-x-auto custom-scrollbar" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(payStatusPills.value, (pill) => {
                        return openBlock(), createBlock("button", {
                          key: pill.value,
                          type: "button",
                          class: ["flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition shrink-0 cursor-pointer select-none", activePayStatus.value === pill.value ? "bg-white dark:bg-[#1e1e24] text-gray-900 dark:text-white ring-1 ring-gray-200 dark:ring-gray-700 font-semibold shadow-2xs" : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/80 dark:hover:bg-white/[0.04]"],
                          onClick: ($event) => selectPayStatus(pill.value)
                        }, [
                          pill.dotColor ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: ["w-1.5 h-1.5 rounded-full shrink-0", pill.dotColor]
                          }, null, 2)) : createCommentVNode("", true),
                          createVNode("span", null, toDisplayString(pill.label), 1),
                          pill.count !== void 0 ? (openBlock(), createBlock("span", {
                            key: 1,
                            class: "text-[10px] font-mono opacity-75"
                          }, toDisplayString(pill.count), 1)) : createCommentVNode("", true)
                        ], 10, ["onClick"]);
                      }), 128)),
                      createVNode("div", { class: "h-3.5 w-px bg-gray-200 dark:bg-gray-800 mx-0.5 shrink-0" }),
                      createVNode("button", {
                        type: "button",
                        class: ["flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition shrink-0 cursor-pointer select-none", activePayStatus.value === "deleted" ? "bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 ring-1 ring-red-500/30 font-semibold" : "text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50/50 dark:hover:bg-red-950/20"],
                        onClick: ($event) => selectPayStatus("deleted")
                      }, [
                        createVNode(_component_UIcon, {
                          name: "ph:trash",
                          class: "w-3.5 h-3.5 shrink-0"
                        }),
                        createVNode("span", null, toDisplayString(_ctx.$t("admin.orders.pay_status_deleted")), 1),
                        createVNode("span", { class: "text-[10px] font-mono opacity-75" }, toDisplayString(stats.value.deleted), 1)
                      ], 10, ["onClick"])
                    ]),
                    createVNode("div", { class: "flex items-center gap-2 flex-wrap sm:flex-nowrap w-full xl:w-auto justify-end" }, [
                      createVNode(_component_USelect, {
                        modelValue: activeFulfillmentStatus.value,
                        "onUpdate:modelValue": [($event) => activeFulfillmentStatus.value = $event, () => {
                          page.value = 1;
                        }],
                        items: fulfillmentFilterOptions.value,
                        class: "w-32 text-xs shrink-0",
                        size: "sm"
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "items"]),
                      createVNode(_component_UInput, {
                        modelValue: searchInput.value,
                        "onUpdate:modelValue": ($event) => searchInput.value = $event,
                        icon: "ph:magnifying-glass",
                        placeholder: _ctx.$t("admin.orders.search", "\u641C\u7D22\u5355\u53F7\u3001\u90AE\u7BB1\u3001\u5546\u54C1..."),
                        size: "sm",
                        class: "w-full sm:w-60 text-xs"
                      }, createSlots({ _: 2 }, [
                        searchInput.value ? {
                          name: "trailing",
                          fn: withCtx(() => [
                            createVNode("button", {
                              type: "button",
                              class: "text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer",
                              onClick: ($event) => searchInput.value = ""
                            }, [
                              createVNode(_component_UIcon, {
                                name: "ph:x-circle-fill",
                                class: "w-3.5 h-3.5"
                              })
                            ], 8, ["onClick"])
                          ]),
                          key: "0"
                        } : void 0
                      ]), 1032, ["modelValue", "onUpdate:modelValue", "placeholder"]),
                      isFiltered.value ? (openBlock(), createBlock(_component_UButton, {
                        key: 0,
                        color: "neutral",
                        variant: "ghost",
                        size: "sm",
                        icon: "ph:arrow-counter-clockwise",
                        title: _ctx.$t("admin.orders.reset_filters"),
                        onClick: resetFilters
                      }, null, 8, ["title"])) : createCommentVNode("", true),
                      createVNode(_component_UButton, {
                        color: "neutral",
                        variant: "outline",
                        icon: "ph:arrows-clockwise",
                        size: "sm",
                        loading: unref(pending),
                        class: "hover:bg-gray-50 dark:hover:bg-gray-800 shrink-0",
                        onClick: () => unref(refresh)()
                      }, null, 8, ["loading", "onClick"])
                    ])
                  ]),
                  createVNode("div", { class: "flex-1 overflow-auto custom-scrollbar" }, [
                    createVNode(_component_UTable, {
                      columns: columns.value,
                      data: paginatedOrders.value,
                      loading: unref(pending),
                      sticky: "",
                      class: "min-w-full"
                    }, {
                      "id-cell": withCtx(({ row }) => [
                        createVNode("div", { class: "flex flex-col min-w-[160px] py-0.5" }, [
                          createVNode("span", {
                            class: "text-sm font-mono font-medium text-gray-900 dark:text-white cursor-pointer hover:text-primary-500 transition-colors flex items-center gap-1.5",
                            title: row.original.id,
                            onClick: ($event) => copyToClipboard(row.original.id, unref(t)("admin.orders.modal.order_id"))
                          }, [
                            createTextVNode(toDisplayString(row.original.id) + " ", 1),
                            createVNode(_component_UIcon, {
                              name: "ph:copy-simple",
                              class: "w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-primary-500 transition-opacity"
                            })
                          ], 8, ["title", "onClick"]),
                          row.original.payMethod || row.original.tradeNo ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "flex items-center gap-1.5 mt-1 text-xs text-gray-500"
                          }, [
                            row.original.payMethod ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "capitalize px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800/80 rounded text-[10px] font-medium text-gray-600 dark:text-gray-300"
                            }, toDisplayString(row.original.payMethod), 1)) : createCommentVNode("", true),
                            row.original.tradeNo ? (openBlock(), createBlock(Fragment, { key: 1 }, [
                              createVNode("span", { class: "text-gray-400" }, "\u2022"),
                              createVNode(_component_UIcon, {
                                name: "ph:receipt",
                                class: "w-3.5 h-3.5 text-gray-400 shrink-0"
                              }),
                              createVNode("span", {
                                class: "font-mono text-[11px] truncate max-w-[120px] cursor-pointer hover:text-primary-500 transition-colors",
                                title: _ctx.$t("admin.orders.modal.trade_no") + ": " + row.original.tradeNo,
                                onClick: ($event) => copyToClipboard(row.original.tradeNo, unref(t)("admin.orders.modal.trade_no"))
                              }, toDisplayString(row.original.tradeNo), 9, ["title", "onClick"])
                            ], 64)) : createCommentVNode("", true)
                          ])) : createCommentVNode("", true)
                        ])
                      ]),
                      "productName-cell": withCtx(({ row }) => [
                        createVNode("div", { class: "flex items-center gap-3 py-0.5" }, [
                          createVNode("div", { class: "w-10 h-10 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0 flex items-center justify-center border border-gray-200/80 dark:border-gray-800 shadow-2xs" }, [
                            row.original.productImage ? (openBlock(), createBlock("img", {
                              key: 0,
                              src: unref(buildImageProxyUrl)(row.original.productImage),
                              alt: row.original.productName || "",
                              class: "w-full h-full object-cover"
                            }, null, 8, ["src", "alt"])) : (openBlock(), createBlock(_component_UIcon, {
                              key: 1,
                              name: "ph:package",
                              class: "text-gray-400 w-5 h-5"
                            }))
                          ]),
                          createVNode("div", { class: "flex flex-col min-w-0" }, [
                            row.original.productId ? (openBlock(), createBlock(_component_NuxtLink, {
                              key: 0,
                              to: `/products/${row.original.productSlug || row.original.productId}`,
                              target: "_blank",
                              class: "text-sm font-medium text-gray-900 dark:text-white hover:text-primary-500 hover:underline truncate",
                              title: row.original.productName || void 0
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(row.original.productName), 1)
                              ]),
                              _: 2
                            }, 1032, ["to", "title"])) : (openBlock(), createBlock("span", {
                              key: 1,
                              class: "text-sm font-medium text-gray-900 dark:text-white truncate"
                            }, toDisplayString(row.original.productName || _ctx.$t("admin.orders.unknown_product")), 1)),
                            createVNode("div", { class: "flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400" }, [
                              row.original.productType ? (openBlock(), createBlock("span", {
                                key: 0,
                                class: "capitalize px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-[10px] font-mono"
                              }, toDisplayString(row.original.productType), 1)) : createCommentVNode("", true),
                              createVNode("span", { class: "text-emerald-500 font-semibold font-mono" }, toDisplayString(unref(formatCurrencyAmount)(row.original.amount, row.original.currency)), 1)
                            ])
                          ])
                        ])
                      ]),
                      "user-cell": withCtx(({ row }) => [
                        createVNode("div", { class: "flex flex-col py-0.5" }, [
                          row.original.userEmail || row.original.userId ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                            createVNode("span", { class: "text-sm font-medium text-gray-900 dark:text-white flex items-center gap-1.5" }, [
                              createVNode(_component_UIcon, {
                                name: "ph:user-circle-fill",
                                class: "w-4 h-4 text-purple-500 shrink-0"
                              }),
                              createTextVNode(" " + toDisplayString(row.original.userNickname || String(row.original.userEmail || "").split("@")[0]), 1)
                            ]),
                            createVNode("span", { class: "text-xs text-gray-500 mt-0.5 font-mono" }, toDisplayString(row.original.userEmail || row.original.contactEmail), 1)
                          ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                            createVNode("span", { class: "text-sm text-gray-700 dark:text-gray-300 font-mono" }, toDisplayString(row.original.contactEmail || _ctx.$t("admin.orders.na")), 1),
                            createVNode("div", { class: "flex items-center gap-1.5 mt-0.5" }, [
                              createVNode(_component_UIcon, {
                                name: "ph:ghost",
                                class: "w-3.5 h-3.5 text-gray-400 shrink-0"
                              }),
                              row.original.visitorId ? (openBlock(), createBlock("span", {
                                key: 0,
                                class: "text-xs text-gray-500 font-mono cursor-pointer hover:text-primary-500 transition-colors",
                                title: String(row.original.visitorId),
                                onClick: ($event) => copyVisitorId(String(row.original.visitorId))
                              }, toDisplayString(String(row.original.visitorId).substring(0, 8)) + "... ", 9, ["title", "onClick"])) : (openBlock(), createBlock("span", {
                                key: 1,
                                class: "text-xs text-gray-400"
                              }, toDisplayString(_ctx.$t("admin.orders.no_visitor_id")), 1))
                            ])
                          ], 64))
                        ])
                      ]),
                      "actions-cell": withCtx(({ row }) => [
                        createVNode("div", { class: "flex items-center justify-end gap-2 py-0.5" }, [
                          createVNode("div", { class: "flex flex-col items-end" }, [
                            createVNode("span", { class: "text-xs text-gray-400 dark:text-gray-500 mb-1 font-mono" }, toDisplayString(unref(formatDateTime)(row.original.createdAt)), 1),
                            createVNode("div", { class: "flex items-center gap-1.5" }, [
                              createVNode(_component_UBadge, {
                                color: getPayStatusColor(String(row.original.payStatus || "pending")),
                                variant: "subtle",
                                class: "capitalize whitespace-nowrap text-[11px] px-2 py-0.5 font-medium",
                                title: _ctx.$t("admin.orders.payment_label") + ": " + (row.original.payStatus || "pending")
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(getPayStatusLabel(row.original.payStatus)), 1)
                                ]),
                                _: 2
                              }, 1032, ["color", "title"]),
                              createVNode(_component_UBadge, {
                                color: getStatusColor(String(row.original.status || "none")),
                                variant: "subtle",
                                class: "capitalize whitespace-nowrap text-[11px] px-2 py-0.5 font-medium",
                                title: _ctx.$t("admin.orders.fulfillment_label") + ": " + (row.original.status || "none")
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(getStatusLabel(row.original.status)), 1)
                                ]),
                                _: 2
                              }, 1032, ["color", "title"])
                            ])
                          ]),
                          createVNode("div", { class: "flex items-center gap-1 pl-1" }, [
                            createVNode(_component_UButton, {
                              color: "neutral",
                              variant: "ghost",
                              icon: "ph:eye",
                              size: "sm",
                              class: "hover:bg-gray-100 dark:hover:bg-gray-800",
                              title: _ctx.$t("admin.orders.modal.title"),
                              onClick: ($event) => viewDetails(row.original)
                            }, null, 8, ["title", "onClick"]),
                            activePayStatus.value === "deleted" ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                              unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                                key: 0,
                                color: "success",
                                variant: "ghost",
                                icon: "ph:arrow-u-up-left",
                                size: "sm",
                                loading: actionLoadingId.value === row.original.id,
                                title: _ctx.$t("admin.orders.actions.restore"),
                                onClick: ($event) => restoreOrder(row.original)
                              }, null, 8, ["loading", "title", "onClick"])) : createCommentVNode("", true),
                              unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                                key: 1,
                                color: "error",
                                variant: "ghost",
                                icon: "ph:trash-simple-bold",
                                size: "sm",
                                loading: actionLoadingId.value === row.original.id,
                                disabled: row.original.payStatus === "paid",
                                title: row.original.payStatus === "paid" ? "\u5DF2\u652F\u4ED8\u8BA2\u5355\u4E0D\u53EF\u5F7B\u5E95\u5220\u9664" : _ctx.$t("admin.orders.actions.hard_delete"),
                                onClick: ($event) => hardDeleteOrder(row.original)
                              }, null, 8, ["loading", "disabled", "title", "onClick"])) : createCommentVNode("", true)
                            ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                              unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                                key: 0,
                                color: "neutral",
                                variant: "ghost",
                                icon: "ph:arrows-clockwise",
                                size: "sm",
                                loading: reconcileLoadingId.value === row.original.id,
                                title: _ctx.$t("admin.orders.actions.reconcile_tip"),
                                onClick: ($event) => reconcileOrder(row.original)
                              }, null, 8, ["loading", "title", "onClick"])) : createCommentVNode("", true),
                              unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock(_component_UButton, {
                                key: 1,
                                color: "error",
                                variant: "ghost",
                                icon: "ph:trash",
                                size: "sm",
                                loading: actionLoadingId.value === row.original.id,
                                title: _ctx.$t("admin.orders.actions.trash"),
                                onClick: ($event) => trashOrder(row.original)
                              }, null, 8, ["loading", "title", "onClick"])) : createCommentVNode("", true)
                            ], 64))
                          ])
                        ])
                      ]),
                      empty: withCtx(() => [
                        createVNode("div", { class: "flex flex-col items-center justify-center py-16 text-center px-4" }, [
                          createVNode("div", { class: "w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 mb-3" }, [
                            createVNode(_component_UIcon, {
                              name: "ph:shopping-bag-open",
                              class: "w-6 h-6"
                            })
                          ]),
                          createVNode("p", { class: "text-sm font-medium text-gray-900 dark:text-white" }, toDisplayString(isFiltered.value ? _ctx.$t("admin.orders.no_orders_found") : _ctx.$t("admin.common.noData")), 1),
                          isFiltered.value ? (openBlock(), createBlock("p", {
                            key: 0,
                            class: "text-xs text-gray-500 mt-1 max-w-sm"
                          }, toDisplayString(_ctx.$t("admin.orders.clear_filters")), 1)) : createCommentVNode("", true),
                          isFiltered.value ? (openBlock(), createBlock(_component_UButton, {
                            key: 1,
                            color: "primary",
                            variant: "soft",
                            size: "xs",
                            class: "mt-3",
                            icon: "ph:arrow-counter-clockwise",
                            onClick: resetFilters
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.reset_filters")), 1)
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ])
                      ]),
                      loading: withCtx(() => [
                        createVNode("div", { class: "flex items-center justify-center py-16 text-center px-4" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:spinner-gap-bold",
                            class: "w-6 h-6 animate-spin text-primary-500"
                          })
                        ])
                      ]),
                      _: 1
                    }, 8, ["columns", "data", "loading"])
                  ]),
                  createVNode("div", { class: "px-4 py-2.5 border-t border-gray-200/80 dark:border-gray-800/60 flex flex-col sm:flex-row justify-between items-center gap-2 shrink-0 bg-white dark:bg-[#121214] rounded-b-2xl" }, [
                    createVNode("div", { class: "text-xs font-mono text-gray-500 dark:text-gray-400" }, [
                      createTextVNode(toDisplayString(_ctx.$t("admin.common.showing")) + " ", 1),
                      createVNode("span", { class: "text-gray-900 dark:text-white font-semibold" }, toDisplayString(totalItems.value > 0 ? Math.min(totalItems.value, (unref(page) - 1) * unref(pageCount) + 1) : 0), 1),
                      createTextVNode(" " + toDisplayString(_ctx.$t("admin.common.to")) + " ", 1),
                      createVNode("span", { class: "text-gray-900 dark:text-white font-semibold" }, toDisplayString(Math.min(unref(page) * unref(pageCount), totalItems.value)), 1),
                      createTextVNode(" " + toDisplayString(_ctx.$t("admin.common.of")) + " ", 1),
                      createVNode("span", { class: "text-gray-900 dark:text-white font-semibold" }, toDisplayString(totalItems.value), 1),
                      createTextVNode(" " + toDisplayString(_ctx.$t("admin.common.results")), 1)
                    ]),
                    createVNode(_component_UPagination, {
                      page: unref(page),
                      total: totalItems.value,
                      "items-per-page": unref(pageCount),
                      size: "sm",
                      "onUpdate:page": (val) => unref(onPageChange)(val, () => unref(refresh)())
                    }, null, 8, ["page", "total", "items-per-page", "onUpdate:page"])
                  ])
                ]),
                createVNode(_component_FullScreenModal, {
                  modelValue: isModalOpen.value,
                  "onUpdate:modelValue": ($event) => isModalOpen.value = $event,
                  maxWidth: "sm:max-w-4xl",
                  title: _ctx.$t("admin.orders.modal.title")
                }, {
                  default: withCtx(() => [
                    selectedOrder.value ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "space-y-5 p-6"
                    }, [
                      createVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-gray-200/80 dark:border-gray-800 rounded-2xl bg-gray-50/70 dark:bg-black/20" }, [
                        createVNode("div", { class: "flex items-center gap-3" }, [
                          createVNode("div", { class: "p-2.5 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 shrink-0" }, [
                            createVNode(_component_UIcon, {
                              name: "ph:receipt-bold",
                              class: "w-6 h-6"
                            })
                          ]),
                          createVNode("div", null, [
                            createVNode("div", { class: "flex items-center gap-2" }, [
                              createVNode("span", { class: "text-base font-mono font-bold text-gray-900 dark:text-white" }, toDisplayString(selectedOrder.value.id), 1),
                              createVNode(_component_UButton, {
                                color: "neutral",
                                variant: "ghost",
                                icon: "ph:copy-simple",
                                size: "xs",
                                onClick: ($event) => copyToClipboard(selectedOrder.value.id, unref(t)("admin.orders.modal.order_id"))
                              }, null, 8, ["onClick"]),
                              selectedOrder.value.source ? (openBlock(), createBlock(_component_UBadge, {
                                key: 0,
                                variant: "subtle",
                                color: "neutral",
                                size: "sm",
                                class: "font-mono text-[10px]"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(selectedOrder.value.source), 1)
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ]),
                            createVNode("div", { class: "flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-500" }, [
                              createVNode("span", null, toDisplayString(_ctx.$t("admin.orders.modal.created_at")) + ": " + toDisplayString(unref(formatDateTime)(selectedOrder.value.createdAt)), 1),
                              selectedOrder.value.paidAt ? (openBlock(), createBlock("span", {
                                key: 0,
                                class: "text-emerald-600 dark:text-emerald-400"
                              }, "\u2022 " + toDisplayString(_ctx.$t("admin.orders.modal.paid_at")) + ": " + toDisplayString(unref(formatDateTime)(selectedOrder.value.paidAt)), 1)) : createCommentVNode("", true)
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                          createVNode(_component_UBadge, {
                            color: getPayStatusColor(selectedOrder.value.payStatus),
                            variant: "subtle",
                            size: "md",
                            class: "capitalize font-medium px-2.5 py-1"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.payment_label")) + ": " + toDisplayString(getPayStatusLabel(selectedOrder.value.payStatus)), 1)
                            ]),
                            _: 1
                          }, 8, ["color"]),
                          createVNode(_component_UBadge, {
                            color: getStatusColor(selectedOrder.value.status),
                            variant: "subtle",
                            size: "md",
                            class: "capitalize font-medium px-2.5 py-1"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.fulfillment_label")) + ": " + toDisplayString(getStatusLabel(selectedOrder.value.status)), 1)
                            ]),
                            _: 1
                          }, 8, ["color"])
                        ])
                      ]),
                      unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "flex flex-wrap items-center justify-between gap-2 p-3 bg-gray-50 dark:bg-[#161618] rounded-xl border border-gray-200 dark:border-gray-800"
                      }, [
                        createVNode("span", { class: "text-xs font-medium text-gray-500 dark:text-gray-400" }, toDisplayString(_ctx.$t("admin.common.actions")) + "\uFF1A", 1),
                        createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                          createVNode(_component_UButton, {
                            color: "neutral",
                            variant: "outline",
                            size: "xs",
                            icon: "ph:arrows-clockwise",
                            loading: isReconciling.value,
                            onClick: ($event) => reconcileOrder(selectedOrder.value)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.reconcile")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading", "onClick"]),
                          selectedOrder.value.payStatus === "pending" ? (openBlock(), createBlock(_component_UButton, {
                            key: 0,
                            color: "success",
                            variant: "soft",
                            size: "xs",
                            icon: "ph:check-circle",
                            loading: isActionWorking.value,
                            onClick: ($event) => markOrderPaid(selectedOrder.value)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.mark_paid")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                          selectedOrder.value.payStatus === "pending" ? (openBlock(), createBlock(_component_UButton, {
                            key: 1,
                            color: "neutral",
                            variant: "ghost",
                            size: "xs",
                            icon: "ph:x-circle",
                            loading: isActionWorking.value,
                            onClick: ($event) => cancelOrder(selectedOrder.value)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.cancel")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                          selectedOrder.value.payStatus === "paid" ? (openBlock(), createBlock(_component_UButton, {
                            key: 2,
                            color: "primary",
                            variant: "soft",
                            size: "xs",
                            icon: "ph:paper-plane-tilt",
                            loading: isFulfilling.value,
                            onClick: ($event) => fulfillOrderAction(selectedOrder.value)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.fulfill")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading", "onClick"])) : createCommentVNode("", true),
                          selectedOrder.value.status === "deleted" || selectedOrder.value.payStatus === "deleted" ? (openBlock(), createBlock(_component_UButton, {
                            key: 3,
                            color: "success",
                            variant: "outline",
                            size: "xs",
                            icon: "ph:arrow-u-up-left",
                            loading: isActionWorking.value,
                            onClick: ($event) => restoreOrder(selectedOrder.value)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.restore")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading", "onClick"])) : (openBlock(), createBlock(_component_UButton, {
                            key: 4,
                            color: "error",
                            variant: "ghost",
                            size: "xs",
                            icon: "ph:trash",
                            loading: isActionWorking.value,
                            onClick: ($event) => trashOrder(selectedOrder.value)
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.trash")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading", "onClick"]))
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode(_component_OrderRefundPanel, {
                        "order-id": selectedOrder.value.id,
                        "pay-status": selectedOrder.value.payStatus,
                        "order-amount": selectedOrder.value.amount,
                        "order-currency": selectedOrder.value.currency,
                        admin: "",
                        "can-edit": unref(hasAdminPerm)("orders:edit"),
                        onUpdated: ($event) => {
                          onRequestUpdated("refunds");
                          fetchFullOrderDetail(selectedOrder.value.id);
                        }
                      }, null, 8, ["order-id", "pay-status", "order-amount", "order-currency", "can-edit", "onUpdated"]),
                      (openBlock(), createBlock(OrderInvoicePanel, {
                        key: `invoice-${selectedOrder.value.id}`,
                        "order-id": selectedOrder.value.id,
                        admin: "",
                        "can-edit": unref(hasAdminPerm)("orders:edit"),
                        onUpdated: ($event) => {
                          onRequestUpdated("invoices");
                          fetchFullOrderDetail(selectedOrder.value.id);
                        }
                      }, null, 8, ["order-id", "can-edit", "onUpdated"])),
                      createVNode("div", { class: "grid grid-cols-1 md:grid-cols-2 gap-4" }, [
                        createVNode("div", { class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] flex flex-col justify-between" }, [
                          createVNode("div", null, [
                            createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                              createVNode("h4", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider" }, toDisplayString(_ctx.$t("admin.orders.modal.product_info")), 1),
                              selectedOrder.value.productType ? (openBlock(), createBlock(_component_UBadge, {
                                key: 0,
                                variant: "subtle",
                                color: "neutral",
                                size: "xs",
                                class: "font-mono uppercase"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(selectedOrder.value.productType), 1)
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ]),
                            createVNode("div", { class: "flex items-center gap-3" }, [
                              createVNode("div", { class: "w-12 h-12 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shrink-0 border border-gray-200 dark:border-gray-800 flex items-center justify-center" }, [
                                selectedOrder.value.productImage ? (openBlock(), createBlock("img", {
                                  key: 0,
                                  src: unref(buildImageProxyUrl)(selectedOrder.value.productImage),
                                  alt: selectedOrder.value.productName || "",
                                  class: "w-full h-full object-cover"
                                }, null, 8, ["src", "alt"])) : (openBlock(), createBlock(_component_UIcon, {
                                  key: 1,
                                  name: "ph:package",
                                  class: "w-6 h-6 text-gray-400"
                                }))
                              ]),
                              createVNode("div", { class: "min-w-0 flex-1" }, [
                                selectedOrder.value.productId ? (openBlock(), createBlock(_component_NuxtLink, {
                                  key: 0,
                                  to: `/products/${selectedOrder.value.productSlug || selectedOrder.value.productId}`,
                                  target: "_blank",
                                  class: "text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-500 hover:underline line-clamp-1"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedOrder.value.productName), 1)
                                  ]),
                                  _: 1
                                }, 8, ["to"])) : (openBlock(), createBlock("p", {
                                  key: 1,
                                  class: "text-sm font-semibold text-gray-900 dark:text-white truncate"
                                }, toDisplayString(selectedOrder.value.productName || _ctx.$t("admin.orders.unknown_product")), 1)),
                                createVNode("div", { class: "flex items-center gap-3 mt-1 text-xs text-gray-500" }, [
                                  createVNode("span", null, [
                                    createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.quantity")) + ": ", 1),
                                    createVNode("strong", { class: "text-gray-900 dark:text-white font-mono" }, toDisplayString(getOrderQuantity(selectedOrder.value)), 1)
                                  ])
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between" }, [
                            createVNode("span", { class: "text-xs text-gray-500" }, toDisplayString(_ctx.$t("admin.orders.modal.amount")), 1),
                            createVNode("span", { class: "text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400" }, toDisplayString(unref(formatCurrencyAmount)(selectedOrder.value.amount, selectedOrder.value.currency)), 1)
                          ])
                        ]),
                        createVNode("div", { class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618] flex flex-col justify-between" }, [
                          createVNode("div", null, [
                            createVNode("div", { class: "flex items-center justify-between mb-3" }, [
                              createVNode("h4", { class: "text-xs font-semibold text-gray-500 uppercase tracking-wider" }, toDisplayString(_ctx.$t("admin.orders.modal.customer_info")), 1),
                              createVNode(_component_UBadge, {
                                color: selectedOrder.value.userId ? "primary" : "neutral",
                                variant: "subtle",
                                size: "xs"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(selectedOrder.value.userId ? _ctx.$t("admin.orders.modal.buyer_type_registered") : _ctx.$t("admin.orders.modal.buyer_type_guest")), 1)
                                ]),
                                _: 1
                              }, 8, ["color"])
                            ]),
                            selectedOrder.value.userId || selectedOrder.value.userEmail ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "space-y-1.5"
                            }, [
                              createVNode("div", { class: "flex items-center gap-2" }, [
                                createVNode(_component_UIcon, {
                                  name: "ph:user-circle-fill",
                                  class: "w-4 h-4 text-purple-500"
                                }),
                                createVNode("span", { class: "text-sm font-medium text-gray-900 dark:text-white" }, toDisplayString(selectedOrder.value.userNickname || String(selectedOrder.value.userEmail || "").split("@")[0]), 1),
                                selectedOrder.value.userId ? (openBlock(), createBlock("span", {
                                  key: 0,
                                  class: "text-xs font-mono text-gray-400"
                                }, "#" + toDisplayString(selectedOrder.value.userId), 1)) : createCommentVNode("", true)
                              ]),
                              createVNode("div", { class: "text-xs text-gray-500 font-mono" }, toDisplayString(selectedOrder.value.userEmail || selectedOrder.value.contactEmail), 1)
                            ])) : (openBlock(), createBlock("div", {
                              key: 1,
                              class: "space-y-1.5"
                            }, [
                              createVNode("div", { class: "flex items-center gap-2 text-xs font-mono text-gray-700 dark:text-gray-300" }, [
                                createVNode(_component_UIcon, {
                                  name: "ph:envelope-simple",
                                  class: "w-4 h-4 text-gray-400"
                                }),
                                createVNode("span", null, toDisplayString(selectedOrder.value.contactEmail || _ctx.$t("admin.orders.na")), 1)
                              ]),
                              selectedOrder.value.visitorId ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "flex items-center gap-2 text-xs text-gray-500 font-mono"
                              }, [
                                createVNode(_component_UIcon, {
                                  name: "ph:ghost",
                                  class: "w-4 h-4 text-gray-400"
                                }),
                                createVNode("span", {
                                  class: "cursor-pointer hover:text-primary-500 transition-colors",
                                  onClick: ($event) => copyVisitorId(selectedOrder.value.visitorId)
                                }, toDisplayString(selectedOrder.value.visitorId), 9, ["onClick"])
                              ])) : createCommentVNode("", true)
                            ]))
                          ]),
                          createVNode("div", { class: "mt-4 pt-3 border-t border-gray-100 dark:border-gray-800/80 space-y-1 text-xs" }, [
                            createVNode("div", { class: "flex items-center justify-between" }, [
                              createVNode("span", { class: "text-gray-500" }, toDisplayString(_ctx.$t("admin.orders.modal.payment_method")), 1),
                              createVNode("span", { class: "font-medium text-gray-900 dark:text-white capitalize" }, toDisplayString(selectedOrder.value.payMethod || _ctx.$t("admin.orders.na")), 1)
                            ]),
                            createVNode("div", { class: "flex items-center justify-between" }, [
                              createVNode("span", { class: "text-gray-500" }, toDisplayString(_ctx.$t("admin.orders.modal.trade_no")), 1),
                              createVNode("span", {
                                class: "font-mono text-gray-900 dark:text-white truncate max-w-[200px]",
                                title: selectedOrder.value.tradeNo || ""
                              }, toDisplayString(selectedOrder.value.tradeNo || _ctx.$t("admin.orders.na")), 9, ["title"])
                            ])
                          ])
                        ])
                      ]),
                      selectedOrder.value.payStatus === "pending" ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "p-4 border border-amber-500/30 rounded-xl bg-amber-50/40 dark:bg-amber-950/20"
                      }, [
                        createVNode("h3", { class: "text-xs font-semibold text-amber-800 dark:text-amber-300 mb-2 flex items-center gap-1.5" }, [
                          createVNode(_component_UIcon, {
                            name: "ph:link",
                            class: "w-4 h-4"
                          }),
                          createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.modal.payment_link_title")), 1)
                        ]),
                        createVNode("div", { class: "space-y-3" }, [
                          createVNode("div", { class: "rounded-lg border border-amber-200 dark:border-amber-900/50 bg-white/80 dark:bg-black/40 px-3 py-2" }, [
                            createVNode("p", { class: "text-[10px] text-gray-500 dark:text-gray-400 mb-0.5" }, toDisplayString(_ctx.$t("admin.orders.modal.payment_link")), 1),
                            createVNode("p", { class: "text-xs font-mono text-gray-900 dark:text-white break-all select-all" }, toDisplayString(getFrontendPaymentUrl(selectedOrder.value.id)), 1)
                          ]),
                          createVNode("div", { class: "flex flex-wrap gap-2" }, [
                            createVNode(_component_UButton, {
                              color: "primary",
                              variant: "soft",
                              size: "xs",
                              icon: "ph:credit-card",
                              to: getFrontendPaymentPath(selectedOrder.value.id),
                              target: "_blank"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.open_payment_page")), 1)
                              ]),
                              _: 1
                            }, 8, ["to"]),
                            createVNode(_component_UButton, {
                              color: "neutral",
                              variant: "outline",
                              size: "xs",
                              icon: "ph:copy",
                              onClick: ($event) => copyFrontendPaymentUrl(selectedOrder.value.id)
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.copy_payment_link")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ])
                      ])) : createCommentVNode("", true),
                      createVNode("div", { class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618]" }, [
                        createVNode("div", { class: "flex items-center justify-between mb-2" }, [
                          createVNode("h3", { class: "text-xs font-semibold text-gray-900 dark:text-white flex items-center gap-1.5" }, [
                            createVNode(_component_UIcon, {
                              name: "ph:key",
                              class: "w-4 h-4 text-primary-500"
                            }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.modal.delivery_content")), 1)
                          ]),
                          selectedOrder.value.deliveryInfo ? (openBlock(), createBlock(_component_UButton, {
                            key: 0,
                            color: "neutral",
                            variant: "outline",
                            size: "xs",
                            icon: "ph:copy",
                            onClick: ($event) => copyToClipboard(selectedOrder.value.deliveryInfo, unref(t)("admin.orders.modal.delivery_content"))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.actions.copy_delivery")), 1)
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : createCommentVNode("", true)
                        ]),
                        selectedOrder.value.deliveryInfo ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "mb-3 p-3 rounded-lg bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-gray-800 text-xs font-mono text-gray-800 dark:text-gray-200 whitespace-pre-wrap select-all"
                        }, toDisplayString(selectedOrder.value.deliveryInfo), 1)) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "mb-3 p-3 rounded-lg bg-gray-50/50 dark:bg-black/10 border border-dashed border-gray-200 dark:border-gray-800 text-xs text-gray-400 text-center"
                        }, toDisplayString(_ctx.$t("admin.orders.modal.no_delivery_info")), 1)),
                        unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock("div", { key: 2 }, [
                          createVNode(_component_UFormField, {
                            label: _ctx.$t("admin.orders.modal.delivery_info_edit")
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_UTextarea, {
                                modelValue: editDeliveryInfo.value,
                                "onUpdate:modelValue": ($event) => editDeliveryInfo.value = $event,
                                rows: 2,
                                class: "text-gray-900 dark:text-white w-full text-xs font-mono",
                                placeholder: "\u4EBA\u5DE5\u5907\u6CE8\u3001\u5361\u5BC6\u6216\u8865\u53D1\u4FE1\u606F..."
                              }, null, 8, ["modelValue", "onUpdate:modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ])) : createCommentVNode("", true)
                      ]),
                      selectedOrder.value.metaData ? (openBlock(), createBlock("div", {
                        key: 2,
                        class: "border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden bg-white dark:bg-[#161618]"
                      }, [
                        createVNode("button", {
                          type: "button",
                          class: "w-full flex items-center justify-between p-4 text-xs font-semibold text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition cursor-pointer",
                          onClick: ($event) => isMetaExpanded.value = !isMetaExpanded.value
                        }, [
                          createVNode("span", { class: "flex items-center gap-1.5" }, [
                            createVNode(_component_UIcon, {
                              name: "ph:code-bold",
                              class: "w-4 h-4 text-gray-400"
                            }),
                            createTextVNode(" " + toDisplayString(_ctx.$t("admin.orders.modal.meta_data")), 1)
                          ]),
                          createVNode(_component_UIcon, {
                            name: "ph:caret-down-bold",
                            class: ["w-3.5 h-3.5 text-gray-400 transition-transform", { "rotate-180": isMetaExpanded.value }]
                          }, null, 8, ["class"])
                        ], 8, ["onClick"]),
                        isMetaExpanded.value ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "p-4 pt-0 border-t border-gray-100 dark:border-gray-800/80"
                        }, [
                          createVNode("div", { class: "flex justify-end mb-2" }, [
                            createVNode(_component_UButton, {
                              color: "neutral",
                              variant: "ghost",
                              size: "xs",
                              icon: "ph:copy",
                              onClick: ($event) => copyToClipboard(formatMetaData(selectedOrder.value.metaData), unref(t)("admin.orders.modal.meta_data"))
                            }, null, 8, ["onClick"])
                          ]),
                          createVNode("pre", { class: "text-xs text-gray-700 dark:text-gray-300 overflow-auto whitespace-pre-wrap font-mono p-3 bg-gray-50 dark:bg-black/30 rounded-lg max-h-60" }, toDisplayString(formatMetaData(selectedOrder.value.metaData)), 1)
                        ])) : createCommentVNode("", true)
                      ])) : createCommentVNode("", true),
                      unref(hasAdminPerm)("orders:edit") ? (openBlock(), createBlock("div", {
                        key: 3,
                        class: "p-4 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-[#161618]"
                      }, [
                        createVNode("h3", { class: "text-xs font-semibold text-gray-900 dark:text-white mb-2" }, toDisplayString(_ctx.$t("admin.orders.modal.fulfillment_title")), 1),
                        createVNode("p", { class: "text-[11px] text-gray-400 mb-3" }, toDisplayString(_ctx.$t("admin.orders.modal.status_notice")), 1),
                        createVNode("div", { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" }, [
                          createVNode(_component_UFormField, {
                            label: _ctx.$t("admin.orders.modal.update_fulfillment")
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_USelect, {
                                modelValue: editStatus.value,
                                "onUpdate:modelValue": ($event) => editStatus.value = $event,
                                class: "w-full text-xs",
                                items: orderStatusOptions.value
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          createVNode(_component_UFormField, {
                            label: _ctx.$t("admin.orders.modal.update_payment")
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_USelect, {
                                modelValue: editPayStatus.value,
                                "onUpdate:modelValue": ($event) => editPayStatus.value = $event,
                                class: "w-full text-xs",
                                items: payStatusOptions.value
                              }, null, 8, ["modelValue", "onUpdate:modelValue", "items"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        createVNode("div", { class: "flex justify-end mt-4" }, [
                          createVNode(_component_UButton, {
                            color: "primary",
                            loading: isSaving.value,
                            onClick: saveOrderForm
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("admin.orders.modal.update_order")), 1)
                            ]),
                            _: 1
                          }, 8, ["loading"])
                        ])
                      ])) : createCommentVNode("", true)
                    ])) : createCommentVNode("", true)
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue", "title"]),
                createVNode(AdminOrdersManualOrderModal, {
                  modelValue: isManualOrderOpen.value,
                  "onUpdate:modelValue": ($event) => isManualOrderOpen.value = $event,
                  onSuccess: handleManualOrderSuccess
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ];
            }
          }),
          key: "3"
        } : void 0
      ]), _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/orders.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=orders-BOE1hmuW.mjs.map
