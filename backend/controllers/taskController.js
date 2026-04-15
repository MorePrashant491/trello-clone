const Task = require("../models/Task");

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description, dueDate, boardId } = req.body;

    const task = new Task({
      title,
      description,
      dueDate,
      boardId
    });

    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET TASKS BY BOARD
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ boardId: req.params.boardId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
};

// UPDATE TASK (status, title, etc.)
exports.updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json(err);
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: "Task deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};