const mongoose = require('mongoose')

const invoiceLineItemSchema = new mongoose.Schema(
  {
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
    },
    serviceName: String,
    description: String,
    quantity: Number,
    unitPrice: mongoose.Schema.Types.Decimal128,
    originalAmount: mongoose.Schema.Types.Decimal128,
    fundingAmount: mongoose.Schema.Types.Decimal128,
    amountPayable: mongoose.Schema.Types.Decimal128,
  },
  { _id: false }
)

const invoiceSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
    },
    invoiceNumber: {
      type: String,
      required: true,
      trim: true,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    contractId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Contract',
      required: true,
    },
    billingPeriod: {
      type: String,
      required: true,
    },
    lineItems: {
      type: [invoiceLineItemSchema],
      default: [],
    },
    originalCharge: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    fundingAmount: {
      type: mongoose.Schema.Types.Decimal128,
      default: '0.00',
    },
    amountPayable: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    amountPaid: {
      type: mongoose.Schema.Types.Decimal128,
      default: '0.00',
    },
    remainingBalance: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    currency: {
      type: String,
      default: 'ETB',
      required: true,
    },
    issueDate: {
      type: Date,
      required: true,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['UNPAID', 'PARTIALLY_PAID', 'PAID', 'OVERDUE', 'CANCELLED'],
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'invoices',
  }
)

invoiceSchema.index({ organizationId: 1, invoiceNumber: 1 }, { unique: true })
invoiceSchema.index({ organizationId: 1, customerId: 1, issueDate: -1 })
invoiceSchema.index({ organizationId: 1, contractId: 1 })
invoiceSchema.index({ organizationId: 1, status: 1, dueDate: 1 })

module.exports = mongoose.model('Invoice', invoiceSchema)
