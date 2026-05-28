<template>
  <div>
    <PageHeader badge="Account" badge-icon="mdi-cog" title="Settings" subtitle="Profile and hospital utilities" />

    <div class="grid gap-4 sm:gap-6 lg:grid-cols-2">
      <v-card class="hms-card overflow-hidden">
        <div class="hms-gradient px-5 py-6 text-white sm:px-6 sm:py-8">
          <div class="flex items-center gap-4">
            <v-avatar size="64" color="white" class="sm:!size-[72px]">
              <span class="text-xl font-bold text-primary sm:text-2xl">{{ initials }}</span>
            </v-avatar>
            <div class="min-w-0">
              <h3 class="truncate text-lg font-bold sm:text-xl">{{ auth.displayName }}</h3>
              <p class="truncate text-sm text-sky-100">{{ auth.user?.email }}</p>
              <v-chip class="mt-2" color="white" size="small">{{ roleLabel }}</v-chip>
            </div>
          </div>
        </div>
        <v-list class="py-2">
          <v-list-item prepend-icon="mdi-shield-account" title="Role" :subtitle="roleLabel" />
          <v-list-item prepend-icon="mdi-hospital-building" title="Organization" subtitle="Leang Hospital" />
          <v-list-item prepend-icon="mdi-lock-check" title="Security" subtitle="JWT session active" />
        </v-list>
      </v-card>

      <v-card class="hms-card p-5 sm:p-6">
        <h3 class="mb-4 font-bold text-slate-800">Hospital Utilities</h3>
        <v-btn color="primary" block rounded="lg" size="large" class="mb-3" :loading="loadingPdf" @click="exportPdf">
          <v-icon start>mdi-file-pdf-box</v-icon>
          Export PDF Report
        </v-btn>
        <v-btn color="secondary" block rounded="lg" size="large" variant="tonal" :loading="loadingQr" @click="generateQr">
          <v-icon start>mdi-qrcode</v-icon>
          Generate QR Code
        </v-btn>
        <v-expand-transition>
          <v-alert v-if="utilityMessage" class="mt-4" type="info" variant="tonal" rounded="lg">{{ utilityMessage }}</v-alert>
        </v-expand-transition>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { api } from "../../services/api";
import { useAuthStore } from "../../stores/auth.store";
import { useUiStore } from "../../stores/ui.store";
import { roleLabels } from "../../constants/navigation";
import { getApiErrorMessage } from "../../utils/apiError";
import PageHeader from "../../components/common/PageHeader.vue";

const auth = useAuthStore();
const ui = useUiStore();
const utilityMessage = ref("");
const loadingPdf = ref(false);
const loadingQr = ref(false);
const roleLabel = computed(() => roleLabels[auth.role] || auth.role);
const initials = computed(() => {
  const parts = (auth.displayName || "U").split(" ");
  return parts.map((p) => p[0]).join("").slice(0, 2).toUpperCase();
});

async function exportPdf() {
  loadingPdf.value = true;
  try {
    const { data } = await api.get("/reports/medical/demo/pdf");
    utilityMessage.value = data.message;
    ui.success("PDF export ready");
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    loadingPdf.value = false;
  }
}

async function generateQr() {
  loadingQr.value = true;
  try {
    const { data } = await api.get("/reports/medical/demo/qr");
    utilityMessage.value = `${data.message} · ${data.qrPayload}`;
    ui.success("QR payload generated");
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    loadingQr.value = false;
  }
}
</script>
