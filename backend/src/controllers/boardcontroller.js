import Board from "../models/Board.js";

export const createBoard = async (req, res) => {
  const board = await Board.create({
    title: req.body.title,
    createdBy: req.user
  });

  res.json(board);
};

export const getBoards = async (req, res) => {
  const boards = await Board.find();
  res.json(boards);
};

