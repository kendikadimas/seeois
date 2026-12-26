/**
 * Zero-dependency, SSR-safe ES2022 UI runtime replacing bootstrap.bundle.min.js.
 * Provides Modal, Offcanvas, Carousel, and delegated toggles (dropdown, pill/tab,
 * collapse, modal, offcanvas) so existing templates and programmatic refs work
 * cleanly on a 100% Tailwind CSS v4 stack.
 */

const instanceMap = {
    modal: new WeakMap(),
    offcanvas: new WeakMap(),
    carousel: new WeakMap(),
};

function resolveElement(target) {
    if (typeof document === 'undefined' || !target) return null;
    if (typeof target === 'string') return document.querySelector(target);
    return target instanceof Element ? target : null;
}

function dispatch(el, eventName, detail = {}) {
    el.dispatchEvent(new CustomEvent(eventName, { bubbles: true, cancelable: true, detail }));
}

function getTargetFromTrigger(trigger) {
    const selector = trigger.getAttribute('data-bs-target') || trigger.getAttribute('href');
    if (!selector || selector === '#' || !selector.startsWith('#')) return null;
    try {
        return document.querySelector(selector);
    } catch {
        return null;
    }
}

/* -------------------------------------------------------------------------- */
/* Modal                                                                      */
/* -------------------------------------------------------------------------- */
const openModals = [];

function syncModalBackdrop() {
    if (typeof document === 'undefined') return;
    let backdrop = document.querySelector('.modal-backdrop');
    if (openModals.length > 0) {
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.className = 'modal-backdrop fade show';
            backdrop.addEventListener('click', () => {
                const top = openModals[openModals.length - 1];
                if (top && top._element.getAttribute('data-bs-backdrop') !== 'static') {
                    top.hide();
                }
            });
            document.body.appendChild(backdrop);
        }
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
    } else {
        backdrop?.remove();
        if (!document.querySelector('.offcanvas.show')) {
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
        }
    }
}

