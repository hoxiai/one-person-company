import { a as useToast, i as _sfc_main$L, e as _sfc_main$X } from './server.mjs';
import { defineComponent, computed, ref, watch, mergeProps, withCtx, unref, createVNode, withModifiers, openBlock, createBlock, createCommentVNode, Fragment, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderClass, ssrRenderStyle, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';

function controlledMediaCors(value) {
  var _a;
  if (typeof value !== "string") return void 0;
  if (value.startsWith("/api/")) return "anonymous";
  const origin = (_a = globalThis.location) == null ? void 0 : _a.origin;
  return origin && value.startsWith(`${origin}/api/`) ? "anonymous" : void 0;
}
const MIN_SCALE = 0.25;
const MAX_SCALE = 4;
const SCALE_STEP = 0.25;
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ImageGalleryModal",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean },
    images: {},
    currentIndex: {},
    labels: { default: () => ({}) },
    downloadable: { type: Boolean, default: true }
  },
  emits: ["update:open", "update:currentIndex"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const toast = useToast();
    const defaultLabels = {
      previewImage: "Preview",
      actualSize: "1:1",
      fitScreen: "Fit",
      downloadImage: "Download",
      downloadFallback: "Opened the image in a new tab so you can save it there",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      rotateLeft: "Rotate left",
      rotateRight: "Rotate right",
      close: "Close",
      previous: "Previous",
      next: "Next"
    };
    const mergedLabels = computed(() => ({
      ...defaultLabels,
      ...props.labels || {}
    }));
    const modalOpen = computed({
      get: () => props.open,
      set: (value) => emit("update:open", value)
    });
    const currentImage = computed(() => props.images[props.currentIndex] || null);
    const viewportRef = ref(null);
    const imageRef = ref(null);
    const zoomScale = ref(1);
    const rotateDeg = ref(0);
    const offsetX = ref(0);
    const offsetY = ref(0);
    const isDragging = ref(false);
    const downloadLoading = ref(false);
    const dragStart = { x: 0, y: 0, originX: 0, originY: 0, pointerId: null };
    const zoomPercentage = computed(() => Math.round(zoomScale.value * 100));
    const stageTransformStyle = computed(() => ({
      transform: `translate(${offsetX.value}px, ${offsetY.value}px) scale(${zoomScale.value}) rotate(${rotateDeg.value}deg)`
    }));
    const closeButtonStyle = computed(() => ({
      transform: `rotate(${-rotateDeg.value}deg) scale(${1 / zoomScale.value})`,
      transformOrigin: "top right"
    }));
    const setIndex = (index) => {
      if (index < 0 || index >= props.images.length) return;
      emit("update:currentIndex", index);
    };
    const goPrev = () => setIndex(props.currentIndex - 1);
    const goNext = () => setIndex(props.currentIndex + 1);
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const applyScale = (nextScale) => {
      zoomScale.value = clamp(Number(nextScale.toFixed(2)), MIN_SCALE, MAX_SCALE);
    };
    const zoomIn = () => applyScale(zoomScale.value + SCALE_STEP);
    const zoomOut = () => applyScale(zoomScale.value - SCALE_STEP);
    const rotateLeft = () => {
      rotateDeg.value -= 90;
    };
    const rotateRight = () => {
      rotateDeg.value += 90;
    };
    const resetView = () => {
      zoomScale.value = 1;
      rotateDeg.value = 0;
      offsetX.value = 0;
      offsetY.value = 0;
      isDragging.value = false;
      dragStart.pointerId = null;
    };
    const setActualSize = () => {
      const image = imageRef.value;
      const renderedWidth = (image == null ? void 0 : image.clientWidth) || 0;
      const naturalWidth = (image == null ? void 0 : image.naturalWidth) || 0;
      if (!renderedWidth || !naturalWidth) {
        applyScale(2);
        return;
      }
      applyScale(naturalWidth / renderedWidth);
    };
    const setActualSizeAtPoint = (event) => {
      const image = imageRef.value;
      const renderedWidth = (image == null ? void 0 : image.clientWidth) || 0;
      const naturalWidth = (image == null ? void 0 : image.naturalWidth) || 0;
      if (!image || !renderedWidth || !naturalWidth) {
        setActualSize();
        return;
      }
      const targetScale = clamp(naturalWidth / renderedWidth, MIN_SCALE, MAX_SCALE);
      const rect = image.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      zoomScale.value = targetScale;
      offsetX.value = -dx * (targetScale - 1);
      offsetY.value = -dy * (targetScale - 1);
    };
    const handleImageDoubleClick = (event) => {
      if (zoomScale.value !== 1 || rotateDeg.value !== 0 || offsetX.value || offsetY.value) {
        resetView();
        return;
      }
      setActualSizeAtPoint(event);
    };
    const handleWheel = (event) => {
      if (!currentImage.value) return;
      if (event.deltaY < 0) zoomIn();
      else zoomOut();
    };
    const handlePointerDown = (event) => {
      var _a, _b;
      if (event.button !== 0) return;
      event.preventDefault();
      isDragging.value = true;
      dragStart.x = event.clientX;
      dragStart.y = event.clientY;
      dragStart.originX = offsetX.value;
      dragStart.originY = offsetY.value;
      dragStart.pointerId = event.pointerId;
      (_b = (_a = imageRef.value) == null ? void 0 : _a.setPointerCapture) == null ? void 0 : _b.call(_a, event.pointerId);
    };
    const handlePointerMove = (event) => {
      if (!isDragging.value) return;
      offsetX.value = dragStart.originX + (event.clientX - dragStart.x);
      offsetY.value = dragStart.originY + (event.clientY - dragStart.y);
    };
    const stopDrag = (event) => {
      var _a, _b, _c;
      const pointerId = (_a = event == null ? void 0 : event.pointerId) != null ? _a : dragStart.pointerId;
      if (pointerId != null && ((_c = (_b = imageRef.value) == null ? void 0 : _b.hasPointerCapture) == null ? void 0 : _c.call(_b, pointerId))) {
        imageRef.value.releasePointerCapture(pointerId);
      }
      dragStart.pointerId = null;
      isDragging.value = false;
    };
    const getDownloadFilename = () => {
      const source = currentImage.value;
      if (!source) return "image.jpg";
      if (source.downloadName) return source.downloadName;
      const safeTitle = (source.title || "image").toLowerCase().replace(/[^a-z0-9-_]+/g, "-").replace(/^-+|-+$/g, "") || "image";
      return `${safeTitle}-${props.currentIndex + 1}.jpg`;
    };
    const downloadCurrentImage = async () => {
      const source = currentImage.value;
      if (!props.downloadable || !(source == null ? void 0 : source.url) || downloadLoading.value) return;
      downloadLoading.value = true;
      try {
        const res = await fetch(source.url);
        if (!res.ok) throw new Error("download_failed");
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        const link = (void 0).createElement("a");
        link.href = objectUrl;
        link.download = getDownloadFilename();
        (void 0).body.appendChild(link);
        link.click();
        (void 0).body.removeChild(link);
        URL.revokeObjectURL(objectUrl);
      } catch {
        (void 0).open(source.url, "_blank", "noopener,noreferrer");
        toast.add({
          title: mergedLabels.value.downloadFallback,
          color: "warning"
        });
      } finally {
        downloadLoading.value = false;
      }
    };
    watch(() => props.open, (value) => {
      return;
    });
    watch(() => [props.images.length, props.currentIndex], ([length, index]) => {
      if (!length) return;
      if (index < 0) setIndex(0);
      else if (index >= length) setIndex(length - 1);
      resetView();
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UModal = _sfc_main$L;
      const _component_UButton = _sfc_main$X;
      _push(ssrRenderComponent(_component_UModal, mergeProps({
        open: modalOpen.value,
        "onUpdate:open": ($event) => modalOpen.value = $event,
        title: mergedLabels.value.previewImage,
        fullscreen: "",
        ui: {
          overlay: "bg-black/60 backdrop-blur-[2px]",
          content: "border-0 bg-transparent shadow-none ring-0 rounded-none overflow-visible"
        }
      }, _attrs), {
        content: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a, _b, _c, _d;
          if (_push2) {
            _push2(`<div class="relative h-dvh w-full select-none overflow-hidden"${_scopeId}><div class="absolute inset-0 flex items-center justify-center p-2"${_scopeId}>`);
            if ((_a = currentImage.value) == null ? void 0 : _a.url) {
              _push2(`<div class="${ssrRenderClass([isDragging.value ? "" : "transition-transform duration-150 ease-out", "relative max-w-full"])}" style="${ssrRenderStyle(stageTransformStyle.value)}"${_scopeId}><img${ssrRenderAttr("crossorigin", unref(controlledMediaCors)(currentImage.value.url))}${ssrRenderAttr("src", currentImage.value.url)}${ssrRenderAttr("alt", currentImage.value.title || currentImage.value.caption || mergedLabels.value.previewImage)} draggable="false" class="${ssrRenderClass([isDragging.value ? "cursor-grabbing" : "cursor-grab", "block max-w-full touch-none object-contain"])}" style="${ssrRenderStyle({ maxHeight: "calc(100dvh - 1rem)" })}"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                icon: "ph:x",
                title: mergedLabels.value.close,
                "aria-label": mergedLabels.value.close,
                class: "absolute right-3 top-3 z-20 border border-white/10 bg-black/30 text-white backdrop-blur-md hover:bg-black/50",
                style: closeButtonStyle.value,
                onClick: ($event) => emit("update:open", false)
              }, null, _parent2, _scopeId));
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            if (__props.images.length > 1) {
              _push2(`<!--[-->`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                icon: "ph:caret-left-bold",
                title: mergedLabels.value.previous,
                "aria-label": mergedLabels.value.previous,
                class: "absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 text-white backdrop-blur-md hover:bg-black/50",
                disabled: __props.currentIndex <= 0,
                onClick: goPrev
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                icon: "ph:caret-right-bold",
                title: mergedLabels.value.next,
                "aria-label": mergedLabels.value.next,
                class: "absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 text-white backdrop-blur-md hover:bg-black/50",
                disabled: __props.currentIndex >= __props.images.length - 1,
                onClick: goNext
              }, null, _parent2, _scopeId));
              _push2(`<div class="pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-full bg-black/30 px-3 py-1 text-xs text-white/90 backdrop-blur-md"${_scopeId}>${ssrInterpolate(__props.currentIndex + 1)} / ${ssrInterpolate(__props.images.length)}</div><!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            if ((_b = currentImage.value) == null ? void 0 : _b.url) {
              _push2(`<div class="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/10 bg-black/40 px-2 py-1.5 text-white backdrop-blur-md"${_scopeId}>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                icon: "ph:magnifying-glass-minus",
                title: mergedLabels.value.zoomOut,
                "aria-label": mergedLabels.value.zoomOut,
                disabled: zoomScale.value <= MIN_SCALE,
                class: "text-white hover:bg-white/10",
                onClick: zoomOut
              }, null, _parent2, _scopeId));
              _push2(`<span class="w-11 text-center text-xs tabular-nums text-white/80"${_scopeId}>${ssrInterpolate(zoomPercentage.value)}%</span>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                icon: "ph:magnifying-glass-plus",
                title: mergedLabels.value.zoomIn,
                "aria-label": mergedLabels.value.zoomIn,
                disabled: zoomScale.value >= MAX_SCALE,
                class: "text-white hover:bg-white/10",
                onClick: zoomIn
              }, null, _parent2, _scopeId));
              _push2(`<div class="mx-1 h-4 w-px bg-white/15"${_scopeId}></div>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                icon: "ph:arrow-counter-clockwise",
                title: mergedLabels.value.rotateLeft,
                "aria-label": mergedLabels.value.rotateLeft,
                class: "text-white hover:bg-white/10",
                onClick: rotateLeft
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                icon: "ph:arrow-clockwise",
                title: mergedLabels.value.rotateRight,
                "aria-label": mergedLabels.value.rotateRight,
                class: "text-white hover:bg-white/10",
                onClick: rotateRight
              }, null, _parent2, _scopeId));
              _push2(`<div class="mx-1 h-4 w-px bg-white/15"${_scopeId}></div>`);
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                icon: "ph:arrows-in-simple",
                title: mergedLabels.value.fitScreen,
                "aria-label": mergedLabels.value.fitScreen,
                class: "text-white hover:bg-white/10",
                onClick: resetView
              }, null, _parent2, _scopeId));
              _push2(ssrRenderComponent(_component_UButton, {
                color: "neutral",
                variant: "ghost",
                size: "sm",
                icon: "ph:frame-corners",
                title: mergedLabels.value.actualSize,
                "aria-label": mergedLabels.value.actualSize,
                class: "text-white hover:bg-white/10",
                onClick: setActualSize
              }, null, _parent2, _scopeId));
              if (__props.downloadable) {
                _push2(`<!--[--><div class="mx-1 h-4 w-px bg-white/15"${_scopeId}></div>`);
                _push2(ssrRenderComponent(_component_UButton, {
                  color: "neutral",
                  variant: "ghost",
                  size: "sm",
                  icon: "ph:download-simple",
                  title: mergedLabels.value.downloadImage,
                  "aria-label": mergedLabels.value.downloadImage,
                  loading: downloadLoading.value,
                  class: "text-white hover:bg-white/10",
                  onClick: downloadCurrentImage
                }, null, _parent2, _scopeId));
                _push2(`<!--]-->`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              createVNode("div", {
                ref_key: "viewportRef",
                ref: viewportRef,
                class: "relative h-dvh w-full select-none overflow-hidden",
                onWheel: withModifiers(handleWheel, ["prevent"]),
                onPointermove: handlePointerMove,
                onPointerup: stopDrag,
                onPointercancel: stopDrag
              }, [
                createVNode("div", { class: "absolute inset-0 flex items-center justify-center p-2" }, [
                  ((_c = currentImage.value) == null ? void 0 : _c.url) ? (openBlock(), createBlock("div", {
                    key: 0,
                    class: ["relative max-w-full", isDragging.value ? "" : "transition-transform duration-150 ease-out"],
                    style: stageTransformStyle.value
                  }, [
                    createVNode("img", {
                      ref_key: "imageRef",
                      ref: imageRef,
                      crossorigin: unref(controlledMediaCors)(currentImage.value.url),
                      src: currentImage.value.url,
                      alt: currentImage.value.title || currentImage.value.caption || mergedLabels.value.previewImage,
                      draggable: "false",
                      class: ["block max-w-full touch-none object-contain", isDragging.value ? "cursor-grabbing" : "cursor-grab"],
                      style: { maxHeight: "calc(100dvh - 1rem)" },
                      onDblclick: handleImageDoubleClick,
                      onPointerdown: handlePointerDown,
                      onDragstart: withModifiers(() => {
                      }, ["prevent"])
                    }, null, 42, ["crossorigin", "src", "alt", "onDragstart"]),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      icon: "ph:x",
                      title: mergedLabels.value.close,
                      "aria-label": mergedLabels.value.close,
                      class: "absolute right-3 top-3 z-20 border border-white/10 bg-black/30 text-white backdrop-blur-md hover:bg-black/50",
                      style: closeButtonStyle.value,
                      onClick: ($event) => emit("update:open", false)
                    }, null, 8, ["title", "aria-label", "style", "onClick"])
                  ], 6)) : createCommentVNode("", true)
                ]),
                __props.images.length > 1 ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:caret-left-bold",
                    title: mergedLabels.value.previous,
                    "aria-label": mergedLabels.value.previous,
                    class: "absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 text-white backdrop-blur-md hover:bg-black/50",
                    disabled: __props.currentIndex <= 0,
                    onClick: goPrev
                  }, null, 8, ["title", "aria-label", "disabled"]),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    icon: "ph:caret-right-bold",
                    title: mergedLabels.value.next,
                    "aria-label": mergedLabels.value.next,
                    class: "absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 text-white backdrop-blur-md hover:bg-black/50",
                    disabled: __props.currentIndex >= __props.images.length - 1,
                    onClick: goNext
                  }, null, 8, ["title", "aria-label", "disabled"]),
                  createVNode("div", { class: "pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-full bg-black/30 px-3 py-1 text-xs text-white/90 backdrop-blur-md" }, toDisplayString(__props.currentIndex + 1) + " / " + toDisplayString(__props.images.length), 1)
                ], 64)) : createCommentVNode("", true),
                ((_d = currentImage.value) == null ? void 0 : _d.url) ? (openBlock(), createBlock("div", {
                  key: 1,
                  class: "absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-white/10 bg-black/40 px-2 py-1.5 text-white backdrop-blur-md"
                }, [
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "sm",
                    icon: "ph:magnifying-glass-minus",
                    title: mergedLabels.value.zoomOut,
                    "aria-label": mergedLabels.value.zoomOut,
                    disabled: zoomScale.value <= MIN_SCALE,
                    class: "text-white hover:bg-white/10",
                    onClick: zoomOut
                  }, null, 8, ["title", "aria-label", "disabled"]),
                  createVNode("span", { class: "w-11 text-center text-xs tabular-nums text-white/80" }, toDisplayString(zoomPercentage.value) + "%", 1),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "sm",
                    icon: "ph:magnifying-glass-plus",
                    title: mergedLabels.value.zoomIn,
                    "aria-label": mergedLabels.value.zoomIn,
                    disabled: zoomScale.value >= MAX_SCALE,
                    class: "text-white hover:bg-white/10",
                    onClick: zoomIn
                  }, null, 8, ["title", "aria-label", "disabled"]),
                  createVNode("div", { class: "mx-1 h-4 w-px bg-white/15" }),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "sm",
                    icon: "ph:arrow-counter-clockwise",
                    title: mergedLabels.value.rotateLeft,
                    "aria-label": mergedLabels.value.rotateLeft,
                    class: "text-white hover:bg-white/10",
                    onClick: rotateLeft
                  }, null, 8, ["title", "aria-label"]),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "sm",
                    icon: "ph:arrow-clockwise",
                    title: mergedLabels.value.rotateRight,
                    "aria-label": mergedLabels.value.rotateRight,
                    class: "text-white hover:bg-white/10",
                    onClick: rotateRight
                  }, null, 8, ["title", "aria-label"]),
                  createVNode("div", { class: "mx-1 h-4 w-px bg-white/15" }),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "sm",
                    icon: "ph:arrows-in-simple",
                    title: mergedLabels.value.fitScreen,
                    "aria-label": mergedLabels.value.fitScreen,
                    class: "text-white hover:bg-white/10",
                    onClick: resetView
                  }, null, 8, ["title", "aria-label"]),
                  createVNode(_component_UButton, {
                    color: "neutral",
                    variant: "ghost",
                    size: "sm",
                    icon: "ph:frame-corners",
                    title: mergedLabels.value.actualSize,
                    "aria-label": mergedLabels.value.actualSize,
                    class: "text-white hover:bg-white/10",
                    onClick: setActualSize
                  }, null, 8, ["title", "aria-label"]),
                  __props.downloadable ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                    createVNode("div", { class: "mx-1 h-4 w-px bg-white/15" }),
                    createVNode(_component_UButton, {
                      color: "neutral",
                      variant: "ghost",
                      size: "sm",
                      icon: "ph:download-simple",
                      title: mergedLabels.value.downloadImage,
                      "aria-label": mergedLabels.value.downloadImage,
                      loading: downloadLoading.value,
                      class: "text-white hover:bg-white/10",
                      onClick: downloadCurrentImage
                    }, null, 8, ["title", "aria-label", "loading"])
                  ], 64)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true)
              ], 544)
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ImageGalleryModal.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_12 = Object.assign(_sfc_main, { __name: "ImageGalleryModal" });

export { __nuxt_component_12 as _, controlledMediaCors as c };
//# sourceMappingURL=ImageGalleryModal-BZVeFjQE.mjs.map
