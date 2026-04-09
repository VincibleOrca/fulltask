import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { addProject } from "../services/projectService.js";
import { getAllProjects } from "../repositories/projectRepository.js";

const router = express.Router();

router.get("/", verifyToken, (req, res) => {
  getAllProjects((err, rows) => {
    res.json(rows);
  });
});

router.post("/", verifyToken, (req, res) => {
  const { name, description, managerId } = req.body;
  addProject(name, description, managerId, res);
});

export default router;