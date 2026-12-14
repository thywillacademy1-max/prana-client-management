
<template>
  <section class="page-container billing-page">
    <header class="page-heading billing-heading">
      <div>
        <div class="page-eyebrow">FINANCIAL MANAGEMENT</div>
        <h1>Billing & Invoices</h1>
        <p>Create invoices, monitor customer balances, and track billing activity.</p>
      </div>
      <button class="primary-button" @click="showForm = !showForm">
        {{ showForm ? 'Close Form' : '+ Create Invoice' }}
      </button>
    </header>

    <section class="billing-summary">
      <article class="overview-card">
        <span class="card-label">Total Invoiced</span>
        <div class="card-value">ETB {{ money(totalInvoiced) }}</div>
        <p>All non-cancelled invoices</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Paid</span>
        <div class="card-value">ETB {{ money(totalPaid) }}</div>
        <p>Recorded paid amounts</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Outstanding</span>
        <div class="card-value">ETB {{ money(outstanding) }}</div>
        <p>Remaining customer balances</p>
      </article>
      <article class="overview-card">
        <span class="card-label">Overdue Invoices</span>
        <div class="card-value">{{ overdueCount }}</div>
        <p>Invoices past their due date</p>
      </article>
    </section>

    <div v-if="showForm" class="billing-modal-backdrop" @click.self="resetForm">
      <div class="panel billing-form-panel billing-modal">
      <div class="billing-panel-heading">
        <div>
          <h2>Create New Invoice</h2>
          <p>Enter invoice information and billing details.</p>
        </div>
        <span class="billing-required-note">* Required field</span>
      </div>

      <form @submit.prevent="saveInvoice">
        <div class="billing-section-title">Invoice Information</div>

        <div class="billing-form-grid">
          <label>
            Invoice Number <span>*</span>
            <input v-model.trim="form.invoiceNumber" required placeholder="e.g. INV-2026-001">
          </label>

          <label>
            Customer Name <span>*</span>
            <input v-model.trim="form.customerName" required placeholder="Enter customer name">
          </label>

          <label>
            Contract Number
            <input v-model.trim="form.contractNumber" placeholder="Optional contract reference">
          </label>

          <label>
            Issue Date <span>*</span>
            <input v-model="form.issueDate" type="date" required>
          </label>

          <label>
            Due Date <span>*</span>
            <input v-model="form.dueDate" type="date" :min="form.issueDate" required>
          </label>

          <label>
            Invoice Status
            <select v-model="form.status">
              <option value="DRAFT">Draft</option>
              <option value="ISSUED">Issued</option>
            </select>
          </label>
        </div>

        <div class="billing-section-heading">
          <div>
            <div class="billing-section-title">Invoice Items</div>
            <p>Add services or products included in this invoice.</p>
          </div>
          <button type="button" class="secondary-button" @click="addItem">
            + Add Item
          </button>
        </div>

        <div class="billing-item-list">
          <div v-for="(item, index) in form.items" :key="item.id" class="billing-item-card">
            <div class="billing-item-heading">
              <strong>Item {{ index + 1 }}</strong>
              <button
                v-if="form.items.length > 1"
                type="button"
                class="billing-remove-button"
                @click="removeItem(item.id)"
              >
                Remove
              </button>
            </div>

            <div class="billing-form-grid">
              <label>
                Description <span>*</span>
                <input v-model.trim="item.description" required placeholder="Service or product">
              </label>

              <label>
                Quantity <span>*</span>
                <input v-model.number="item.quantity" type="number" min="0.01" step="0.01" required>
              </label>

              <label>
                Unit Price (ETB) <span>*</span>
                <input v-model.number="item.unitPrice" type="number" min="0" step="0.01" required>
              </label>

              <label>
                Amount (ETB)
                <input :value="money(item.quantity * item.unitPrice)" readonly>
              </label>
            </div>
          </div>
        </div>

        <div class="billing-section-title">Invoice Adjustments</div>

        <div class="billing-form-grid">
          <label>
            Discount (ETB)
            <input v-model.number="form.discount" type="number" min="0" step="0.01">
          </label>

          <label>
            Tax Rate (%)
            <input v-model.number="form.taxRate" type="number" min="0" max="100" step="0.01">
          </label>
        </div>

        <div class="billing-total-box">
          <div><span>Subtotal</span><strong>ETB {{ money(subtotal) }}</strong></div>
          <div><span>Discount</span><strong>ETB {{ money(form.discount) }}</strong></div>
          <div><span>Tax</span><strong>ETB {{ money(taxAmount) }}</strong></div>
          <div class="billing-grand-total"><span>Invoice Total</span><strong>ETB {{ money(invoiceTotal) }}</strong></div>
        </div>

        <label class="billing-notes">
          Invoice Notes
          <textarea v-model.trim="form.notes" rows="3" placeholder="Additional invoice information"></textarea>
        </label>

        <div class="billing-form-actions">
          <button type="button" class="secondary-button" @click="resetForm">Cancel</button>
          <button type="submit" class="primary-button">Save Invoice</button>
        </div>
      </form>
      </div>
    </div>

    <section class="panel billing-list-panel">
      <div class="billing-panel-heading">
        <div>
          <h2>Invoice Register</h2>
          <p>Search and monitor all recorded invoices.</p>
        </div>
      </div>

      <div class="billing-filters">
        <input v-model="search" placeholder="Search invoice or customer...">
        <select v-model="statusFilter">
          <option value="">All Statuses</option>
          <option value="DRAFT">Draft</option>
          <option value="ISSUED">Issued</option>
          <option value="PAID">Paid</option>
          <option value="PARTIALLY_PAID">Partially Paid</option>
          <option value="OVERDUE">Overdue</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      <div class="billing-table-scroll">
        <table class="billing-table">
          <thead>
            <tr>
              <th>INVOICE NUMBER</th>
              <th>CUSTOMER</th>
              <th>ISSUE DATE</th>
              <th>DUE DATE</th>
              <th>TOTAL (ETB)</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="invoice in filteredInvoices" :key="invoice.id">
              <td><strong>{{ invoice.invoiceNumber }}</strong></td>
              <td>{{ invoice.customerName }}</td>
              <td>{{ invoice.issueDate }}</td>
              <td>{{ invoice.dueDate }}</td>
              <td>{{ money(invoice.total) }}</td>
              <td>
                <span class="billing-status" :class="statusClass(invoice)">
                  {{ displayStatus(invoice) }}
                </span>
              </td>
              <td class="billing-actions">
                <button class="billing-view-button" @click="selectedInvoice = invoice">
                  View
                </button>
                <button
                  class="billing-payment-button"
                  @click="paymentInvoice = invoice; paymentForm.amount = invoice.total - invoice.paidAmount; paymentForm.date = today"
                >
                  Record Payment
                </button>
                <button class="billing-remove-button" @click="deleteInvoice(invoice.id)">
                  Delete
                </button>
              </td>
            </tr>

            <tr v-if="filteredInvoices.length === 0">
              <td colspan="7">
                <div class="billing-empty-state">
                  <strong>No invoices found</strong>
                  <p>Create an invoice to get started.</p>
                  <button class="secondary-button" @click="showForm = true">
                    + Create First Invoice
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="billing-mobile-cards">
        <article
          v-for="invoice in filteredInvoices"
          :key="'mobile-' + invoice.id"
          class="billing-mobile-card"
        >
          <div class="billing-mobile-card-heading">
            <strong>{{ invoice.invoiceNumber }}</strong>
            <span class="billing-status" :class="statusClass(invoice)">
              {{ displayStatus(invoice) }}
            </span>
          </div>

          <div class="billing-mobile-card-customer">
            {{ invoice.customerName }}
          </div>

          <div class="billing-mobile-card-details">
            <div>
              <span>Issue Date</span>
              <strong>{{ invoice.issueDate }}</strong>
            </div>
            <div>
              <span>Due Date</span>
              <strong>{{ invoice.dueDate }}</strong>
            </div>
            <div class="billing-mobile-card-total">
              <span>Total Amount</span>
              <strong>{{ money(invoice.total) }} ETB</strong>
            </div>
          </div>

          <div class="billing-mobile-card-actions">
            <button class="billing-view-button" @click="selectedInvoice = invoice">View</button>
            <button
              class="billing-payment-button"
              @click="paymentInvoice = invoice; paymentForm.amount = invoice.total - invoice.paidAmount; paymentForm.date = today"
            >Record Payment</button>
            <button class="billing-remove-button" @click="deleteInvoice(invoice.id)">Delete</button>
          </div>
        </article>

        <div v-if="filteredInvoices.length === 0" class="billing-mobile-empty">
          <strong>No invoices found</strong>
          <p>Create an invoice to get started.</p>
          <button class="secondary-button" @click="showForm = true">+ Create First Invoice</button>
        </div>
      </div>
    </section>


    <div v-if="selectedInvoice" class="invoice-preview-backdrop" @click.self="selectedInvoice = null">
      <div class="invoice-preview-window">
        <div class="invoice-preview-toolbar">
          <strong>Invoice Preview</strong>
          <div>
            <button class="secondary-button" @click="selectedInvoice = null">Close</button>
            <button class="primary-button" @click="printInvoice">Print / Save PDF</button>
          </div>
        </div>

        <article class="printable-invoice">
          <header class="print-invoice-header">
            <div>
              <div class="print-company-name">PRANA</div>
              <p>Client Management & Professional Services</p>
              <p>Official Invoice</p>
            </div>
            <div class="print-invoice-title">
              <h1>INVOICE</h1>
              <strong>{{ selectedInvoice.invoiceNumber }}</strong>
              <span class="billing-status" :class="statusClass(selectedInvoice)">
                {{ displayStatus(selectedInvoice) }}
              </span>
            </div>
          </header>

          <div class="print-invoice-meta">
            <div>
              <span>ISSUE DATE</span>
              <strong>{{ selectedInvoice.issueDate }}</strong>
            </div>
            <div>
              <span>DUE DATE</span>
              <strong>{{ selectedInvoice.dueDate }}</strong>
            </div>
            <div>
              <span>CONTRACT REFERENCE</span>
              <strong>{{ selectedInvoice.contractNumber || '—' }}</strong>
            </div>
          </div>

          <section class="print-bill-to">
            <span>BILL TO</span>
            <h2>{{ selectedInvoice.customerName }}</h2>
          </section>

          <table class="print-invoice-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Description</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Amount (ETB)</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in selectedInvoice.items" :key="item.id">
                <td>{{ index + 1 }}</td>
                <td>{{ item.description }}</td>
                <td>{{ item.quantity }}</td>
                <td>{{ money(item.unitPrice) }}</td>
                <td>{{ money(item.quantity * item.unitPrice) }}</td>
              </tr>
            </tbody>
          </table>

          <div class="print-invoice-totals">
            <div><span>Subtotal</span><strong>ETB {{ money(selectedInvoice.subtotal) }}</strong></div>
            <div><span>Discount</span><strong>ETB {{ money(selectedInvoice.discount) }}</strong></div>
            <div><span>Tax</span><strong>ETB {{ money(selectedInvoice.tax) }}</strong></div>
            <div class="print-grand-total"><span>Grand Total</span><strong>ETB {{ money(selectedInvoice.total) }}</strong></div>
            <div><span>Amount Paid</span><strong>ETB {{ money(selectedInvoice.paidAmount) }}</strong></div>
            <div class="print-balance"><span>Balance Due</span><strong>ETB {{ money(selectedInvoice.total - selectedInvoice.paidAmount) }}</strong></div>
          </div>

          <div v-if="selectedInvoice.notes" class="print-invoice-notes">
            <strong>Notes</strong>
            <p>{{ selectedInvoice.notes }}</p>
          </div>

          <footer class="print-invoice-footer">
            <div>
              <strong>Thank you for your business.</strong>
              <p>Please retain this invoice for your records.</p>
            </div>
            <div class="print-signature">
              <span>Authorized Signature</span>
            </div>
          </footer>
        </article>
      </div>
    </div>

    <div v-if="paymentInvoice" class="billing-modal-backdrop" @click.self="closePayment">
      <div class="panel billing-form-panel billing-modal payment-modal">
        <div class="billing-panel-heading">
          <div>
            <h2>Record Payment</h2>
            <p>{{ paymentInvoice.invoiceNumber }} · {{ paymentInvoice.customerName }}</p>
          </div>
          <span class="billing-required-note">* Required field</span>
        </div>

        <div class="payment-balance-summary">
          <div>
            <span>Invoice Total</span>
            <strong>ETB {{ money(paymentInvoice.total) }}</strong>
          </div>
          <div>
            <span>Already Paid</span>
            <strong>ETB {{ money(paymentInvoice.paidAmount) }}</strong>
          </div>
          <div>
            <span>Balance Due</span>
            <strong>ETB {{ money(paymentInvoice.total - paymentInvoice.paidAmount) }}</strong>
          </div>
        </div>

        <form @submit.prevent="savePayment">
          <div class="billing-form-grid">
            <label>
              Payment Amount (ETB) <span>*</span>
              <input
                v-model.number="paymentForm.amount"
                type="number"
                min="0.01"
                :max="paymentInvoice.total - paymentInvoice.paidAmount"
                step="0.01"
                required
              >
            </label>

            <label>
              Payment Date <span>*</span>
              <input v-model="paymentForm.date" type="date" :max="today" required>
            </label>

            <label>
              Payment Method <span>*</span>
              <select v-model="paymentForm.method" required>
                <option value="CASH">Cash</option>
                <option value="BANK_TRANSFER">Bank Transfer</option>
                <option value="MOBILE_MONEY">Mobile Money</option>
                <option value="CHEQUE">Cheque</option>
                <option value="OTHER">Other</option>
              </select>
            </label>

            <label>
              Reference Number
              <input v-model.trim="paymentForm.reference" placeholder="Receipt or transaction number">
            </label>
          </div>

          <label class="billing-notes">
            Payment Notes
            <textarea v-model.trim="paymentForm.notes" rows="3" placeholder="Optional payment details"></textarea>
          </label>

          <div class="billing-form-actions">
            <button type="button" class="secondary-button" @click="closePayment">Cancel</button>
            <button type="submit" class="primary-button">Save Payment</button>
          </div>
        </form>
      </div>
    </div>

    <p class="billing-demo-notice">
      Frontend demonstration: invoices are currently stored in browser memory.
      Backend persistence and payment verification will be connected later.
    </p>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useFinanceStore } from '../../stores/finance'

