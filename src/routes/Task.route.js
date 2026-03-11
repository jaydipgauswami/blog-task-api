const router = require("express").Router();
const taskController = require("../controllers/Taskcontroller");
const authMiddleware = require("../middleware/auth.middleware");

router.post("/", authMiddleware, taskController.createTask);
router.get("/", authMiddleware, taskController.getMyTasks);
router.patch("/:id", authMiddleware, taskController.toggleTask);
router.delete("/:id", authMiddleware, taskController.deleteTask);

module.exports = router;