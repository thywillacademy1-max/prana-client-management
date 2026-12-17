<template>
  <div class="app-layout">
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">P</div>
        <div>
          <h2>PRANA</h2>
          <span>Management System</span>
        </div>
      </div>

      <div class="nav-label">WORKSPACE</div>
      <nav class="sidebar-nav">
        <RouterLink to="/" class="nav-item active">
          <span class="nav-icon">▦</span>
          Dashboard
        </RouterLink>
      </nav>

      <div class="nav-label">MANAGEMENT</div>
      <nav class="sidebar-nav">
        <RouterLink to="/management/users-roles" class="nav-item"><span class="nav-icon">♙</span> Users & Roles</RouterLink>
        <RouterLink to="/management/potential-customers" class="nav-item"><span class="nav-icon">◎</span> Potential Customers</RouterLink>
        <RouterLink to="/management/clients" class="nav-item"><span class="nav-icon">♧</span> Clients</RouterLink>
        <RouterLink to="/management/services" class="nav-item"><span class="nav-icon">▤</span> Services</RouterLink>
        <RouterLink to="/management/contracts" class="nav-item"><span class="nav-icon">▣</span> Contracts</RouterLink>
        <RouterLink to="/management/funding-programs" class="nav-item"><span class="nav-icon">◇</span> Funding Programs</RouterLink>
      </nav>

      <div class="nav-label">FINANCE</div>
      <nav class="sidebar-nav">
        <RouterLink to="/finance/billing" class="nav-item"><span class="nav-icon">▧</span> Billing & Invoices</RouterLink>
        <RouterLink to="/finance/payments" class="nav-item"><span class="nav-icon">⇄</span> Payments</RouterLink>
        <RouterLink to="/finance/records" class="nav-item"><span class="nav-icon">▥</span> Financial Records</RouterLink>
        <RouterLink to="/finance/reports" class="nav-item"><span class="nav-icon">▤</span> Reports</RouterLink>
      </nav>

      <div class="sidebar-bottom">
        <RouterLink to="/settings" class="nav-item"><span class="nav-icon">⚙</span> Settings</RouterLink>
        <div class="sidebar-version">PRANA · Initial setup</div>
      </div>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <div class="breadcrumb">Workspace <span>/</span> Dashboard</div>
        <div class="topbar-user">
          <div class="user-avatar">{{ auth.user?.name?.charAt(0)?.toUpperCase() || 'U' }}</div>
          <div class="user-info">
            <strong>{{ auth.user?.name || 'User' }}</strong>
            <span>{{ auth.user?.email }} · {{ auth.user?.role }}</span>
          </div>
          <button class="logout-button" type="button" @click="handleLogout">Logout</button>
        </div>
      </header>

      <div class="page-container">
        <section class="page-heading dashboard-heading">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome to the PRANA Client Management and Financial Tracking System.</p>
          </div>
          <span class="setup-status">Initial setup</span>
        </section>

        <section class="overview-grid">
          <article class="overview-card">
            <div class="card-top">
              <span class="card-label">Total Clients</span>
              <span class="card-icon teal-icon">♧</span>
            </div>
            <div class="card-value">—</div>
            <p>Waiting for client data</p>
          </article>

          <article class="overview-card">
            <div class="card-top">
              <span class="card-label">Active Contracts</span>
              <span class="card-icon blue-icon">▣</span>
            </div>
            <div class="card-value">—</div>
            <p>Waiting for contract data</p>
          </article>

          <article class="overview-card">
            <div class="card-top">
              <span class="card-label">Outstanding Payments</span>
              <span class="card-icon orange-icon">◷</span>
            </div>
            <div class="card-value">ETB —</div>
            <p>Waiting for billing data</p>
          </article>

          <article class="overview-card">
            <div class="card-top">
              <span class="card-label">Total Payments Received</span>
              <span class="card-icon green-icon">↗</span>
            </div>
            <div class="card-value">ETB —</div>
            <p>Waiting for verified payment data</p>
          </article>
        </section>

        <section class="dashboard-content">
          <article class="panel activity-panel">
            <div class="section-heading">
              <div>
                <h2>Recent Financial Activity</h2>
                <p>Latest recorded financial transactions</p>
              </div>
            </div>
            <div class="empty-state">
              <div class="empty-icon">▤</div>
              <strong>No financial activity available</strong>
              <p>Financial records will appear here when the backend is connected and transactions are recorded.</p>
            </div>
          </article>

          <article class="panel system-panel">
            <h2>System Setup</h2>
            <p class="system-description">The application foundation is being prepared.</p>
            <div class="setup-step">
              <span class="step-indicator complete">✓</span>
              <div><strong>Frontend foundation</strong><span>Vue, Vite, Router and Pinia</span></div>
            </div>
            <div class="setup-step">
              <span class="step-indicator pending">2</span>
              <div><strong>Backend API</strong><span>Pending implementation</span></div>
            </div>
            <div class="setup-step">
              <span class="step-indicator pending">3</span>
              <div><strong>Database connection</strong><span>Pending implementation</span></div>
            </div>
          </article>
        </section>

        <footer class="dashboard-footer">
          PRANA Client Management and Financial Tracking System
          <span>Currency: ETB</span>
        </footer>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const router = useRouter()
const auth = useAuthStore()

async function handleLogout() {
  try {
    await auth.logout()
  } finally {
    await router.push('/login')
  }
}
</script>
