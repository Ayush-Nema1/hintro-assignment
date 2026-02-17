import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createTask,
  getTasksByBoard,
  moveTask,
  deleteTask,
  getMyTasks,

} from "../controllers/taskcontroller.js";

const router = express.Router();

router.post("/", protect, createTask);
router.get("/board/:boardId", protect, getTasksByBoard);
router.get("/my", protect, getMyTasks);

router.put("/:id/move", protect, moveTask);
router.delete("/:id", protect, deleteTask);

export default router;
