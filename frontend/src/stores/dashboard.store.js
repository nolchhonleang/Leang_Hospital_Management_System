import { defineStore } from "pinia";
import { api } from "../services/api";

export const useDashboardStore = defineStore("dashboard", {
  state: () => ({
    analytics: {
      totalPatients: 0,
      upcomingAppointments: 0,
      revenue: 0,
      totalDoctors: 0,
      occupiedBeds: 0,
      monthlyRevenue: [],
      appointmentTrend: [],
      recentActivity: []
    },
    queueUpdate: null,
    loading: false
  }),
  actions: {
    async loadAnalytics() {
      this.loading = true;
      try {
        const { data } = await api.get("/analytics/dashboard");
        this.analytics = data.data;
      } finally {
        this.loading = false;
      }
    },
    setQueueUpdate(payload) {
      this.queueUpdate = payload;
    }
  }
});
