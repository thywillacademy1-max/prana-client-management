<template>
  <div class="settings-page">
    <section class="page-heading settings-heading">
      <div>
        <span class="settings-eyebrow">SYSTEM CONFIGURATION</span>
        <h1>Settings</h1>
        <p>Manage your company, preferences, finance and system configuration.</p>
      </div>

    </section>

    <div class="settings-layout">
      <aside class="settings-navigation">
        <div class="settings-nav-title">CONFIGURATION</div>
        <button
          v-for="item in sections"
          :key="item.id"
          class="settings-nav-item"
          :class="{ selected: activeSection === item.id }"
          @click="activeSection = item.id"
        >
          <span class="settings-nav-icon">{{ item.icon }}</span>
          <span class="settings-nav-copy">
            <strong>{{ item.label }}</strong>
            <small>{{ item.description }}</small>
          </span>
          <span v-if="activeSection === item.id" class="settings-nav-arrow">›</span>
        </button>
        <div class="settings-help">
          <span>ⓘ</span>
          <strong>Need assistance?</strong>
          <p>Configure your workspace to match your business needs.</p>
        </div>
      </aside>

      <main class="settings-content">
        <template v-if="activeSection === 'company'">
          <div class="settings-section-heading">
            <div><span class="settings-section-icon">▣</span><div><h2>Company Profile</h2><p>Manage your organization's identity and contact information.</p></div></div>
            <span class="settings-status">Workspace</span>
          </div>
          <div class="settings-panel">
            <h3>Organization Information</h3>
            <p class="settings-panel-description">These details represent your company across the system.</p>
            <div class="settings-logo-row">
              <div class="settings-company-logo">P</div>
              <div><strong>Company Logo</strong><p>Your organization's visual identity.</p><button class="settings-secondary" @click="notice = 'Logo upload will be connected later.'">Change Logo</button></div>
            </div>
            <div class="settings-form-grid">
              <label>Company Name<input v-model="form.companyName" placeholder="Enter company name"></label>
              <label>Business Type<input v-model="form.businessType" placeholder="e.g. Consulting"></label>
              <label>Email Address<input v-model="form.email" type="email" placeholder="company@example.com"></label>
              <label>Phone Number<input v-model="form.phone" placeholder="+251 ..."></label>
              <label class="full-field">Office Address<input v-model="form.address" placeholder="Enter business address"></label>
              <label>Website<input v-model="form.website" placeholder="www.example.com"></label>
              <label>Tax Identification Number<input v-model="form.taxId" placeholder="Enter TIN"></label>
            </div>
          </div>
        </template>

        <template v-else-if="activeSection === 'users'">
          <div class="settings-section-heading"><div><span class="settings-section-icon">♙</span><div><h2>Users & Permissions</h2><p>Control access to sensitive areas of your workspace.</p></div></div></div>
          <div class="settings-panel">
            <h3>Access Management</h3>
            <p class="settings-panel-description">User accounts and role assignments are managed in the Users & Roles module.</p>
            <div class="settings-info-card"><span>♙</span><div><strong>User accounts</strong><p>Create, update and manage staff accounts.</p></div><a href="/management/users-roles">Open Users & Roles →</a></div>
            <div class="settings-info-card"><span>◈</span><div><strong>Role permissions</strong><p>Define what administrators, finance staff and other users can access.</p></div><a href="/management/users-roles">Manage Roles →</a></div>
            <div class="settings-note">Access control will be enforced by the backend when authentication is implemented.</div>
          </div>
        </template>

        <template v-else-if="activeSection === 'general'">
          <div class="settings-section-heading"><div><span class="settings-section-icon">⚙</span><div><h2>General Preferences</h2><p>Set your preferred language, currency and regional formats.</p></div></div></div>
          <div class="settings-panel">
            <h3>Regional Preferences</h3><p class="settings-panel-description">Choose how information is displayed throughout PRANA.</p>
            <div class="settings-form-grid">
              <label>System Language<select v-model="form.language"><option>English</option><option>Amharic</option><option>Oromo</option></select></label>
              <label>Default Currency<select v-model="form.currency"><option value="ETB">ETB — Ethiopian Birr</option><option value="USD">USD — US Dollar</option><option value="EUR">EUR — Euro</option></select></label>
              <label>Date Format<select v-model="form.dateFormat"><option>DD/MM/YYYY</option><option>MM/DD/YYYY</option><option>YYYY-MM-DD</option></select></label>
              <label>Time Format<select v-model="form.timeFormat"><option>12-hour</option><option>24-hour</option></select></label>
              <label class="full-field">Timezone<select v-model="form.timezone"><option>Africa/Addis_Ababa (UTC+3)</option><option>UTC</option><option>Africa/Nairobi (UTC+3)</option></select></label>
            </div>
          </div>
        </template>

        <template v-else-if="activeSection === 'finance'">
          <div class="settings-section-heading"><div><span class="settings-section-icon">◈</span><div><h2>Finance & Invoicing</h2><p>Configure invoice defaults and financial preferences.</p></div></div></div>
          <div class="settings-panel">
            <h3>Invoice Configuration</h3><p class="settings-panel-description">Set default values for new invoices and payment records.</p>
            <div class="settings-form-grid">
              <label>Invoice Prefix<input v-model="form.invoicePrefix" placeholder="INV-"></label>
              <label>Next Invoice Number<input v-model="form.invoiceNumber" type="number" min="1"></label>
              <label>Default Payment Terms<select v-model="form.paymentTerms"><option>Due immediately</option><option>7 days</option><option>15 days</option><option>30 days</option><option>60 days</option></select></label>
              <label>Default Tax Rate (%)<input v-model="form.taxRate" type="number" min="0" max="100"></label>
              <label>Default Payment Method<select v-model="form.paymentMethod"><option>Bank Transfer</option><option>Cash</option><option>Mobile Money</option><option>Cheque</option></select></label>
            </div>
            <div class="settings-note">Tax and invoice rules will be applied to financial transactions after backend integration.</div>
          </div>
        </template>

        <template v-else-if="activeSection === 'notifications'">
          <div class="settings-section-heading"><div><span class="settings-section-icon">♧</span><div><h2>Notifications</h2><p>Choose which business events should generate alerts.</p></div></div></div>
          <div class="settings-panel">
            <h3>Notification Preferences</h3><p class="settings-panel-description">Turn alerts on or off based on your workflow.</p>
            <div v-for="item in notificationOptions" :key="item.key" class="settings-toggle-row">
              <div><strong>{{ item.title }}</strong><p>{{ item.description }}</p></div>
              <button class="settings-switch" :class="{ enabled: form.notifications[item.key] }" role="switch" :aria-checked="form.notifications[item.key]" @click="form.notifications[item.key] = !form.notifications[item.key]"><span></span></button>
            </div>
          </div>
        </template>

        <template v-else-if="activeSection === 'security'">
          <div class="settings-section-heading"><div><span class="settings-section-icon">◇</span><div><h2>Security</h2><p>Review account protection and session preferences.</p></div></div></div>
          <div class="settings-panel">
            <h3>Account Security</h3><p class="settings-panel-description">Security controls will be connected to authentication services later.</p>
            <div class="settings-info-card"><span>♙</span><div><strong>Password management</strong><p>Secure password changes and recovery.</p></div><span class="settings-coming">Coming later</span></div>
            <div class="settings-info-card"><span>◷</span><div><strong>Session timeout</strong><p>Automatically sign out inactive users.</p></div><span class="settings-coming">Coming later</span></div>
            <div class="settings-info-card"><span>▣</span><div><strong>Login protection</strong><p>Additional account verification and access monitoring.</p></div><span class="settings-coming">Coming later</span></div>
          </div>
        </template>

        <template v-else-if="activeSection === 'appearance'">
          <div class="settings-section-heading"><div><span class="settings-section-icon">◐</span><div><h2>Appearance</h2><p>Personalize the look and feel of your workspace.</p></div></div></div>
          <div class="settings-panel">
            <h3>Display Preferences</h3><p class="settings-panel-description">Choose the interface theme you prefer.</p>
            <div class="settings-theme-options">
              <button class="settings-theme-card" :class="{ chosen: form.theme === 'light' }" @click="form.theme = 'light'"><span class="theme-preview light-preview"><i></i><i></i><i></i></span><strong>Light</strong><small>Clean and bright</small></button>
              <button class="settings-theme-card" :class="{ chosen: form.theme === 'dark' }" @click="form.theme = 'dark'"><span class="theme-preview dark-preview"><i></i><i></i><i></i></span><strong>Dark</strong><small>Comfortable in low light</small></button>
              <button class="settings-theme-card" :class="{ chosen: form.theme === 'system' }" @click="form.theme = 'system'"><span class="theme-preview system-preview"><i></i><i></i><i></i></span><strong>System</strong><small>Follow device preference</small></button>
            </div>
            <div class="settings-note">Theme selection is saved as a frontend preference; full theme switching will be implemented later.</div>
          </div>
        </template>

        <template v-else>
          <div class="settings-section-heading"><div><span class="settings-section-icon">▤</span><div><h2>Backup & Data</h2><p>Prepare to manage and protect your business information.</p></div></div></div>
          <div class="settings-panel">
            <h3>Data Management</h3><p class="settings-panel-description">Tools for protecting and moving your organization's data.</p>
            <div class="settings-info-card"><span>↓</span><div><strong>Export business data</strong><p>Download records for reporting and external review.</p></div><span class="settings-coming">Backend required</span></div>
            <div class="settings-info-card"><span>▣</span><div><strong>Database backup</strong><p>Create secure backups of your business information.</p></div><span class="settings-coming">Backend required</span></div>
            <div class="settings-info-card"><span>↻</span><div><strong>Restore data</strong><p>Recover information from a previous backup.</p></div><span class="settings-coming">Backend required</span></div>
            <div class="settings-warning">Important: Backup and restore actions will remain unavailable until secure backend storage is implemented.</div>
          </div>
        </template>

        <div v-if="notice" class="settings-notice">{{ notice }}</div>
        <div class="settings-actions">
          <button class="settings-save" @click="saveSettings">
            <span>✓</span> Save Changes
          </button>
        </div>
        <div class="settings-footer"><span>PRANA Management System · Settings</span><span>Changes are currently stored in this page only.</span></div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const activeSection = ref('company')
