import { createApp } from "vue";
import { createPinia } from "pinia";
import { io } from "socket.io-client";

//import App from './App.vue'
import AboutPAge from "./pages/about/AboutPage.vue";
import router from "./router";

const app = createApp(AboutPAge);
const socket = io("http://localhost:3000");

app.provide("socket", socket);
app.use(createPinia());
app.use(router);
app.use(AboutPAge);

app.mount("#app");
