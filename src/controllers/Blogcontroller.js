const pool = require("../config/db");

exports.createBlog = async (req, res) => {
  const { title, content } = req.body;

  const blog = await pool.query(
    "INSERT INTO blogs(user_id,title,content) VALUES($1,$2,$3) RETURNING *",
    [req.user.id, title, content]
  );

  res.json(blog.rows[0]);
};

exports.getMyBlogs = async (req, res) => {
  const blogs = await pool.query(
    "SELECT * FROM blogs WHERE user_id=$1",
    [req.user.id]
  );

  res.json(blogs.rows);
};
