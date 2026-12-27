import { computed, ref, watch, withCtx, unref, createVNode, toDisplayString, createTextVNode, withDirectives, vModelText, openBlock, createBlock, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderList, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { _ as _sfc_main$3 } from "./Notif-Zffab37M.js";
import { P as PublicLayout } from "./PublicLayout-Bi60Lpw_.js";
import { _ as _sfc_main$1 } from "./ModalConfirmation-C-BCrKa5.js";
import { _ as _sfc_main$2 } from "./ModalAlertNotification-Cx1pOy9y.js";
import { b as formatDateSimple, f as formatIDR, a as formatDate } from "./utils-B0zwIaWM.js";
import { usePage, useForm, Head, Link } from "@inertiajs/vue3";
import "vue-toastification";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "../app2.js";
import "axios";
import "date-fns";
const blaterianLogo = "/images/assets/blaterian.png";
const _sfc_main = {
  __name: "Shop",
  __ssrInlineRender: true,
  props: {
    notif: Object,
    stand_list: {
      type: Array,
      default: () => []
    },
    customer_voucher: {
      type: Array,
      default: () => []
    },
    customer_points: {
      type: Number,
      default: 0
    },
    active_order_list: {
      type: Array,
      default: () => []
    },
    finished_order_list: {
      type: Array,
      default: () => []
    }
  },
  setup(__props) {
    const props = __props;
    const page = usePage();
    const auth_user = computed(() => {
      var _a;
      return ((_a = page.props.auth) == null ? void 0 : _a.user) || null;
    });
    const toastNotifRef = ref(null);
    const modalConfirmationRef = ref(null);
    const modalAlertNotificationRef = ref(null);
    const active_tab = ref("stands");
    const mobile_history_tab = ref("active");
    const searchQuery = ref("");
    const selectedType = ref("all");
    const hoveredStar = ref(0);
    const standTypes = [
      { value: "all", label: "Semua", icon: "bi-grid-fill" },
      { value: 0, label: "Live", icon: "bi-lightning-charge-fill" },
      { value: 1, label: "Pre-Order", icon: "bi-clock-history" },
      { value: 2, label: "Live & Pre-Order", icon: "bi-stars" }
    ];
    const standTypeMap = {
      0: { label: "Live", badge: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: "bi-lightning-charge-fill" },
      1: { label: "Pre-Order", badge: "bg-amber-100 text-amber-800 border-amber-200", icon: "bi-clock-history" },
      2: { label: "Live & Pre-Order", badge: "bg-sky-100 text-sky-700 border-sky-200", icon: "bi-stars" }
    };
    function getStandTypeMeta(type) {
      return standTypeMap[Number(type)] || {
        label: "Open",
        badge: "bg-slate-100 text-slate-700 border-slate-200",
        icon: "bi-shop"
      };
    }
    function getMenuImage(menu) {
      return (menu == null ? void 0 : menu.image) ? `/storage/images/shop/foods/menu/${menu.image}` : blaterianLogo;
    }
    function handleImgFallback(event) {
      if (!event.target.dataset.fallbackApplied) {
        event.target.dataset.fallbackApplied = "1";
        event.target.src = blaterianLogo;
      }
    }
    const filteredStands = computed(() => {
      const q = searchQuery.value.trim().toLowerCase();
      return (props.stand_list || []).filter((stand) => {
        const matchesType = selectedType.value === "all" || Number(stand.type) === Number(selectedType.value);
        if (!matchesType) return false;
        if (!q) return true;
        const standName = (stand.name || "").toLowerCase();
        const standPlace = (stand.place || "").toLowerCase();
        const hasMenuMatch = (stand.menu || []).some((m) => (m.name || "").toLowerCase().includes(q));
        return standName.includes(q) || standPlace.includes(q) || hasMenuMatch;
      });
    });
    const totalMenusCount = computed(
      () => (props.stand_list || []).reduce((acc, s) => {
        var _a;
        return acc + (((_a = s.menu) == null ? void 0 : _a.length) || 0);
      }, 0)
    );
    const form_add_feedback = useForm({
      rate: 0,
      feedback: ""
    });
    const ratingLabels = {
      1: "Kurang Memuaskan",
      2: "Cukup",
      3: "Baik",
      4: "Sangat Baik",
      5: "Luar Biasa!"
    };
    function setRating(star) {
      var _a;
      if (!auth_user.value) {
        (_a = toastNotifRef.value) == null ? void 0 : _a.showToast("warning", "Silakan login terlebih dahulu untuk memberikan ulasan.");
        return;
      }
      form_add_feedback.rate = star;
    }
    function handleAddFeedback() {
      var _a, _b;
      if (!auth_user.value) {
        (_a = modalAlertNotificationRef.value) == null ? void 0 : _a.showModal("Kami sangat menghargai masukan Anda. Silakan login terlebih dahulu untuk mengirim ulasan.");
        return;
      }
      if (!form_add_feedback.rate || form_add_feedback.rate < 1) {
        (_b = toastNotifRef.value) == null ? void 0 : _b.showToast("warning", "Pilih rating bintang (1–5) terlebih dahulu.");
        return;
      }
      form_add_feedback.post(route("customer.feedback.add"), {
        preserveScroll: true,
        onSuccess: () => {
          form_add_feedback.reset();
          hoveredStar.value = 0;
        },
        onError: (errors) => {
          var _a2;
          const values = Object.values(errors || {}).flat();
          if (values.length) {
            values.forEach((msg) => {
              var _a3;
              return (_a3 = toastNotifRef.value) == null ? void 0 : _a3.showToast("warning", msg);
            });
          } else {
            (_a2 = toastNotifRef.value) == null ? void 0 : _a2.showToast("warning", "Gagal mengirim ulasan. Periksa kembali isian Anda.");
          }
        }
      });
    }
    function formatOrderItemPrice(order) {
      var _a;
      const unit = Number(((_a = order == null ? void 0 : order.menu) == null ? void 0 : _a.price) || 0);
      const qty = Number((order == null ? void 0 : order.amount) || 0);
      return formatIDR(unit * qty);
    }
    watch(
      () => props.notif,
      (newValue) => {
        if (newValue && toastNotifRef.value) {
          toastNotifRef.value.showToast(newValue.type, newValue.message);
        }
      },
      { deep: true }
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(PublicLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Head), { title: "Blaterian Shop" }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$1, {
              ref_key: "modalConfirmationRef",
              ref: modalConfirmationRef
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$2, {
              ref_key: "modalAlertNotificationRef",
              ref: modalAlertNotificationRef
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$3, {
              ref_key: "toastNotifRef",
              ref: toastNotifRef
            }, null, _parent2, _scopeId));
            _push2(`<div class="bg-[#F4F7FB] min-h-screen pb-20"${_scopeId}><section class="max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6"${_scopeId}><div class="relative overflow-hidden rounded-3xl text-white shadow-xl" style="${ssrRenderStyle({ "background": "linear-gradient(135deg, #071e3d 0%, #004182 65%, #0a56a3 100%)" })}"${_scopeId}><div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FFD700]/15 blur-3xl pointer-events-none"${_scopeId}></div><div class="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl pointer-events-none"${_scopeId}></div><div class="relative z-10 p-6 sm:p-10 lg:p-12"${_scopeId}><div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8"${_scopeId}><div class="max-w-2xl"${_scopeId}><div class="inline-flex items-center gap-2.5 bg-white/10 border border-white/15 backdrop-blur-sm rounded-full pl-2 pr-4 py-1.5 mb-5"${_scopeId}><img${ssrRenderAttr("src", blaterianLogo)} alt="Blaterian" class="w-7 h-7 rounded-full object-cover bg-white"${_scopeId}><span class="text-[11px] font-bold uppercase tracking-widest text-[#FFD700]"${_scopeId}> Blaterian Foods &amp; Beverage </span></div><h1 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white mb-3"${_scopeId}> Pesan Jajanan Favoritmu <span class="text-[#FFD700]"${_scopeId}>Lebih Cepat</span></h1><p class="text-sm sm:text-base text-white/80 leading-relaxed mb-6 max-w-xl"${_scopeId}> Jelajahi stand aktif dari unit bisnis SEEO FT UNSOED, pilih menu favorit, kumpulkan poin, dan nikmati promo voucher eksklusif. </p><div class="relative max-w-lg"${_scopeId}><i class="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none"${_scopeId}></i><input${ssrRenderAttr("value", searchQuery.value)} type="text" class="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white text-slate-800 placeholder:text-slate-400 text-sm font-medium shadow-lg border-0 outline-none focus:ring-4 focus:ring-[#FFD700]/40 transition" placeholder="Cari nama stand, lokasi, atau menu..." aria-label="Cari stand atau menu"${_scopeId}>`);
            if (searchQuery.value) {
              _push2(`<button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 bg-transparent border-0 p-1 cursor-pointer" aria-label="Hapus pencarian"${_scopeId}><i class="bi bi-x-circle-fill text-base"${_scopeId}></i></button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div><div class="flex flex-col gap-4 lg:items-end shrink-0"${_scopeId}><div class="grid grid-cols-3 gap-3 w-full lg:w-auto"${_scopeId}><div class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center"${_scopeId}><div class="text-2xl font-black text-[#FFD700]"${_scopeId}>${ssrInterpolate(__props.stand_list.length)}</div><div class="text-[10px] font-bold uppercase tracking-wider text-white/75"${_scopeId}>Stand Aktif</div></div><div class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center"${_scopeId}><div class="text-2xl font-black text-white"${_scopeId}>${ssrInterpolate(totalMenusCount.value)}</div><div class="text-[10px] font-bold uppercase tracking-wider text-white/75"${_scopeId}>Total Menu</div></div><div class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center"${_scopeId}><div class="text-2xl font-black text-emerald-300"${_scopeId}>${ssrInterpolate(auth_user.value ? __props.active_order_list.length : 0)}</div><div class="text-[10px] font-bold uppercase tracking-wider text-white/75"${_scopeId}>Pesanan Aktif</div></div></div><div class="inline-flex bg-[#071e3d]/60 backdrop-blur-sm border border-white/15 rounded-2xl p-1.5 w-full lg:w-auto"${_scopeId}><button type="button" class="${ssrRenderClass([active_tab.value === "stands" ? "bg-[#FFD700] text-[#071e3d] shadow-md" : "bg-transparent text-white/80 hover:text-white hover:bg-white/10", "flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all border-0 cursor-pointer"])}"${_scopeId}><i class="bi bi-shop"${_scopeId}></i><span${_scopeId}>Stand &amp; Menu</span></button>`);
            if (auth_user.value) {
              _push2(`<button type="button" class="${ssrRenderClass([active_tab.value === "orders" ? "bg-[#FFD700] text-[#071e3d] shadow-md" : "bg-transparent text-white/80 hover:text-white hover:bg-white/10", "flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all border-0 cursor-pointer"])}"${_scopeId}><i class="bi bi-bag-check-fill"${_scopeId}></i><span${_scopeId}>Pesanan Saya</span>`);
              if (__props.active_order_list.length > 0) {
                _push2(`<span class="${ssrRenderClass([active_tab.value === "orders" ? "bg-[#071e3d] text-[#FFD700]" : "bg-[#FFD700] text-[#071e3d]", "inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-black"])}"${_scopeId}>${ssrInterpolate(__props.active_order_list.length)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div></div></section><section class="max-w-7xl mx-auto px-4 sm:px-6 mt-6 sm:mt-8"${_scopeId}><div class="grid lg:grid-cols-12 gap-6 items-start"${_scopeId}><aside class="lg:col-span-4 space-y-6 order-2 lg:order-1"${_scopeId}><div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"${_scopeId}><div class="p-5 sm:p-6"${_scopeId}>`);
            if (auth_user.value) {
              _push2(`<div${_scopeId}><div class="flex items-center gap-3 pb-4 mb-4 border-b border-slate-100"${_scopeId}><img${ssrRenderAttr("src", auth_user.value.full_profile_image_url || `/storage/images/profile/${auth_user.value.profile_image || "example.png"}`)}${ssrRenderAttr("alt", auth_user.value.name)} class="w-12 h-12 rounded-2xl object-cover border border-slate-200 bg-slate-100 shrink-0"${_scopeId}><div class="min-w-0 flex-1"${_scopeId}><div class="text-xs font-semibold text-slate-500"${_scopeId}>Selamat datang,</div><div class="font-extrabold text-[#071e3d] truncate"${_scopeId}>${ssrInterpolate(auth_user.value.name)}</div></div>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("customer.profile"),
                class: "w-9 h-9 rounded-xl bg-slate-100 hover:bg-[#e6f0fa] text-slate-600 hover:text-[#004182] flex items-center justify-center transition shrink-0",
                title: "Profil Saya"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<i class="bi bi-person-gear text-base"${_scopeId2}></i>`);
                  } else {
                    return [
                      createVNode("i", { class: "bi bi-person-gear text-base" })
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div><div class="grid grid-cols-2 gap-3 mb-4"${_scopeId}><div class="rounded-2xl p-4 bg-gradient-to-br from-[#071e3d] to-[#004182] text-white"${_scopeId}><div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/75 mb-1"${_scopeId}><i class="bi bi-coin text-[#FFD700]"${_scopeId}></i><span${_scopeId}>My Points</span></div><div class="text-2xl font-black text-[#FFD700]"${_scopeId}>${ssrInterpolate(Number(__props.customer_points || 0).toLocaleString("id-ID"))}</div></div><div class="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-[#071e3d]"${_scopeId}><div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 mb-1"${_scopeId}><i class="bi bi-ticket-perforated-fill text-amber-600"${_scopeId}></i><span${_scopeId}>My Vouchers</span></div><div class="text-2xl font-black text-[#004182]"${_scopeId}>${ssrInterpolate(__props.customer_voucher.length)}</div></div></div><div class="grid grid-cols-2 gap-2.5"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("shop.promotion"),
                class: "inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs transition shadow-sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<i class="bi bi-tags-fill"${_scopeId2}></i><span${_scopeId2}>Promo &amp; Voucher</span>`);
                  } else {
                    return [
                      createVNode("i", { class: "bi bi-tags-fill" }),
                      createVNode("span", null, "Promo & Voucher")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("customer.profile"),
                class: "inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#004182] font-bold text-xs transition"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<i class="bi bi-person-circle"${_scopeId2}></i><span${_scopeId2}>Profil Saya</span>`);
                  } else {
                    return [
                      createVNode("i", { class: "bi bi-person-circle" }),
                      createVNode("span", null, "Profil Saya")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            } else {
              _push2(`<div class="text-center py-2"${_scopeId}><div class="w-14 h-14 mx-auto rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center mb-3"${_scopeId}><i class="bi bi-gift-fill text-2xl"${_scopeId}></i></div><h3 class="font-extrabold text-[#071e3d] text-base mb-1"${_scopeId}>Kumpulkan Poin &amp; Voucher</h3><p class="text-xs text-slate-500 leading-relaxed mb-5"${_scopeId}> Masuk atau buat akun untuk menyimpan riwayat pesanan, mengumpulkan poin, dan menukar voucher diskon. </p><div class="flex gap-2.5"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("login"),
                class: "flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs transition shadow-sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<i class="bi bi-box-arrow-in-right"${_scopeId2}></i><span${_scopeId2}>Login</span>`);
                  } else {
                    return [
                      createVNode("i", { class: "bi bi-box-arrow-in-right" }),
                      createVNode("span", null, "Login")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(ssrRenderComponent(unref(Link), {
                href: _ctx.route("register"),
                class: "flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs transition shadow-sm"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`<i class="bi bi-person-plus-fill"${_scopeId2}></i><span${_scopeId2}>Daftar</span>`);
                  } else {
                    return [
                      createVNode("i", { class: "bi bi-person-plus-fill" }),
                      createVNode("span", null, "Daftar")
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
              _push2(`</div></div>`);
            }
            _push2(`</div></div><div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6"${_scopeId}><div class="flex items-center gap-3 mb-4"${_scopeId}><div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0"${_scopeId}><i class="bi bi-chat-heart-fill text-lg"${_scopeId}></i></div><div${_scopeId}><h3 class="font-extrabold text-[#071e3d] text-sm mb-0"${_scopeId}>Rate &amp; Feedback</h3><p class="text-[11px] text-slate-500 mb-0"${_scopeId}>Bantu kami memberikan pelayanan terbaik</p></div></div><div class="mb-4"${_scopeId}><div class="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-2xl p-2"${_scopeId}><!--[-->`);
            ssrRenderList(5, (star) => {
              _push2(`<button type="button" class="flex-1 py-2 rounded-xl bg-transparent border-0 transition-transform hover:scale-110 cursor-pointer flex items-center justify-center"${ssrRenderAttr("aria-label", `Beri rating ${star} bintang`)}${_scopeId}><i class="${ssrRenderClass([(hoveredStar.value || unref(form_add_feedback).rate) >= star ? "bi-star-fill text-[#FFD700] drop-shadow-sm" : "bi-star text-slate-300", "bi text-2xl transition-colors"])}"${_scopeId}></i></button>`);
            });
            _push2(`<!--]--></div><div class="text-center text-xs font-bold mt-2 h-4 text-[#004182]"${_scopeId}>${ssrInterpolate(ratingLabels[hoveredStar.value || unref(form_add_feedback).rate] || "")}</div></div><div class="mb-3"${_scopeId}><label for="shop_feedback_input" class="block text-xs font-bold text-slate-600 mb-1.5"${_scopeId}> Ulasan / Saran </label><textarea id="shop_feedback_input" rows="3" maxlength="500"${ssrIncludeBooleanAttr(!auth_user.value) ? " disabled" : ""} class="w-full rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#004182] focus:ring-2 focus:ring-[#004182]/15 p-3 text-sm text-slate-700 outline-none resize-none transition disabled:opacity-60"${ssrRenderAttr("placeholder", auth_user.value ? "Tuliskan pengalaman atau saran menu Anda..." : "Login terlebih dahulu untuk menulis ulasan.")}${_scopeId}>${ssrInterpolate(unref(form_add_feedback).feedback)}</textarea><div class="text-right text-[10px] text-slate-400 mt-1"${_scopeId}>${ssrInterpolate((unref(form_add_feedback).feedback || "").length)}/500 </div></div><button type="button"${ssrIncludeBooleanAttr(unref(form_add_feedback).processing || !auth_user.value) ? " disabled" : ""} class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs transition shadow-sm border-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"${_scopeId}>`);
            if (unref(form_add_feedback).processing) {
              _push2(`<span class="spinner-border spinner-border-sm"${_scopeId}></span>`);
            } else {
              _push2(`<i class="bi bi-send-fill"${_scopeId}></i>`);
            }
            _push2(`<span${_scopeId}>Kirim Ulasan</span></button></div></aside><div class="lg:col-span-8 order-1 lg:order-2"${_scopeId}>`);
            if (active_tab.value === "stands") {
              _push2(`<div class="space-y-5"${_scopeId}><div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3"${_scopeId}><div class="flex flex-wrap items-center gap-2"${_scopeId}><!--[-->`);
              ssrRenderList(standTypes, (filter) => {
                _push2(`<button type="button" class="${ssrRenderClass([selectedType.value === filter.value ? "bg-[#004182] text-white border-[#004182] shadow-sm" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-[#e6f0fa] hover:text-[#004182] hover:border-blue-200", "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer"])}"${_scopeId}><i class="${ssrRenderClass(["bi", filter.icon])}"${_scopeId}></i><span${_scopeId}>${ssrInterpolate(filter.label)}</span></button>`);
              });
              _push2(`<!--]--></div><div class="text-xs font-bold text-slate-500"${_scopeId}> Menampilkan <span class="text-[#004182]"${_scopeId}>${ssrInterpolate(filteredStands.value.length)}</span> stand </div></div>`);
              if (filteredStands.value.length > 0) {
                _push2(`<div class="space-y-5"${_scopeId}><!--[-->`);
                ssrRenderList(filteredStands.value, (stand) => {
                  _push2(`<article class="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all overflow-hidden"${_scopeId}><div class="p-5 sm:p-6 pb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-slate-100"${_scopeId}><div class="flex items-start gap-3.5"${_scopeId}><div class="w-12 h-12 rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center shrink-0"${_scopeId}><i class="bi bi-shop-window text-xl"${_scopeId}></i></div><div${_scopeId}><div class="flex items-center flex-wrap gap-2 mb-1"${_scopeId}><h2 class="text-lg font-black text-[#071e3d] mb-0"${_scopeId}> Stand ${ssrInterpolate(stand.name)}</h2><span class="${ssrRenderClass([getStandTypeMeta(stand.type).badge, "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border"])}"${_scopeId}><i class="${ssrRenderClass(["bi", getStandTypeMeta(stand.type).icon])}"${_scopeId}></i> ${ssrInterpolate(getStandTypeMeta(stand.type).label)}</span></div><div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium"${_scopeId}>`);
                  if (stand.place) {
                    _push2(`<span class="inline-flex items-center gap-1"${_scopeId}><i class="bi bi-geo-alt-fill text-[#004182]"${_scopeId}></i> ${ssrInterpolate(stand.place)}</span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  if (stand.date) {
                    _push2(`<span class="inline-flex items-center gap-1"${_scopeId}><i class="bi bi-calendar-event text-amber-600"${_scopeId}></i> ${ssrInterpolate(unref(formatDateSimple)(stand.date))}</span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`<span class="inline-flex items-center gap-1"${_scopeId}><i class="bi bi-grid text-slate-400"${_scopeId}></i> ${ssrInterpolate((stand.menu || []).length)} menu tersedia </span></div></div></div>`);
                  _push2(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("shop.stand", stand.id),
                    class: "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-extrabold text-xs transition shadow-sm shrink-0"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) {
                        _push3(`<span${_scopeId2}>Lihat Menu &amp; Pesan</span><i class="bi bi-arrow-right"${_scopeId2}></i>`);
                      } else {
                        return [
                          createVNode("span", null, "Lihat Menu & Pesan"),
                          createVNode("i", { class: "bi bi-arrow-right" })
                        ];
                      }
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                  _push2(`</div><div class="p-5 sm:p-6 pt-4"${_scopeId}>`);
                  if (stand.menu && stand.menu.length > 0) {
                    _push2(`<div class="grid grid-cols-2 sm:grid-cols-3 gap-3"${_scopeId}><!--[-->`);
                    ssrRenderList(stand.menu.slice(0, 6), (menu) => {
                      _push2(ssrRenderComponent(unref(Link), {
                        key: menu.id,
                        href: _ctx.route("shop.stand", stand.id),
                        class: "group rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-200 hover:shadow-sm transition overflow-hidden flex flex-col"
                      }, {
                        default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                          if (_push3) {
                            _push3(`<div class="aspect-[4/3] w-full overflow-hidden bg-white"${_scopeId2}><img${ssrRenderAttr("src", getMenuImage(menu))}${ssrRenderAttr("alt", menu.name)} class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"${_scopeId2}></div><div class="p-2.5"${_scopeId2}><div class="text-xs font-bold text-[#071e3d] truncate"${_scopeId2}>${ssrInterpolate(menu.name)}</div><div class="text-xs font-extrabold text-[#004182] mt-0.5"${_scopeId2}>${ssrInterpolate(unref(formatIDR)(menu.price))}</div></div>`);
                          } else {
                            return [
                              createVNode("div", { class: "aspect-[4/3] w-full overflow-hidden bg-white" }, [
                                createVNode("img", {
                                  src: getMenuImage(menu),
                                  alt: menu.name,
                                  class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
                                  onError: handleImgFallback
                                }, null, 40, ["src", "alt"])
                              ]),
                              createVNode("div", { class: "p-2.5" }, [
                                createVNode("div", { class: "text-xs font-bold text-[#071e3d] truncate" }, toDisplayString(menu.name), 1),
                                createVNode("div", { class: "text-xs font-extrabold text-[#004182] mt-0.5" }, toDisplayString(unref(formatIDR)(menu.price)), 1)
                              ])
                            ];
                          }
                        }),
                        _: 2
                      }, _parent2, _scopeId));
                    });
                    _push2(`<!--]--></div>`);
                  } else {
                    _push2(`<div class="text-center py-6 text-xs text-slate-400"${_scopeId}> Menu belum tersedia untuk stand ini. </div>`);
                  }
                  if ((stand.menu || []).length > 6) {
                    _push2(`<div class="mt-4 text-right"${_scopeId}>`);
                    _push2(ssrRenderComponent(unref(Link), {
                      href: _ctx.route("shop.stand", stand.id),
                      class: "inline-flex items-center gap-1.5 text-xs font-bold text-[#004182] hover:text-[#002952]"
                    }, {
                      default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                        if (_push3) {
                          _push3(`<span${_scopeId2}>Lihat ${ssrInterpolate(stand.menu.length - 6)} menu lainnya</span><i class="bi bi-chevron-right"${_scopeId2}></i>`);
                        } else {
                          return [
                            createVNode("span", null, "Lihat " + toDisplayString(stand.menu.length - 6) + " menu lainnya", 1),
                            createVNode("i", { class: "bi bi-chevron-right" })
                          ];
                        }
                      }),
                      _: 2
                    }, _parent2, _scopeId));
                    _push2(`</div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div></article>`);
                });
                _push2(`<!--]--></div>`);
              } else {
                _push2(`<div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 sm:p-14 text-center"${_scopeId}><div class="w-16 h-16 mx-auto rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center mb-4"${_scopeId}><i class="bi bi-shop text-3xl"${_scopeId}></i></div><h3 class="text-lg font-extrabold text-[#071e3d] mb-1"${_scopeId}>${ssrInterpolate(searchQuery.value || selectedType.value !== "all" ? "Stand Tidak Ditemukan" : "Belum Ada Stand Aktif")}</h3><p class="text-sm text-slate-500 max-w-md mx-auto mb-5"${_scopeId}>${ssrInterpolate(searchQuery.value || selectedType.value !== "all" ? "Coba ubah kata kunci pencarian atau reset filter jenis stand." : "Kami sedang menyiapkan menu-menu terbaik untuk Anda. Silakan kembali lagi nanti!")}</p>`);
                if (searchQuery.value || selectedType.value !== "all") {
                  _push2(`<button type="button" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs border-0 cursor-pointer transition"${_scopeId}><i class="bi bi-arrow-counterclockwise"${_scopeId}></i><span${_scopeId}>Reset Filter</span></button>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
              }
              _push2(`</div>`);
            } else if (active_tab.value === "orders" && auth_user.value) {
              _push2(`<div class="space-y-5"${_scopeId}><div class="flex md:hidden bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm gap-1.5"${_scopeId}><button type="button" class="${ssrRenderClass([mobile_history_tab.value === "active" ? "bg-[#004182] text-white shadow-sm" : "bg-transparent text-slate-600", "flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold border-0 cursor-pointer transition flex items-center justify-center gap-1.5"])}"${_scopeId}><span${_scopeId}>Berjalan</span><span class="${ssrRenderClass([mobile_history_tab.value === "active" ? "bg-[#FFD700] text-[#071e3d]" : "bg-slate-200 text-slate-700", "px-1.5 py-0.5 rounded-full text-[10px]"])}"${_scopeId}>${ssrInterpolate(__props.active_order_list.length)}</span></button><button type="button" class="${ssrRenderClass([mobile_history_tab.value === "finished" ? "bg-[#004182] text-white shadow-sm" : "bg-transparent text-slate-600", "flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold border-0 cursor-pointer transition flex items-center justify-center gap-1.5"])}"${_scopeId}><span${_scopeId}>Selesai</span><span class="${ssrRenderClass([mobile_history_tab.value === "finished" ? "bg-[#FFD700] text-[#071e3d]" : "bg-slate-200 text-slate-700", "px-1.5 py-0.5 rounded-full text-[10px]"])}"${_scopeId}>${ssrInterpolate(__props.finished_order_list.length)}</span></button></div><div class="grid md:grid-cols-2 gap-5"${_scopeId}><div class="${ssrRenderClass([mobile_history_tab.value === "active" ? "block" : "hidden md:block", "bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"])}"${_scopeId}><div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><i class="bi bi-hourglass-split text-amber-600 text-base"${_scopeId}></i><h3 class="font-extrabold text-[#071e3d] text-sm mb-0"${_scopeId}>Pesanan Berjalan</h3></div><span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold"${_scopeId}>${ssrInterpolate(__props.active_order_list.length)} pesanan </span></div><div class="p-4 space-y-3 max-h-[540px] overflow-y-auto"${_scopeId}><!--[-->`);
              ssrRenderList(__props.active_order_list, (item) => {
                var _a;
                _push2(`<div class="rounded-2xl border border-slate-200 p-4 bg-white hover:border-blue-200 transition"${_scopeId}><div class="flex items-start justify-between gap-2 mb-2.5"${_scopeId}><div${_scopeId}><div class="font-bold text-sm text-[#071e3d] flex items-center gap-1.5"${_scopeId}><i class="bi bi-shop text-[#004182]"${_scopeId}></i><span${_scopeId}>${ssrInterpolate(((_a = item.stand) == null ? void 0 : _a.name) || "Stand")}</span></div><div class="text-[11px] text-slate-500 mt-0.5"${_scopeId}>${ssrInterpolate(unref(formatDate)(item.updated_at))}</div></div><span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-700 shrink-0"${_scopeId}>${ssrInterpolate(item.send_option === "delivery" ? "Delivery" : "Pick-Up")}</span></div><ul class="space-y-1.5 py-2.5 border-y border-slate-100 mb-2.5 list-none pl-0"${_scopeId}><!--[-->`);
                ssrRenderList(item.order, (order) => {
                  var _a2;
                  _push2(`<li class="flex items-center justify-between text-xs gap-2"${_scopeId}><span class="text-slate-700 truncate"${_scopeId}><strong class="text-[#004182] mr-1"${_scopeId}>${ssrInterpolate(order.amount)}x</strong> ${ssrInterpolate(((_a2 = order.menu) == null ? void 0 : _a2.name) || "Menu")}</span><span class="font-semibold text-slate-800 shrink-0"${_scopeId}>${ssrInterpolate(formatOrderItemPrice(order))}</span></li>`);
                });
                _push2(`<!--]--></ul><div class="flex items-center justify-between text-xs"${_scopeId}>`);
                if (item.discount > 0) {
                  _push2(`<span class="text-emerald-700 font-semibold"${_scopeId}> Diskon: -${ssrInterpolate(unref(formatIDR)(item.discount))}</span>`);
                } else {
                  _push2(`<span class="text-slate-400"${_scopeId}>Menunggu diproses</span>`);
                }
                _push2(`<span class="font-black text-[#004182] text-sm"${_scopeId}>${ssrInterpolate(unref(formatIDR)(item.transaction))}</span></div></div>`);
              });
              _push2(`<!--]-->`);
              if (__props.active_order_list.length === 0) {
                _push2(`<div class="text-center py-10"${_scopeId}><i class="bi bi-bag text-3xl text-slate-300 block mb-2"${_scopeId}></i><div class="font-bold text-sm text-slate-600"${_scopeId}>Tidak Ada Pesanan Aktif</div><p class="text-xs text-slate-400 mt-1 mb-4"${_scopeId}>Yuk, pesan menu favoritmu sekarang!</p><button type="button" class="px-4 py-2 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs border-0 cursor-pointer"${_scopeId}> Jelajahi Stand </button></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div><div class="${ssrRenderClass([mobile_history_tab.value === "finished" ? "block" : "hidden md:block", "bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"])}"${_scopeId}><div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70"${_scopeId}><div class="flex items-center gap-2"${_scopeId}><i class="bi bi-check-circle-fill text-emerald-600 text-base"${_scopeId}></i><h3 class="font-extrabold text-[#071e3d] text-sm mb-0"${_scopeId}>Riwayat Selesai</h3></div><span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold"${_scopeId}>${ssrInterpolate(__props.finished_order_list.length)} selesai </span></div><div class="p-4 space-y-3 max-h-[540px] overflow-y-auto"${_scopeId}><!--[-->`);
              ssrRenderList(__props.finished_order_list, (item) => {
                var _a;
                _push2(`<div class="rounded-2xl border border-slate-200 p-4 bg-white"${_scopeId}><div class="flex items-start justify-between gap-2 mb-2.5"${_scopeId}><div${_scopeId}><div class="font-bold text-sm text-[#071e3d] flex items-center gap-1.5"${_scopeId}><i class="bi bi-shop text-emerald-600"${_scopeId}></i><span${_scopeId}>${ssrInterpolate(((_a = item.stand) == null ? void 0 : _a.name) || "Stand")}</span></div><div class="text-[11px] text-slate-500 mt-0.5"${_scopeId}>${ssrInterpolate(unref(formatDate)(item.updated_at))}</div></div><span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 shrink-0"${_scopeId}>${ssrInterpolate(item.send_option === "delivery" ? "Delivery" : "Pick-Up")}</span></div><ul class="space-y-1.5 py-2.5 border-y border-slate-100 mb-2.5 list-none pl-0"${_scopeId}><!--[-->`);
                ssrRenderList(item.order, (order) => {
                  var _a2;
                  _push2(`<li class="flex items-center justify-between text-xs gap-2"${_scopeId}><span class="text-slate-700 truncate"${_scopeId}><strong class="text-emerald-700 mr-1"${_scopeId}>${ssrInterpolate(order.amount)}x</strong> ${ssrInterpolate(((_a2 = order.menu) == null ? void 0 : _a2.name) || "Menu")}</span><span class="font-semibold text-slate-800 shrink-0"${_scopeId}>${ssrInterpolate(formatOrderItemPrice(order))}</span></li>`);
                });
                _push2(`<!--]--></ul><div class="flex items-center justify-between text-xs"${_scopeId}>`);
                if (item.discount > 0) {
                  _push2(`<span class="text-emerald-700 font-semibold"${_scopeId}> Diskon: -${ssrInterpolate(unref(formatIDR)(item.discount))}</span>`);
                } else {
                  _push2(`<span class="text-emerald-600 font-semibold inline-flex items-center gap-1"${_scopeId}><i class="bi bi-check2-all"${_scopeId}></i> Selesai </span>`);
                }
                _push2(`<span class="font-black text-[#071e3d] text-sm"${_scopeId}>${ssrInterpolate(unref(formatIDR)(item.transaction))}</span></div></div>`);
              });
              _push2(`<!--]-->`);
              if (__props.finished_order_list.length === 0) {
                _push2(`<div class="text-center py-10"${_scopeId}><i class="bi bi-receipt text-3xl text-slate-300 block mb-2"${_scopeId}></i><div class="font-bold text-sm text-slate-600"${_scopeId}>Belum Ada Riwayat Transaksi</div><p class="text-xs text-slate-400 mt-1 mb-0"${_scopeId}>Pesanan yang selesai akan tampil di sini.</p></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></section></div>`);
          } else {
            return [
              createVNode(unref(Head), { title: "Blaterian Shop" }),
              createVNode(_sfc_main$1, {
                ref_key: "modalConfirmationRef",
                ref: modalConfirmationRef
              }, null, 512),
              createVNode(_sfc_main$2, {
                ref_key: "modalAlertNotificationRef",
                ref: modalAlertNotificationRef
              }, null, 512),
              createVNode(_sfc_main$3, {
                ref_key: "toastNotifRef",
                ref: toastNotifRef
              }, null, 512),
              createVNode("div", { class: "bg-[#F4F7FB] min-h-screen pb-20" }, [
                createVNode("section", { class: "max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6" }, [
                  createVNode("div", {
                    class: "relative overflow-hidden rounded-3xl text-white shadow-xl",
                    style: { "background": "linear-gradient(135deg, #071e3d 0%, #004182 65%, #0a56a3 100%)" }
                  }, [
                    createVNode("div", { class: "absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FFD700]/15 blur-3xl pointer-events-none" }),
                    createVNode("div", { class: "absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl pointer-events-none" }),
                    createVNode("div", { class: "relative z-10 p-6 sm:p-10 lg:p-12" }, [
                      createVNode("div", { class: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8" }, [
                        createVNode("div", { class: "max-w-2xl" }, [
                          createVNode("div", { class: "inline-flex items-center gap-2.5 bg-white/10 border border-white/15 backdrop-blur-sm rounded-full pl-2 pr-4 py-1.5 mb-5" }, [
                            createVNode("img", {
                              src: blaterianLogo,
                              alt: "Blaterian",
                              class: "w-7 h-7 rounded-full object-cover bg-white",
                              onError: handleImgFallback
                            }, null, 32),
                            createVNode("span", { class: "text-[11px] font-bold uppercase tracking-widest text-[#FFD700]" }, " Blaterian Foods & Beverage ")
                          ]),
                          createVNode("h1", { class: "text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white mb-3" }, [
                            createTextVNode(" Pesan Jajanan Favoritmu "),
                            createVNode("span", { class: "text-[#FFD700]" }, "Lebih Cepat")
                          ]),
                          createVNode("p", { class: "text-sm sm:text-base text-white/80 leading-relaxed mb-6 max-w-xl" }, " Jelajahi stand aktif dari unit bisnis SEEO FT UNSOED, pilih menu favorit, kumpulkan poin, dan nikmati promo voucher eksklusif. "),
                          createVNode("div", { class: "relative max-w-lg" }, [
                            createVNode("i", { class: "bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none" }),
                            withDirectives(createVNode("input", {
                              "onUpdate:modelValue": ($event) => searchQuery.value = $event,
                              type: "text",
                              class: "w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white text-slate-800 placeholder:text-slate-400 text-sm font-medium shadow-lg border-0 outline-none focus:ring-4 focus:ring-[#FFD700]/40 transition",
                              placeholder: "Cari nama stand, lokasi, atau menu...",
                              "aria-label": "Cari stand atau menu"
                            }, null, 8, ["onUpdate:modelValue"]), [
                              [vModelText, searchQuery.value]
                            ]),
                            searchQuery.value ? (openBlock(), createBlock("button", {
                              key: 0,
                              type: "button",
                              onClick: ($event) => searchQuery.value = "",
                              class: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 bg-transparent border-0 p-1 cursor-pointer",
                              "aria-label": "Hapus pencarian"
                            }, [
                              createVNode("i", { class: "bi bi-x-circle-fill text-base" })
                            ], 8, ["onClick"])) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "flex flex-col gap-4 lg:items-end shrink-0" }, [
                          createVNode("div", { class: "grid grid-cols-3 gap-3 w-full lg:w-auto" }, [
                            createVNode("div", { class: "bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center" }, [
                              createVNode("div", { class: "text-2xl font-black text-[#FFD700]" }, toDisplayString(__props.stand_list.length), 1),
                              createVNode("div", { class: "text-[10px] font-bold uppercase tracking-wider text-white/75" }, "Stand Aktif")
                            ]),
                            createVNode("div", { class: "bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center" }, [
                              createVNode("div", { class: "text-2xl font-black text-white" }, toDisplayString(totalMenusCount.value), 1),
                              createVNode("div", { class: "text-[10px] font-bold uppercase tracking-wider text-white/75" }, "Total Menu")
                            ]),
                            createVNode("div", { class: "bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center" }, [
                              createVNode("div", { class: "text-2xl font-black text-emerald-300" }, toDisplayString(auth_user.value ? __props.active_order_list.length : 0), 1),
                              createVNode("div", { class: "text-[10px] font-bold uppercase tracking-wider text-white/75" }, "Pesanan Aktif")
                            ])
                          ]),
                          createVNode("div", { class: "inline-flex bg-[#071e3d]/60 backdrop-blur-sm border border-white/15 rounded-2xl p-1.5 w-full lg:w-auto" }, [
                            createVNode("button", {
                              type: "button",
                              onClick: ($event) => active_tab.value = "stands",
                              class: ["flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all border-0 cursor-pointer", active_tab.value === "stands" ? "bg-[#FFD700] text-[#071e3d] shadow-md" : "bg-transparent text-white/80 hover:text-white hover:bg-white/10"]
                            }, [
                              createVNode("i", { class: "bi bi-shop" }),
                              createVNode("span", null, "Stand & Menu")
                            ], 10, ["onClick"]),
                            auth_user.value ? (openBlock(), createBlock("button", {
                              key: 0,
                              type: "button",
                              onClick: ($event) => active_tab.value = "orders",
                              class: ["flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all border-0 cursor-pointer", active_tab.value === "orders" ? "bg-[#FFD700] text-[#071e3d] shadow-md" : "bg-transparent text-white/80 hover:text-white hover:bg-white/10"]
                            }, [
                              createVNode("i", { class: "bi bi-bag-check-fill" }),
                              createVNode("span", null, "Pesanan Saya"),
                              __props.active_order_list.length > 0 ? (openBlock(), createBlock("span", {
                                key: 0,
                                class: ["inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-black", active_tab.value === "orders" ? "bg-[#071e3d] text-[#FFD700]" : "bg-[#FFD700] text-[#071e3d]"]
                              }, toDisplayString(__props.active_order_list.length), 3)) : createCommentVNode("", true)
                            ], 10, ["onClick"])) : createCommentVNode("", true)
                          ])
                        ])
                      ])
                    ])
                  ])
                ]),
                createVNode("section", { class: "max-w-7xl mx-auto px-4 sm:px-6 mt-6 sm:mt-8" }, [
                  createVNode("div", { class: "grid lg:grid-cols-12 gap-6 items-start" }, [
                    createVNode("aside", { class: "lg:col-span-4 space-y-6 order-2 lg:order-1" }, [
                      createVNode("div", { class: "bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden" }, [
                        createVNode("div", { class: "p-5 sm:p-6" }, [
                          auth_user.value ? (openBlock(), createBlock("div", { key: 0 }, [
                            createVNode("div", { class: "flex items-center gap-3 pb-4 mb-4 border-b border-slate-100" }, [
                              createVNode("img", {
                                src: auth_user.value.full_profile_image_url || `/storage/images/profile/${auth_user.value.profile_image || "example.png"}`,
                                alt: auth_user.value.name,
                                class: "w-12 h-12 rounded-2xl object-cover border border-slate-200 bg-slate-100 shrink-0",
                                onError: handleImgFallback
                              }, null, 40, ["src", "alt"]),
                              createVNode("div", { class: "min-w-0 flex-1" }, [
                                createVNode("div", { class: "text-xs font-semibold text-slate-500" }, "Selamat datang,"),
                                createVNode("div", { class: "font-extrabold text-[#071e3d] truncate" }, toDisplayString(auth_user.value.name), 1)
                              ]),
                              createVNode(unref(Link), {
                                href: _ctx.route("customer.profile"),
                                class: "w-9 h-9 rounded-xl bg-slate-100 hover:bg-[#e6f0fa] text-slate-600 hover:text-[#004182] flex items-center justify-center transition shrink-0",
                                title: "Profil Saya"
                              }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "bi bi-person-gear text-base" })
                                ]),
                                _: 1
                              }, 8, ["href"])
                            ]),
                            createVNode("div", { class: "grid grid-cols-2 gap-3 mb-4" }, [
                              createVNode("div", { class: "rounded-2xl p-4 bg-gradient-to-br from-[#071e3d] to-[#004182] text-white" }, [
                                createVNode("div", { class: "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/75 mb-1" }, [
                                  createVNode("i", { class: "bi bi-coin text-[#FFD700]" }),
                                  createVNode("span", null, "My Points")
                                ]),
                                createVNode("div", { class: "text-2xl font-black text-[#FFD700]" }, toDisplayString(Number(__props.customer_points || 0).toLocaleString("id-ID")), 1)
                              ]),
                              createVNode("div", { class: "rounded-2xl p-4 bg-amber-50 border border-amber-200 text-[#071e3d]" }, [
                                createVNode("div", { class: "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 mb-1" }, [
                                  createVNode("i", { class: "bi bi-ticket-perforated-fill text-amber-600" }),
                                  createVNode("span", null, "My Vouchers")
                                ]),
                                createVNode("div", { class: "text-2xl font-black text-[#004182]" }, toDisplayString(__props.customer_voucher.length), 1)
                              ])
                            ]),
                            createVNode("div", { class: "grid grid-cols-2 gap-2.5" }, [
                              createVNode(unref(Link), {
                                href: _ctx.route("shop.promotion"),
                                class: "inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs transition shadow-sm"
                              }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "bi bi-tags-fill" }),
                                  createVNode("span", null, "Promo & Voucher")
                                ]),
                                _: 1
                              }, 8, ["href"]),
                              createVNode(unref(Link), {
                                href: _ctx.route("customer.profile"),
                                class: "inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#004182] font-bold text-xs transition"
                              }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "bi bi-person-circle" }),
                                  createVNode("span", null, "Profil Saya")
                                ]),
                                _: 1
                              }, 8, ["href"])
                            ])
                          ])) : (openBlock(), createBlock("div", {
                            key: 1,
                            class: "text-center py-2"
                          }, [
                            createVNode("div", { class: "w-14 h-14 mx-auto rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center mb-3" }, [
                              createVNode("i", { class: "bi bi-gift-fill text-2xl" })
                            ]),
                            createVNode("h3", { class: "font-extrabold text-[#071e3d] text-base mb-1" }, "Kumpulkan Poin & Voucher"),
                            createVNode("p", { class: "text-xs text-slate-500 leading-relaxed mb-5" }, " Masuk atau buat akun untuk menyimpan riwayat pesanan, mengumpulkan poin, dan menukar voucher diskon. "),
                            createVNode("div", { class: "flex gap-2.5" }, [
                              createVNode(unref(Link), {
                                href: _ctx.route("login"),
                                class: "flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs transition shadow-sm"
                              }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "bi bi-box-arrow-in-right" }),
                                  createVNode("span", null, "Login")
                                ]),
                                _: 1
                              }, 8, ["href"]),
                              createVNode(unref(Link), {
                                href: _ctx.route("register"),
                                class: "flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs transition shadow-sm"
                              }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "bi bi-person-plus-fill" }),
                                  createVNode("span", null, "Daftar")
                                ]),
                                _: 1
                              }, 8, ["href"])
                            ])
                          ]))
                        ])
                      ]),
                      createVNode("div", { class: "bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6" }, [
                        createVNode("div", { class: "flex items-center gap-3 mb-4" }, [
                          createVNode("div", { class: "w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0" }, [
                            createVNode("i", { class: "bi bi-chat-heart-fill text-lg" })
                          ]),
                          createVNode("div", null, [
                            createVNode("h3", { class: "font-extrabold text-[#071e3d] text-sm mb-0" }, "Rate & Feedback"),
                            createVNode("p", { class: "text-[11px] text-slate-500 mb-0" }, "Bantu kami memberikan pelayanan terbaik")
                          ])
                        ]),
                        createVNode("div", { class: "mb-4" }, [
                          createVNode("div", { class: "flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-2xl p-2" }, [
                            (openBlock(), createBlock(Fragment, null, renderList(5, (star) => {
                              return createVNode("button", {
                                key: star,
                                type: "button",
                                onMouseenter: ($event) => hoveredStar.value = star,
                                onMouseleave: ($event) => hoveredStar.value = 0,
                                onClick: ($event) => setRating(star),
                                class: "flex-1 py-2 rounded-xl bg-transparent border-0 transition-transform hover:scale-110 cursor-pointer flex items-center justify-center",
                                "aria-label": `Beri rating ${star} bintang`
                              }, [
                                createVNode("i", {
                                  class: ["bi text-2xl transition-colors", (hoveredStar.value || unref(form_add_feedback).rate) >= star ? "bi-star-fill text-[#FFD700] drop-shadow-sm" : "bi-star text-slate-300"]
                                }, null, 2)
                              ], 40, ["onMouseenter", "onMouseleave", "onClick", "aria-label"]);
                            }), 64))
                          ]),
                          createVNode("div", { class: "text-center text-xs font-bold mt-2 h-4 text-[#004182]" }, toDisplayString(ratingLabels[hoveredStar.value || unref(form_add_feedback).rate] || ""), 1)
                        ]),
                        createVNode("div", { class: "mb-3" }, [
                          createVNode("label", {
                            for: "shop_feedback_input",
                            class: "block text-xs font-bold text-slate-600 mb-1.5"
                          }, " Ulasan / Saran "),
                          withDirectives(createVNode("textarea", {
                            id: "shop_feedback_input",
                            "onUpdate:modelValue": ($event) => unref(form_add_feedback).feedback = $event,
                            rows: "3",
                            maxlength: "500",
                            disabled: !auth_user.value,
                            class: "w-full rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#004182] focus:ring-2 focus:ring-[#004182]/15 p-3 text-sm text-slate-700 outline-none resize-none transition disabled:opacity-60",
                            placeholder: auth_user.value ? "Tuliskan pengalaman atau saran menu Anda..." : "Login terlebih dahulu untuk menulis ulasan."
                          }, null, 8, ["onUpdate:modelValue", "disabled", "placeholder"]), [
                            [vModelText, unref(form_add_feedback).feedback]
                          ]),
                          createVNode("div", { class: "text-right text-[10px] text-slate-400 mt-1" }, toDisplayString((unref(form_add_feedback).feedback || "").length) + "/500 ", 1)
                        ]),
                        createVNode("button", {
                          type: "button",
                          onClick: handleAddFeedback,
                          disabled: unref(form_add_feedback).processing || !auth_user.value,
                          class: "w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs transition shadow-sm border-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        }, [
                          unref(form_add_feedback).processing ? (openBlock(), createBlock("span", {
                            key: 0,
                            class: "spinner-border spinner-border-sm"
                          })) : (openBlock(), createBlock("i", {
                            key: 1,
                            class: "bi bi-send-fill"
                          })),
                          createVNode("span", null, "Kirim Ulasan")
                        ], 8, ["disabled"])
                      ])
                    ]),
                    createVNode("div", { class: "lg:col-span-8 order-1 lg:order-2" }, [
                      active_tab.value === "stands" ? (openBlock(), createBlock("div", {
                        key: 0,
                        class: "space-y-5"
                      }, [
                        createVNode("div", { class: "bg-white rounded-2xl border border-slate-200 shadow-sm p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3" }, [
                          createVNode("div", { class: "flex flex-wrap items-center gap-2" }, [
                            (openBlock(), createBlock(Fragment, null, renderList(standTypes, (filter) => {
                              return createVNode("button", {
                                key: String(filter.value),
                                type: "button",
                                onClick: ($event) => selectedType.value = filter.value,
                                class: ["inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer", selectedType.value === filter.value ? "bg-[#004182] text-white border-[#004182] shadow-sm" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-[#e6f0fa] hover:text-[#004182] hover:border-blue-200"]
                              }, [
                                createVNode("i", {
                                  class: ["bi", filter.icon]
                                }, null, 2),
                                createVNode("span", null, toDisplayString(filter.label), 1)
                              ], 10, ["onClick"]);
                            }), 64))
                          ]),
                          createVNode("div", { class: "text-xs font-bold text-slate-500" }, [
                            createTextVNode(" Menampilkan "),
                            createVNode("span", { class: "text-[#004182]" }, toDisplayString(filteredStands.value.length), 1),
                            createTextVNode(" stand ")
                          ])
                        ]),
                        filteredStands.value.length > 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "space-y-5"
                        }, [
                          (openBlock(true), createBlock(Fragment, null, renderList(filteredStands.value, (stand) => {
                            return openBlock(), createBlock("article", {
                              key: stand.id,
                              class: "bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all overflow-hidden"
                            }, [
                              createVNode("div", { class: "p-5 sm:p-6 pb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-slate-100" }, [
                                createVNode("div", { class: "flex items-start gap-3.5" }, [
                                  createVNode("div", { class: "w-12 h-12 rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center shrink-0" }, [
                                    createVNode("i", { class: "bi bi-shop-window text-xl" })
                                  ]),
                                  createVNode("div", null, [
                                    createVNode("div", { class: "flex items-center flex-wrap gap-2 mb-1" }, [
                                      createVNode("h2", { class: "text-lg font-black text-[#071e3d] mb-0" }, " Stand " + toDisplayString(stand.name), 1),
                                      createVNode("span", {
                                        class: ["inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border", getStandTypeMeta(stand.type).badge]
                                      }, [
                                        createVNode("i", {
                                          class: ["bi", getStandTypeMeta(stand.type).icon]
                                        }, null, 2),
                                        createTextVNode(" " + toDisplayString(getStandTypeMeta(stand.type).label), 1)
                                      ], 2)
                                    ]),
                                    createVNode("div", { class: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium" }, [
                                      stand.place ? (openBlock(), createBlock("span", {
                                        key: 0,
                                        class: "inline-flex items-center gap-1"
                                      }, [
                                        createVNode("i", { class: "bi bi-geo-alt-fill text-[#004182]" }),
                                        createTextVNode(" " + toDisplayString(stand.place), 1)
                                      ])) : createCommentVNode("", true),
                                      stand.date ? (openBlock(), createBlock("span", {
                                        key: 1,
                                        class: "inline-flex items-center gap-1"
                                      }, [
                                        createVNode("i", { class: "bi bi-calendar-event text-amber-600" }),
                                        createTextVNode(" " + toDisplayString(unref(formatDateSimple)(stand.date)), 1)
                                      ])) : createCommentVNode("", true),
                                      createVNode("span", { class: "inline-flex items-center gap-1" }, [
                                        createVNode("i", { class: "bi bi-grid text-slate-400" }),
                                        createTextVNode(" " + toDisplayString((stand.menu || []).length) + " menu tersedia ", 1)
                                      ])
                                    ])
                                  ])
                                ]),
                                createVNode(unref(Link), {
                                  href: _ctx.route("shop.stand", stand.id),
                                  class: "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-extrabold text-xs transition shadow-sm shrink-0"
                                }, {
                                  default: withCtx(() => [
                                    createVNode("span", null, "Lihat Menu & Pesan"),
                                    createVNode("i", { class: "bi bi-arrow-right" })
                                  ]),
                                  _: 1
                                }, 8, ["href"])
                              ]),
                              createVNode("div", { class: "p-5 sm:p-6 pt-4" }, [
                                stand.menu && stand.menu.length > 0 ? (openBlock(), createBlock("div", {
                                  key: 0,
                                  class: "grid grid-cols-2 sm:grid-cols-3 gap-3"
                                }, [
                                  (openBlock(true), createBlock(Fragment, null, renderList(stand.menu.slice(0, 6), (menu) => {
                                    return openBlock(), createBlock(unref(Link), {
                                      key: menu.id,
                                      href: _ctx.route("shop.stand", stand.id),
                                      class: "group rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-200 hover:shadow-sm transition overflow-hidden flex flex-col"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode("div", { class: "aspect-[4/3] w-full overflow-hidden bg-white" }, [
                                          createVNode("img", {
                                            src: getMenuImage(menu),
                                            alt: menu.name,
                                            class: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
                                            onError: handleImgFallback
                                          }, null, 40, ["src", "alt"])
                                        ]),
                                        createVNode("div", { class: "p-2.5" }, [
                                          createVNode("div", { class: "text-xs font-bold text-[#071e3d] truncate" }, toDisplayString(menu.name), 1),
                                          createVNode("div", { class: "text-xs font-extrabold text-[#004182] mt-0.5" }, toDisplayString(unref(formatIDR)(menu.price)), 1)
                                        ])
                                      ]),
                                      _: 2
                                    }, 1032, ["href"]);
                                  }), 128))
                                ])) : (openBlock(), createBlock("div", {
                                  key: 1,
                                  class: "text-center py-6 text-xs text-slate-400"
                                }, " Menu belum tersedia untuk stand ini. ")),
                                (stand.menu || []).length > 6 ? (openBlock(), createBlock("div", {
                                  key: 2,
                                  class: "mt-4 text-right"
                                }, [
                                  createVNode(unref(Link), {
                                    href: _ctx.route("shop.stand", stand.id),
                                    class: "inline-flex items-center gap-1.5 text-xs font-bold text-[#004182] hover:text-[#002952]"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("span", null, "Lihat " + toDisplayString(stand.menu.length - 6) + " menu lainnya", 1),
                                      createVNode("i", { class: "bi bi-chevron-right" })
                                    ]),
                                    _: 2
                                  }, 1032, ["href"])
                                ])) : createCommentVNode("", true)
                              ])
                            ]);
                          }), 128))
                        ])) : (openBlock(), createBlock("div", {
                          key: 1,
                          class: "bg-white rounded-3xl border border-slate-200 shadow-sm p-10 sm:p-14 text-center"
                        }, [
                          createVNode("div", { class: "w-16 h-16 mx-auto rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center mb-4" }, [
                            createVNode("i", { class: "bi bi-shop text-3xl" })
                          ]),
                          createVNode("h3", { class: "text-lg font-extrabold text-[#071e3d] mb-1" }, toDisplayString(searchQuery.value || selectedType.value !== "all" ? "Stand Tidak Ditemukan" : "Belum Ada Stand Aktif"), 1),
                          createVNode("p", { class: "text-sm text-slate-500 max-w-md mx-auto mb-5" }, toDisplayString(searchQuery.value || selectedType.value !== "all" ? "Coba ubah kata kunci pencarian atau reset filter jenis stand." : "Kami sedang menyiapkan menu-menu terbaik untuk Anda. Silakan kembali lagi nanti!"), 1),
                          searchQuery.value || selectedType.value !== "all" ? (openBlock(), createBlock("button", {
                            key: 0,
                            type: "button",
                            onClick: ($event) => {
                              searchQuery.value = "";
                              selectedType.value = "all";
                            },
                            class: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs border-0 cursor-pointer transition"
                          }, [
                            createVNode("i", { class: "bi bi-arrow-counterclockwise" }),
                            createVNode("span", null, "Reset Filter")
                          ], 8, ["onClick"])) : createCommentVNode("", true)
                        ]))
                      ])) : active_tab.value === "orders" && auth_user.value ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "space-y-5"
                      }, [
                        createVNode("div", { class: "flex md:hidden bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm gap-1.5" }, [
                          createVNode("button", {
                            type: "button",
                            onClick: ($event) => mobile_history_tab.value = "active",
                            class: ["flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold border-0 cursor-pointer transition flex items-center justify-center gap-1.5", mobile_history_tab.value === "active" ? "bg-[#004182] text-white shadow-sm" : "bg-transparent text-slate-600"]
                          }, [
                            createVNode("span", null, "Berjalan"),
                            createVNode("span", {
                              class: ["px-1.5 py-0.5 rounded-full text-[10px]", mobile_history_tab.value === "active" ? "bg-[#FFD700] text-[#071e3d]" : "bg-slate-200 text-slate-700"]
                            }, toDisplayString(__props.active_order_list.length), 3)
                          ], 10, ["onClick"]),
                          createVNode("button", {
                            type: "button",
                            onClick: ($event) => mobile_history_tab.value = "finished",
                            class: ["flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold border-0 cursor-pointer transition flex items-center justify-center gap-1.5", mobile_history_tab.value === "finished" ? "bg-[#004182] text-white shadow-sm" : "bg-transparent text-slate-600"]
                          }, [
                            createVNode("span", null, "Selesai"),
                            createVNode("span", {
                              class: ["px-1.5 py-0.5 rounded-full text-[10px]", mobile_history_tab.value === "finished" ? "bg-[#FFD700] text-[#071e3d]" : "bg-slate-200 text-slate-700"]
                            }, toDisplayString(__props.finished_order_list.length), 3)
                          ], 10, ["onClick"])
                        ]),
                        createVNode("div", { class: "grid md:grid-cols-2 gap-5" }, [
                          createVNode("div", {
                            class: ["bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden", mobile_history_tab.value === "active" ? "block" : "hidden md:block"]
                          }, [
                            createVNode("div", { class: "px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70" }, [
                              createVNode("div", { class: "flex items-center gap-2" }, [
                                createVNode("i", { class: "bi bi-hourglass-split text-amber-600 text-base" }),
                                createVNode("h3", { class: "font-extrabold text-[#071e3d] text-sm mb-0" }, "Pesanan Berjalan")
                              ]),
                              createVNode("span", { class: "px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold" }, toDisplayString(__props.active_order_list.length) + " pesanan ", 1)
                            ]),
                            createVNode("div", { class: "p-4 space-y-3 max-h-[540px] overflow-y-auto" }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(__props.active_order_list, (item) => {
                                var _a;
                                return openBlock(), createBlock("div", {
                                  key: "active-" + item.id,
                                  class: "rounded-2xl border border-slate-200 p-4 bg-white hover:border-blue-200 transition"
                                }, [
                                  createVNode("div", { class: "flex items-start justify-between gap-2 mb-2.5" }, [
                                    createVNode("div", null, [
                                      createVNode("div", { class: "font-bold text-sm text-[#071e3d] flex items-center gap-1.5" }, [
                                        createVNode("i", { class: "bi bi-shop text-[#004182]" }),
                                        createVNode("span", null, toDisplayString(((_a = item.stand) == null ? void 0 : _a.name) || "Stand"), 1)
                                      ]),
                                      createVNode("div", { class: "text-[11px] text-slate-500 mt-0.5" }, toDisplayString(unref(formatDate)(item.updated_at)), 1)
                                    ]),
                                    createVNode("span", { class: "px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-700 shrink-0" }, toDisplayString(item.send_option === "delivery" ? "Delivery" : "Pick-Up"), 1)
                                  ]),
                                  createVNode("ul", { class: "space-y-1.5 py-2.5 border-y border-slate-100 mb-2.5 list-none pl-0" }, [
                                    (openBlock(true), createBlock(Fragment, null, renderList(item.order, (order) => {
                                      var _a2;
                                      return openBlock(), createBlock("li", {
                                        key: order.id,
                                        class: "flex items-center justify-between text-xs gap-2"
                                      }, [
                                        createVNode("span", { class: "text-slate-700 truncate" }, [
                                          createVNode("strong", { class: "text-[#004182] mr-1" }, toDisplayString(order.amount) + "x", 1),
                                          createTextVNode(" " + toDisplayString(((_a2 = order.menu) == null ? void 0 : _a2.name) || "Menu"), 1)
                                        ]),
                                        createVNode("span", { class: "font-semibold text-slate-800 shrink-0" }, toDisplayString(formatOrderItemPrice(order)), 1)
                                      ]);
                                    }), 128))
                                  ]),
                                  createVNode("div", { class: "flex items-center justify-between text-xs" }, [
                                    item.discount > 0 ? (openBlock(), createBlock("span", {
                                      key: 0,
                                      class: "text-emerald-700 font-semibold"
                                    }, " Diskon: -" + toDisplayString(unref(formatIDR)(item.discount)), 1)) : (openBlock(), createBlock("span", {
                                      key: 1,
                                      class: "text-slate-400"
                                    }, "Menunggu diproses")),
                                    createVNode("span", { class: "font-black text-[#004182] text-sm" }, toDisplayString(unref(formatIDR)(item.transaction)), 1)
                                  ])
                                ]);
                              }), 128)),
                              __props.active_order_list.length === 0 ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "text-center py-10"
                              }, [
                                createVNode("i", { class: "bi bi-bag text-3xl text-slate-300 block mb-2" }),
                                createVNode("div", { class: "font-bold text-sm text-slate-600" }, "Tidak Ada Pesanan Aktif"),
                                createVNode("p", { class: "text-xs text-slate-400 mt-1 mb-4" }, "Yuk, pesan menu favoritmu sekarang!"),
                                createVNode("button", {
                                  type: "button",
                                  onClick: ($event) => active_tab.value = "stands",
                                  class: "px-4 py-2 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs border-0 cursor-pointer"
                                }, " Jelajahi Stand ", 8, ["onClick"])
                              ])) : createCommentVNode("", true)
                            ])
                          ], 2),
                          createVNode("div", {
                            class: ["bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden", mobile_history_tab.value === "finished" ? "block" : "hidden md:block"]
                          }, [
                            createVNode("div", { class: "px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70" }, [
                              createVNode("div", { class: "flex items-center gap-2" }, [
                                createVNode("i", { class: "bi bi-check-circle-fill text-emerald-600 text-base" }),
                                createVNode("h3", { class: "font-extrabold text-[#071e3d] text-sm mb-0" }, "Riwayat Selesai")
                              ]),
                              createVNode("span", { class: "px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold" }, toDisplayString(__props.finished_order_list.length) + " selesai ", 1)
                            ]),
                            createVNode("div", { class: "p-4 space-y-3 max-h-[540px] overflow-y-auto" }, [
                              (openBlock(true), createBlock(Fragment, null, renderList(__props.finished_order_list, (item) => {
                                var _a;
                                return openBlock(), createBlock("div", {
                                  key: "done-" + item.id,
                                  class: "rounded-2xl border border-slate-200 p-4 bg-white"
                                }, [
                                  createVNode("div", { class: "flex items-start justify-between gap-2 mb-2.5" }, [
                                    createVNode("div", null, [
                                      createVNode("div", { class: "font-bold text-sm text-[#071e3d] flex items-center gap-1.5" }, [
                                        createVNode("i", { class: "bi bi-shop text-emerald-600" }),
                                        createVNode("span", null, toDisplayString(((_a = item.stand) == null ? void 0 : _a.name) || "Stand"), 1)
                                      ]),
                                      createVNode("div", { class: "text-[11px] text-slate-500 mt-0.5" }, toDisplayString(unref(formatDate)(item.updated_at)), 1)
                                    ]),
                                    createVNode("span", { class: "px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 shrink-0" }, toDisplayString(item.send_option === "delivery" ? "Delivery" : "Pick-Up"), 1)
                                  ]),
                                  createVNode("ul", { class: "space-y-1.5 py-2.5 border-y border-slate-100 mb-2.5 list-none pl-0" }, [
                                    (openBlock(true), createBlock(Fragment, null, renderList(item.order, (order) => {
                                      var _a2;
                                      return openBlock(), createBlock("li", {
                                        key: order.id,
                                        class: "flex items-center justify-between text-xs gap-2"
                                      }, [
                                        createVNode("span", { class: "text-slate-700 truncate" }, [
                                          createVNode("strong", { class: "text-emerald-700 mr-1" }, toDisplayString(order.amount) + "x", 1),
                                          createTextVNode(" " + toDisplayString(((_a2 = order.menu) == null ? void 0 : _a2.name) || "Menu"), 1)
                                        ]),
                                        createVNode("span", { class: "font-semibold text-slate-800 shrink-0" }, toDisplayString(formatOrderItemPrice(order)), 1)
                                      ]);
                                    }), 128))
                                  ]),
                                  createVNode("div", { class: "flex items-center justify-between text-xs" }, [
                                    item.discount > 0 ? (openBlock(), createBlock("span", {
                                      key: 0,
                                      class: "text-emerald-700 font-semibold"
                                    }, " Diskon: -" + toDisplayString(unref(formatIDR)(item.discount)), 1)) : (openBlock(), createBlock("span", {
                                      key: 1,
                                      class: "text-emerald-600 font-semibold inline-flex items-center gap-1"
                                    }, [
                                      createVNode("i", { class: "bi bi-check2-all" }),
                                      createTextVNode(" Selesai ")
                                    ])),
                                    createVNode("span", { class: "font-black text-[#071e3d] text-sm" }, toDisplayString(unref(formatIDR)(item.transaction)), 1)
                                  ])
                                ]);
                              }), 128)),
                              __props.finished_order_list.length === 0 ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "text-center py-10"
                              }, [
                                createVNode("i", { class: "bi bi-receipt text-3xl text-slate-300 block mb-2" }),
                                createVNode("div", { class: "font-bold text-sm text-slate-600" }, "Belum Ada Riwayat Transaksi"),
                                createVNode("p", { class: "text-xs text-slate-400 mt-1 mb-0" }, "Pesanan yang selesai akan tampil di sini.")
                              ])) : createCommentVNode("", true)
                            ])
                          ], 2)
                        ])
                      ])) : createCommentVNode("", true)
                    ])
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Public/Shop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=Shop-BMTHfRXJ.js.map
