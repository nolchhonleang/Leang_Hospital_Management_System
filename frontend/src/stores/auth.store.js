import { defineStore } from "pinia";
import { api } from "../services/api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null,
    token: localStorage.getItem("lhms_token") || null,
    loading: false,
    bootstrapped: false
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
    role: (state) => state.user?.role || "admin",
    displayName: (state) => state.user?.fullName || "User"
  },
  actions: {
    async bootstrap() {
      if (!this.token) {
        this.bootstrapped = true;
        return;
      }
      try {
        const { data } = await api.get("/auth/me");
        this.user = data.user;
      } catch {
        this.logout();
      } finally {
        this.bootstrapped = true;
      }
    },
    async login(payload) {
      this.loading = true;
      try {
        const { data } = await api.post("/auth/login", payload);
        this.token = data.token;
        this.user = data.user;
        localStorage.setItem("lhms_token", data.token);
        return data.user;
      } finally {
        this.loading = false;
      }
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem("lhms_token");
    }
  }
});
