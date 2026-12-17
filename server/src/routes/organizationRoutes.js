const express = require('express')
const { createOrganization } = require('../controllers/organizationController')
const {
  requireAuth,
  requirePasswordChanged,
  requirePlatformAdmin,
} = require('../middleware/auth')

const router = express.Router()

router.post(
  '/',
  requireAuth,
  requirePasswordChanged,
  requirePlatformAdmin,
  createOrganization
)

module.exports = router
