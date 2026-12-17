const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phone: String,
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    accountType: {
      type: String,
      enum: ['PLATFORM_ADMIN', 'ORGANIZATION_USER'],
      default: 'ORGANIZATION_USER',
      required: true,
    },
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: function () {
        return this.accountType === 'ORGANIZATION_USER'
      },
    },
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      required: function () {
        return this.accountType === 'ORGANIZATION_USER'
      },
    },
    accountStatus: {
      type: String,
      enum: ['ACTIVATED', 'DEACTIVATED'],
      default: 'ACTIVATED',
      required: true,
    },
    mustChangePassword: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    lastLoginAt: Date,
  },
  {
    timestamps: true,
    collection: 'users',
  }
)

userSchema.index({ organizationId: 1, accountType: 1 })

module.exports = mongoose.model('User', userSchema)
