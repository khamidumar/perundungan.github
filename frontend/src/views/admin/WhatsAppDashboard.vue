<template>
  <div class="admin-whatsapp">
    <h1>Dashboard Admin Sistem - WhatsApp Pusat</h1>
    <p>Status koneksi, antrean, dan persetujuan pengiriman ulang.</p>
    <div>
      <h3>Status Koneksi</h3>
      <pre>{{ status }}</pre>
    </div>
    <div>
      <h3>Antrean Notifikasi</h3>
      <pre>{{ queue }}</pre>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'AdminWhatsAppDashboard',
  data() {
    return {
      status: null,
      queue: []
    };
  },
  async mounted() {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };
      const statusRes = await axios.get('http://localhost:5000/api/admin/whatsapp/status', { headers });
      this.status = statusRes.data;
      const queueRes = await axios.get('http://localhost:5000/api/admin/whatsapp/antrean', { headers });
      this.queue = queueRes.data;
    } catch (error) {
      console.error('Gagal memuat data admin WhatsApp:', error.message);
    }
  }
};
</script>

<style scoped>
.admin-whatsapp {
  padding: 20px;
}
</style>
