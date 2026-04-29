import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { body, validationResult } from "express-validator";

const router = express.Router();

// In-memory DB (for demo)
const users = [];

router.post(
  "/register",
  [
    body("username").isLength({ min: 3 }),
    body("password").isLength({ min: 6 })
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    users.push({ username, password: hashedPassword });

    res.json({ message: "User registered" });
  }
);

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);

  if (!user) return res.status(400).json({ error: "User not found" });

  const valid = await bcrypt.compare(password, user.password);

  if (!valid) return res.status(400).json({ error: "Invalid password" });

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET || "process.env.JWT_SECRET", // INTENTIONAL ISSUE
    { expiresIn: "1h" }
  );

  res.json({ token });
});

export default router;