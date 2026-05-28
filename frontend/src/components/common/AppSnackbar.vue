<template>
  <v-snackbar
    v-model="ui.snackbar.show"
    :color="ui.snackbar.color"
    :timeout="ui.snackbar.timeout"
    location="top right"
    rounded="lg"
    class="mt-14"
  >
    <div class="flex items-center gap-2">
      <v-icon>{{ ui.snackbar.color === 'success' ? 'mdi-check-circle' : 'mdi-alert-circle' }}</v-icon>
      {{ ui.snackbar.message }}
    </div>
    <template #actions>
      <v-btn variant="text" size="small" @click="ui.snackbar.show = false">Close</v-btn>
    </template>
  </v-snackbar>
</template>

<script setup>
import { useUiStore } from "../../stores/ui.store";

const ui = useUiStore();
</script>
