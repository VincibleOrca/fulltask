import db from "../database/db.js";

export const getTasks = (filters, cb) => {
  let sql = `SELECT * FROM tasks WHERE 1=1`;
  let params = [];

  if (filters.status) {
    sql += ` AND status = ?`;
    params.push(filters.status);
  }

  if (filters.projectId) {
    sql += ` AND projectId = ?`;
    params.push(filters.projectId);
  }

  sql += ` ORDER BY createdAt DESC`;

  db.all(sql, params, cb);
};

export const createTask = (title, projectId, assignedTo, cb) => {
  db.run(
    `INSERT INTO tasks (title, projectId, assignedTo) VALUES (?, ?, ?)`,
    [title, projectId, assignedTo],
    cb
  );
};

export const updateTaskStatus = (id, status, cb) => {
  db.run(
    `UPDATE tasks SET status = ? WHERE id = ?`,
    [status, id],
    cb
  );
};