const notice = ref('')

const sections = [
  { id: 'company', icon: '▣', label: 'Company Profile', description: 'Business identity' },
  { id: 'users', icon: '♙', label: 'Users & Permissions', description: 'Access control' },
  { id: 'general', icon: '⚙', label: 'General Preferences', description: 'Language and region' },
  { id: 'finance', icon: '◈', label: 'Finance & Invoicing', description: 'Billing defaults' },
  { id: 'notifications', icon: '♧', label: 'Notifications', description: 'Alerts and updates' },
  { id: 'security', icon: '◇', label: 'Security', description: 'Account protection' },
  { id: 'appearance', icon: '◐', label: 'Appearance', description: 'Display preferences' },
  { id: 'backup', icon: '▤', label: 'Backup & Data', description: 'Data management' },
]

const notificationOptions = [
  { key: 'invoices', title: 'Invoice notifications', description: 'Receive alerts when invoices are created or become overdue.' },
  { key: 'payments', title: 'Payment notifications', description: 'Receive updates when payments are recorded.' },
  { key: 'contracts', title: 'Contract reminders', description: 'Get notified about upcoming contract expiry dates.' },
  { key: 'customers', title: 'Customer updates', description: 'Receive alerts about new customer activity.' },
]

const form = reactive({
  companyName: 'PRANA',
  businessType: 'Client Management & Financial Services',
  email: '',
  phone: '',
  address: '',
  website: '',
  taxId: '',
  language: 'English',
  currency: 'ETB',
  dateFormat: 'DD/MM/YYYY',
  timeFormat: '12-hour',
  timezone: 'Africa/Addis_Ababa (UTC+3)',
  invoicePrefix: 'INV-',
  invoiceNumber: 1001,
  paymentTerms: '30 days',
  taxRate: 0,
  paymentMethod: 'Bank Transfer',
  notifications: { invoices: true, payments: true, contracts: true, customers: false },
  theme: 'light',
})

