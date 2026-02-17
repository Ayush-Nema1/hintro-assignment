import express from "express";

const router = express.Router();

import {getUsers } from "../controllers/authcontroller.js";

import protect from "../middleware/authMiddleware.js";
router.get("/users", protect, getUsers);

export  default router;