import { unref, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrInterpolate, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { _ as _sfc_main$1 } from "./InputError-DkffFxkw.js";
import { useForm, Head, Link } from "@inertiajs/vue3";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "ForgotPassword",
  __ssrInlineRender: true,
  props: {
    status: {
      type: String,
      default: null
    },
    reset_url: {
      type: String,
      default: null
    }
  },
  setup(__props) {
    const form_reset = useForm({
      email: ""
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<!--[--><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&amp;display=swap" data-v-c7ee4657>`);
      _push(ssrRenderComponent(unref(Head), { title: "Lupa Password - SEEO" }, null, _parent));
      _push(`<div class="container-fluid g-0 auth-shell" data-v-c7ee4657><div class="row g-0 h-screen" data-v-c7ee4657><div class="col-lg-6 hidden lg:flex flex-col justify-center items-center bg-primary bg-gradient text-white p-5" data-v-c7ee4657><div class="text-center" style="${ssrRenderStyle({ "max-width": "450px" })}" data-v-c7ee4657><div class="mb-4 flex" data-v-c7ee4657><div class="mx-auto flex items-center justify-center bg-white bg-opacity-25 rounded-full shadow-lg" style="${ssrRenderStyle({ "width": "130px", "height": "130px" })}" data-v-c7ee4657><img${ssrRenderAttr("src", _ctx.$imageUrl("compro/logo.png"))} alt="SEEO Logo" class="rounded-full" style="${ssrRenderStyle({ "width": "90px", "height": "90px" })}" data-v-c7ee4657></div></div><h1 class="display-4 font-extrabold mb-3" data-v-c7ee4657>SIS v${ssrInterpolate(((_a = _ctx.$page.props.app) == null ? void 0 : _a.version) || "6.0")}</h1><h2 class="h3 font-light mb-4" data-v-c7ee4657>SEEO INFORMATION SYSTEM</h2></div></div><div class="col-lg-6 flex flex-col justify-center items-center bg-light p-4 p-lg-5" data-v-c7ee4657><div class="card shadow-lg border-0 rounded-xl" style="${ssrRenderStyle({ "width": "100%", "max-width": "450px" })}" data-v-c7ee4657><div class="card-body p-4 p-lg-5" data-v-c7ee4657><div class="text-center mb-4" data-v-c7ee4657><div class="lg:hidden mb-4" data-v-c7ee4657><img${ssrRenderAttr("src", _ctx.$imageUrl("compro/logo.png"))} alt="SEEO Logo" style="${ssrRenderStyle({ "width": "70px", "height": "70px" })}" data-v-c7ee4657></div><h2 class="h3 font-bold mb-2" data-v-c7ee4657>Lupa Kata Sandi?</h2></div><div class="mb-4 text-muted" style="${ssrRenderStyle({ "text-align": "justify", "font-size": "0.95rem" })}" data-v-c7ee4657> Masukkan alamat email Anda yang terdaftar. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi Anda. </div>`);
      if (__props.status) {
        _push(`<div class="alert alert-success flex items-center gap-2 small mb-3" data-v-c7ee4657><i class="bi bi-check-circle-fill fs-5" data-v-c7ee4657></i><div data-v-c7ee4657>${ssrInterpolate(__props.status)}</div></div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.reset_url) {
        _push(`<div class="alert alert-info border-info-subtle small mb-4" data-v-c7ee4657><div class="font-bold mb-1 flex items-center gap-1 text-primary" data-v-c7ee4657><i class="bi bi-info-circle-fill" data-v-c7ee4657></i><span data-v-c7ee4657>Mode Pengujian (Local):</span></div><p class="mb-2 text-secondary" data-v-c7ee4657>Karena driver email menggunakan log lokal, Anda dapat langsung membuka tautan berikut:</p><a${ssrRenderAttr("href", __props.reset_url)} class="btn btn-sm btn-primary w-full text-white flex items-center justify-center gap-2" data-v-c7ee4657><span data-v-c7ee4657>Buka Halaman Reset Kata Sandi</span><i class="bi bi-arrow-right" data-v-c7ee4657></i></a></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<form data-v-c7ee4657><div class="mb-3 form-floating" data-v-c7ee4657><input id="email" type="email" class="form-control" placeholder="Alamat Email"${ssrRenderAttr("value", unref(form_reset).email)} autocomplete="username" autofocus required data-v-c7ee4657><label for="email" data-v-c7ee4657>Alamat Email</label>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        message: unref(form_reset).errors.email,
        class: "mt-1"
      }, null, _parent));
      _push(`</div><div class="grid mt-4" data-v-c7ee4657><button type="submit" class="btn btn-primary btn-lg"${ssrIncludeBooleanAttr(unref(form_reset).processing) ? " disabled" : ""} data-v-c7ee4657>`);
      if (unref(form_reset).processing) {
        _push(`<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true" data-v-c7ee4657></span>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(form_reset).processing) {
        _push(`<span data-v-c7ee4657> Mengirim...</span>`);
      } else {
        _push(`<span data-v-c7ee4657>Kirim Link Reset</span>`);
      }
      _push(`</button></div><div class="text-center text-muted border-t pt-3 mt-4" data-v-c7ee4657> Ingat kata sandi Anda? `);
      _push(ssrRenderComponent(unref(Link), {
        href: "/login",
        class: "font-bold text-primary no-underline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Login `);
          } else {
            return [
              createTextVNode(" Login ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></form></div></div></div></div></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Auth/ForgotPassword.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ForgotPassword = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c7ee4657"]]);
export {
  ForgotPassword as default
};
//# sourceMappingURL=ForgotPassword-YOlT4unB.js.map
