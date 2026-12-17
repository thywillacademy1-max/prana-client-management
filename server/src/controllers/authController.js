const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const cookieOptions = (rememberMe = false) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge: (rememberMe ? 30 : 8) * 60 * 60 * 1000 * (rememberMe ? 24 : 1),
})

const publicUser = (user) => ({
  id: user._id,
  name: user.fullName,
  email: user.email,
  accountType: user.accountType,
  organization: user.organizationId
    ? {
        id: user.organizationId._id,
        name: user.organizationId.name,
        slug: user.organizationId.slug,
      }
    : null,
  role: user.roleId
    ? {
        id: user.roleId._id,
        name: user.roleId.name,
        permissions: user.roleId.permissions,
      }
    : null,
  mustChangePassword: user.mustChangePassword,
})

const login = async (req, res, next) => {
  try {
    const { email, password, rememberMe = false } = req.body

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      })
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not configured')
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    })
      .select('+passwordHash')
      .populate('organizationId', 'name slug status')
      .populate('roleId', 'name permissions status organizationId')

    if (
      !user ||
      user.accountStatus !== 'ACTIVATED' ||
      !(await bcrypt.compare(password, user.passwordHash))
    ) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      })
    }

    if (user.accountType === 'ORGANIZATION_USER') {
      if (
        !user.organizationId ||
        user.organizationId.status !== 'ACTIVE' ||
        !user.roleId ||
        user.roleId.status !== 'ACTIVE' ||
        String(user.roleId.organizationId) !== String(user.organizationId._id)
      ) {
        return res.status(403).json({
          success: false,
          message: 'Your organization access or role is inactive.',
        })
      }
    }

    const token = jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: rememberMe === true ? '30d' : '8h', issuer: 'prana-api', audience: 'prana-client' }
    )

    user.lastLoginAt = new Date()
    await user.save()

    res.cookie('prana_session', token, cookieOptions(rememberMe === true))

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      user: publicUser(user),
    })
  } catch (error) {
    next(error)
  }
}


const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body

    if (
      typeof currentPassword !== 'string' ||
      typeof newPassword !== 'string' ||
      typeof confirmPassword !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'All password fields are required.',
      })
    }

    if (newPassword.length < 12 || newPassword.length > 128) {
      return res.status(400).json({
        success: false,
        message: 'New password must contain between 12 and 128 characters.',
      })
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password and confirmation do not match.',
      })
    }

    const user = await User.findById(req.auth.userId).select('+passwordHash')

    if (!user || user.accountStatus !== 'ACTIVATED') {
      return res.status(401).json({
        success: false,
        message: 'Your account is unavailable.',
      })
    }

    const passwordMatches = await bcrypt.compare(
      currentPassword,
      user.passwordHash
    )

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect.',
      })
    }

    if (await bcrypt.compare(newPassword, user.passwordHash)) {
      return res.status(400).json({
        success: false,
        message: 'Choose a password different from your current password.',
      })
    }

    user.passwordHash = await bcrypt.hash(newPassword, 12)
    user.mustChangePassword = false
    await user.save()

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully.',
      mustChangePassword: false,
    })
  } catch (error) {
    next(error)
  }
}

const getSession = (req, res) => {
  res.status(200).json({
    success: true,
    user: publicUser(req.currentUser),
  })
}

const logout = (req, res) => {
  res.clearCookie('prana_session', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })

  res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  })
}

module.exports = { login, changePassword, getSession, logout }
