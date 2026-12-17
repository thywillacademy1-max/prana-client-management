const requireOrganizationUser = (req, res, next) => {
  if (
    req.auth?.accountType !== 'ORGANIZATION_USER' ||
    !req.auth?.organizationId
  ) {
    return res.status(403).json({
      success: false,
      message: 'Organization access required.',
    })
  }

  next()
}

const requirePermission = (permission) => (req, res, next) => {
  const permissions = req.auth?.permissions || []

  if (!permissions.includes('*') && !permissions.includes(permission)) {
    return res.status(403).json({
      success: false,
      message: 'You do not have permission to perform this action.',
    })
  }

  next()
}

module.exports = {
  requireOrganizationUser,
  requirePermission,
}
