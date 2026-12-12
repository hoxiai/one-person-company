import { c as useAdminPermissions, ae as useCurrencyFormat, d as useSettings, ay as useRoute, a as useToast, _ as _sfc_main$R, e as _sfc_main$X, n as _sfc_main$10, g as _sfc_main$D, a2 as _sfc_main$u, ak as navigateTo } from './server.mjs';
import { _ as __nuxt_component_1, a as __nuxt_component_2, b as __nuxt_component_3, c as __nuxt_component_4, d as __nuxt_component_5, e as __nuxt_component_6$1, f as applyTicketReadUpdate } from './SupportMessageEditor-CBJrJlLJ.mjs';
import { _ as __nuxt_component_6 } from './FullScreenModal-DB95GhJX.mjs';
import { c as controlledMediaCors, _ as __nuxt_component_12 } from './ImageGalleryModal-BZVeFjQE.mjs';
import { defineComponent, computed, ref, watch, mergeProps, withCtx, createTextVNode, toDisplayString, unref, createSlots, createVNode, openBlock, createBlock, createCommentVNode, Fragment, renderList, nextTick, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useAdminTicketUnreadRevision } from './useAdminTicketUnread-XSRE_0Ru.mjs';
import { u as useImageProxy } from './useImageProxy-DlJrEstL.mjs';
import { dx as createEmptyTicketStatusSummary, im as TICKET_STATUS_META, hX as createEmptyTicketMessageMeta, F as resolveTicketStatusOnAdminReply, io as getTicketStatusMeta, ip as isAdminManualTicketStatus, iq as getAdminTicketStatusOptions, ir as ADMIN_MANUAL_TICKET_STATUSES, i3 as getOldestMessageId, i1 as DEFAULT_TICKET_MESSAGE_PAGE_SIZE, i2 as mergeTicketMessages, i0 as getNewestMessageId, is as computeAnchoredScrollTop, h$ as isScrollNearBottom } from '../nitro/nitro.mjs';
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
import 'marked';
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

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TicketAttachments",
  __ssrInlineRender: true,
  props: {
    modelValue: { default: () => [] },
    adminMode: { type: Boolean, default: false },
    maxCount: { default: 5 }
  },
  emits: ["update:modelValue", "preview"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    useToast();
    ref(null);
    const uploading = ref(false);
    const attachments = computed({
      get: () => props.modelValue || [],
      set: (val) => emit("update:modelValue", val)
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UButton = _sfc_main$X;
      const _component_UIcon = _sfc_main$10;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-2" }, _attrs))}>`);
      if (attachments.value.length > 0) {
        _push(`<div class="flex flex-wrap gap-2.5"><!--[-->`);
        ssrRenderList(attachments.value, (item, idx) => {
          _push(`<div class="relative group w-18 h-18 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-black/40 overflow-hidden shadow-xs">`);
          _push(ssrRenderComponent(_component_UButton, {
            color: "neutral",
            variant: "ghost",
            class: "size-full p-0",
            "aria-label": item.name ? `\u9884\u89C8 ${item.name}` : "\u9884\u89C8\u9644\u4EF6\u622A\u56FE",
            onClick: ($event) => emit("preview", attachments.value, idx)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", item.url)} alt="" class="size-full object-cover"${_scopeId}>`);
              } else {
                return [
                  createVNode("img", {
                    src: item.url,
                    alt: "",
                    class: "size-full object-cover"
                  }, null, 8, ["src"])
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<button type="button" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500" title="\u79FB\u9664\u9644\u4EF6">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:x-bold",
            class: "w-3 h-3"
          }, null, _parent));
          _push(`</button></div>`);
        });
        _push(`<!--]-->`);
        if (uploading.value) {
          _push(`<div class="w-18 h-18 rounded-xl border border-dashed border-[#6d4cff]/40 bg-[#6d4cff]/5 flex flex-col items-center justify-center text-[#6d4cff] text-xs animate-pulse">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:spinner",
            class: "w-5 h-5 animate-spin"
          }, null, _parent));
          _push(`<span class="text-[10px] mt-1">\u4E0A\u4F20\u4E2D...</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (attachments.value.length < __props.maxCount) {
        _push(`<div class="flex items-center gap-2"><input type="file" accept="image/png,image/jpeg,image/jpg,image/webp" multiple class="hidden"><button type="button"${ssrIncludeBooleanAttr(uploading.value) ? " disabled" : ""} class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-dashed border-gray-300 dark:border-white/15 hover:border-[#6d4cff] hover:text-[#6d4cff] text-gray-500 dark:text-gray-400 text-xs transition-colors bg-gray-50/50 dark:bg-white/[0.02]">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:image-square-bold",
          class: "w-4 h-4"
        }, null, _parent));
        _push(`<span>\u6DFB\u52A0\u62A5\u9519\u622A\u56FE / \u51ED\u8BC1</span><span class="text-[10px] text-gray-400">(${ssrInterpolate(attachments.value.length)}/${ssrInterpolate(__props.maxCount)})</span></button><span class="text-[11px] text-gray-400 hidden sm:inline"> \u{1F4A1} \u63D0\u793A\uFF1A\u622A\u56FE\u540E\u53EF\u76F4\u63A5\u5728\u6B64\u7C98\u8D34 (Ctrl+V) </span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TicketAttachments.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const TicketAttachmentUpload = Object.assign(_sfc_main$1, { __name: "TicketAttachments" });
const ALL = "all";
const STAFF_QUEUE_STATUS = "open,in_progress";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "tickets",
  __ssrInlineRender: true,
  setup(__props) {
    const { buildImageProxyUrl } = useImageProxy();
    const { hasPerm: hasAdminPerm } = useAdminPermissions();
    const { formatCurrencyAmount } = useCurrencyFormat();
    const { getSetting, fetchSettings } = useSettings();
    void fetchSettings();
    const baseCurrency = computed(() => getSetting("currency", "USD"));
    const route = useRoute();
    const unreadOnly = computed(() => route.query.unread === "1");
    const unreadRevision = useAdminTicketUnreadRevision();
    const toggleUnreadOnly = () => navigateTo({ query: { ...route.query, unread: unreadOnly.value ? void 0 : "1" } });
    const loading = ref(false);
    const ticketsList = ref([]);
    const resolveInitialStatus = () => {
      const raw = typeof route.query.status === "string" ? route.query.status.trim() : "";
      return raw || ALL;
    };
    const activeStatus = ref(resolveInitialStatus());
    const staffQueueCount = computed(() => summary.value.open + summary.value.in_progress);
    const isStaffQueueActive = computed(() => activeStatus.value === STAFF_QUEUE_STATUS);
    const toggleStaffQueue = () => {
      activeStatus.value = isStaffQueueActive.value ? ALL : STAFF_QUEUE_STATUS;
      void loadTickets(1);
    };
    const keyword = ref("");
    const selectedCategory = ref(ALL);
    const selectedPriority = ref(ALL);
    const page = ref(1);
    const pageSize = ref(15);
    const totalItems = ref(0);
    const totalPages = ref(1);
    let listLoadVersion = 0;
    const summary = ref(createEmptyTicketStatusSummary());
    const statusTabs = computed(() => [
      { key: "all", label: "\u5168\u90E8\u5DE5\u5355", count: summary.value.all, icon: "ph:ticket", bgClass: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300" },
      ...["open", "in_progress", "waiting_user", "auto_resolved", "resolved", "closed"].map((status) => ({
        key: status,
        label: TICKET_STATUS_META[status].label,
        count: summary.value[status],
        icon: TICKET_STATUS_META[status].icon,
        bgClass: TICKET_STATUS_META[status].cardBgClass
      }))
    ]);
    const categoryOptions = [
      { label: "\u5168\u90E8\u4E1A\u52A1\u5206\u7C7B", value: ALL },
      { label: "\u552E\u524D\u54A8\u8BE2 (Presales)", value: "presales" },
      { label: "\u5546\u52A1\u5408\u4F5C (Cooperation)", value: "cooperation" },
      { label: "\u5EFA\u8BAE\u53CD\u9988 (Feedback)", value: "feedback" },
      { label: "\u6280\u672F\u6392\u969C (Technical)", value: "technical" },
      { label: "\u8DE8\u5883\u4E0A\u54C1 (Listing)", value: "listing" },
      { label: "\u89C6\u89C9\u521B\u4F5C (Studio)", value: "studio" },
      { label: "\u63D2\u4EF6/\u5BA2\u6237\u7AEF (Extension)", value: "extension" },
      { label: "\u5145\u503C\u4E0E\u8D26\u5355 (Billing)", value: "billing" },
      { label: "\u8D26\u53F7\u6743\u76CA (Account)", value: "account" },
      { label: "\u5176\u4ED6\u54A8\u8BE2 (Other)", value: "other" }
    ];
    const priorityOptions = [
      { label: "\u5168\u90E8\u4F18\u5148\u7EA7", value: ALL },
      { label: "\u7D27\u6025 (Urgent)", value: "urgent" },
      { label: "\u9AD8 (High)", value: "high" },
      { label: "\u666E\u901A (Normal)", value: "normal" },
      { label: "\u4F4E (Low)", value: "low" }
    ];
    const priorityUpdateOptions = [
      { label: "\u7D27\u6025 (Urgent)", value: "urgent" },
      { label: "\u9AD8 (High)", value: "high" },
      { label: "\u666E\u901A (Normal)", value: "normal" },
      { label: "\u4F4E (Low)", value: "low" }
    ];
    const manualStatusControls = ADMIN_MANUAL_TICKET_STATUSES.map((status) => TICKET_STATUS_META[status]);
    const statusOptionsFor = (currentStatus) => getAdminTicketStatusOptions(currentStatus);
    const detailModalOpen = ref(false);
    const detailLoading = ref(false);
    const detailTicket = ref(null);
    const detailMessages = ref([]);
    const detailMessagesMeta = ref(createEmptyTicketMessageMeta());
    const loadingOlderMessages = ref(false);
    const hasLoadedOlderMessages = ref(false);
    const detailScrolledUp = ref(false);
    const detailHasUnseenNewMessages = ref(false);
    const messagesScrollRef = ref(null);
    const detailMessagesTotal = computed(() => Math.max(detailMessagesMeta.value.total, detailMessages.value.length));
    let syncingNewerMessages = false;
    let pendingDetailSync = null;
    let pendingDetailScrollBottom = false;
    const detailUserFinance = ref(null);
    const detailWalletBackend = ref("local");
    const detailRecentOrders = ref([]);
    const showRawContext = ref(false);
    const replyContent = ref("");
    const adminReplyAttachments = ref([]);
    const replySubmitting = ref(false);
    const replySubmitMode = ref(null);
    const ticketUpdatePending = ref(null);
    const rowStatusPendingId = ref(null);
    const ticketControlsBusy = computed(() => ticketUpdatePending.value !== null || replySubmitting.value);
    const replyStatusHint = computed(() => {
      var _a;
      const current = String(((_a = detailTicket.value) == null ? void 0 : _a.status) || "");
      if (!current) return "";
      const next = resolveTicketStatusOnAdminReply(current);
      if (!next.ok) return "";
      if (next.status !== current) {
        return `\u53D1\u9001\u56DE\u590D\u540E\u81EA\u52A8\u8F6C\u4E3A\u300C${statusLabel(next.status)}\u300D`;
      }
      return `\u53D1\u9001\u56DE\u590D\u5C06\u4FDD\u6301\u300C${statusLabel(current)}\u300D`;
    });
    let activeTicketId = null;
    let detailLoadVersion = 0;
    const previewModalOpen = ref(false);
    const previewIndex = ref(0);
    const previewImages = ref([]);
    const attachmentPreviewLabels = {
      previewImage: "\u9644\u4EF6\u9884\u89C8",
      close: "\u5173\u95ED",
      previous: "\u4E0A\u4E00\u5F20",
      next: "\u4E0B\u4E00\u5F20",
      zoomIn: "\u653E\u5927",
      zoomOut: "\u7F29\u5C0F",
      rotateLeft: "\u5411\u5DE6\u65CB\u8F6C",
      rotateRight: "\u5411\u53F3\u65CB\u8F6C",
      fitScreen: "\u9002\u5E94\u5C4F\u5E55",
      actualSize: "\u539F\u59CB\u5927\u5C0F"
    };
    const normalizeMsgAttachments = (raw) => {
      if (!raw) return [];
      const list = Array.isArray(raw) ? raw : [];
      return list.map((item) => {
        if (typeof item === "string" && item.trim()) return { url: item.trim(), name: "\u9644\u4EF6" };
        if (item && typeof item === "object" && item.url) return item;
        return null;
      }).filter((item) => Boolean(item));
    };
    const previewAttachments = (attachments, index) => {
      previewImages.value = attachments.map(({ url, name }, position) => ({
        id: String(position),
        url: buildImageProxyUrl(url),
        title: name || "\u9644\u4EF6"
      }));
      previewIndex.value = index;
      previewModalOpen.value = true;
    };
    const compensationModalOpen = ref(false);
    const compensationAmount = ref(20);
    const compensationType = ref("grant");
    const compensationReason = ref("\u4EFB\u52A1\u5F02\u5E38/\u5145\u503C\u7591\u95EE\u6838\u5B9E\u8865\u507F");
    const compensationSubmitting = ref(false);
    const compensationRequest = ref(null);
    const toast = useToast();
    const newIdempotencyKey = () => {
      if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
      return Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
    };
    const compensationTypeItems = computed(() => [
      { label: "\u7B97\u529B\u70B9\u6570 / \u8D60\u9001\u989D\u5EA6 (Grant)", value: "grant", disabled: detailWalletBackend.value !== "local" },
      { label: "\u73B0\u91D1\u4F59\u989D (Cash)", value: "cash" }
    ]);
    const openCompensation = () => {
      var _a, _b;
      const ticketId = Number(((_a = detailTicket.value) == null ? void 0 : _a.id) || 0);
      if (!ticketId) return;
      if (detailWalletBackend.value !== "local") compensationType.value = "cash";
      if (((_b = compensationRequest.value) == null ? void 0 : _b.ticketId) !== ticketId) {
        compensationRequest.value = { ticketId, key: newIdempotencyKey() };
      }
      compensationModalOpen.value = true;
    };
    const loadTickets = async (p = page.value) => {
      var _a, _b;
      const version = ++listLoadVersion;
      loading.value = true;
      page.value = p;
      try {
        const params = {
          page: page.value,
          pageSize: pageSize.value
        };
        if (unreadOnly.value) params.unread = "1";
        if (activeStatus.value && activeStatus.value !== "all") {
          params.status = activeStatus.value;
        }
        if (keyword.value.trim()) {
          params.keyword = keyword.value.trim();
        }
        if (selectedCategory.value && selectedCategory.value !== ALL) {
          params.category = selectedCategory.value;
        }
        if (selectedPriority.value && selectedPriority.value !== ALL) {
          params.priority = selectedPriority.value;
        }
        const res = await $fetch("/api/admin/tickets", { params });
        if (version !== listLoadVersion) return;
        if ((res == null ? void 0 : res.code) === 200) {
          ticketsList.value = res.data || [];
          totalItems.value = ((_a = res.pagination) == null ? void 0 : _a.total) || 0;
          totalPages.value = Math.max(((_b = res.pagination) == null ? void 0 : _b.totalPages) || 1, 1);
          if (res.summary) {
            summary.value = { ...createEmptyTicketStatusSummary(), ...res.summary };
          }
          if (ticketsList.value.length === 0 && page.value > 1 && totalItems.value > 0) {
            void loadTickets(Math.min(page.value - 1, totalPages.value));
          }
        }
      } catch (e) {
        console.error("Failed to load tickets", e);
      } finally {
        if (version === listLoadVersion) loading.value = false;
      }
    };
    const handleTicketRead = (update) => {
      var _a, _b;
      const ticket = detailTicket.value;
      if ((ticket == null ? void 0 : ticket.id) !== update.ticketId) return;
      const previous = ticket.readState;
      const advanced = ((_a = update.readState.adminLastReadMessageId) != null ? _a : 0) > ((_b = previous == null ? void 0 : previous.adminLastReadMessageId) != null ? _b : 0);
      const countChanged = ticket.unreadCount !== update.unreadCount;
      applyTicketReadUpdate(update, [ticketsList.value, ticket]);
      if (advanced || countChanged) unreadRevision.value++;
    };
    const flushDetailScrollToBottom = (clearUnseen = false) => {
      const el = messagesScrollRef.value;
      if (!el) {
        pendingDetailScrollBottom = true;
        return;
      }
      pendingDetailScrollBottom = false;
      el.scrollTop = el.scrollHeight;
      detailScrolledUp.value = false;
      if (clearUnseen) detailHasUnseenNewMessages.value = false;
    };
    const scrollDetailMessagesToBottom = (clearUnseen = false) => {
      if (clearUnseen) {
        detailHasUnseenNewMessages.value = false;
        detailScrolledUp.value = false;
      }
      pendingDetailScrollBottom = true;
      void nextTick(() => flushDetailScrollToBottom(clearUnseen));
    };
    watch(messagesScrollRef, (el) => {
      if (el && pendingDetailScrollBottom) {
        void nextTick(() => flushDetailScrollToBottom(true));
      }
    });
    const handleDetailMessagesScroll = () => {
      const el = messagesScrollRef.value;
      if (!el) return;
      const nearBottom = isScrollNearBottom(el);
      detailScrolledUp.value = !nearBottom;
      if (nearBottom) {
        detailHasUnseenNewMessages.value = false;
      }
    };
    const loadTicketDetail = async (id) => {
      var _a, _b, _c, _d, _e, _f;
      const version = ++detailLoadVersion;
      try {
        const res = await $fetch(`/api/admin/tickets/${id}`, {
          params: { limit: DEFAULT_TICKET_MESSAGE_PAGE_SIZE }
        });
        if (version !== detailLoadVersion || !detailModalOpen.value) return;
        if ((res == null ? void 0 : res.code) === 200) {
          detailTicket.value = (_a = res.data) == null ? void 0 : _a.ticket;
          detailMessages.value = Array.isArray((_b = res.data) == null ? void 0 : _b.messages) ? res.data.messages : [];
          detailMessagesMeta.value = ((_c = res.data) == null ? void 0 : _c.messagesMeta) ? { ...createEmptyTicketMessageMeta(), ...res.data.messagesMeta } : {
            ...createEmptyTicketMessageMeta(),
            total: detailMessages.value.length,
            returned: detailMessages.value.length,
            oldestMessageId: getOldestMessageId(detailMessages.value),
            newestMessageId: getNewestMessageId(detailMessages.value)
          };
          detailUserFinance.value = ((_d = res.data) == null ? void 0 : _d.userFinance) || null;
          detailWalletBackend.value = String(((_e = res.data) == null ? void 0 : _e.walletBackend) || "local");
          detailRecentOrders.value = ((_f = res.data) == null ? void 0 : _f.recentOrders) || [];
        }
      } catch (e) {
        console.error("Failed to load ticket detail", e);
      } finally {
        if (version === detailLoadVersion) {
          detailLoading.value = false;
          scrollDetailMessagesToBottom(true);
        }
      }
    };
    const loadOlderDetailMessages = async () => {
      var _a, _b, _c, _d;
      const ticketId = activeTicketId;
      if (!ticketId || loadingOlderMessages.value || !detailMessagesMeta.value.hasMoreBefore) return;
      const beforeId = getOldestMessageId(detailMessages.value);
      if (!beforeId) return;
      const version = detailLoadVersion;
      loadingOlderMessages.value = true;
      try {
        const res = await $fetch(`/api/admin/tickets/${ticketId}`, {
          params: {
            beforeId,
            limit: DEFAULT_TICKET_MESSAGE_PAGE_SIZE,
            messagesOnly: "1"
          }
        });
        if (version !== detailLoadVersion || !detailModalOpen.value || activeTicketId !== ticketId) return;
        if ((res == null ? void 0 : res.code) === 200) {
          const el = messagesScrollRef.value;
          const prevScrollHeight = (_a = el == null ? void 0 : el.scrollHeight) != null ? _a : 0;
          const prevScrollTop = (_b = el == null ? void 0 : el.scrollTop) != null ? _b : 0;
          const incoming = Array.isArray((_c = res.data) == null ? void 0 : _c.messages) ? res.data.messages : [];
          detailMessages.value = mergeTicketMessages(incoming, detailMessages.value);
          hasLoadedOlderMessages.value = true;
          if ((_d = res.data) == null ? void 0 : _d.messagesMeta) {
            detailMessagesMeta.value = {
              ...detailMessagesMeta.value,
              total: Math.max(Number(res.data.messagesMeta.total || 0), detailMessages.value.length),
              hasMoreBefore: Boolean(res.data.messagesMeta.hasMoreBefore),
              remainingBeforeCount: Number(res.data.messagesMeta.remainingBeforeCount || 0),
              oldestMessageId: getOldestMessageId(detailMessages.value),
              newestMessageId: getNewestMessageId(detailMessages.value)
            };
          } else if (incoming.length === 0) {
            detailMessagesMeta.value = {
              ...detailMessagesMeta.value,
              hasMoreBefore: false,
              remainingBeforeCount: 0
            };
          }
          await nextTick();
          if (el) {
            el.scrollTop = computeAnchoredScrollTop(prevScrollTop, prevScrollHeight, el.scrollHeight);
            handleDetailMessagesScroll();
          }
        }
      } catch (e) {
        console.error("Failed to load older ticket messages", e);
        toast.add({ title: "\u52A0\u8F7D\u66F4\u65E9\u6D88\u606F\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5", color: "error" });
      } finally {
        loadingOlderMessages.value = false;
      }
    };
    const syncNewerDetailMessages = async (id, options = {}) => {
      var _a, _b, _c;
      if (!detailModalOpen.value || activeTicketId !== id) return;
      if (syncingNewerMessages) {
        if (options.forceScrollBottom || options.refreshFinance) {
          pendingDetailSync = {
            id,
            forceScrollBottom: Boolean((pendingDetailSync == null ? void 0 : pendingDetailSync.forceScrollBottom) || options.forceScrollBottom),
            refreshFinance: Boolean((pendingDetailSync == null ? void 0 : pendingDetailSync.refreshFinance) || options.refreshFinance)
          };
        }
        return;
      }
      const newestId = getNewestMessageId(detailMessages.value);
      if (!newestId) {
        await loadTicketDetail(id);
        return;
      }
      const version = detailLoadVersion;
      syncingNewerMessages = true;
      try {
        const el = messagesScrollRef.value;
        const wasNearBottom = !el || isScrollNearBottom(el);
        const params = {
          afterId: newestId,
          limit: 100
        };
        if (!options.refreshFinance) params.messagesOnly = "1";
        const res = await $fetch(`/api/admin/tickets/${id}`, { params });
        if (version !== detailLoadVersion || !detailModalOpen.value || activeTicketId !== id) return;
        if ((res == null ? void 0 : res.code) === 200) {
          if ((_a = res.data) == null ? void 0 : _a.ticket) {
            detailTicket.value = res.data.ticket;
          }
          if (options.refreshFinance) {
            if ("userFinance" in (res.data || {})) detailUserFinance.value = res.data.userFinance || null;
            if ("walletBackend" in (res.data || {})) detailWalletBackend.value = String(res.data.walletBackend || "local");
            if ("recentOrders" in (res.data || {})) detailRecentOrders.value = res.data.recentOrders || [];
          }
          const incoming = Array.isArray((_b = res.data) == null ? void 0 : _b.messages) ? res.data.messages : [];
          const prevCount = detailMessages.value.length;
          if (incoming.length > 0) {
            detailMessages.value = mergeTicketMessages(detailMessages.value, incoming);
          }
          if ((_c = res.data) == null ? void 0 : _c.messagesMeta) {
            detailMessagesMeta.value = {
              ...detailMessagesMeta.value,
              total: Math.max(Number(res.data.messagesMeta.total || 0), detailMessages.value.length),
              newestMessageId: getNewestMessageId(detailMessages.value)
            };
          }
          const addedNew = detailMessages.value.length > prevCount;
          if (options.forceScrollBottom) {
            scrollDetailMessagesToBottom(true);
          } else if (addedNew) {
            if (wasNearBottom) {
              scrollDetailMessagesToBottom(true);
            } else {
              detailHasUnseenNewMessages.value = true;
            }
          }
        }
      } catch (e) {
        console.error("Failed to sync newer ticket messages", e);
      } finally {
        syncingNewerMessages = false;
        const queued = pendingDetailSync;
        pendingDetailSync = null;
        if (queued && detailModalOpen.value && activeTicketId === queued.id) {
          await syncNewerDetailMessages(queued.id, {
            forceScrollBottom: queued.forceScrollBottom,
            refreshFinance: queued.refreshFinance
          });
        }
      }
    };
    const openTicketDetail = (id) => {
      activeTicketId = id;
      detailTicket.value = null;
      detailMessages.value = [];
      detailMessagesMeta.value = createEmptyTicketMessageMeta();
      loadingOlderMessages.value = false;
      hasLoadedOlderMessages.value = false;
      detailScrolledUp.value = false;
      detailHasUnseenNewMessages.value = false;
      previewModalOpen.value = false;
      detailModalOpen.value = true;
      detailLoading.value = true;
      showRawContext.value = false;
      replyContent.value = "";
      adminReplyAttachments.value = [];
      return loadTicketDetail(id);
    };
    const submitCompensation = async () => {
      var _a, _b, _c, _d;
      if (!detailTicket.value || compensationAmount.value <= 0 || compensationSubmitting.value) return;
      const ticketId = Number(detailTicket.value.id);
      if (((_a = compensationRequest.value) == null ? void 0 : _a.ticketId) !== ticketId) {
        compensationRequest.value = { ticketId, key: newIdempotencyKey() };
      }
      const idempotencyKey = compensationRequest.value.key;
      compensationSubmitting.value = true;
      try {
        const res = await $fetch(`/api/admin/tickets/${ticketId}/compensation`, {
          method: "POST",
          body: {
            amount: Number(compensationAmount.value),
            balanceType: compensationType.value,
            reason: compensationReason.value.trim(),
            idempotencyKey
          }
        });
        if ((res == null ? void 0 : res.code) === 200) {
          compensationRequest.value = null;
          compensationModalOpen.value = false;
          if ((_b = res == null ? void 0 : res.data) == null ? void 0 : _b.duplicate) {
            toast.add({ title: "\u8BE5\u8865\u507F\u5DF2\u53D1\u653E\u8FC7", description: "\u672C\u6B21\u672A\u91CD\u590D\u5165\u8D26", color: "warning" });
          }
          await syncNewerDetailMessages(ticketId, { forceScrollBottom: true, refreshFinance: true });
          void loadTickets();
        }
      } catch (e) {
        console.error("Failed to submit compensation", e);
        toast.add({
          title: "\u8865\u507F\u53D1\u653E\u5931\u8D25",
          description: `${((_c = e == null ? void 0 : e.data) == null ? void 0 : _c.statusMessage) || ((_d = e == null ? void 0 : e.data) == null ? void 0 : _d.message) || (e == null ? void 0 : e.message) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5"}\uFF08\u91CD\u8BD5\u4E0D\u4F1A\u91CD\u590D\u53D1\u653E\uFF09`,
          color: "error"
        });
      } finally {
        compensationSubmitting.value = false;
      }
    };
    const submitReply = async (explicitStatus) => {
      var _a;
      const ticket = detailTicket.value;
      if (ticketControlsBusy.value || !ticket || !replyContent.value.trim() && adminReplyAttachments.value.length === 0) return;
      replySubmitting.value = true;
      replySubmitMode.value = explicitStatus === "resolved" ? "resolve" : "reply";
      try {
        const res = await $fetch(`/api/admin/tickets/${ticket.id}/reply`, {
          method: "POST",
          body: {
            content: replyContent.value.trim() || "[\u56FE\u7247\u9644\u4EF6]",
            ...explicitStatus ? { status: explicitStatus } : {},
            attachments: adminReplyAttachments.value.length > 0 ? adminReplyAttachments.value : null
          }
        });
        if ((res == null ? void 0 : res.code) !== 200) throw new Error(`Unexpected ticket reply response: ${res == null ? void 0 : res.code}`);
        void loadTickets();
        if (detailModalOpen.value && detailTicket.value === ticket) {
          replyContent.value = "";
          adminReplyAttachments.value = [];
          if ((res == null ? void 0 : res.ticketStatus) && detailTicket.value) {
            detailTicket.value.status = res.ticketStatus;
          }
          await syncNewerDetailMessages(ticket.id, { forceScrollBottom: true });
          if (((_a = res == null ? void 0 : res.data) == null ? void 0 : _a.id) && !detailMessages.value.some((m) => m.id === res.data.id)) {
            detailMessages.value = mergeTicketMessages(detailMessages.value, [res.data]);
            detailMessagesMeta.value = {
              ...detailMessagesMeta.value,
              total: Math.max(detailMessagesMeta.value.total + 1, detailMessages.value.length),
              newestMessageId: getNewestMessageId(detailMessages.value)
            };
            scrollDetailMessagesToBottom(true);
          }
        }
      } catch (e) {
        console.error("Failed to submit reply", e);
        toast.add({ title: "\u56DE\u590D\u53D1\u9001\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5", color: "error" });
      } finally {
        replySubmitting.value = false;
        replySubmitMode.value = null;
      }
    };
    const updateListTicketStatus = async (item, nextStatus) => {
      var _a;
      if (!(item == null ? void 0 : item.id) || !hasAdminPerm("tickets:edit") || rowStatusPendingId.value !== null || ticketControlsBusy.value || !isAdminManualTicketStatus(nextStatus) || item.status === nextStatus) {
        return;
      }
      rowStatusPendingId.value = item.id;
      try {
        const res = await $fetch(`/api/admin/tickets/${item.id}/status`, {
          method: "PUT",
          body: { status: nextStatus }
        });
        if ((res == null ? void 0 : res.code) !== 200) throw new Error(`Unexpected ticket update response: ${res == null ? void 0 : res.code}`);
        item.status = nextStatus;
        if (((_a = detailTicket.value) == null ? void 0 : _a.id) === item.id) {
          detailTicket.value.status = nextStatus;
        }
        toast.add({ title: `\u5DE5\u5355\u72B6\u6001\uFF1A${statusLabel(nextStatus)}`, color: "success" });
        void loadTickets();
      } catch (e) {
        console.error("Failed to update ticket status from list", e);
        toast.add({ title: "\u5DE5\u5355\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5", color: "error" });
      } finally {
        rowStatusPendingId.value = null;
      }
    };
    const updateTicket = async (change) => {
      var _a;
      const ticket = detailTicket.value;
      if (!ticket || !hasAdminPerm("tickets:edit") || ticketControlsBusy.value) return;
      const updatingStatus = "status" in change;
      if (updatingStatus && !isAdminManualTicketStatus(change.status)) return;
      if (updatingStatus ? ticket.status === change.status : ticket.priority === change.priority) return;
      ticketUpdatePending.value = updatingStatus ? change.status : "priority";
      try {
        const res = await $fetch(`/api/admin/tickets/${ticket.id}/status`, {
          method: "PUT",
          body: change
        });
        if ((res == null ? void 0 : res.code) !== 200) throw new Error(`Unexpected ticket update response: ${res == null ? void 0 : res.code}`);
        toast.add({ title: updatingStatus ? `\u5DE5\u5355\u72B6\u6001\uFF1A${statusLabel(change.status)}` : "\u4F18\u5148\u7EA7\u5DF2\u66F4\u65B0", color: "success" });
        const row = ticketsList.value.find((item) => item.id === ticket.id);
        if (row) Object.assign(row, change);
        void loadTickets();
        if (detailModalOpen.value && activeTicketId === ticket.id) {
          if (((_a = detailTicket.value) == null ? void 0 : _a.id) === ticket.id) Object.assign(detailTicket.value, change);
          await syncNewerDetailMessages(ticket.id);
        }
      } catch (e) {
        console.error("Failed to update ticket", e);
        toast.add({ title: "\u5DE5\u5355\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5", color: "error" });
      } finally {
        ticketUpdatePending.value = null;
      }
    };
    const statusBadgeColor = (status) => getTicketStatusMeta(status).badgeColor;
    const statusBadgeVariant = (status) => getTicketStatusMeta(status).badgeVariant;
    const statusLabel = (status) => getTicketStatusMeta(status).label;
    const statusDescription = (status) => getTicketStatusMeta(status).description;
    const formatTicketSender = (item) => {
      if (!item) return "\u672A\u77E5\u8BBF\u5BA2";
      const name = item.contactName || item.userNickname;
      const email = item.contactEmail || item.userEmail;
      if (name && email && name !== email) return `${name} (${email})`;
      if (email) return email;
      if (name) return name;
      if (item.userId) return `\u7528\u6237 #${item.userId}`;
      return "\u533F\u540D\u8BBF\u5BA2";
    };
    const copyText = async (text) => {
      if (!text) return;
      try {
        await (void 0).clipboard.writeText(text);
        toast.add({ title: "\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F", description: text, color: "success" });
      } catch (e) {
        console.error("Copy failed", e);
      }
    };
    const categoryBadgeColor = (cat) => {
      switch (cat) {
        case "presales":
          return "primary";
        case "cooperation":
          return "success";
        case "feedback":
          return "info";
        case "technical":
          return "warning";
        case "listing":
          return "primary";
        case "studio":
          return "secondary";
        case "billing":
          return "warning";
        case "extension":
          return "info";
        default:
          return "neutral";
      }
    };
    const categoryLabel = (cat) => {
      const map = {
        presales: "\u552E\u524D\u54A8\u8BE2",
        cooperation: "\u5546\u52A1\u5408\u4F5C",
        feedback: "\u5EFA\u8BAE\u53CD\u9988",
        technical: "\u6280\u672F\u6392\u969C",
        listing: "\u4E0A\u54C1\u6392\u969C",
        studio: "\u89C6\u89C9\u521B\u4F5C",
        extension: "\u63D2\u4EF6\u5BA2\u6237\u7AEF",
        billing: "\u5145\u503C\u8D26\u5355",
        account: "\u8D26\u53F7\u6743\u76CA",
        other: "\u7EFC\u5408\u95EE\u9898"
      };
      return map[cat] || cat;
    };
    const priorityBadgeColor = (p) => {
      switch (p) {
        case "urgent":
          return "error";
        case "high":
          return "warning";
        case "normal":
          return "info";
        case "low":
          return "neutral";
        default:
          return "neutral";
      }
    };
    const priorityLabel = (p) => {
      const map = {
        urgent: "\u7D27\u6025",
        high: "\u9AD8\u4F18",
        normal: "\u666E\u901A",
        low: "\u4F4E"
      };
      return map[p] || p;
    };
    const replierLabel = (r) => {
      switch (r) {
        case "user":
          return "\u7528\u6237\u63D0\u95EE";
        case "admin":
          return "\u5BA2\u670D\u5DF2\u56DE\u590D";
        case "bot":
          return "AI \u667A\u80FD\u7B54\u590D";
        case "system":
          return "\u7CFB\u7EDF\u72B6\u6001\u53D8\u66F4";
        default:
          return r;
      }
    };
    const messageBubbleClass = (senderType) => {
      switch (senderType) {
        case "bot":
          return "bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40";
        case "admin":
          return "bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200/60 dark:border-purple-900/40";
        case "system":
          return "bg-gray-100/70 dark:bg-white/[0.04] text-xs text-gray-500";
        default:
          return "bg-white dark:bg-[#18181b] border border-gray-200/80 dark:border-white/5";
      }
    };
    const senderAvatarClass = (senderType) => {
      switch (senderType) {
        case "bot":
          return "bg-emerald-500 text-white";
        case "admin":
          return "bg-purple-600 text-white";
        case "system":
          return "bg-gray-400 text-white";
        default:
          return "bg-blue-500 text-white";
      }
    };
    const senderIcon = (senderType) => {
      switch (senderType) {
        case "bot":
          return "ph:robot-bold";
        case "admin":
          return "ph:shield-check-bold";
        case "system":
          return "ph:info-bold";
        default:
          return "ph:user-bold";
      }
    };
    const senderLabel = (senderType) => {
      switch (senderType) {
        case "bot":
          return "AI \u667A\u80FD\u52A9\u624B";
        case "admin":
          return "\u5BA2\u670D\u4E13\u5458";
        case "system":
          return "\u7CFB\u7EDF\u8BB0\u5F55";
        default:
          return "\u7528\u6237";
      }
    };
    const formatTime = (time) => {
      if (!time) return "-";
      const d = new Date(time);
      return d.toLocaleString("zh-CN", { hour12: false });
    };
    watch(unreadOnly, () => {
      activeStatus.value = ALL;
      void loadTickets(1);
    });
    watch(detailModalOpen, (open) => {
      if (!open && unreadOnly.value) void loadTickets(1);
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_UBadge = _sfc_main$R;
      const _component_UButton = _sfc_main$X;
      const _component_UIcon = _sfc_main$10;
      const _component_UInput = _sfc_main$D;
      const _component_USelect = _sfc_main$u;
      const _component_SupportUnreadBadge = __nuxt_component_1;
      const _component_FullScreenModal = __nuxt_component_6;
      const _component_SupportConversation = __nuxt_component_2;
      const _component_SupportMessageHistoryBar = __nuxt_component_3;
      const _component_SupportMessageContent = __nuxt_component_4;
      const _component_SupportMessageReadMark = __nuxt_component_5;
      const _component_SupportMessageEditor = __nuxt_component_6$1;
      const _component_ImageGalleryModal = __nuxt_component_12;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-col space-y-4 pb-12" }, _attrs))}><div class="flex flex-col sm:flex-row justify-between sm:items-center gap-3 shrink-0"><div><div class="flex items-center gap-2"><h1 class="text-2xl font-bold text-gray-900 dark:text-white tracking-tight"> \u5DE5\u5355\u4E0E\u7559\u8A00\u54A8\u8BE2\u4E2D\u5FC3 </h1>`);
      _push(ssrRenderComponent(_component_UBadge, {
        color: "primary",
        variant: "subtle",
        size: "xs",
        class: "font-mono font-medium"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(summary.value.all)}`);
          } else {
            return [
              createTextVNode(toDisplayString(summary.value.all), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><p class="text-gray-500 dark:text-gray-400 text-xs mt-0.5"> \u7EDF\u4E00\u627F\u63A5\u672A\u767B\u5F55\u8BBF\u5BA2\u552E\u524D/\u5546\u52A1\u54A8\u8BE2\u4E0E\u6CE8\u518C\u7528\u6237\u552E\u540E\u5DE5\u5355\uFF0C\u652F\u6301\u7AD9\u5185\u901A\u77E5\u4E0E\u90AE\u4EF6\u81EA\u52A8\u56DE\u6267 </p></div><div class="flex items-center gap-2">`);
      _push(ssrRenderComponent(_component_UButton, {
        color: "neutral",
        variant: "outline",
        icon: "ph:arrow-clockwise",
        size: "sm",
        loading: loading.value,
        class: "rounded-xl",
        onClick: ($event) => loadTickets()
      }, null, _parent));
      _push(`</div></div><div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-7 gap-2.5 shrink-0"><!--[-->`);
      ssrRenderList(statusTabs.value, (st) => {
        _push(`<div class="${ssrRenderClass([{ "ring-2 ring-purple-500 border-purple-500": activeStatus.value === st.key }, "bg-white dark:bg-[#121214] border border-gray-200/70 dark:border-gray-800/60 rounded-xl px-3 py-2.5 shadow-2xs flex items-center justify-between cursor-pointer hover:border-purple-500/50 hover:bg-purple-50/20 dark:hover:bg-purple-950/10 transition-all"])}"><div class="flex items-center gap-2 min-w-0"><div class="${ssrRenderClass([st.bgClass, "w-8 h-8 rounded-lg flex items-center justify-center shrink-0"])}">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: st.icon,
          class: "w-4 h-4"
        }, null, _parent));
        _push(`</div><div class="truncate"><div class="text-xs font-medium text-gray-500 dark:text-gray-400 truncate">${ssrInterpolate(st.label)}</div></div></div><span class="text-base font-bold text-gray-900 dark:text-white font-mono ml-2 shrink-0">${ssrInterpolate(st.count)}</span></div>`);
      });
      _push(`<!--]--></div><div class="bg-white dark:bg-[#121214] border border-gray-200/70 dark:border-gray-800/60 rounded-xl p-3 flex flex-wrap gap-3 items-center justify-between"><div class="flex flex-wrap items-center gap-2.5 flex-1 min-w-[280px]">`);
      _push(ssrRenderComponent(_component_UInput, {
        modelValue: keyword.value,
        "onUpdate:modelValue": ($event) => keyword.value = $event,
        placeholder: "\u641C\u7D22\u5DE5\u5355\u53F7\u3001\u6807\u9898\u3001\u7528\u6237\u90AE\u7BB1...",
        icon: "ph:magnifying-glass",
        size: "sm",
        class: "w-64",
        onKeydown: ($event) => loadTickets(1)
      }, null, _parent));
      _push(ssrRenderComponent(_component_USelect, {
        modelValue: selectedCategory.value,
        "onUpdate:modelValue": [($event) => selectedCategory.value = $event, ($event) => loadTickets(1)],
        items: categoryOptions,
        size: "sm",
        class: "w-36"
      }, null, _parent));
      _push(ssrRenderComponent(_component_USelect, {
        modelValue: selectedPriority.value,
        "onUpdate:modelValue": [($event) => selectedPriority.value = $event, ($event) => loadTickets(1)],
        items: priorityOptions,
        size: "sm",
        class: "w-32"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        size: "sm",
        color: "neutral",
        variant: "soft",
        onClick: ($event) => loadTickets(1)
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u7B5B\u9009 `);
          } else {
            return [
              createTextVNode(" \u7B5B\u9009 ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        size: "sm",
        color: isStaffQueueActive.value ? "warning" : "neutral",
        variant: isStaffQueueActive.value ? "solid" : "soft",
        icon: "ph:headset",
        "aria-pressed": isStaffQueueActive.value,
        onClick: toggleStaffQueue
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u5F85\u5BA2\u670D\u5904\u7406 (${ssrInterpolate(staffQueueCount.value)}) `);
          } else {
            return [
              createTextVNode(" \u5F85\u5BA2\u670D\u5904\u7406 (" + toDisplayString(staffQueueCount.value) + ") ", 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UButton, {
        size: "sm",
        color: unreadOnly.value ? "primary" : "neutral",
        variant: unreadOnly.value ? "solid" : "soft",
        icon: "ph:bell",
        "aria-pressed": unreadOnly.value,
        onClick: toggleUnreadOnly
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` \u53EA\u770B\u672A\u8BFB `);
          } else {
            return [
              createTextVNode(" \u53EA\u770B\u672A\u8BFB ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="bg-white dark:bg-[#121214] border border-gray-200/70 dark:border-gray-800/60 rounded-2xl overflow-hidden shadow-2xs">`);
      if (loading.value) {
        _push(`<div class="p-12 text-center text-gray-400">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:spinner",
          class: "w-6 h-6 animate-spin mx-auto mb-2"
        }, null, _parent));
        _push(` \u52A0\u8F7D\u5DE5\u5355\u5217\u8868\u4E2D... </div>`);
      } else if (ticketsList.value.length === 0) {
        _push(`<div class="p-16 text-center text-gray-400">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:ticket",
          class: "w-12 h-12 mx-auto mb-3 opacity-40"
        }, null, _parent));
        _push(`<p class="text-sm font-medium">\u6682\u65E0\u7B26\u5408\u6761\u4EF6\u7684\u5DE5\u5355</p></div>`);
      } else {
        _push(`<div class="divide-y divide-gray-100 dark:divide-gray-800/60"><!--[-->`);
        ssrRenderList(ticketsList.value, (item) => {
          _push(`<div class="p-4 hover:bg-gray-50/80 dark:hover:bg-white/[0.02] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer"><div class="min-w-0 flex-1 space-y-1.5"><div class="flex items-center gap-2 flex-wrap"><span class="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400">${ssrInterpolate(item.ticketNo)}</span>`);
          _push(ssrRenderComponent(_component_UBadge, {
            size: "xs",
            color: item.userId ? "primary" : "info",
            variant: "soft"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.userId ? "\u6CE8\u518C\u7528\u6237" : "\u8BBF\u5BA2\u54A8\u8BE2")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.userId ? "\u6CE8\u518C\u7528\u6237" : "\u8BBF\u5BA2\u54A8\u8BE2"), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_UBadge, {
            size: "xs",
            color: categoryBadgeColor(item.category),
            variant: "subtle"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(categoryLabel(item.category))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(categoryLabel(item.category)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_UBadge, {
            size: "xs",
            color: priorityBadgeColor(item.priority),
            variant: "outline"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(priorityLabel(item.priority))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(priorityLabel(item.priority)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_UBadge, {
            size: "xs",
            color: statusBadgeColor(item.status),
            variant: statusBadgeVariant(item.status)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(statusLabel(item.status))}`);
              } else {
                return [
                  createTextVNode(toDisplayString(statusLabel(item.status)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(ssrRenderComponent(_component_SupportUnreadBadge, {
            count: item.unreadCount
          }, null, _parent));
          if (item.context) {
            _push(`<span class="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded font-medium">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:code-bold",
              class: "w-3 h-3"
            }, null, _parent));
            _push(` \u542B\u4E0A\u4E0B\u6587\u5FEB\u7167 </span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="text-sm font-medium text-gray-900 dark:text-white truncate">${ssrInterpolate(item.title)}</div><div class="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400"><span class="inline-flex items-center gap-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:user",
            class: "w-3.5 h-3.5"
          }, null, _parent));
          _push(` ${ssrInterpolate(formatTicketSender(item))}</span>`);
          if (item.contactInfo) {
            _push(`<span class="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:chat-circle-dots",
              class: "w-3.5 h-3.5"
            }, null, _parent));
            _push(` ${ssrInterpolate(item.contactInfo)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<span class="inline-flex items-center gap-1">`);
          _push(ssrRenderComponent(_component_UIcon, {
            name: "ph:clock",
            class: "w-3.5 h-3.5"
          }, null, _parent));
          _push(` \u6700\u540E\u66F4\u65B0: ${ssrInterpolate(formatTime(item.lastRepliedAt || item.createdAt))} (${ssrInterpolate(replierLabel(item.lastRepliedBy))}) </span></div>`);
          if (item.lastMessage && item.lastMessage !== item.title) {
            _push(`<div class="flex items-center gap-1.5 text-sm text-muted">`);
            _push(ssrRenderComponent(_component_UIcon, {
              name: "ph:chat-centered-text",
              class: "size-4 shrink-0",
              "aria-hidden": "true"
            }, null, _parent));
            _push(`<p class="min-w-0 truncate">${ssrInterpolate(item.lastMessage)}</p></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="flex items-center gap-2 shrink-0">`);
          if (unref(hasAdminPerm)("tickets:edit")) {
            _push(ssrRenderComponent(_component_USelect, {
              "model-value": item.status,
              items: statusOptionsFor(item.status),
              size: "xs",
              class: "w-32",
              "aria-label": "\u5FEB\u6377\u4FEE\u6539\u5DE5\u5355\u72B6\u6001",
              disabled: rowStatusPendingId.value !== null || ticketControlsBusy.value,
              "onUpdate:modelValue": ($event) => updateListTicketStatus(item, $event)
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(ssrRenderComponent(_component_UButton, {
            size: "xs",
            color: "primary",
            variant: "soft",
            icon: "ph:chat-teardrop-text",
            onClick: ($event) => openTicketDetail(item.id)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` \u5904\u7406\u5DE5\u5355 `);
              } else {
                return [
                  createTextVNode(" \u5904\u7406\u5DE5\u5355 ")
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      if (totalPages.value > 1) {
        _push(`<div class="p-3 border-t border-gray-100 dark:border-gray-800/60 flex items-center justify-between text-xs text-gray-500"><div>\u5171 ${ssrInterpolate(totalItems.value)} \u6761\u5DE5\u5355</div><div class="flex items-center gap-1">`);
        _push(ssrRenderComponent(_component_UButton, {
          size: "xs",
          color: "neutral",
          variant: "ghost",
          disabled: page.value <= 1,
          onClick: ($event) => loadTickets(page.value - 1)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u4E0A\u4E00\u9875 `);
            } else {
              return [
                createTextVNode(" \u4E0A\u4E00\u9875 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<span class="px-2 font-mono font-medium">${ssrInterpolate(page.value)} / ${ssrInterpolate(totalPages.value)}</span>`);
        _push(ssrRenderComponent(_component_UButton, {
          size: "xs",
          color: "neutral",
          variant: "ghost",
          disabled: page.value >= totalPages.value,
          onClick: ($event) => loadTickets(page.value + 1)
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u4E0B\u4E00\u9875 `);
            } else {
              return [
                createTextVNode(" \u4E0B\u4E00\u9875 ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_FullScreenModal, {
        modelValue: detailModalOpen.value,
        "onUpdate:modelValue": ($event) => detailModalOpen.value = $event,
        title: !detailLoading.value && ((_a = detailTicket.value) == null ? void 0 : _a.ticketNo) ? `\u5DE5\u5355\u8BE6\u60C5 \xB7 ${detailTicket.value.ticketNo}` : "\u5DE5\u5355\u8BE6\u60C5",
        "default-fullscreen": false,
        "max-width": "sm:max-w-4xl"
      }, createSlots({
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (detailLoading.value) {
              _push2(`<div class="py-10 text-center text-muted"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UIcon, {
                name: "ph:spinner",
                class: "w-7 h-7 animate-spin mx-auto mb-2 text-primary"
              }, null, _parent2, _scopeId));
              _push2(` \u6B63\u5728\u8F7D\u5165\u5DE5\u5355\u8BE6\u60C5... </div>`);
            } else if (detailTicket.value) {
              _push2(`<div class="space-y-5"${_scopeId}><div class="bg-gray-50 dark:bg-white/[0.03] p-4 rounded-2xl border border-gray-100 dark:border-white/5 space-y-3"${_scopeId}><div class="flex flex-wrap items-start justify-between gap-3"${_scopeId}><div class="space-y-1.5 min-w-0 flex-1"${_scopeId}><div class="text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2 flex-wrap"${_scopeId}>${ssrInterpolate(detailTicket.value.title)} `);
              _push2(ssrRenderComponent(_component_UBadge, {
                size: "xs",
                color: detailTicket.value.userId ? "primary" : "info",
                variant: "soft"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(detailTicket.value.userId ? "\u6CE8\u518C\u7528\u6237" : "\u8BBF\u5BA2\u54A8\u8BE2")}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(detailTicket.value.userId ? "\u6CE8\u518C\u7528\u6237" : "\u8BBF\u5BA2\u54A8\u8BE2"), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UBadge, {
                size: "xs",
                color: statusBadgeColor(detailTicket.value.status),
                variant: statusBadgeVariant(detailTicket.value.status)
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(statusLabel(detailTicket.value.status))}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(statusLabel(detailTicket.value.status)), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div class="text-xs text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-x-4 gap-y-1"${_scopeId}><span${_scopeId}>\u63D0\u95EE\u4EBA\uFF1A${ssrInterpolate(formatTicketSender(detailTicket.value))}</span>`);
              if (detailTicket.value.contactEmail || detailTicket.value.userEmail) {
                _push2(`<span class="inline-flex items-center gap-1"${_scopeId}> \u90AE\u7BB1\uFF1A<code class="font-mono text-gray-700 dark:text-gray-200"${_scopeId}>${ssrInterpolate(detailTicket.value.contactEmail || detailTicket.value.userEmail)}</code></span>`);
              } else {
                _push2(`<!---->`);
              }
              if (detailTicket.value.contactInfo) {
                _push2(`<span class="inline-flex items-center gap-1"${_scopeId}> \u8054\u7CFB\u65B9\u5F0F\uFF1A<code class="font-mono text-blue-600 dark:text-blue-400 font-semibold"${_scopeId}>${ssrInterpolate(detailTicket.value.contactInfo)}</code><button type="button" class="text-[11px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"${_scopeId}> \u590D\u5236 </button></span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span${_scopeId}>\u5206\u7C7B\uFF1A${ssrInterpolate(categoryLabel(detailTicket.value.category))}</span><span${_scopeId}>\u521B\u5EFA\u65F6\u95F4\uFF1A${ssrInterpolate(formatTime(detailTicket.value.createdAt))}</span></div></div><div class="flex items-center gap-2 shrink-0"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_USelect, {
                "model-value": detailTicket.value.priority,
                items: priorityUpdateOptions,
                size: "xs",
                class: "w-28",
                "aria-label": "\u5DE5\u5355\u4F18\u5148\u7EA7",
                disabled: !unref(hasAdminPerm)("tickets:edit") || ticketControlsBusy.value,
                "onUpdate:modelValue": ($event) => updateTicket({ priority: $event })
              }, null, _parent2, _scopeId));
              _push2(`</div></div><div class="pt-3 border-t border-gray-200/70 dark:border-white/5 space-y-2"${_scopeId}><div class="flex flex-wrap items-center justify-between gap-2"${_scopeId}><div class="text-xs text-gray-600 dark:text-gray-300 flex items-center gap-1.5"${_scopeId}><span class="font-semibold text-gray-800 dark:text-gray-100"${_scopeId}>\u5DE5\u5355\u72B6\u6001</span><span class="text-gray-400"${_scopeId}>\xB7</span><span${_scopeId}>${ssrInterpolate(statusDescription(detailTicket.value.status))}</span></div></div>`);
              if (unref(hasAdminPerm)("tickets:edit")) {
                _push2(`<div class="flex flex-wrap items-center gap-1.5" role="group" aria-label="\u5207\u6362\u5DE5\u5355\u72B6\u6001"${_scopeId}><!--[-->`);
                ssrRenderList(unref(manualStatusControls), (st) => {
                  _push2(ssrRenderComponent(_component_UButton, {
                    key: st.value,
                    size: "xs",
                    icon: st.icon,
                    color: detailTicket.value.status === st.value ? st.badgeColor : "neutral",
                    variant: detailTicket.value.status === st.value ? "solid" : "outline",
                    loading: ticketUpdatePending.value === st.value,
                    disabled: ticketControlsBusy.value || detailTicket.value.status === st.value,
                    "aria-pressed": detailTicket.value.status === st.value,
                    onClick: ($event) => updateTicket({ status: st.value })
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`${ssrInterpolate(st.label)}`);
                      } else {
                        return [
                          createTextVNode(toDisplayString(st.label), 1)
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
              if (detailUserFinance.value) {
                _push2(`<div class="rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/40 dark:bg-blue-950/20 p-3.5 space-y-3"${_scopeId}><div class="flex items-center justify-between text-xs font-semibold text-blue-900 dark:text-blue-300"${_scopeId}><div class="flex items-center gap-1.5"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:wallet-duotone",
                  class: "w-4 h-4 text-blue-600"
                }, null, _parent2, _scopeId));
                _push2(` \u63D0\u5355\u7528\u6237\u8D26\u6237\u8D44\u4EA7\u6982\u51B5 (User Balance &amp; Orders) </div>`);
                if (unref(hasAdminPerm)("tickets:edit")) {
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "primary",
                    variant: "soft",
                    icon: "ph:plus-circle-bold",
                    class: "rounded-lg",
                    onClick: openCompensation
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(` \u5FEB\u6377\u53D1\u653E\u8D22\u52A1\u8865\u507F / \u989D\u5EA6 `);
                      } else {
                        return [
                          createTextVNode(" \u5FEB\u6377\u53D1\u653E\u8D22\u52A1\u8865\u507F / \u989D\u5EA6 ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div><div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs"${_scopeId}><div class="bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u73B0\u91D1\u4F59\u989D</span><span class="font-mono font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>${ssrInterpolate(unref(formatCurrencyAmount)(detailUserFinance.value.cashBalance, baseCurrency.value))}</span></div><div class="bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u7B97\u529B/\u8D60\u9001\u70B9\u6570</span><span class="font-mono font-bold text-[#6d4cff] dark:text-[#8ea3ff] text-sm"${_scopeId}>${ssrInterpolate(detailUserFinance.value.grantBalance)} \u70B9</span></div><div class="bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u8BA2\u9605\u989D\u5EA6</span><span class="font-mono font-bold text-gray-900 dark:text-white text-sm"${_scopeId}>${ssrInterpolate(detailUserFinance.value.subBalance)}</span></div><div class="bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u4F1A\u5458\u7B49\u7EA7</span><span class="font-mono font-medium text-amber-600 dark:text-amber-400"${_scopeId}>VIP ${ssrInterpolate(detailUserFinance.value.tierLevel)}</span></div></div>`);
                if (detailRecentOrders.value && detailRecentOrders.value.length > 0) {
                  _push2(`<div class="pt-1 border-t border-blue-100/60 dark:border-blue-900/30 text-[11px] text-gray-600 dark:text-gray-400 flex flex-wrap items-center gap-3"${_scopeId}><span class="font-medium text-gray-700 dark:text-gray-300"${_scopeId}>\u6700\u8FD1\u8BA2\u5355\uFF1A</span><!--[-->`);
                  ssrRenderList(detailRecentOrders.value, (ord) => {
                    _push2(`<div class="inline-flex items-center gap-1.5 font-mono"${_scopeId}><span${_scopeId}>${ssrInterpolate(ord.id.slice(0, 10))}... (${ssrInterpolate(ord.amount)} ${ssrInterpolate(ord.currency)})</span>`);
                    _push2(ssrRenderComponent(_component_UBadge, {
                      size: "2xs",
                      color: ord.payStatus === "paid" ? "success" : "warning",
                      variant: "subtle"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`${ssrInterpolate(ord.payStatus)}`);
                        } else {
                          return [
                            createTextVNode(toDisplayString(ord.payStatus), 1)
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
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              if (detailTicket.value.context) {
                _push2(`<div class="rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5 space-y-2"${_scopeId}><div class="flex items-center justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300"${_scopeId}><div class="flex items-center gap-1.5"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UIcon, {
                  name: "ph:cpu-duotone",
                  class: "w-4 h-4 text-emerald-600"
                }, null, _parent2, _scopeId));
                _push2(` \u73B0\u573A\u73AF\u5883\u4E0E\u9519\u8BEF\u8BCA\u65AD\u5FEB\u7167 (Context Snapshot) </div><button type="button" class="text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer text-[11px]"${_scopeId}>${ssrInterpolate(showRawContext.value ? "\u6536\u8D77\u5B8C\u6574\u539F\u59CB JSON" : "\u67E5\u770B\u5B8C\u6574\u539F\u59CB JSON")}</button></div><div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-gray-700 dark:text-gray-300"${_scopeId}>`);
                if (detailTicket.value.context.sourcePath) {
                  _push2(`<div class="bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u6765\u6E90\u9875\u9762 (Source Path)</span><span class="font-mono font-medium truncate block"${_scopeId}>${ssrInterpolate(detailTicket.value.context.sourcePath)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (detailTicket.value.context.locale) {
                  _push2(`<div class="bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u8BED\u8A00\u504F\u597D (Locale)</span><span class="font-mono font-medium"${_scopeId}>${ssrInterpolate(detailTicket.value.context.locale)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (detailTicket.value.context.channel) {
                  _push2(`<div class="bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u76EE\u6807\u6E20\u9053</span><span class="font-mono font-medium"${_scopeId}>${ssrInterpolate(detailTicket.value.context.channel)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (detailTicket.value.context.productId) {
                  _push2(`<div class="bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u5546\u54C1 ID</span><span class="font-mono font-medium truncate block"${_scopeId}>${ssrInterpolate(detailTicket.value.context.productId)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (detailTicket.value.context.offerId) {
                  _push2(`<div class="bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>SKU \u8D27\u53F7 (Offer ID)</span><span class="font-mono font-medium truncate block"${_scopeId}>${ssrInterpolate(detailTicket.value.context.offerId)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (detailTicket.value.context.taskId) {
                  _push2(`<div class="bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"${_scopeId}><span class="text-gray-400 block text-[11px]"${_scopeId}>\u4E91\u7AEF\u4EFB\u52A1 ID</span><span class="font-mono font-medium truncate block"${_scopeId}>${ssrInterpolate(detailTicket.value.context.taskId)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                if (detailTicket.value.context.lastError) {
                  _push2(`<div class="col-span-2 sm:col-span-3 bg-red-50/80 dark:bg-red-950/30 p-2 rounded border border-red-200 dark:border-red-900/40 text-red-700 dark:text-red-300"${_scopeId}><span class="text-red-500 block text-[11px] font-medium"${_scopeId}>\u6355\u83B7\u7684\u5F02\u5E38\u4FE1\u606F (Last Error)</span><span class="font-mono text-xs break-all"${_scopeId}>${ssrInterpolate(detailTicket.value.context.lastError)}</span></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (showRawContext.value) {
                  _push2(`<div class="mt-2"${_scopeId}><pre class="bg-gray-900 text-emerald-400 p-3 rounded-lg text-xs font-mono overflow-x-auto max-h-52"${_scopeId}>${ssrInterpolate(JSON.stringify(detailTicket.value.context, null, 2))}</pre></div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(ssrRenderComponent(_component_SupportConversation, {
                key: detailTicket.value.id,
                ticket: detailTicket.value,
                admin: "",
                active: detailModalOpen.value && !detailLoading.value,
                "can-mark-read": unref(hasAdminPerm)("tickets:edit"),
                class: "space-y-2 pt-2",
                onRead: handleTicketRead
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<div class="flex items-center justify-between gap-2"${_scopeId2}><div class="flex items-center gap-2"${_scopeId2}><h4 class="text-xs font-semibold uppercase tracking-wider text-gray-400"${_scopeId2}>\u4EA4\u6D41\u8BB0\u5F55\u4E0E\u6D88\u606F\u6D41</h4>`);
                    if (detailMessagesTotal.value > 0) {
                      _push3(`<span class="text-[11px] text-gray-400 font-mono"${_scopeId2}> \u5171 ${ssrInterpolate(detailMessagesTotal.value)} \u6761 </span>`);
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div>`);
                    if (detailHasUnseenNewMessages.value || detailScrolledUp.value) {
                      _push3(ssrRenderComponent(_component_UButton, {
                        size: "2xs",
                        color: detailHasUnseenNewMessages.value ? "primary" : "neutral",
                        variant: detailHasUnseenNewMessages.value ? "solid" : "soft",
                        icon: "ph:arrow-down-bold",
                        onClick: ($event) => scrollDetailMessagesToBottom(true)
                      }, {
                        default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                          if (_push4) {
                            _push4(`${ssrInterpolate(detailHasUnseenNewMessages.value ? "\u6709\u65B0\u6D88\u606F \xB7 \u56DE\u5230\u5E95\u90E8" : "\u56DE\u5230\u5E95\u90E8")}`);
                          } else {
                            return [
                              createTextVNode(toDisplayString(detailHasUnseenNewMessages.value ? "\u6709\u65B0\u6D88\u606F \xB7 \u56DE\u5230\u5E95\u90E8" : "\u56DE\u5230\u5E95\u90E8"), 1)
                            ];
                          }
                        }),
                        _: 1
                      }, _parent3, _scopeId2));
                    } else {
                      _push3(`<!---->`);
                    }
                    _push3(`</div><div class="max-h-[46vh] min-h-[200px] overflow-y-auto rounded-xl border border-gray-200/70 dark:border-white/10 bg-gray-50/40 dark:bg-black/15 p-3 space-y-3"${_scopeId2}>`);
                    _push3(ssrRenderComponent(_component_SupportMessageHistoryBar, {
                      "has-more-before": detailMessagesMeta.value.hasMoreBefore,
                      "remaining-before-count": detailMessagesMeta.value.remainingBeforeCount,
                      total: detailMessagesTotal.value,
                      loading: loadingOlderMessages.value,
                      "loaded-older": hasLoadedOlderMessages.value,
                      locale: "zh",
                      onLoadOlder: loadOlderDetailMessages
                    }, null, _parent3, _scopeId2));
                    _push3(`<!--[-->`);
                    ssrRenderList(detailMessages.value, (msg) => {
                      _push3(`<div class="${ssrRenderClass([messageBubbleClass(msg.senderType), "flex gap-3 p-3.5 rounded-xl text-sm"])}"${_scopeId2}><div class="shrink-0 pt-0.5"${_scopeId2}><div class="${ssrRenderClass([senderAvatarClass(msg.senderType), "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"])}"${_scopeId2}>`);
                      _push3(ssrRenderComponent(_component_UIcon, {
                        name: senderIcon(msg.senderType),
                        class: "w-4 h-4"
                      }, null, _parent3, _scopeId2));
                      _push3(`</div></div><div class="min-w-0 flex-1 space-y-1"${_scopeId2}><div class="flex items-center justify-between text-xs"${_scopeId2}><span class="font-semibold text-gray-900 dark:text-white"${_scopeId2}>${ssrInterpolate(msg.senderName || senderLabel(msg.senderType))}</span><span class="text-gray-400 text-[11px]"${_scopeId2}>${ssrInterpolate(formatTime(msg.createdAt))}</span></div>`);
                      _push3(ssrRenderComponent(_component_SupportMessageContent, {
                        content: msg.content,
                        class: "text-gray-800 dark:text-gray-200"
                      }, null, _parent3, _scopeId2));
                      if (normalizeMsgAttachments(msg.attachments).length > 0) {
                        _push3(`<div class="flex flex-wrap gap-2 pt-2"${_scopeId2}><!--[-->`);
                        ssrRenderList(normalizeMsgAttachments(msg.attachments), (att, aIdx) => {
                          _push3(ssrRenderComponent(_component_UButton, {
                            key: att.url || aIdx,
                            color: "neutral",
                            variant: "outline",
                            class: "size-16 overflow-hidden rounded-xl p-0",
                            "aria-label": att.name ? `\u9884\u89C8 ${att.name}` : "\u9884\u89C8\u9644\u4EF6",
                            onClick: ($event) => previewAttachments(normalizeMsgAttachments(msg.attachments), aIdx)
                          }, {
                            default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                              if (_push4) {
                                _push4(`<img${ssrRenderAttr("crossorigin", unref(controlledMediaCors)(att.url))}${ssrRenderAttr("src", unref(buildImageProxyUrl)(att.url))} alt="" loading="lazy" decoding="async" class="size-full object-cover"${_scopeId3}>`);
                              } else {
                                return [
                                  createVNode("img", {
                                    crossorigin: unref(controlledMediaCors)(att.url),
                                    src: unref(buildImageProxyUrl)(att.url),
                                    alt: "",
                                    loading: "lazy",
                                    decoding: "async",
                                    class: "size-full object-cover"
                                  }, null, 8, ["crossorigin", "src"])
                                ];
                              }
                            }),
                            _: 2
                          }, _parent3, _scopeId2));
                        });
                        _push3(`<!--]--></div>`);
                      } else {
                        _push3(`<!---->`);
                      }
                      _push3(ssrRenderComponent(_component_SupportMessageReadMark, { message: msg }, null, _parent3, _scopeId2));
                      _push3(`</div></div>`);
                    });
                    _push3(`<!--]--></div>`);
                  } else {
                    return [
                      createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                        createVNode("div", { class: "flex items-center gap-2" }, [
                          createVNode("h4", { class: "text-xs font-semibold uppercase tracking-wider text-gray-400" }, "\u4EA4\u6D41\u8BB0\u5F55\u4E0E\u6D88\u606F\u6D41"),
                          detailMessagesTotal.value > 0 ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "text-[11px] text-gray-400 font-mono"
                          }, " \u5171 " + toDisplayString(detailMessagesTotal.value) + " \u6761 ", 1)) : createCommentVNode("", true)
                        ]),
                        detailHasUnseenNewMessages.value || detailScrolledUp.value ? (openBlock(), createBlock(_component_UButton, {
                          key: 0,
                          size: "2xs",
                          color: detailHasUnseenNewMessages.value ? "primary" : "neutral",
                          variant: detailHasUnseenNewMessages.value ? "solid" : "soft",
                          icon: "ph:arrow-down-bold",
                          onClick: ($event) => scrollDetailMessagesToBottom(true)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detailHasUnseenNewMessages.value ? "\u6709\u65B0\u6D88\u606F \xB7 \u56DE\u5230\u5E95\u90E8" : "\u56DE\u5230\u5E95\u90E8"), 1)
                          ]),
                          _: 1
                        }, 8, ["color", "variant", "onClick"])) : createCommentVNode("", true)
                      ]),
                      createVNode("div", {
                        ref_key: "messagesScrollRef",
                        ref: messagesScrollRef,
                        class: "max-h-[46vh] min-h-[200px] overflow-y-auto rounded-xl border border-gray-200/70 dark:border-white/10 bg-gray-50/40 dark:bg-black/15 p-3 space-y-3",
                        onScroll: handleDetailMessagesScroll
                      }, [
                        createVNode(_component_SupportMessageHistoryBar, {
                          "has-more-before": detailMessagesMeta.value.hasMoreBefore,
                          "remaining-before-count": detailMessagesMeta.value.remainingBeforeCount,
                          total: detailMessagesTotal.value,
                          loading: loadingOlderMessages.value,
                          "loaded-older": hasLoadedOlderMessages.value,
                          locale: "zh",
                          onLoadOlder: loadOlderDetailMessages
                        }, null, 8, ["has-more-before", "remaining-before-count", "total", "loading", "loaded-older"]),
                        (openBlock(true), createBlock(Fragment, null, renderList(detailMessages.value, (msg) => {
                          return openBlock(), createBlock("div", {
                            key: msg.id,
                            class: ["flex gap-3 p-3.5 rounded-xl text-sm", messageBubbleClass(msg.senderType)]
                          }, [
                            createVNode("div", { class: "shrink-0 pt-0.5" }, [
                              createVNode("div", {
                                class: ["w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold", senderAvatarClass(msg.senderType)]
                              }, [
                                createVNode(_component_UIcon, {
                                  name: senderIcon(msg.senderType),
                                  class: "w-4 h-4"
                                }, null, 8, ["name"])
                              ], 2)
                            ]),
                            createVNode("div", { class: "min-w-0 flex-1 space-y-1" }, [
                              createVNode("div", { class: "flex items-center justify-between text-xs" }, [
                                createVNode("span", { class: "font-semibold text-gray-900 dark:text-white" }, toDisplayString(msg.senderName || senderLabel(msg.senderType)), 1),
                                createVNode("span", { class: "text-gray-400 text-[11px]" }, toDisplayString(formatTime(msg.createdAt)), 1)
                              ]),
                              createVNode(_component_SupportMessageContent, {
                                content: msg.content,
                                class: "text-gray-800 dark:text-gray-200"
                              }, null, 8, ["content"]),
                              normalizeMsgAttachments(msg.attachments).length > 0 ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "flex flex-wrap gap-2 pt-2"
                              }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(normalizeMsgAttachments(msg.attachments), (att, aIdx) => {
                                  return openBlock(), createBlock(_component_UButton, {
                                    key: att.url || aIdx,
                                    color: "neutral",
                                    variant: "outline",
                                    class: "size-16 overflow-hidden rounded-xl p-0",
                                    "aria-label": att.name ? `\u9884\u89C8 ${att.name}` : "\u9884\u89C8\u9644\u4EF6",
                                    onClick: ($event) => previewAttachments(normalizeMsgAttachments(msg.attachments), aIdx)
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("img", {
                                        crossorigin: unref(controlledMediaCors)(att.url),
                                        src: unref(buildImageProxyUrl)(att.url),
                                        alt: "",
                                        loading: "lazy",
                                        decoding: "async",
                                        class: "size-full object-cover"
                                      }, null, 8, ["crossorigin", "src"])
                                    ]),
                                    _: 2
                                  }, 1032, ["aria-label", "onClick"]);
                                }), 128))
                              ])) : createCommentVNode("", true),
                              createVNode(_component_SupportMessageReadMark, { message: msg }, null, 8, ["message"])
                            ])
                          ], 2);
                        }), 128))
                      ], 544)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (unref(hasAdminPerm)("tickets:edit")) {
                _push2(`<div class="border-t border-gray-200/80 dark:border-gray-800/80 pt-4 space-y-3"${_scopeId}>`);
                if (detailTicket.value.status === "closed") {
                  _push2(`<div class="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.03] px-3 py-2 text-xs text-gray-600 dark:text-gray-300 flex flex-wrap items-center justify-between gap-2"${_scopeId}><div class="flex items-center gap-2 min-w-0"${_scopeId}>`);
                  _push2(ssrRenderComponent(_component_UIcon, {
                    name: "ph:lock-simple",
                    class: "w-4 h-4 shrink-0 text-gray-500"
                  }, null, _parent2, _scopeId));
                  _push2(`<span${_scopeId}>\u5F53\u524D\u5DE5\u5355\u5DF2\u5173\u95ED\uFF0C\u7528\u6237\u4FA7\u5DF2\u9501\u5B9A\u65E0\u6CD5\u7EE7\u7EED\u8FFD\u95EE\uFF1B\u5982\u9700\u6062\u590D\u6C9F\u901A\uFF0C\u8BF7\u5148\u91CD\u65B0\u6253\u5F00\u3002</span></div>`);
                  _push2(ssrRenderComponent(_component_UButton, {
                    size: "xs",
                    color: "info",
                    variant: "soft",
                    icon: "ph:arrow-counter-clockwise",
                    loading: ticketUpdatePending.value === "in_progress",
                    disabled: ticketControlsBusy.value,
                    onClick: ($event) => updateTicket({ status: "in_progress" })
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(` \u91CD\u65B0\u6253\u5F00 `);
                      } else {
                        return [
                          createTextVNode(" \u91CD\u65B0\u6253\u5F00 ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent2, _scopeId));
                  _push2(`</div>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`<div class="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500"${_scopeId}><span${_scopeId}>\u5FEB\u6377\u56DE\u590D\u6A21\u677F\uFF1A</span><div class="flex flex-wrap items-center gap-1.5"${_scopeId}><button type="button" class="px-2 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded text-[11px] cursor-pointer"${_scopeId}> \u54A8\u8BE2\u5DF2\u8DDF\u8FDB </button><button type="button" class="px-2 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded text-[11px] cursor-pointer"${_scopeId}> \u5DF2\u4FEE\u590D\u91CD\u8BD5 </button><button type="button" class="px-2 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded text-[11px] cursor-pointer"${_scopeId}> \u5DF2\u8865\u53D1\u989D\u5EA6 </button></div></div>`);
                _push2(ssrRenderComponent(_component_SupportMessageEditor, {
                  modelValue: replyContent.value,
                  "onUpdate:modelValue": ($event) => replyContent.value = $event,
                  placeholder: "\u8F93\u5165\u56DE\u590D\u5185\u5BB9\uFF0C\u652F\u6301 Markdown\u3001\u94FE\u63A5\u548C\u4EE3\u7801...",
                  rows: 3,
                  disabled: replySubmitting.value,
                  class: "w-full"
                }, null, _parent2, _scopeId));
                _push2(ssrRenderComponent(TicketAttachmentUpload, {
                  modelValue: adminReplyAttachments.value,
                  "onUpdate:modelValue": ($event) => adminReplyAttachments.value = $event,
                  "admin-mode": "",
                  onPreview: previewAttachments
                }, null, _parent2, _scopeId));
                _push2(`</div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<p class="py-10 text-center text-sm text-muted"${_scopeId}>\u672A\u80FD\u8F7D\u5165\u5DE5\u5355\u8BE6\u60C5</p>`);
            }
            _push2(ssrRenderComponent(_component_ImageGalleryModal, {
              open: previewModalOpen.value,
              "onUpdate:open": ($event) => previewModalOpen.value = $event,
              "current-index": previewIndex.value,
              "onUpdate:currentIndex": ($event) => previewIndex.value = $event,
              images: previewImages.value,
              labels: attachmentPreviewLabels,
              downloadable: false
            }, null, _parent2, _scopeId));
          } else {
            return [
              detailLoading.value ? (openBlock(), createBlock("div", {
                key: 0,
                class: "py-10 text-center text-muted"
              }, [
                createVNode(_component_UIcon, {
                  name: "ph:spinner",
                  class: "w-7 h-7 animate-spin mx-auto mb-2 text-primary"
                }),
                createTextVNode(" \u6B63\u5728\u8F7D\u5165\u5DE5\u5355\u8BE6\u60C5... ")
              ])) : detailTicket.value ? (openBlock(), createBlock("div", {
                key: 1,
                class: "space-y-5"
              }, [
                createVNode("div", { class: "bg-gray-50 dark:bg-white/[0.03] p-4 rounded-2xl border border-gray-100 dark:border-white/5 space-y-3" }, [
                  createVNode("div", { class: "flex flex-wrap items-start justify-between gap-3" }, [
                    createVNode("div", { class: "space-y-1.5 min-w-0 flex-1" }, [
                      createVNode("div", { class: "text-base font-semibold text-gray-900 dark:text-white flex items-center gap-2 flex-wrap" }, [
                        createTextVNode(toDisplayString(detailTicket.value.title) + " ", 1),
                        createVNode(_component_UBadge, {
                          size: "xs",
                          color: detailTicket.value.userId ? "primary" : "info",
                          variant: "soft"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detailTicket.value.userId ? "\u6CE8\u518C\u7528\u6237" : "\u8BBF\u5BA2\u54A8\u8BE2"), 1)
                          ]),
                          _: 1
                        }, 8, ["color"]),
                        createVNode(_component_UBadge, {
                          size: "xs",
                          color: statusBadgeColor(detailTicket.value.status),
                          variant: statusBadgeVariant(detailTicket.value.status)
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(statusLabel(detailTicket.value.status)), 1)
                          ]),
                          _: 1
                        }, 8, ["color", "variant"])
                      ]),
                      createVNode("div", { class: "text-xs text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-x-4 gap-y-1" }, [
                        createVNode("span", null, "\u63D0\u95EE\u4EBA\uFF1A" + toDisplayString(formatTicketSender(detailTicket.value)), 1),
                        detailTicket.value.contactEmail || detailTicket.value.userEmail ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "inline-flex items-center gap-1"
                        }, [
                          createTextVNode(" \u90AE\u7BB1\uFF1A"),
                          createVNode("code", { class: "font-mono text-gray-700 dark:text-gray-200" }, toDisplayString(detailTicket.value.contactEmail || detailTicket.value.userEmail), 1)
                        ])) : createCommentVNode("", true),
                        detailTicket.value.contactInfo ? (openBlock(), createBlock("span", {
                          key: 1,
                          class: "inline-flex items-center gap-1"
                        }, [
                          createTextVNode(" \u8054\u7CFB\u65B9\u5F0F\uFF1A"),
                          createVNode("code", { class: "font-mono text-blue-600 dark:text-blue-400 font-semibold" }, toDisplayString(detailTicket.value.contactInfo), 1),
                          createVNode("button", {
                            type: "button",
                            class: "text-[11px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer",
                            onClick: ($event) => copyText(detailTicket.value.contactInfo)
                          }, " \u590D\u5236 ", 8, ["onClick"])
                        ])) : createCommentVNode("", true),
                        createVNode("span", null, "\u5206\u7C7B\uFF1A" + toDisplayString(categoryLabel(detailTicket.value.category)), 1),
                        createVNode("span", null, "\u521B\u5EFA\u65F6\u95F4\uFF1A" + toDisplayString(formatTime(detailTicket.value.createdAt)), 1)
                      ])
                    ]),
                    createVNode("div", { class: "flex items-center gap-2 shrink-0" }, [
                      createVNode(_component_USelect, {
                        "model-value": detailTicket.value.priority,
                        items: priorityUpdateOptions,
                        size: "xs",
                        class: "w-28",
                        "aria-label": "\u5DE5\u5355\u4F18\u5148\u7EA7",
                        disabled: !unref(hasAdminPerm)("tickets:edit") || ticketControlsBusy.value,
                        "onUpdate:modelValue": ($event) => updateTicket({ priority: $event })
                      }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"])
                    ])
                  ]),
                  createVNode("div", { class: "pt-3 border-t border-gray-200/70 dark:border-white/5 space-y-2" }, [
                    createVNode("div", { class: "flex flex-wrap items-center justify-between gap-2" }, [
                      createVNode("div", { class: "text-xs text-gray-600 dark:text-gray-300 flex items-center gap-1.5" }, [
                        createVNode("span", { class: "font-semibold text-gray-800 dark:text-gray-100" }, "\u5DE5\u5355\u72B6\u6001"),
                        createVNode("span", { class: "text-gray-400" }, "\xB7"),
                        createVNode("span", null, toDisplayString(statusDescription(detailTicket.value.status)), 1)
                      ])
                    ]),
                    unref(hasAdminPerm)("tickets:edit") ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "flex flex-wrap items-center gap-1.5",
                      role: "group",
                      "aria-label": "\u5207\u6362\u5DE5\u5355\u72B6\u6001"
                    }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(manualStatusControls), (st) => {
                        return openBlock(), createBlock(_component_UButton, {
                          key: st.value,
                          size: "xs",
                          icon: st.icon,
                          color: detailTicket.value.status === st.value ? st.badgeColor : "neutral",
                          variant: detailTicket.value.status === st.value ? "solid" : "outline",
                          loading: ticketUpdatePending.value === st.value,
                          disabled: ticketControlsBusy.value || detailTicket.value.status === st.value,
                          "aria-pressed": detailTicket.value.status === st.value,
                          onClick: ($event) => updateTicket({ status: st.value })
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(st.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["icon", "color", "variant", "loading", "disabled", "aria-pressed", "onClick"]);
                      }), 128))
                    ])) : createCommentVNode("", true)
                  ])
                ]),
                detailUserFinance.value ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/40 dark:bg-blue-950/20 p-3.5 space-y-3"
                }, [
                  createVNode("div", { class: "flex items-center justify-between text-xs font-semibold text-blue-900 dark:text-blue-300" }, [
                    createVNode("div", { class: "flex items-center gap-1.5" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:wallet-duotone",
                        class: "w-4 h-4 text-blue-600"
                      }),
                      createTextVNode(" \u63D0\u5355\u7528\u6237\u8D26\u6237\u8D44\u4EA7\u6982\u51B5 (User Balance & Orders) ")
                    ]),
                    unref(hasAdminPerm)("tickets:edit") ? (openBlock(), createBlock(_component_UButton, {
                      key: 0,
                      size: "xs",
                      color: "primary",
                      variant: "soft",
                      icon: "ph:plus-circle-bold",
                      class: "rounded-lg",
                      onClick: openCompensation
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u5FEB\u6377\u53D1\u653E\u8D22\u52A1\u8865\u507F / \u989D\u5EA6 ")
                      ]),
                      _: 1
                    })) : createCommentVNode("", true)
                  ]),
                  createVNode("div", { class: "grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs" }, [
                    createVNode("div", { class: "bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40" }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u73B0\u91D1\u4F59\u989D"),
                      createVNode("span", { class: "font-mono font-bold text-gray-900 dark:text-white text-sm" }, toDisplayString(unref(formatCurrencyAmount)(detailUserFinance.value.cashBalance, baseCurrency.value)), 1)
                    ]),
                    createVNode("div", { class: "bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40" }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u7B97\u529B/\u8D60\u9001\u70B9\u6570"),
                      createVNode("span", { class: "font-mono font-bold text-[#6d4cff] dark:text-[#8ea3ff] text-sm" }, toDisplayString(detailUserFinance.value.grantBalance) + " \u70B9", 1)
                    ]),
                    createVNode("div", { class: "bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40" }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u8BA2\u9605\u989D\u5EA6"),
                      createVNode("span", { class: "font-mono font-bold text-gray-900 dark:text-white text-sm" }, toDisplayString(detailUserFinance.value.subBalance), 1)
                    ]),
                    createVNode("div", { class: "bg-white/80 dark:bg-black/20 p-2.5 rounded-lg border border-blue-100 dark:border-blue-900/40" }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u4F1A\u5458\u7B49\u7EA7"),
                      createVNode("span", { class: "font-mono font-medium text-amber-600 dark:text-amber-400" }, "VIP " + toDisplayString(detailUserFinance.value.tierLevel), 1)
                    ])
                  ]),
                  detailRecentOrders.value && detailRecentOrders.value.length > 0 ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "pt-1 border-t border-blue-100/60 dark:border-blue-900/30 text-[11px] text-gray-600 dark:text-gray-400 flex flex-wrap items-center gap-3"
                  }, [
                    createVNode("span", { class: "font-medium text-gray-700 dark:text-gray-300" }, "\u6700\u8FD1\u8BA2\u5355\uFF1A"),
                    (openBlock(true), createBlock(Fragment, null, renderList(detailRecentOrders.value, (ord) => {
                      return openBlock(), createBlock("div", {
                        key: ord.id,
                        class: "inline-flex items-center gap-1.5 font-mono"
                      }, [
                        createVNode("span", null, toDisplayString(ord.id.slice(0, 10)) + "... (" + toDisplayString(ord.amount) + " " + toDisplayString(ord.currency) + ")", 1),
                        createVNode(_component_UBadge, {
                          size: "2xs",
                          color: ord.payStatus === "paid" ? "success" : "warning",
                          variant: "subtle"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(ord.payStatus), 1)
                          ]),
                          _: 2
                        }, 1032, ["color"])
                      ]);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                detailTicket.value.context ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "rounded-xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5 space-y-2"
                }, [
                  createVNode("div", { class: "flex items-center justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300" }, [
                    createVNode("div", { class: "flex items-center gap-1.5" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:cpu-duotone",
                        class: "w-4 h-4 text-emerald-600"
                      }),
                      createTextVNode(" \u73B0\u573A\u73AF\u5883\u4E0E\u9519\u8BEF\u8BCA\u65AD\u5FEB\u7167 (Context Snapshot) ")
                    ]),
                    createVNode("button", {
                      type: "button",
                      class: "text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer text-[11px]",
                      onClick: ($event) => showRawContext.value = !showRawContext.value
                    }, toDisplayString(showRawContext.value ? "\u6536\u8D77\u5B8C\u6574\u539F\u59CB JSON" : "\u67E5\u770B\u5B8C\u6574\u539F\u59CB JSON"), 9, ["onClick"])
                  ]),
                  createVNode("div", { class: "grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-gray-700 dark:text-gray-300" }, [
                    detailTicket.value.context.sourcePath ? (openBlock(), createBlock("div", {
                      key: 0,
                      class: "bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"
                    }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u6765\u6E90\u9875\u9762 (Source Path)"),
                      createVNode("span", { class: "font-mono font-medium truncate block" }, toDisplayString(detailTicket.value.context.sourcePath), 1)
                    ])) : createCommentVNode("", true),
                    detailTicket.value.context.locale ? (openBlock(), createBlock("div", {
                      key: 1,
                      class: "bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"
                    }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u8BED\u8A00\u504F\u597D (Locale)"),
                      createVNode("span", { class: "font-mono font-medium" }, toDisplayString(detailTicket.value.context.locale), 1)
                    ])) : createCommentVNode("", true),
                    detailTicket.value.context.channel ? (openBlock(), createBlock("div", {
                      key: 2,
                      class: "bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"
                    }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u76EE\u6807\u6E20\u9053"),
                      createVNode("span", { class: "font-mono font-medium" }, toDisplayString(detailTicket.value.context.channel), 1)
                    ])) : createCommentVNode("", true),
                    detailTicket.value.context.productId ? (openBlock(), createBlock("div", {
                      key: 3,
                      class: "bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"
                    }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u5546\u54C1 ID"),
                      createVNode("span", { class: "font-mono font-medium truncate block" }, toDisplayString(detailTicket.value.context.productId), 1)
                    ])) : createCommentVNode("", true),
                    detailTicket.value.context.offerId ? (openBlock(), createBlock("div", {
                      key: 4,
                      class: "bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"
                    }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "SKU \u8D27\u53F7 (Offer ID)"),
                      createVNode("span", { class: "font-mono font-medium truncate block" }, toDisplayString(detailTicket.value.context.offerId), 1)
                    ])) : createCommentVNode("", true),
                    detailTicket.value.context.taskId ? (openBlock(), createBlock("div", {
                      key: 5,
                      class: "bg-white/70 dark:bg-black/20 p-2 rounded border border-emerald-100 dark:border-emerald-900/40"
                    }, [
                      createVNode("span", { class: "text-gray-400 block text-[11px]" }, "\u4E91\u7AEF\u4EFB\u52A1 ID"),
                      createVNode("span", { class: "font-mono font-medium truncate block" }, toDisplayString(detailTicket.value.context.taskId), 1)
                    ])) : createCommentVNode("", true),
                    detailTicket.value.context.lastError ? (openBlock(), createBlock("div", {
                      key: 6,
                      class: "col-span-2 sm:col-span-3 bg-red-50/80 dark:bg-red-950/30 p-2 rounded border border-red-200 dark:border-red-900/40 text-red-700 dark:text-red-300"
                    }, [
                      createVNode("span", { class: "text-red-500 block text-[11px] font-medium" }, "\u6355\u83B7\u7684\u5F02\u5E38\u4FE1\u606F (Last Error)"),
                      createVNode("span", { class: "font-mono text-xs break-all" }, toDisplayString(detailTicket.value.context.lastError), 1)
                    ])) : createCommentVNode("", true)
                  ]),
                  showRawContext.value ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "mt-2"
                  }, [
                    createVNode("pre", { class: "bg-gray-900 text-emerald-400 p-3 rounded-lg text-xs font-mono overflow-x-auto max-h-52" }, toDisplayString(JSON.stringify(detailTicket.value.context, null, 2)), 1)
                  ])) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                (openBlock(), createBlock(_component_SupportConversation, {
                  key: detailTicket.value.id,
                  ticket: detailTicket.value,
                  admin: "",
                  active: detailModalOpen.value && !detailLoading.value,
                  "can-mark-read": unref(hasAdminPerm)("tickets:edit"),
                  class: "space-y-2 pt-2",
                  onRead: handleTicketRead
                }, {
                  default: withCtx(() => [
                    createVNode("div", { class: "flex items-center justify-between gap-2" }, [
                      createVNode("div", { class: "flex items-center gap-2" }, [
                        createVNode("h4", { class: "text-xs font-semibold uppercase tracking-wider text-gray-400" }, "\u4EA4\u6D41\u8BB0\u5F55\u4E0E\u6D88\u606F\u6D41"),
                        detailMessagesTotal.value > 0 ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "text-[11px] text-gray-400 font-mono"
                        }, " \u5171 " + toDisplayString(detailMessagesTotal.value) + " \u6761 ", 1)) : createCommentVNode("", true)
                      ]),
                      detailHasUnseenNewMessages.value || detailScrolledUp.value ? (openBlock(), createBlock(_component_UButton, {
                        key: 0,
                        size: "2xs",
                        color: detailHasUnseenNewMessages.value ? "primary" : "neutral",
                        variant: detailHasUnseenNewMessages.value ? "solid" : "soft",
                        icon: "ph:arrow-down-bold",
                        onClick: ($event) => scrollDetailMessagesToBottom(true)
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detailHasUnseenNewMessages.value ? "\u6709\u65B0\u6D88\u606F \xB7 \u56DE\u5230\u5E95\u90E8" : "\u56DE\u5230\u5E95\u90E8"), 1)
                        ]),
                        _: 1
                      }, 8, ["color", "variant", "onClick"])) : createCommentVNode("", true)
                    ]),
                    createVNode("div", {
                      ref_key: "messagesScrollRef",
                      ref: messagesScrollRef,
                      class: "max-h-[46vh] min-h-[200px] overflow-y-auto rounded-xl border border-gray-200/70 dark:border-white/10 bg-gray-50/40 dark:bg-black/15 p-3 space-y-3",
                      onScroll: handleDetailMessagesScroll
                    }, [
                      createVNode(_component_SupportMessageHistoryBar, {
                        "has-more-before": detailMessagesMeta.value.hasMoreBefore,
                        "remaining-before-count": detailMessagesMeta.value.remainingBeforeCount,
                        total: detailMessagesTotal.value,
                        loading: loadingOlderMessages.value,
                        "loaded-older": hasLoadedOlderMessages.value,
                        locale: "zh",
                        onLoadOlder: loadOlderDetailMessages
                      }, null, 8, ["has-more-before", "remaining-before-count", "total", "loading", "loaded-older"]),
                      (openBlock(true), createBlock(Fragment, null, renderList(detailMessages.value, (msg) => {
                        return openBlock(), createBlock("div", {
                          key: msg.id,
                          class: ["flex gap-3 p-3.5 rounded-xl text-sm", messageBubbleClass(msg.senderType)]
                        }, [
                          createVNode("div", { class: "shrink-0 pt-0.5" }, [
                            createVNode("div", {
                              class: ["w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold", senderAvatarClass(msg.senderType)]
                            }, [
                              createVNode(_component_UIcon, {
                                name: senderIcon(msg.senderType),
                                class: "w-4 h-4"
                              }, null, 8, ["name"])
                            ], 2)
                          ]),
                          createVNode("div", { class: "min-w-0 flex-1 space-y-1" }, [
                            createVNode("div", { class: "flex items-center justify-between text-xs" }, [
                              createVNode("span", { class: "font-semibold text-gray-900 dark:text-white" }, toDisplayString(msg.senderName || senderLabel(msg.senderType)), 1),
                              createVNode("span", { class: "text-gray-400 text-[11px]" }, toDisplayString(formatTime(msg.createdAt)), 1)
                            ]),
                            createVNode(_component_SupportMessageContent, {
                              content: msg.content,
                              class: "text-gray-800 dark:text-gray-200"
                            }, null, 8, ["content"]),
                            normalizeMsgAttachments(msg.attachments).length > 0 ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "flex flex-wrap gap-2 pt-2"
                            }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(normalizeMsgAttachments(msg.attachments), (att, aIdx) => {
                                return openBlock(), createBlock(_component_UButton, {
                                  key: att.url || aIdx,
                                  color: "neutral",
                                  variant: "outline",
                                  class: "size-16 overflow-hidden rounded-xl p-0",
                                  "aria-label": att.name ? `\u9884\u89C8 ${att.name}` : "\u9884\u89C8\u9644\u4EF6",
                                  onClick: ($event) => previewAttachments(normalizeMsgAttachments(msg.attachments), aIdx)
                                }, {
                                  default: withCtx(() => [
                                    createVNode("img", {
                                      crossorigin: unref(controlledMediaCors)(att.url),
                                      src: unref(buildImageProxyUrl)(att.url),
                                      alt: "",
                                      loading: "lazy",
                                      decoding: "async",
                                      class: "size-full object-cover"
                                    }, null, 8, ["crossorigin", "src"])
                                  ]),
                                  _: 2
                                }, 1032, ["aria-label", "onClick"]);
                              }), 128))
                            ])) : createCommentVNode("", true),
                            createVNode(_component_SupportMessageReadMark, { message: msg }, null, 8, ["message"])
                          ])
                        ], 2);
                      }), 128))
                    ], 544)
                  ]),
                  _: 1
                }, 8, ["ticket", "active", "can-mark-read"])),
                unref(hasAdminPerm)("tickets:edit") ? (openBlock(), createBlock("div", {
                  key: 2,
                  class: "border-t border-gray-200/80 dark:border-gray-800/80 pt-4 space-y-3"
                }, [
                  detailTicket.value.status === "closed" ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-white/[0.03] px-3 py-2 text-xs text-gray-600 dark:text-gray-300 flex flex-wrap items-center justify-between gap-2"
                  }, [
                    createVNode("div", { class: "flex items-center gap-2 min-w-0" }, [
                      createVNode(_component_UIcon, {
                        name: "ph:lock-simple",
                        class: "w-4 h-4 shrink-0 text-gray-500"
                      }),
                      createVNode("span", null, "\u5F53\u524D\u5DE5\u5355\u5DF2\u5173\u95ED\uFF0C\u7528\u6237\u4FA7\u5DF2\u9501\u5B9A\u65E0\u6CD5\u7EE7\u7EED\u8FFD\u95EE\uFF1B\u5982\u9700\u6062\u590D\u6C9F\u901A\uFF0C\u8BF7\u5148\u91CD\u65B0\u6253\u5F00\u3002")
                    ]),
                    createVNode(_component_UButton, {
                      size: "xs",
                      color: "info",
                      variant: "soft",
                      icon: "ph:arrow-counter-clockwise",
                      loading: ticketUpdatePending.value === "in_progress",
                      disabled: ticketControlsBusy.value,
                      onClick: ($event) => updateTicket({ status: "in_progress" })
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u91CD\u65B0\u6253\u5F00 ")
                      ]),
                      _: 1
                    }, 8, ["loading", "disabled", "onClick"])
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500" }, [
                    createVNode("span", null, "\u5FEB\u6377\u56DE\u590D\u6A21\u677F\uFF1A"),
                    createVNode("div", { class: "flex flex-wrap items-center gap-1.5" }, [
                      createVNode("button", {
                        type: "button",
                        class: "px-2 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded text-[11px] cursor-pointer",
                        onClick: ($event) => replyContent.value = "\u60A8\u597D\uFF01\u611F\u8C22\u60A8\u7684\u7559\u8A00\u54A8\u8BE2\u3002\u5173\u4E8E\u60A8\u63D0\u5230\u7684\u9700\u6C42\uFF0C\u6211\u4EEC\u5DF2\u7ECF\u6536\u5230\u5E76\u8BC4\u4F30\uFF0C\u60A8\u53EF\u4EE5\u76F4\u63A5\u56DE\u590D\u672C\u6D88\u606F\u8FDB\u4E00\u6B65\u8BF4\u660E\u7EC6\u8282\uFF0C\u6211\u4EEC\u5C06\u5C3D\u5FEB\u4E3A\u60A8\u8DDF\u8FDB\u3002"
                      }, " \u54A8\u8BE2\u5DF2\u8DDF\u8FDB ", 8, ["onClick"]),
                      createVNode("button", {
                        type: "button",
                        class: "px-2 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded text-[11px] cursor-pointer",
                        onClick: ($event) => replyContent.value = "\u60A8\u597D\uFF0C\u6211\u4EEC\u5DF2\u6839\u636E\u60A8\u4E0A\u62A5\u7684\u73B0\u573A\u5FEB\u7167\u5BF9\u8BE5\u95EE\u9898\u8FDB\u884C\u4E86\u4FEE\u590D\uFF0C\u8BF7\u91CD\u65B0\u5C1D\u8BD5\u64CD\u4F5C\u3002\u5982\u6709\u5F02\u5E38\u6B22\u8FCE\u7EE7\u7EED\u53CD\u9988\u3002"
                      }, " \u5DF2\u4FEE\u590D\u91CD\u8BD5 ", 8, ["onClick"]),
                      createVNode("button", {
                        type: "button",
                        class: "px-2 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 rounded text-[11px] cursor-pointer",
                        onClick: ($event) => replyContent.value = "\u60A8\u597D\uFF0C\u5DF2\u6838\u5B9E\u8BE5\u5F02\u5E38\u4E3A\u6E32\u67D3\u8282\u70B9\u7F51\u7EDC\u6296\u52A8\u6240\u81F4\uFF0C\u7CFB\u7EDF\u5DF2\u4E3A\u60A8\u81EA\u52A8\u8865\u53D1\u5BF9\u5E94\u7684\u7B97\u529B\u989D\u5EA6\uFF0C\u8BF7\u5728\u94B1\u5305\u8D26\u5355\u4E2D\u67E5\u9A8C\u3002"
                      }, " \u5DF2\u8865\u53D1\u989D\u5EA6 ", 8, ["onClick"])
                    ])
                  ]),
                  createVNode(_component_SupportMessageEditor, {
                    modelValue: replyContent.value,
                    "onUpdate:modelValue": ($event) => replyContent.value = $event,
                    placeholder: "\u8F93\u5165\u56DE\u590D\u5185\u5BB9\uFF0C\u652F\u6301 Markdown\u3001\u94FE\u63A5\u548C\u4EE3\u7801...",
                    rows: 3,
                    disabled: replySubmitting.value,
                    class: "w-full"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  createVNode(TicketAttachmentUpload, {
                    modelValue: adminReplyAttachments.value,
                    "onUpdate:modelValue": ($event) => adminReplyAttachments.value = $event,
                    "admin-mode": "",
                    onPreview: previewAttachments
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])) : createCommentVNode("", true)
              ])) : (openBlock(), createBlock("p", {
                key: 2,
                class: "py-10 text-center text-sm text-muted"
              }, "\u672A\u80FD\u8F7D\u5165\u5DE5\u5355\u8BE6\u60C5")),
              createVNode(_component_ImageGalleryModal, {
                open: previewModalOpen.value,
                "onUpdate:open": ($event) => previewModalOpen.value = $event,
                "current-index": previewIndex.value,
                "onUpdate:currentIndex": ($event) => previewIndex.value = $event,
                images: previewImages.value,
                labels: attachmentPreviewLabels,
                downloadable: false
              }, null, 8, ["open", "onUpdate:open", "current-index", "onUpdate:currentIndex", "images"])
            ];
          }
        }),
        _: 2
      }, [
        !detailLoading.value && detailTicket.value ? {
          name: "footer",
          fn: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex w-full flex-wrap items-center justify-between gap-2"${_scopeId}>`);
              if (unref(hasAdminPerm)("tickets:edit")) {
                _push2(`<div class="flex flex-wrap items-center gap-2"${_scopeId}><span class="text-xs text-muted"${_scopeId}>\u5F53\u524D\u72B6\u6001\uFF1A</span>`);
                _push2(ssrRenderComponent(_component_USelect, {
                  "model-value": detailTicket.value.status,
                  items: statusOptionsFor(detailTicket.value.status),
                  size: "xs",
                  class: "w-32",
                  "aria-label": "\u5DE5\u5355\u72B6\u6001",
                  disabled: ticketControlsBusy.value,
                  "onUpdate:modelValue": ($event) => updateTicket({ status: $event })
                }, null, _parent2, _scopeId));
                _push2(`<span class="text-[11px] text-muted"${_scopeId}>${ssrInterpolate(replyStatusHint.value)}</span></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div class="ml-auto flex flex-wrap items-center justify-end gap-2"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                onClick: ($event) => detailModalOpen.value = false
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(` \u8FD4\u56DE\u5217\u8868 `);
                  } else {
                    return [
                      createTextVNode(" \u8FD4\u56DE\u5217\u8868 ")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              if (unref(hasAdminPerm)("tickets:edit") && detailTicket.value.status !== "resolved" && detailTicket.value.status !== "closed") {
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "success",
                  variant: "soft",
                  size: "sm",
                  loading: replySubmitting.value && replySubmitMode.value === "resolve",
                  disabled: ticketControlsBusy.value || !replyContent.value.trim() && adminReplyAttachments.value.length === 0,
                  icon: "ph:check-circle",
                  onClick: ($event) => submitReply("resolved")
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u53D1\u9001\u5E76\u5DF2\u89E3\u51B3 `);
                    } else {
                      return [
                        createTextVNode(" \u53D1\u9001\u5E76\u5DF2\u89E3\u51B3 ")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              if (unref(hasAdminPerm)("tickets:edit")) {
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "primary",
                  size: "sm",
                  loading: replySubmitting.value && replySubmitMode.value === "reply",
                  disabled: ticketControlsBusy.value || !replyContent.value.trim() && adminReplyAttachments.value.length === 0,
                  icon: "ph:paper-plane-tilt-bold",
                  onClick: ($event) => submitReply()
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(` \u53D1\u9001\u56DE\u590D `);
                    } else {
                      return [
                        createTextVNode(" \u53D1\u9001\u56DE\u590D ")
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
                createVNode("div", { class: "flex w-full flex-wrap items-center justify-between gap-2" }, [
                  unref(hasAdminPerm)("tickets:edit") ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: "flex flex-wrap items-center gap-2"
                  }, [
                    createVNode("span", { class: "text-xs text-muted" }, "\u5F53\u524D\u72B6\u6001\uFF1A"),
                    createVNode(_component_USelect, {
                      "model-value": detailTicket.value.status,
                      items: statusOptionsFor(detailTicket.value.status),
                      size: "xs",
                      class: "w-32",
                      "aria-label": "\u5DE5\u5355\u72B6\u6001",
                      disabled: ticketControlsBusy.value,
                      "onUpdate:modelValue": ($event) => updateTicket({ status: $event })
                    }, null, 8, ["model-value", "items", "disabled", "onUpdate:modelValue"]),
                    createVNode("span", { class: "text-[11px] text-muted" }, toDisplayString(replyStatusHint.value), 1)
                  ])) : createCommentVNode("", true),
                  createVNode("div", { class: "ml-auto flex flex-wrap items-center justify-end gap-2" }, [
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      size: "sm",
                      onClick: ($event) => detailModalOpen.value = false
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u8FD4\u56DE\u5217\u8868 ")
                      ]),
                      _: 1
                    }, 8, ["onClick"]),
                    unref(hasAdminPerm)("tickets:edit") && detailTicket.value.status !== "resolved" && detailTicket.value.status !== "closed" ? (openBlock(), createBlock(_component_UButton, {
                      key: 0,
                      color: "success",
                      variant: "soft",
                      size: "sm",
                      loading: replySubmitting.value && replySubmitMode.value === "resolve",
                      disabled: ticketControlsBusy.value || !replyContent.value.trim() && adminReplyAttachments.value.length === 0,
                      icon: "ph:check-circle",
                      onClick: ($event) => submitReply("resolved")
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u53D1\u9001\u5E76\u5DF2\u89E3\u51B3 ")
                      ]),
                      _: 1
                    }, 8, ["loading", "disabled", "onClick"])) : createCommentVNode("", true),
                    unref(hasAdminPerm)("tickets:edit") ? (openBlock(), createBlock(_component_UButton, {
                      key: 1,
                      color: "primary",
                      size: "sm",
                      loading: replySubmitting.value && replySubmitMode.value === "reply",
                      disabled: ticketControlsBusy.value || !replyContent.value.trim() && adminReplyAttachments.value.length === 0,
                      icon: "ph:paper-plane-tilt-bold",
                      onClick: ($event) => submitReply()
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" \u53D1\u9001\u56DE\u590D ")
                      ]),
                      _: 1
                    }, 8, ["loading", "disabled", "onClick"])) : createCommentVNode("", true)
                  ])
                ])
              ];
            }
          }),
          key: "0"
        } : void 0
      ]), _parent));
      _push(ssrRenderComponent(_component_FullScreenModal, {
        modelValue: compensationModalOpen.value,
        "onUpdate:modelValue": ($event) => compensationModalOpen.value = $event,
        title: "\u53D1\u653E\u8D22\u52A1\u8865\u507F / \u989D\u5EA6",
        "default-fullscreen": false,
        "max-width": "sm:max-w-md"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b, _c, _d;
          if (_push2) {
            _push2(`<div class="space-y-5"${_scopeId}><div class="text-xs text-gray-500 bg-gray-50 dark:bg-white/[0.02] p-2.5 rounded-xl border border-gray-100 dark:border-white/5"${_scopeId}> \u8865\u507F\u5C06\u76F4\u63A5\u8BA1\u5165 <span class="font-mono font-medium text-gray-800 dark:text-gray-200"${_scopeId}>${ssrInterpolate(((_a2 = detailTicket.value) == null ? void 0 : _a2.userEmail) || ((_b = detailTicket.value) == null ? void 0 : _b.userId))}</span> \u7684\u8D26\u6237\uFF0C\u5E76\u5728\u5DE5\u5355\u4E2D\u7559\u4E0B\u51ED\u636E\u3002 </div><div${_scopeId}><label class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u8865\u507F\u7C7B\u578B <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_USelect, {
              modelValue: compensationType.value,
              "onUpdate:modelValue": ($event) => compensationType.value = $event,
              items: compensationTypeItems.value,
              class: "w-full"
            }, null, _parent2, _scopeId));
            if (detailWalletBackend.value !== "local") {
              _push2(`<p class="mt-1 text-xs text-gray-500 dark:text-gray-400"${_scopeId}> \u672C\u7AD9\u94B1\u5305\u7531\u5916\u90E8\u7F51\u5173\u7BA1\u7406\uFF0C\u8D60\u9001\u989D\u5EA6\u4F1A\u5728\u7528\u6237\u8BA2\u9605\u6362\u671F\u65F6\u6E05\u7A7A\uFF0C\u8865\u507F\u53EA\u53D1\u653E\u73B0\u91D1\u4F59\u989D\u3002 </p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div${_scopeId}><label class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u8865\u507F\u6570\u989D <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: compensationAmount.value,
              "onUpdate:modelValue": ($event) => compensationAmount.value = $event,
              modelModifiers: { number: true },
              type: "number",
              placeholder: "\u8BF7\u8F93\u5165\u70B9\u6570\u6216\u91D1\u989D",
              class: "w-full font-mono"
            }, null, _parent2, _scopeId));
            _push2(`</div><div${_scopeId}><label class="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1"${_scopeId}> \u8865\u507F\u539F\u56E0 / \u5907\u6CE8 <span class="text-red-500"${_scopeId}>*</span></label>`);
            _push2(ssrRenderComponent(_component_UInput, {
              modelValue: compensationReason.value,
              "onUpdate:modelValue": ($event) => compensationReason.value = $event,
              placeholder: "\u4F8B\u5982\uFF1A\u4EFB\u52A1\u8D85\u65F6\u5931\u8D25\u8865\u507F / \u5145\u503C\u5EF6\u8FDF\u8865\u507F",
              class: "w-full"
            }, null, _parent2, _scopeId));
            _push2(`</div></div>`);
          } else {
            return [
              createVNode("div", { class: "space-y-5" }, [
                createVNode("div", { class: "text-xs text-gray-500 bg-gray-50 dark:bg-white/[0.02] p-2.5 rounded-xl border border-gray-100 dark:border-white/5" }, [
                  createTextVNode(" \u8865\u507F\u5C06\u76F4\u63A5\u8BA1\u5165 "),
                  createVNode("span", { class: "font-mono font-medium text-gray-800 dark:text-gray-200" }, toDisplayString(((_c = detailTicket.value) == null ? void 0 : _c.userEmail) || ((_d = detailTicket.value) == null ? void 0 : _d.userId)), 1),
                  createTextVNode(" \u7684\u8D26\u6237\uFF0C\u5E76\u5728\u5DE5\u5355\u4E2D\u7559\u4E0B\u51ED\u636E\u3002 ")
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1" }, [
                    createTextVNode(" \u8865\u507F\u7C7B\u578B "),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_USelect, {
                    modelValue: compensationType.value,
                    "onUpdate:modelValue": ($event) => compensationType.value = $event,
                    items: compensationTypeItems.value,
                    class: "w-full"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "items"]),
                  detailWalletBackend.value !== "local" ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "mt-1 text-xs text-gray-500 dark:text-gray-400"
                  }, " \u672C\u7AD9\u94B1\u5305\u7531\u5916\u90E8\u7F51\u5173\u7BA1\u7406\uFF0C\u8D60\u9001\u989D\u5EA6\u4F1A\u5728\u7528\u6237\u8BA2\u9605\u6362\u671F\u65F6\u6E05\u7A7A\uFF0C\u8865\u507F\u53EA\u53D1\u653E\u73B0\u91D1\u4F59\u989D\u3002 ")) : createCommentVNode("", true)
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1" }, [
                    createTextVNode(" \u8865\u507F\u6570\u989D "),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UInput, {
                    modelValue: compensationAmount.value,
                    "onUpdate:modelValue": ($event) => compensationAmount.value = $event,
                    modelModifiers: { number: true },
                    type: "number",
                    placeholder: "\u8BF7\u8F93\u5165\u70B9\u6570\u6216\u91D1\u989D",
                    class: "w-full font-mono"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1" }, [
                    createTextVNode(" \u8865\u507F\u539F\u56E0 / \u5907\u6CE8 "),
                    createVNode("span", { class: "text-red-500" }, "*")
                  ]),
                  createVNode(_component_UInput, {
                    modelValue: compensationReason.value,
                    "onUpdate:modelValue": ($event) => compensationReason.value = $event,
                    placeholder: "\u4F8B\u5982\uFF1A\u4EFB\u52A1\u8D85\u65F6\u5931\u8D25\u8865\u507F / \u5145\u503C\u5EF6\u8FDF\u8865\u507F",
                    class: "w-full"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])
              ])
            ];
          }
        }),
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UButton, {
              color: "neutral",
              variant: "ghost",
              size: "sm",
              onClick: ($event) => compensationModalOpen.value = false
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
              loading: compensationSubmitting.value,
              disabled: compensationAmount.value <= 0 || !compensationReason.value.trim() || !unref(hasAdminPerm)("tickets:edit"),
              onClick: submitCompensation
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` \u786E\u8BA4\u53D1\u653E\u8865\u507F `);
                } else {
                  return [
                    createTextVNode(" \u786E\u8BA4\u53D1\u653E\u8865\u507F ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                onClick: ($event) => compensationModalOpen.value = false
              }, {
                default: withCtx(() => [
                  createTextVNode(" \u53D6\u6D88 ")
                ]),
                _: 1
              }, 8, ["onClick"]),
              createVNode(_component_UButton, {
                color: "primary",
                size: "sm",
                loading: compensationSubmitting.value,
                disabled: compensationAmount.value <= 0 || !compensationReason.value.trim() || !unref(hasAdminPerm)("tickets:edit"),
                onClick: submitCompensation
              }, {
                default: withCtx(() => [
                  createTextVNode(" \u786E\u8BA4\u53D1\u653E\u8865\u507F ")
                ]),
                _: 1
              }, 8, ["loading", "disabled"])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/tickets.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=tickets-DYJWkWEH.mjs.map
