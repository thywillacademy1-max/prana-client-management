const mongoose = require('mongoose')

const customerSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
    },
    customerCode: {
      type: String,
      required: true,
      trim: true,
    },
    facilityName: {
      type: String,
      required: true,
      trim: true,
    },
    contactPerson: String,
    phone: String,
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    address: String,
    ownership: String,
    companyCategory: String,
    companyType: String,
    onlineBackupSetup: Boolean,
    offlineBackupSetup: Boolean,
    onboardedBy: String,
    registeredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    sourcePotentialCustomerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PotentialCustomer',
    },
    openingBalance: {
      type: mongoose.Schema.Types.Decimal128,
      default: '0.00',
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'ACTIVE',
      required: true,
    },
    remarks: String,
  },
  { timestamps: true, collection: 'customers' }
)

customerSchema.index({ organizationId: 1, customerCode: 1 }, { unique: true })
customerSchema.index({ organizationId: 1, facilityName: 1 })
customerSchema.index({ status: 1 })
customerSchema.index({ sourcePotentialCustomerId: 1 })

module.exports = mongoose.model('Customer', customerSchema)
