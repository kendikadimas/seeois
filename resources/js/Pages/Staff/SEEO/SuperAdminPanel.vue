<script setup>
import StaffLayout from '@/Layouts/StaffLayout.vue';
import { Head } from '@inertiajs/vue3';
import { ref } from 'vue';

const props = defineProps({
    env: Object,
    notif: Object
});

const copiedUri = ref(false);

const copyToClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        copiedUri.value = true;
        setTimeout(() => { copiedUri.value = false; }, 2200);
    } catch {
        copiedUri.value = false;
    }
};
</script>

<template>
    <Head title="Super Admin Panel" />
    <StaffLayout>
        <template #header>
            <div class="flex items-center gap-2.5">
                <span>Super Admin Panel</span>
                <span class="hidden sm:inline-flex items-center px-2 py-0.5 bg-red-50 text-red-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-red-200">
                    High Privilege
                </span>
            </div>
        </template>

        <div class="py-3 px-1 sm:px-2 max-w-6xl mx-auto">
            <!-- Compact Hero Bar -->
            <div class="mb-4 p-4 sm:p-5 rounded-2xl text-white shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3" style="background: linear-gradient(135deg, #071e3d 0%, #004182 100%);">
                <div class="flex items-center gap-3">
                    <div class="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center text-[#FFD700] shrink-0">
                        <i class="bi bi-shield-lock-fill text-xl"></i>
                    </div>
                    <div>
                        <h2 class="font-bold text-lg text-white mb-0">System Management &amp; API Configuration</h2>
                        <p class="text-xs text-white/75 mb-0">Kelola otorisasi Google Drive API dan status keamanan sistem.</p>
                    </div>
                </div>
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFD700] text-[#071e3d] text-[11px] font-extrabold uppercase tracking-wider w-fit shrink-0">
                    <i class="bi bi-key-fill"></i>
                    Akses Super Admin
                </span>
            </div>

            <div class="grid md:grid-cols-2 gap-4">
                <!-- Google Drive Configuration -->
                <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                    <div class="p-5 sm:p-6">
                        <div class="flex items-center gap-3 mb-5">
                            <div class="w-11 h-11 bg-[#e6f0fa] rounded-xl flex items-center justify-center text-[#004182] shrink-0">
                                <i class="bi bi-google text-xl"></i>
                            </div>
                            <div>
                                <h3 class="text-base font-bold text-[#071e3d] mb-0">Google Drive API</h3>
                                <p class="text-xs text-slate-500 mb-0">Refresh Token &amp; Connection Status</p>
                            </div>
                        </div>

                        <div class="bg-[#f0f6fc] text-[#004182] rounded-xl p-4 border border-blue-100 mb-5 text-xs flex gap-3">
                            <div class="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center text-amber-700 shrink-0">
                                <i class="bi bi-shield-check text-lg"></i>
                            </div>
                            <div class="leading-relaxed">
                                <span class="uppercase tracking-wider text-[10px] block text-amber-700 font-bold mb-0.5">Konfigurasi Dikunci Secara Aman</span>
                                Kredensial tidak pernah dikirim ke browser dan hanya dapat diubah melalui environment server. Gunakan <strong>Refresh Google Token</strong> jika otorisasi perlu diperbarui.
                            </div>
                        </div>

                        <div class="space-y-3.5 mb-5">
                            <div class="grid grid-cols-3 gap-2.5">
                                <div v-for="item in [
                                    ['Client ID', env.has_google_client],
                                    ['Client Secret', env.has_google_secret],
                                    ['Refresh Token', env.has_refresh_token]
                                ]" :key="item[0]" class="p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
                                    <div class="text-[10px] font-bold uppercase text-slate-500 tracking-wide mb-1.5">{{ item[0] }}</div>
                                    <span :class="item[1] ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'" class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold">
                                        {{ item[1] ? 'Configured' : 'Missing' }}
                                    </span>
                                </div>
                            </div>

                            <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
                                <label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Application URL</label>
                                <code class="text-xs font-semibold text-slate-700 break-all">{{ env.app_url }}</code>
                            </div>

                            <div class="p-3 bg-[#f0f6fc] rounded-xl border border-blue-100">
                                <label class="block text-[10px] font-bold text-[#004182] uppercase tracking-wider mb-1">Authorized Redirect URI</label>
                                <div class="flex items-center gap-2">
                                    <code class="flex-1 text-xs font-semibold text-[#004182] break-all truncate">{{ env.callback_uri }}</code>
                                    <button
                                        type="button"
                                        @click="copyToClipboard(env.callback_uri)"
                                        class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition shrink-0 cursor-pointer"
                                        :class="copiedUri ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-[#004182] border-blue-200 hover:bg-[#004182] hover:text-white'"
                                    >
                                        <i :class="copiedUri ? 'bi bi-check-lg' : 'bi bi-clipboard'"></i>
                                        <span>{{ copiedUri ? 'Tersalin!' : 'Salin' }}</span>
                                    </button>
                                </div>
                                <p class="text-[11px] text-slate-500 mt-1.5 mb-0">Salin dan tempel URL ini ke Google Cloud Console.</p>
                            </div>
                        </div>

                        <a href="/google-drive/auth" class="flex items-center justify-center gap-2 w-full py-3 bg-[#004182] text-white rounded-xl font-bold text-sm hover:bg-[#003162] transition-all no-underline shadow-sm">
                            <i class="bi bi-arrow-repeat text-base"></i>
                            Refresh Google Token
                        </a>
                    </div>
                </div>

                <!-- System Maintenance -->
                <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
                    <div class="p-5 sm:p-6 flex-1 flex flex-col">
                        <div class="flex items-center gap-3 mb-5">
                            <div class="w-11 h-11 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 shrink-0">
                                <i class="bi bi-shield-lock text-xl"></i>
                            </div>
                            <div>
                                <h3 class="text-base font-bold text-[#071e3d] mb-0">System Guard</h3>
                                <p class="text-xs text-slate-500 mb-0">Security &amp; Maintenance Status</p>
                            </div>
                        </div>

                        <div class="grid grid-cols-2 gap-3">
                            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                                <div class="text-2xl mb-1 text-[#004182]"><i class="bi bi-hdd-network"></i></div>
                                <div class="text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-0.5">Cache</div>
                                <div class="text-sm font-bold text-emerald-700">Optimized</div>
                            </div>
                            <div class="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                                <div class="text-2xl mb-1 text-[#004182]"><i class="bi bi-safe"></i></div>
                                <div class="text-[10px] font-bold uppercase text-slate-500 tracking-wider mb-0.5">Backup</div>
                                <div class="text-sm font-bold text-emerald-700">Automated</div>
                            </div>
                        </div>

                        <div class="mt-5 p-6 border-2 border-dashed border-slate-200 rounded-xl text-center flex-1 flex flex-col items-center justify-center bg-slate-50/60">
                            <i class="bi bi-tools text-2xl text-slate-400 mb-2"></i>
                            <p class="text-xs text-slate-500 font-semibold mb-0 leading-relaxed">
                                Fitur diagnostik dan pemeliharaan tambahan<br>akan diintegrasikan di panel ini.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </StaffLayout>
</template>
