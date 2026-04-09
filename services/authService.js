import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { createUser, findUserByUsername } from "../repositories/userRepository.js";

export const register = async (username, password, role, res) => {
  const hash = await bcrypt.hash(password, 10);

  createUser(username, hash, role, (err) => {
    if (err) return res.status(400).json({ message: err.message });
    res.json({ message: "User created" });
  });
};

export const login = (username, password, res) => {
  findUserByUsername(username, async (err, user) => {
    if (!user) return res.status(404).json({ message: "User not found" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET
    );

    res.json({ token });
  });
};