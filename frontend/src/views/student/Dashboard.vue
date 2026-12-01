<template>
  <div class="student-dashboard">
    <header class="dashboard-header">
      <h1>Halo, Siswa! 👋</h1>
      <p>Pusat Asesmen & Edukasi</p>
    </header>
    <nav class="menu-grid">
      <button class="menu-card" @click="activeTab = 'beranda'">🏠 Beranda & Status</button>
      <button class="menu-card" @click="activeTab = 'dukungan'">💬 Pojok Dukungan</button>
      <button class="menu-card" @click="activeTab = 'riwayat'">📅 Riwayat Pengerjaan</button>
      <button class="menu-card" @click="activeTab = 'edukasi'">📚 Edukasi & Bantuan</button>
    </nav>
    <section class="content-area">
      <p v-if="activeTab === 'beranda'">
        Status asesmen minggu ini: ⏳ Belum Diisi
        <br />
        <button class="start-btn" @click="$router.push('/siswa/asesmen/pengerjaan')">Mulai Asesmen</button>
      </p>
      <p v-if="activeTab === 'dukungan'">Pojok Dukungan (chat dengan Guru BK/Wali Kelas)</p>
      <p v-if="activeTab === 'riwayat'">Riwayat pengerjaan (hanya tanggal & status)</p>
      <p v-if="activeTab === 'edukasi'">Artikel & materi anti-perundungan</p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'StudentDashboard',
  data() {
    return {
      activeTab: 'beranda'
    };
  }
};
</script>

<style scoped>
.student-dashboard {
  padding: 24px;
  max-width: 960px;
  margin: 0 auto;
}
.dashboard-header {
  text-align: center;
  margin-bottom: 24px;
}
.dashboard-header h1 {
  font-size: 2rem;
  margin: 0;
}
.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}
.menu-card {
  padding: 20px;
  border: none;
  border-radius: 16px;
  background: #f0f4ff;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.15s ease, background 0.15s ease;
}
.menu-card:hover {
  transform: translateY(-2px);
  background: #e0eaff;
}
.content-area {
  padding: 16px;
  border-radius: 12px;
  background: #fafafa;
}
.start-btn {
  margin-top: 12px;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  background: #4a6cf7;
  color: white;
  cursor: pointer;
}
</style>
