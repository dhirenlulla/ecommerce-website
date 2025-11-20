const auth = require("./auth");

module.exports = async (req, res, next) => {
  auth(req, res, async () => {
    if (!req.user.is_admin) {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }
    next();
  });
};
