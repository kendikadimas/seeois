// resources/js/Components/useSwal.js

import Swal from 'sweetalert2';

// Custom SweetAlert2 instance styled with Tailwind CSS v4 utilities
const swal = Swal.mixin({
    customClass: {
        confirmButton: 'inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400',
        cancelButton: 'mr-2 inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400',
        denyButton: 'inline-flex items-center justify-center rounded-lg bg-slate-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-300',
    },
    buttonsStyling: false,
});

export function showSuccess(message) {
    swal.fire({
        title: 'Berhasil!',
        text: message,
        icon: 'success',
        confirmButtonText: 'Oke',
    });
}

export function showErrors(errors) {
    const errorMessages = Object.values(errors).join('<br>');
    swal.fire({
        title: 'Oops... Terjadi Kesalahan!',
        html: errorMessages,
        icon: 'error',
        confirmButtonText: 'Tutup',
    });
}
