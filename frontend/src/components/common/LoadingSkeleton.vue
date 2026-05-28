<template>
  <div class="space-y-3">
    <div v-for="n in rows" :key="n" class="hms-shimmer h-12 rounded-xl" />
  </div>
</template>

<script setup>
defineProps({
  rows: { type: Number, default: 5 }
});
</script>
