<template>
  <div class="mb-5 flex flex-col gap-4 sm:mb-6 md:flex-row md:items-end md:justify-between">
    <div class="hms-page-enter min-w-0">
      <div v-if="badge" class="mb-2 inline-flex max-w-full items-center gap-2 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
        <v-icon v-if="badgeIcon" :icon="badgeIcon" size="14" />
        <span class="truncate">{{ badge }}</span>
      </div>
      <h2 class="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl md:text-3xl">{{ title }}</h2>
      <p v-if="subtitle" class="mt-1 max-w-2xl text-sm leading-relaxed text-slate-500">{{ subtitle }}</p>
    </div>
    <div class="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap md:justify-end">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  badge: { type: String, default: "" },
  badgeIcon: { type: String, default: "" }
});
</script>
