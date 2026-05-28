<template>
  <div class="relative flex min-h-screen min-h-[100dvh]">
    <AppSidebar />
    <MobileNav v-model="mobileOpen" />

    <div class="relative z-10 flex min-h-screen min-h-[100dvh] w-full min-w-0 flex-1 flex-col">
      <AppTopBar :title="pageTitle" @toggle-menu="mobileOpen = true" />
      <main class="relative flex-1 overflow-x-hidden px-3 py-4 pb-24 sm:px-4 md:px-6 md:pb-6 lg:px-8 lg:py-6">
        <RouterView v-slot="{ Component }">
          <transition name="hms-route" mode="out-in">
            <component :is="Component" class="hms-page-enter mx-auto w-full max-w-[1600px]" />
          </transition>
        </RouterView>
      </main>
      <MobileBottomNav @open-menu="mobileOpen = true" />
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import AppSidebar from "../../components/layout/AppSidebar.vue";
import AppTopBar from "../../components/layout/AppTopBar.vue";
import MobileNav from "../../components/layout/MobileNav.vue";
import MobileBottomNav from "../../components/layout/MobileBottomNav.vue";
import { navItems } from "../../constants/navigation";

const route = useRoute();
const mobileOpen = ref(false);

const pageTitle = computed(() => {
  const match = navItems.find((n) => n.to === route.path);
  return match?.title || "Hospital Dashboard";
});

watch(() => route.path, () => {
  mobileOpen.value = false;
});
</script>
