<template>
  <div class="container">
    <h1> Aplikasi Absensi</h1>

    <div class="form">
      <input
        v-model="name"
        type="text"
        placeholder="Masukkan nama karyawan"
      />
      <button class="btn-in" @click="checkIn">
        Absen Masuk
      </button>
    </div>

    <table>
      <thead>
        <tr>
          <th>Nama</th>
          <th>Tanggal</th>
          <th>Masuk</th>
          <th>Pulang</th>
          <th>Aksi</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="a in attendances" :key="a.id">
          <td>{{ a.name }}</td>
          <td>{{ a.date }}</td>

          <td>
            <span v-if="a.check_in" class="badge badge-in">
              {{ a.check_in }}
            </span>
            <span v-else class="empty">—</span>
          </td>

          <td>
            <span v-if="a.check_out" class="badge badge-out">
              {{ a.check_out }}
            </span>
            <span v-else class="empty">—</span>
          </td>

          <td>
            <button
              v-if="!a.check_out"
              class="btn-out"
              @click="checkOut(a.id)"
            >
              Absen Pulang
            </button>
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
      name: "",
      attendances: []
    };
  },
  methods: {
    async loadData() {
      const res = await api.get("/attendance");
      this.attendances = res.data;
    },
    async checkIn() {
      if (!this.name) {
        alert("Nama wajib diisi");
        return;
      }

      await api.post("/attendance/check-in", {
     name: this.name,
     timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      });

      this.name = "";
      this.loadData();
    },
    async checkOut(id) {
  const res = await api.put(`/attendance/check-out/${id}`, {
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  });

  const index = this.attendances.findIndex(a => a.id === id);
  if (index !== -1) {
    this.attendances[index] = res.data;
  }
}

  },
  mounted() {
    this.loadData();
  }
};
</script>