export class Modal {
    constructor(element, options = {}) {
        const el = resolveElement(element);
        if (!el) return;
        const existing = instanceMap.modal.get(el);
        if (existing) return existing;

        this._element = el;
        this._options = options;
        this._isShown = el.classList.contains('show');
        this._onClickOutside = (e) => {
            if (e.target === this._element && this._element.getAttribute('data-bs-backdrop') !== 'static') {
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
        const ev = new CustomEvent('show.bs.modal', { bubbles: true, cancelable: true });
        this._element.dispatchEvent(ev);
        if (ev.defaultPrevented) return;

        this._isShown = true;
        if (!openModals.includes(this)) openModals.push(this);

        this._element.style.display = 'block';
        this._element.style.zIndex = String(1055 + openModals.length * 2);
        this._element.removeAttribute('aria-hidden');
        this._element.setAttribute('aria-modal', 'true');
        this._element.setAttribute('role', 'dialog');
        this._element.classList.add('show');
        this._element.addEventListener('click', this._onClickOutside);

        syncModalBackdrop();
        dispatch(this._element, 'shown.bs.modal');
    }

    hide() {
        if (!this._element || (!this._isShown && !this._element.classList.contains('show'))) return;
        const ev = new CustomEvent('hide.bs.modal', { bubbles: true, cancelable: true });
        this._element.dispatchEvent(ev);
        if (ev.defaultPrevented) return;

        this._isShown = false;
        const idx = openModals.indexOf(this);
        if (idx !== -1) openModals.splice(idx, 1);

        this._element.classList.remove('show');
        this._element.style.display = 'none';
        this._element.setAttribute('aria-hidden', 'true');
        this._element.removeAttribute('aria-modal');
        this._element.removeEventListener('click', this._onClickOutside);

        syncModalBackdrop();
        dispatch(this._element, 'hidden.bs.modal');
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

/* -------------------------------------------------------------------------- */
/* Offcanvas                                                                  */
/* -------------------------------------------------------------------------- */
const openOffcanvas = [];

function syncOffcanvasBackdrop() {
    if (typeof document === 'undefined') return;
    let backdrop = document.querySelector('.offcanvas-backdrop');
    if (openOffcanvas.length > 0) {
        if (!backdrop) {
            backdrop = document.createElement('div');
            backdrop.className = 'offcanvas-backdrop fade show';
            backdrop.addEventListener('click', () => {
                const top = openOffcanvas[openOffcanvas.length - 1];
                if (top) top.hide();
            });
            document.body.appendChild(backdrop);
        }
        document.body.style.overflow = 'hidden';
    } else {
        backdrop?.remove();
        if (openModals.length === 0) {
            document.body.style.overflow = '';
        }
    }
}

export class Offcanvas {
    constructor(element, options = {}) {
        const el = resolveElement(element);
        if (!el) return;
        const existing = instanceMap.offcanvas.get(el);
        if (existing) return existing;

        this._element = el;
        this._options = options;
        this._isShown = el.classList.contains('show');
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
        dispatch(this._element, 'show.bs.offcanvas');
        this._isShown = true;
        if (!openOffcanvas.includes(this)) openOffcanvas.push(this);
        this._element.classList.add('show');
        this._element.style.visibility = 'visible';
        this._element.removeAttribute('aria-hidden');
        this._element.setAttribute('aria-modal', 'true');
        syncOffcanvasBackdrop();
        dispatch(this._element, 'shown.bs.offcanvas');
    }

    hide() {
        if (!this._element || (!this._isShown && !this._element.classList.contains('show'))) return;
        dispatch(this._element, 'hide.bs.offcanvas');
        this._isShown = false;
        const idx = openOffcanvas.indexOf(this);
        if (idx !== -1) openOffcanvas.splice(idx, 1);
        this._element.classList.remove('show');
        this._element.setAttribute('aria-hidden', 'true');
        this._element.removeAttribute('aria-modal');
        syncOffcanvasBackdrop();
        dispatch(this._element, 'hidden.bs.offcanvas');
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

/* -------------------------------------------------------------------------- */
/* Carousel                                                                   */
/* -------------------------------------------------------------------------- */
export class Carousel {
    constructor(element, options = {}) {
        const el = resolveElement(element);
        if (!el) return;
        const existing = instanceMap.carousel.get(el);
        if (existing) return existing;

        this._element = el;
        this._intervalMs = Number(options.interval ?? el.getAttribute('data-bs-interval') ?? 5000);
        this._timer = null;

        this._onEnter = () => this.pause();
        this._onLeave = () => this.cycle();
        el.addEventListener('mouseenter', this._onEnter);
        el.addEventListener('mouseleave', this._onLeave);

        instanceMap.carousel.set(el, this);

        if (el.getAttribute('data-bs-ride') === 'carousel' || options.ride === 'carousel') {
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
        return Array.from(this._element?.querySelectorAll('.carousel-item') || []);
    }

    _activeIndex() {
        const items = this._items();
        const idx = items.findIndex((item) => item.classList.contains('active'));
        return idx === -1 ? 0 : idx;
    }

    to(index) {
        const items = this._items();
        if (items.length === 0) return;
        const safeIdx = ((index % items.length) + items.length) % items.length;
        items.forEach((item, i) => item.classList.toggle('active', i === safeIdx));

        const indicators = this._element.querySelectorAll('[data-bs-slide-to]');
        indicators.forEach((ind) => {
            const targetIdx = Number(ind.getAttribute('data-bs-slide-to'));
            ind.classList.toggle('active', targetIdx === safeIdx);
            ind.setAttribute('aria-current', targetIdx === safeIdx ? 'true' : 'false');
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
            this._element.removeEventListener('mouseenter', this._onEnter);
            this._element.removeEventListener('mouseleave', this._onLeave);
            instanceMap.carousel.delete(this._element);
        }
        this._element = null;
    }
}

/* -------------------------------------------------------------------------- */
/* Delegated Event Listeners (zero global Bootstrap pollution)                */
/* -------------------------------------------------------------------------- */
function closeAllDropdowns(exceptMenu = null) {
    document.querySelectorAll('.dropdown-menu.show').forEach((menu) => {
        if (menu !== exceptMenu) {
            menu.classList.remove('show');
            const toggle = menu.parentElement?.querySelector('[data-bs-toggle="dropdown"]');
            toggle?.setAttribute('aria-expanded', 'false');
        }
    });
}

let initialized = false;

export function initUiRuntime() {
    if (initialized || typeof document === 'undefined') return;
    initialized = true;

    // Auto-start carousels marked data-bs-ride="carousel"
    document.querySelectorAll('[data-bs-ride="carousel"]').forEach((el) => {
        Carousel.getOrCreateInstance(el);
    });

    document.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;

        // 1. Dismiss triggers
        const dismissModalBtn = target.closest('[data-bs-dismiss="modal"]');
        if (dismissModalBtn) {
            const modalEl = dismissModalBtn.closest('.modal');
            if (modalEl) Modal.getOrCreateInstance(modalEl)?.hide();
            return;
        }

        const dismissOffcanvasBtn = target.closest('[data-bs-dismiss="offcanvas"]');
        if (dismissOffcanvasBtn) {
            const ocEl = dismissOffcanvasBtn.closest('.offcanvas');
            if (ocEl) Offcanvas.getOrCreateInstance(ocEl)?.hide();
            return;
        }

        const dismissAlertBtn = target.closest('[data-bs-dismiss="alert"]');
        if (dismissAlertBtn) {
            dismissAlertBtn.closest('.alert')?.remove();
            return;
        }

        // 2. Toggle triggers
        const trigger = target.closest('[data-bs-toggle]');
        if (trigger) {
            const mode = trigger.getAttribute('data-bs-toggle');

            if (mode === 'modal') {
                const modalEl = getTargetFromTrigger(trigger);
                if (modalEl) {
                    event.preventDefault();
                    Modal.getOrCreateInstance(modalEl)?.show();
                }
                return;
            }

            if (mode === 'offcanvas') {
                const ocEl = getTargetFromTrigger(trigger);
                if (ocEl) {
                    event.preventDefault();
                    Offcanvas.getOrCreateInstance(ocEl)?.toggle();
                }
                return;
            }

            if (mode === 'dropdown') {
                event.preventDefault();
                event.stopPropagation();
                const container = trigger.closest('.dropdown, .btn-group, .dropup, .dropend, .dropstart') || trigger.parentElement;
                const menu = container?.querySelector('.dropdown-menu');
                if (menu) {
                    const willOpen = !menu.classList.contains('show');
                    closeAllDropdowns(menu);
                    menu.classList.toggle('show', willOpen);
                    trigger.setAttribute('aria-expanded', String(willOpen));
                }
                return;
            }

            if (mode === 'collapse') {
                const collapseEl = getTargetFromTrigger(trigger);
                if (collapseEl) {
                    event.preventDefault();
                    const isOpen = collapseEl.classList.toggle('show');
                    trigger.setAttribute('aria-expanded', String(isOpen));
                    trigger.classList.toggle('collapsed', !isOpen);
                }
                return;
            }

            if (mode === 'pill' || mode === 'tab') {
                const paneEl = getTargetFromTrigger(trigger);
                if (paneEl) {
                    event.preventDefault();
                    const tabList = trigger.closest('[role="tablist"], .nav');
                    if (tabList) {
                        tabList.querySelectorAll('.nav-link, [role="tab"]').forEach((btn) => {
                            btn.classList.remove('active');
                            btn.setAttribute('aria-selected', 'false');
                        });
                    }
                    trigger.classList.add('active');
                    trigger.setAttribute('aria-selected', 'true');

                    const tabContent = paneEl.parentElement;
                    if (tabContent) {
                        tabContent.querySelectorAll(':scope > .tab-pane').forEach((pane) => {
                            pane.classList.remove('active', 'show');
                        });
                    }
                    paneEl.classList.add('active', 'show');
                    dispatch(trigger, 'shown.bs.tab');
                }
                return;
            }
        }

        // 3. Carousel controls
        const slideBtn = target.closest('[data-bs-slide]');
        if (slideBtn) {
            const carouselEl = getTargetFromTrigger(slideBtn) || slideBtn.closest('.carousel');
            if (carouselEl) {
                event.preventDefault();
                const carousel = Carousel.getOrCreateInstance(carouselEl);
                const dir = slideBtn.getAttribute('data-bs-slide');
                if (dir === 'next') carousel?.next();
                else if (dir === 'prev') carousel?.prev();
            }
            return;
        }

        const slideToBtn = target.closest('[data-bs-slide-to]');
        if (slideToBtn) {
            const carouselEl = getTargetFromTrigger(slideToBtn) || slideToBtn.closest('.carousel');
            if (carouselEl) {
                event.preventDefault();
                Carousel.getOrCreateInstance(carouselEl)?.to(Number(slideToBtn.getAttribute('data-bs-slide-to')));
            }
            return;
        }

        // 4. Close dropdowns on outside click
        if (!target.closest('.dropdown-menu')) {
            closeAllDropdowns();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        closeAllDropdowns();
        if (openModals.length > 0) {
            const top = openModals[openModals.length - 1];
            if (top._element.getAttribute('data-bs-keyboard') !== 'false') {
                top.hide();
            }
        } else if (openOffcanvas.length > 0) {
            openOffcanvas[openOffcanvas.length - 1].hide();
        }
    });

    // Clean up open backdrops on Inertia client-side navigation
    document.addEventListener('inertia:before', () => {
        closeAllDropdowns();
        [...openModals].forEach((m) => m.hide());
        [...openOffcanvas].forEach((o) => o.hide());
    });
}
