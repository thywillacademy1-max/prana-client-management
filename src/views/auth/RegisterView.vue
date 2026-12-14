<template>
  <div class="auth-page">
    <section class="auth-visual">
      <div class="visual-brand">
        <div class="brand-mark">P</div>
        <div><strong>PRANA</strong><span>Management System</span></div>
      </div>
      <div class="visual-content">
        <span class="visual-eyebrow">GET STARTED WITH PRANA</span>
        <h1>Build better.<br>Manage smarter.</h1>
        <p>Create your workspace and bring your clients, contracts, services and financial operations together.</p>
        <div class="visual-features">
          <div><span>✓</span> Organize your clients and relationships</div>
          <div><span>✓</span> Manage contracts and services</div>
          <div><span>✓</span> Track finances and business performance</div>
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

        <span class="welcome-label">CREATE YOUR ACCOUNT</span>
        <h2>Start your workspace</h2>
        <p class="auth-description">Enter your details to create your PRANA account.</p>

        <form @submit.prevent="handleRegister">
          <label for="fullName">Full name</label>
          <div class="input-wrap">
            <span class="input-icon">♙</span>
            <input id="fullName" v-model.trim="fullName" type="text" placeholder="Your full name" autocomplete="name" required minlength="2">
          </div>

          <label for="company">Company name</label>
          <div class="input-wrap">
            <span class="input-icon">▦</span>
            <input id="company" v-model.trim="company" type="text" placeholder="Your company name" autocomplete="organization" required>
          </div>

          <label for="email">Work email address</label>
          <div class="input-wrap">
            <span class="input-icon">✉</span>
            <input id="email" v-model.trim="email" type="email" placeholder="you@company.com" autocomplete="email" required>
          </div>

          <label for="password">Password</label>
          <div class="input-wrap">
            <span class="input-icon">▣</span>
            <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="At least 8 characters" autocomplete="new-password" required minlength="8">
            <button class="password-toggle" type="button" @click="showPassword = !showPassword">{{ showPassword ? 'Hide' : 'Show' }}</button>
          </div>

          <label for="confirmPassword">Confirm password</label>
          <div class="input-wrap">
            <span class="input-icon">▣</span>
            <input id="confirmPassword" v-model="confirmPassword" :type="showPassword ? 'text' : 'password'" placeholder="Enter your password again" autocomplete="new-password" required minlength="8">
          </div>

          <label class="remember-row">
            <input v-model="agree" type="checkbox" required>
            <span>I agree to the terms and privacy policy.</span>
          </label>

          <p v-if="message" class="auth-message">{{ message }}</p>
          <button class="sign-in-button" type="submit">Create Account <span>→</span></button>
        </form>

        <div class="auth-divider"><span>ALREADY REGISTERED?</span></div>
        <p class="register-prompt">Already have an account? <RouterLink to="/login">Sign in</RouterLink></p>
        <div class="auth-security"><span>◇</span> Your business information stays protected</div>
      </div>
      <footer class="auth-footer">© {{ new Date().getFullYear() }} PRANA Management System. All rights reserved.</footer>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const fullName = ref('')
const company = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const agree = ref(false)
const message = ref('')

function handleRegister() {
  if (password.value !== confirmPassword.value) {
    message.value = 'Your passwords do not match. Please check and try again.'
    return
  }

  message.value = 'Account registration will be enabled when backend authentication is connected.'
}
</script>

<style scoped>
.auth-page { min-height:100vh; display:grid; grid-template-columns:minmax(0,.95fr) minmax(480px,1.05fr); background:#fff; }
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
.auth-main { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:35px 30px 25px; }
.auth-card { width:100%; max-width:410px; }
.mobile-brand { display:none; align-items:center; gap:10px; margin-bottom:30px; color:#142b45; font-size:20px; letter-spacing:1.5px; }
.welcome-label { color:#0f8b8d; font-size:10px; font-weight:800; letter-spacing:1.8px; }
.auth-card h2 { margin:12px 0 8px; color:#142b45; font-size:28px; letter-spacing:-.7px; }
.auth-description { margin-bottom:25px; color:#84919e; font-size:13px; }
.auth-card form > label { display:block; margin-bottom:8px; color:#34465a; font-size:12px; font-weight:700; }
.input-wrap { display:flex; align-items:center; height:45px; margin-bottom:16px; padding:0 13px; border:1px solid #e1e8ed; border-radius:8px; background:#fff; transition:border-color .2s,box-shadow .2s; }
.input-wrap:focus-within { border-color:#0f8b8d; box-shadow:0 0 0 3px #0f8b8d15; }
.input-icon { margin-right:11px; color:#8b9aa8; font-size:15px; }
.input-wrap input { width:100%; min-width:0; height:100%; border:0; outline:0; background:transparent; color:#263445; font-size:12px; }
.input-wrap input::placeholder { color:#a8b2bc; }
.password-toggle { border:0; background:transparent; color:#0f8585; font-size:11px; font-weight:700; }
.remember-row { display:flex; align-items:center; gap:9px; margin:3px 0 19px; color:#687787; font-size:11px; cursor:pointer; }
.remember-row input { width:15px; height:15px; accent-color:#0f8b8d; }
.sign-in-button { display:flex; align-items:center; justify-content:center; gap:12px; width:100%; height:49px; border:0; border-radius:8px; background:#142b45; color:#fff; font-size:13px; font-weight:700; box-shadow:0 6px 15px #142b4520; transition:background .2s,transform .2s; }
.sign-in-button:hover { transform:translateY(-1px); background:#0f8b8d; }
.sign-in-button span { font-size:18px; }
.auth-message { margin:0 0 14px; padding:11px 12px; border-radius:7px; background:#fff5df; color:#95651e; font-size:11px; line-height:1.5; }
.auth-divider { display:flex; align-items:center; gap:13px; margin:22px 0 16px; color:#a2adb7; font-size:9px; font-weight:800; letter-spacing:1px; }
.auth-divider::before,.auth-divider::after { content:""; flex:1; height:1px; background:#e9edf0; }
.register-prompt { text-align:center; color:#788694; font-size:12px; }
.register-prompt a { color:#0f8585; font-size:11px; font-weight:700; }
.auth-security { margin-top:25px; padding-top:15px; border-top:1px solid #edf0f2; color:#9aa6b0; text-align:center; font-size:10px; }
.auth-security span { margin-right:5px; color:#0f8b8d; }
.auth-footer { margin-top:28px; color:#a3adb6; text-align:center; font-size:10px; }
@media(max-width:850px) { .auth-page { grid-template-columns:1fr; } .auth-visual { display:none; } .auth-main { min-height:100vh; padding:30px 24px 20px; } .mobile-brand { display:flex; } }
@media(max-width:480px) { .auth-main { padding:22px 20px 18px; } .auth-card h2 { font-size:25px; } .auth-footer { margin-top:22px; } }
</style>
