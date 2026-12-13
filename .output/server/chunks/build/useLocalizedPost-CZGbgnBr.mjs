import { toValue } from 'vue';
import { i5 as findPostTranslation } from '../nitro/nitro.mjs';
import { ba as useI18n } from './server.mjs';

const useLocalizedPost = () => {
  const { locale } = useI18n();
  const getLocalizedPost = (post) => {
    var _a, _b, _c, _d, _e;
    const rawPost = toValue(post);
    if (!rawPost) return null;
    const postCopy = JSON.parse(JSON.stringify(rawPost));
    if (typeof postCopy.metaData === "string") {
      try {
        postCopy.metaData = JSON.parse(postCopy.metaData);
      } catch (e) {
        postCopy.metaData = {};
      }
    }
    const rawLocale = String(toValue(locale) || "").trim();
    const normalizedLocale = rawLocale.replace(/_/g, "-");
    const langPrefix = normalizedLocale.split("-")[0] || "";
    const translations = (_a = postCopy.metaData) == null ? void 0 : _a.translations;
    const trans = findPostTranslation(postCopy.metaData, rawLocale) || (translations == null ? void 0 : translations[rawLocale]) || (translations == null ? void 0 : translations[normalizedLocale]) || (translations == null ? void 0 : translations[langPrefix]);
    if (!trans) {
      return postCopy;
    }
    return {
      ...postCopy,
      title: trans.title || postCopy.title,
      description: trans.description || postCopy.description,
      content: trans.content || postCopy.content,
      imageUrl: trans.imageUrl || postCopy.imageUrl,
      metaData: {
        ...postCopy.metaData,
        tldr: trans.tldr || ((_b = postCopy.metaData) == null ? void 0 : _b.tldr),
        keySpecs: Array.isArray(trans.keySpecs) && trans.keySpecs.length ? trans.keySpecs : (_c = postCopy.metaData) == null ? void 0 : _c.keySpecs,
        faqs: Array.isArray(trans.faqs) && trans.faqs.length ? trans.faqs : (_d = postCopy.metaData) == null ? void 0 : _d.faqs,
        relatedLinks: Array.isArray(trans.relatedLinks) && trans.relatedLinks.length ? trans.relatedLinks : (_e = postCopy.metaData) == null ? void 0 : _e.relatedLinks
      }
    };
  };
  return {
    getLocalizedPost
  };
};

export { useLocalizedPost as u };
//# sourceMappingURL=useLocalizedPost-CZGbgnBr.mjs.map
