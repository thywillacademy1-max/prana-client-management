<template>
  <section class="page-container clients-page">
    <header class="page-heading clients-heading">
      <div>
        <div class="page-eyebrow">CUSTOMER MANAGEMENT</div>
        <h1>Clients</h1>
        <p>Manage registered customer facilities and their account information.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Add Client' }}
      </button>
    </header>

    <div v-if="showForm" class="panel clients-form-panel">
      <div class="clients-panel-heading">
        <div>
          <h2>Register New Client</h2>
          <p>Enter the customer's facility and contact information.</p>
        </div>
      </div>

      <form @submit.prevent="showBackendNotice">
        <div class="clients-form-grid">
          <label>
            Customer Code <span>*</span>
            <input v-model.trim="form.customerCode" required placeholder="Enter customer code">
          </label>
          <label>
            Facility Name <span>*</span>
            <input v-model.trim="form.facilityName" required placeholder="Enter facility name">
          </label>
          <label>
            Contact Person
            <input v-model.trim="form.contactPerson" placeholder="Full name">
          </label>
          <label>
            Phone Number
            <input v-model.trim="form.phone" type="tel" placeholder="Phone number">
          </label>
          <label>
            Email Address
            <input v-model.trim="form.email" type="email" placeholder="name@example.com">
          </label>
          <label>
            Ownership
            <select v-model="form.ownership">
              <option value="">Select ownership</option>
              <option>Private</option>
              <option>Government</option>
              <option>NGO</option>
            </select>
          </label>
          <label>
            Company Category
            <input v-model.trim="form.companyCategory" placeholder="Enter company category">
          </label>
          <label>
            Company Type
            <input v-model.trim="form.companyType" placeholder="Enter company type">
          </label>
          <label class="clients-full-width">
            Address
            <input v-model.trim="form.address" placeholder="City, sub-city or location">
          </label>
          <label class="clients-full-width">
            Remarks
            <textarea v-model.trim="form.remarks" rows="3" placeholder="Additional information"></textarea>
          </label>
        </div>

        <div class="clients-form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save Client</button>
        </div>
      </form>
    </div>

    <div class="panel clients-list-panel">
      <div class="clients-panel-heading">
        <div>
          <h2>Client Register</h2>
          <p>View and manage registered customer facilities.</p>
        </div>
      </div>

      <div class="clients-table-scroll">
        <table class="clients-table">
          <thead>
            <tr>
              <th>CUSTOMER CODE</th>
              <th>FACILITY NAME</th>
              <th>CONTACT PERSON</th>
              <th>PHONE NUMBER</th>
              <th>OWNERSHIP</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan="7">
                <div class="clients-empty-state">
                  <strong>No clients to display</strong>
                  <p>Registered customers will appear here after the backend and database are connected.</p>
                  <button class="secondary-button" @click="showForm = true">+ Add First Client</button>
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
  customerCode: '',
  facilityName: '',
  contactPerson: '',
  phone: '',
  email: '',
  ownership: '',
  companyCategory: '',
  companyType: '',
  address: '',
  remarks: '',
})

const form = reactive(emptyForm())

function resetForm() {
  Object.assign(form, emptyForm())
  showForm.value = false
}

function showBackendNotice() {
  alert('The form is ready, but saving clients requires the backend API and database connection.')
}
</script>
