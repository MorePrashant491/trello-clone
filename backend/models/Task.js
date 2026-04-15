const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: {
    type: String,
    enum: ["todo", "doing", "done"],
    default: "todo"
  },
  dueDate: Date,
  boardId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Board"
  }
}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);