<template>
  <div>
    <!-- Desktop / tablet table -->
    <div class="hidden overflow-x-auto md:block">
      <v-data-table
        :headers="headers"
        :items="items"
        :loading="loading"
        hide-default-footer
        class="rounded-xl border border-slate-100"
        hover
      >
        <template v-for="(_, name) in $slots" #[name]="slotData">
          <slot :name="name" v-bind="slotData" />
        </template>
        <template #no-data>
          <slot name="no-data">
            <EmptyState :icon="emptyIcon" :title="emptyTitle" :description="emptyDescription" />
          </slot>
        </template>
      </v-data-table>
    </div>

    <!-- Mobile card list -->
    <div class="space-y-3 md:hidden">
      <div v-if="loading">
        <LoadingSkeleton :rows="4" />
      </div>
      <template v-else-if="items.length">
        <v-card
          v-for="(item, index) in items"
          :key="item.id || index"
          class="hms-card overflow-hidden"
          @click="$emit('row-click', item)"
        >
          <v-card-text class="p-4">
            <slot name="mobile-card" :item="item">
              <div v-for="field in mobileFields" :key="field.key" class="flex justify-between gap-2 border-b border-slate-50 py-2 last:border-0">
                <span class="text-xs font-semibold uppercase tracking-wide text-slate-400">{{ field.label }}</span>
                <span class="max-w-[60%] truncate text-right text-sm font-medium text-slate-800">
                  {{ formatField(item, field) }}
                </span>
              </div>
            </slot>
          </v-card-text>
        </v-card>
      </template>
      <slot v-else name="no-data">
        <EmptyState :icon="emptyIcon" :title="emptyTitle" :description="emptyDescription" />
      </slot>
    </div>
  </div>
</template>

<script setup>
import EmptyState from "./EmptyState.vue";
import LoadingSkeleton from "./LoadingSkeleton.vue";

defineProps({
  headers: { type: Array, required: true },
  items: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  mobileFields: { type: Array, default: () => [] },
  emptyIcon: { type: String, default: "mdi-inbox-outline" },
  emptyTitle: { type: String, default: "No records" },
  emptyDescription: { type: String, default: "Nothing to display yet." }
});

defineEmits(["row-click"]);

function formatField(item, field) {
  const val = item[field.key];
  if (field.format === "date" && val) return new Date(val).toLocaleString();
  if (field.format === "money" && val != null) return `$${Number(val).toFixed(2)}`;
  return val ?? "—";
}
</script>
