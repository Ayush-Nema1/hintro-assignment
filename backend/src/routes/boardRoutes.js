import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createBoard,
  getBoards
} from "../controllers/boardcontroller.js";

const router = express.Router();

router.post("/", protect, createBoard);
router.get("/", protect, getBoards);

export default router;
