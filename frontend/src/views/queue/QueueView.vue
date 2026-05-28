<template>
  <div>
    <PageHeader badge="Realtime" badge-icon="mdi-broadcast" title="Live Queue" subtitle="Broadcast queue updates to all dashboards" />

    <div class="grid gap-4 lg:grid-cols-2 lg:gap-6">
      <DataPanel title="Push Update" icon="mdi-bullhorn">
        <v-form @submit.prevent="pushQueue">
          <v-text-field v-model="form.department" label="Department" prepend-inner-icon="mdi-domain" />
          <v-row dense>
            <v-col cols="12" sm="6">
              <v-text-field v-model.number="form.queueNumber" label="Queue #" type="number" min="1" />
            </v-col>
            <v-col cols="12" sm="6">
              <v-text-field v-model="form.patientName" label="Patient Name" />
            </v-col>
          </v-row>
          <v-btn type="submit" color="primary" size="large" rounded="lg" block class="mt-2" :loading="loading">
            <v-icon start>mdi-broadcast</v-icon>
            Broadcast
          </v-btn>
        </v-form>
        <v-expand-transition>
          <v-alert v-if="message" class="mt-4" type="success" variant="tonal" rounded="lg">{{ message }}</v-alert>
        </v-expand-transition>
      </DataPanel>

      <v-card class="hms-card flex flex-col items-center justify-center p-6 text-center sm:p-8">
        <div class="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-100 to-sky-50 sm:h-24 sm:w-24">
          <v-icon size="44" color="primary">mdi-format-list-numbered</v-icon>
        </div>
        <h3 class="text-lg font-bold">Live Display</h3>
        <p class="mt-2 text-sm text-slate-500">Updates sync to the dashboard via Socket.IO</p>
        <v-chip class="mt-4" color="success" variant="tonal">
          <span class="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Connected
        </v-chip>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from "vue";
import { api } from "../../services/api";
import { socket } from "../../services/socket";
import { useUiStore } from "../../stores/ui.store";
import { getApiErrorMessage } from "../../utils/apiError";
import PageHeader from "../../components/common/PageHeader.vue";
import DataPanel from "../../components/common/DataPanel.vue";

const ui = useUiStore();
const loading = ref(false);
const message = ref("");
const form = reactive({ department: "general", queueNumber: 1, patientName: "" });

async function pushQueue() {
  if (!form.patientName?.trim()) {
    ui.error("Patient name is required");
    return;
  }
  loading.value = true;
  message.value = "";
  try {
    await api.post("/queue/update", form);
    message.value = `Queue #${form.queueNumber} broadcasted for ${form.patientName}.`;
    ui.success("Queue update sent");
  } catch (e) {
    ui.error(getApiErrorMessage(e));
  } finally {
    loading.value = false;
  }
}

onMounted(() => {
  if (!socket.connected) socket.connect();
});
</script>
