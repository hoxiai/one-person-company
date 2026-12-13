import { ref, computed } from 'vue';

function useDownloadDevice() {
  const device = ref("unknown");
  const isMobile = computed(() => device.value === "ios" || device.value === "android");
  return { device, isMobile };
}

export { useDownloadDevice as u };
//# sourceMappingURL=useDownloadDevice-DiiyZSfb.mjs.map