const showForm = ref(false)
const search = ref('')
const statusFilter = ref('')
const financeStore = useFinanceStore()
const { invoices } = storeToRefs(financeStore)
const selectedInvoice = ref(null)
const paymentInvoice = ref(null)
const paymentForm = reactive({
  amount: 0,
  date: new Date().toISOString().slice(0, 10),
  method: 'CASH',
  reference: '',
  notes: '',
})

const today = new Date().toISOString().slice(0, 10)

const createForm = () => ({
  invoiceNumber: '',
  customerName: '',
  contractNumber: '',
  issueDate: today,
  dueDate: '',
  status: 'DRAFT',
  items: [{ id: 1, description: '', quantity: 1, unitPrice: 0 }],
  discount: 0,
  taxRate: 0,
  notes: '',
})

const form = reactive(createForm())
let nextItemId = 2

const subtotal = computed(() =>
  form.items.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
    0,
  ),
)

const discountAmount = computed(() =>
  Math.min(Math.max(Number(form.discount) || 0, 0), subtotal.value),
)

const taxAmount = computed(() =>
  (subtotal.value - discountAmount.value) * (Number(form.taxRate) || 0) / 100,
)

const invoiceTotal = computed(() =>
  subtotal.value - discountAmount.value + taxAmount.value,
)

