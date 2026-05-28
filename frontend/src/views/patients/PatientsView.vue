<template>
  <div>
    <PageHeader badge="Clinical" badge-icon="mdi-account-heart" title="Patient Management" subtitle="Register, search, and manage patient records">
      <template #actions>
        <v-btn color="primary" size="large" rounded="lg" block class="sm:w-auto" @click="openDialog()">
          <v-icon start>mdi-account-plus</v-icon>
          Register Patient
        </v-btn>
      </template>
    </PageHeader>

    <DataPanel title="Patient Registry" subtitle="Search by name, MRN, or phone" icon="mdi-account-group">
      <template #toolbar>
        <v-text-field
          v-model="search"
          placeholder="Search..."
          prepend-inner-icon="mdi-magnify"
          density="compact"
          hide-details
          variant="solo-filled"
          flat
          rounded="lg"
          class="w-full sm:max-w-xs"
          @update:model-value="onSearch"
        />
      </template>

      <ResponsiveDataList
        :headers="headers"
        :items="patients"
        :loading="loading"
        :mobile-fields="mobileFields"
        empty-icon="mdi-account-off-outline"
        empty-title="No patients found"
        empty-description="Try another search or register a new patient."
      >
        <template #item.full_name="{ item }">
          <div class="flex items-center gap-3 py-1">
            <v-avatar color="primary" size="36" variant="tonal">
              <span class="text-xs font-bold">{{ initials(item.full_name) }}</span>
            </v-avatar>
            <span class="font-semibold text-slate-800">{{ item.full_name }}</span>
          </div>
        </template>
        <template #item.gender="{ item }">
          <v-chip size="small" variant="tonal" :color="item.gender === 'female' ? 'pink' : 'primary'">{{ item.gender }}</v-chip>
        </template>
        <template #item.created_at="{ item }">{{ formatDate(item.created_at) }}</template>
        <template #mobile-card="{ item }">
          <div class="mb-3 flex items-center gap-3">
            <v-avatar color="primary" size="40" variant="tonal">
              <span class="text-sm font-bold">{{ initials(item.full_name) }}</span>
            </v-avatar>
            <div class="min-w-0">
              <p class="truncate font-bold text-slate-900">{{ item.full_name }}</p>
              <p class="text-xs text-slate-500">{{ item.mrn }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2 text-sm">
            <div><span class="text-slate-400">Gender</span><p class="font-medium">{{ item.gender }}</p></div>
            <div><span class="text-slate-400">Phone</span><p class="font-medium truncate">{{ item.phone || '—' }}</p></div>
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

    <v-dialog v-model="dialog" :fullscreen="mobile" :max-width="mobile ? undefined : 560" transition="dialog-transition">
      <v-card class="rounded-0 sm:rounded-3xl">
        <div class="hms-gradient px-6 py-4 text-white">
          <h3 class="text-lg font-bold">Register New Patient</h3>
        </div>
        <v-card-text class="pt-6">
          <v-form @submit.prevent="savePatient">
            <v-text-field v-model="form.mrn" label="MRN" required />
            <v-text-field v-model="form.fullName" label="Full Name" required />
            <v-text-field v-model="form.dob" label="Date of Birth" type="date" />
            <v-select v-model="form.gender" :items="['male', 'female', 'other']" label="Gender" />
            <v-text-field v-model="form.phone" label="Phone" />
          </v-form>
        </v-card-text>
        <v-card-actions class="flex-col gap-2 px-6 pb-6 sm:flex-row">
          <v-spacer class="hidden sm:block" />
          <v-btn variant="text" block class="sm:w-auto" @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" block class="sm:w-auto" size="large" rounded="lg" :loading="saving" @click="savePatient">Save Patient</v-btn>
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
const patients = ref([]);
const loading = ref(false);
const saving = ref(false);
const dialog = ref(false);
const search = ref("");
const pagination = usePagination(8);
const form = reactive({ mrn: "", fullName: "", dob: "", gender: "female", phone: "" });

const headers = [
  { title: "Patient", key: "full_name" },
  { title: "MRN", key: "mrn" },
  { title: "Gender", key: "gender" },
  { title: "Phone", key: "phone" },
  { title: "Registered", key: "created_at" }
];

const mobileFields = [
  { key: "full_name", label: "Name" },
  { key: "mrn", label: "MRN" },
  { key: "phone", label: "Phone" }
];

function initials(name) {
  return (name || "P").split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
}
function formatDate(v) {
  return v ? new Date(v).toLocaleDateString() : "";
}

async function loadPatients() {
  loading.value = true;
  try {
    const { data } = await api.get("/patients", {
      params: { page: pagination.state.page, limit: pagination.state.limit, search: search.value }
    });
    patients.value = data.data;
    pagination.applyMeta(data.pagination);
  } catch (e) {
    ui.error(getApiErrorMessage(e, "Failed to load patients"));
  } finally {
    loading.value = false;
  }
}

function onSearch() {
  pagination.state.page = 1;
  loadPatients();
}
function changePage(delta) {
  pagination.state.page += delta;
  loadPatients();
}
function openDialog() {
  Object.assign(form, { mrn: `MRN-${Date.now().toString().slice(-4)}`, fullName: "", dob: "", gender: "female", phone: "" });
  dialog.value = true;
}
async function savePatient() {
  if (!form.fullName?.trim() || !form.mrn?.trim()) {
    ui.error("Name and MRN are required");
    return;
  }
  saving.value = true;
  try {
    await api.post("/patients", form);
    dialog.value = false;
    ui.success("Patient registered successfully");
    await loadPatients();
  } catch (e) {
    ui.error(getApiErrorMessage(e, "Failed to save patient"));
  } finally {
    saving.value = false;
  }
}

onMounted(loadPatients);
</script>
