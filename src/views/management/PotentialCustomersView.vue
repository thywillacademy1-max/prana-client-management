<template>
  <section class="page-container customer-page">
    <header class="page-heading customer-page-heading">
      <div>
        <div class="page-eyebrow">CUSTOMER MANAGEMENT</div>
        <h1>Potential Customers</h1>
        <p>Manage prospective facilities and track their onboarding progress.</p>
      </div>
      <button class="primary-button" @click="openNewForm">
        {{ showForm ? 'Close Form' : '+ Add Potential Customer' }}
      </button>
    </header>

    <p v-if="errorMessage" class="clients-error" role="alert">{{ errorMessage }}</p>
    <p v-if="successMessage" class="clients-success" role="status">{{ successMessage }}</p>

    <div v-if="showForm" class="panel customer-form-panel">
      <div class="customer-panel-heading">
        <div>
          <h2>{{ editingId ? 'Edit Potential Customer' : 'Register Potential Customer' }}</h2>
          <p>Enter the facility and contact information below.</p>
        </div>
        <span class="required-note">* Required field</span>
      </div>

      <form @submit.prevent="saveCustomer">
        <div class="form-section">
          <h3><span>01</span> Facility Information</h3>
          <div class="form-grid">
            <label class="full-width">
              Facility Name <span class="required">*</span>
              <input v-model.trim="form.facilityName" required maxlength="500" placeholder="Enter facility or organization name">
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
              <input v-model.trim="form.companyCategory" maxlength="500" placeholder="Enter company category">
            </label>
            <label>
              Company Type
              <input v-model.trim="form.companyType" maxlength="500" placeholder="Enter company type">
            </label>
            <label>
              Address
              <input v-model.trim="form.address" maxlength="500" placeholder="City, sub-city or location">
            </label>
          </div>
        </div>

        <div class="form-section">
          <h3><span>02</span> Contact Information</h3>
          <div class="form-grid">
            <label>
              Contact Person
              <input v-model.trim="form.contactPerson" maxlength="500" placeholder="Full name">
            </label>
            <label>
              Phone Number
              <input v-model.trim="form.phone" maxlength="500" type="tel" placeholder="Phone number">
            </label>
            <label class="full-width">
              Email Address
              <input v-model.trim="form.email" maxlength="500" type="email" placeholder="name@example.com">
            </label>
          </div>
        </div>

        <div class="form-section">
          <h3><span>03</span> Additional Information</h3>
          <label>
            Remarks
            <textarea v-model.trim="form.remarks" maxlength="500" rows="3" placeholder="Add relevant notes"></textarea>
          </label>
        </div>

        <div class="form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button" :disabled="saving">
            {{ saving ? 'Saving...' : editingId ? 'Update Potential Customer' : 'Save Potential Customer' }}
          </button>
        </div>
      </form>
    </div>

    <div v-if="convertingCustomer" class="panel customer-form-panel">
      <div class="customer-panel-heading">
        <div>
          <h2>Convert to Registered Client</h2>
          <p>Register {{ convertingCustomer.facilityName }} as a client.</p>
        </div>
      </div>
      <form @submit.prevent="convertCustomer">
        <label>
          Customer Code <span class="required">*</span>
          <input v-model.trim="conversionCode" required maxlength="100" placeholder="Enter a unique customer code">
        </label>
        <div class="form-actions">
          <button type="button" class="secondary-button" @click="cancelConversion">Cancel</button>
          <button type="submit" class="primary-button" :disabled="converting">
            {{ converting ? 'Converting...' : 'Confirm Conversion' }}
          </button>
        </div>
      </form>
    </div>

    <div class="panel customer-list-panel">
      <div class="customer-panel-heading">
        <div>
          <h2>Potential Customer List</h2>
          <p>{{ customers.length }} prospect record(s) in your organization.</p>
        </div>
        <button class="secondary-button" :disabled="loading" @click="loadCustomers">
          {{ loading ? 'Loading...' : 'Refresh' }}
        </button>
      </div>

      <div class="clients-table-scroll">
        <table class="clients-table">
          <thead>
            <tr>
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
              <td colspan="6">
                <div class="customer-empty-state">
                  <strong>Loading potential customers...</strong>
                  <p>Please wait while records are retrieved.</p>
                </div>
              </td>
            </tr>
            <tr v-else-if="customers.length === 0">
              <td colspan="6">
                <div class="customer-empty-state">
                  <div class="customer-empty-icon">◎</div>
                  <strong>No potential customers yet</strong>
                  <p>Potential customer records will appear here after they are added.</p>
                  <button class="secondary-button" @click="openNewForm">+ Add First Customer</button>
                </div>
              </td>
            </tr>
            <tr v-for="customer in customers" :key="customer._id">
              <td>{{ customer.facilityName }}</td>
              <td>{{ customer.contactPerson || '—' }}</td>
              <td>{{ customer.phone || '—' }}</td>
              <td>{{ customer.ownership || '—' }}</td>
              <td>
                <select
                  v-if="!['CONVERTED', 'LOST'].includes(customer.status)"
                  :value="customer.status"
                  :disabled="statusUpdatingId === customer._id"
                  @change="changeStatus(customer, $event.target.value)"
                >
                  <option value="NEW">New</option>
                  <option value="CONTACTED">Contacted</option>
                  <option value="NEGOTIATING">Negotiating</option>
                  <option value="LOST">Lost</option>
                </select>
                <span v-else>{{ customer.status }}</span>
              </td>
              <td>
                <div class="customer-actions">
                  <button
                    v-if="!['CONVERTED', 'LOST'].includes(customer.status)"
                    class="secondary-button"
                    :disabled="saving || converting"
                    @click="editCustomer(customer)"
                  >Edit</button>
                  <button
                    v-if="!['CONVERTED', 'LOST'].includes(customer.status)"
                    class="primary-button"
                    :disabled="converting"
                    @click="startConversion(customer)"
                  >Convert</button>
                  <span v-if="customer.status === 'CONVERTED'">Registered</span>
                  <span v-else-if="customer.status === 'LOST'">Closed</span>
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
import { onMounted, reactive, ref } from 'vue'
import { apiRequest } from '../../services/api'

