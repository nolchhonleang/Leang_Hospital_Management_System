<template>
  <header class="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
    <div class="flex items-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 md:px-6 md:py-3">
      <v-btn class="shrink-0 md:hidden" icon variant="text" aria-label="Open menu" @click="$emit('toggle-menu')">
        <v-icon>mdi-menu</v-icon>
      </v-btn>

      <div class="min-w-0 flex-1">
        <div class="hidden items-center gap-1 text-xs text-slate-500 sm:flex">
          <v-icon size="14">mdi-home-outline</v-icon>
          <span class="truncate">Leang Hospital</span>
          <v-icon size="12">mdi-chevron-right</v-icon>
          <span class="truncate font-medium text-sky-700">{{ title }}</span>
        </div>
        <h1 class="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl md:text-2xl">{{ title }}</h1>
      </div>

      <div class="flex shrink-0 items-center gap-0.5 sm:gap-1">
        <v-btn icon variant="text" size="small" class="hidden sm:flex" aria-label="Toggle theme" @click="toggleTheme">
          <v-icon size="22">{{ isDark ? "mdi-white-balance-sunny" : "mdi-weather-night" }}</v-icon>
        </v-btn>

        <v-menu location="bottom end" :close-on-content-click="false">
          <template #activator="{ props }">
            <v-btn v-bind="props" icon variant="text" size="small" aria-label="Notifications">
              <v-badge v-if="notifications.unreadCount" :content="notifications.unreadCount" color="error" dot>
                <v-icon size="22">mdi-bell-outline</v-icon>
              </v-badge>
              <v-icon v-else size="22">mdi-bell-outline</v-icon>
            </v-btn>
          </template>
          <v-card :width="menuWidth" class="rounded-2xl shadow-glow max-h-[70vh] overflow-y-auto">
            <v-card-title class="d-flex align-center justify-space-between py-3 text-base font-bold">
              Notifications
              <v-chip size="x-small" color="primary" variant="tonal">{{ notifications.items.length }}</v-chip>
            </v-card-title>
            <v-divider />
            <v-list density="compact">
              <v-list-item
                v-for="n in notifications.items.slice(0, 8)"
                :key="n.id"
                :title="n.title"
                :subtitle="n.message"
                prepend-icon="mdi-bell-ring-outline"
              />
              <v-list-item v-if="!notifications.items.length" title="All caught up" subtitle="No new notifications" />
            </v-list>
          </v-card>
        </v-menu>

        <v-menu location="bottom end">
          <template #activator="{ props }">
            <v-btn v-bind="props" variant="text" class="min-w-0 rounded-xl px-1 sm:px-2" aria-label="Account menu">
              <v-avatar color="primary" size="32" class="sm:mr-1">
                <span class="text-[10px] font-bold text-white sm:text-xs">{{ initials }}</span>
              </v-avatar>
              <span class="hidden max-w-[120px] truncate font-semibold text-slate-800 lg:inline">{{ auth.displayName }}</span>
              <v-icon class="hidden sm:inline" end size="18">mdi-chevron-down</v-icon>
            </v-btn>
          </template>
          <v-list density="compact" rounded="lg" min-width="200">
            <v-list-item prepend-icon="mdi-account-circle" title="Profile" to="/settings" />
            <v-list-item prepend-icon="mdi-white-balance-sunny" title="Theme" class="sm:hidden" @click="toggleTheme" />
            <v-divider class="my-1" />
            <v-list-item prepend-icon="mdi-logout" title="Logout" base-color="error" @click="logout" />
          </v-list>
        </v-menu>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useTheme, useDisplay } from "vuetify";
import { useAuthStore } from "../../stores/auth.store";
import { useNotificationStore } from "../../stores/notification.store";

defineProps({
  title: { type: String, default: "Dashboard" }
});

defineEmits(["toggle-menu"]);

const router = useRouter();
const theme = useTheme();
const { mobile } = useDisplay();
const auth = useAuthStore();
const notifications = useNotificationStore();

const menuWidth = computed(() => (mobile.value ? Math.min(window.innerWidth - 24, 340) : 340));
const isDark = computed(() => theme.global.current.value.dark);
const initials = computed(() => {
  const parts = (auth.displayName || "U").split(" ");
  return parts.map((p) => p[0]).join("").slice(0, 2).toUpperCase();
});

function toggleTheme() {
  theme.global.name.value = isDark.value ? "light" : "dark";
}

function logout() {
  auth.logout();
  router.push({ name: "login" });
}

onMounted(() => notifications.fetchNotifications());
</script>
