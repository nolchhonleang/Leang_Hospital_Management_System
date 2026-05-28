<template>
  <nav class="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/90 bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] pt-1 backdrop-blur-xl md:hidden">
    <div class="flex items-stretch justify-around">
      <RouterLink
        v-for="item in primaryItems"
        :key="item.to"
        :to="item.to"
        class="flex min-h-[52px] min-w-[56px] flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[10px] font-semibold transition"
        :class="isActive(item.to) ? 'text-sky-700' : 'text-slate-500'"
      >
        <v-icon :icon="item.icon" :color="isActive(item.to) ? 'primary' : undefined" size="22" />
        <span class="truncate max-w-full">{{ shortTitle(item.title) }}</span>
      </RouterLink>
      <button
        type="button"
        class="flex min-h-[52px] min-w-[56px] flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1 text-[10px] font-semibold text-slate-500"
        @click="$emit('open-menu')"
      >
        <v-icon icon="mdi-dots-horizontal" size="22" />
        <span>More</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useAuthStore } from "../../stores/auth.store";
import { getNavForRole } from "../../constants/navigation";

defineEmits(["open-menu"]);

const route = useRoute();
const auth = useAuthStore();

const primaryItems = computed(() => {
  const all = getNavForRole(auth.role);
  const priority = ["/", "/patients", "/appointments", "/queue", "/billing", "/settings"];
  const picked = [];
  for (const p of priority) {
    const found = all.find((i) => i.to === p);
    if (found && picked.length < 4) picked.push(found);
  }
  return picked;
});

function isActive(path) {
  if (path === "/") return route.path === "/";
  return route.path.startsWith(path);
}

function shortTitle(title) {
  if (title.length <= 10) return title;
  if (title === "Medical Records") return "EMR";
  if (title === "Appointments") return "Appts";
  return title.split(" ")[0];
}
</script>
