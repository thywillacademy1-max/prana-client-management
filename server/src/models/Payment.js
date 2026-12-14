const mongoose = require('mongoose')

const paymentSchema = new mongoose.Schema(
  {
    paymentReference: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    invoiceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Invoice',
      required: true,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    amount: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    currency: {
      type: String,
      default: 'ETB',
      required: true,
    },
    paymentDate: {
      type: Date,
      required: true,
    },
    paymentMethod: String,
    status: {
      type: String,
      enum: ['PENDING', 'VERIFIED', 'FAILED', 'REJECTED'],
      default: 'PENDING',
      required: true,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: Date,
    remarks: String,
  },
  {
    timestamps: true,
    collection: 'payments',
  }
)

paymentSchema.index({ invoiceId: 1, paymentDate: -1 })
paymentSchema.index({ customerId: 1 })
paymentSchema.index({ status: 1 })

module.exports = mongoose.model('Payment', paymentSchema)
