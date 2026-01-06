import { createApp } from "vue";
import "./assets/style.css";
import App from "./App.vue";
import router from "./router";

createApp(App)
  .use(router) // ⬅️ WAJIB
  .mount("#app");
