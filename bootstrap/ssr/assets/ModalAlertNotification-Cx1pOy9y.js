import { ref, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
import { M as Modal } from "../app2.js";
const _sfc_main = {
  __name: "ModalAlertNotification",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const alert_message = ref("");
    const modalEl = ref(null);
    const showModal = (message) => {
      var _a;
      alert_message.value = message;
      if (modalEl.value) {
        (_a = Modal.getOrCreateInstance(modalEl.value)) == null ? void 0 : _a.show();
      }
    };
    __expose({ showModal });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "modalEl",
        ref: modalEl,
        class: "modal fade",
        id: "alertNotificationModal",
        tabindex: "-1",
        "aria-labelledby": "alertNotificationModalLabel",
        "aria-hidden": "true"
      }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content mx-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"><div class="modal-header flex items-center justify-between border-b border-slate-200 px-4 py-3"><span id="alertNotificationModalLabel" class="modal-title flex items-center gap-2 text-base font-semibold text-indigo-900"><i class="bi bi-exclamation-triangle text-amber-500"></i> Alert Notification </span><button type="button" class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700" data-bs-dismiss="modal" aria-label="Close" id="close_button_confirmation_modal"><i class="bi bi-x-lg"></i></button></div><div class="modal-body bg-slate-50 px-4 py-4"><p class="m-0 text-sm text-slate-700">${ssrInterpolate(alert_message.value)}</p></div><div class="modal-footer flex justify-end border-t border-slate-200 px-4 py-2.5"><button type="button" data-bs-dismiss="modal" aria-label="Close" class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-indigo-700"> Okay </button></div></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ModalAlertNotification.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
//# sourceMappingURL=ModalAlertNotification-Cx1pOy9y.js.map
