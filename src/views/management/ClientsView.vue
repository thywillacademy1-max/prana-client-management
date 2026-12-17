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

    <p v-if="errorMessage" class="clients-error" role="alert">
      {{ errorMessage }}
    </p>
    <p v-if="successMessage" class="clients-success" role="status">
      {{ successMessage }}
    </p>

    <div v-if="showForm" class="panel clients-form-panel">
      <div class="clients-panel-heading">
        <div>
          <h2>{{ editingId ? "Edit Client" : "Register New Client" }}</h2>
          <p>Enter the customer's facility and contact information.</p>
        </div>
      </div>

      <form @submit.prevent="saveClient">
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
          <button type="button" class="secondary-button" @click="resetForm">
            Cancel
          </button>
          <button type="submit" class="primary-button" :disabled="saving">
            {{ saving ? 'Saving...' : editingId ? 'Update Client' : 'Save Client' }}
          </button>
        </div>
      </form>
    </div>

    <div class="panel clients-list-panel">
      <div class="clients-panel-heading">
        <div>
          <h2>Client Register</h2>
          <p>View and manage registered customer facilities.</p>
        </div>
        <button class="secondary-button" :disabled="loading" @click="loadClients">
          {{ loading ? 'Loading...' : 'Refresh' }}
        </button>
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
            <tr v-if="loading">
              <td colspan="7">
                <div class="clients-empty-state">
                  <strong>Loading clients...</strong>
                  <p>Please wait while records are retrieved.</p>
                </div>
              </td>
            </tr>

            <tr v-else-if="clients.length === 0">
              <td colspan="7">
                <div class="clients-empty-state">
                  <strong>No clients to display</strong>
                  <p>Registered customers will appear here after they are added.</p>
                  <button class="secondary-button" @click="showForm = true">
                    + Add First Client
                  </button>
                </div>
              </td>
            </tr>

            <tr v-for="client in clients" :key="client._id">
              <td>{{ client.customerCode }}</td>
              <td>{{ client.facilityName }}</td>
              <td>{{ client.contactPerson || '—' }}</td>
              <td>{{ client.phone || '—' }}</td>
              <td>{{ client.ownership || '—' }}</td>
              <td>{{ client.status }}</td>
              <td>
                <button
                  class="secondary-button"
                  :disabled="saving"
                  @click="editClient(client)"
                >
                  Edit
                </button>
                <button
                  v-if="client.status === 'ACTIVE'"
                  class="secondary-button"
                  :disabled="deactivatingId === client._id"
                  @click="deactivateClient(client)"
                >
                  {{ deactivatingId === client._id ? 'Working...' : 'Deactivate' }}
                </button>
                <span v-else>Inactive</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { apiRequest } from '../../services/api'

const showForm = ref(false)
const loading = ref(true)
const saving = ref(false)
const deactivatingId = ref(null)
const editingId = ref(null)
const clients = ref([])
const errorMessage = ref('')
const successMessage = ref('')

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
  editingId.value = null
  showForm.value = false
}

async function loadClients() {
  loading.value = true
  errorMessage.value = ''

  try {
    const result = await apiRequest('/clients')
    clients.value = Array.isArray(result?.data) ? result.data : []
  } catch (error) {
    errorMessage.value = error.message || 'Unable to load clients.'
  } finally {
    loading.value = false
  }
}

async function saveClient() {
  saving.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const isEditing = Boolean(editingId.value)
    const result = await apiRequest(
      isEditing ? `/clients/${editingId.value}` : '/clients',
      {
        method: isEditing ? 'PATCH' : 'POST',
        body: JSON.stringify({ ...form }),
      },
    )

    if (result?.data) {
      const index = clients.value.findIndex(
        item => item._id === editingId.value,
      )

      if (isEditing && index !== -1) {
        clients.value[index] = result.data
      } else if (!isEditing) {
        clients.value.unshift(result.data)
      } else {
        await loadClients()
      }
    } else {
      await loadClients()
    }

    resetForm()
    successMessage.value = result?.message ||
      (isEditing ? 'Client updated successfully.' : 'Client created successfully.')
  } catch (error) {
    errorMessage.value = error.message || 'Unable to save this client.'
  } finally {
    saving.value = false
  }
}

function editClient(client) {
  editingId.value = client._id

  Object.assign(form, emptyForm(), {
    customerCode: client.customerCode || '',
    facilityName: client.facilityName || '',
    contactPerson: client.contactPerson || '',
    phone: client.phone || '',
    email: client.email || '',
    ownership: client.ownership || '',
    companyCategory: client.companyCategory || '',
    companyType: client.companyType || '',
    address: client.address || '',
    remarks: client.remarks || '',
  })

  errorMessage.value = ''
  successMessage.value = ''
  showForm.value = true
}

async function deactivateClient(client) {
  const confirmed = window.confirm(
    `Are you sure you want to deactivate ${client.facilityName}?`,
  )

  if (!confirmed) return

  deactivatingId.value = client._id
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const result = await apiRequest(`/clients/${client._id}/deactivate`, {
      method: 'PATCH',
    })

    if (result?.data) {
      const index = clients.value.findIndex(item => item._id === client._id)
      if (index !== -1) clients.value[index] = result.data
    } else {
      await loadClients()
    }

    successMessage.value = result?.message || 'Client deactivated successfully.'
  } catch (error) {
    errorMessage.value = error.message || 'Unable to deactivate this client.'
  } finally {
    deactivatingId.value = null
  }
}

onMounted(loadClients)
</script>
