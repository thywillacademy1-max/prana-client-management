const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema(
  {
    serviceCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    serviceName: {
      type: String,
      required: true,
      trim: true,
    },
    description: String,
    serviceCategory: String,
    standardPrice: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    billingFrequency: {
      type: String,
      enum: ['ONE_TIME', 'MONTHLY', 'QUARTERLY', 'SEMI_ANNUAL', 'ANNUAL'],
    },
    status: {
      type: String,
      enum: ['ACTIVE', 'INACTIVE'],
      default: 'ACTIVE',
      required: true,
    },
  },
  {
    timestamps: true,
    collection: 'services',
  }
)

serviceSchema.index({ serviceName: 1 })
serviceSchema.index({ status: 1 })

module.exports = mongoose.model('Service', serviceSchema)
