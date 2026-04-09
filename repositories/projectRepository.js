import db from "../database/db.js";

export const createProject = (name, description, managerId, cb) => {
  db.run(
    `INSERT INTO projects (name, description, managerId) VALUES (?, ?, ?)`,
    [name, description, managerId],
    cb
  );
};

export const getAllProjects = (cb) => {
  db.all(`SELECT * FROM projects`, cb);
};