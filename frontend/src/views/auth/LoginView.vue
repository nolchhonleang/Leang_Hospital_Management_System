<template>
  <div class="relative min-h-screen overflow-hidden bg-slate-50">
    <div class="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
    <div class="pointer-events-none absolute -right-10 bottom-10 h-96 w-96 rounded-full bg-cyan-200/30 blur-3xl" />

    <div class="relative grid min-h-screen lg:grid-cols-2">
      <section class="hms-gradient-mesh relative hidden flex-col justify-between overflow-hidden p-12 text-white lg:flex">
        <div class="absolute right-0 top-0 h-64 w-64 rounded-full bg-white/5 blur-2xl animate-float" />
        <div class="absolute bottom-20 left-10 h-32 w-32 rounded-full bg-white/10 blur-xl" />

        <div class="relative">
          <v-chip color="white" variant="flat" class="mb-6 font-semibold text-sky-900">
            <v-icon start size="16">mdi-star-four-points</v-icon>
            Enterprise Healthcare
          </v-chip>
          <h1 class="max-w-lg text-5xl font-extrabold leading-tight tracking-tight">
            Leang Hospital Management System
          </h1>
          <p class="mt-5 max-w-md text-lg leading-relaxed text-sky-100">
            Modern full-stack platform for clinical operations, billing, EMR, and real-time patient flow.
          </p>
        </div>

        <div class="relative grid gap-4 sm:grid-cols-3">
          <div v-for="feature in features" :key="feature.title" class="hms-glass rounded-2xl p-4">
            <v-icon :icon="feature.icon" class="mb-2" />
            <p class="font-bold">{{ feature.title }}</p>
            <p class="text-xs text-sky-100">{{ feature.desc }}</p>
          </div>
        </div>
      </section>

      <section class="flex items-center justify-center p-6 md:p-10">
        <v-card class="w-full max-w-md overflow-hidden rounded-3xl border-0 shadow-glow" elevation="8">
          <div class="hms-gradient px-8 py-6 text-center text-white md:hidden">
            <v-icon size="40" class="mb-2">mdi-hospital-building</v-icon>
            <p class="text-xl font-bold">Leang HMS</p>
          </div>

          <v-card-text class="px-8 pb-8 pt-6">
            <h2 class="text-2xl font-extrabold text-slate-900">Welcome back</h2>
            <p class="mb-6 text-sm text-slate-500">Sign in to access your hospital workspace</p>

            <v-alert v-if="error" type="error" variant="tonal" rounded="lg" class="mb-4" closable @click:close="error = ''">
              {{ error }}
            </v-alert>

            <div class="mb-4 flex flex-wrap gap-2">
              <v-chip
                v-for="demo in demoAccounts"
                :key="demo.email"
                size="small"
                variant="outlined"
                color="primary"
                class="cursor-pointer transition hover:bg-sky-50"
                @click="applyDemo(demo)"
              >
                {{ demo.label }}
              </v-chip>
            </div>

            <v-form @submit.prevent="onLogin">
              <v-text-field
                v-model="form.email"
                label="Email address"
                prepend-inner-icon="mdi-email-outline"
                autocomplete="email"
                class="mb-1"
              />
              <v-text-field
                v-model="form.password"
                label="Password"
                type="password"
                prepend-inner-icon="mdi-lock-outline"
                autocomplete="current-password"
                class="mb-4"
              />
              <v-btn type="submit" color="primary" block size="x-large" :loading="auth.loading" class="font-bold">
                <v-icon start>mdi-login</v-icon>
                Sign In Securely
              </v-btn>
            </v-form>

            <p class="mt-6 text-center text-xs text-slate-400">
              Protected by JWT authentication & role-based access control
            </p>
          </v-card-text>
        </v-card>
      </section>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "../../stores/auth.store";

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();
const error = ref("");

const form = reactive({ email: "admin@leanghospital.com", password: "Admin@123" });

const demoAccounts = [
  { label: "Admin", email: "admin@leanghospital.com", password: "Admin@123" },
  { label: "Doctor", email: "doctor@leanghospital.com", password: "Doctor@123" },
  { label: "Nurse", email: "nurse@leanghospital.com", password: "Nurse@123" },
  { label: "Reception", email: "receptionist@leanghospital.com", password: "Reception@123" }
];

const features = [
  { icon: "mdi-shield-check", title: "Secure", desc: "JWT + RBAC" },
  { icon: "mdi-chart-areaspline", title: "Analytics", desc: "Live KPIs" },
  { icon: "mdi-broadcast", title: "Realtime", desc: "Socket.IO queue" }
];

function applyDemo(demo) {
  form.email = demo.email;
  form.password = demo.password;
}

async function onLogin() {
  error.value = "";
  try {
    await auth.login(form);
    const redirect = route.query.redirect;
    router.push(typeof redirect === "string" && redirect.startsWith("/") ? redirect : { name: "dashboard" });
  } catch (e) {
    error.value = e?.response?.data?.message || "Login failed. Check credentials.";
  }
}
</script>
