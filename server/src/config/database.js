const mongoose = require('mongoose')

const connectDatabase = async () => {
  const mongoUri = process.env.MONGODB_URI

  if (!mongoUri) {
    throw new Error('MONGODB_URI is missing from environment variables')
  }

  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 60000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
    minPoolSize: 2,
    autoIndex: process.env.NODE_ENV !== 'production',
  })

  console.log(`MongoDB connected successfully: ${mongoose.connection.name}`)

  return mongoose.connection
}

module.exports = connectDatabase
