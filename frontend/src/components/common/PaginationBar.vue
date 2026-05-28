<template>
  <div class="mt-4 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
    <p class="text-center text-sm text-slate-500 sm:text-left">
      Page <strong>{{ page }}</strong> of <strong>{{ totalPages }}</strong>
      <span class="hidden sm:inline"> · {{ total }} records</span>
    </p>
    <div class="flex justify-center gap-2 sm:justify-end">
      <v-btn variant="tonal" rounded="lg" :disabled="!canPrev" class="min-w-[100px]" @click="$emit('prev')">Previous</v-btn>
      <v-btn variant="tonal" rounded="lg" :disabled="!canNext" class="min-w-[100px]" @click="$emit('next')">Next</v-btn>
    </div>
  </div>
</template>

<script setup>
defineProps({
  page: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 },
  total: { type: Number, default: 0 },
  canPrev: { type: Boolean, default: false },
  canNext: { type: Boolean, default: false }
});

defineEmits(["prev", "next"]);
</script>
