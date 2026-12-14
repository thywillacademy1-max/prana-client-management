<template>
  <section class="page-container contracts-page">
    <header class="page-heading contracts-heading">
      <div>
        <div class="page-eyebrow">CONTRACT MANAGEMENT</div>
        <h1>Contracts</h1>
        <p>Manage customer agreements, contracted services, validity periods, and funding.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Create Contract' }}
      </button>
    </header>

    <div v-if="showForm" class="panel contracts-form-panel">
      <div class="contracts-panel-heading">
        <div>
          <h2>Register New Contract</h2>
          <p>Record the agreement between a registered customer and the company.</p>
        </div>
        <span class="contracts-required-note">* Required field</span>
      </div>

      <form @submit.prevent="showBackendNotice">
        <div class="contracts-section-title">Contract Information</div>
        <div class="contracts-form-grid">
          <label>
            Contract Number <span>*</span>
            <input v-model.trim="form.contractNumber" required placeholder="e.g. CON-2026-001">
          </label>
          <label>
            Customer <span>*</span>
            <select v-model="form.customerId" required>
              <option value="" disabled>Select a registered customer</option>
            </select>
            <small>Customer records will be available after backend integration.</small>
          </label>
          <label>
            Start Date <span>*</span>
            <input v-model="form.startDate" type="date" required>
          </label>
          <label>
            End Date <span>*</span>
            <input v-model="form.endDate" type="date" :min="form.startDate || undefined" required>
          </label>
          <label>
            Contract Status <span>*</span>
            <select v-model="form.status" required>
              <option value="ACTIVE">Active</option>
              <option value="SUSPENDED">Suspended</option>
              <option value="EXPIRED">Expired</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </label>
          <label>
            Previous Contract Number
            <input v-model.trim="form.previousContractNumber" placeholder="Optional — for renewals">
          </label>
          <label>
            Grace Period (Days)
            <input v-model.number="form.gracePeriod" type="number" min="0" step="1" placeholder="Enter days, if applicable">
          </label>
        </div>

        <div class="contracts-section-heading">
          <div>
            <div class="contracts-section-title">Contracted Services</div>
            <p>Add each service covered by this agreement and its agreed price.</p>
          </div>
          <button type="button" class="secondary-button" @click="addService">+ Add Service</button>
        </div>

        <div class="contracts-service-list">
          <div v-for="(service, index) in form.contractedServices" :key="service.id" class="contracts-service-card">
            <div class="contracts-service-card-heading">
              <strong>Service {{ index + 1 }}</strong>
              <button v-if="form.contractedServices.length > 1" type="button" class="contracts-remove-button" @click="removeService(service.id)">Remove</button>
            </div>
            <div class="contracts-form-grid">
              <label>
                Service <span>*</span>
                <select v-model="service.serviceId" required>
                  <option value="" disabled>Select a service</option>
                </select>
                <small>Active services will be loaded from the service catalogue later.</small>
              </label>
              <label>
                Agreed Price (ETB) <span>*</span>
                <input v-model.number="service.agreedPrice" type="number" min="0" step="0.01" required placeholder="0.00">
              </label>
              <label>
                Billing Frequency <span>*</span>
                <select v-model="service.billingFrequency" required>
                  <option value="ONE_TIME">One-time</option>
                  <option value="MONTHLY">Monthly</option>
                  <option value="QUARTERLY">Quarterly</option>
                  <option value="SEMI_ANNUAL">Semi-annual</option>
                  <option value="ANNUAL">Annual</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        <div class="contracts-section-heading contracts-funding-heading">
          <div>
            <div class="contracts-section-title">Funding Information</div>
            <p>Complete this section if the contract is funded by an external or internal funder.</p>
          </div>
          <label class="contracts-funded-toggle">
            <input v-model="form.funded" type="checkbox">
            Funded Contract
          </label>
        </div>

        <div v-if="form.funded" class="contracts-form-grid contracts-funding-grid">
          <label>
            Funding Amount (ETB) <span>*</span>
            <input v-model.number="form.fundingAmount" type="number" min="0" step="0.01" required placeholder="0.00">
          </label>
          <label>
            Funding Type
            <input v-model.trim="form.fundingType" placeholder="e.g. Full or Partial">
          </label>
          <label>
            Funder
            <input v-model.trim="form.funder" placeholder="Enter funder name">
          </label>
          <label>
            Funding Percentage (%)
            <input v-model.number="form.fundingPercentage" type="number" min="0" max="100" step="0.01" placeholder="0–100">
          </label>
        </div>

        <div class="contracts-form-grid contracts-additional-grid">
          <label class="contracts-full-width">
            Contract Terms
            <textarea v-model.trim="form.contractTerms" rows="3" placeholder="Enter the terms and conditions of the agreement"></textarea>
          </label>
          <label class="contracts-full-width">
            Remarks
            <textarea v-model.trim="form.remarks" rows="2" placeholder="Additional notes (optional)"></textarea>
          </label>
        </div>

        <div class="contracts-form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save Contract</button>
        </div>
      </form>
    </div>

    <div class="panel contracts-list-panel">
      <div class="contracts-panel-heading">
        <div>
          <h2>Contract Register</h2>
          <p>View customer agreements, contract periods, and current status.</p>
        </div>
      </div>
      <div class="contracts-table-scroll">
        <table class="contracts-table">
          <thead>
            <tr>
              <th>CONTRACT NUMBER</th>
              <th>CUSTOMER</th>
              <th>START DATE</th>
              <th>END DATE</th>
              <th>STATUS</th>
              <th>FUNDED</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan="7">
                <div class="contracts-empty-state">
                  <strong>No contracts to display</strong>
                  <p>Registered contracts will appear here.</p>
                  <button class="secondary-button" @click="showForm = true">+ Create First Contract</button>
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
let nextServiceId = 1

function createServiceRow() {
  return {
    id: nextServiceId++,
    serviceId: '',
    agreedPrice: '',
    billingFrequency: 'ONE_TIME',
  }
}

const emptyForm = () => ({
  contractNumber: '',
  customerId: '',
  startDate: '',
  endDate: '',
  status: 'ACTIVE',
  previousContractNumber: '',
  gracePeriod: '',
  contractedServices: [createServiceRow()],
  funded: false,
  fundingAmount: '',
  fundingType: '',
  funder: '',
  fundingPercentage: '',
  contractTerms: '',
  remarks: '',
})

const form = reactive(emptyForm())

function addService() {
  form.contractedServices.push(createServiceRow())
}

function removeService(id) {
  form.contractedServices = form.contractedServices.filter(service => service.id !== id)
}

function resetForm() {
  Object.assign(form, emptyForm())
  showForm.value = false
}

function showBackendNotice() {
  if (form.endDate <= form.startDate) {
    alert('The contract end date must be later than the start date.')
    return
  }
  if (form.funded && (!Number.isFinite(form.fundingAmount) || form.fundingAmount < 0)) {
    alert('Please enter a valid funding amount.')
    return
  }
  alert('The contract form is ready, but saving contracts requires backend API and database integration.')
}
</script>
