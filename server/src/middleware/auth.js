const jwt = require('jsonwebtoken')
const User = require('../models/User')

const requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.prana_session

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.',
      })
    }

    let payload

    try {
      payload = jwt.verify(token, process.env.JWT_SECRET, {
        issuer: 'prana-api',
        audience: 'prana-client',
      })
    } catch {
      return res.status(401).json({
        success: false,
        message: 'Your session is invalid or has expired. Please sign in again.',
      })
    }

    const user = await User.findById(payload.sub)
      .populate('organizationId', 'name slug status')
      .populate('roleId', 'name permissions status organizationId')

    if (!user || user.accountStatus !== 'ACTIVATED') {
      return res.status(401).json({
        success: false,
        message: 'This account is unavailable.',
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

    req.auth = {
      userId: user._id,
      accountType: user.accountType,
      organizationId: user.organizationId?._id || null,
      roleId: user.roleId?._id || null,
      permissions: user.roleId?.permissions || [],
    }

    req.currentUser = user
    next()
  } catch (error) {
    next(error)
  }
}

const requirePasswordChanged = (req, res, next) => {
  if (req.currentUser?.mustChangePassword) {
    return res.status(403).json({
      success: false,
      code: 'PASSWORD_CHANGE_REQUIRED',
      message: 'Please change your temporary password before continuing.',
    })
  }

  next()
}

const requirePlatformAdmin = (req, res, next) => {
  if (!req.auth || req.auth.accountType !== 'PLATFORM_ADMIN') {
    return res.status(403).json({
      success: false,
      message: 'Platform Super Admin access required.',
    })
  }

  next()
}

module.exports = { requireAuth, requirePasswordChanged, requirePlatformAdmin }
