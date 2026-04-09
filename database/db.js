import sqlite3 from "sqlite3";
import dotenv from "dotenv";

dotenv.config();

const db = new sqlite3.Database(process.env.DB_FILE);

// USERS
db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE,
  password TEXT,
  role TEXT DEFAULT 'user'
)`);

// PROJECTS
db.run(`
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  description TEXT,
  managerId INTEGER,
  FOREIGN KEY(managerId) REFERENCES users(id)
)`);

// TASKS
db.run(`
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  status TEXT DEFAULT 'TODO',
  projectId INTEGER,
  assignedTo INTEGER,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(projectId) REFERENCES projects(id),
  FOREIGN KEY(assignedTo) REFERENCES users(id)
)`);

export default db;