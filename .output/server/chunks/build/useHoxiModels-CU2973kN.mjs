import { computed } from 'vue';
import { l as localizeModelEn } from './i18n-data-DV1hCUvh.mjs';
import { h as hoxiModels } from './models-Dw32LvsO.mjs';
import { h as hoxiVendors } from './vendors-sPFB0I2R.mjs';
import { p as parseOverrides, H as HOXI_OVERRIDES_KEY, E as EMPTY_OVERRIDES, a as applyOverrides, b as buildModelViews, l as latestUpdatedAt } from './model-domain-__NCFLwF.mjs';
import { n as normalizeHoxiLocale } from './projectMatcher-DmKHCPzy.mjs';
import { d as useSettings, u as useI18n$1, at as useFetch } from './server.mjs';

function useHoxiModels() {
  const { getSetting } = useSettings();
  const { locale } = useI18n$1();
  const isEn = computed(() => {
    const val = typeof locale === "object" && (locale == null ? void 0 : locale.value) ? locale.value : String(locale || "en");
    const norm = normalizeHoxiLocale(val, "en");
    return norm !== "zh" && norm !== "zh-HK";
  });
  const fetchState = useFetch(
    "/api/hoxi/models",
    {
      key: "hoxi-db-models",
      default: () => null
    },
    "$WYofUkMIC_"
    /* nuxt-injected */
  );
  const { data: dbModels } = fetchState;
  const overrides = computed(() => {
    try {
      return parseOverrides(getSetting(HOXI_OVERRIDES_KEY));
    } catch {
      return EMPTY_OVERRIDES;
    }
  });
  const effectiveModels = computed(() => {
    const baseModels = Array.isArray(dbModels.value) ? dbModels.value : hoxiModels;
    const raw = applyOverrides(baseModels, overrides.value);
    return isEn.value ? raw.map(localizeModelEn) : raw;
  });
  const models = computed(() => buildModelViews(effectiveModels.value));
  const vendors = computed(() => hoxiVendors);
  const updatedAt = computed(() => latestUpdatedAt(effectiveModels.value));
  const findBySlug = (slug) => models.value.find((model) => model.slug === slug);
  const ready = (async () => {
    try {
      if (fetchState && typeof fetchState.then === "function") {
        await fetchState;
      }
    } catch {
    }
  })();
  return { models, vendors, updatedAt, findBySlug, overrides, ready };
}

export { useHoxiModels as u };
//# sourceMappingURL=useHoxiModels-CU2973kN.mjs.map
