const express = require("express");
const Todo = require("../models/Todo");

const router = express.Router();

// 할일 생성
router.post("/", async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    if (!title) {
      return res.status(400).json({ error: "제목은 필수입니다" });
    }
    const todo = new Todo({
      title,
      description,
      priority,
    });
    await todo.save();
    res.status(201).json({ message: "할일이 저장되었습니다", todo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 모든 할일 조회
router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 특정 할일 조회
router.get("/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ error: "할일을 찾을 수 없습니다" });
    }
    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 할일 수정
router.put("/:id", async (req, res) => {
  try {
    const { title, description, completed, priority } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, description, completed, priority },
      { new: true, runValidators: true },
    );
    if (!todo) {
      return res.status(404).json({ error: "할일을 찾을 수 없습니다" });
    }
    res.json({ message: "할일이 수정되었습니다", todo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 할일 삭제
router.delete("/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) {
      return res.status(404).json({ error: "할일을 찾을 수 없습니다" });
    }
    res.json({ message: "할일이 삭제되었습니다", todo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
