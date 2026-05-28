import { defineStore } from "pinia";

export const useUiStore = defineStore("ui", {
  state: () => ({
    snackbar: {
      show: false,
      message: "",
      color: "success",
      timeout: 3500
    }
  }),
  actions: {
    toast(message, color = "success") {
      this.snackbar = { show: true, message, color, timeout: 3500 };
    },
    success(message) {
      this.toast(message, "success");
    },
    error(message) {
      this.toast(message, "error");
    }
  }
});
