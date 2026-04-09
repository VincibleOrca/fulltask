import express from "express";
import { register, login } from "../services/authService.js";

const router = express.Router();

router.post("/register", (req, res) => {
  const { username, password, role } = req.body;
  register(username, password, role || "user", res);
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  login(username, password, res);
});

export default router;