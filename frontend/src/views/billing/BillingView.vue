<template>
  <div>
    <PageHeader badge="Finance" badge-icon="mdi-cash" title="Billing & Payments" subtitle="Invoices and payment tracking">
      <template #actions>
        <v-btn color="primary" size="large" rounded="lg" block class="sm:w-auto" @click="dialog = true">
          <v-icon start>mdi-receipt-text-plus</v-icon>
          Create Invoice
        </v-btn>
      </template>
    </PageHeader>

    <DataPanel title="Invoices" icon="mdi-receipt">
      <ResponsiveDataList :headers="headers" :items="invoices" :loading="loading" :mobile-fields="mobileFields">
        <template #item.amount="{ item }"><span class="font-bold">${{ Number(item.amount).toFixed(2) }}</span></template>
        <template #item.status="{ item }">
          <v-chip size="small" :color="item.status === 'paid' ? 'success' : 'warning'" variant="flat">{{ item.status }}</v-chip>
        </template>
        <template #item.issued_at="{ item }">{{ formatDate(item.issued_at) }}</template>
        <template #mobile-card="{ item }">
          <p class="font-bold">{{ item.patient_name || 'Patient' }}</p>
          <p class="text-2xl font-extrabold text-sky-800">${{ Number(item.amount).toFixed(2) }}</p>
          <v-chip size="small" class="mt-2" :color="item.status === 'paid' ? 'success' : 'warning'">{{ item.status }}</v-chip>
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

    <v-dialog v-model="dialog" :fullscreen="mobile" :max-width="mobile ? undefined : 520">
      <v-card class="rounded-0 sm:rounded-3xl">
        <div class="hms-gradient px-6 py-4 text-white font-bold">New Invoice</div>
        <v-card-text class="pt-6">
          <v-select v-model="form.patientId" :items="patientOptions" item-title="label" item-value="value" label="Patient" />
          <v-text-field v-model.number="form.amount" label="Amount (USD)" type="number" prefix="$" min="0" step="0.01" />
          <v-select v-model="form.status" :items="['pending', 'paid']" label="Status" />
        </v-card-text>
        <v-card-actions class="flex-col gap-2 px-6 pb-6 sm:flex-row">
          <v-spacer class="hidden sm:block" />
          <v-btn variant="text" block class="sm:w-auto" @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" block class="sm:w-auto" rounded="lg" :loading="saving" @click="saveInvoice">Issue</v-btn>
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
const invoices = ref([]);
const patientOptions = ref([]);
const loading = ref(false);
const saving = ref(false);
const dialog = ref(false);
const pagination = usePagination(8);
const form = reactive({ patientId: "", amount: 0, status: "pending" });

const headers = [
  { title: "Patient", key: "patient_name" },
  { title: "Amount", key: "amount" },
  { title: "Status", key: "status" },
  { title: "Issued", key: "issued_at" }
];
const mobileFields = [
  { key: "patient_name", label: "Patient" },
  { key: "amount", label: "Amount", format: "money" },
  { key: "status", label: "Status" }
];

function formatDate(v) { return v ? new Date(v).toLocaleString() : ""; }

async function loadInvoices() {
  loading.value = true;
  try {
    const { data } = await api.get("/billing", { params: { page: pagination.state.page, limit: pagination.state.limit } });
    invoices.value = data.data;
    pagination.applyMeta(data.pagination);
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    loading.value = false;
  }
}

async function loadPatients() {
  const { data } = await api.get("/patients", { params: { page: 1, limit: 100 } });
  patientOptions.value = data.data.map((p) => ({ label: p.full_name, value: p.id }));
}

function changePage(d) { pagination.state.page += d; loadInvoices(); }

async function saveInvoice() {
  if (!form.patientId || form.amount <= 0) {
    ui.error("Select patient and enter a valid amount");
    return;
  }
  saving.value = true;
  try {
    await api.post("/billing", form);
    dialog.value = false;
    ui.success("Invoice created");
    await loadInvoices();
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadInvoices(), loadPatients()]);
});
</script>
