<template>
  <div>
    <PageHeader badge="Scheduling" badge-icon="mdi-calendar" title="Appointments" subtitle="Book and monitor patient visits">
      <template #actions>
        <v-btn color="primary" size="large" rounded="lg" block class="sm:w-auto" @click="openDialog">
          <v-icon start>mdi-calendar-plus</v-icon>
          New Appointment
        </v-btn>
      </template>
    </PageHeader>

    <DataPanel title="Schedule" icon="mdi-calendar-clock">
      <ResponsiveDataList
        :headers="headers"
        :items="appointments"
        :loading="loading"
        :mobile-fields="mobileFields"
        empty-icon="mdi-calendar-blank"
        empty-title="No appointments"
      >
        <template #item.scheduled_at="{ item }">{{ formatDate(item.scheduled_at) }}</template>
        <template #item.status="{ item }">
          <v-chip size="small" :color="statusColor(item.status)" variant="flat">{{ item.status }}</v-chip>
        </template>
        <template #mobile-card="{ item }">
          <p class="font-bold text-slate-900">{{ item.patient_name }}</p>
          <p class="text-sm text-slate-500">{{ item.doctor_name }} · {{ item.specialization }}</p>
          <div class="mt-2 flex flex-wrap items-center gap-2">
            <v-chip size="x-small" :color="statusColor(item.status)">{{ item.status }}</v-chip>
            <span class="text-xs text-slate-500">{{ formatDate(item.scheduled_at) }}</span>
          </div>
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
        <div class="hms-gradient px-6 py-4 text-white font-bold">Schedule Appointment</div>
        <v-card-text class="pt-6">
          <v-select v-model="form.patientId" :items="patientOptions" item-title="label" item-value="value" label="Patient" />
          <v-select v-model="form.doctorId" :items="doctorOptions" item-title="label" item-value="value" label="Doctor" />
          <v-text-field v-model="form.scheduledAt" label="Date & Time" type="datetime-local" />
          <v-textarea v-model="form.reason" label="Reason" rows="2" />
        </v-card-text>
        <v-card-actions class="flex-col gap-2 px-6 pb-6 sm:flex-row">
          <v-spacer class="hidden sm:block" />
          <v-btn variant="text" block class="sm:w-auto" @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" block class="sm:w-auto" size="large" rounded="lg" :loading="saving" @click="saveAppointment">Confirm</v-btn>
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
const appointments = ref([]);
const patientOptions = ref([]);
const doctorOptions = ref([]);
const loading = ref(false);
const saving = ref(false);
const dialog = ref(false);
const pagination = usePagination(8);
const form = reactive({ patientId: "", doctorId: "", scheduledAt: "", reason: "" });

const headers = [
  { title: "Patient", key: "patient_name" },
  { title: "Doctor", key: "doctor_name" },
  { title: "Status", key: "status" },
  { title: "Scheduled", key: "scheduled_at" },
  { title: "Reason", key: "reason" }
];
const mobileFields = [
  { key: "patient_name", label: "Patient" },
  { key: "doctor_name", label: "Doctor" },
  { key: "scheduled_at", label: "When", format: "date" }
];

function formatDate(v) { return v ? new Date(v).toLocaleString() : ""; }
function statusColor(s) { return s === "scheduled" ? "primary" : s === "completed" ? "success" : "warning"; }

async function loadAppointments() {
  loading.value = true;
  try {
    const { data } = await api.get("/appointments", { params: { page: pagination.state.page, limit: pagination.state.limit } });
    appointments.value = data.data;
    pagination.applyMeta(data.pagination);
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    loading.value = false;
  }
}

async function loadOptions() {
  const [patients, doctors] = await Promise.all([
    api.get("/patients", { params: { page: 1, limit: 100 } }),
    api.get("/doctors")
  ]);
  patientOptions.value = patients.data.data.map((p) => ({ label: `${p.full_name} (${p.mrn})`, value: p.id }));
  doctorOptions.value = doctors.data.data.map((d) => ({ label: `${d.full_name} - ${d.specialization}`, value: d.id }));
}

function changePage(d) { pagination.state.page += d; loadAppointments(); }
function openDialog() { dialog.value = true; }

async function saveAppointment() {
  if (!form.patientId || !form.doctorId || !form.scheduledAt) {
    ui.error("Patient, doctor, and date are required");
    return;
  }
  saving.value = true;
  try {
    await api.post("/appointments", form);
    dialog.value = false;
    ui.success("Appointment booked");
    await loadAppointments();
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadAppointments(), loadOptions()]);
});
</script>