const totalInvoiced = computed(() =>
  invoices.value
    .filter(invoice => invoice.status !== 'CANCELLED')
    .reduce((sum, invoice) => sum + invoice.total, 0),
)

const totalPaid = computed(() =>
  invoices.value.reduce((sum, invoice) => sum + invoice.paidAmount, 0),
)

const outstanding = computed(() =>
  invoices.value
    .filter(invoice => invoice.status !== 'CANCELLED')
    .reduce((sum, invoice) => sum + Math.max(invoice.total - invoice.paidAmount, 0), 0),
)

const overdueCount = computed(() =>
  invoices.value.filter(invoice => isOverdue(invoice)).length,
)

const filteredInvoices = computed(() => {
  return invoices.value.filter(invoice => {
    const term = search.value.toLowerCase()

    const matchesSearch =
      invoice.invoiceNumber.toLowerCase().includes(term) ||
      invoice.customerName.toLowerCase().includes(term)

    const matchesStatus =
      !statusFilter.value || displayStatus(invoice) === statusFilter.value

    return matchesSearch && matchesStatus
  })
})

function money(value) {
  return (Number(value) || 0).toLocaleString('en-ET', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

function addItem() {
  form.items.push({
    id: nextItemId++,
    description: '',
    quantity: 1,
    unitPrice: 0,
  })
}

function removeItem(id) {
  form.items = form.items.filter(item => item.id !== id)
}

function isOverdue(invoice) {
  return (
    invoice.status === 'ISSUED' &&
    invoice.dueDate < today &&
    invoice.paidAmount < invoice.total
  )
}

function displayStatus(invoice) {
  if (invoice.status === 'CANCELLED' || invoice.status === 'DRAFT') {
    return invoice.status
  }

  if (invoice.paidAmount >= invoice.total && invoice.total > 0) {
    return 'PAID'
  }

  if (invoice.paidAmount > 0) {
    return 'PARTIALLY_PAID'
  }

  if (isOverdue(invoice)) {
    return 'OVERDUE'
  }

  return invoice.status
}

function statusClass(invoice) {
  return `status-${displayStatus(invoice).toLowerCase().replace('_', '-')}`
}

function saveInvoice() {
  if (invoices.value.some(invoice => invoice.invoiceNumber === form.invoiceNumber)) {
    alert('This invoice number already exists.')
    return
  }

  if (form.dueDate < form.issueDate) {
    alert('Due date cannot be earlier than issue date.')
    return
  }

  if (form.items.some(item =>
    !item.description.trim() ||
    Number(item.quantity) <= 0 ||
    Number(item.unitPrice) < 0
  )) {
    alert('Please check all invoice items.')
    return
  }

  if (Number(form.discount) < 0 || Number(form.taxRate) < 0 || Number(form.taxRate) > 100) {
    alert('Please enter valid discount and tax values.')
    return
  }

  invoices.value.unshift({
    id: Date.now(),
    invoiceNumber: form.invoiceNumber,
    customerName: form.customerName,
    contractNumber: form.contractNumber,
    issueDate: form.issueDate,
    dueDate: form.dueDate,
    status: form.status,
    items: form.items.map(item => ({ ...item })),
    subtotal: subtotal.value,
    discount: discountAmount.value,
    tax: taxAmount.value,
    total: invoiceTotal.value,
    paidAmount: 0,
    payments: [],
    notes: form.notes,
  })

  resetForm()
  alert('Invoice created successfully.')
}

function resetForm() {
  Object.assign(form, createForm())
  nextItemId = 2
  showForm.value = false
}

function printInvoice() {
  window.print()
}

function openPayment(invoice) {
  paymentInvoice.value = invoice
  paymentForm.amount = Number((invoice.total - invoice.paidAmount).toFixed(2))
  paymentForm.date = today
  paymentForm.method = 'CASH'
  paymentForm.reference = ''
  paymentForm.notes = ''
}

function closePayment() {
  paymentInvoice.value = null
}

function savePayment() {
  const invoice = paymentInvoice.value
  if (!invoice) return

  const amount = Number(paymentForm.amount)
  const balance = Number((invoice.total - invoice.paidAmount).toFixed(2))

  if (!Number.isFinite(amount) || amount <= 0) {
    alert('Please enter a valid payment amount.')
    return
  }

  if (amount > balance + 0.001) {
    alert('Payment cannot be greater than the remaining balance.')
    return
  }

  if (paymentForm.date > today) {
    alert('Payment date cannot be in the future.')
    return
  }

  invoice.paidAmount = Number((invoice.paidAmount + amount).toFixed(2))
  invoice.payments = invoice.payments || []
  invoice.payments.unshift({
    id: Date.now(),
    amount,
    date: paymentForm.date,
    method: paymentForm.method,
    reference: paymentForm.reference,
    notes: paymentForm.notes,
  })

  closePayment()
  alert('Payment recorded successfully.')
}

function deleteInvoice(id) {
  if (!confirm('Are you sure you want to delete this invoice?')) return
  invoices.value = invoices.value.filter(invoice => invoice.id !== id)
}
</script>
