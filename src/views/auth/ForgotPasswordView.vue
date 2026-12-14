<template>
  <div class="auth-page">
    <section class="auth-visual">
      <div class="visual-brand">
        <div class="brand-mark">P</div>
        <div><strong>PRANA</strong><span>Management System</span></div>
      </div>
      <div class="visual-content">
        <span class="visual-eyebrow">ACCOUNT RECOVERY</span>
        <h1>Let's get you<br>back on track.</h1>
        <p>It happens. Enter your registered email address and we'll help you recover access to your workspace.</p>
      </div>
      <div class="visual-bottom">PRANA · Client Management System</div>
    </section>

    <main class="auth-main">
      <div class="auth-card">
        <div class="mobile-brand">
          <div class="brand-mark">P</div>
          <strong>PRANA</strong>
        </div>

        <span class="welcome-label">PASSWORD RECOVERY</span>
        <h2>Forgot your password?</h2>
        <p class="auth-description">Enter the email address associated with your account.</p>

        <form @submit.prevent="handleRecovery">
          <label for="email">Email address</label>
          <div class="input-wrap">
            <span class="input-icon">✉</span>
            <input id="email" v-model.trim="email" type="email" placeholder="you@company.com" autocomplete="email" required>
          </div>

          <p v-if="message" class="auth-message">{{ message }}</p>
          <button class="sign-in-button" type="submit">Send Recovery Instructions <span>→</span></button>
        </form>

        <div class="auth-divider"><span>REMEMBERED YOUR PASSWORD?</span></div>
        <p class="register-prompt"><RouterLink to="/login">← Back to sign in</RouterLink></p>
        <div class="auth-security"><span>◇</span> Secure account recovery</div>
      </div>
      <footer class="auth-footer">© {{ new Date().getFullYear() }} PRANA Management System. All rights reserved.</footer>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const message = ref('')

function handleRecovery() {
  message.value = 'Password recovery will be enabled when backend email services are connected.'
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
.visual-bottom { position:relative; z-index:1; color:#a9bec9; font-size:11px; }
.auth-main { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:55px 30px 25px; }
.auth-card { width:100%; max-width:410px; }
.mobile-brand { display:none; align-items:center; gap:10px; margin-bottom:35px; color:#142b45; font-size:20px; letter-spacing:1.5px; }
.welcome-label { color:#0f8b8d; font-size:10px; font-weight:800; letter-spacing:1.8px; }
.auth-card h2 { margin:12px 0 8px; color:#142b45; font-size:28px; letter-spacing:-.7px; }
.auth-description { margin-bottom:32px; color:#84919e; font-size:13px; line-height:1.7; }
.auth-card form > label { display:block; margin-bottom:9px; color:#34465a; font-size:12px; font-weight:700; }
.input-wrap { display:flex; align-items:center; height:49px; margin-bottom:22px; padding:0 13px; border:1px solid #e1e8ed; border-radius:8px; background:#fff; transition:border-color .2s,box-shadow .2s; }
.input-wrap:focus-within { border-color:#0f8b8d; box-shadow:0 0 0 3px #0f8b8d15; }
.input-icon { margin-right:11px; color:#8b9aa8; font-size:15px; }
.input-wrap input { width:100%; min-width:0; height:100%; border:0; outline:0; background:transparent; color:#263445; font-size:12px; }
.input-wrap input::placeholder { color:#a8b2bc; }
.sign-in-button { display:flex; align-items:center; justify-content:center; gap:12px; width:100%; height:49px; border:0; border-radius:8px; background:#142b45; color:#fff; font-size:13px; font-weight:700; box-shadow:0 6px 15px #142b4520; transition:background .2s,transform .2s; }
.sign-in-button:hover { transform:translateY(-1px); background:#0f8b8d; }
.sign-in-button span { font-size:18px; }
.auth-message { margin:0 0 15px; padding:11px 12px; border-radius:7px; background:#fff5df; color:#95651e; font-size:11px; line-height:1.5; }
.auth-divider { display:flex; align-items:center; gap:13px; margin:29px 0 19px; color:#a2adb7; font-size:9px; font-weight:800; letter-spacing:1px; }
.auth-divider::before,.auth-divider::after { content:""; flex:1; height:1px; background:#e9edf0; }
.register-prompt { text-align:center; color:#788694; font-size:12px; }
.register-prompt a { color:#0f8585; font-size:11px; font-weight:700; }
.auth-security { margin-top:45px; padding-top:18px; border-top:1px solid #edf0f2; color:#9aa6b0; text-align:center; font-size:10px; }
.auth-security span { margin-right:5px; color:#0f8b8d; }
.auth-footer { margin-top:45px; color:#a3adb6; text-align:center; font-size:10px; }
@media(max-width:850px) { .auth-page { grid-template-columns:1fr; } .auth-visual { display:none; } .auth-main { min-height:100vh; padding:35px 24px 20px; } .mobile-brand { display:flex; } }
@media(max-width:480px) { .auth-main { padding:25px 20px 18px; } .auth-card h2 { font-size:25px; } .auth-footer { margin-top:30px; } }
</style>
