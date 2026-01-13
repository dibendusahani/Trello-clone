const { v4: uuidv4 } = require("uuid");
const Board = require("../models/board.model");
const List = require("../models/list.model");
const Card = require("../models/card.model");

exports.createBoard = async (req, res) => {
  const { title, background } = req.body;
  const id = uuidv4();

  await Board.createBoard(id, title, background);
  res.status(201).json({ id, title, background });
};

exports.getBoards = async (req, res) => {
  const boards = await Board.getAllBoards();
  res.json(boards);
};

exports.getBoardById = async (req, res) => {
  const { id } = req.params;

  const board = await Board.getBoardById(id);
  if (!board) return res.status(404).json({ message: "Board not found" });

  const lists = await List.getListsByBoard(id);

  for (const list of lists) {
    list.cards = await Card.getCardsByList(list.id);
  }

  res.json({ ...board, lists });
};

exports.deleteBoard = async (req, res) => {
  await Board.deleteBoard(req.params.id);
  res.json({ message: "Board deleted" });
};
