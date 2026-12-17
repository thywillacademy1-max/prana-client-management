const express = require('express')

const {
  listPotentialCustomers,
  createPotentialCustomer,
  updatePotentialCustomer,
  updatePotentialCustomerStatus,
  convertPotentialCustomer,
} = require('../controllers/potentialCustomerController')

const { requireAuth, requirePasswordChanged } = require('../middleware/auth')
const {
  requireOrganizationUser,
  requirePermission,
} = require('../middleware/tenantAccess')

const router = express.Router()

router.use(requireAuth, requirePasswordChanged, requireOrganizationUser)

router.get('/', requirePermission('potential-customers:read'), listPotentialCustomers)
router.post('/', requirePermission('potential-customers:create'), createPotentialCustomer)
router.patch('/:id', requirePermission('potential-customers:update'), updatePotentialCustomer)
router.patch('/:id/status', requirePermission('potential-customers:update'), updatePotentialCustomerStatus)
router.post('/:id/convert', requirePermission('clients:create'), convertPotentialCustomer)

module.exports = router
