<template>
  <section class="page-container funding-page">
    <header class="page-heading funding-heading">
      <div>
        <div class="page-eyebrow">FINANCIAL MANAGEMENT</div>
        <h1>Funding Programs</h1>
        <p>Manage funding sources, program allocations, eligibility, and supported services.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Add Funding Program' }}
      </button>
    </header>

    <div v-if="showForm" class="panel funding-form-panel">
      <div class="funding-panel-heading">
        <div>
          <h2>Register Funding Program</h2>
          <p>Enter the funding program details and its available allocation in ETB.</p>
        </div>
      </div>

      <form @submit.prevent="showBackendNotice">
        <div class="funding-form-grid">
          <div class="funding-section-title funding-full-width">Program Information</div>
          <label>
            Fund Code
            <input v-model.trim="form.fundCode" placeholder="Enter unique fund code">
          </label>

          <label>
            Program Name
            <input v-model.trim="form.name" placeholder="Enter program name">
          </label>

          <label>
            Funding Source / Funder
            <input v-model.trim="form.source" placeholder="Enter funding source">
          </label>

          <label>
            Funding Type
            <select v-model="form.type">
              <option value="FUND">Fund</option>
              <option value="SPONSORSHIP">Sponsorship</option>
              <option value="POLICY_SUPPORT">Policy Support</option>
            </select>
          </label>

          <label>
            Total Funding Amount (ETB)
            <input
              v-model.number="form.totalAmount"
              type="number"
              min="0"
              step="0.01"
              required
              placeholder="0.00"
            >
          </label>

          <label>
            Program Status
            <select v-model="form.status">
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="EXPIRED">Expired</option>
            </select>
          </label>

          <label>
            Validity Start Date <span>*</span>
            <input v-model="form.validityStart" type="date">
          </label>

          <label>
            Validity End Date <span>*</span>
            <input v-model="form.validityEnd" type="date" :min="form.validityStart">
          </label>

          <label class="funding-full-width">
            Eligibility Criteria
            <textarea
              v-model.trim="form.eligibilityCriteria"
              rows="3"
              placeholder="Describe which customers or categories qualify for this program"
            ></textarea>
          </label>

          <label class="funding-full-width">
            Targeted Services
            <textarea
              v-model.trim="form.targetedServices"
              rows="2"
              placeholder="Enter eligible service names or codes, separated by commas"
            ></textarea>
            <small>List the services covered by this funding program.</small>
          </label>
        </div>

        <div class="funding-form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save Funding Program</button>
        </div>
      </form>
    </div>

    <div class="panel funding-list-panel">
      <div class="funding-panel-heading">
        <div>
          <h2>Funding Program Register</h2>
          <p>Review registered funding programs, their allocations, and validity periods.</p>
        </div>
      </div>

      <div class="funding-table-scroll">
        <table class="funding-table">
          <thead>
            <tr>
              <th>FUND CODE</th>
              <th>PROGRAM NAME</th>
              <th>FUNDING SOURCE</th>
              <th>TYPE</th>
              <th>TOTAL AMOUNT (ETB)</th>
              <th>VALIDITY PERIOD</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan="8">
                <div class="funding-empty-state">
                  <strong>No funding programs to display</strong>
                  <p>Funding programs will appear here after they are registered.</p>
                  <button class="secondary-button" @click="showForm = true">
                    + Add First Funding Program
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
  fundCode: '',
  name: '',
  source: '',
  type: 'FUND',
  totalAmount: '',
  status: 'ACTIVE',
  validityStart: '',
  validityEnd: '',
  eligibilityCriteria: '',
  targetedServices: '',
})

const form = reactive(emptyForm())

function resetForm() {
  Object.assign(form, emptyForm())
  showForm.value = false
}

function showBackendNotice() {
  if (form.validityEnd <= form.validityStart) {
    alert('The validity end date must be later than the start date.')
    return
  }

  alert('The funding program form is ready, but saving requires the backend API and database connection.')
}
</script>
