<script setup>
import { ref } from 'vue';
import { Link } from '@inertiajs/vue3';

const mobileMenuOpen = ref(false);
const route = (name, params = {}) => window.route(name, params);
</script>

<template>
    <div class="flex min-h-screen flex-col bg-slate-50">
        <nav class="bg-slate-900 text-white shadow-sm">
            <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
                <Link href="/" class="inline-flex items-center gap-2 text-lg font-bold tracking-wide text-white no-underline">
                    <i class="bi bi-mortarboard text-amber-400"></i>
                    <span>SEEO Internship</span>
                </Link>

                <button
                    type="button"
                    class="inline-flex items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-200 hover:bg-slate-800 lg:hidden"
                    @click="mobileMenuOpen = !mobileMenuOpen"
                    aria-label="Toggle navigation"
                >
                    <i class="bi text-xl" :class="mobileMenuOpen ? 'bi-x-lg' : 'bi-list'"></i>
                </button>

                <div
                    class="w-full lg:flex lg:w-auto lg:items-center"
                    :class="mobileMenuOpen ? 'mt-3 block border-t border-slate-800 pt-3' : 'hidden'"
                >
                    <ul class="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-4">
                        <li>
                            <Link
                                :href="route('certificate.index')"
                                class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-200 no-underline transition hover:bg-slate-800 hover:text-amber-400"
                            >
                                <i class="bi bi-file-pdf"></i> Sertifikat
                            </Link>
                        </li>
                        <li>
                            <Link
                                :href="route('profile.edit')"
                                class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-200 no-underline transition hover:bg-slate-800 hover:text-amber-400"
                            >
                                <i class="bi bi-person"></i> Profil
                            </Link>
                        </li>
                        <li>
                            <Link
                                :href="route('logout')"
                                method="post"
                                as="button"
                                class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-red-600/90 hover:text-white"
                            >
                                <i class="bi bi-box-arrow-right"></i> Keluar
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>

        <main class="flex-1 py-6">
            <slot />
        </main>

        <footer class="mt-auto border-t border-slate-200 bg-white py-4 text-center">
            <p class="m-0 text-xs text-slate-500">&copy; {{ new Date().getFullYear() }} SEEO Platform. All rights reserved.</p>
        </footer>
    </div>
</template>
