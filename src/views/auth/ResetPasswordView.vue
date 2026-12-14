<template>
  <div class="auth-page">
    <section class="auth-visual">
      <div class="visual-brand">
        <div class="brand-mark">P</div>
        <div><strong>PRANA</strong><span>CLIENT MANAGEMENT</span></div>
      </div>
      <div class="visual-content">
        <span class="eyebrow">ACCOUNT SECURITY</span>
        <h1>A fresh start begins with a secure password.</h1>
        <p>Create a strong password to protect your PRANA account and business information.</p>
      </div>
      <div class="visual-footer">One platform. Better relationships. Smarter growth.</div>
    </section>

    <main class="auth-main">
      <div class="auth-card">
        <div class="auth-icon">🔐</div>
        <span class="eyebrow">RESET PASSWORD</span>
        <h2>Create a new password</h2>
        <p class="auth-description">Enter your new password below. Make sure it is at least 8 characters long.</p>

        <form @submit.prevent="handleReset">
          <label for="password">New Password</label>
          <div class="password-field">
            <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="At least 8 characters" minlength="8" required />
            <button type="button" @click="showPassword = !showPassword">{{ showPassword ? 'Hide' : 'Show' }}</button>
          </div>

          <label for="confirmPassword">Confirm New Password</label>
          <div class="password-field">
            <input id="confirmPassword" v-model="confirmPassword" :type="showConfirm ? 'text' : 'password'" placeholder="Enter password again" minlength="8" required />
            <button type="button" @click="showConfirm = !showConfirm">{{ showConfirm ? 'Hide' : 'Show' }}</button>
          </div>

          <p v-if="message" class="form-message">{{ message }}</p>
          <button class="submit-button" type="submit">Reset Password</button>
        </form>

        <p class="auth-switch"><router-link to="/login">← Back to sign in</router-link></p>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirm = ref(false)
const message = ref('')

function handleReset() {
  message.value = ''
  if (password.value.length < 8) {
    message.value = 'Your password must contain at least 8 characters.'
    return
  }
  if (password.value !== confirmPassword.value) {
    message.value = 'The passwords do not match. Please try again.'
    return
  }
  message.value = 'Password resetting will be enabled when backend authentication is connected.'
}
</script>

<style scoped>
.auth-page{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;background:#f5f7fa;color:#172b3a;font-family:inherit}
.auth-visual{background:linear-gradient(145deg,#102f3b,#12665e);color:white;padding:48px 9%;display:flex;flex-direction:column;justify-content:space-between}
.visual-brand{display:flex;align-items:center;gap:13px}.brand-mark{width:44px;height:44px;border-radius:13px;background:#d8b66b;color:#153c40;display:grid;place-items:center;font-size:25px;font-weight:800}.visual-brand strong,.visual-brand span{display:block;letter-spacing:2px}.visual-brand span{font-size:9px;opacity:.7;margin-top:4px}.visual-content{max-width:490px}.eyebrow{font-size:11px;font-weight:700;letter-spacing:2px;color:#b99550}.visual-content h1{font-size:clamp(34px,4vw,53px);line-height:1.12;margin:18px 0}.visual-content p{color:#d0e0df;line-height:1.8}.visual-footer{font-size:12px;color:#c3d7d4}
.auth-main{display:grid;place-items:center;padding:40px 24px}.auth-card{width:100%;max-width:430px;background:white;padding:42px;border-radius:20px;box-shadow:0 15px 55px #142d3b12}.auth-icon{width:52px;height:52px;border-radius:15px;background:#e8f2ef;display:grid;place-items:center;font-size:23px;margin-bottom:25px}.auth-card h2{font-size:27px;margin:10px 0}.auth-description{font-size:13px;color:#74818b;line-height:1.7;margin-bottom:28px}.auth-card form label{display:block;font-size:12px;font-weight:700;margin:18px 0 8px}.password-field{display:flex;align-items:center;border:1px solid #dce3e7;border-radius:9px;padding-right:12px}.password-field:focus-within{border-color:#19796d}.password-field input{flex:1;min-width:0;border:0;outline:0;padding:13px;background:transparent;font-size:13px}.password-field button{border:0;background:none;color:#16766b;font-size:12px;font-weight:700;cursor:pointer}.submit-button{width:100%;border:0;border-radius:9px;background:#14665e;color:white;padding:14px;font-weight:700;margin-top:22px;cursor:pointer}.submit-button:hover{background:#104e49}.form-message{font-size:12px;color:#a45a32;background:#fff5ed;padding:11px;border-radius:7px;margin-top:15px;line-height:1.5}.auth-switch{text-align:center;font-size:12px;color:#78858d;margin-top:25px}.auth-switch a{color:#14665e;font-weight:700;text-decoration:none}
@media(max-width:760px){.auth-page{grid-template-columns:1fr}.auth-visual{display:none}.auth-main{min-height:100vh;padding:24px 16px}.auth-card{padding:30px 24px}}
</style>
