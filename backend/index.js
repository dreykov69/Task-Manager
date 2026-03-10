require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");

const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const authenticateToken = require("./middleware/authMiddleware");

const app = express();

/* ---------------- MIDDLEWARE ---------------- */

// allows frontend to talk with backend
app.use(cors());

// allows server to read JSON from requests
app.use(express.json());

/* ---------------- ROUTES ---------------- */

// user routes (register + login)
app.use("/api/users", userRoutes);

// task routes (create task / get tasks)
app.use("/api/tasks", taskRoutes);

// protected test route
app.get("/api/protected", authenticateToken, (req, res) => {
  res.json({
    message: "This is protected data",
    user: req.user
  });
});

/* ---------------- SERVER ---------------- */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});