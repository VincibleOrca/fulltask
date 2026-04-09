import { createProject } from "../repositories/projectRepository.js";

export const addProject = (name, description, managerId, res) => {
  if (!name) return res.status(400).json({ message: "Name required" });

  createProject(name, description, managerId, function (err) {
    if (err) return res.status(400).json({ message: err.message });

    res.json({ message: "Project created", id: this.lastID });
  });
};