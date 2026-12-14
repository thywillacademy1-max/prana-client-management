<template>
  <section class="page-container users-page">
    <header class="page-heading users-page-heading">
      <div>
        <div class="page-eyebrow">SYSTEM ADMINISTRATION</div>
        <h1>Users & Roles</h1>
        <p>Manage system users, account access, and their assigned roles.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Add User' }}
      </button>
    </header>

    <div v-if="showForm" class="panel users-form-panel">
      <div class="users-panel-heading">
        <div>
          <h2>Create New User</h2>
          <p>Enter the new user's account information.</p>
        </div>
        <span class="users-required-note">* Required field</span>
      </div>

      <form @submit.prevent="showBackendNotice">
        <div class="users-form-grid">
          <label>
            Full Name <span>*</span>
            <input v-model.trim="form.fullName" required placeholder="Enter full name">
          </label>

          <label>
            Email Address <span>*</span>
            <input v-model.trim="form.email" type="email" required placeholder="name@example.com">
          </label>

          <label>
            Phone Number
            <input v-model.trim="form.phone" type="tel" placeholder="Enter phone number">
          </label>

          <label>
            Assigned Role <span>*</span>
            <select v-model="form.role" required>
              <option value="">Select a role</option>
              <option value="SYSTEM_ADMINISTRATOR">System Administrator</option>
              <option value="COMPANY_MANAGER">Company Manager</option>
              <option value="FINANCE_OFFICER">Finance Officer</option>
              <option value="MANAGEMENT">Management</option>
            </select>
          </label>
        </div>

        <div class="users-form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save User</button>
        </div>
      </form>
    </div>

    <div class="users-summary-grid">
      <div class="panel users-summary-card">
        <span>Total Users</span>
        <strong>—</strong>
        <small>Awaiting database connection</small>
      </div>
      <div class="panel users-summary-card">
        <span>Active Users</span>
        <strong>—</strong>
        <small>Awaiting database connection</small>
      </div>
      <div class="panel users-summary-card">
        <span>Available Roles</span>
        <strong>4</strong>
        <small>Predefined system roles</small>
      </div>
    </div>

    <div class="panel users-table-panel">
      <div class="users-panel-heading">
        <div>
          <h2>System Users</h2>
          <p>View user accounts and their assigned access roles.</p>
        </div>
      </div>

      <div class="users-table-scroll">
        <table class="users-table">
          <thead>
            <tr>
              <th>USER</th>
              <th>EMAIL ADDRESS</th>
              <th>ROLE</th>
              <th>ACCOUNT STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan="5">
                <div class="users-empty-state">
                  <div class="users-empty-icon">♙</div>
                  <strong>No users to display</strong>
                  <p>User accounts will appear here after the backend and database are connected.</p>
                  <button class="secondary-button" @click="showForm = true">+ Add First User</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const showForm = ref(false)

const emptyForm = () => ({
  fullName: '',
  email: '',
  phone: '',
  role: '',
})

const form = reactive(emptyForm())

function resetForm() {
  Object.assign(form, emptyForm())
  showForm.value = false
}

function showBackendNotice() {
  alert('The form is ready, but saving users requires the backend API and database connection.')
}
</script>
