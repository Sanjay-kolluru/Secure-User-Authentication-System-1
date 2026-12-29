const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const ROUNDS = 12;
// Compared against when the email is unknown, so both failures take similar time
const DUMMY_HASH = bcrypt.hashSync("dummy-password", ROUNDS);
const isText = (v) => typeof v === "string" && v.trim().length > 0;

exports.register = async (req, res) => {
  const { name, email, password } = req.body || {};
  if (![name, email, password].every(isText)) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }
  if (name.trim().length > 60 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ message: "Enter a valid name and email" });
  }
  const strong = /(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(password);
  if (!strong || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({
      message: "Use 8 to 72 characters with a letter, a number and a symbol",
    });
  }
  try {
    const hash = await bcrypt.hash(password, ROUNDS);
    await User.create({ name, email, password: hash });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    throw err;
  }
  res.status(201).json({ message: "Account created" });
};

exports.login = async (req, res) => {
  const { email, password } = req.body || {};
  if (![email, password].every(isText)) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  const match = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);
  if (!user || !match) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });
  res.json({ token });
};
