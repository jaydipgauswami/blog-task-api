const pool = require("../config/db");

exports.createTask = async (req, res) => {
  const { title } = req.body;

  const task = await pool.query(
    "INSERT INTO tasks(user_id,title) VALUES($1,$2) RETURNING *",
    [req.user.id, title]
  );

  res.json(task.rows[0]);
};

exports.toggleTask = async (req, res) => {
  const { id } = req.params;

  const task = await pool.query(
    "UPDATE tasks SET completed = NOT completed WHERE id=$1 RETURNING *",
    [id]
  );

  res.json(task.rows[0]);
};

exports.getMyTasks = async (req, res) => {
  const tasks = await pool.query(
    "SELECT * FROM tasks WHERE user_id=$1 ORDER BY created_at DESC",
    [req.user.id]
  );

  res.json(tasks.rows);
};

exports.deleteTask = async (req, res) => {
  await pool.query(
    "DELETE FROM tasks WHERE id=$1 AND user_id=$2",
    [req.params.id, req.user.id]
  );

  res.json({ message: "Task deleted" });
};