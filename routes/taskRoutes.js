import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { addTask, completeTask } from "../services/taskService.js";
import { getTasks } from "../repositories/taskRepository.js";

const router = express.Router();

router.get("/", verifyToken, (req, res) => {
  getTasks(req.query, (err, rows) => {
    res.json(rows);
  });
});

router.post("/", verifyToken, (req, res) => {
  const { title, projectId, assignedTo } = req.body;
  addTask(title, projectId, assignedTo, res);
});

router.put("/:id/complete", verifyToken, (req, res) => {
  completeTask(req.params.id, res);
});

export default router;