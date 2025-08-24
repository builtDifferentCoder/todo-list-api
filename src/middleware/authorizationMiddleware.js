const authorizeMiddleware = (req, res, next) => {
  try {
    if (req.userInfo.id !== req.body.userId) {
      return res.status(403).json({
        message: "Forbidden",
      });
    }
    next();
  } catch (e) {
    return res.status(500).json({
      message: "Authorization middleware failed",
    });
  }
};

module.exports = authorizeMiddleware;
