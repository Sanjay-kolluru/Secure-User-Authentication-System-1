const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");
  let payload;
  try {
    if (type !== "Bearer") throw new Error("No token");
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ message: "Please log in again" });
  }
  req.user = await User.findById(payload.id);
  if (!req.user) return res.status(401).json({ message: "Please log in again" });
  next();
};

exports.adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admins only" });
  next();
};
