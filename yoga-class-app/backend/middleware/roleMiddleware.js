const roleMiddleware = (requiredRole) => {
  return (req, res, next) => {
    try {
      const userRoles = req.user.roles;

      if (!userRoles || !userRoles.includes(requiredRole)) {
        return res.status(403).json({ message: "Access denied" });
      }

      next();
    } catch (error) {
      return res.status(500).json({ message: "Role check failed" });
    }
  };
};

module.exports = roleMiddleware;
