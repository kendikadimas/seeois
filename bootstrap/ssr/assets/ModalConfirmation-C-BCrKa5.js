import { ref, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { useForm } from "@inertiajs/vue3";
import { M as Modal } from "../app2.js";
const _sfc_main = {
  __name: "ModalConfirmation",
  __ssrInlineRender: true,
  setup(__props, { expose: __expose }) {
    const form_confirmation = useForm({});
    const confirmation_modal = ref(null);
    const modalEl = ref(null);
    const confirmationMessage = ref("");
    const targetRoute = ref("");
    const requestedMethod = ref("post");
    function showModal(route, message, method = "POST") {
      var _a;
      confirmationMessage.value = message;
      targetRoute.value = route;
      requestedMethod.value = method.toLowerCase();
      if (modalEl.value) {
        confirmation_modal.value = Modal.getOrCreateInstance(modalEl.value);
        (_a = confirmation_modal.value) == null ? void 0 : _a.show();
      }
    }
    function hideModal() {
      var _a;
      (_a = confirmation_modal.value) == null ? void 0 : _a.hide();
    }
    __expose({ showModal, hideModal });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "modalEl",
        ref: modalEl,
        style: { "z-index": "1500" },
        class: "modal fade",
        id: "confirmationModal",
        tabindex: "-1",
        "aria-labelledby": "confirmationModalLabel",
        "aria-hidden": "true"
      }, _attrs))}><div class="modal-dialog modal-dialog-centered"><div class="modal-content mx-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"><div class="modal-header flex items-center justify-between border-b border-slate-200 px-4 py-3"><span id="confirmationModalLabel" class="modal-title flex items-center gap-2 text-base font-semibold text-indigo-900"><i class="bi bi-question-circle border-r border-slate-300 pr-2 text-indigo-600"></i> Confirm Action </span><button type="button" class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700" data-bs-dismiss="modal" aria-label="Close" id="close_button_confirmation_modal"><i class="bi bi-x-lg"></i></button></div><form id="confirmationForm"><div class="modal-body bg-slate-50 px-4 py-4"><p class="m-0 text-sm text-slate-700" id="confirmation_message">${ssrInterpolate(confirmationMessage.value)}</p></div><div class="modal-footer flex justify-end gap-2 border-t border-slate-200 px-4 py-2.5"><button type="button" data-bs-dismiss="modal" class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"> Cancel </button><button type="submit"${ssrIncludeBooleanAttr(unref(form_confirmation).processing) ? " disabled" : ""} class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"> Confirm </button></div></form></div></div></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ModalConfirmation.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
//# sourceMappingURL=ModalConfirmation-C-BCrKa5.js.map
