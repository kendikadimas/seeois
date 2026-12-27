<script setup>
import Notif from "@/Components/Notif.vue";
import PublicLayout from "@/Layouts/PublicLayout.vue";
import ModalConfirmation from "@/Components/ModalConfirmation.vue";
import ModalAlertNotification from "@/Components/ModalAlertNotification.vue";
import { formatDate, formatDateSimple, formatIDR } from "@/utils";
import { Head, Link, useForm, usePage } from "@inertiajs/vue3";
import { ref, computed, watch } from "vue";

const blaterianLogo = "/images/assets/blaterian.png";

const props = defineProps({
    notif: Object,
    stand_list: {
        type: Array,
        default: () => [],
    },
    customer_voucher: {
        type: Array,
        default: () => [],
    },
    customer_points: {
        type: Number,
        default: 0,
    },
    active_order_list: {
        type: Array,
        default: () => [],
    },
    finished_order_list: {
        type: Array,
        default: () => [],
    },
});

const page = usePage();
const auth_user = computed(() => page.props.auth?.user || null);

const toastNotifRef = ref(null);
const modalConfirmationRef = ref(null);
const modalAlertNotificationRef = ref(null);

const active_tab = ref("stands"); // 'stands' | 'orders'
const mobile_history_tab = ref("active"); // 'active' | 'finished'
const searchQuery = ref("");
const selectedType = ref("all"); // 'all' | 0 | 1 | 2
const hoveredStar = ref(0);

const standTypes = [
    { value: "all", label: "Semua", icon: "bi-grid-fill" },
    { value: 0, label: "Live", icon: "bi-lightning-charge-fill" },
    { value: 1, label: "Pre-Order", icon: "bi-clock-history" },
    { value: 2, label: "Live & Pre-Order", icon: "bi-stars" },
];

const standTypeMap = {
    0: { label: "Live", badge: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: "bi-lightning-charge-fill" },
    1: { label: "Pre-Order", badge: "bg-amber-100 text-amber-800 border-amber-200", icon: "bi-clock-history" },
    2: { label: "Live & Pre-Order", badge: "bg-sky-100 text-sky-700 border-sky-200", icon: "bi-stars" },
};

function getStandTypeMeta(type) {
    return standTypeMap[Number(type)] || {
        label: "Open",
        badge: "bg-slate-100 text-slate-700 border-slate-200",
        icon: "bi-shop",
    };
}

