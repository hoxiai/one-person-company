import { u as useI18n$1, ay as useRoute, v as useLocaleRouter, bt as useCustomerAuth, br as useSeoMeta, an as __nuxt_component_3$3, n as _sfc_main$10, ak as navigateTo } from './server.mjs';
import __nuxt_component_2 from './HoxiWordmark-DuDKSELP.mjs';
import { _ as __nuxt_component_3 } from './CaptchaSlider-IVTmUcYf.mjs';
import { defineComponent, reactive, ref, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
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
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n$1();
    const route = useRoute();
    const { localePath } = useLocaleRouter();
    const { login } = useCustomerAuth();
    const form = reactive({
      email: "",
      password: ""
    });
    const loading = ref(false);
    const error = ref("");
    const captchaRef = ref(null);
    const captchaTicket = ref("");
    const safeRedirect = computed(() => {
      const raw = route.query.redirect;
      return typeof raw === "string" && raw.startsWith("/") && !raw.startsWith("//") ? raw : "";
    });
    const appAuthorization = computed(() => String(route.query.app_authorization || ""));
    function oauthLink(provider) {
      return `/api/auth/${provider}${appAuthorization.value ? `?app_authorization=${encodeURIComponent(appAuthorization.value)}` : ""}`;
    }
    const isDesktopRedirect = computed(
      () => safeRedirect.value.includes("/auth/authorize-desktop")
    );
    const registerLink = computed(() => {
      const base = localePath("/auth/register");
      const query = new URLSearchParams();
      if (safeRedirect.value) query.set("redirect", safeRedirect.value);
      if (appAuthorization.value) query.set("app_authorization", appAuthorization.value);
      return query.size ? `${base}?${query}` : base;
    });
    const oauthError = computed(() => {
      const errKey = String(route.query.error || "");
      if (errKey === "github_auth_failed") return t("hoxi.auth.oauthGithubFailed");
      if (errKey === "google_auth_failed") return t("hoxi.auth.oauthGoogleFailed");
      if (errKey === "oauth_email_unverified") return t("hoxi.auth.oauthEmailUnverified");
      return "";
    });
    const displayError = computed(() => error.value || oauthError.value);
    async function redirectAfterAuth() {
      const target = safeRedirect.value || localePath("/user/dashboard");
      await navigateTo(target, { replace: true });
    }
    async function handleCaptchaSuccess(ticket) {
      captchaTicket.value = ticket;
      await handleLogin();
    }
    async function handleLogin() {
      var _a, _b, _c;
      if (loading.value) return;
      loading.value = true;
      error.value = "";
      const ticket = captchaTicket.value || void 0;
      captchaTicket.value = "";
      try {
        const trimmedIdentifier = form.email.trim();
        await login({
          identifier: trimmedIdentifier,
          email: trimmedIdentifier,
          password: form.password,
          captchaTicket: ticket
        }, appAuthorization.value || void 0);
        await redirectAfterAuth();
      } catch (err) {
        error.value = (err == null ? void 0 : err.message) || ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || t("hoxi.auth.loginFailed");
        const errData = ((_b = err == null ? void 0 : err.data) == null ? void 0 : _b.data) || (err == null ? void 0 : err.data) || err;
        const isLocked = Boolean((err == null ? void 0 : err.isLocked) || (errData == null ? void 0 : errData.isLocked) || (err == null ? void 0 : err.statusCode) === 429);
        const shouldShowCaptcha = !isLocked && Boolean((err == null ? void 0 : err.needCaptcha) || (errData == null ? void 0 : errData.needCaptcha));
        if (shouldShowCaptcha) {
          (_c = captchaRef.value) == null ? void 0 : _c.show();
        }
      } finally {
        loading.value = false;
      }
    }
    useSeoMeta({
      title: () => t("hoxi.auth.loginTitle"),
      description: () => t("hoxi.auth.loginSubtitle"),
      robots: "noindex, nofollow"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_3$3;
      const _component_HoxiWordmark = __nuxt_component_2;
      const _component_UIcon = _sfc_main$10;
      const _component_CaptchaSlider = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12 bg-slate-50/60 dark:bg-slate-950 font-sans" }, _attrs))}><div class="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 sm:p-8 shadow-sm"><div class="flex flex-col items-center text-center mb-6">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/"),
        class: "inline-flex items-center mb-4 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_HoxiWordmark, { class: "h-7 w-auto text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_HoxiWordmark, { class: "h-7 w-auto text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<h1 class="text-xl font-bold text-slate-900 dark:text-white tracking-tight">${ssrInterpolate(_ctx.$t("hoxi.auth.loginTitle"))}</h1><p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${ssrInterpolate(_ctx.$t("hoxi.auth.loginSubtitle"))}</p></div>`);
      if (isDesktopRedirect.value) {
        _push(`<div class="mb-5 rounded-xl border border-blue-200/80 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/30 px-3.5 py-2.5 text-xs text-blue-700 dark:text-blue-300 flex items-center gap-2">`);
        _push(ssrRenderComponent(_component_UIcon, {
          name: "ph:desktop-tower-bold",
          class: "w-4 h-4 shrink-0 text-blue-600 dark:text-blue-400"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(_ctx.$t("hoxi.auth.desktopRedirectHint"))}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid grid-cols-2 gap-2.5"><a${ssrRenderAttr("href", oauthLink("github"))} class="inline-flex items-center justify-center gap-2 h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "ph:github-logo-bold",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`<span>GitHub</span></a><a${ssrRenderAttr("href", oauthLink("google"))} class="inline-flex items-center justify-center gap-2 h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors">`);
      _push(ssrRenderComponent(_component_UIcon, {
        name: "logos:google-icon",
        class: "w-4 h-4"
      }, null, _parent));
      _push(`<span>Google</span></a></div><div class="my-6 relative flex items-center justify-center"><div class="absolute inset-x-0 h-px bg-slate-200 dark:bg-slate-800"></div><span class="relative bg-white dark:bg-slate-900 px-3 text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">${ssrInterpolate(_ctx.$t("hoxi.auth.orWithAccount"))}</span></div><form class="space-y-4"><div><label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">${ssrInterpolate(_ctx.$t("hoxi.auth.identifier"))}</label><input${ssrRenderAttr("value", form.email)} type="text" required autocomplete="username" autocapitalize="none" spellcheck="false"${ssrRenderAttr("placeholder", _ctx.$t("hoxi.auth.identifierPlaceholder"))} class="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"></div><div><label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">${ssrInterpolate(_ctx.$t("hoxi.auth.password"))}</label><input${ssrRenderAttr("value", form.password)} type="password" required autocomplete="current-password"${ssrRenderAttr("placeholder", _ctx.$t("hoxi.auth.passwordPlaceholder"))} class="w-full h-10 px-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600 dark:focus:border-blue-500 transition-colors"></div>`);
      if (displayError.value) {
        _push(`<div class="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-400">${ssrInterpolate(displayError.value)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="submit"${ssrIncludeBooleanAttr(loading.value) ? " disabled" : ""} class="w-full h-10 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white text-sm font-semibold transition-all disabled:opacity-50 cursor-pointer shadow-xs">${ssrInterpolate(loading.value ? _ctx.$t("hoxi.auth.signingIn") : _ctx.$t("hoxi.auth.signIn"))}</button></form><p class="mt-4 text-center text-[11px] leading-relaxed text-slate-400 dark:text-slate-500">${ssrInterpolate(_ctx.$t("hoxi.auth.loginLegalPrefix"))} `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/terms"),
        class: "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("hoxi.footer.terms"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("hoxi.footer.terms")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` ${ssrInterpolate(_ctx.$t("hoxi.auth.agreeAnd"))} `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(localePath)("/privacy"),
        class: "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("hoxi.footer.privacy"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("hoxi.footer.privacy")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</p><div class="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400"><span>${ssrInterpolate(_ctx.$t("hoxi.auth.noAccount"))}</span>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: registerLink.value,
        class: "ml-1.5 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(_ctx.$t("hoxi.auth.createAccount"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(_ctx.$t("hoxi.auth.createAccount")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      _push(ssrRenderComponent(_component_CaptchaSlider, {
        ref_key: "captchaRef",
        ref: captchaRef,
        onSuccess: handleCaptchaSuccess
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("themes/hoxi/pages/auth/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=login-BnmGKyTc.mjs.map
