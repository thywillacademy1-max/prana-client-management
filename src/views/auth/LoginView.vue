<template>
  <div class="auth-page">
    <section class="auth-visual">
      <div class="visual-brand">
        <div class="brand-mark">P</div>
        <div><strong>PRANA</strong><span>Management System</span></div>
      </div>

      <div class="visual-content">
        <span class="visual-eyebrow">YOUR BUSINESS, ORGANIZED</span>
        <h1>Manage smarter.<br>Grow stronger.</h1>
        <p>One connected workspace for your clients, contracts, services and financial operations.</p>
        <div class="visual-features">
          <div><span>✓</span> Client relationship management</div>
          <div><span>✓</span> Financial tracking and reporting</div>
          <div><span>✓</span> Contracts and business operations</div>
        </div>
      </div>

      <div class="visual-bottom">PRANA · Client Management System</div>
    </section>

    <main class="auth-main">
      <div class="auth-card">
        <div class="mobile-brand">
          <div class="brand-mark">P</div>
          <strong>PRANA</strong>
        </div>

        <span class="welcome-label">WELCOME BACK</span>
        <h2>Sign in to your account</h2>
        <p class="auth-description">Enter your details to access your workspace.</p>

        <form @submit.prevent="handleLogin">
          <label for="email">Email address</label>
          <div class="input-wrap">
            <span class="input-icon">✉</span>
            <input id="email" v-model.trim="email" type="email" placeholder="you@company.com" autocomplete="username" required>
          </div>

          <div class="password-heading">
            <label for="password">Password</label>
            <RouterLink to="/forgot-password">Forgot password?</RouterLink>
          </div>
          <div class="input-wrap">
            <span class="input-icon">▣</span>
            <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="Enter your password" autocomplete="current-password" required minlength="6">
            <button class="password-toggle" type="button" @click="showPassword = !showPassword">{{ showPassword ? 'Hide' : 'Show' }}</button>
          </div>

          <label class="remember-row">
            <input v-model="rememberMe" type="checkbox">
            <span>Remember me</span>
          </label>

          <p v-if="message" class="auth-message">{{ message }}</p>

          <button class="sign-in-button" type="submit" :disabled="auth.loading">{{ auth.loading ? "Signing in..." : "Sign In" }} <span>→</span></button>
        </form>

        <div class="auth-divider"><span>NEW TO PRANA?</span></div>
        <p class="register-prompt">Don't have an account? <RouterLink to="/register">Create an account</RouterLink></p>

        <div class="auth-security"><span>◇</span> Secure access to your business workspace</div>
      </div>
      <footer class="auth-footer">© {{ new Date().getFullYear() }} PRANA Management System. All rights reserved.</footer>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const message = ref('')

async function handleLogin() {
  message.value = ''

  if (!email.value || !password.value) {
    message.value = 'Please enter your email and password.'
    return
  }

  try {
    const user = await auth.login(email.value, password.value, rememberMe.value)
    await router.replace(user.mustChangePassword ? '/change-password' : '/')
  } catch (error) {
    message.value = error.message || 'Unable to sign in. Please try again.'
  }
}
</script>

