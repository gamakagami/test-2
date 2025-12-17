import express from "express";
import Todo from "../models/Todo.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

router.post("/", async (req, res) => {
    if (!req.body.priority) {
    return res.status(400).json({ error: "priority is required" });
  }

  const todo = await Todo.create({
    text: req.body.text,
    completed: false,
    priority: req.body.priority
  });
  res.json(todo);
});

export default router;
