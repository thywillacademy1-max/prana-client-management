const crypto = require('crypto')
const bcrypt = require('bcryptjs')

const Organization = require('../models/Organization')
const Role = require('../models/Role')
const User = require('../models/User')

const createOrganization = async (req, res, next) => {
  let organization
  let role
  let administrator

  try {
    const {
      name,
      slug,
      contactEmail,
      contactPhone,
      adminFullName,
      adminEmail,
      adminPhone,
    } = req.body

    if (
      typeof name !== 'string' ||
      typeof slug !== 'string' ||
      typeof adminFullName !== 'string' ||
      typeof adminEmail !== 'string' ||
      !name.trim() ||
      !slug.trim() ||
      !adminFullName.trim() ||
      !adminEmail.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Organization name, slug, administrator name, and administrator email are required.',
      })
    }

    const normalizedSlug = slug.trim().toLowerCase()
    const normalizedEmail = adminEmail.trim().toLowerCase()

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedSlug)) {
      return res.status(400).json({
        success: false,
        message: 'Slug must contain lowercase letters, numbers, and single hyphens only.',
      })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid administrator email address.',
      })
    }

    const [existingOrganization, existingUser] = await Promise.all([
      Organization.exists({ slug: normalizedSlug }),
      User.exists({ email: normalizedEmail }),
    ])

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: 'This organization slug is already in use.',
      })
    }

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'An account with this administrator email already exists.',
      })
    }

    const temporaryPassword = crypto.randomBytes(18).toString('base64url')
    const passwordHash = await bcrypt.hash(temporaryPassword, 12)

    organization = await Organization.create({
      name: name.trim(),
      slug: normalizedSlug,
      contactEmail: typeof contactEmail === 'string' ? contactEmail.trim().toLowerCase() : undefined,
      contactPhone: typeof contactPhone === 'string' ? contactPhone.trim() : undefined,
      status: 'ACTIVE',
    })

    role = await Role.create({
      organizationId: organization._id,
      roleId: 'ORG_ADMIN',
      name: 'Organization Administrator',
      description: 'Full administrative access within this organization.',
      permissions: ['*'],
      status: 'ACTIVE',
    })

    administrator = await User.create({
      fullName: adminFullName.trim(),
      email: normalizedEmail,
      phone: typeof adminPhone === 'string' ? adminPhone.trim() : undefined,
      passwordHash,
      accountType: 'ORGANIZATION_USER',
      organizationId: organization._id,
      roleId: role._id,
      accountStatus: 'ACTIVATED',
      mustChangePassword: true,
      createdBy: req.auth.userId,
    })

    return res.status(201).json({
      success: true,
      message: 'Organization and its first administrator created successfully.',
      organization: {
        id: organization._id,
        name: organization.name,
        slug: organization.slug,
        status: organization.status,
      },
      administrator: {
        id: administrator._id,
        fullName: administrator.fullName,
        email: administrator.email,
        role: role.name,
      },
      temporaryPassword,
      messageForAdministrator: 'Sign in using this temporary password and change it immediately.',
    })
  } catch (error) {
    // Compensate for partial creation if a later step fails.
    try {
      if (administrator) await User.deleteOne({ _id: administrator._id })
      if (role) await Role.deleteOne({ _id: role._id })
      if (organization) await Organization.deleteOne({ _id: organization._id })
    } catch (cleanupError) {
      console.error('Organization creation cleanup failed:', cleanupError.message)
    }

    next(error)
  }
}

module.exports = { createOrganization }
