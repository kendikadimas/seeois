import { ref, unref, withCtx, createVNode, createTextVNode, openBlock, createBlock, Fragment, renderList, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
import { S as StaffLayout } from "./StaffLayout-C006Nf88.js";
import { Head } from "@inertiajs/vue3";
import "../app2.js";
import "axios";
import "vue-toastification";
import "./ModalConfirmation-C-BCrKa5.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "SuperAdminPanel",
  __ssrInlineRender: true,
  props: {
    env: Object,
    notif: Object
  },
  setup(__props) {
    const copiedUri = ref(false);
    const copyToClipboard = async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        copiedUri.value = true;
        setTimeout(() => {
          copiedUri.value = false;
        }, 2200);
      } catch {
        copiedUri.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Super Admin Panel" }, null, _parent));
      _push(ssrRenderComponent(StaffLayout, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="flex items-center gap-2.5"${_scopeId}><span${_scopeId}>Super Admin Panel</span><span class="hidden sm:inline-flex items-center px-2 py-0.5 bg-red-50 text-red-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-red-200"${_scopeId}> High Privilege </span></div>`);
          } else {
            return [
              createVNode("div", { class: "flex items-center gap-2.5" }, [
                createVNode("span", null, "Super Admin Panel"),
                createVNode("span", { class: "hidden sm:inline-flex items-center px-2 py-0.5 bg-red-50 text-red-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-red-200" }, " High Privilege ")
              ])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="py-3 px-1 sm:px-2 max-w-6xl mx-auto"${_scopeId}><div class="mb-4 p-4 sm:p-5 rounded-2xl text-white shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" style="${ssrRenderStyle({ "background": "linear-gradient(135deg, #071e3d 0%, #004182 100%)" })}"${_scopeId}><div class="flex items-center gap-3"${_scopeId}><div class="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-[#FFD700] shrink-0"${_scopeId}><i class="bi bi-shield-lock-fill text-xl"${_scopeId}></i></div><div${_scopeId}><h2 class="font-bold text-lg text-white mb-0"${_scopeId}>System Management &amp; API Configuration</h2><p class="text-xs text-white/75 mb-0"${_scopeId}>Kelola otorisasi Google Drive API dan status keamanan sistem.</p></div></div><span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD700] text-[#071e3d] text-[11px] font-extrabold uppercase tracking-wider w-fit shrink-0"${_scopeId}><i class="bi bi-key-fill"${_scopeId}></i> Akses Super Admin </span></div><div class="grid md:grid-cols-2 gap-4"${_scopeId}><div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"${_scopeId}><div class="p-5 sm:p-6"${_scopeId}><div class="flex items-center gap-3 mb-5"${_scopeId}><div class="w-11 h-11 bg-[#e6f0fa] rounded-xl flex items-center justify-center text-[#004182] shrink-0"${_scopeId}><i class="bi bi-google text-xl"${_scopeId}></i></div><div${_scopeId}><h3 class="text-base font-bold text-[#071e3d] mb-0"${_scopeId}>Google Drive API</h3><p class="text-xs text-slate-500 mb-0"${_scopeId}>Refresh Token &amp; Connection Status</p></div></div><div class="bg-[#f0f6fc] text-[#004182] rounded-xl p-4 border border-blue-100 mb-5 text-xs flex gap-3"${_scopeId}><div class="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700 shrink-0"${_scopeId}><i class="bi bi-shield-check text-lg"${_scopeId}></i></div><div class="leading-relaxed"${_scopeId}><span class="uppercase tracking-wider text-[10px] block text-amber-700 font-bold mb-0.5"${_scopeId}>Konfigurasi Dikunci Secara Aman</span> Kredensial tidak pernah dikirim ke browser dan hanya dapat diubah melalui environment server. Gunakan <strong${_scopeId}>Refresh Google Token</strong> jika otorisasi perlu diperbarui. </div></div><div class="space-y-3.5 mb-5"${_scopeId}><div class="grid grid-cols-3 gap-2.5"${_scopeId}><!--[-->`);
            ssrRenderList([
              ["Client ID", __props.env.has_google_client],
              ["Client Secret", __props.env.has_google_secret],
              ["Refresh Token", __props.env.has_refresh_token]
            ], (item) => {
              _push2(`<div class="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center"${_scopeId}><div class="text-[10px] font-bold uppercase text-slate-500 tracking-wide mb-1.5"${_scopeId}>${ssrInterpolate(item[0])}</div><span class="${ssrRenderClass([item[1] ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700", "inline-block px-2 py-0.5 rounded-full text-[10px] font-bold"])}"${_scopeId}>${ssrInterpolate(item[1] ? "Configured" : "Missing")}</span></div>`);
            });
            _push2(`<!--]--></div><div class="p-3 bg-slate-50 rounded-xl border border-slate-200"${_scopeId}><label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1"${_scopeId}>Application URL</label><code class="text-xs font-semibold text-slate-700 break-all"${_scopeId}>${ssrInterpolate(__props.env.app_url)}</code></div><div class="p-3 bg-[#f0f6fc] rounded-xl border border-blue-100"${_scopeId}><label class="block text-[10px] font-bold text-[#004182] uppercase tracking-wider mb-1"${_scopeId}>Authorized Redirect URI</label><div class="flex items-center gap-2"${_scopeId}><code class="flex-1 text-xs font-semibold text-[#004182] break-all truncate"${_scopeId}>${ssrInterpolate(__props.env.callback_uri)}</code><button type="button" class="${ssrRenderClass([copiedUri.value ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-[#004182] border-blue-200 hover:bg-[#004182] hover:text-white", "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition shrink-0 cursor-pointer"])}"${_scopeId}><i class="${ssrRenderClass(copiedUri.value ? "bi bi-check-lg" : "bi bi-clipboard")}"${_scopeId}></i><span${_scopeId}>${ssrInterpolate(copiedUri.value ? "Tersalin!" : "Salin")}</span></button></div><p class="text-[11px] text-slate-500 mt-1.5 mb-0"${_scopeId}>Salin dan tempel URL ini ke Google Cloud Console.</p></div></div><a href="/google-drive/auth" class="flex items-center justify-center gap-2 w-full py-3 bg-[#004182] text-white rounded-xl font-bold text-sm hover:bg-[#003162] transition-all no-underline shadow-sm"${_scopeId}><i class="bi bi-arrow-repeat text-base"${_scopeId}></i> Refresh Google Token </a></div></div><div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col"${_scopeId}><div class="p-5 sm:p-6 flex-1 flex flex-col"${_scopeId}><div class="flex items-center gap-3 mb-5"${_scopeId}><div class="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 shrink-0"${_scopeId}><i class="bi bi-shield-lock text-xl"${_scopeId}></i></div><div${_scopeId}><h3 class="text-base font-bold text-[#071e3d] mb-0"${_scopeId}>System Guard</h3><p class="text-xs text-slate-500 mb-0"${_scopeId}>Security &amp; Maintenance Status</p></div></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center"${_scopeId}><div class="text-2xl mb-1 text-[#004182]"${_scopeId}><i class="bi bi-hdd-network"${_scopeId}></i></div><div class="text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-0.5"${_scopeId}>Cache</div><div class="text-sm font-bold text-emerald-700"${_scopeId}>Optimized</div></div><div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center"${_scopeId}><div class="text-2xl mb-1 text-[#004182]"${_scopeId}><i class="bi bi-safe"${_scopeId}></i></div><div class="text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-0.5"${_scopeId}>Backup</div><div class="text-sm font-bold text-emerald-700"${_scopeId}>Automated</div></div></div><div class="mt-5 p-6 border-2 border-dashed border-slate-200 rounded-xl text-center flex-1 flex flex-col items-center justify-center bg-slate-50/60"${_scopeId}><i class="bi bi-tools text-2xl text-slate-400 mb-2"${_scopeId}></i><p class="text-xs text-slate-500 font-semibold mb-0 leading-relaxed"${_scopeId}> Fitur diagnostik dan pemeliharaan tambahan<br${_scopeId}>akan diintegrasikan di panel ini. </p></div></div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "py-3 px-1 sm:px-2 max-w-6xl mx-auto" }, [
                createVNode("div", {
                  class: "mb-4 p-4 sm:p-5 rounded-2xl text-white shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
                  style: { "background": "linear-gradient(135deg, #071e3d 0%, #004182 100%)" }
                }, [
                  createVNode("div", { class: "flex items-center gap-3" }, [
                    createVNode("div", { class: "w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-[#FFD700] shrink-0" }, [
                      createVNode("i", { class: "bi bi-shield-lock-fill text-xl" })
                    ]),
                    createVNode("div", null, [
                      createVNode("h2", { class: "font-bold text-lg text-white mb-0" }, "System Management & API Configuration"),
                      createVNode("p", { class: "text-xs text-white/75 mb-0" }, "Kelola otorisasi Google Drive API dan status keamanan sistem.")
                    ])
                  ]),
                  createVNode("span", { class: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD700] text-[#071e3d] text-[11px] font-extrabold uppercase tracking-wider w-fit shrink-0" }, [
                    createVNode("i", { class: "bi bi-key-fill" }),
                    createTextVNode(" Akses Super Admin ")
                  ])
                ]),
                createVNode("div", { class: "grid md:grid-cols-2 gap-4" }, [
                  createVNode("div", { class: "bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden" }, [
                    createVNode("div", { class: "p-5 sm:p-6" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-5" }, [
                        createVNode("div", { class: "w-11 h-11 bg-[#e6f0fa] rounded-xl flex items-center justify-center text-[#004182] shrink-0" }, [
                          createVNode("i", { class: "bi bi-google text-xl" })
                        ]),
                        createVNode("div", null, [
                          createVNode("h3", { class: "text-base font-bold text-[#071e3d] mb-0" }, "Google Drive API"),
                          createVNode("p", { class: "text-xs text-slate-500 mb-0" }, "Refresh Token & Connection Status")
                        ])
                      ]),
                      createVNode("div", { class: "bg-[#f0f6fc] text-[#004182] rounded-xl p-4 border border-blue-100 mb-5 text-xs flex gap-3" }, [
                        createVNode("div", { class: "w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700 shrink-0" }, [
                          createVNode("i", { class: "bi bi-shield-check text-lg" })
                        ]),
                        createVNode("div", { class: "leading-relaxed" }, [
                          createVNode("span", { class: "uppercase tracking-wider text-[10px] block text-amber-700 font-bold mb-0.5" }, "Konfigurasi Dikunci Secara Aman"),
                          createTextVNode(" Kredensial tidak pernah dikirim ke browser dan hanya dapat diubah melalui environment server. Gunakan "),
                          createVNode("strong", null, "Refresh Google Token"),
                          createTextVNode(" jika otorisasi perlu diperbarui. ")
                        ])
                      ]),
                      createVNode("div", { class: "space-y-3.5 mb-5" }, [
                        createVNode("div", { class: "grid grid-cols-3 gap-2.5" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList([
                            ["Client ID", __props.env.has_google_client],
                            ["Client Secret", __props.env.has_google_secret],
                            ["Refresh Token", __props.env.has_refresh_token]
                          ], (item) => {
                            return openBlock(), createBlock("div", {
                              key: item[0],
                              class: "p-3 bg-slate-50 rounded-xl border border-slate-200 text-center"
                            }, [
                              createVNode("div", { class: "text-[10px] font-bold uppercase text-slate-500 tracking-wide mb-1.5" }, toDisplayString(item[0]), 1),
                              createVNode("span", {
                                class: [item[1] ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700", "inline-block px-2 py-0.5 rounded-full text-[10px] font-bold"]
                              }, toDisplayString(item[1] ? "Configured" : "Missing"), 3)
                            ]);
                          }), 128))
                        ]),
                        createVNode("div", { class: "p-3 bg-slate-50 rounded-xl border border-slate-200" }, [
                          createVNode("label", { class: "block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1" }, "Application URL"),
                          createVNode("code", { class: "text-xs font-semibold text-slate-700 break-all" }, toDisplayString(__props.env.app_url), 1)
                        ]),
                        createVNode("div", { class: "p-3 bg-[#f0f6fc] rounded-xl border border-blue-100" }, [
                          createVNode("label", { class: "block text-[10px] font-bold text-[#004182] uppercase tracking-wider mb-1" }, "Authorized Redirect URI"),
                          createVNode("div", { class: "flex items-center gap-2" }, [
                            createVNode("code", { class: "flex-1 text-xs font-semibold text-[#004182] break-all truncate" }, toDisplayString(__props.env.callback_uri), 1),
                            createVNode("button", {
                              type: "button",
                              onClick: ($event) => copyToClipboard(__props.env.callback_uri),
                              class: ["inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition shrink-0 cursor-pointer", copiedUri.value ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-[#004182] border-blue-200 hover:bg-[#004182] hover:text-white"]
                            }, [
                              createVNode("i", {
                                class: copiedUri.value ? "bi bi-check-lg" : "bi bi-clipboard"
                              }, null, 2),
                              createVNode("span", null, toDisplayString(copiedUri.value ? "Tersalin!" : "Salin"), 1)
                            ], 10, ["onClick"])
                          ]),
                          createVNode("p", { class: "text-[11px] text-slate-500 mt-1.5 mb-0" }, "Salin dan tempel URL ini ke Google Cloud Console.")
                        ])
                      ]),
                      createVNode("a", {
                        href: "/google-drive/auth",
                        class: "flex items-center justify-center gap-2 w-full py-3 bg-[#004182] text-white rounded-xl font-bold text-sm hover:bg-[#003162] transition-all no-underline shadow-sm"
                      }, [
                        createVNode("i", { class: "bi bi-arrow-repeat text-base" }),
                        createTextVNode(" Refresh Google Token ")
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col" }, [
                    createVNode("div", { class: "p-5 sm:p-6 flex-1 flex flex-col" }, [
                      createVNode("div", { class: "flex items-center gap-3 mb-5" }, [
                        createVNode("div", { class: "w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 shrink-0" }, [
                          createVNode("i", { class: "bi bi-shield-lock text-xl" })
                        ]),
                        createVNode("div", null, [
                          createVNode("h3", { class: "text-base font-bold text-[#071e3d] mb-0" }, "System Guard"),
                          createVNode("p", { class: "text-xs text-slate-500 mb-0" }, "Security & Maintenance Status")
                        ])
                      ]),
                      createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                        createVNode("div", { class: "p-4 bg-slate-50 rounded-xl border border-slate-200 text-center" }, [
                          createVNode("div", { class: "text-2xl mb-1 text-[#004182]" }, [
                            createVNode("i", { class: "bi bi-hdd-network" })
                          ]),
                          createVNode("div", { class: "text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-0.5" }, "Cache"),
                          createVNode("div", { class: "text-sm font-bold text-emerald-700" }, "Optimized")
                        ]),
                        createVNode("div", { class: "p-4 bg-slate-50 rounded-xl border border-slate-200 text-center" }, [
                          createVNode("div", { class: "text-2xl mb-1 text-[#004182]" }, [
                            createVNode("i", { class: "bi bi-safe" })
                          ]),
                          createVNode("div", { class: "text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-0.5" }, "Backup"),
                          createVNode("div", { class: "text-sm font-bold text-emerald-700" }, "Automated")
                        ])
                      ]),
                      createVNode("div", { class: "mt-5 p-6 border-2 border-dashed border-slate-200 rounded-xl text-center flex-1 flex flex-col items-center justify-center bg-slate-50/60" }, [
                        createVNode("i", { class: "bi bi-tools text-2xl text-slate-400 mb-2" }),
                        createVNode("p", { class: "text-xs text-slate-500 font-semibold mb-0 leading-relaxed" }, [
                          createTextVNode(" Fitur diagnostik dan pemeliharaan tambahan"),
                          createVNode("br"),
                          createTextVNode("akan diintegrasikan di panel ini. ")
                        ])
                      ])
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Staff/SEEO/SuperAdminPanel.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=SuperAdminPanel-BNLffAyp.js.map
