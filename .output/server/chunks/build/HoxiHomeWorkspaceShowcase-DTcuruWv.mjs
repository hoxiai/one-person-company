import { u as useI18n$1, n as _sfc_main$10 } from './server.mjs';
import { defineComponent, useModel, computed, ref, watch, mergeModels, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderComponent, ssrRenderList } from 'vue/server-renderer';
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
  __name: "HoxiHomeWorkspaceShowcase",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    language: {},
    mode: {}
  }, {
    "paused": { type: Boolean, ...{ required: true } },
    "pausedModifiers": {}
  }),
  emits: ["update:paused"],
  setup(__props, { expose: __expose }) {
    const props = __props;
    const userPaused = useModel(__props, "paused");
    const { t } = useI18n$1();
    const asset = computed(() => `/themes/hoxi/showcase/hoxi-${props.mode}-${props.language}`);
    const name = computed(() => props.mode === "code" ? "Code" : "Work");
    const watchLabel = computed(() => t("hoxi.product.watch", { mode: name.value }));
    const preview = computed(() => props.mode === "code" ? t("hoxi.product.preview") : t("hoxi.product.workPreview"));
    const chapters = computed(() => props.mode === "work" ? [
      { start: 0, label: t("hoxi.product.sales") },
      { start: 7, label: t("hoxi.product.breakEven") },
      { start: 14, label: t("hoxi.product.adBudget") },
      { start: 20, label: t("hoxi.product.creative") }
    ] : [
      { start: 0, label: t("hoxi.product.parallel") },
      { start: 14, label: t("hoxi.product.arena") },
      { start: 18, label: t("hoxi.product.handoff") },
      { start: 22, label: t("hoxi.product.remote") }
    ]);
    const dialog = ref();
    const video = ref();
    const tourOpen = ref(false);
    const failed = ref(false);
    const time = ref(0);
    const current = computed(() => chapters.value.reduce((last, chapter) => time.value >= chapter.start ? chapter : last));
    ref();
    ref();
    const loop = ref();
    const compact = ref(false);
    const coverReady = ref(false);
    const inView = ref(false);
    const allowed = ref(false);
    const loopFailed = ref(false);
    const hasFrame = ref(false);
    const canPreview = computed(() => allowed.value && !loopFailed.value);
    const pauseLabel = computed(() => userPaused.value ? t("hoxi.product.resume") : t("hoxi.product.pause"));
    const previewSrc = computed(() => canPreview.value ? `${asset.value}${compact.value ? "-compact" : ""}-loop.mp4` : "");
    const shouldPlay = computed(() => inView.value && coverReady.value && !userPaused.value && !tourOpen.value);
    function release(player) {
      if (!(player == null ? void 0 : player.hasAttribute("src"))) return;
      player.pause();
      player.removeAttribute("src");
      player.load();
    }
    watch([previewSrc, shouldPlay], ([src, active], _, onCleanup) => {
      const player = loop.value;
      if (!player) return;
      if (player.getAttribute("src") !== src) {
        hasFrame.value = false;
        release(player);
      }
      if (!src || !active) {
        player.pause();
        return;
      }
      if (!player.hasAttribute("src")) player.src = src;
      player.muted = true;
      let stale = false;
      onCleanup(() => {
        stale = true;
      });
      void player.play().catch(() => {
        if (!stale) userPaused.value = true;
      });
    });
    function seek(seconds) {
      const player = video.value;
      if (!player) return;
      time.value = seconds;
      player.currentTime = seconds;
      void player.play().catch(() => {
      });
    }
    function play() {
      var _a;
      (_a = dialog.value) == null ? void 0 : _a.showModal();
      tourOpen.value = true;
      if (!video.value) return;
      if (video.value.getAttribute("src") !== `${asset.value}.mp4`) video.value.src = `${asset.value}.mp4`;
      seek(0);
    }
    __expose({ play });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UIcon = _sfc_main$10;
      _push(`<figure${ssrRenderAttrs(_attrs)}><button type="button"${ssrRenderAttr("aria-label", watchLabel.value)} aria-controls="hoxi-tour" aria-haspopup="dialog" class="relative block w-full cursor-pointer rounded-2xl border border-slate-300/80 bg-slate-200/50 p-1.5 transition-colors hover:border-slate-400 sm:p-2.5 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-slate-500"><span class="relative block overflow-hidden rounded-[10px]"><picture><source media="(max-width: 639px)"${ssrRenderAttr("srcset", `${asset.value}-compact.webp`)} width="800" height="640"><img${ssrRenderAttr("src", `${asset.value}.webp`)}${ssrRenderAttr("alt", preview.value)} width="1512" height="876" fetchpriority="high" class="block w-full h-auto"></picture><video aria-hidden="true" muted loop playsinline preload="none" disablepictureinpicture class="${ssrRenderClass([{ "opacity-0": !hasFrame.value }, "pointer-events-none absolute inset-0 size-full object-cover"])}"></video></span><span aria-hidden="true" class="absolute top-[4.6%] left-[2.4%] hidden gap-1.5 md:flex"><span class="size-2.5 rounded-full bg-[#ff5f57]"></span><span class="size-2.5 rounded-full bg-[#febc2e]"></span><span class="size-2.5 rounded-full bg-[#28c840]"></span></span></button><figcaption class="mt-3 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400"><span class="inline-flex items-center gap-2">${ssrInterpolate(_ctx.$t("hoxi.product.tour"))} `);
      if (canPreview.value) {
        _push(`<button type="button" class="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"${ssrRenderAttr("aria-label", pauseLabel.value)}${ssrRenderAttr("title", pauseLabel.value)}>`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: userPaused.value ? "ph:play-fill" : "ph:pause-fill",
          class: "size-4"
        }, null, _parent));
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</span><button type="button" class="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400" aria-controls="hoxi-tour" aria-haspopup="dialog">`);
      _push(ssrRenderComponent(_component_UIcon, { name: "ph:play-fill" }, null, _parent));
      _push(` ${ssrInterpolate(watchLabel.value)}</button></figcaption><dialog id="hoxi-tour" aria-labelledby="hoxi-tour-title" class="m-auto w-[min(96vw,1100px)] max-h-[94dvh] overflow-auto rounded-xl border border-slate-700 bg-slate-950 text-white backdrop:bg-slate-950/80"><div class="flex items-center justify-between pl-4 pr-2 py-1 text-sm"><h2 id="hoxi-tour-title">Hoxi ${ssrInterpolate(name.value)} \xB7 ${ssrInterpolate(_ctx.$t("hoxi.product.tour"))}</h2><button type="button"${ssrRenderAttr("aria-label", _ctx.$t("hoxi.product.close"))} class="grid size-10 cursor-pointer place-items-center rounded-lg hover:bg-slate-800">`);
      _push(ssrRenderComponent(_component_UIcon, { name: "ph:x-bold" }, null, _parent));
      _push(`</button></div>`);
      if (!failed.value) {
        _push(`<video${ssrRenderAttr("aria-label", preview.value)} class="block w-full max-h-[70dvh] aspect-video bg-black" playsinline controls preload="none"></video>`);
      } else {
        _push(`<!---->`);
      }
      if (failed.value) {
        _push(`<div class="p-4 text-center"><img${ssrRenderAttr("src", `${asset.value}.webp`)}${ssrRenderAttr("alt", preview.value)} class="mb-4 w-full"><a${ssrRenderAttr("href", `${asset.value}.mp4`)} class="underline">${ssrInterpolate(_ctx.$t("hoxi.nav.download"))} \xB7 MP4</a></div>`);
      } else {
        _push(`<div class="grid grid-cols-2 sm:grid-cols-4"><!--[-->`);
        ssrRenderList(chapters.value, (chapter) => {
          _push(`<button type="button" class="${ssrRenderClass([current.value === chapter ? "border-blue-400 text-white" : "border-transparent text-slate-400", "border-t-2 cursor-pointer text-left text-xs px-3 py-3 sm:px-5 sm:py-4 hover:bg-slate-800"])}"${ssrRenderAttr("aria-current", current.value === chapter ? "step" : void 0)}><span class="block mb-1 font-mono text-blue-300">00:${ssrInterpolate(String(chapter.start).padStart(2, "0"))}</span>${ssrInterpolate(chapter.label)}</button>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</dialog></figure>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/components/HoxiHomeWorkspaceShowcase.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_3 = Object.assign(_sfc_main, { __name: "HoxiHomeWorkspaceShowcase" });

export { __nuxt_component_3 as default };
//# sourceMappingURL=HoxiHomeWorkspaceShowcase-DTcuruWv.mjs.map
