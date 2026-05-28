<template>
  <div class="flex flex-col items-center justify-center py-16 text-center">
    <div class="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-sky-50 shadow-soft">
      <v-icon :icon="icon" size="40" color="primary" />
    </div>
    <h3 class="text-lg font-bold text-slate-800">{{ title }}</h3>
    <p class="mt-1 max-w-sm text-sm text-slate-500">{{ description }}</p>
    <slot name="action" />
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: "mdi-inbox-outline" },
  title: { type: String, default: "No data yet" },
  description: { type: String, default: "Get started by creating your first record." }
});
</script>
