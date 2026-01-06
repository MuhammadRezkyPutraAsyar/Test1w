<template>
  <!-- Navigation -->
  <div class="bungkus">
    <router-link to="/laporan-harian" class="btn-migrate"
    active-class="active">
      History
    </router-link>
    <router-link to="/laporan-kerjaan" class="btn-migrate" active-class="active">
      Laporan Kerjaan
    </router-link>
  </div>

  <!-- Page -->
  <div class="page fade-slide">
    <h1 class="title">Laporan Harian</h1>
    <p class="hari">{{ today }}</p>

    <!-- Form -->
    <form @submit.prevent="submitReport" class="card card-animate">
      <label>Apa yang dikerjakan hari ini?</label>
      <textarea v-model="form.description" required />

      <div class="row">
        <div>
          <label>Jam Mulai</label>
          <input type="time" v-model="form.start_time" required />
        </div>

        <div>
          <label>Jam Selesai</label>
          <input type="time" v-model="form.end_time" required />
        </div>
      </div>

      <label>Upload Bukti (opsional)</label>
      <input type="file" @change="handleFile" />

      <button type="submit">Simpan Laporan</button>
    </form>

    <!-- List -->
    <div class="card card-animate delay-1">
      <h3>Laporan Hari Ini</h3>

      <div v-if="reports.length === 0" class="empty">
        Belum ada laporan hari ini
      </div>

      <transition-group v-else name="list" tag="ul">
        <li v-for="report in reports" :key="report.id">
          <strong>{{ report.start_time }} - {{ report.end_time }}</strong>
          <p>{{ report.description }}</p>

          <img
            v-if="report.image"
            :src="report.image"
            class="preview"
          />
        </li>
      </transition-group>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  name: "DailyReport",
  data() {
    return {
      today: new Date().toLocaleDateString("id-ID"),
      reports: [],
      form: {
        description: "",
        start_time: "",
        end_time: "",
        image: null,
      },
    };
  },
  mounted() {
    this.fetchReports();
  },
  methods: {
    handleFile(e) {
      this.form.image = e.target.files[0];
    },

    async submitReport() {
      const formData = new FormData();
      formData.append("description", this.form.description);
      formData.append("start_time", this.form.start_time);
      formData.append("end_time", this.form.end_time);

      if (this.form.image) {
        formData.append("image", this.form.image);
      }

      await api.post("/daily-reports", formData);

      this.form = {
        description: "",
        start_time: "",
        end_time: "",
        image: null,
      };

      this.fetchReports();
    },

    async fetchReports() {
      const res = await api.get("/daily-reports/today");
      this.reports = res.data;
    },
  },
};
</script>

<style scoped>
/* ===== PAGE ===== */
.page {
  background: #fff;
  max-width: 1000px;
  margin: 40px auto;
  padding: 28px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,.08);
}

/* ===== HEADER ===== */
.title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
}

.hari {
  text-align: center;
  margin-bottom: 24px;
  font-size: 16px;
  color: #6b7280;
}

/* ===== NAV ===== */
.bungkus {
  max-width: 1000px;
  margin: 20px auto 12px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

.btn-migrate {
  flex: unset;
  padding: 6px 14px;
  font-size: 13px;
  border-radius: 999px;
  background: #eef2ff;
  color: #4f46e5;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-migrate:hover {
  background: #e0e7ff;
  transform: translateY(-1px);
  box-shadow: none;
}
.btn-migrate.active {
  background: #4f46e5;
  color: white;
}


/* ===== CARD ===== */
.card {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 24px;
  transition: transform .2s ease, box-shadow .2s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 25px rgba(0,0,0,.08);
}

/* ===== FORM ===== */
label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
}

textarea,
input[type="time"],
input[type="file"] {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #d1d5db;
  margin-bottom: 16px;
}

textarea:focus,
input:focus {
  outline: none;
  border-color: #667eea;
}

.row {
  display: flex;
  gap: 16px;
}

.row > div {
  flex: 1;
}

button {
  width: 100%;
  padding: 12px;
  border-radius: 14px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  color: white;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  transition: transform .2s ease;
}

button:hover {
  transform: scale(1.02);
}

/* ===== LIST ===== */
ul {
  list-style: none;
  padding: 0;
}

li {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 12px;
}

li strong {
  color: #4f46e5;
}

.preview {
  margin-top: 10px;
  max-width: 160px;
  border-radius: 10px;
}

/* ===== EMPTY ===== */
.empty {
  color: #9ca3af;
  text-align: center;
  padding: 16px;
}

/* ===== ANIMATION ===== */
.fade-slide {
  animation: fadeSlide .6s ease-out;
}

@keyframes fadeSlide {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.card-animate {
  opacity: 0;
  animation: fadeUp .5s ease forwards;
}

.delay-1 {
  animation-delay: .15s;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ===== LIST TRANSITION ===== */
.list-enter-active,
.list-leave-active {
  transition: all .35s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.list-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
