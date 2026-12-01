<template>
  <div class="assessment-working">
    <h1>Pengerjaan Asesmen</h1>
    <div v-if="loading">Memuat soal...</div>
    <div v-else-if="questions.length === 0">Tidak ada soal tersedia.</div>
    <div v-else>
      <div class="question-card" v-for="(q, idx) in questions" :key="q.id">
        <p class="question-text">{{ idx + 1 }}. {{ q.question_text }}</p>
        <div class="options">
          <label v-for="n in 5" :key="n">
            <input type="radio" :name="'q_' + q.id" :value="n" v-model="answers[q.id]" />
            {{ n }}
          </label>
        </div>
      </div>
      <button class="submit-btn" @click="submit" :disabled="submitting">
        {{ submitting ? 'Mengirim...' : 'Selesai' }}
      </button>
      <p v-if="message" class="result-message">{{ message }}</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'AssessmentWorking',
  data() {
    return {
      loading: true,
      submitting: false,
      questions: [],
      answers: {},
      message: ''
    };
  },
  async mounted() {
    const token = localStorage.getItem('token');
    try {
      const res = await axios.get('http://localhost:5000/api/assessments/questions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      this.questions = res.data;
    } catch (e) {
      this.message = 'Gagal memuat soal';
    } finally {
      this.loading = false;
    }
  },
  methods: {
    async submit() {
      this.submitting = true;
      const token = localStorage.getItem('token');
      const answers = this.questions.map(q => ({
        question_id: q.id,
        score: this.answers[q.id] || 0
      }));
      try {
        const res = await axios.post('http://localhost:5000/api/assessments/submit', {
          period_id: 3,
          answers
        }, { headers: { Authorization: `Bearer ${token}` } });
        this.message = res.data.message;
      } catch (e) {
        this.message = e.response?.data?.message || 'Gagal mengirim asesmen';
      } finally {
        this.submitting = false;
      }
    }
  }
};
</script>

<style scoped>
.assessment-working {
  padding: 24px;
  max-width: 800px;
  margin: 0 auto;
}
.question-card {
  margin-bottom: 24px;
  padding: 16px;
  border-radius: 12px;
  background: #f9f9f9;
}
.question-text {
  font-weight: bold;
  margin-bottom: 12px;
}
.options {
  display: flex;
  gap: 16px;
}
.submit-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  background: #4a6cf7;
  color: white;
  font-size: 1rem;
  cursor: pointer;
}
.result-message {
  margin-top: 16px;
  font-weight: bold;
}
</style>
