const jwt = require("jsonwebtoken");
const authMiddleware = async (req, res, next) => {
  const tokenHeader =
    req.headers["authorization"] && req.headers["authorization"].split(" ");
  const token = tokenHeader && tokenHeader[1];
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userInfo = decoded;
    next();
  } catch (e) {
    return res.status(500).json({
      message: "Authentication middleware failed",
    });
  }
};

module.exports = authMiddleware;
