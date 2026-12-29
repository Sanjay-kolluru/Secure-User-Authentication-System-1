require("dotenv").config();
const path = require("path");
const express = require("express");
const helmet = require("helmet");
const connectDB = require("./config/db");

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.startsWith("replace_")) {
  console.error("Set a real JWT_SECRET in .env");
  process.exit(1);
}

const app = express();
app.use(helmet());
app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api", require("./routes/userRoutes"));

app.use((req, res) => res.status(404).json({ message: "Not found" }));
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? "Server error" : "Invalid request" });
});

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`)))
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
