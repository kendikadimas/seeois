<script setup>
import { computed, ref } from "vue";
import ModalConfirmation from "@/Components/ModalConfirmation.vue";
import { Head, Link, useForm, usePage } from "@inertiajs/vue3";
// Temporary inline logo placeholder to avoid build failure (real asset missing)
const logoSrc = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

const props = defineProps({
    status: {
        type: String,
    },
});

const form = useForm({});
const auth_user = usePage().props.auth.user;
const modalConfirmationRef = ref(null);

const submit = () => {
    form.post(route("verification.send"));
};

const verificationLinkSent = computed(
    () => props.status === "verification-link-sent"
);

function confirmation(route, message) {
    if (modalConfirmationRef.value) {
        modalConfirmationRef.value.showModal(route, message);
    } else {
        console.error("modalConfirmationRef is null");
    }
}
</script>

<template>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">
    <Head title="Verifikasi Email - SEEO" />
    
    <ModalConfirmation ref="modalConfirmationRef" />

    <div class="container-fluid g-0 auth-shell">
        <div class="row g-0 h-screen">
            <div class="col-lg-6 hidden lg:flex flex-col justify-center items-center bg-primary bg-gradient text-white p-5">
                <div class="text-center" style="max-width: 450px;">
                    <div class="mb-4 flex">
                        <div class="mx-auto flex items-center justify-center bg-white bg-opacity-25 rounded-full shadow-lg" style="width: 130px; height: 130px;">
                            <img :src="logoSrc" alt="SEEO Logo" class="rounded-full" style="width: 90px; height: 90px;">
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
                                <img :src="logoSrc" alt="SEEO Logo" style="width: 70px; height: 70px;">
                            </div>
                            <h2 class="h3 font-bold mb-2">Verifikasi Email Anda</h2>
                            <p class="text-muted">Satu langkah terakhir!</p>
                        </div>
                        
                        <div class="mb-4 text-muted small" style="text-align: justify;">
                            Terima kasih telah mendaftar! Sebelum memulai, silakan konfirmasi email Anda dengan 
                            <b>mengklik link</b> yang telah kami kirimkan ke 
                            <b class="text-dark">{{ auth_user.email }}</b>.
                            Jika Anda tidak menerima email, kami akan dengan senang hati mengirimkannya lagi.
                        </div>

                        <div
                            class="alert alert-success small"
                            v-if="verificationLinkSent"
                        >
                            Link verifikasi baru telah dikirimkan ke alamat email yang Anda berikan saat pendaftaran.
                        </div>

                        <div class="mt-4 flex justify-between items-center">
                            <button
                                @click="submit"
                                class="btn btn-primary"
                                :disabled="form.processing"
                            >
                                <span v-if="form.processing" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                                <span v-if="form.processing"> Mengirim...</span>
                                <span v-else>Kirim Ulang Email</span>
                            </button>

                            <a
                                @click="confirmation(route('logout'), 'Apakah Anda yakin ingin logout?')"
                                class="btn btn-outline-secondary"
                                >Log Out</a
                            >
                        </div>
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
