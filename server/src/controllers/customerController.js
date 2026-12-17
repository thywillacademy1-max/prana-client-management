const mongoose = require('mongoose')
const Customer = require('../models/Customer')

const editableFields = [
  'customerCode',
  'facilityName',
  'contactPerson',
  'phone',
  'email',
  'address',
  'ownership',
  'companyCategory',
  'companyType',
  'remarks',
]

const httpError = (message, statusCode) => {
  const error = new Error(message)
  error.statusCode = statusCode
  return error
}

const validateCustomerData = (input, creating = false) => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw httpError('Please provide valid client information.', 400)
  }

  const data = {}

  for (const field of editableFields) {
    if (input[field] === undefined) continue

    if (typeof input[field] !== 'string') {
      throw httpError(`${field} must be text.`, 400)
    }

    const value = input[field].trim()

    if (value.length > 500) {
      throw httpError(`${field} must be 500 characters or fewer.`, 400)
    }

    data[field] = value
  }

  if (creating && (!data.customerCode || !data.facilityName)) {
    throw httpError('Customer code and facility name are required.', 400)
  }

  if ('customerCode' in data && !data.customerCode) {
    throw httpError('Customer code cannot be empty.', 400)
  }

  if ('facilityName' in data && !data.facilityName) {
    throw httpError('Facility name cannot be empty.', 400)
  }

  if (data.email) {
    data.email = data.email.toLowerCase()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw httpError('Please provide a valid email address.', 400)
    }
  } else if (data.email === '') {
    data.email = undefined
  }

  return data
}

const handleDatabaseError = (error, next) => {
  if (error.code === 11000) {
    return next(httpError(
      'That customer code is already in use in your organization.',
      409,
    ))
  }

  next(error)
}

const listCustomers = async (req, res, next) => {
  try {
    const customers = await Customer.find({
      organizationId: req.auth.organizationId,
    }).sort({ createdAt: -1 })

    res.status(200).json({ success: true, data: customers })
  } catch (error) {
    next(error)
  }
}

const getCustomer = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw httpError('Invalid client ID.', 400)
    }

    const customer = await Customer.findOne({
      _id: req.params.id,
      organizationId: req.auth.organizationId,
    })

    if (!customer) throw httpError('Client not found.', 404)

    res.status(200).json({ success: true, data: customer })
  } catch (error) {
    next(error)
  }
}

const createCustomer = async (req, res, next) => {
  try {
    const customerData = validateCustomerData(req.body, true)

    const customer = await Customer.create({
      ...customerData,
      organizationId: req.auth.organizationId,
      registeredBy: req.auth.userId,
    })

    res.status(201).json({
      success: true,
      message: 'Client created successfully.',
      data: customer,
    })
  } catch (error) {
    handleDatabaseError(error, next)
  }
}

const updateCustomer = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw httpError('Invalid client ID.', 400)
    }

    const updates = validateCustomerData(req.body)

    if (Object.keys(updates).length === 0) {
      throw httpError('Please provide at least one field to update.', 400)
    }

    const customer = await Customer.findOneAndUpdate(
      {
        _id: req.params.id,
        organizationId: req.auth.organizationId,
      },
      { $set: updates },
      { new: true, runValidators: true },
    )

    if (!customer) throw httpError('Client not found.', 404)

    res.status(200).json({
      success: true,
      message: 'Client updated successfully.',
      data: customer,
    })
  } catch (error) {
    handleDatabaseError(error, next)
  }
}

const deactivateCustomer = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw httpError('Invalid client ID.', 400)
    }

    const customer = await Customer.findOneAndUpdate(
      {
        _id: req.params.id,
        organizationId: req.auth.organizationId,
      },
      { $set: { status: 'INACTIVE' } },
      { new: true, runValidators: true },
    )

    if (!customer) throw httpError('Client not found.', 404)

    res.status(200).json({
      success: true,
      message: 'Client deactivated successfully.',
      data: customer,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  listCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deactivateCustomer,
}
