import { ref, computed, unref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, Fragment, renderList, withDirectives, vModelText, vModelSelect, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderClass } from "vue/server-renderer";
import { S as StaffLayout } from "./StaffLayout-C006Nf88.js";
import { _ as _sfc_main$1 } from "./Notif-Zffab37M.js";
import { Head, router } from "@inertiajs/vue3";
import { c as formatDateOnly, d as formatTime } from "./utils-B0zwIaWM.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "../app2.js";
import "axios";
import "vue-toastification";
import "./ModalConfirmation-C-BCrKa5.js";
import "date-fns";
const _sfc_main = {
  __name: "OperatingPanel",
  __ssrInlineRender: true,
  props: {
    logs: {
      type: Array,
      default: () => []
    },
    staffSummary: {
      type: Array,
      default: () => []
    },
    notif: {
      type: Object,
      default: null
    },
    errors: {
      type: Object,
      default: () => ({})
    }
  },
  setup(__props) {
    const props = __props;
    const logSearch = ref("");
    const validationFilter = ref("all");
    const filteredLogs = computed(() => {
      const keyword = logSearch.value.trim().toLowerCase();
      return props.logs.filter((log) => {
        var _a, _b;
        const statusMatch = validationFilter.value === "all" || validationFilter.value === "validated" && log.validated || validationFilter.value === "pending" && !log.validated;
        if (!statusMatch) return false;
        if (!keyword) return true;
        const haystack = [(_a = log.employee) == null ? void 0 : _a.name, (_b = log.program) == null ? void 0 : _b.name, log.title].filter(Boolean).join(" ").toLowerCase();
        return haystack.includes(keyword);
      });
    });
    const totalLogs = computed(() => props.logs.length);
    const validatedLogs = computed(() => props.logs.filter((log) => log.validated).length);
    const pendingLogs = computed(() => props.logs.filter((log) => !log.validated).length);
    function toggleValidation(logId) {
      router.post(`/seeo/staff/logbook/validate/${logId}`, {}, { preserveScroll: true });
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Operating Panel" }, null, _parent));
      _push(ssrRenderComponent(StaffLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="container-fluid operating-panel px-2 px-sm-3 px-lg-4 py-3 py-md-4" data-v-2a1d94ff${_scopeId}>`);
            if (__props.notif) {
              _push2(ssrRenderComponent(_sfc_main$1, { notif: __props.notif }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="row g-4" data-v-2a1d94ff${_scopeId}><div class="col-12" data-v-2a1d94ff${_scopeId}><div class="row g-3 mb-3" data-v-2a1d94ff${_scopeId}><div class="col-4" data-v-2a1d94ff${_scopeId}><div class="card border-0 shadow-sm h-full" data-v-2a1d94ff${_scopeId}><div class="card-body p-2 p-md-3" data-v-2a1d94ff${_scopeId}><div class="text-muted small" data-v-2a1d94ff${_scopeId}>Total Logbook</div><div class="fs-3 font-bold" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(totalLogs.value)}</div></div></div></div><div class="col-4" data-v-2a1d94ff${_scopeId}><div class="card border-0 shadow-sm h-full" data-v-2a1d94ff${_scopeId}><div class="card-body p-2 p-md-3" data-v-2a1d94ff${_scopeId}><div class="text-muted small" data-v-2a1d94ff${_scopeId}>Sudah Valid</div><div class="fs-3 font-bold" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(validatedLogs.value)}</div></div></div></div><div class="col-4" data-v-2a1d94ff${_scopeId}><div class="card border-0 shadow-sm h-full" data-v-2a1d94ff${_scopeId}><div class="card-body p-2 p-md-3" data-v-2a1d94ff${_scopeId}><div class="text-muted small" data-v-2a1d94ff${_scopeId}>Menunggu Validasi</div><div class="fs-3 font-bold" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(pendingLogs.value)}</div></div></div></div></div><div class="card border-0 shadow-sm" data-v-2a1d94ff${_scopeId}><div class="card-body" data-v-2a1d94ff${_scopeId}><h4 class="mb-1" data-v-2a1d94ff${_scopeId}>Operating Panel</h4><p class="text-muted mb-0" data-v-2a1d94ff${_scopeId}>Pantau semua logbook staff dan validasi logbook yang masuk.</p></div></div></div><div class="col-12 col-xl-4" data-v-2a1d94ff${_scopeId}><div class="card border-0 shadow-sm h-full" data-v-2a1d94ff${_scopeId}><div class="card-header bg-transparent border-0 pt-4 pb-0" data-v-2a1d94ff${_scopeId}><h5 class="mb-0" data-v-2a1d94ff${_scopeId}>Ringkasan Staff</h5></div><div class="card-body" data-v-2a1d94ff${_scopeId}><!--[-->`);
            ssrRenderList(__props.staffSummary, (staff) => {
              _push2(`<div class="flex justify-between py-2 border-b" data-v-2a1d94ff${_scopeId}><div data-v-2a1d94ff${_scopeId}><div class="font-semibold" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(staff.name)}</div><div class="text-muted small" data-v-2a1d94ff${_scopeId}>Role ${ssrInterpolate(staff.roles_id)}</div></div><span class="badge bg-primary" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(staff.logbooks_count)}</span></div>`);
            });
            _push2(`<!--]-->`);
            if (!__props.staffSummary.length) {
              _push2(`<div class="text-muted" data-v-2a1d94ff${_scopeId}>Belum ada logbook yang diupload.</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div><div class="col-12 col-xl-8" data-v-2a1d94ff${_scopeId}><div class="card border-0 shadow-sm" data-v-2a1d94ff${_scopeId}><div class="card-header bg-transparent border-0 pt-4 pb-0" data-v-2a1d94ff${_scopeId}><h5 class="mb-0" data-v-2a1d94ff${_scopeId}>Semua Logbook</h5></div><div class="card-body" data-v-2a1d94ff${_scopeId}><div class="row g-2 mb-3" data-v-2a1d94ff${_scopeId}><div class="col-md-5" data-v-2a1d94ff${_scopeId}><input${ssrRenderAttr("value", logSearch.value)} type="search" class="form-control" placeholder="Cari staff, program, atau judul" data-v-2a1d94ff${_scopeId}></div><div class="col-md-4" data-v-2a1d94ff${_scopeId}><select class="form-select" data-v-2a1d94ff${_scopeId}><option value="all" data-v-2a1d94ff${ssrIncludeBooleanAttr(Array.isArray(validationFilter.value) ? ssrLooseContain(validationFilter.value, "all") : ssrLooseEqual(validationFilter.value, "all")) ? " selected" : ""}${_scopeId}>Semua status</option><option value="pending" data-v-2a1d94ff${ssrIncludeBooleanAttr(Array.isArray(validationFilter.value) ? ssrLooseContain(validationFilter.value, "pending") : ssrLooseEqual(validationFilter.value, "pending")) ? " selected" : ""}${_scopeId}>Menunggu validasi</option><option value="validated" data-v-2a1d94ff${ssrIncludeBooleanAttr(Array.isArray(validationFilter.value) ? ssrLooseContain(validationFilter.value, "validated") : ssrLooseEqual(validationFilter.value, "validated")) ? " selected" : ""}${_scopeId}>Sudah valid</option></select></div><div class="col-md-3 text-md-end" data-v-2a1d94ff${_scopeId}><button class="btn btn-outline-secondary w-full" data-v-2a1d94ff${_scopeId}>Reset Filter</button></div></div><div class="table-responsive hidden md:block" data-v-2a1d94ff${_scopeId}><table class="table align-middle mb-0" data-v-2a1d94ff${_scopeId}><thead data-v-2a1d94ff${_scopeId}><tr data-v-2a1d94ff${_scopeId}><th data-v-2a1d94ff${_scopeId}>Staff</th><th data-v-2a1d94ff${_scopeId}>Program</th><th data-v-2a1d94ff${_scopeId}>Judul</th><th data-v-2a1d94ff${_scopeId}>Tanggal</th><th data-v-2a1d94ff${_scopeId}>Status</th><th data-v-2a1d94ff${_scopeId}></th></tr></thead><tbody data-v-2a1d94ff${_scopeId}><!--[-->`);
            ssrRenderList(filteredLogs.value, (log) => {
              var _a, _b;
              _push2(`<tr data-v-2a1d94ff${_scopeId}><td data-v-2a1d94ff${_scopeId}>${ssrInterpolate(((_a = log.employee) == null ? void 0 : _a.name) ?? "-")}</td><td data-v-2a1d94ff${_scopeId}>${ssrInterpolate(((_b = log.program) == null ? void 0 : _b.name) ?? "-")}</td><td class="logbook-title-cell" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(log.title)}</td><td class="whitespace-nowrap" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(unref(formatDateOnly)(log.date_time))} ${ssrInterpolate(unref(formatTime)(log.date_time))}</td><td data-v-2a1d94ff${_scopeId}><span class="${ssrRenderClass([log.validated ? "bg-success" : "bg-warning text-dark", "badge"])}" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(log.validated ? "Valid" : "Menunggu")}</span></td><td class="text-right" data-v-2a1d94ff${_scopeId}><button class="btn btn-outline-primary btn-sm whitespace-nowrap" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(log.validated ? "Batal Validasi" : "Validasi")}</button></td></tr>`);
            });
            _push2(`<!--]--></tbody></table></div><div class="md:hidden logbook-mobile-list" data-v-2a1d94ff${_scopeId}><!--[-->`);
            ssrRenderList(filteredLogs.value, (log) => {
              var _a, _b;
              _push2(`<article class="logbook-mobile-card" data-v-2a1d94ff${_scopeId}><div class="flex items-start gap-2" data-v-2a1d94ff${_scopeId}><div class="min-w-0 grow" data-v-2a1d94ff${_scopeId}><div class="font-semibold text-dark break-words" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(((_a = log.employee) == null ? void 0 : _a.name) ?? "-")}</div><div class="small text-primary break-words" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(((_b = log.program) == null ? void 0 : _b.name) ?? "-")}</div></div><span class="${ssrRenderClass([log.validated ? "bg-success" : "bg-warning text-dark", "badge shrink-0"])}" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(log.validated ? "Valid" : "Menunggu")}</span></div><p class="logbook-mobile-title mb-2 mt-2" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(log.title)}</p><div class="flex flex-col flex-sm-row align-items-sm-center gap-2" data-v-2a1d94ff${_scopeId}><small class="text-muted me-sm-auto" data-v-2a1d94ff${_scopeId}><i class="bi bi-calendar3 me-1" data-v-2a1d94ff${_scopeId}></i> ${ssrInterpolate(unref(formatDateOnly)(log.date_time))} ${ssrInterpolate(unref(formatTime)(log.date_time))}</small><button class="btn btn-outline-primary btn-sm" data-v-2a1d94ff${_scopeId}>${ssrInterpolate(log.validated ? "Batal Validasi" : "Validasi")}</button></div></article>`);
            });
            _push2(`<!--]--></div>`);
            if (!filteredLogs.value.length) {
              _push2(`<div class="text-center text-muted py-4" data-v-2a1d94ff${_scopeId}> Tidak ada logbook yang sesuai dengan filter. </div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "container-fluid operating-panel px-2 px-sm-3 px-lg-4 py-3 py-md-4" }, [
                __props.notif ? (openBlock(), createBlock(_sfc_main$1, {
                  key: 0,
                  notif: __props.notif
                }, null, 8, ["notif"])) : createCommentVNode("", true),
                createVNode("div", { class: "row g-4" }, [
                  createVNode("div", { class: "col-12" }, [
                    createVNode("div", { class: "row g-3 mb-3" }, [
                      createVNode("div", { class: "col-4" }, [
                        createVNode("div", { class: "card border-0 shadow-sm h-full" }, [
                          createVNode("div", { class: "card-body p-2 p-md-3" }, [
                            createVNode("div", { class: "text-muted small" }, "Total Logbook"),
                            createVNode("div", { class: "fs-3 font-bold" }, toDisplayString(totalLogs.value), 1)
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "col-4" }, [
                        createVNode("div", { class: "card border-0 shadow-sm h-full" }, [
                          createVNode("div", { class: "card-body p-2 p-md-3" }, [
                            createVNode("div", { class: "text-muted small" }, "Sudah Valid"),
                            createVNode("div", { class: "fs-3 font-bold" }, toDisplayString(validatedLogs.value), 1)
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "col-4" }, [
                        createVNode("div", { class: "card border-0 shadow-sm h-full" }, [
                          createVNode("div", { class: "card-body p-2 p-md-3" }, [
                            createVNode("div", { class: "text-muted small" }, "Menunggu Validasi"),
                            createVNode("div", { class: "fs-3 font-bold" }, toDisplayString(pendingLogs.value), 1)
                          ])
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "card border-0 shadow-sm" }, [
                      createVNode("div", { class: "card-body" }, [
                        createVNode("h4", { class: "mb-1" }, "Operating Panel"),
                        createVNode("p", { class: "text-muted mb-0" }, "Pantau semua logbook staff dan validasi logbook yang masuk.")
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "col-12 col-xl-4" }, [
                    createVNode("div", { class: "card border-0 shadow-sm h-full" }, [
                      createVNode("div", { class: "card-header bg-transparent border-0 pt-4 pb-0" }, [
                        createVNode("h5", { class: "mb-0" }, "Ringkasan Staff")
                      ]),
                      createVNode("div", { class: "card-body" }, [
                        (openBlock(true), createBlock(Fragment, null, renderList(__props.staffSummary, (staff) => {
                          return openBlock(), createBlock("div", {
                            key: staff.id,
                            class: "flex justify-between py-2 border-b"
                          }, [
                            createVNode("div", null, [
                              createVNode("div", { class: "font-semibold" }, toDisplayString(staff.name), 1),
                              createVNode("div", { class: "text-muted small" }, "Role " + toDisplayString(staff.roles_id), 1)
                            ]),
                            createVNode("span", { class: "badge bg-primary" }, toDisplayString(staff.logbooks_count), 1)
                          ]);
                        }), 128)),
                        !__props.staffSummary.length ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-muted"
                        }, "Belum ada logbook yang diupload.")) : createCommentVNode("", true)
                      ])
                    ])
                  ]),
                  createVNode("div", { class: "col-12 col-xl-8" }, [
                    createVNode("div", { class: "card border-0 shadow-sm" }, [
                      createVNode("div", { class: "card-header bg-transparent border-0 pt-4 pb-0" }, [
                        createVNode("h5", { class: "mb-0" }, "Semua Logbook")
                      ]),
                      createVNode("div", { class: "card-body" }, [
                        createVNode("div", { class: "row g-2 mb-3" }, [
                          createVNode("div", { class: "col-md-5" }, [
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => logSearch.value = $event,
                              type: "search",
                              class: "form-control",
                              placeholder: "Cari staff, program, atau judul"
                            }, null, 8, ["onUpdate:modelValue"]), [
                              [vModelText, logSearch.value]
                            ])
                          ]),
                          createVNode("div", { class: "col-md-4" }, [
                            withDirectives(createVNode("select", {
                              "onUpdate:modelValue": ($event) => validationFilter.value = $event,
                              class: "form-select"
                            }, [
                              createVNode("option", { value: "all" }, "Semua status"),
                              createVNode("option", { value: "pending" }, "Menunggu validasi"),
                              createVNode("option", { value: "validated" }, "Sudah valid")
                            ], 8, ["onUpdate:modelValue"]), [
                              [vModelSelect, validationFilter.value]
                            ])
                          ]),
                          createVNode("div", { class: "col-md-3 text-md-end" }, [
                            createVNode("button", {
                              class: "btn btn-outline-secondary w-full",
                              onClick: ($event) => {
                                logSearch.value = "";
                                validationFilter.value = "all";
                              }
                            }, "Reset Filter", 8, ["onClick"])
                          ])
                        ]),
                        createVNode("div", { class: "table-responsive hidden md:block" }, [
                          createVNode("table", { class: "table align-middle mb-0" }, [
                            createVNode("thead", null, [
                              createVNode("tr", null, [
                                createVNode("th", null, "Staff"),
                                createVNode("th", null, "Program"),
                                createVNode("th", null, "Judul"),
                                createVNode("th", null, "Tanggal"),
                                createVNode("th", null, "Status"),
                                createVNode("th")
                              ])
                            ]),
                            createVNode("tbody", null, [
                              (openBlock(true), createBlock(Fragment, null, renderList(filteredLogs.value, (log) => {
                                var _a, _b;
                                return openBlock(), createBlock("tr", {
                                  key: log.id
                                }, [
                                  createVNode("td", null, toDisplayString(((_a = log.employee) == null ? void 0 : _a.name) ?? "-"), 1),
                                  createVNode("td", null, toDisplayString(((_b = log.program) == null ? void 0 : _b.name) ?? "-"), 1),
                                  createVNode("td", { class: "logbook-title-cell" }, toDisplayString(log.title), 1),
                                  createVNode("td", { class: "whitespace-nowrap" }, toDisplayString(unref(formatDateOnly)(log.date_time)) + " " + toDisplayString(unref(formatTime)(log.date_time)), 1),
                                  createVNode("td", null, [
                                    createVNode("span", {
                                      class: ["badge", log.validated ? "bg-success" : "bg-warning text-dark"]
                                    }, toDisplayString(log.validated ? "Valid" : "Menunggu"), 3)
                                  ]),
                                  createVNode("td", { class: "text-right" }, [
                                    createVNode("button", {
                                      class: "btn btn-outline-primary btn-sm whitespace-nowrap",
                                      onClick: ($event) => toggleValidation(log.id)
                                    }, toDisplayString(log.validated ? "Batal Validasi" : "Validasi"), 9, ["onClick"])
                                  ])
                                ]);
                              }), 128))
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "md:hidden logbook-mobile-list" }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(filteredLogs.value, (log) => {
                            var _a, _b;
                            return openBlock(), createBlock("article", {
                              key: `mobile-${log.id}`,
                              class: "logbook-mobile-card"
                            }, [
                              createVNode("div", { class: "flex items-start gap-2" }, [
                                createVNode("div", { class: "min-w-0 grow" }, [
                                  createVNode("div", { class: "font-semibold text-dark break-words" }, toDisplayString(((_a = log.employee) == null ? void 0 : _a.name) ?? "-"), 1),
                                  createVNode("div", { class: "small text-primary break-words" }, toDisplayString(((_b = log.program) == null ? void 0 : _b.name) ?? "-"), 1)
                                ]),
                                createVNode("span", {
                                  class: ["badge shrink-0", log.validated ? "bg-success" : "bg-warning text-dark"]
                                }, toDisplayString(log.validated ? "Valid" : "Menunggu"), 3)
                              ]),
                              createVNode("p", { class: "logbook-mobile-title mb-2 mt-2" }, toDisplayString(log.title), 1),
                              createVNode("div", { class: "flex flex-col flex-sm-row align-items-sm-center gap-2" }, [
                                createVNode("small", { class: "text-muted me-sm-auto" }, [
                                  createVNode("i", { class: "bi bi-calendar3 me-1" }),
                                  createTextVNode(" " + toDisplayString(unref(formatDateOnly)(log.date_time)) + " " + toDisplayString(unref(formatTime)(log.date_time)), 1)
                                ]),
                                createVNode("button", {
                                  class: "btn btn-outline-primary btn-sm",
                                  onClick: ($event) => toggleValidation(log.id)
                                }, toDisplayString(log.validated ? "Batal Validasi" : "Validasi"), 9, ["onClick"])
                              ])
                            ]);
                          }), 128))
                        ]),
                        !filteredLogs.value.length ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "text-center text-muted py-4"
                        }, " Tidak ada logbook yang sesuai dengan filter. ")) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Staff/SEEO/OperatingPanel.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const OperatingPanel = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2a1d94ff"]]);
export {
  OperatingPanel as default
};
//# sourceMappingURL=OperatingPanel-CW_T64OM.js.map
