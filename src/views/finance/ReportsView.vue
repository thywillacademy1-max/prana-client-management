<template>
  <section class="page-container reports-page">
    <header class="page-heading">
      <div>
        <div class="page-eyebrow">FINANCIAL MANAGEMENT</div>
        <h1>Financial Reports</h1>
        <p>Analyze organizational income, expenses, and financial performance.</p>
      </div>
      <button class="secondary-button" @click="resetFilters">Reset Filters</button>
    </header>

    <section class="reports-filters panel">
      <label>
        From Date
        <input v-model="startDate" type="date">
      </label>
      <label>
        To Date
        <input v-model="endDate" type="date">
      </label>
      <label>
        Record Type
        <select v-model="typeFilter">
          <option value="">All Types</option>
          <option value="INCOME">Income</option>
          <option value="EXPENSE">Expense</option>
        </select>
      </label>
    </section>

    <section class="reports-summary">
      <article class="overview-card">
        <span class="card-label">Total Income</span>
        <div class="card-value income-value">ETB {{ money(totalIncome) }}</div>
        <p>Income in selected period</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Total Expenses</span>
        <div class="card-value expense-value">ETB {{ money(totalExpenses) }}</div>
        <p>Expenses in selected period</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Net Balance</span>
        <div class="card-value">ETB {{ money(netBalance) }}</div>
        <p>Income minus expenses</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Transactions</span>
        <div class="card-value">{{ filteredRecords.length }}</div>
        <p>Records in selected period</p>
      </article>
    </section>

    <section class="reports-breakdowns">
      <article class="panel report-panel">
        <div class="billing-panel-heading">
          <div>
            <h2>Income by Category</h2>
            <p>Distribution of recorded income.</p>
          </div>
        </div>
        <div v-if="incomeBreakdown.length" class="report-category-list">
          <div v-for="item in incomeBreakdown" :key="item.category" class="report-category-row">
            <div class="report-category-info">
              <span>{{ item.category }}</span>
              <strong>ETB {{ money(item.amount) }}</strong>
            </div>
            <div class="report-progress-track">
              <div class="report-progress income-progress" :style="{ width: item.percentage + '%' }"></div>
            </div>
          </div>
        </div>
        <p v-else class="report-empty">No income records in this period.</p>
      </article>

      <article class="panel report-panel">
        <div class="billing-panel-heading">
          <div>
            <h2>Expenses by Category</h2>
            <p>Distribution of recorded expenses.</p>
          </div>
        </div>
        <div v-if="expenseBreakdown.length" class="report-category-list">
          <div v-for="item in expenseBreakdown" :key="item.category" class="report-category-row">
            <div class="report-category-info">
              <span>{{ item.category }}</span>
              <strong>ETB {{ money(item.amount) }}</strong>
            </div>
            <div class="report-progress-track">
              <div class="report-progress expense-progress" :style="{ width: item.percentage + '%' }"></div>
            </div>
          </div>
        </div>
        <p v-else class="report-empty">No expense records in this period.</p>
      </article>
    </section>

    <section class="panel report-transactions">
      <div class="billing-panel-heading">
        <div>
          <h2>Transaction Summary</h2>
          <p>Detailed financial records for the selected period.</p>
        </div>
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
              <td><strong>{{ money(record.amount) }}</strong></td>
            </tr>
            <tr v-if="filteredRecords.length === 0">
              <td colspan="6" class="financial-record-empty">
                No transactions found for the selected filters.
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
          </div>
          <div class="finance-mobile-card-total">
            <span>{{ record.type === 'INCOME' ? 'Income Amount' : 'Expense Amount' }}</span>
            <strong>ETB {{ money(record.amount) }}</strong>
          </div>
        </article>
        <div v-if="filteredRecords.length === 0" class="finance-mobile-empty">
          No transactions found for the selected filters.
        </div>
      </div>

      <div class="financial-record-footer">
        <span>Showing {{ filteredRecords.length }} transactions</span>
        <strong>Net balance: ETB {{ money(netBalance) }}</strong>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useFinanceStore } from '../../stores/finance'

const financeStore = useFinanceStore()
const { financialRecords: records } = storeToRefs(financeStore)

const startDate = ref('')
const endDate = ref('')
const typeFilter = ref('')

const filteredRecords = computed(() =>
  records.value
    .filter(record => !startDate.value || record.date >= startDate.value)
    .filter(record => !endDate.value || record.date <= endDate.value)
    .filter(record => !typeFilter.value || record.type === typeFilter.value)
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date)),
)

const totalIncome = computed(() =>
  filteredRecords.value
    .filter(record => record.type === 'INCOME')
    .reduce((sum, record) => sum + Number(record.amount), 0),
)

const totalExpenses = computed(() =>
  filteredRecords.value
    .filter(record => record.type === 'EXPENSE')
    .reduce((sum, record) => sum + Number(record.amount), 0),
)

const netBalance = computed(() => totalIncome.value - totalExpenses.value)

const makeBreakdown = type => {
  const totals = {}

  filteredRecords.value
    .filter(record => record.type === type)
    .forEach(record => {
      totals[record.category] = (totals[record.category] || 0) + Number(record.amount)
    })

  const entries = Object.entries(totals).map(([category, amount]) => ({
    category,
    amount,
  }))

  const maximum = Math.max(0, ...entries.map(item => item.amount))

  return entries
    .map(item => ({
      ...item,
      percentage: maximum ? (item.amount / maximum) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount)
}

const incomeBreakdown = computed(() => makeBreakdown('INCOME'))
const expenseBreakdown = computed(() => makeBreakdown('EXPENSE'))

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
  })[method] || method || '—'
}

function resetFilters() {
  startDate.value = ''
  endDate.value = ''
  typeFilter.value = ''
}
</script>
