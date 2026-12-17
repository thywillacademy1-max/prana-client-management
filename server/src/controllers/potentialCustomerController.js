const mongoose = require('mongoose')
const PotentialCustomer = require('../models/PotentialCustomer')
const Customer = require('../models/Customer')

const editableFields = [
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

const validateData = (input, creating = false) => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw httpError('Please provide valid potential customer information.', 400)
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

  if (creating && !data.facilityName) {
    throw httpError('Facility name is required.', 400)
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

const listPotentialCustomers = async (req, res, next) => {
  try {
    const records = await PotentialCustomer.find({
      organizationId: req.auth.organizationId,
    }).sort({ createdAt: -1 })

    res.status(200).json({ success: true, data: records })
  } catch (error) {
    next(error)
  }
}

const createPotentialCustomer = async (req, res, next) => {
  try {
    const data = validateData(req.body, true)

    const record = await PotentialCustomer.create({
      ...data,
      organizationId: req.auth.organizationId,
      registeredBy: req.auth.userId,
      status: 'NEW',
    })

    res.status(201).json({
      success: true,
      message: 'Potential customer created successfully.',
      data: record,
    })
  } catch (error) {
    next(error)
  }
}

const updatePotentialCustomer = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw httpError('Invalid potential customer ID.', 400)
    }

    const updates = validateData(req.body)
    if (!Object.keys(updates).length) {
      throw httpError('Please provide at least one field to update.', 400)
    }

    const record = await PotentialCustomer.findOneAndUpdate(
      {
        _id: req.params.id,
        organizationId: req.auth.organizationId,
        status: { $nin: ['CONVERTED', 'LOST'] },
      },
      { $set: updates },
      { new: true, runValidators: true },
    )

    if (!record) throw httpError('Potential customer not found or cannot be edited.', 404)

    res.status(200).json({
      success: true,
      message: 'Potential customer updated successfully.',
      data: record,
    })
  } catch (error) {
    next(error)
  }
}

const updatePotentialCustomerStatus = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw httpError('Invalid potential customer ID.', 400)
    }

    const allowedStatuses = ['NEW', 'CONTACTED', 'NEGOTIATING', 'LOST']
    const status = req.body?.status

    if (!allowedStatuses.includes(status)) {
      throw httpError('Choose a valid prospect status.', 400)
    }

    const record = await PotentialCustomer.findOneAndUpdate(
      {
        _id: req.params.id,
        organizationId: req.auth.organizationId,
        status: { $nin: ['CONVERTED', 'LOST'] },
      },
      { $set: { status } },
      { new: true, runValidators: true },
    )

    if (!record) throw httpError('Potential customer not found or cannot be updated.', 404)

    res.status(200).json({
      success: true,
      message: 'Potential customer status updated.',
      data: record,
    })
  } catch (error) {
    next(error)
  }
}

const convertPotentialCustomer = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw httpError('Invalid potential customer ID.', 400)
    }

    const customerCode = req.body?.customerCode
    if (typeof customerCode !== 'string' || !customerCode.trim()) {
      throw httpError('Customer code is required for client registration.', 400)
    }
    if (customerCode.trim().length > 100) {
      throw httpError('Customer code must be 100 characters or fewer.', 400)
    }

    const organizationId = req.auth.organizationId
    const prospect = await PotentialCustomer.findOne({
      _id: req.params.id,
      organizationId,
    })

    if (!prospect) throw httpError('Potential customer not found.', 404)
    if (prospect.status === 'LOST') {
      throw httpError('A lost prospect cannot be converted.', 409)
    }

    // Ensure one registered client can originate from each prospect.
    await Customer.collection.createIndex(
      { organizationId: 1, sourcePotentialCustomerId: 1 },
      {
        unique: true,
        partialFilterExpression: {
          sourcePotentialCustomerId: { $type: 'objectId' },
        },
        name: 'unique_customer_prospect_conversion',
      },
    )

    const existingClient = await Customer.findOne({
      organizationId,
      sourcePotentialCustomerId: prospect._id,
    })

    if (existingClient) {
      if (prospect.status !== 'CONVERTED') {
        prospect.status = 'CONVERTED'
        prospect.convertedCustomerId = existingClient._id
        prospect.convertedAt = existingClient.createdAt || new Date()
        await prospect.save()
      }

      return res.status(200).json({
        success: true,
        message: 'This prospect has already been converted.',
        data: existingClient,
      })
    }

    if (prospect.status === 'CONVERTED') {
      throw httpError('This prospect is already marked as converted.', 409)
    }

    const client = await Customer.create({
      organizationId,
      customerCode: customerCode.trim(),
      facilityName: prospect.facilityName,
      contactPerson: prospect.contactPerson,
      phone: prospect.phone,
      email: prospect.email,
      address: prospect.address,
      ownership: prospect.ownership,
      companyCategory: prospect.companyCategory,
      companyType: prospect.companyType,
      remarks: prospect.remarks,
      registeredBy: req.auth.userId,
      sourcePotentialCustomerId: prospect._id,
      status: 'ACTIVE',
    })

    prospect.status = 'CONVERTED'
    prospect.convertedCustomerId = client._id
    prospect.convertedAt = new Date()
    await prospect.save()

    res.status(201).json({
      success: true,
      message: 'Potential customer converted into a registered client.',
      data: client,
    })
  } catch (error) {
    if (error.code === 11000) {
      return next(httpError(
        'The customer code is already in use, or this prospect has already been converted.',
        409,
      ))
    }
    next(error)
  }
}

module.exports = {
  listPotentialCustomers,
  createPotentialCustomer,
  updatePotentialCustomer,
  updatePotentialCustomerStatus,
  convertPotentialCustomer,
}
