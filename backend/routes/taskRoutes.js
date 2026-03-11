const express = require("express");
const router = express.Router();
const pool = require("../db");
const authenticateToken = require("../middleware/authMiddleware");

// Get tasks for logged-in user
router.get("/", authenticateToken, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json({ tasks: rows });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// Create new task
router.post("/", authenticateToken, async (req, res) => {
  const { title, description } = req.body;
  try {
    const { rows } = await pool.query(
      "INSERT INTO tasks (title, description, user_id) VALUES ($1, $2, $3) RETURNING *",
      [title, description, req.user.id]
    );
    res.json({ task: rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to create task" });
  }
});
router.put("/:id", authenticateToken, async (req, res) => {

  const { id } = req.params;
  const { title, description } = req.body;

  try {

    const { rows } = await pool.query(
      "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 AND user_id=$4 RETURNING *",
      [title, description, id, req.user.id]
    );

    res.json({ task: rows[0] });

  } catch (err) {

    res.status(500).json({ error: "Failed to update task" });

  }

});

module.exports = router;