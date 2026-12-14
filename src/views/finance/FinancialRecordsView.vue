<template>
  <section class="page-container financial-records-page">
    <header class="page-heading">
      <div>
        <div class="page-eyebrow">FINANCIAL MANAGEMENT</div>
        <h1>Financial Records</h1>
        <p>Track and manage all organizational income and expenses.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Add Record' }}
      </button>
    </header>

    <section class="financial-records-summary">
      <article class="overview-card">
        <span class="card-label">Total Income</span>
        <div class="card-value income-value">ETB {{ money(totalIncome) }}</div>
        <p>All recorded income</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Total Expenses</span>
        <div class="card-value expense-value">ETB {{ money(totalExpenses) }}</div>
        <p>All recorded expenses</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Net Balance</span>
        <div class="card-value">ETB {{ money(netBalance) }}</div>
        <p>Income minus expenses</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Total Records</span>
        <div class="card-value">{{ records.length }}</div>
        <p>Recorded transactions</p>
      </article>
    </section>

    <section v-if="showForm" class="panel financial-record-form">
      <div class="billing-panel-heading">
        <div>
          <h2>Add Financial Record</h2>
          <p>Enter the details of an income or expense transaction.</p>
        </div>
      </div>

      <form @submit.prevent="addRecord">
        <div class="financial-record-fields">
          <label>
            Record Type *
            <select v-model="form.type" required>
              <option value="INCOME">Income</option>
              <option value="EXPENSE">Expense</option>
            </select>
          </label>

          <label>
            Date *
            <input v-model="form.date" type="date" required>
          </label>

          <label>
            Category *
            <select v-model="form.category" required>
              <option disabled value="">Select category</option>
              <option v-for="category in categories" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
          </label>

          <label>
            Amount (ETB) *
            <input v-model.number="form.amount" type="number" min="0.01" step="0.01" required placeholder="0.00">
          </label>

          <label class="financial-record-wide">
            Description *
            <input v-model.trim="form.description" type="text" required placeholder="Describe this transaction">
          </label>

          <label>
            Payment Method
            <select v-model="form.method">
              <option value="CASH">Cash</option>
              <option value="BANK_TRANSFER">Bank Transfer</option>
              <option value="MOBILE_MONEY">Mobile Money</option>
              <option value="CHEQUE">Cheque</option>
              <option value="OTHER">Other</option>
            </select>
          </label>

          <label>
            Reference Number
            <input v-model.trim="form.reference" type="text" placeholder="Optional reference">
          </label>
        </div>

        <div class="financial-record-form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save Record</button>
        </div>
      </form>
    </section>

    <section class="panel financial-record-register">
      <div class="billing-panel-heading">
        <div>
          <h2>Financial Transaction Register</h2>
          <p>Review all recorded income and expenses.</p>
        </div>
      </div>

      <div class="financial-record-filters">
        <input v-model="search" placeholder="Search description, category, or reference...">
        <select v-model="typeFilter">
          <option value="">All Record Types</option>
          <option value="INCOME">Income</option>
          <option value="EXPENSE">Expense</option>
        </select>
        <select v-model="categoryFilter">
          <option value="">All Categories</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category }}
          </option>
        </select>
      </div>

      <div class="billing-table-wrap">
        <table class="billing-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Category</th>
              <th>Description</th>
              <th>Method</th>
              <th>Reference</th>
              <th>Amount (ETB)</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in filteredRecords" :key="record.id">
              <td>{{ record.date }}</td>
              <td>
                <span :class="['financial-record-type', record.type.toLowerCase()]">
                  {{ record.type }}
                </span>
              </td>
              <td>{{ record.category }}</td>
              <td>{{ record.description }}</td>
              <td>{{ displayMethod(record.method) }}</td>
              <td>{{ record.reference || '—' }}</td>
              <td><strong>{{ money(record.amount) }}</strong></td>
            </tr>
            <tr v-if="filteredRecords.length === 0">
              <td colspan="7" class="financial-record-empty">
                {{ records.length === 0 ? 'No financial records yet. Add your first record.' : 'No records match your filters.' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>


      <div class="finance-mobile-cards">
        <article
          v-for="record in filteredRecords"
          :key="'mobile-' + record.id"
          class="finance-mobile-card"
        >
          <div class="finance-mobile-card-heading">
            <strong>{{ record.category }}</strong>
            <span :class="['financial-record-type', record.type.toLowerCase()]">
              {{ record.type }}
            </span>
          </div>
          <p class="finance-mobile-card-description">{{ record.description }}</p>
          <div class="finance-mobile-card-details">
            <div><span>Date</span><strong>{{ record.date }}</strong></div>
            <div><span>Payment Method</span><strong>{{ displayMethod(record.method) }}</strong></div>
            <div><span>Reference</span><strong>{{ record.reference || '—' }}</strong></div>
          </div>
          <div class="finance-mobile-card-total">
            <span>{{ record.type === 'INCOME' ? 'Income Amount' : 'Expense Amount' }}</span>
            <strong>ETB {{ money(record.amount) }}</strong>
          </div>
        </article>
        <div v-if="filteredRecords.length === 0" class="finance-mobile-empty">
          {{ records.length === 0
            ? 'No financial records yet. Add your first record.'
            : 'No records match your filters.' }}
        </div>
      </div>

      <div class="financial-record-footer">
        <span>Showing {{ filteredRecords.length }} of {{ records.length }} records</span>
        <strong>Filtered total: ETB {{ money(filteredTotal) }}</strong>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useFinanceStore } from '../../stores/finance'

const financeStore = useFinanceStore()
const { financialRecords: records } = storeToRefs(financeStore)

const showForm = ref(false)
const search = ref('')
const typeFilter = ref('')
const categoryFilter = ref('')

const categories = [
  'Program Fees',
  'Donations',
  'Grants',
  'Service Revenue',
  'Office Supplies',
  'Salaries',
  'Rent',
  'Utilities',
  'Transport',
  'Equipment',
  'Marketing',
  'Other',
]

const today = new Date().toISOString().slice(0, 10)

const emptyForm = () => ({
  type: 'INCOME',
  date: today,
  category: '',
  amount: '',
  description: '',
  method: 'CASH',
  reference: '',
})

const form = reactive(emptyForm())

const totalIncome = computed(() =>
  records.value
    .filter(record => record.type === 'INCOME')
    .reduce((sum, record) => sum + Number(record.amount), 0),
)

const totalExpenses = computed(() =>
  records.value
    .filter(record => record.type === 'EXPENSE')
    .reduce((sum, record) => sum + Number(record.amount), 0),
)

const netBalance = computed(() => totalIncome.value - totalExpenses.value)

const filteredRecords = computed(() => {
  const term = search.value.trim().toLowerCase()

  return [...records.value]
    .filter(record => !typeFilter.value || record.type === typeFilter.value)
    .filter(record => !categoryFilter.value || record.category === categoryFilter.value)
    .filter(record =>
      !term ||
      [record.description, record.category, record.reference]
        .some(value => String(value || '').toLowerCase().includes(term)),
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date))
})

const filteredTotal = computed(() =>
  filteredRecords.value.reduce((sum, record) => sum + Number(record.amount), 0),
)

function money(value) {
  return Number(value || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function displayMethod(method) {
  return ({
    CASH: 'Cash',
    BANK_TRANSFER: 'Bank Transfer',
    MOBILE_MONEY: 'Mobile Money',
    CHEQUE: 'Cheque',
    OTHER: 'Other',
  })[method] || method
}

function resetForm() {
  Object.assign(form, emptyForm())
  showForm.value = false
}

function addRecord() {
  const amount = Number(form.amount)

  if (!Number.isFinite(amount) || amount <= 0 || !form.description || !form.category || !form.date) {
    return
  }

  records.value.unshift({
    id: Date.now(),
    type: form.type,
    date: form.date,
    category: form.category,
    amount: Number(amount.toFixed(2)),
    description: form.description,
    method: form.method,
    reference: form.reference,
  })

  resetForm()
}
</script>
