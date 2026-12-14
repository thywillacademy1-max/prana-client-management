<template>
  <section class="page-container payments-page">
    <header class="page-heading">
      <div>
        <div class="page-eyebrow">FINANCIAL MANAGEMENT</div>
        <h1>Payments</h1>
        <p>Monitor received payments and review transaction history.</p>
      </div>
    </header>

    <section class="billing-summary">
      <article class="overview-card">
        <span class="card-label">Total Received</span>
        <div class="card-value">ETB {{ money(totalReceived) }}</div>
        <p>All recorded payments</p>
      </article>

      <article class="overview-card">
        <span class="card-label">Transactions</span>
        <div class="card-value">{{ payments.length }}</div>
        <p>Total payment records</p>
      </article>

      <article class="overview-card">
        <span class="card-label">Cash Received</span>
        <div class="card-value">ETB {{ money(cashReceived) }}</div>
        <p>Payments made in cash</p>
      </article>

      <article class="overview-card">
        <span class="card-label">Bank Transfers</span>
        <div class="card-value">ETB {{ money(bankReceived) }}</div>
        <p>Payments made by bank</p>
      </article>
    </section>

    <section class="panel billing-list-panel">
      <div class="billing-panel-heading">
        <div>
          <h2>Payment Register</h2>
          <p>All payments recorded against customer invoices.</p>
        </div>
      </div>

      <div class="billing-filters">
        <input
          v-model="search"
          placeholder="Search customer, invoice, or reference..."
        >

        <select v-model="methodFilter">
          <option value="">All Payment Methods</option>
          <option value="CASH">Cash</option>
          <option value="BANK_TRANSFER">Bank Transfer</option>
          <option value="MOBILE_MONEY">Mobile Money</option>
          <option value="CHEQUE">Cheque</option>
          <option value="OTHER">Other</option>
        </select>
      </div>

      <div class="billing-table-wrap">
        <table class="billing-table">
          <thead>
            <tr>
              <th>Payment Date</th>
              <th>Customer</th>
              <th>Invoice Number</th>
              <th>Method</th>
              <th>Reference</th>
              <th>Amount (ETB)</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="payment in filteredPayments" :key="payment.id">
              <td>{{ payment.date }}</td>
              <td>{{ payment.customerName }}</td>
              <td>{{ payment.invoiceNumber }}</td>
              <td>{{ displayMethod(payment.method) }}</td>
              <td>{{ payment.reference || '—' }}</td>
              <td><strong>{{ money(payment.amount) }}</strong></td>
            </tr>

            <tr v-if="filteredPayments.length === 0">
              <td colspan="6" class="payments-empty">
                {{ payments.length === 0
                  ? 'No payments recorded yet. Record a payment from Billing & Invoices.'
                  : 'No payments match your search.' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>


      <div class="finance-mobile-cards">
        <article
          v-for="payment in filteredPayments"
          :key="'mobile-' + payment.id"
          class="finance-mobile-card"
        >
          <div class="finance-mobile-card-heading">
            <strong>{{ payment.invoiceNumber }}</strong>
            <span class="finance-mobile-tag">{{ displayMethod(payment.method) }}</span>
          </div>
          <p class="finance-mobile-card-description">{{ payment.customerName }}</p>
          <div class="finance-mobile-card-details">
            <div><span>Payment Date</span><strong>{{ payment.date }}</strong></div>
            <div><span>Reference</span><strong>{{ payment.reference || '—' }}</strong></div>
          </div>
          <div class="finance-mobile-card-total">
            <span>Amount Received</span>
            <strong>ETB {{ money(payment.amount) }}</strong>
          </div>
        </article>
        <div v-if="filteredPayments.length === 0" class="finance-mobile-empty">
          {{ payments.length === 0
            ? 'No payments recorded yet. Record a payment from Billing & Invoices.'
            : 'No payments match your search.' }}
        </div>
      </div>

      <div class="payments-footer">
        <div class="payments-footer-count">
          Showing {{ filteredPayments.length }} of {{ payments.length }} transactions
        </div>
        <div class="payments-footer-total">
          Filtered total: ETB {{ money(filteredTotal) }}
        </div>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useFinanceStore } from '../../stores/finance'

const financeStore = useFinanceStore()
const { invoices } = storeToRefs(financeStore)

const search = ref('')
const methodFilter = ref('')

const payments = computed(() =>
  invoices.value.flatMap(invoice =>
    (invoice.payments || []).map(payment => ({
      ...payment,
      invoiceNumber: invoice.invoiceNumber,
      customerName: invoice.customerName,
    })),
  ).sort((a, b) => new Date(b.date) - new Date(a.date)),
)

const filteredPayments = computed(() => {
  const term = search.value.trim().toLowerCase()

  return payments.value.filter(payment => {
    const matchesSearch =
      payment.customerName.toLowerCase().includes(term) ||
      payment.invoiceNumber.toLowerCase().includes(term) ||
      (payment.reference || '').toLowerCase().includes(term)

    const matchesMethod =
      !methodFilter.value || payment.method === methodFilter.value

    return matchesSearch && matchesMethod
  })
})

const totalReceived = computed(() =>
  payments.value.reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
)

const cashReceived = computed(() =>
  payments.value
    .filter(payment => payment.method === 'CASH')
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
)

const bankReceived = computed(() =>
  payments.value
    .filter(payment => payment.method === 'BANK_TRANSFER')
    .reduce((sum, payment) => sum + Number(payment.amount || 0), 0),
)

const filteredTotal = computed(() =>
  filteredPayments.value.reduce(
    (sum, payment) => sum + Number(payment.amount || 0),
    0,
  ),
)

function money(value) {
  return (Number(value) || 0).toLocaleString('en-ET', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function displayMethod(method) {
  const methods = {
    CASH: 'Cash',
    BANK_TRANSFER: 'Bank Transfer',
    MOBILE_MONEY: 'Mobile Money',
    CHEQUE: 'Cheque',
    OTHER: 'Other',
  }

  return methods[method] || method || '—'
}
</script>
