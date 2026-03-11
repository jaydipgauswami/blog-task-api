
const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const blog = require("../controllers/Blogcontroller");

router.post("/", auth, blog.createBlog);
router.get("/", auth, blog.getMyBlogs);

module.exports = router;