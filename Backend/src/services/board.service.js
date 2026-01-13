const Board = require("../models/board.model");
const List = require("../models/list.model");
const Card = require("../models/card.model");

exports.createBoard = async ({ id, title, background }) => {
  await Board.createBoard(id, title, background);
  return { id, title, background };
};

exports.getAllBoards = async () => {
  return await Board.getAllBoards();
};

exports.getBoardWithDetails = async (boardId) => {
  const board = await Board.getBoardById(boardId);
  if (!board) return null;

  const lists = await List.getListsByBoard(boardId);

  for (const list of lists) {
    list.cards = await Card.getCardsByList(list.id);
  }

  return { ...board, lists };
};

exports.deleteBoard = async (boardId) => {
  await Board.deleteBoard(boardId);
};
