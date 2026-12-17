require('dotenv').config()

const mongoose = require('mongoose')
const crypto = require('crypto')
const bcrypt = require('bcryptjs')
const connectDatabase = require('../src/config/database')
const Organization = require('../src/models/Organization')
const User = require('../src/models/User')
const Role = require('../src/models/Role')

async function bootstrap() {
  try {
    const email = 'thywillacademy1@gmail.com'
    const fullName = 'Matyas Mengesha'
    const temporaryPassword = crypto.randomBytes(32).toString('base64url')

    await connectDatabase()

    const [organizations, roles, users] = await Promise.all([
      Organization.countDocuments(),
      Role.countDocuments(),
      User.countDocuments(),
    ])

    if (organizations || roles || users) {
      throw new Error('Setup refused: existing organizations, roles, or users were found.')
    }

    const passwordHash = await bcrypt.hash(temporaryPassword, 12)

    await User.create({
      fullName,
      email,
      passwordHash,
      accountType: 'PLATFORM_ADMIN',
      accountStatus: 'ACTIVATED',
      mustChangePassword: false,
    })

    console.log('\nSUCCESS: Platform Super Admin created.')
    console.log('Name:', fullName)
    console.log('Email:', email)
    console.log('Temporary password:', temporaryPassword)
    console.log('\nSave this password securely. It will not be displayed again.')
  } catch (error) {
    console.error('\nSETUP FAILED:', error.message)
    process.exitCode = 1
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect()
    }
  }
}

bootstrap()
