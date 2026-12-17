const mongoose = require('mongoose')

const potentialCustomerSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: true,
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
    contractSigned: {
      type: Boolean,
      default: false,
    },
    onboardedBy: String,
    status: {
      type: String,
      enum: ['NEW', 'CONTACTED', 'NEGOTIATING', 'CONVERTED', 'LOST'],
      default: 'NEW',
      required: true,
    },
    registeredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    convertedCustomerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
    },
    convertedAt: Date,
    remarks: String,
  },
  {
    timestamps: true,
    collection: 'potential_customers',
  }
)

potentialCustomerSchema.index({ organizationId: 1, facilityName: 1 })
potentialCustomerSchema.index({ status: 1 })
potentialCustomerSchema.index({ convertedCustomerId: 1 })

module.exports = mongoose.model('PotentialCustomer', potentialCustomerSchema)
