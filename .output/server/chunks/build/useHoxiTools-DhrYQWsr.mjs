import { computed } from 'vue';
import { m as mergeToolsCatalog, d as defaultHoxiTools, l as localizeToolItem, g as getLocalizedToolCategories, a as monidTopCategories, c as computeToolsRegistryStats, b as getToolUseCases, e as getToolEndpoints } from './tools-aEIqP2I1.mjs';
import { n as normalizeHoxiLocale } from './projectMatcher-DmKHCPzy.mjs';
import { u as useI18n$1, at as useFetch } from './server.mjs';

getLocalizedToolCategories("zh");
getLocalizedToolCategories("en");
function useHoxiTools() {
  const { locale } = useI18n$1();
  const currentLocale = computed(() => {
    const val = typeof locale === "object" && (locale == null ? void 0 : locale.value) ? locale.value : String(locale || "en");
    return normalizeHoxiLocale(val, "en");
  });
  const isEn = computed(() => {
    return currentLocale.value !== "zh" && currentLocale.value !== "zh-HK";
  });
  const fetchState = useFetch(
    "/api/hoxi/tools",
    {
      key: "hoxi-db-tools",
      default: () => null
    },
    "$aTM4YJN23h"
    /* nuxt-injected */
  );
  const { data: dbTools, pending: loading } = fetchState;
  const ready = (async () => {
    try {
      if (fetchState && typeof fetchState.then === "function") {
        await fetchState;
      }
    } catch {
    }
  })();
  const mergedCatalog = computed(() => {
    if (dbTools.value !== null && dbTools.value !== void 0 && Array.isArray(dbTools.value) && dbTools.value.length > 0) {
      return mergeToolsCatalog(dbTools.value);
    }
    return defaultHoxiTools;
  });
  const tools = computed(() => {
    return mergedCatalog.value.filter((t) => !t.hidden).sort((a, b) => {
      var _a, _b;
      return ((_a = a.order) != null ? _a : 999) - ((_b = b.order) != null ? _b : 999);
    }).map((t) => localizeToolItem(t, currentLocale.value));
  });
  const allToolsRaw = computed(() => {
    return mergedCatalog.value.slice().sort((a, b) => {
      var _a, _b;
      return ((_a = a.order) != null ? _a : 999) - ((_b = b.order) != null ? _b : 999);
    }).map((t) => localizeToolItem(t, currentLocale.value));
  });
  const categories = computed(() => getLocalizedToolCategories(currentLocale.value));
  const topCategories = computed(() => monidTopCategories);
  const stats = computed(() => computeToolsRegistryStats(tools.value));
  function belongsToCategory(tool, catId) {
    if (!catId || catId === "all") return true;
    if (tool.category === catId) return true;
    if (Array.isArray(tool.parents) && tool.parents.includes(catId)) return true;
    return false;
  }
  function subcategoriesOf(catId) {
    var _a;
    if (!catId || catId === "all") {
      return tools.value;
    }
    const top = monidTopCategories.find((t) => t.id === catId);
    const matched = tools.value.filter((t) => belongsToCategory(t, catId));
    if (!((_a = top == null ? void 0 : top.children) == null ? void 0 : _a.length)) {
      return matched;
    }
    const orderMap = new Map(top.children.map((id, idx) => [id, idx]));
    return matched.slice().sort((a, b) => {
      var _a2, _b, _c, _d;
      const idxA = (_b = (_a2 = orderMap.get(a.id)) != null ? _a2 : orderMap.get(a.providerSlug || "")) != null ? _b : Number.MAX_SAFE_INTEGER;
      const idxB = (_d = (_c = orderMap.get(b.id)) != null ? _c : orderMap.get(b.providerSlug || "")) != null ? _d : Number.MAX_SAFE_INTEGER;
      return idxA - idxB || a.id.localeCompare(b.id);
    });
  }
  return {
    tools,
    allToolsRaw,
    categories,
    topCategories,
    stats,
    loading,
    ready,
    isEn,
    belongsToCategory,
    subcategoriesOf,
    getToolEndpoints,
    getToolUseCases
  };
}

export { useHoxiTools as u };
//# sourceMappingURL=useHoxiTools-DhrYQWsr.mjs.map
