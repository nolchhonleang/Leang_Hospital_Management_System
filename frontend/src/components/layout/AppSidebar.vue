<template>
  <aside class="relative z-10 hidden h-screen w-[17.5rem] flex-col border-r border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl md:flex">
    <div class="hms-gradient-mesh relative overflow-hidden px-6 py-7 text-white">
      <div class="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 animate-float" />
      <div class="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-white/5" />
      <div class="relative flex items-center gap-3">
        <v-avatar color="white" size="48" class="shadow-glow ring-2 ring-white/30">
          <v-icon color="primary" size="28">mdi-hospital-building</v-icon>
        </v-avatar>
        <div>
          <p class="text-lg font-extrabold tracking-tight">Leang HMS</p>
          <p class="text-xs font-medium text-sky-100/90">Enterprise Care Platform</p>
        </div>
      </div>
    </div>

    <div class="px-4 pt-4">
      <p class="px-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">Main Menu</p>
    </div>

    <nav class="flex-1 space-y-0.5 overflow-y-auto px-3 py-2">
      <RouterLink v-for="item in menu" :key="item.to" :to="item.to" class="hms-nav-link">
        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-sky-700 transition group-hover:bg-sky-100">
          <v-icon :icon="item.icon" size="20" />
        </span>
        <span class="flex-1">{{ item.title }}</span>
        <v-icon v-if="item.to === '/queue'" icon="mdi-circle" size="8" color="success" class="animate-pulse-soft" />
      </RouterLink>
    </nav>

    <div class="border-t border-slate-200/80 p-4">
      <div class="hms-card overflow-hidden p-0">
        <div class="bg-gradient-to-br from-sky-50 to-white p-4">
          <div class="flex items-center gap-3">
            <v-avatar color="primary" size="40">
              <span class="text-sm font-bold text-white">{{ initials }}</span>
            </v-avatar>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-bold text-slate-800">{{ auth.displayName }}</p>
              <v-chip size="x-small" color="primary" variant="flat" class="mt-1">{{ roleLabel }}</v-chip>
            </div>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from "vue";
import { useAuthStore } from "../../stores/auth.store";
import { getNavForRole, roleLabels } from "../../constants/navigation";

const auth = useAuthStore();
const menu = computed(() => getNavForRole(auth.role));
const roleLabel = computed(() => roleLabels[auth.role] || auth.role);
const initials = computed(() => {
  const parts = (auth.displayName || "U").split(" ");
  return parts.map((p) => p[0]).join("").slice(0, 2).toUpperCase();
});
</script>
