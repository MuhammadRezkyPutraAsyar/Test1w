import { createRouter, createWebHistory } from "vue-router";

// import halaman
import Home from "../components/Attendance.vue";
import DailyReport from "../components/DailyReport.vue";
import LaporanHarian from "../components/LaporanHarian.vue";
import Dashboard from "../components/HelloWorld.vue";

const routes = [
  {
    path: "/absen",
    name: "absen",
    component: Home,
  },
  {
    path: "/",
    name: "Dashboard",
    component: Dashboard, // ⬅️ ROUTE BARU
  },
  {
    path: "/laporan-harian",
    name: "LaporanHarian",
    component: DailyReport,
  },
  {
    path: "/laporan-kerjaan",
    name: "LaporanKerjaan",
    component: LaporanHarian,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

//ini push pertama
