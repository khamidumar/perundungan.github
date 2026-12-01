<template>
  <div class="teacher-dashboard">
    <h1>Dashboard Pemantauan Guru</h1>
    <p>Pemantauan Indikasi & Tindak Lanjut Perundungan</p>

    <section class="notifications-section">
      <h2>Notifikasi</h2>
      <div v-if="loading">Memuat notifikasi...</div>
      <div v-else-if="notifications.length === 0">Tidak ada notifikasi.</div>
      <ul v-else class="notification-list">
        <li v-for="n in notifications" :key="n.id" class="notification-item">
          <div>
            <strong>{{ n.notification_level }}</strong> — Status: {{ n.delivery_status }}
            <br />
            <small>Kode: NTF-{{ n.id }}</small>
          </div>
          <button
            v-if="n.delivery_status !== 'Acknowledged'"
            class="ack-btn"
            @click="acknowledge(n.id)"
          >
            Konfirmasi
          </button>
          <span v-else class="acknowledged-badge">✅ Dikonfirmasi</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'TeacherDashboard',
  data() {
    return {
      loading: true,
      notifications: []
    };
  },
  async mounted() {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get('http://localhost:5000/api/notifications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      this.notifications = res.data;
    } catch (e) {
      console.error('Gagal memuat notifikasi:', e.response?.data?.message || e.message);
    } finally {
      this.loading = false;
    }
  },
  methods: {
    async acknowledge(notificationId) {
      const token = localStorage.getItem('token');
      try {
        await axios.post('http://localhost:5000/api/notifications/acknowledge', {
          notification_id: notificationId,
          source: 'Dashboard'
        }, { headers: { Authorization: `Bearer ${token}` } });
        const n = this.notifications.find(x => x.id === notificationId);
        if (n) n.delivery_status = 'Acknowledged';
      } catch (e) {
        console.error('Gagal konfirmasi:', e.response?.data?.message || e.message);
      }
    }
  }
};
</script>

<style scoped>
.teacher-dashboard {
  padding: 20px;
}
.notifications-section {
  margin-top: 24px;
}
.notification-list {
  list-style: none;
  padding: 0;
}
.notification-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 8px;
}
.ack-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background: #4a6cf7;
  color: white;
  cursor: pointer;
}
.acknowledged-badge {
  color: green;
  font-weight: bold;
}
</style>
