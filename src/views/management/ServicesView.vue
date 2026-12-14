<template>
  <section class="page-container services-page">
    <header class="page-heading services-heading">
      <div>
        <div class="page-eyebrow">SERVICE MANAGEMENT</div>
        <h1>Services</h1>
        <p>Manage the company's service catalogue and standard charges.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Add Service' }}
      </button>
    </header>

    <div v-if="showForm" class="panel services-form-panel">
      <div class="services-panel-heading">
        <div>
          <h2>Register New Service</h2>
          <p>Enter the service details and its standard charge in ETB.</p>
        </div>
        <span class="services-required-note">* Required field</span>
      </div>

      <form @submit.prevent="showBackendNotice">
        <div class="services-form-grid">
          <label>
            Service Code <span>*</span>
            <input v-model.trim="form.serviceCode" required placeholder="Enter service code">
          </label>

          <label>
            Service Name <span>*</span>
            <input v-model.trim="form.serviceName" required placeholder="Enter service name">
          </label>

          <label>
            Standard Charge (ETB) <span>*</span>
            <input
              v-model.number="form.standardCharge"
              type="number"
              min="0"
              step="0.01"
              required
              placeholder="0.00"
            >
          </label>

          <label>
            Status <span>*</span>
            <select v-model="form.status" required>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </label>

          <label class="services-full-width">
            Description
            <textarea
              v-model.trim="form.description"
              rows="3"
              placeholder="Describe the service"
            ></textarea>
          </label>
        </div>

        <div class="services-form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save Service</button>
        </div>
      </form>
    </div>

    <div class="panel services-list-panel">
      <div class="services-panel-heading">
        <div>
          <h2>Service Catalogue</h2>
          <p>View and manage available services and their standard charges.</p>
        </div>
      </div>

      <div class="services-table-scroll">
        <table class="services-table">
          <thead>
            <tr>
              <th>SERVICE CODE</th>
              <th>SERVICE NAME</th>
              <th>DESCRIPTION</th>
              <th>STANDARD CHARGE (ETB)</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan="6">
                <div class="services-empty-state">
                  <strong>No services to display</strong>
                  <p>Services will appear here after they are registered.</p>
                  <button class="secondary-button" @click="showForm = true">
                    + Add First Service
                  </button>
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
  serviceCode: '',
  serviceName: '',
  description: '',
  standardCharge: '',
  status: 'ACTIVE',
})

const form = reactive(emptyForm())

function resetForm() {
  Object.assign(form, emptyForm())
  showForm.value = false
}

function showBackendNotice() {
  alert('The service form is ready, but saving services requires the backend API and database connection.')
}
</script>
