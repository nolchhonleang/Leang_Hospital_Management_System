<template>
  <v-app>
    <AppSnackbar />
    <RouterView v-slot="{ Component, route }">
      <transition name="hms-route" mode="out-in">
        <component :is="Component" :key="route.path" />
      </transition>
    </RouterView>
  </v-app>
</template>

<script setup>
import AppSnackbar from "./components/common/AppSnackbar.vue";
</script>

<style>
.hms-route-enter-active,
.hms-route-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.hms-route-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.hms-route-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
