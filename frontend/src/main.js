import { createApp } from "vue";
import { createPinia } from "pinia";
import { createVuetify } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi";
import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

import App from "./App.vue";
import router from "./router";
import { useAuthStore } from "./stores/auth.store";
import "./style.css";

const app = createApp(App);
const pinia = createPinia();
const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: { mdi }
  },
  defaults: {
    VBtn: { rounded: "lg", elevation: 0 },
    VCard: { rounded: "xl", elevation: 0 },
    VTextField: { variant: "outlined", density: "comfortable", rounded: "lg" },
    VSelect: { variant: "outlined", density: "comfortable", rounded: "lg" },
    VTextarea: { variant: "outlined", density: "comfortable", rounded: "lg" },
    VChip: { rounded: "lg" }
  },
  theme: {
    defaultTheme: "light",
    themes: {
      light: {
        colors: {
          primary: "#0369a1",
          secondary: "#0ea5e9",
          accent: "#38bdf8",
          surface: "#ffffff",
          background: "#f1f5f9",
          success: "#10b981",
          warning: "#f59e0b",
          error: "#ef4444"
        }
      },
      dark: {
        colors: {
          primary: "#38bdf8",
          secondary: "#0ea5e9",
          background: "#0f172a",
          surface: "#1e293b"
        }
      }
    }
  }
});

app.use(pinia);
app.use(router);
app.use(vuetify);

const auth = useAuthStore(pinia);
auth.bootstrap().finally(() => {
  app.mount("#app");
});
