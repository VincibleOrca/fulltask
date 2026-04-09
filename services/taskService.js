import { createTask, updateTaskStatus } from "../repositories/taskRepository.js";

export const addTask = (title, projectId, assignedTo, res) => {
  if (!title) return res.status(400).json({ message: "Title required" });

  createTask(title, projectId, assignedTo, function (err) {
    if (err) return res.status(400).json({ message: err.message });

    res.json({ message: "Task created", id: this.lastID });
  });
};

export const completeTask = (id, res) => {
  updateTaskStatus(id, "DONE", (err) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "Task completed" });
  });
};