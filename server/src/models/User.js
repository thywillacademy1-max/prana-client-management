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
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      required: true,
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

module.exports = mongoose.model('User', userSchema)
