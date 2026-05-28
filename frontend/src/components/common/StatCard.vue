<template>
  <v-card class="hms-card-interactive group overflow-hidden">
    <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-500 to-cyan-400 opacity-0 transition group-hover:opacity-100" />
    <div class="flex items-start justify-between p-5">
      <div>
        <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">{{ title }}</p>
        <p class="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">{{ value }}</p>
        <div v-if="trend" class="mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium" :class="trendClass">
          <v-icon :icon="trendIcon" size="14" />
          {{ trend }}
        </div>
        <p v-else-if="hint" class="mt-2 text-xs text-slate-400">{{ hint }}</p>
      </div>
      <div class="rounded-2xl p-3.5 shadow-sm transition group-hover:scale-105" :class="iconBg">
        <v-icon :icon="icon" :color="iconColor" size="26" />
      </div>
    </div>
  </v-card>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  title: { type: String, required: true },
  value: { type: [String, Number], required: true },
  hint: { type: String, default: "" },
  trend: { type: String, default: "" },
  trendUp: { type: Boolean, default: true },
  icon: { type: String, default: "mdi-chart-line" },
  iconColor: { type: String, default: "primary" },
  iconBg: { type: String, default: "bg-gradient-to-br from-sky-50 to-sky-100" }
});

const trendClass = computed(() =>
  props.trendUp ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
);
const trendIcon = computed(() => (props.trendUp ? "mdi-trending-up" : "mdi-trending-down"));
</script>
