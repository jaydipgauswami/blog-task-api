const express = require("express");

const authRoutes = require("./routes/auth.route");
const blogRoutes = require("./routes/Blog.route");
const taskRoutes = require("./routes/Task.route");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Blog Task API Running " });
});

app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/tasks", taskRoutes);

module.exports = app;