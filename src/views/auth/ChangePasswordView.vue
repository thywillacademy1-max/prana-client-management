<template>
  <div class="password-page">
    <main class="password-card">
      <div class="brand-mark">P</div>
      <span class="eyebrow">ACCOUNT SECURITY</span>
      <h1>Change your password</h1>
      <p class="description">
        Your account requires a new password before you can access your PRANA workspace.
      </p>

      <form @submit.prevent="handleChange">
        <label for="currentPassword">Current temporary password</label>
        <input
          id="currentPassword"
          v-model="currentPassword"
          type="password"
          autocomplete="current-password"
          required
        >

        <label for="newPassword">New password</label>
        <input
          id="newPassword"
          v-model="newPassword"
          type="password"
          autocomplete="new-password"
          minlength="12"
          maxlength="128"
          required
        >

        <label for="confirmPassword">Confirm new password</label>
        <input
          id="confirmPassword"
          v-model="confirmPassword"
          type="password"
          autocomplete="new-password"
          minlength="12"
          maxlength="128"
          required
        >

        <p class="hint">Use at least 12 characters. Choose a password you have not used before.</p>
        <p v-if="message" class="message">{{ message }}</p>

        <button type="submit" :disabled="loading">
          {{ loading ? 'Updating password...' : 'Change password' }}
        </button>
      </form>

      <p class="security-note">◇ Your password is securely encrypted.</p>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const currentPassword = ref('')
const newPassword = ref('')
const confirmPassword = ref('')
const message = ref('')
const loading = ref(false)

async function handleChange() {
  message.value = ''

  if (newPassword.value.length < 12 || newPassword.value.length > 128) {
    message.value = 'Your new password must contain 12 to 128 characters.'
    return
  }

  if (newPassword.value !== confirmPassword.value) {
    message.value = 'The new passwords do not match.'
    return
  }

  loading.value = true

  try {
    await auth.changePassword(
      currentPassword.value,
      newPassword.value,
      confirmPassword.value
    )

    await router.replace('/')
  } catch (error) {
    message.value = error.message || 'Unable to change your password. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.password-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 28px 18px;
  background: #f3f6f8;
}

.password-card {
  width: 100%;
  max-width: 440px;
  padding: 38px;
  border: 1px solid #e7edf0;
  border-radius: 14px;
  background: #fff;
  box-shadow: 0 16px 45px #142b4510;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin-bottom: 28px;
  border-radius: 12px;
  background: #0f8b8d;
  color: #fff;
  font-size: 25px;
  font-weight: 800;
}

.eyebrow {
  color: #0f8585;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.8px;
}

h1 {
  margin: 12px 0 9px;
  color: #142b45;
  font-size: 27px;
}

.description {
  margin-bottom: 28px;
  color: #788694;
  font-size: 13px;
  line-height: 1.7;
}

form {
  display: grid;
  gap: 10px;
}

label {
  margin-top: 9px;
  color: #34465a;
  font-size: 12px;
  font-weight: 700;
}

input {
  width: 100%;
  height: 46px;
  padding: 0 12px;
  border: 1px solid #dfe7ec;
  border-radius: 7px;
  outline: none;
  color: #263445;
}

input:focus {
  border-color: #0f8b8d;
  box-shadow: 0 0 0 3px #0f8b8d15;
}

.hint {
  margin: 5px 0 9px;
  color: #87939e;
  font-size: 11px;
  line-height: 1.6;
}

.message {
  padding: 11px;
  border-radius: 7px;
  background: #fff3e8;
  color: #9b5425;
  font-size: 12px;
  line-height: 1.5;
}

button {
  height: 48px;
  margin-top: 7px;
  border: 0;
  border-radius: 8px;
  background: #142b45;
  color: #fff;
  font-weight: 700;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background: #0f8b8d;
}

button:disabled {
  cursor: wait;
  opacity: .65;
}

.security-note {
  margin-top: 25px;
  padding-top: 18px;
  border-top: 1px solid #edf0f2;
  color: #98a4ad;
  text-align: center;
  font-size: 10px;
}

@media (max-width: 480px) {
  .password-card {
    padding: 27px 22px;
  }
}
</style>
