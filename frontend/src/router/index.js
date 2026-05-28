import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth.store";
import { canAccessRoute } from "../composables/useRoleAccess";

const routes = [
  { path: "/login", name: "login", component: () => import("../views/auth/LoginView.vue"), meta: { guest: true } },
  {
    path: "/",
    component: () => import("../views/dashboard/DashboardLayout.vue"),
    meta: { auth: true },
    children: [
      { path: "", name: "dashboard", component: () => import("../views/dashboard/HomeDashboard.vue") },
      { path: "patients", name: "patients", component: () => import("../views/patients/PatientsView.vue") },
      { path: "appointments", name: "appointments", component: () => import("../views/appointments/AppointmentsView.vue") },
      { path: "medical-records", name: "medical-records", component: () => import("../views/emr/MedicalRecordsView.vue") },
      { path: "billing", name: "billing", component: () => import("../views/billing/BillingView.vue") },
      { path: "queue", name: "queue", component: () => import("../views/queue/QueueView.vue") },
      { path: "settings", name: "settings", component: () => import("../views/settings/SettingsView.vue") }
    ]
  },
  { path: "/:pathMatch(.*)*", redirect: "/" }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: "smooth" };
  }
});

router.beforeEach(async (to) => {
  const authStore = useAuthStore();

  if (!authStore.bootstrapped) {
    await authStore.bootstrap();
  }

  if (to.meta.auth && !authStore.isAuthenticated) {
    return { name: "login", query: { redirect: to.fullPath } };
  }

  if (to.name === "login" && authStore.isAuthenticated) {
    return { name: "dashboard" };
  }

  if (to.meta.auth && to.name && !canAccessRoute(authStore.role, to.name)) {
    return { name: "dashboard" };
  }

  return true;
});

export default router;
