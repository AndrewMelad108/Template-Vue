import "./tailwind.css";
import "./assets/main.css";
import "material-icons/iconfont/material-icons.css";
import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);
app.use(createPinia());
app.use(router);
//vue-i18n
import i18n from "@/i18n";
app.use(i18n);
app.mount("#app");
