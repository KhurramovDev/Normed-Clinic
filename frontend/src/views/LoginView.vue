<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-logo">
        <span class="logo-text">normed<span class="logo-plus">+</span></span>
        <p>Admin Panel</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <h2>Tizimga kirish</h2>

        <div class="login-group">
          <label for="login-user">Foydalanuvchi nomi</label>
          <div class="login-input-wrap">
            <span class="login-icon">👤</span>
            <input
              id="login-user"
              v-model="form.username"
              type="text"
              placeholder="admin"
              autocomplete="username"
              :class="{ error: errorMsg }"
              required
            />
          </div>
        </div>

        <div class="login-group">
          <label for="login-pass">Parol</label>
          <div class="login-input-wrap">
            <span class="login-icon">🔒</span>
            <input
              id="login-pass"
              v-model="form.password"
              :type="showPass ? 'text' : 'password'"
              placeholder="••••••••"
              autocomplete="current-password"
              :class="{ error: errorMsg }"
              required
            />
            <button type="button" class="pass-toggle" @click="showPass = !showPass">
              {{ showPass ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>

        <div v-if="errorMsg" class="login-error">
          ❌ {{ errorMsg }}
        </div>

        <button type="submit" class="login-btn" :disabled="loading">
          <span v-if="loading">⏳ Kirish...</span>
          <span v-else>🔐 Kirish</span>
        </button>

        <RouterLink to="/" class="login-back">← Asosiy saytga qaytish</RouterLink>
      </form>
    </div>

    <div class="login-bg-deco"></div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { RouterLink } from 'vue-router'
import { authApi } from '../services/api.js'

const router = useRouter()
const form = reactive({ username: '', password: '' })
const loading = ref(false)
const errorMsg = ref('')
const showPass = ref(false)

async function handleLogin() {
  loading.value = true
  errorMsg.value = ''
  try {
    const res = await authApi.login(form)
    localStorage.setItem('normed_token', res.data.token)
    localStorage.setItem('normed_user', JSON.stringify({
      username: res.data.username,
      fullName: res.data.fullName,
      role:     res.data.role,
    }))
    router.push('/admin')
  } catch (e) {
    errorMsg.value = e.response?.data?.error || 'Xatolik yuz berdi. Qaytadan urinib ko\'ring.'
  } finally {
    loading.value = false
  }
}
</script>
