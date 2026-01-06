<template>
  <div class="container">
    <h1>📊 Laporan Harian</h1>
    <p class="date">{{ today }}</p>
    <!-- Summary -->
    <div class="summary">
      <div class="card">
        <h3>Total Hadir</h3>
        <p>{{ attendances.length }}</p>
      </div>

      <div class="card">
        <h3>Sudah Pulang</h3>
        <p>{{ checkedOut }}</p>
      </div>

      <div class="card">
        <h3>Belum Pulang</h3>
        <p>{{ notCheckedOut }}</p>
      </div>
    </div>

    <!-- Table -->
    <table>
      <thead>
        <tr>
          <th>Nama</th>
          <th>Masuk</th>
          <th>Pulang</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="a in attendances" :key="a.id">
          <td>{{ a.name }}</td>
          <td>{{ a.check_in }}</td>
          <td>{{ a.check_out || '—' }}</td>
          <td>
            <span
              class="badge"
              :class="a.check_out ? 'badge-out' : 'badge-in'"
            >
              {{ a.check_out ? 'Pulang' : 'Hadir' }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      attendances: [],
      today: new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    };
  },
  computed: {
    checkedOut() {
      return this.attendances.filter(a => a.check_out).length;
    },
    notCheckedOut() {
      return this.attendances.filter(a => !a.check_out).length;
    }
  },
  async mounted() {
    const res = await api.get("/attendance/today", {
     params: {
     timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  }
});

    this.attendances = res.data;
  }
};
</script>

<style>
    .date {
  text-align: center;
  color: #64748b;
  margin-bottom: 28px;
}

.summary {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.card {
  background: linear-gradient(135deg, #0c3e53, #001225);
  color: white;
  padding: 22px;
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(0, 18, 37, 0.4);
}

.card h3 {
  font-size: 14px;
  font-weight: 600;
  opacity: 0.85;
  margin-bottom: 8px;
}

.card p {
  font-size: 28px;
  font-weight: 800;
}

@media (max-width: 768px) {
  .summary {
    grid-template-columns: 1fr;
  }
}
.btn-migrate{
  font-size: medium;
  padding: 10px;
  border-radius:12px;
  margin-bottom:10vh;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  font-weight: bold;
}

.bungkus{
  display: flex;
  flex-direction: row;
  gap: 10px;

}

.container{
  border-radius: 20px;
  color: white;
}


</style>