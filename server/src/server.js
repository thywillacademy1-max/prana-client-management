require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'PRANA API is running',
  })
})

app.listen(PORT, () => {
  console.log(`PRANA API running on port ${PORT}`)
})
