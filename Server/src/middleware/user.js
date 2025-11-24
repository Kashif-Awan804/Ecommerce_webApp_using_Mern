const jwt = require("jsonwebtoken");
const User = require("../model/user");
require("dotenv").config();


const authenticateToken = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ success: false, message: "Please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.MY_SECRET_TOKEN);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user; 
    next();
  } catch (err) {
    return res.status(403).json({ success: false, message: "Token invalid or expired" });
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied: insufficient permissions",
      });
    }
    next();
  };
};

module.exports = { authenticateToken, authorizeRoles };
