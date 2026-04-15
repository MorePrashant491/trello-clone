const Board = require("../models/Board");

// CREATE BOARD
exports.createBoard = async (req, res) => {
  try {
    const { title } = req.body;

    const board = new Board({
      title,
      userId: req.user.id
    });

    await board.save();

    res.json(board);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET ALL BOARDS (for logged-in user)
exports.getBoards = async (req, res) => {
  try {
    const boards = await Board.find({ userId: req.user.id });
    res.json(boards);
  } catch (err) {
    res.status(500).json(err);
  }
};