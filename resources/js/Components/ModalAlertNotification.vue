<script setup>
import { ref } from 'vue';
import { Modal } from '@/utils/uiRuntime';

const alert_message = ref('');
const modalEl = ref(null);

const showModal = (message) => {
    alert_message.value = message;
    if (modalEl.value) {
        Modal.getOrCreateInstance(modalEl.value)?.show();
    }
};

defineExpose({ showModal });
</script>

<template>
    <div
        ref="modalEl"
        class="modal fade"
        id="alertNotificationModal"
        tabindex="-1"
        aria-labelledby="alertNotificationModalLabel"
        aria-hidden="true"
    >
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content mx-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                <div class="modal-header flex items-center justify-between border-b border-slate-200 px-4 py-3">
                    <span id="alertNotificationModalLabel" class="modal-title flex items-center gap-2 text-base font-semibold text-indigo-900">
                        <i class="bi bi-exclamation-triangle text-amber-500"></i>
                        Alert Notification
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

                <div class="modal-body bg-slate-50 px-4 py-4">
                    <p class="m-0 text-sm text-slate-700">{{ alert_message }}</p>
                </div>

                <div class="modal-footer flex justify-end border-t border-slate-200 px-4 py-2.5">
                    <button
                        type="button"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                        class="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                        Okay
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
