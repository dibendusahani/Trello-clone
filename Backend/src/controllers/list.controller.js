const { v4: uuidv4 } = require("uuid");
const List = require("../models/list.model");

exports.createList = async (req, res) => {
  const { boardId } = req.params;
  const { title, position } = req.body;
  const id = uuidv4();

  await List.createList(id, boardId, title, position);
  res.status(201).json({ id, title, position });
};

exports.updateList = async (req, res) => {
  await List.updateList(req.params.id, req.body.title);
  res.json({ message: "List updated" });
};

exports.deleteList = async (req, res) => {
  await List.deleteList(req.params.id);
  res.json({ message: "List deleted" });
};

exports.reorderLists = async (req, res) => {
  await List.reorderLists(req.body.lists);
  res.json({ message: "Lists reordered" });
};
