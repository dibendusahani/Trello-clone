const List = require("../models/list.model");

exports.createList = async ({ id, boardId, title, position }) => {
  await List.createList(id, boardId, title, position);
  return { id, title, position };
};

exports.updateList = async ({ id, title }) => {
  await List.updateList(id, title);
};

exports.deleteList = async (id) => {
  await List.deleteList(id);
};

exports.reorderLists = async (lists) => {
  /**
   * Expected input:
   * [
   *   { id: "list1", position: 1 },
   *   { id: "list2", position: 2 }
   * ]
   */
  await List.reorderLists(lists);
};
