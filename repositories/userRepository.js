import db from "../database/db.js";

export const createUser = (username, password, role, cb) => {
  db.run(
    `INSERT INTO users (username, password, role) VALUES (?, ?, ?)`,
    [username, password, role],
    cb
  );
};

export const findUserByUsername = (username, cb) => {
  db.get(
    `SELECT * FROM users WHERE username = ?`,
    [username],
    cb
  );
};