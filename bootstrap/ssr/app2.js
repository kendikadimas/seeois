import axios from "axios";
import { createApp, h } from "vue";
import { createInertiaApp } from "@inertiajs/vue3";
import Toast from "vue-toastification";
window.axios = axios;
window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";
const ziggyRoute = window.route;
window.route = function(name, params, absolute, config) {
  if (ziggyRoute && typeof ziggyRoute === "function") {
    try {
      return ziggyRoute(name, params, absolute, config);
    } catch (e) {
    }
  }
  const routes = {
    login: "/login",
    register: "/register",
    homepage: "/",
    home: "/",
    dashboard: "/seeo/dashboard",
    structure: "/structure",
    activity: "/activity",
    contact: "/contact",
    about: "/about",
    "password.request": "/forgot-password",
    "password.email": "/forgot-password",
    "password.reset": "/reset-password/{token}",
    "password.store": "/reset-password",
    "password.update": "/password",
    "logout": "/logout"
  };
  let url = routes[name] || name;
  if (params && typeof params === "object") {
    Object.keys(params).forEach((key) => {
      url = url.replace(`{${key}}`, params[key]);
    });
  }
  return url;
};
async function resolvePageComponent(path, pages) {
  for (const p of Array.isArray(path) ? path : [path]) {
    const page = pages[p];
    if (typeof page === "undefined") {
      continue;
    }
    return typeof page === "function" ? page() : page;
  }
  throw new Error(`Page not found: ${path}`);
}
const imageHelperPlugin = {
  install(app, options = {}) {
    const imageUrl = (path) => {
      const cleanPath = path.startsWith("/") ? path.slice(1) : path;
      const paths = [
        `/images/${cleanPath}`,
        `/storage/images/${cleanPath}`,
        `/storage/local/images/${cleanPath}`
      ];
      return paths[0];
    };
    app.config.globalProperties.$imageUrl = imageUrl;
    app.provide("imageUrl", imageUrl);
    app.mixin({
      methods: {
        $imageUrl(path) {
          return imageUrl(path);
        }
      }
    });
  }
};
const instanceMap = {
  modal: /* @__PURE__ */ new WeakMap(),
  offcanvas: /* @__PURE__ */ new WeakMap(),
  carousel: /* @__PURE__ */ new WeakMap()
};
function resolveElement(target) {
  if (typeof document === "undefined" || !target) return null;
  if (typeof target === "string") return document.querySelector(target);
  return target instanceof Element ? target : null;
}
function dispatch(el, eventName, detail = {}) {
  el.dispatchEvent(new CustomEvent(eventName, { bubbles: true, cancelable: true, detail }));
}
function getTargetFromTrigger(trigger) {
  const selector = trigger.getAttribute("data-bs-target") || trigger.getAttribute("href");
  if (!selector || selector === "#" || !selector.startsWith("#")) return null;
  try {
    return document.querySelector(selector);
  } catch {
    return null;
  }
}
const openModals = [];
function syncModalBackdrop() {
  if (typeof document === "undefined") return;
  let backdrop = document.querySelector(".modal-backdrop");
  if (openModals.length > 0) {
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop fade show";
      backdrop.addEventListener("click", () => {
        const top = openModals[openModals.length - 1];
        if (top && top._element.getAttribute("data-bs-backdrop") !== "static") {
          top.hide();
        }
      });
      document.body.appendChild(backdrop);
    }
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
  } else {
    backdrop == null ? void 0 : backdrop.remove();
    if (!document.querySelector(".offcanvas.show")) {
      document.body.classList.remove("modal-open");
      document.body.style.overflow = "";
    }
  }
}
class Modal {
  constructor(element, options = {}) {
    const el = resolveElement(element);
    if (!el) return;
    const existing = instanceMap.modal.get(el);
    if (existing) return existing;
    this._element = el;
    this._options = options;
    this._isShown = el.classList.contains("show");
    this._onClickOutside = (e) => {
      if (e.target === this._element && this._element.getAttribute("data-bs-backdrop") !== "static") {
        this.hide();
      }
    };
    instanceMap.modal.set(el, this);
  }
  static getInstance(element) {
    const el = resolveElement(element);
    return el ? instanceMap.modal.get(el) || null : null;
  }
  static getOrCreateInstance(element, options = {}) {
    const el = resolveElement(element);
    if (!el) return null;
    return instanceMap.modal.get(el) || new Modal(el, options);
  }
  show() {
    if (!this._element || this._isShown) return;
    const ev = new CustomEvent("show.bs.modal", { bubbles: true, cancelable: true });
    this._element.dispatchEvent(ev);
    if (ev.defaultPrevented) return;
    this._isShown = true;
    if (!openModals.includes(this)) openModals.push(this);
    this._element.style.display = "block";
    this._element.style.zIndex = String(1055 + openModals.length * 2);
    this._element.removeAttribute("aria-hidden");
    this._element.setAttribute("aria-modal", "true");
    this._element.setAttribute("role", "dialog");
    this._element.classList.add("show");
    this._element.addEventListener("click", this._onClickOutside);
    syncModalBackdrop();
    dispatch(this._element, "shown.bs.modal");
  }
  hide() {
    if (!this._element || !this._isShown && !this._element.classList.contains("show")) return;
    const ev = new CustomEvent("hide.bs.modal", { bubbles: true, cancelable: true });
    this._element.dispatchEvent(ev);
    if (ev.defaultPrevented) return;
    this._isShown = false;
    const idx = openModals.indexOf(this);
    if (idx !== -1) openModals.splice(idx, 1);
    this._element.classList.remove("show");
    this._element.style.display = "none";
    this._element.setAttribute("aria-hidden", "true");
    this._element.removeAttribute("aria-modal");
    this._element.removeEventListener("click", this._onClickOutside);
    syncModalBackdrop();
    dispatch(this._element, "hidden.bs.modal");
  }
  toggle() {
    this._isShown ? this.hide() : this.show();
  }
  dispose() {
    this.hide();
    if (this._element) instanceMap.modal.delete(this._element);
    this._element = null;
  }
}
const openOffcanvas = [];
function syncOffcanvasBackdrop() {
  if (typeof document === "undefined") return;
  let backdrop = document.querySelector(".offcanvas-backdrop");
  if (openOffcanvas.length > 0) {
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "offcanvas-backdrop fade show";
      backdrop.addEventListener("click", () => {
        const top = openOffcanvas[openOffcanvas.length - 1];
        if (top) top.hide();
      });
      document.body.appendChild(backdrop);
    }
    document.body.style.overflow = "hidden";
  } else {
    backdrop == null ? void 0 : backdrop.remove();
    if (openModals.length === 0) {
      document.body.style.overflow = "";
    }
  }
}
class Offcanvas {
  constructor(element, options = {}) {
    const el = resolveElement(element);
    if (!el) return;
    const existing = instanceMap.offcanvas.get(el);
    if (existing) return existing;
    this._element = el;
    this._options = options;
    this._isShown = el.classList.contains("show");
    instanceMap.offcanvas.set(el, this);
  }
  static getInstance(element) {
    const el = resolveElement(element);
    return el ? instanceMap.offcanvas.get(el) || null : null;
  }
  static getOrCreateInstance(element, options = {}) {
    const el = resolveElement(element);
    if (!el) return null;
    return instanceMap.offcanvas.get(el) || new Offcanvas(el, options);
  }
  show() {
    if (!this._element || this._isShown) return;
    dispatch(this._element, "show.bs.offcanvas");
    this._isShown = true;
    if (!openOffcanvas.includes(this)) openOffcanvas.push(this);
    this._element.classList.add("show");
    this._element.style.visibility = "visible";
    this._element.removeAttribute("aria-hidden");
    this._element.setAttribute("aria-modal", "true");
    syncOffcanvasBackdrop();
    dispatch(this._element, "shown.bs.offcanvas");
  }
  hide() {
    if (!this._element || !this._isShown && !this._element.classList.contains("show")) return;
    dispatch(this._element, "hide.bs.offcanvas");
    this._isShown = false;
    const idx = openOffcanvas.indexOf(this);
    if (idx !== -1) openOffcanvas.splice(idx, 1);
    this._element.classList.remove("show");
    this._element.setAttribute("aria-hidden", "true");
    this._element.removeAttribute("aria-modal");
    syncOffcanvasBackdrop();
    dispatch(this._element, "hidden.bs.offcanvas");
  }
  toggle() {
    this._isShown ? this.hide() : this.show();
  }
  dispose() {
    this.hide();
    if (this._element) instanceMap.offcanvas.delete(this._element);
    this._element = null;
  }
}
class Carousel {
  constructor(element, options = {}) {
    const el = resolveElement(element);
    if (!el) return;
    const existing = instanceMap.carousel.get(el);
    if (existing) return existing;
    this._element = el;
    this._intervalMs = Number(options.interval ?? el.getAttribute("data-bs-interval") ?? 5e3);
    this._timer = null;
    this._onEnter = () => this.pause();
    this._onLeave = () => this.cycle();
    el.addEventListener("mouseenter", this._onEnter);
    el.addEventListener("mouseleave", this._onLeave);
    instanceMap.carousel.set(el, this);
    if (el.getAttribute("data-bs-ride") === "carousel" || options.ride === "carousel") {
      this.cycle();
    }
  }
  static getInstance(element) {
    const el = resolveElement(element);
    return el ? instanceMap.carousel.get(el) || null : null;
  }
  static getOrCreateInstance(element, options = {}) {
    const el = resolveElement(element);
    if (!el) return null;
    return instanceMap.carousel.get(el) || new Carousel(el, options);
  }
  _items() {
    var _a;
    return Array.from(((_a = this._element) == null ? void 0 : _a.querySelectorAll(".carousel-item")) || []);
  }
  _activeIndex() {
    const items = this._items();
    const idx = items.findIndex((item) => item.classList.contains("active"));
    return idx === -1 ? 0 : idx;
  }
  to(index) {
    const items = this._items();
    if (items.length === 0) return;
    const safeIdx = (index % items.length + items.length) % items.length;
    items.forEach((item, i) => item.classList.toggle("active", i === safeIdx));
    const indicators = this._element.querySelectorAll("[data-bs-slide-to]");
    indicators.forEach((ind) => {
      const targetIdx = Number(ind.getAttribute("data-bs-slide-to"));
      ind.classList.toggle("active", targetIdx === safeIdx);
      ind.setAttribute("aria-current", targetIdx === safeIdx ? "true" : "false");
    });
  }
  next() {
    this.to(this._activeIndex() + 1);
  }
  prev() {
    this.to(this._activeIndex() - 1);
  }
  cycle() {
    this.pause();
    if (this._items().length <= 1 || !this._intervalMs || this._intervalMs <= 0) return;
    this._timer = window.setInterval(() => this.next(), this._intervalMs);
  }
  pause() {
    if (this._timer) {
      window.clearInterval(this._timer);
      this._timer = null;
    }
  }
  dispose() {
    this.pause();
    if (this._element) {
      this._element.removeEventListener("mouseenter", this._onEnter);
      this._element.removeEventListener("mouseleave", this._onLeave);
      instanceMap.carousel.delete(this._element);
    }
    this._element = null;
  }
}
function closeAllDropdowns(exceptMenu = null) {
  document.querySelectorAll(".dropdown-menu.show").forEach((menu) => {
    var _a;
    if (menu !== exceptMenu) {
      menu.classList.remove("show");
      const toggle = (_a = menu.parentElement) == null ? void 0 : _a.querySelector('[data-bs-toggle="dropdown"]');
      toggle == null ? void 0 : toggle.setAttribute("aria-expanded", "false");
    }
  });
}
let initialized = false;
function initUiRuntime() {
  if (initialized || typeof document === "undefined") return;
  initialized = true;
  document.querySelectorAll('[data-bs-ride="carousel"]').forEach((el) => {
    Carousel.getOrCreateInstance(el);
  });
  document.addEventListener("click", (event) => {
    var _a, _b, _c, _d, _e, _f;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const dismissModalBtn = target.closest('[data-bs-dismiss="modal"]');
    if (dismissModalBtn) {
      const modalEl = dismissModalBtn.closest(".modal");
      if (modalEl) (_a = Modal.getOrCreateInstance(modalEl)) == null ? void 0 : _a.hide();
      return;
    }
    const dismissOffcanvasBtn = target.closest('[data-bs-dismiss="offcanvas"]');
    if (dismissOffcanvasBtn) {
      const ocEl = dismissOffcanvasBtn.closest(".offcanvas");
      if (ocEl) (_b = Offcanvas.getOrCreateInstance(ocEl)) == null ? void 0 : _b.hide();
      return;
    }
    const dismissAlertBtn = target.closest('[data-bs-dismiss="alert"]');
    if (dismissAlertBtn) {
      (_c = dismissAlertBtn.closest(".alert")) == null ? void 0 : _c.remove();
      return;
    }
    const trigger = target.closest("[data-bs-toggle]");
    if (trigger) {
      const mode = trigger.getAttribute("data-bs-toggle");
      if (mode === "modal") {
        const modalEl = getTargetFromTrigger(trigger);
        if (modalEl) {
          event.preventDefault();
          (_d = Modal.getOrCreateInstance(modalEl)) == null ? void 0 : _d.show();
        }
        return;
      }
      if (mode === "offcanvas") {
        const ocEl = getTargetFromTrigger(trigger);
        if (ocEl) {
          event.preventDefault();
          (_e = Offcanvas.getOrCreateInstance(ocEl)) == null ? void 0 : _e.toggle();
        }
        return;
      }
      if (mode === "dropdown") {
        event.preventDefault();
        event.stopPropagation();
        const container = trigger.closest(".dropdown, .btn-group, .dropup, .dropend, .dropstart") || trigger.parentElement;
        const menu = container == null ? void 0 : container.querySelector(".dropdown-menu");
        if (menu) {
          const willOpen = !menu.classList.contains("show");
          closeAllDropdowns(menu);
          menu.classList.toggle("show", willOpen);
          trigger.setAttribute("aria-expanded", String(willOpen));
        }
        return;
      }
      if (mode === "collapse") {
        const collapseEl = getTargetFromTrigger(trigger);
        if (collapseEl) {
          event.preventDefault();
          const isOpen = collapseEl.classList.toggle("show");
          trigger.setAttribute("aria-expanded", String(isOpen));
          trigger.classList.toggle("collapsed", !isOpen);
        }
        return;
      }
      if (mode === "pill" || mode === "tab") {
        const paneEl = getTargetFromTrigger(trigger);
        if (paneEl) {
          event.preventDefault();
          const tabList = trigger.closest('[role="tablist"], .nav');
          if (tabList) {
            tabList.querySelectorAll('.nav-link, [role="tab"]').forEach((btn) => {
              btn.classList.remove("active");
              btn.setAttribute("aria-selected", "false");
            });
          }
          trigger.classList.add("active");
          trigger.setAttribute("aria-selected", "true");
          const tabContent = paneEl.parentElement;
          if (tabContent) {
            tabContent.querySelectorAll(":scope > .tab-pane").forEach((pane) => {
              pane.classList.remove("active", "show");
            });
          }
          paneEl.classList.add("active", "show");
          dispatch(trigger, "shown.bs.tab");
        }
        return;
      }
    }
    const slideBtn = target.closest("[data-bs-slide]");
    if (slideBtn) {
      const carouselEl = getTargetFromTrigger(slideBtn) || slideBtn.closest(".carousel");
      if (carouselEl) {
        event.preventDefault();
        const carousel = Carousel.getOrCreateInstance(carouselEl);
        const dir = slideBtn.getAttribute("data-bs-slide");
        if (dir === "next") carousel == null ? void 0 : carousel.next();
        else if (dir === "prev") carousel == null ? void 0 : carousel.prev();
      }
      return;
    }
    const slideToBtn = target.closest("[data-bs-slide-to]");
    if (slideToBtn) {
      const carouselEl = getTargetFromTrigger(slideToBtn) || slideToBtn.closest(".carousel");
      if (carouselEl) {
        event.preventDefault();
        (_f = Carousel.getOrCreateInstance(carouselEl)) == null ? void 0 : _f.to(Number(slideToBtn.getAttribute("data-bs-slide-to")));
      }
      return;
    }
    if (!target.closest(".dropdown-menu")) {
      closeAllDropdowns();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeAllDropdowns();
    if (openModals.length > 0) {
      const top = openModals[openModals.length - 1];
      if (top._element.getAttribute("data-bs-keyboard") !== "false") {
        top.hide();
      }
    } else if (openOffcanvas.length > 0) {
      openOffcanvas[openOffcanvas.length - 1].hide();
    }
  });
  document.addEventListener("inertia:before", () => {
    closeAllDropdowns();
    [...openModals].forEach((m) => m.hide());
    [...openOffcanvas].forEach((o) => o.hide());
  });
}
const appName = "SEEO Information System";
initUiRuntime();
createInertiaApp({
  title: (title) => title ? `${title} - ${appName}` : appName,
  resolve: (name) => resolvePageComponent(
    `./Pages/${name}.vue`,
    /* @__PURE__ */ Object.assign({ "./Pages/Auth/ConfirmPassword.vue": () => import("./assets/ConfirmPassword-bfWK_KBO.js"), "./Pages/Auth/ForgotPassword.vue": () => import("./assets/ForgotPassword-jvDN7JuP.js"), "./Pages/Auth/Login.vue": () => import("./assets/Login-xlWgos-s.js"), "./Pages/Auth/Register.vue": () => import("./assets/Register-kafqszzU.js"), "./Pages/Auth/RegisterGoogle.vue": () => import("./assets/RegisterGoogle-1x_BoETI.js"), "./Pages/Auth/ResetPassword.vue": () => import("./assets/ResetPassword-BCQc4kLb.js"), "./Pages/Auth/VerifyEmail.vue": () => import("./assets/VerifyEmail-HWfyKxWk.js"), "./Pages/Bingo.vue": () => import("./assets/Bingo-BID-j906.js"), "./Pages/Errors/Default.vue": () => import("./assets/Default-BLavMcHR.js"), "./Pages/Internship/Certificates/Index.vue": () => import("./assets/Index-DsKTi7A5.js"), "./Pages/Internship/Index.vue": () => import("./assets/Index-BSCIDz12.js"), "./Pages/Internship/Register.vue": () => import("./assets/Register-DpuaBn4b.js"), "./Pages/Public/About.vue": () => import("./assets/About-BWOayupn.js"), "./Pages/Public/Activity.vue": () => import("./assets/Activity-BpRzZlbF.js"), "./Pages/Public/ActivityDetail.vue": () => import("./assets/ActivityDetail-B9Ce01T3.js"), "./Pages/Public/Contact.vue": () => import("./assets/Contact-Bapu4rKy.js"), "./Pages/Public/Departments.vue": () => import("./assets/Departments-Cmr-8sqm.js"), "./Pages/Public/Events.vue": () => import("./assets/Events-DG5gc57z.js"), "./Pages/Public/Homepage.vue": () => import("./assets/Homepage-BnYN8bRZ.js"), "./Pages/Public/OurBrand.vue": () => import("./assets/OurBrand-D0kKWm2v.js"), "./Pages/Public/Profile.vue": () => import("./assets/Profile-DJbNiE0E.js"), "./Pages/Public/Promotion.vue": () => import("./assets/Promotion-BY9fGKDf.js"), "./Pages/Public/SeminarRegister.vue": () => import("./assets/SeminarRegister-4h1qepNh.js"), "./Pages/Public/Shop.vue": () => import("./assets/Shop-BMTHfRXJ.js"), "./Pages/Public/Stand.vue": () => import("./assets/Stand-Cq5OzwKD.js"), "./Pages/Public/Structure.vue": () => import("./assets/Structure-_oIPuckz.js"), "./Pages/Public/Transaction.vue": () => import("./assets/Transaction-fpPxSEdg.js"), "./Pages/Public/Welcome.vue": () => import("./assets/Welcome-CgBVmXye.js"), "./Pages/Staff/Business/FoodBalance.vue": () => import("./assets/FoodBalance-RlxqD-yp.js"), "./Pages/Staff/Business/GoodBalance.vue": () => import("./assets/GoodBalance-CEo2HBNs.js"), "./Pages/Staff/Business/GoodDetail.vue": () => import("./assets/GoodDetail-Bl9Df4XO.js"), "./Pages/Staff/Business/GoodInsight.vue": () => import("./assets/GoodInsight-BfJgYBE9.js"), "./Pages/Staff/Business/GoodProduct.vue": () => import("./assets/GoodProduct-nRP_CqwT.js"), "./Pages/Staff/Business/Insight.vue": () => import("./assets/Insight-B32tTPUw.js"), "./Pages/Staff/Business/InsightCashflow.vue": () => import("./assets/InsightCashflow-q2KFSwdM.js"), "./Pages/Staff/Business/MenuBoard.vue": () => import("./assets/MenuBoard-DRmENEr1.js"), "./Pages/Staff/Business/ProductionPanel.vue": () => import("./assets/ProductionPanel-CxcQZpjd.js"), "./Pages/Staff/Business/Stand.vue": () => import("./assets/Stand-Dbd6aSg5.js"), "./Pages/Staff/Business/StandCashier.vue": () => import("./assets/StandCashier-KAQTgYyu.js"), "./Pages/Staff/Business/StandDetail.vue": () => import("./assets/StandDetail-Dn69iGvx.js"), "./Pages/Staff/Internship/CertificatesManage.vue": () => import("./assets/CertificatesManage-GDfVkQ4R.js"), "./Pages/Staff/Marketing/Activities.vue": () => import("./assets/Activities-BZd_CafB.js"), "./Pages/Staff/Marketing/Compro.vue": () => import("./assets/Compro-DnFQMm2V.js"), "./Pages/Staff/Marketing/MarketingCms.vue": () => import("./assets/MarketingCms-B2YzSx1F.js"), "./Pages/Staff/Marketing/Structures.vue": () => import("./assets/Structures-CIFf7npm.js"), "./Pages/Staff/Profile.vue": () => import("./assets/Profile-24hf4jCP.js"), "./Pages/Staff/SEEO/Birthdays.vue": () => import("./assets/Birthdays-CnesGKlj.js"), "./Pages/Staff/SEEO/CashFlow.vue": () => import("./assets/CashFlow-DNpFQX1g.js"), "./Pages/Staff/SEEO/CeoPanel.vue": () => import("./assets/CeoPanel-CRhFBM1P.js"), "./Pages/Staff/SEEO/Dashboard.vue": () => import("./assets/Dashboard-QFbN4Yu_.js"), "./Pages/Staff/SEEO/Department.vue": () => import("./assets/Department-UghIr9Wv.js"), "./Pages/Staff/SEEO/Employee.vue": () => import("./assets/Employee-B80gF2WT.js"), "./Pages/Staff/SEEO/FinanceFeature.vue": () => import("./assets/FinanceFeature-BGqowrFC.js"), "./Pages/Staff/SEEO/FinancePanel.vue": () => import("./assets/FinancePanel-BXFpE3gb.js"), "./Pages/Staff/SEEO/IwpPanel.vue": () => import("./assets/IwpPanel-BiFhZR7U.js"), "./Pages/Staff/SEEO/OperatingPanel.vue": () => import("./assets/OperatingPanel-CW_T64OM.js"), "./Pages/Staff/SEEO/PinnedDocs.vue": () => import("./assets/PinnedDocs-CW5rsBGA.js"), "./Pages/Staff/SEEO/Program.vue": () => import("./assets/Program-Qn1AhNH_.js"), "./Pages/Staff/SEEO/SeminarRegistrations.vue": () => import("./assets/SeminarRegistrations--daCxa1r.js"), "./Pages/Staff/SEEO/SeminarRegistrationsDetail.vue": () => import("./assets/SeminarRegistrationsDetail-BJaQ9MrV.js"), "./Pages/Staff/SEEO/Structural.vue": () => import("./assets/Structural-BO-Msonu.js"), "./Pages/Staff/SEEO/SuperAdminPanel.vue": () => import("./assets/SuperAdminPanel-BNLffAyp.js"), "./Pages/Staff/Template.vue": () => import("./assets/Template-UttxOi0s.js") })
  ),
  setup({ el, App, props, plugin }) {
    const app = createApp({ render: () => h(App, props) }).use(plugin).use(Toast).use(imageHelperPlugin);
    app.config.globalProperties.route = window.route;
    app.provide("route", window.route);
    return app.mount(el);
  },
  progress: {
    delay: 100,
    color: "#004182",
    includeCSS: true,
    showSpinner: true
  }
});
export {
  Carousel as C,
  Modal as M,
  Offcanvas as O
};
//# sourceMappingURL=app2.js.map
