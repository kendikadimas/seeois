<script setup>
import InputError from "@/Components/InputError.vue";
import { Head, Link, useForm } from "@inertiajs/vue3";

defineProps({
    status: {
        type: String,
        default: null,
    },
    reset_url: {
        type: String,
        default: null,
    },
});

const form_reset = useForm({
    email: "",
});
</script>

<template>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
    <Head title="Lupa Password - SEEO" />

    <div class="container-fluid g-0 auth-shell">
        <div class="row g-0 h-screen">
            <div class="col-lg-6 hidden lg:flex flex-col justify-center items-center bg-primary bg-gradient text-white p-5">
                <div class="text-center" style="max-width: 450px;">
                    <div class="mb-4 flex">
                        <div class="mx-auto flex items-center justify-center bg-white bg-opacity-25 rounded-full shadow-lg" style="width: 130px; height: 130px;">
                            <img :src="$imageUrl('compro/logo.png')" alt="SEEO Logo" class="rounded-full" style="width: 90px; height: 90px;">
                        </div>
                    </div>
                    <h1 class="display-4 font-extrabold mb-3">SIS v{{ $page.props.app?.version || '6.0' }}</h1>
                    <h2 class="h3 font-light mb-4">SEEO INFORMATION SYSTEM</h2>
                </div>
            </div>

            <div class="col-lg-6 flex flex-col justify-center items-center bg-light p-4 p-lg-5">
                
                <div class="card shadow-lg border-0 rounded-xl" style="width: 100%; max-width: 450px;">
                    <div class="card-body p-4 p-lg-5">
                        
                        <div class="text-center mb-4">
                            <div class="lg:hidden mb-4">
                                <img :src="$imageUrl('compro/logo.png')" alt="SEEO Logo" style="width: 70px; height: 70px;">
                            </div>
                            <h2 class="h3 font-bold mb-2">Lupa Kata Sandi?</h2>
                        </div>
                        
                        <div class="mb-4 text-muted" style="text-align: justify; font-size: 0.95rem;">
                            Masukkan alamat email Anda yang terdaftar. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi Anda.
                        </div>

                        <div v-if="status" class="alert alert-success flex items-center gap-2 small mb-3">
                            <i class="bi bi-check-circle-fill fs-5"></i>
                            <div>{{ status }}</div>
                        </div>

                        <!-- Direct Reset Link helper for local development -->
                        <div v-if="reset_url" class="alert alert-info border-info-subtle small mb-4">
                            <div class="font-bold mb-1 flex items-center gap-1 text-primary">
                                <i class="bi bi-info-circle-fill"></i>
                                <span>Mode Pengujian (Local):</span>
                            </div>
                            <p class="mb-2 text-secondary">Karena driver email menggunakan log lokal, Anda dapat langsung membuka tautan berikut:</p>
                            <a :href="reset_url" class="btn btn-sm btn-primary w-full text-white flex items-center justify-center gap-2">
                                <span>Buka Halaman Reset Kata Sandi</span>
                                <i class="bi bi-arrow-right"></i>
                            </a>
                        </div>

                        <form @submit.prevent="form_reset.post(route('password.email'))">
                            <div class="mb-3 form-floating">
                                <input
                                    id="email"
                                    type="email"
                                    class="form-control"
                                    placeholder="Alamat Email"
                                    v-model="form_reset.email"
                                    autocomplete="username"
                                    autofocus
                                    required
                                />
                                <label for="email">Alamat Email</label>
                                <InputError :message="form_reset.errors.email" class="mt-1" />
                            </div>

                            <div class="grid mt-4">
                                <button type="submit" class="btn btn-primary btn-lg" :disabled="form_reset.processing">
                                    <span v-if="form_reset.processing" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                    <span v-if="form_reset.processing"> Mengirim...</span>
                                    <span v-else>Kirim Link Reset</span>
                                </button>
                            </div>
                            
                            <div class="text-center text-muted border-t pt-3 mt-4">
                                Ingat kata sandi Anda? 
                                <Link 
                                    href="/login" 
                                    class="font-bold text-primary no-underline"
                                >
                                    Login
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
body, .container-fluid, .card, .form-label, .form-control, .btn, .fw-bolder, .fw-bold, .fw-light, .h3, .h2, .h1, .display-4, .lead, .text-muted, .alert {
    font-family: 'Poppins', Arial, Helvetica, sans-serif !important;
}
</style>
