const express = require('express')
const { login, changePassword, getSession, logout } = require('../controllers/authController')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

router.post('/login', login)
router.get('/me', requireAuth, getSession)
router.post('/change-password', requireAuth, changePassword)
router.post('/logout', logout)

module.exports = router
