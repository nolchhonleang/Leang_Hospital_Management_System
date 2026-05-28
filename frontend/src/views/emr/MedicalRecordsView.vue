<template>
  <div>
    <PageHeader badge="EMR" badge-icon="mdi-file-document" title="Medical Records" subtitle="Diagnosis and treatment documentation">
      <template #actions>
        <v-btn color="primary" size="large" rounded="lg" block class="sm:w-auto" @click="dialog = true">
          <v-icon start>mdi-file-document-plus</v-icon>
          Add Record
        </v-btn>
      </template>
    </PageHeader>

    <DataPanel title="Clinical Records" icon="mdi-clipboard-pulse">
      <ResponsiveDataList :headers="headers" :items="records" :loading="loading" :mobile-fields="mobileFields">
        <template #item.created_at="{ item }">{{ formatDate(item.created_at) }}</template>
        <template #mobile-card="{ item }">
          <p class="font-bold">{{ item.patient_name }}</p>
          <p class="mt-1 text-sm font-medium text-sky-800">{{ item.diagnosis }}</p>
          <p class="mt-2 line-clamp-2 text-xs text-slate-500">{{ item.treatment_plan }}</p>
        </template>
      </ResponsiveDataList>
      <PaginationBar
        :page="pagination.state.page"
        :total-pages="pagination.state.totalPages"
        :total="pagination.state.total"
        :can-prev="pagination.canPrev"
        :can-next="pagination.canNext"
        @prev="changePage(-1)"
        @next="changePage(1)"
      />
    </DataPanel>

    <v-dialog v-model="dialog" :fullscreen="mobile" :max-width="mobile ? undefined : 620">
      <v-card class="rounded-0 sm:rounded-3xl">
        <div class="hms-gradient px-6 py-4 text-white font-bold">New Medical Record</div>
        <v-card-text class="pt-6">
          <v-select v-model="form.patientId" :items="patientOptions" item-title="label" item-value="value" label="Patient" />
          <v-text-field v-model="form.diagnosis" label="Diagnosis" />
          <v-textarea v-model="form.treatmentPlan" label="Treatment Plan" rows="3" />
        </v-card-text>
        <v-card-actions class="flex-col gap-2 px-6 pb-6 sm:flex-row">
          <v-spacer class="hidden sm:block" />
          <v-btn variant="text" block class="sm:w-auto" @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" block class="sm:w-auto" rounded="lg" :loading="saving" @click="saveRecord">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { useDisplay } from "vuetify";
import { api } from "../../services/api";
import { usePagination } from "../../composables/usePagination";
import { useUiStore } from "../../stores/ui.store";
import { getApiErrorMessage } from "../../utils/apiError";
import PageHeader from "../../components/common/PageHeader.vue";
import DataPanel from "../../components/common/DataPanel.vue";
import ResponsiveDataList from "../../components/common/ResponsiveDataList.vue";
import PaginationBar from "../../components/common/PaginationBar.vue";

const { mobile } = useDisplay();
const ui = useUiStore();
const records = ref([]);
const patientOptions = ref([]);
const loading = ref(false);
const saving = ref(false);
const dialog = ref(false);
const pagination = usePagination(8);
const form = reactive({ patientId: "", diagnosis: "", treatmentPlan: "" });

const headers = [
  { title: "Patient", key: "patient_name" },
  { title: "Diagnosis", key: "diagnosis" },
  { title: "Treatment", key: "treatment_plan" },
  { title: "Created", key: "created_at" }
];
const mobileFields = [
  { key: "patient_name", label: "Patient" },
  { key: "diagnosis", label: "Diagnosis" }
];

function formatDate(v) { return v ? new Date(v).toLocaleString() : ""; }

async function loadRecords() {
  loading.value = true;
  try {
    const { data } = await api.get("/medical-records", { params: { page: pagination.state.page, limit: pagination.state.limit } });
    records.value = data.data;
    pagination.applyMeta(data.pagination);
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    loading.value = false;
  }
}

async function loadPatients() {
  const { data } = await api.get("/patients", { params: { page: 1, limit: 100 } });
  patientOptions.value = data.data.map((p) => ({ label: `${p.full_name} (${p.mrn})`, value: p.id }));
}

function changePage(d) { pagination.state.page += d; loadRecords(); }

async function saveRecord() {
  if (!form.patientId || !form.diagnosis?.trim()) {
    ui.error("Patient and diagnosis are required");
    return;
  }
  saving.value = true;
  try {
    await api.post("/medical-records", form);
    dialog.value = false;
    ui.success("Medical record saved");
    await loadRecords();
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadRecords(), loadPatients()]);
});
</script>
