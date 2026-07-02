const jwt = require("jsonwebtoken");

module.exports = function authMiddleware(roles = []) {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader)
      return res.status(401).json({ msg: "No token provided" });

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (roles.length > 0 && !roles.includes(decoded.role))
        return res.status(403).json({ msg: "Access denied" });

      req.user = decoded;
      next();
    } catch {
      return res.status(401).json({ msg: "Invalid token" });
    }
  };
};
