<template>
  <div class="login-container">
    <h2>Login Sistem Anti-Perundungan</h2>
    <form @submit.prevent="handleLogin">
      <div>
        <label>Username / NIS:</label>
        <input v-model="username" type="text" required />
      </div>
      <div v-if="role === 'student'">
        <label>Tanggal Lahir:</label>
        <input v-model="birthDate" type="date" required />
      </div>
      <div v-else>
        <label>Password:</label>
        <input v-model="password" type="password" required />
      </div>
      <div>
        <label>Peran:</label>
        <select v-model="role">
          <option value="student">Siswa</option>
          <option value="teacher_bk">Guru BK</option>
          <option value="teacher_wali">Wali Kelas</option>
          <option value="admin">Admin Sekolah</option>
          <option value="system_admin">Admin Sistem</option>
        </select>
      </div>
      <button type="submit">Masuk</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'LoginView',
  data() {
    return {
      username: '',
      password: '',
      birthDate: '',
      role: 'student',
      loading: false,
      error: ''
    }
  },
  methods: {
    async handleLogin() {
      this.loading = true;
      this.error = '';
      try {
        const payload = { username: this.username, role: this.role };
        if (this.role === 'student') {
          payload.birth_date = this.birthDate;
        } else {
          payload.password = this.password;
        }
        const res = await axios.post('http://localhost:5000/api/auth/login', payload);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.user.role);
        if (this.role === 'student') {
          this.$router.push('/siswa/dashboard');
        } else if (this.role === 'system_admin') {
          this.$router.push('/admin/whatsapp');
        } else {
          this.$router.push('/guru/dashboard');
        }
      } catch (e) {
        this.error = e.response?.data?.message || 'Login gagal';
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}
</style>
