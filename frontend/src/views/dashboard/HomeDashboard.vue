<template>
  <div>
    <div class="mb-6 overflow-hidden rounded-2xl hms-gradient-mesh p-4 text-white shadow-glow sm:mb-8 sm:rounded-3xl sm:p-6 md:p-8">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div class="min-w-0">
          <p class="text-xs font-medium text-sky-100 sm:text-sm">Good {{ timeOfDay }}, {{ auth.displayName }}</p>
          <h2 class="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{{ roleLabel }} Dashboard</h2>
          <p class="mt-2 max-w-xl text-sm text-sky-100/90 sm:text-base">Monitor hospital performance, patient flow, and clinical operations in real time.</p>
        </div>
        <div class="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <v-btn color="white" variant="flat" rounded="lg" block class="sm:w-auto" to="/appointments">
            <v-icon start>mdi-calendar-plus</v-icon>
            Appointment
          </v-btn>
          <v-btn class="text-white sm:w-auto" variant="outlined" rounded="lg" block to="/queue">
            <v-icon start>mdi-broadcast</v-icon>
            Live Queue
          </v-btn>
        </div>
      </div>
    </div>

    <section v-if="dashboard.loading" class="mb-6">
      <LoadingSkeleton :rows="4" />
    </section>

    <section v-else class="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4 hms-stagger">
      <StatCard title="Total Patients" :value="dashboard.analytics.totalPatients" icon="mdi-account-group" trend="+12% this month" icon-bg="bg-gradient-to-br from-sky-50 to-sky-100" />
      <StatCard title="Upcoming Appointments" :value="dashboard.analytics.upcomingAppointments" icon="mdi-calendar-check" trend="Active schedule" icon-bg="bg-gradient-to-br from-emerald-50 to-emerald-100" icon-color="success" />
      <StatCard title="Revenue (Paid)" :value="`$${Number(dashboard.analytics.revenue || 0).toLocaleString()}`" icon="mdi-cash-multiple" trend="Financial health" icon-bg="bg-gradient-to-br from-amber-50 to-amber-100" icon-color="warning" />
      <StatCard title="Active Doctors" :value="dashboard.analytics.totalDoctors" icon="mdi-doctor" hint="On duty today" icon-bg="bg-gradient-to-br from-indigo-50 to-indigo-100" icon-color="secondary" />
    </section>

    <section class="mb-8 grid gap-6 lg:grid-cols-2">
      <v-card class="hms-card p-5">
        <div class="mb-4 flex items-center justify-between">
          <div>
            <h3 class="font-bold text-slate-800">Revenue Analytics</h3>
            <p class="text-xs text-slate-500">Monthly paid invoices</p>
          </div>
          <v-chip size="small" color="primary" variant="tonal">6 months</v-chip>
        </div>
        <BaseChart type="bar" :labels="revenueLabels" :datasets="revenueDatasets" />
      </v-card>
      <v-card class="hms-card p-5">
        <div class="mb-4 flex items-center justify-between">
          <div>
            <h3 class="font-bold text-slate-800">Appointment Trend</h3>
            <p class="text-xs text-slate-500">Booking volume over time</p>
          </div>
          <v-chip size="small" color="secondary" variant="tonal">Live</v-chip>
        </div>
        <BaseChart type="line" :labels="appointmentLabels" :datasets="appointmentDatasets" />
      </v-card>
    </section>

    <section class="grid gap-6 lg:grid-cols-3">
      <v-card class="hms-card p-5 lg:col-span-2">
        <div class="mb-4 flex items-center gap-2">
          <v-icon color="primary">mdi-access-point</v-icon>
          <h3 class="font-bold text-slate-800">Real-time Queue Monitor</h3>
          <v-chip size="x-small" color="success" variant="flat" class="ml-auto">
            <span class="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Live
          </v-chip>
        </div>
        <div v-if="dashboard.queueUpdate" class="rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50 to-white p-5 shadow-soft">
          <div class="flex items-center gap-4">
            <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-white">
              {{ dashboard.queueUpdate.queueNumber }}
            </div>
            <div>
              <p class="text-lg font-bold text-slate-900">{{ dashboard.queueUpdate.patientName }}</p>
              <p class="text-sm text-slate-500">Updated {{ formatDate(dashboard.queueUpdate.updatedAt) }}</p>
            </div>
          </div>
        </div>
        <EmptyState
          v-else
          icon="mdi-format-list-numbered"
          title="Queue is quiet"
          description="Reception can broadcast the next patient from the Live Queue page."
        />
      </v-card>

      <v-card class="hms-card p-5">
        <h3 class="mb-4 font-bold text-slate-800">Recent Activity</h3>
        <v-timeline density="compact" side="end" truncate-line="both">
          <v-timeline-item
            v-for="(item, idx) in dashboard.analytics.recentActivity"
            :key="idx"
            dot-color="primary"
            size="small"
            icon="mdi-calendar-clock"
          >
            <p class="text-sm font-semibold text-slate-800">{{ item.detail || "Appointment update" }}</p>
            <p class="text-xs text-slate-500">{{ formatDate(item.at) }}</p>
          </v-timeline-item>
        </v-timeline>
        <p v-if="!dashboard.analytics.recentActivity?.length" class="text-sm text-slate-500">No recent activity.</p>
      </v-card>
    </section>

    <v-card class="hms-card mt-8 overflow-hidden p-0">
      <div class="border-b border-slate-100 bg-gradient-to-r from-sky-50 to-white px-6 py-4">
        <div class="flex items-center gap-2">
          <v-icon color="primary">mdi-brain</v-icon>
          <h3 class="font-bold text-slate-800">AI Symptom Checker</h3>
          <v-chip size="x-small" variant="outlined" color="primary">Simulation</v-chip>
        </div>
      </div>
      <div class="p-6">
        <v-textarea v-model="symptoms" label="Describe patient symptoms..." rows="3" />
        <v-btn color="primary" size="large" rounded="lg" @click="simulateAi">
          <v-icon start>mdi-stethoscope</v-icon>
          Analyze Symptoms
        </v-btn>
        <v-expand-transition>
          <v-alert v-if="aiResult" class="mt-4" type="info" variant="tonal" rounded="lg" prominent>
            <template #prepend>
              <v-icon>mdi-robot-happy-outline</v-icon>
            </template>
            {{ aiResult }}
          </v-alert>
        </v-expand-transition>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useAuthStore } from "../../stores/auth.store";
