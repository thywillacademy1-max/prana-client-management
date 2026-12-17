const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/authRoutes')
const organizationRoutes = require('./routes/organizationRoutes')
const customerRoutes = require('./routes/customerRoutes')
const potentialCustomerRoutes = require('./routes/potentialCustomerRoutes')

const { helmet, apiLimiter } = require('./middleware/security')
const { notFound, errorHandler } = require('./middleware/errorHandler')

const app = express()

app.disable('x-powered-by')

app.use(helmet())

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}))

app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb' }))
app.use(cookieParser())

app.use('/api', apiLimiter)

app.use('/api/auth', authRoutes)
app.use('/api/organizations', organizationRoutes)
app.use('/api/clients', customerRoutes)
app.use('/api/potential-customers', potentialCustomerRoutes)

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PRANA API is running',
  })
})

app.use(notFound)
app.use(errorHandler)

module.exports = app
