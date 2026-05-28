<template>
  <v-card class="hms-card overflow-hidden">
    <div v-if="title" class="flex flex-col gap-3 border-b border-slate-100 bg-gradient-to-r from-slate-50/80 to-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div class="flex min-w-0 items-center gap-2">
        <v-icon v-if="icon" :icon="icon" color="primary" size="22" class="shrink-0" />
        <div class="min-w-0">
          <h3 class="truncate font-bold text-slate-800">{{ title }}</h3>
          <p v-if="subtitle" class="truncate text-xs text-slate-500">{{ subtitle }}</p>
        </div>
      </div>
      <div class="w-full shrink-0 sm:w-auto">
        <slot name="toolbar" />
      </div>
    </div>
    <div class="p-4 sm:p-5">
      <slot />
    </div>
  </v-card>
</template>

<script setup>
defineProps({
  title: { type: String, default: "" },
  subtitle: { type: String, default: "" },
  icon: { type: String, default: "" }
});
</script>
