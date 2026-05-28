import { defineStore } from "pinia";
import { api } from "../services/api";

export const useNotificationStore = defineStore("notifications", {
  state: () => ({
    items: [],
    loading: false
  }),
  getters: {
    unreadCount: (state) => state.items.filter((n) => !n.is_read).length
  },
  actions: {
    async fetchNotifications() {
      this.loading = true;
      try {
        const { data } = await api.get("/notifications");
        this.items = data.data || [];
      } catch {
        this.items = [];
      } finally {
        this.loading = false;
      }
    },
    pushRealtime(payload) {
      this.items.unshift({
        id: crypto.randomUUID(),
        title: payload.title,
        message: payload.message,
        is_read: false,
        created_at: new Date().toISOString()
      });
    }
  }
});
