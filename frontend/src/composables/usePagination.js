import { reactive, computed } from "vue";

export function usePagination(initialLimit = 10) {
  const state = reactive({
    page: 1,
    limit: initialLimit,
    total: 0,
    totalPages: 1
  });

  const canPrev = computed(() => state.page > 1);
  const canNext = computed(() => state.page < state.totalPages);

  function applyMeta(pagination) {
    if (!pagination) return;
    state.page = pagination.page;
    state.limit = pagination.limit;
    state.total = pagination.total;
    state.totalPages = pagination.totalPages;
  }

  function nextPage() {
    if (canNext.value) state.page += 1;
  }

  function prevPage() {
    if (canPrev.value) state.page -= 1;
  }

  return { state, canPrev, canNext, applyMeta, nextPage, prevPage };
}
