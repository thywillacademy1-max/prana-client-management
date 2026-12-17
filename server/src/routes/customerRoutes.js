const express = require('express')

const {
  listCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deactivateCustomer,
} = require('../controllers/customerController')

const { requireAuth, requirePasswordChanged } = require('../middleware/auth')
const {
  requireOrganizationUser,
  requirePermission,
} = require('../middleware/tenantAccess')

const router = express.Router()

router.use(
  requireAuth,
  requirePasswordChanged,
  requireOrganizationUser,
)

router.get('/', requirePermission('clients:read'), listCustomers)
router.get('/:id', requirePermission('clients:read'), getCustomer)
router.post('/', requirePermission('clients:create'), createCustomer)
router.patch('/:id', requirePermission('clients:update'), updateCustomer)
router.patch(
  '/:id/deactivate',
  requirePermission('clients:update'),
  deactivateCustomer,
)

module.exports = router