<style scoped>
.auth-page { min-height:100vh; display:grid; grid-template-columns: minmax(0, 0.95fr) minmax(480px, 1.05fr); background:#fff; }
.auth-visual { position:relative; display:flex; flex-direction:column; justify-content:space-between; min-height:100vh; padding:42px 9%; overflow:hidden; background:linear-gradient(145deg,#142b45 0%,#1b4057 58%,#0f6668 100%); color:#fff; }
.auth-visual::before,.auth-visual::after { content:""; position:absolute; border:1px solid #ffffff12; border-radius:50%; pointer-events:none; }
.auth-visual::before { width:520px; height:520px; right:-220px; top:15%; }
.auth-visual::after { width:380px; height:380px; right:-150px; top:24%; }
.visual-brand { display:flex; align-items:center; gap:13px; position:relative; z-index:1; }
.brand-mark { display:grid; place-items:center; width:46px; height:46px; border-radius:12px; background:#0f8b8d; color:#fff; font-size:25px; font-weight:800; }
.visual-brand strong { display:block; font-size:21px; letter-spacing:2px; }
.visual-brand span { display:block; margin-top:3px; color:#b6c8d2; font-size:11px; }
.visual-content { position:relative; z-index:1; max-width:490px; margin:45px 0; }
.visual-eyebrow { color:#71d1c5; font-size:10px; font-weight:800; letter-spacing:2px; }
.visual-content h1 { margin:19px 0; color:#fff; font-size:clamp(36px,4vw,55px); line-height:1.13; letter-spacing:-1.8px; }
.visual-content > p { max-width:420px; color:#c1d0d8; font-size:15px; line-height:1.8; }
.visual-features { display:grid; gap:17px; margin-top:38px; color:#e1ebef; font-size:13px; }
.visual-features span { display:inline-grid; place-items:center; width:22px; height:22px; margin-right:10px; border-radius:50%; background:#ffffff18; color:#73d5c6; }
.visual-bottom { position:relative; z-index:1; color:#a9bec9; font-size:11px; }
.auth-main { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:55px 30px 25px; }
.auth-card { width:100%; max-width:410px; }
.mobile-brand { display:none; align-items:center; gap:10px; margin-bottom:35px; color:#142b45; font-size:20px; letter-spacing:1.5px; }
.welcome-label { color:#0f8b8d; font-size:10px; font-weight:800; letter-spacing:1.8px; }
.auth-card h2 { margin:12px 0 8px; color:#142b45; font-size:28px; letter-spacing:-.7px; }
.auth-description { margin-bottom:32px; color:#84919e; font-size:13px; }
.auth-card form > label,.password-heading label { display:block; margin-bottom:9px; color:#34465a; font-size:12px; font-weight:700; }
.input-wrap { display:flex; align-items:center; height:49px; margin-bottom:22px; padding:0 13px; border:1px solid #e1e8ed; border-radius:8px; background:#fff; transition:border-color .2s,box-shadow .2s; }
.input-wrap:focus-within { border-color:#0f8b8d; box-shadow:0 0 0 3px #0f8b8d15; }
.input-icon { margin-right:11px; color:#8b9aa8; font-size:15px; }
.input-wrap input { width:100%; min-width:0; height:100%; border:0; outline:0; background:transparent; color:#263445; font-size:12px; }
.input-wrap input::placeholder { color:#a8b2bc; }
.password-heading { display:flex; align-items:center; justify-content:space-between; }
.password-heading a,.register-prompt a { color:#0f8585; font-size:11px; font-weight:700; }
.password-toggle { border:0; background:transparent; color:#0f8585; font-size:11px; font-weight:700; }
.remember-row { display:flex; align-items:center; gap:9px; margin:0 0 23px; color:#687787; font-size:11px; cursor:pointer; }
.remember-row input { width:15px; height:15px; accent-color:#0f8b8d; }
.sign-in-button { display:flex; align-items:center; justify-content:center; gap:12px; width:100%; height:49px; border:0; border-radius:8px; background:#142b45; color:#fff; font-size:13px; font-weight:700; box-shadow:0 6px 15px #142b4520; transition:background .2s,transform .2s; }
.sign-in-button:hover { transform:translateY(-1px); background:#0f8b8d; }
.sign-in-button span { font-size:18px; }
.auth-message { padding:11px 12px; border-radius:7px; background:#fff5df; color:#95651e; font-size:11px; line-height:1.5; }
.auth-divider { display:flex; align-items:center; gap:13px; margin:29px 0 19px; color:#a2adb7; font-size:9px; font-weight:800; letter-spacing:1px; }
.auth-divider::before,.auth-divider::after { content:""; flex:1; height:1px; background:#e9edf0; }
.register-prompt { text-align:center; color:#788694; font-size:12px; }
.auth-security { margin-top:45px; padding-top:18px; border-top:1px solid #edf0f2; color:#9aa6b0; text-align:center; font-size:10px; }
.auth-security span { margin-right:5px; color:#0f8b8d; }
.auth-footer { margin-top:45px; color:#a3adb6; text-align:center; font-size:10px; }
@media(max-width:850px) { .auth-page { grid-template-columns:1fr; } .auth-visual { display:none; } .auth-main { min-height:100vh; padding:35px 24px 20px; } .mobile-brand { display:flex; } }
@media(max-width:480px) { .auth-main { padding:25px 20px 18px; } .auth-card h2 { font-size:25px; } .auth-footer { margin-top:30px; } }
</style>
