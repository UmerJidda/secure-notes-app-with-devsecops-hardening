import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

const notes = [];

router.post("/", authMiddleware, (req, res) => {
  const { content } = req.body;

  notes.push({
    user: req.user.username,
    content
  });

  res.json({ message: "Note added" });
});

router.get("/", authMiddleware, (req, res) => {
  const userNotes = notes.filter(n => n.user === req.user.username);
  res.json(userNotes);
});

export default router;