function saveSettings() {
  notice.value = 'Settings saved for this session. Permanent saving will be enabled with the backend.'
  window.clearTimeout(saveSettings.timer)
  saveSettings.timer = window.setTimeout(() => { notice.value = '' }, 4500)
}
</script>

<style scoped>
.settings-page { width: 100%; color: #24342f; }
.settings-heading { display:flex; justify-content:space-between; align-items:center; gap:20px; margin-bottom:26px; }
.settings-eyebrow { color:#16836d; font-size:10px; font-weight:800; letter-spacing:1.7px; }
.settings-heading h1 { margin:7px 0 5px; font-size:28px; letter-spacing:-.7px; }
.settings-heading p, .settings-section-heading p { margin:0; color:#84918c; font-size:13px; }
.settings-actions { position:fixed; right:32px; bottom:24px; z-index:1000; display:flex; justify-content:flex-end; margin:0; }
.settings-save { border:0; border-radius:9px; padding:12px 18px; background:#176b59; color:white; font-weight:700; cursor:pointer; box-shadow:0 5px 12px #176b5925; }
.settings-save span { margin-right:7px; }
.settings-layout { display:grid; grid-template-columns:260px minmax(0,1fr); gap:22px; align-items:start; }
.settings-navigation, .settings-panel { background:#fff; border:1px solid #e8eeeb; border-radius:13px; }
.settings-navigation { padding:15px 11px; }
.settings-nav-title { padding:5px 10px 13px; color:#9aa59f; font-size:10px; font-weight:800; letter-spacing:1.3px; }
.settings-nav-item { display:flex; align-items:center; gap:11px; width:100%; padding:11px 10px; border:0; border-radius:8px; background:transparent; color:#64736c; text-align:left; cursor:pointer; margin-bottom:3px; }
.settings-nav-item:hover { background:#f5f8f6; }
.settings-nav-item.selected { background:#eaf4f0; color:#176b59; }
.settings-nav-icon { display:grid; place-items:center; width:31px; height:31px; flex-shrink:0; border-radius:8px; background:#f1f5f3; font-size:16px; }
.selected .settings-nav-icon { background:#d8ebe3; }
.settings-nav-copy { display:flex; flex-direction:column; gap:3px; min-width:0; }
.settings-nav-copy strong { font-size:12px; font-weight:700; }
.settings-nav-copy small { color:#9aa59f; font-size:10px; }
.settings-nav-arrow { margin-left:auto; font-size:22px; }
.settings-help { margin:18px 5px 3px; padding:13px; border-radius:9px; background:#f5f8f6; }
.settings-help > span { color:#16836d; }
.settings-help strong { display:block; margin:7px 0 4px; font-size:11px; }
.settings-help p { margin:0; color:#89958f; font-size:10px; line-height:1.6; }
.settings-content { min-width:0; }
.settings-section-heading { display:flex; justify-content:space-between; align-items:center; margin:3px 0 19px; }
.settings-section-heading > div { display:flex; align-items:center; gap:12px; }
.settings-section-icon { display:grid; place-items:center; width:43px; height:43px; border-radius:11px; background:#eaf4f0; color:#176b59; font-size:20px; }
.settings-section-heading h2 { margin:0 0 5px; font-size:19px; letter-spacing:-.3px; }
.settings-status { padding:6px 10px; border-radius:20px; background:#eaf4f0; color:#176b59; font-size:10px; font-weight:700; }
.settings-panel { padding:22px; }
.settings-panel h3 { margin:0 0 6px; font-size:14px; }
.settings-panel-description { margin:0 0 22px; color:#89958f; font-size:12px; }
.settings-form-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px 16px; }
.settings-form-grid label { display:flex; flex-direction:column; gap:8px; color:#53635c; font-size:11px; font-weight:700; }
.settings-form-grid input, .settings-form-grid select { width:100%; min-width:0; height:42px; padding:0 12px; border:1px solid #e2e9e5; border-radius:7px; outline:none; background:#fff; color:#35473f; font:inherit; font-size:12px; }
.settings-form-grid input:focus, .settings-form-grid select:focus { border-color:#39947c; box-shadow:0 0 0 3px #39947c18; }
.full-field { grid-column:1/-1; }
.settings-logo-row { display:flex; align-items:center; gap:15px; padding:15px; margin-bottom:22px; border:1px solid #edf1ef; border-radius:9px; }
.settings-company-logo { display:grid; place-items:center; width:62px; height:62px; border-radius:13px; background:#176b59; color:#fff; font-size:30px; font-weight:800; }
.settings-logo-row strong { font-size:12px; }
.settings-logo-row p { margin:5px 0 9px; color:#89958f; font-size:11px; }
.settings-secondary { padding:7px 11px; border:1px solid #dce6e0; border-radius:6px; background:#fff; color:#176b59; font-size:10px; font-weight:700; cursor:pointer; }
.settings-info-card { display:flex; align-items:center; gap:13px; padding:15px 0; border-bottom:1px solid #edf1ef; }
.settings-info-card > span:first-child { display:grid; place-items:center; width:36px; height:36px; border-radius:9px; background:#f0f5f2; color:#176b59; font-size:17px; flex-shrink:0; }
.settings-info-card > div { flex:1; min-width:0; }
.settings-info-card strong { font-size:12px; }
.settings-info-card p { margin:4px 0 0; color:#89958f; font-size:11px; }
.settings-info-card a { color:#176b59; font-size:11px; font-weight:700; text-decoration:none; }
.settings-coming { color:#9b8a55; font-size:10px; white-space:nowrap; }
.settings-note, .settings-warning { margin-top:19px; padding:13px; border-radius:8px; background:#f1f7f4; color:#58766a; font-size:11px; line-height:1.6; }
.settings-warning { background:#fff7e9; color:#99713a; }
.settings-toggle-row { display:flex; justify-content:space-between; align-items:center; gap:20px; padding:16px 0; border-bottom:1px solid #edf1ef; }
.settings-toggle-row strong { font-size:12px; }
.settings-toggle-row p { margin:5px 0 0; color:#89958f; font-size:11px; }
.settings-switch { width:42px; height:23px; padding:3px; flex-shrink:0; border:0; border-radius:20px; background:#dce3df; cursor:pointer; transition:background .2s; }
.settings-switch span { display:block; width:17px; height:17px; border-radius:50%; background:white; transition:transform .2s; box-shadow:0 1px 3px #0002; }
.settings-switch.enabled { background:#19866b; }
.settings-switch.enabled span { transform:translateX(19px); }
.settings-theme-options { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:13px; }
.settings-theme-card { padding:10px; border:1px solid #e5ece8; border-radius:9px; background:white; text-align:left; cursor:pointer; }
.settings-theme-card.chosen { border:2px solid #19866b; padding:9px; background:#f5faf7; }
.theme-preview { display:flex; flex-direction:column; gap:5px; height:75px; padding:10px; margin-bottom:10px; border-radius:6px; }
.theme-preview i { display:block; height:8px; width:70%; border-radius:3px; background:#d5e4dc; }
.theme-preview i:first-child { width:45%; }
.theme-preview i:last-child { width:85%; }
.light-preview { background:#f1f4f2; }
.dark-preview { background:#263b34; }
.dark-preview i { background:#66877a; }
.system-preview { background:linear-gradient(110deg,#f1f4f2 50%,#263b34 50%); }
.settings-theme-card strong, .settings-theme-card small { display:block; }
.settings-theme-card strong { font-size:11px; }
.settings-theme-card small { margin-top:4px; color:#89958f; font-size:10px; }
.settings-notice { margin-top:15px; padding:12px 15px; border-radius:8px; background:#eaf5ef; color:#176b59; font-size:12px; }
.settings-footer { display:flex; justify-content:space-between; gap:12px; margin-top:17px; color:#9aa59f; font-size:10px; }
@media(max-width:900px) { .settings-layout { grid-template-columns:215px minmax(0,1fr); gap:14px; } .settings-panel { padding:17px; } }
@media(max-width:650px) { .settings-actions { right:16px; bottom:16px; } .settings-heading { align-items:flex-start; flex-direction:column; } .settings-layout { grid-template-columns:1fr; } .settings-navigation { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:3px; } .settings-nav-title, .settings-help { grid-column:1/-1; } .settings-nav-item { padding:9px 6px; } .settings-nav-copy strong { font-size:10px; } .settings-nav-copy small { font-size:9px; } .settings-form-grid { grid-template-columns:1fr; } .full-field { grid-column:auto; } .settings-theme-options { grid-template-columns:1fr; } .settings-footer { flex-direction:column; } }
</style>
