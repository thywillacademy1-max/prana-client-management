<template>
  <section class="page-container customer-page">
    <header class="page-heading customer-page-heading">
      <div>
        <div class="page-eyebrow">CUSTOMER MANAGEMENT</div>
        <h1>Potential Customers</h1>
        <p>Manage prospective facilities and track their onboarding progress.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Add Potential Customer' }}
      </button>
    </header>

    <div v-if="showForm" class="panel customer-form-panel">
      <div class="customer-panel-heading">
        <div>
          <h2>Register Potential Customer</h2>
          <p>Enter the facility and contact information below.</p>
        </div>
        <span class="required-note">* Required field</span>
      </div>

      <form @submit.prevent="addCustomer">
        <div class="form-section">
          <h3><span>01</span> Facility Information</h3>
          <div class="form-grid">
            <label class="full-width">
              Facility Name <span class="required">*</span>
              <input v-model.trim="form.facilityName" required placeholder="Enter facility or organization name">
            </label>

            <label>
              Ownership
              <select v-model="form.ownership">
                <option value="">Select ownership type</option>
                <option value="Private">Private</option>
                <option value="Government">Government</option>
                <option value="NGO">NGO</option>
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

            <label>
              Address
              <input v-model.trim="form.address" placeholder="City, sub-city or location">
            </label>
          </div>
        </div>

        <div class="form-section">
          <h3><span>02</span> Contact Information</h3>
          <div class="form-grid">
            <label>
              Contact Person
              <input v-model.trim="form.contactPerson" placeholder="Full name">
            </label>

            <label>
              Phone Number
              <input v-model.trim="form.phone" type="tel" placeholder="Phone number">
            </label>

            <label class="full-width">
              Email Address
              <input v-model.trim="form.email" type="email" placeholder="name@example.com">
            </label>
          </div>
        </div>

        <div class="form-section">
          <h3><span>03</span> Additional Information</h3>
          <label>
            Remarks
            <textarea v-model.trim="form.remarks" rows="3" placeholder="Add any relevant notes about this potential customer"></textarea>
          </label>
        </div>

        <div class="form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save Potential Customer</button>
        </div>
      </form>
    </div>

    <div class="panel customer-list-panel">
      <div class="customer-panel-heading">
        <div>
          <h2>Potential Customer List</h2>
          <p>View and manage your prospective customers.</p>
        </div>
      </div>

      <div class="customer-empty-state">
        <div class="customer-empty-icon">◎</div>
        <strong>No potential customers yet</strong>
        <p>Potential customer records will appear here once they are added and the database is connected.</p>
        <button class="secondary-button" @click="showForm = true">+ Add First Customer</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'

const showForm = ref(false)

const emptyForm = () => ({
  facilityName: '',
  contactPerson: '',
  phone: '',
  email: '',
  address: '',
  ownership: '',
  companyCategory: '',
  companyType: '',
  remarks: '',
})

const form = reactive(emptyForm())

function resetForm() {
  Object.assign(form, emptyForm())
  showForm.value = false
}

function addCustomer() {
  alert('The form is ready, but saving requires the backend API and database connection.')
}
</script>
