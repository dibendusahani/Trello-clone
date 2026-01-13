const db = require("../config/db");

exports.createList = async (id, boardId, title, position) => {
  const [result] = await db.query(
    `INSERT INTO lists (id, board_id, title, position)
     VALUES (?, ?, ?, ?)`,
    [id, boardId, title, position]
  );
  return result;
};

exports.getListsByBoard = async (boardId) => {
  const [rows] = await db.query(
    `SELECT * FROM lists
     WHERE board_id = ?
     ORDER BY position`,
    [boardId]
  );
  return rows;
};

exports.updateList = async (id, title) => {
  const [result] = await db.query(
    `UPDATE lists SET title = ? WHERE id = ?`,
    [title, id]
  );
  return result;
};

exports.deleteList = async (id) => {
  const [result] = await db.query(
    `DELETE FROM lists WHERE id = ?`,
    [id]
  );
  return result;
};

exports.reorderLists = async (lists) => {
  const queries = lists.map(({ id, position }) =>
    db.query(
      `UPDATE lists SET position = ? WHERE id = ?`,
      [position, id]
    )
  );
  await Promise.all(queries);
};
