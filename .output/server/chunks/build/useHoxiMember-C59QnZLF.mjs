import { ref } from 'vue';

function formatPoints(value, maxDecimals = 2) {
  const num = Number(value || 0);
  if (!Number.isFinite(num)) return "0";
  if (Number.isInteger(num)) return num.toLocaleString();
  return num.toLocaleString(void 0, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals
  });
}
function formatUsdRef(pointsOrUsd, isUsd = false) {
  const raw = Number(pointsOrUsd || 0);
  if (!Number.isFinite(raw)) return "$0.00";
  const usd = isUsd ? raw : raw / 1e4;
  if (usd > 0 && usd < 0.01) {
    return `$${usd.toFixed(4)}`;
  }
  return `$${usd.toFixed(2)}`;
}
function formatTokensCount(tokens) {
  const num = Number(tokens || 0);
  if (!Number.isFinite(num) || num <= 0) return "0";
  if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toLocaleString();
}
function formatShortTime(iso) {
  if (!iso) return "\u2014";
  const d = new Date(String(iso));
  if (Number.isNaN(d.getTime())) return String(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function useHoxiMember() {
  const walletLoading = ref(false);
  const walletError = ref("");
  const memberInfo = ref(null);
  const walletData = ref(null);
  const checkinSummary = ref(null);
  async function loadWalletOverview() {
    var _a;
    walletLoading.value = true;
    walletError.value = "";
    try {
      const res = await $fetch("/api/hoxi/member/wallet");
      memberInfo.value = (res == null ? void 0 : res.member) || null;
      walletData.value = (res == null ? void 0 : res.wallet) || null;
      checkinSummary.value = (res == null ? void 0 : res.checkin) || null;
      return res;
    } catch (error) {
      walletError.value = ((_a = error == null ? void 0 : error.data) == null ? void 0 : _a.message) || (error == null ? void 0 : error.message) || "Failed to load wallet";
      return null;
    } finally {
      walletLoading.value = false;
    }
  }
  return {
    walletLoading,
    walletError,
    memberInfo,
    walletData,
    checkinSummary,
    loadWalletOverview,
    formatPoints,
    formatUsdRef,
    formatTokensCount,
    formatShortTime
  };
}

export { formatTokensCount as a, formatShortTime as b, formatUsdRef as c, formatPoints as f, useHoxiMember as u };
//# sourceMappingURL=useHoxiMember-C59QnZLF.mjs.map