import { useDashboardStore } from "../../stores/dashboard.store";
import { useNotificationStore } from "../../stores/notification.store";
import { roleLabels } from "../../constants/navigation";
import { socket } from "../../services/socket";
import StatCard from "../../components/common/StatCard.vue";
import BaseChart from "../../components/charts/BaseChart.vue";
import EmptyState from "../../components/common/EmptyState.vue";
import LoadingSkeleton from "../../components/common/LoadingSkeleton.vue";

const auth = useAuthStore();
const dashboard = useDashboardStore();
const notifications = useNotificationStore();
const symptoms = ref("");
const aiResult = ref("");

const roleLabel = computed(() => roleLabels[auth.role] || "Hospital");
const timeOfDay = computed(() => {
  const h = new Date().getHours();
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  return "evening";
});

const revenueLabels = computed(() => dashboard.analytics.monthlyRevenue?.map((r) => r.month) || ["Jan", "Feb", "Mar"]);
const revenueDatasets = computed(() => [{
  label: "Revenue ($)",
  data: dashboard.analytics.monthlyRevenue?.map((r) => Number(r.revenue)) || [120, 180, 240],
  backgroundColor: "rgba(14, 165, 233, 0.7)",
  borderRadius: 8
}]);

const appointmentLabels = computed(() => dashboard.analytics.appointmentTrend?.map((r) => r.month) || ["Jan", "Feb", "Mar"]);
const appointmentDatasets = computed(() => [{
  label: "Appointments",
  data: dashboard.analytics.appointmentTrend?.map((r) => Number(r.total)) || [8, 12, 15],
  borderColor: "#0369a1",
  backgroundColor: "rgba(3, 105, 161, 0.12)",
  fill: true,
  tension: 0.4,
  pointRadius: 4,
  pointHoverRadius: 6
}]);

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleString();
}

function simulateAi() {
  const text = symptoms.value.toLowerCase();
  if (text.includes("fever") && text.includes("cough")) {
    aiResult.value = "Possible respiratory infection. Recommend chest exam and CBC.";
  } else if (text.includes("chest") || text.includes("pain")) {
    aiResult.value = "Cardiac screening recommended. Schedule ECG and vitals monitoring.";
  } else {
    aiResult.value = "Insufficient indicators. Collect vitals and schedule physician review.";
  }
}

onMounted(async () => {
  await Promise.all([dashboard.loadAnalytics(), notifications.fetchNotifications()]);
  socket.connect();
  socket.emit("queue:subscribe", "general");
  socket.on("queue:update", (payload) => dashboard.setQueueUpdate(payload));
  socket.on("notification:new", (payload) => notifications.pushRealtime(payload));
});
</script>
