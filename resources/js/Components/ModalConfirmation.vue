<script setup>
import { router, useForm } from '@inertiajs/vue3';
import { ref } from 'vue';
import { Modal } from '@/utils/uiRuntime';

const form_confirmation = useForm({});
const confirmation_modal = ref(null);
const modalEl = ref(null);
const confirmationMessage = ref('');
const targetRoute = ref('');
const requestedMethod = ref('post');

function showModal(route, message, method = 'POST') {
    confirmationMessage.value = message;
    targetRoute.value = route;
    requestedMethod.value = method.toLowerCase();
    if (modalEl.value) {
        confirmation_modal.value = Modal.getOrCreateInstance(modalEl.value);
        confirmation_modal.value?.show();
    }
}

function handleSubmitConfirmation() {
    if (!targetRoute.value) return;
    form_confirmation.submit(requestedMethod.value, targetRoute.value, {
        preserveState: true,
        preserveScroll: true,
        onSuccess: () => {
            hideModal();
            router.reload({ preserveScroll: true, preserveState: true });
        },
        onError: (e) => {
            console.error('submission error:', e);
        },
    });
}

function hideModal() {
    confirmation_modal.value?.hide();
}

defineExpose({ showModal, hideModal });
</script>

<template>
    <div
        ref="modalEl"
        style="z-index: 1500"
        class="modal fade"
        id="confirmationModal"
        tabindex="-1"
        aria-labelledby="confirmationModalLabel"
        aria-hidden="true"
    >
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content mx-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                <div class="modal-header flex items-center justify-between border-b border-slate-200 px-4 py-3">
                    <span id="confirmationModalLabel" class="modal-title flex items-center gap-2 text-base font-semibold text-indigo-900">
                        <i class="bi bi-question-circle border-r border-slate-300 pr-2 text-indigo-600"></i>
                        Confirm Action
                    </span>
                    <button
                        type="button"
                        class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                        id="close_button_confirmation_modal"
                    >
                        <i class="bi bi-x-lg"></i>
                    </button>
                </div>
                <form id="confirmationForm" @submit.prevent="handleSubmitConfirmation">
                    <div class="modal-body bg-slate-50 px-4 py-4">
                        <p class="m-0 text-sm text-slate-700" id="confirmation_message">{{ confirmationMessage }}</p>
                    </div>
                    <div class="modal-footer flex justify-end gap-2 border-t border-slate-200 px-4 py-2.5">
                        <button
                            type="button"
                            data-bs-dismiss="modal"
                            class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            :disabled="form_confirmation.processing"
                            class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                            Confirm
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>
