<template>
  <div class="dav">
   <h1>📊 Dashboard</h1>
   <router-link to="/absen" class="btn-migrate">
     Absen
   </router-link>
   <router-link to="/laporan-harian" class="btn-migrate">
     history
   </router-link>
   <router-link to="/laporan-kerjaan" class="btn-migrate">
     Lapor Kerjaan
   </router-link>
   </div>  
  <div class="dashboard">
    <div class="stats">
      <div class="card">
        <p>Total Hadir Hari Ini</p>
        <h2>{{ total }}</h2>
      </div>

      <div class="card">
        <p>Sudah Pulang</p>
        <h2>{{ checkedOut }}</h2>
      </div>

      <div class="card">
        <p>Belum Pulang</p>
        <h2>{{ notCheckedOut }}</h2>
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {

  data() {
    return {
      attendances: []
    };
  },
  computed: {
    total() {
      return this.attendances.length;
    },
    checkedOut() {
      return this.attendances.filter(a => a.check_out).length;
    },
    notCheckedOut() {
      return this.attendances.filter(a => !a.check_out).length;
    }
  },
  async mounted() {
    const res = await api.get("/attendance/today");
    this.attendances = res.data;
  }
};
</script>

<style>
.dashboard {
  padding: 30px;
  gap: 10px;
  display: grid;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.card {
  background: linear-gradient(135deg, #0c3e53, #001225);
  color: white;
  padding: 24px;
  border-radius: 16px;
}
.dav{
  display: flex;
  gap: 10px;
  background-color: white;
}


</style>
