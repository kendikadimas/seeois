import { ref, computed, unref, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./ModalConfirmation-C-BCrKa5.js";
import { useForm, usePage, Head } from "@inertiajs/vue3";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "../app2.js";
import "axios";
import "vue-toastification";
const logoSrc = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
const _sfc_main = {
  __name: "VerifyEmail",
  __ssrInlineRender: true,
  props: {
    status: {
      type: String
    }
  },
  setup(__props) {
    const props = __props;
    const form = useForm({});
    const auth_user = usePage().props.auth.user;
    const modalConfirmationRef = ref(null);
    const verificationLinkSent = computed(
      () => props.status === "verification-link-sent"
    );
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<!--[--><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&amp;display=swap" data-v-0c40e2b8>`);
      _push(ssrRenderComponent(unref(Head), { title: "Verifikasi Email - SEEO" }, null, _parent));
      _push(ssrRenderComponent(_sfc_main$1, {
        ref_key: "modalConfirmationRef",
        ref: modalConfirmationRef
      }, null, _parent));
      _push(`<div class="container-fluid g-0 auth-shell" data-v-0c40e2b8><div class="row g-0 h-screen" data-v-0c40e2b8><div class="col-lg-6 hidden lg:flex flex-col justify-center items-center bg-primary bg-gradient text-white p-5" data-v-0c40e2b8><div class="text-center" style="${ssrRenderStyle({ "max-width": "450px" })}" data-v-0c40e2b8><div class="mb-4 flex" data-v-0c40e2b8><div class="mx-auto flex items-center justify-center bg-white bg-opacity-25 rounded-full shadow-lg" style="${ssrRenderStyle({ "width": "130px", "height": "130px" })}" data-v-0c40e2b8><img${ssrRenderAttr("src", logoSrc)} alt="SEEO Logo" class="rounded-full" style="${ssrRenderStyle({ "width": "90px", "height": "90px" })}" data-v-0c40e2b8></div></div><h1 class="display-4 font-extrabold mb-3" data-v-0c40e2b8>SIS v${ssrInterpolate(((_a = _ctx.$page.props.app) == null ? void 0 : _a.version) || "6.0")}</h1><h2 class="h3 font-light mb-4" data-v-0c40e2b8>SEEO INFORMATION SYSTEM</h2></div></div><div class="col-lg-6 flex flex-col justify-center items-center bg-light p-4 p-lg-5" data-v-0c40e2b8><div class="card shadow-lg border-0 rounded-xl" style="${ssrRenderStyle({ "width": "100%", "max-width": "450px" })}" data-v-0c40e2b8><div class="card-body p-4 p-lg-5" data-v-0c40e2b8><div class="text-center mb-4" data-v-0c40e2b8><div class="lg:hidden mb-4" data-v-0c40e2b8><img${ssrRenderAttr("src", logoSrc)} alt="SEEO Logo" style="${ssrRenderStyle({ "width": "70px", "height": "70px" })}" data-v-0c40e2b8></div><h2 class="h3 font-bold mb-2" data-v-0c40e2b8>Verifikasi Email Anda</h2><p class="text-muted" data-v-0c40e2b8>Satu langkah terakhir!</p></div><div class="mb-4 text-muted small" style="${ssrRenderStyle({ "text-align": "justify" })}" data-v-0c40e2b8> Terima kasih telah mendaftar! Sebelum memulai, silakan konfirmasi email Anda dengan <b data-v-0c40e2b8>mengklik link</b> yang telah kami kirimkan ke <b class="text-dark" data-v-0c40e2b8>${ssrInterpolate(unref(auth_user).email)}</b>. Jika Anda tidak menerima email, kami akan dengan senang hati mengirimkannya lagi. </div>`);
      if (verificationLinkSent.value) {
        _push(`<div class="alert alert-success small" data-v-0c40e2b8> Link verifikasi baru telah dikirimkan ke alamat email yang Anda berikan saat pendaftaran. </div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="mt-4 flex justify-between items-center" data-v-0c40e2b8><button class="btn btn-primary"${ssrIncludeBooleanAttr(unref(form).processing) ? " disabled" : ""} data-v-0c40e2b8>`);
      if (unref(form).processing) {
        _push(`<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true" data-v-0c40e2b8></span>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(form).processing) {
        _push(`<span data-v-0c40e2b8> Mengirim...</span>`);
      } else {
        _push(`<span data-v-0c40e2b8>Kirim Ulang Email</span>`);
      }
      _push(`</button><a class="btn btn-outline-secondary" data-v-0c40e2b8>Log Out</a></div></div></div></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/VerifyEmail.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const VerifyEmail = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-0c40e2b8"]]);
export {
  VerifyEmail as default
};
//# sourceMappingURL=VerifyEmail-B_5wpkJT.js.map