const showForm = ref(false)
const loading = ref(true)
const saving = ref(false)
const converting = ref(false)
const statusUpdatingId = ref(null)
const editingId = ref(null)
const customers = ref([])
const errorMessage = ref('')
const successMessage = ref('')
const convertingCustomer = ref(null)
const conversionCode = ref('')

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

function clearMessages() {
  errorMessage.value = ''
  successMessage.value = ''
}

function resetForm() {
  Object.assign(form, emptyForm())
  editingId.value = null
  showForm.value = false
}

function openNewForm() {
  if (showForm.value && !editingId.value) {
    resetForm()
    return
  }
  resetForm()
  showForm.value = true
  clearMessages()
}

async function loadCustomers() {
  loading.value = true
  errorMessage.value = ''

  try {
    const result = await apiRequest('/potential-customers')
    customers.value = Array.isArray(result?.data) ? result.data : []
  } catch (error) {
    errorMessage.value = error.message || 'Unable to load potential customers.'
  } finally {
    loading.value = false
  }
}

function editCustomer(customer) {
  editingId.value = customer._id
  Object.assign(form, emptyForm(), {
    facilityName: customer.facilityName || '',
    contactPerson: customer.contactPerson || '',
    phone: customer.phone || '',
    email: customer.email || '',
    address: customer.address || '',
    ownership: customer.ownership || '',
    companyCategory: customer.companyCategory || '',
    companyType: customer.companyType || '',
    remarks: customer.remarks || '',
  })
  convertingCustomer.value = null
  showForm.value = true
  clearMessages()
}

async function saveCustomer() {
  saving.value = true
  clearMessages()

  try {
    const isEditing = Boolean(editingId.value)
    const result = await apiRequest(
      isEditing ? `/potential-customers/${editingId.value}` : '/potential-customers',
      {
        method: isEditing ? 'PATCH' : 'POST',
        body: JSON.stringify({ ...form }),
      },
    )

    if (result?.data) {
      const index = customers.value.findIndex(item => item._id === result.data._id)
      if (index >= 0) customers.value[index] = result.data
      else customers.value.unshift(result.data)
    } else {
      await loadCustomers()
    }

    resetForm()
    successMessage.value = result?.message || 'Potential customer saved successfully.'
  } catch (error) {
    errorMessage.value = error.message || 'Unable to save potential customer.'
  } finally {
    saving.value = false
  }
}

async function changeStatus(customer, status) {
  statusUpdatingId.value = customer._id
  clearMessages()

  try {
    const result = await apiRequest(`/potential-customers/${customer._id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })

    if (result?.data) {
      const index = customers.value.findIndex(item => item._id === customer._id)
      if (index >= 0) customers.value[index] = result.data
    } else {
      await loadCustomers()
    }
    successMessage.value = result?.message || 'Prospect status updated.'
  } catch (error) {
    errorMessage.value = error.message || 'Unable to update prospect status.'
    await loadCustomers()
  } finally {
    statusUpdatingId.value = null
  }
}

function startConversion(customer) {
  convertingCustomer.value = customer
  conversionCode.value = ''
  showForm.value = false
  editingId.value = null
  clearMessages()
}

function cancelConversion() {
  convertingCustomer.value = null
  conversionCode.value = ''
}

async function convertCustomer() {
  if (!convertingCustomer.value) return

  converting.value = true
  clearMessages()

  try {
    const result = await apiRequest(
      `/potential-customers/${convertingCustomer.value._id}/convert`,
      {
        method: 'POST',
        body: JSON.stringify({ customerCode: conversionCode.value }),
      },
    )

    cancelConversion()
    await loadCustomers()
    successMessage.value = result?.message || 'Potential customer converted successfully.'
  } catch (error) {
    errorMessage.value = error.message || 'Unable to convert potential customer.'
  } finally {
    converting.value = false
  }
}

onMounted(loadCustomers)
</script>
