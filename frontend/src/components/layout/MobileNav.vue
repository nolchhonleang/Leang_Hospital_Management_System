<template>
  <v-navigation-drawer v-model="open" temporary location="left" width="300" class="md:hidden">
    <div class="hms-gradient-mesh px-5 py-6 text-white">
      <div class="flex items-center gap-3">
        <v-avatar color="white" size="40">
          <v-icon color="primary">mdi-hospital-building</v-icon>
        </v-avatar>
        <div>
          <p class="font-bold">Leang HMS</p>
          <p class="text-xs text-sky-100">Mobile Menu</p>
        </div>
      </div>
    </div>
    <nav class="space-y-1 p-3">
      <RouterLink
        v-for="item in menu"
        :key="item.to"
        :to="item.to"
        class="hms-nav-link"
        @click="open = false"
      >
        <v-icon :icon="item.icon" size="20" />
        <span>{{ item.title }}</span>
      </RouterLink>
    </nav>
  </v-navigation-drawer>
</template>

<script setup>
import { computed } from "vue";
import { useAuthStore } from "../../stores/auth.store";
import { getNavForRole } from "../../constants/navigation";

const open = defineModel({ type: Boolean, default: false });
const auth = useAuthStore();
const menu = computed(() => getNavForRole(auth.role));
</script>