function getMenuImage(menu) {
    return menu?.image ? `/storage/images/shop/foods/menu/${menu.image}` : blaterianLogo;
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

const totalMenusCount = computed(() =>
    (props.stand_list || []).reduce((acc, s) => acc + (s.menu?.length || 0), 0)
);

const form_add_feedback = useForm({
    rate: 0,
    feedback: "",
});

const ratingLabels = {
    1: "Kurang Memuaskan",
    2: "Cukup",
    3: "Baik",
    4: "Sangat Baik",
    5: "Luar Biasa!",
};

function setRating(star) {
    if (!auth_user.value) {
        toastNotifRef.value?.showToast("warning", "Silakan login terlebih dahulu untuk memberikan ulasan.");
        return;
    }
    form_add_feedback.rate = star;
}

function handleAddFeedback() {
    if (!auth_user.value) {
        modalAlertNotificationRef.value?.showModal("Kami sangat menghargai masukan Anda. Silakan login terlebih dahulu untuk mengirim ulasan.");
        return;
    }
    if (!form_add_feedback.rate || form_add_feedback.rate < 1) {
        toastNotifRef.value?.showToast("warning", "Pilih rating bintang (1–5) terlebih dahulu.");
        return;
    }
    form_add_feedback.post(route("customer.feedback.add"), {
        preserveScroll: true,
        onSuccess: () => {
            form_add_feedback.reset();
            hoveredStar.value = 0;
        },
        onError: (errors) => {
            const values = Object.values(errors || {}).flat();
            if (values.length) {
                values.forEach((msg) => toastNotifRef.value?.showToast("warning", msg));
            } else {
                toastNotifRef.value?.showToast("warning", "Gagal mengirim ulasan. Periksa kembali isian Anda.");
            }
        },
    });
}

function formatOrderItemPrice(order) {
    const unit = Number(order?.menu?.price || 0);
    const qty = Number(order?.amount || 0);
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
</script>

<template>
    <PublicLayout>
        <Head title="Blaterian Shop" />
        <ModalConfirmation ref="modalConfirmationRef" />
        <ModalAlertNotification ref="modalAlertNotificationRef" />
        <Notif ref="toastNotifRef" />

        <div class="bg-[#F4F7FB] min-h-screen pb-20">
            <!-- Hero Section -->
            <section class="max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
                <div
                    class="relative overflow-hidden rounded-3xl text-white shadow-xl"
                    style="background: linear-gradient(135deg, #071e3d 0%, #004182 65%, #0a56a3 100%);"
                >
                    <!-- Decorative Glows -->
                    <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FFD700]/15 blur-3xl pointer-events-none"></div>
                    <div class="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-sky-400/15 blur-3xl pointer-events-none"></div>

                    <div class="relative z-10 p-6 sm:p-10 lg:p-12">
                        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                            <!-- Left: Brand & Copy -->
                            <div class="max-w-2xl">
                                <div class="inline-flex items-center gap-2.5 bg-white/10 border border-white/15 backdrop-blur-sm rounded-full pl-2 pr-4 py-1.5 mb-5">
                                    <img
                                        :src="blaterianLogo"
                                        alt="Blaterian"
                                        class="w-7 h-7 rounded-full object-cover bg-white"
                                        @error="handleImgFallback"
                                    />
                                    <span class="text-[11px] font-bold uppercase tracking-widest text-[#FFD700]">
                                        Blaterian Foods &amp; Beverage
                                    </span>
                                </div>

                                <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white mb-3">
                                    Pesan Jajanan Favoritmu <span class="text-[#FFD700]">Lebih Cepat</span>
                                </h1>
                                <p class="text-sm sm:text-base text-white/80 leading-relaxed mb-6 max-w-xl">
                                    Jelajahi stand aktif dari unit bisnis SEEO FT UNSOED, pilih menu favorit, kumpulkan poin, dan nikmati promo voucher eksklusif.
                                </p>

                                <!-- Real-Time Search Bar -->
                                <div class="relative max-w-lg">
                                    <i class="bi bi-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none"></i>
                                    <input
                                        v-model="searchQuery"
                                        type="text"
                                        class="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white text-slate-800 placeholder:text-slate-400 text-sm font-medium shadow-lg border-0 outline-none focus:ring-4 focus:ring-[#FFD700]/40 transition"
                                        placeholder="Cari nama stand, lokasi, atau menu..."
                                        aria-label="Cari stand atau menu"
                                    />
                                    <button
                                        v-if="searchQuery"
                                        type="button"
                                        @click="searchQuery = ''"
                                        class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 bg-transparent border-0 p-1 cursor-pointer"
                                        aria-label="Hapus pencarian"
                                    >
                                        <i class="bi bi-x-circle-fill text-base"></i>
                                    </button>
                                </div>
                            </div>

                            <!-- Right: Quick Stats & Primary Tab Switch -->
                            <div class="flex flex-col gap-4 lg:items-end shrink-0">
                                <div class="grid grid-cols-3 gap-3 w-full lg:w-auto">
                                    <div class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center">
                                        <div class="text-2xl font-black text-[#FFD700]">{{ stand_list.length }}</div>
                                        <div class="text-[10px] font-bold uppercase tracking-wider text-white/75">Stand Aktif</div>
                                    </div>
                                    <div class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center">
                                        <div class="text-2xl font-black text-white">{{ totalMenusCount }}</div>
                                        <div class="text-[10px] font-bold uppercase tracking-wider text-white/75">Total Menu</div>
                                    </div>
                                    <div class="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 text-center">
                                        <div class="text-2xl font-black text-emerald-300">{{ auth_user ? active_order_list.length : 0 }}</div>
                                        <div class="text-[10px] font-bold uppercase tracking-wider text-white/75">Pesanan Aktif</div>
                                    </div>
                                </div>

                                <!-- Tab Switch -->
                                <div class="inline-flex bg-[#071e3d]/60 backdrop-blur-sm border border-white/15 rounded-2xl p-1.5 w-full lg:w-auto">
                                    <button
                                        type="button"
                                        @click="active_tab = 'stands'"
                                        class="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all border-0 cursor-pointer"
                                        :class="active_tab === 'stands'
                                            ? 'bg-[#FFD700] text-[#071e3d] shadow-md'
                                            : 'bg-transparent text-white/80 hover:text-white hover:bg-white/10'"
                                    >
                                        <i class="bi bi-shop"></i>
                                        <span>Stand &amp; Menu</span>
                                    </button>
                                    <button
                                        v-if="auth_user"
                                        type="button"
                                        @click="active_tab = 'orders'"
                                        class="flex-1 lg:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all border-0 cursor-pointer"
                                        :class="active_tab === 'orders'
                                            ? 'bg-[#FFD700] text-[#071e3d] shadow-md'
                                            : 'bg-transparent text-white/80 hover:text-white hover:bg-white/10'"
                                    >
                                        <i class="bi bi-bag-check-fill"></i>
                                        <span>Pesanan Saya</span>
                                        <span
                                            v-if="active_order_list.length > 0"
                                            class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-black"
                                            :class="active_tab === 'orders' ? 'bg-[#071e3d] text-[#FFD700]' : 'bg-[#FFD700] text-[#071e3d]'"
                                        >
                                            {{ active_order_list.length }}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Main Content Grid -->
            <section class="max-w-7xl mx-auto px-4 sm:px-6 mt-6 sm:mt-8">
                <div class="grid lg:grid-cols-12 gap-6 items-start">
                    <!-- Left Sidebar: Loyalty & Feedback -->
                    <aside class="lg:col-span-4 space-y-6 order-2 lg:order-1">
                        <!-- Loyalty & Account Card -->
                        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                            <div class="p-5 sm:p-6">
                                <div v-if="auth_user">
                                    <div class="flex items-center gap-3 pb-4 mb-4 border-b border-slate-100">
                                        <img
                                            :src="auth_user.full_profile_image_url || `/storage/images/profile/${auth_user.profile_image || 'example.png'}`"
                                            :alt="auth_user.name"
                                            class="w-12 h-12 rounded-2xl object-cover border border-slate-200 bg-slate-100 shrink-0"
                                            @error="handleImgFallback"
                                        />
                                        <div class="min-w-0 flex-1">
                                            <div class="text-xs font-semibold text-slate-500">Selamat datang,</div>
                                            <div class="font-extrabold text-[#071e3d] truncate">{{ auth_user.name }}</div>
                                        </div>
                                        <Link
                                            :href="route('customer.profile')"
                                            class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-[#e6f0fa] text-slate-600 hover:text-[#004182] flex items-center justify-center transition shrink-0"
                                            title="Profil Saya"
                                        >
                                            <i class="bi bi-person-gear text-base"></i>
                                        </Link>
                                    </div>

                                    <div class="grid grid-cols-2 gap-3 mb-4">
                                        <div class="rounded-2xl p-4 bg-gradient-to-br from-[#071e3d] to-[#004182] text-white">
                                            <div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/75 mb-1">
                                                <i class="bi bi-coin text-[#FFD700]"></i>
                                                <span>My Points</span>
                                            </div>
                                            <div class="text-2xl font-black text-[#FFD700]">
                                                {{ Number(customer_points || 0).toLocaleString('id-ID') }}
                                            </div>
                                        </div>

                                        <div class="rounded-2xl p-4 bg-amber-50 border border-amber-200 text-[#071e3d]">
                                            <div class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 mb-1">
                                                <i class="bi bi-ticket-perforated-fill text-amber-600"></i>
                                                <span>My Vouchers</span>
                                            </div>
                                            <div class="text-2xl font-black text-[#004182]">
                                                {{ customer_voucher.length }}
                                            </div>
                                        </div>
                                    </div>

                                    <div class="grid grid-cols-2 gap-2.5">
                                        <Link
                                            :href="route('shop.promotion')"
                                            class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs transition shadow-sm"
                                        >
                                            <i class="bi bi-tags-fill"></i>
                                            <span>Promo &amp; Voucher</span>
                                        </Link>
                                        <Link
                                            :href="route('customer.profile')"
                                            class="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#004182] font-bold text-xs transition"
                                        >
                                            <i class="bi bi-person-circle"></i>
                                            <span>Profil Saya</span>
                                        </Link>
                                    </div>
                                </div>

                                <!-- Guest CTA -->
                                <div v-else class="text-center py-2">
                                    <div class="w-14 h-14 mx-auto rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center mb-3">
                                        <i class="bi bi-gift-fill text-2xl"></i>
                                    </div>
                                    <h3 class="font-extrabold text-[#071e3d] text-base mb-1">Kumpulkan Poin &amp; Voucher</h3>
                                    <p class="text-xs text-slate-500 leading-relaxed mb-5">
                                        Masuk atau buat akun untuk menyimpan riwayat pesanan, mengumpulkan poin, dan menukar voucher diskon.
                                    </p>
                                    <div class="flex gap-2.5">
                                        <Link
                                            :href="route('login')"
                                            class="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs transition shadow-sm"
                                        >
                                            <i class="bi bi-box-arrow-in-right"></i>
                                            <span>Login</span>
                                        </Link>
                                        <Link
                                            :href="route('register')"
                                            class="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs transition shadow-sm"
                                        >
                                            <i class="bi bi-person-plus-fill"></i>
                                            <span>Daftar</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Rate & Feedback Card -->
                        <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                                    <i class="bi bi-chat-heart-fill text-lg"></i>
                                </div>
                                <div>
                                    <h3 class="font-extrabold text-[#071e3d] text-sm mb-0">Rate &amp; Feedback</h3>
                                    <p class="text-[11px] text-slate-500 mb-0">Bantu kami memberikan pelayanan terbaik</p>
                                </div>
                            </div>

                            <!-- 5-Star Interactive Rating -->
                            <div class="mb-4">
                                <div class="flex items-center justify-between gap-1 bg-slate-50 border border-slate-200 rounded-2xl p-2">
                                    <button
                                        v-for="star in 5"
                                        :key="star"
                                        type="button"
                                        @mouseenter="hoveredStar = star"
                                        @mouseleave="hoveredStar = 0"
                                        @click="setRating(star)"
                                        class="flex-1 py-2 rounded-xl bg-transparent border-0 transition-transform hover:scale-110 cursor-pointer flex items-center justify-center"
                                        :aria-label="`Beri rating ${star} bintang`"
                                    >
                                        <i
                                            class="bi text-2xl transition-colors"
                                            :class="(hoveredStar || form_add_feedback.rate) >= star
                                                ? 'bi-star-fill text-[#FFD700] drop-shadow-sm'
                                                : 'bi-star text-slate-300'"
                                        ></i>
                                    </button>
                                </div>
                                <div class="text-center text-xs font-bold mt-2 h-4 text-[#004182]">
                                    {{ ratingLabels[hoveredStar || form_add_feedback.rate] || '' }}
                                </div>
                            </div>

                            <div class="mb-3">
                                <label for="shop_feedback_input" class="block text-xs font-bold text-slate-600 mb-1.5">
                                    Ulasan / Saran
                                </label>
                                <textarea
                                    id="shop_feedback_input"
                                    v-model="form_add_feedback.feedback"
                                    rows="3"
                                    maxlength="500"
                                    :disabled="!auth_user"
                                    class="w-full rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#004182] focus:ring-2 focus:ring-[#004182]/15 p-3 text-sm text-slate-700 outline-none resize-none transition disabled:opacity-60"
                                    :placeholder="auth_user ? 'Tuliskan pengalaman atau saran menu Anda...' : 'Login terlebih dahulu untuk menulis ulasan.'"
                                ></textarea>
                                <div class="text-right text-[10px] text-slate-400 mt-1">
                                    {{ (form_add_feedback.feedback || '').length }}/500
                                </div>
                            </div>

                            <button
                                type="button"
                                @click="handleAddFeedback"
                                :disabled="form_add_feedback.processing || !auth_user"
                                class="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs transition shadow-sm border-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span v-if="form_add_feedback.processing" class="spinner-border spinner-border-sm"></span>
                                <i v-else class="bi bi-send-fill"></i>
                                <span>Kirim Ulasan</span>
                            </button>
                        </div>
                    </aside>

                    <!-- Right Main Column: Stands & Orders -->
                    <div class="lg:col-span-8 order-1 lg:order-2">
                        <!-- TAB 1: STAND & MENU -->
                        <div v-if="active_tab === 'stands'" class="space-y-5">
                            <!-- Filter Bar -->
                            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
                                <div class="flex flex-wrap items-center gap-2">
                                    <button
                                        v-for="filter in standTypes"
                                        :key="String(filter.value)"
                                        type="button"
                                        @click="selectedType = filter.value"
                                        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer"
                                        :class="selectedType === filter.value
                                            ? 'bg-[#004182] text-white border-[#004182] shadow-sm'
                                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-[#e6f0fa] hover:text-[#004182] hover:border-blue-200'"
                                    >
                                        <i :class="['bi', filter.icon]"></i>
                                        <span>{{ filter.label }}</span>
                                    </button>
                                </div>
                                <div class="text-xs font-bold text-slate-500">
                                    Menampilkan <span class="text-[#004182]">{{ filteredStands.length }}</span> stand
                                </div>
                            </div>

                            <!-- Stand Cards -->
                            <div v-if="filteredStands.length > 0" class="space-y-5">
                                <article
                                    v-for="stand in filteredStands"
                                    :key="stand.id"
                                    class="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all overflow-hidden"
                                >
                                    <!-- Stand Header -->
                                    <div class="p-5 sm:p-6 pb-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-slate-100">
                                        <div class="flex items-start gap-3.5">
                                            <div class="w-12 h-12 rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center shrink-0">
                                                <i class="bi bi-shop-window text-xl"></i>
                                            </div>
                                            <div>
                                                <div class="flex items-center flex-wrap gap-2 mb-1">
                                                    <h2 class="text-lg font-black text-[#071e3d] mb-0">
                                                        Stand {{ stand.name }}
                                                    </h2>
                                                    <span
                                                        class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border"
                                                        :class="getStandTypeMeta(stand.type).badge"
                                                    >
                                                        <i :class="['bi', getStandTypeMeta(stand.type).icon]"></i>
                                                        {{ getStandTypeMeta(stand.type).label }}
                                                    </span>
                                                </div>
                                                <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                                                    <span v-if="stand.place" class="inline-flex items-center gap-1">
                                                        <i class="bi bi-geo-alt-fill text-[#004182]"></i>
                                                        {{ stand.place }}
                                                    </span>
                                                    <span v-if="stand.date" class="inline-flex items-center gap-1">
                                                        <i class="bi bi-calendar-event text-amber-600"></i>
                                                        {{ formatDateSimple(stand.date) }}
                                                    </span>
                                                    <span class="inline-flex items-center gap-1">
                                                        <i class="bi bi-grid text-slate-400"></i>
                                                        {{ (stand.menu || []).length }} menu tersedia
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <Link
                                            :href="route('shop.stand', stand.id)"
                                            class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-extrabold text-xs transition shadow-sm shrink-0"
                                        >
                                            <span>Lihat Menu &amp; Pesan</span>
                                            <i class="bi bi-arrow-right"></i>
                                        </Link>
                                    </div>

                                    <!-- Menu Preview Grid (up to 6 items) -->
                                    <div class="p-5 sm:p-6 pt-4">
                                        <div v-if="stand.menu && stand.menu.length > 0" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            <Link
                                                v-for="menu in stand.menu.slice(0, 6)"
                                                :key="menu.id"
                                                :href="route('shop.stand', stand.id)"
                                                class="group rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-200 hover:shadow-sm transition overflow-hidden flex flex-col"
                                            >
                                                <div class="aspect-[4/3] w-full overflow-hidden bg-white">
                                                    <img
                                                        :src="getMenuImage(menu)"
                                                        :alt="menu.name"
                                                        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                        @error="handleImgFallback"
                                                    />
                                                </div>
                                                <div class="p-2.5">
                                                    <div class="text-xs font-bold text-[#071e3d] truncate">
                                                        {{ menu.name }}
                                                    </div>
                                                    <div class="text-xs font-extrabold text-[#004182] mt-0.5">
                                                        {{ formatIDR(menu.price) }}
                                                    </div>
                                                </div>
                                            </Link>
                                        </div>
                                        <div v-else class="text-center py-6 text-xs text-slate-400">
                                            Menu belum tersedia untuk stand ini.
                                        </div>

                                        <div v-if="(stand.menu || []).length > 6" class="mt-4 text-right">
                                            <Link
                                                :href="route('shop.stand', stand.id)"
                                                class="inline-flex items-center gap-1.5 text-xs font-bold text-[#004182] hover:text-[#002952]"
                                            >
                                                <span>Lihat {{ stand.menu.length - 6 }} menu lainnya</span>
                                                <i class="bi bi-chevron-right"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            </div>

                            <!-- Empty State -->
                            <div v-else class="bg-white rounded-3xl border border-slate-200 shadow-sm p-10 sm:p-14 text-center">
                                <div class="w-16 h-16 mx-auto rounded-2xl bg-[#e6f0fa] text-[#004182] flex items-center justify-center mb-4">
                                    <i class="bi bi-shop text-3xl"></i>
                                </div>
                                <h3 class="text-lg font-extrabold text-[#071e3d] mb-1">
                                    {{ searchQuery || selectedType !== 'all' ? 'Stand Tidak Ditemukan' : 'Belum Ada Stand Aktif' }}
                                </h3>
                                <p class="text-sm text-slate-500 max-w-md mx-auto mb-5">
                                    {{ searchQuery || selectedType !== 'all'
                                        ? 'Coba ubah kata kunci pencarian atau reset filter jenis stand.'
                                        : 'Kami sedang menyiapkan menu-menu terbaik untuk Anda. Silakan kembali lagi nanti!' }}
                                </p>
                                <button
                                    v-if="searchQuery || selectedType !== 'all'"
                                    type="button"
                                    @click="searchQuery = ''; selectedType = 'all';"
                                    class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#004182] hover:bg-[#003162] text-white font-bold text-xs border-0 cursor-pointer transition"
                                >
                                    <i class="bi bi-arrow-counterclockwise"></i>
                                    <span>Reset Filter</span>
                                </button>
                            </div>
                        </div>

                        <!-- TAB 2: PESANAN SAYA -->
                        <div v-else-if="active_tab === 'orders' && auth_user" class="space-y-5">
                            <!-- Mobile Sub-Tab Switch -->
                            <div class="flex md:hidden bg-white rounded-2xl border border-slate-200 p-1.5 shadow-sm gap-1.5">
                                <button
                                    type="button"
                                    @click="mobile_history_tab = 'active'"
                                    class="flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold border-0 cursor-pointer transition flex items-center justify-center gap-1.5"
                                    :class="mobile_history_tab === 'active'
                                        ? 'bg-[#004182] text-white shadow-sm'
                                        : 'bg-transparent text-slate-600'"
                                >
                                    <span>Berjalan</span>
                                    <span
                                        class="px-1.5 py-0.5 rounded-full text-[10px]"
                                        :class="mobile_history_tab === 'active' ? 'bg-[#FFD700] text-[#071e3d]' : 'bg-slate-200 text-slate-700'"
                                    >
                                        {{ active_order_list.length }}
                                    </span>
                                </button>
                                <button
                                    type="button"
                                    @click="mobile_history_tab = 'finished'"
                                    class="flex-1 py-2.5 px-3 rounded-xl text-xs font-extrabold border-0 cursor-pointer transition flex items-center justify-center gap-1.5"
                                    :class="mobile_history_tab === 'finished'
                                        ? 'bg-[#004182] text-white shadow-sm'
                                        : 'bg-transparent text-slate-600'"
                                >
                                    <span>Selesai</span>
                                    <span
                                        class="px-1.5 py-0.5 rounded-full text-[10px]"
                                        :class="mobile_history_tab === 'finished' ? 'bg-[#FFD700] text-[#071e3d]' : 'bg-slate-200 text-slate-700'"
                                    >
                                        {{ finished_order_list.length }}
                                    </span>
                                </button>
                            </div>

                            <div class="grid md:grid-cols-2 gap-5">
                                <!-- Active Orders -->
                                <div
                                    class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
                                    :class="mobile_history_tab === 'active' ? 'block' : 'hidden md:block'"
                                >
                                    <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                                        <div class="flex items-center gap-2">
                                            <i class="bi bi-hourglass-split text-amber-600 text-base"></i>
                                            <h3 class="font-extrabold text-[#071e3d] text-sm mb-0">Pesanan Berjalan</h3>
                                        </div>
                                        <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                                            {{ active_order_list.length }} pesanan
                                        </span>
                                    </div>

                                    <div class="p-4 space-y-3 max-h-[540px] overflow-y-auto">
                                        <div
                                            v-for="item in active_order_list"
                                            :key="'active-' + item.id"
                                            class="rounded-2xl border border-slate-200 p-4 bg-white hover:border-blue-200 transition"
                                        >
                                            <div class="flex items-start justify-between gap-2 mb-2.5">
                                                <div>
                                                    <div class="font-bold text-sm text-[#071e3d] flex items-center gap-1.5">
                                                        <i class="bi bi-shop text-[#004182]"></i>
                                                        <span>{{ item.stand?.name || 'Stand' }}</span>
                                                    </div>
                                                    <div class="text-[11px] text-slate-500 mt-0.5">
                                                        {{ formatDate(item.updated_at) }}
                                                    </div>
                                                </div>
                                                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-700 shrink-0">
                                                    {{ item.send_option === 'delivery' ? 'Delivery' : 'Pick-Up' }}
                                                </span>
                                            </div>

                                            <ul class="space-y-1.5 py-2.5 border-y border-slate-100 mb-2.5 list-none pl-0">
                                                <li
                                                    v-for="order in item.order"
                                                    :key="order.id"
                                                    class="flex items-center justify-between text-xs gap-2"
                                                >
                                                    <span class="text-slate-700 truncate">
                                                        <strong class="text-[#004182] mr-1">{{ order.amount }}x</strong>
                                                        {{ order.menu?.name || 'Menu' }}
                                                    </span>
                                                    <span class="font-semibold text-slate-800 shrink-0">
                                                        {{ formatOrderItemPrice(order) }}
                                                    </span>
                                                </li>
                                            </ul>

                                            <div class="flex items-center justify-between text-xs">
                                                <span v-if="item.discount > 0" class="text-emerald-700 font-semibold">
                                                    Diskon: -{{ formatIDR(item.discount) }}
                                                </span>
                                                <span v-else class="text-slate-400">Menunggu diproses</span>
                                                <span class="font-black text-[#004182] text-sm">
                                                    {{ formatIDR(item.transaction) }}
                                                </span>
                                            </div>
                                        </div>

                                        <div v-if="active_order_list.length === 0" class="text-center py-10">
                                            <i class="bi bi-bag text-3xl text-slate-300 block mb-2"></i>
                                            <div class="font-bold text-sm text-slate-600">Tidak Ada Pesanan Aktif</div>
                                            <p class="text-xs text-slate-400 mt-1 mb-4">Yuk, pesan menu favoritmu sekarang!</p>
                                            <button
                                                type="button"
                                                @click="active_tab = 'stands'"
                                                class="px-4 py-2 rounded-xl bg-[#FFD700] hover:bg-[#FFC700] text-[#071e3d] font-bold text-xs border-0 cursor-pointer"
                                            >
                                                Jelajahi Stand
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <!-- Finished Orders -->
                                <div
                                    class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
                                    :class="mobile_history_tab === 'finished' ? 'block' : 'hidden md:block'"
                                >
                                    <div class="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                                        <div class="flex items-center gap-2">
                                            <i class="bi bi-check-circle-fill text-emerald-600 text-base"></i>
                                            <h3 class="font-extrabold text-[#071e3d] text-sm mb-0">Riwayat Selesai</h3>
                                        </div>
                                        <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                                            {{ finished_order_list.length }} selesai
                                        </span>
                                    </div>

                                    <div class="p-4 space-y-3 max-h-[540px] overflow-y-auto">
                                        <div
                                            v-for="item in finished_order_list"
                                            :key="'done-' + item.id"
                                            class="rounded-2xl border border-slate-200 p-4 bg-white"
                                        >
                                            <div class="flex items-start justify-between gap-2 mb-2.5">
                                                <div>
                                                    <div class="font-bold text-sm text-[#071e3d] flex items-center gap-1.5">
                                                        <i class="bi bi-shop text-emerald-600"></i>
                                                        <span>{{ item.stand?.name || 'Stand' }}</span>
                                                    </div>
                                                    <div class="text-[11px] text-slate-500 mt-0.5">
                                                        {{ formatDate(item.updated_at) }}
                                                    </div>
                                                </div>
                                                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 shrink-0">
                                                    {{ item.send_option === 'delivery' ? 'Delivery' : 'Pick-Up' }}
                                                </span>
                                            </div>

                                            <ul class="space-y-1.5 py-2.5 border-y border-slate-100 mb-2.5 list-none pl-0">
                                                <li
                                                    v-for="order in item.order"
                                                    :key="order.id"
                                                    class="flex items-center justify-between text-xs gap-2"
                                                >
                                                    <span class="text-slate-700 truncate">
                                                        <strong class="text-emerald-700 mr-1">{{ order.amount }}x</strong>
                                                        {{ order.menu?.name || 'Menu' }}
                                                    </span>
                                                    <span class="font-semibold text-slate-800 shrink-0">
                                                        {{ formatOrderItemPrice(order) }}
                                                    </span>
                                                </li>
                                            </ul>

                                            <div class="flex items-center justify-between text-xs">
                                                <span v-if="item.discount > 0" class="text-emerald-700 font-semibold">
                                                    Diskon: -{{ formatIDR(item.discount) }}
                                                </span>
                                                <span v-else class="text-emerald-600 font-semibold inline-flex items-center gap-1">
                                                    <i class="bi bi-check2-all"></i> Selesai
                                                </span>
                                                <span class="font-black text-[#071e3d] text-sm">
                                                    {{ formatIDR(item.transaction) }}
                                                </span>
                                            </div>
                                        </div>

                                        <div v-if="finished_order_list.length === 0" class="text-center py-10">
                                            <i class="bi bi-receipt text-3xl text-slate-300 block mb-2"></i>
                                            <div class="font-bold text-sm text-slate-600">Belum Ada Riwayat Transaksi</div>
                                            <p class="text-xs text-slate-400 mt-1 mb-0">Pesanan yang selesai akan tampil di sini.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </PublicLayout>
</template>
