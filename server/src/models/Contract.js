const mongoose = require('mongoose')

const fundingInfoSchema = new mongoose.Schema({
  amount: mongoose.Schema.Types.Decimal128,
  type: String,
  funder: String,
  percentage: Number,
}, { _id: false })

const contractSchema = new mongoose.Schema({
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true,
  },
  contractNumber: {
    type: String,
    required: true,
    trim: true,
  },
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Customer',
    required: true,
  },
  previousContractId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contract',
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  gracePeriod: Number,
  status: {
    type: String,
    enum: ['ACTIVE', 'SUSPENDED', 'EXPIRED', 'CANCELLED'],
    required: true,
  },
  contractedServices: {
    type: [mongoose.Schema.Types.Mixed],
    default: [],
  },
  funded: Boolean,
  fundingInfo: fundingInfoSchema,
  lifecycleHistory: {
    type: [mongoose.Schema.Types.Mixed],
    default: [],
  },
  contractTerms: String,
  remarks: String,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
  collection: 'contracts',
})

contractSchema.pre('validate', function () {
  if (this.startDate && this.endDate && this.endDate <= this.startDate) {
    this.invalidate('endDate', 'End date must be later than start date')
  }

  if (this.funded === true && !this.fundingInfo) {
    this.invalidate('fundingInfo', 'Funding information is required for funded contracts')
  }
})

contractSchema.index({ organizationId: 1, contractNumber: 1 }, { unique: true })
contractSchema.index({ organizationId: 1, customerId: 1 })
contractSchema.index({ previousContractId: 1 })

module.exports = mongoose.model('Contract', contractSchema)

