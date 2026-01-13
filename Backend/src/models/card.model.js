const db = require("../config/db");

exports.createCard = async (id, listId, title, position) => {
  const [result] = await db.query(
    `INSERT INTO cards (id, list_id, title, position)
     VALUES (?, ?, ?, ?)`,
    [id, listId, title, position]
  );
  return result;
};

exports.getCardById = async (id) => {
  const [rows] = await db.query(
    `SELECT * FROM cards WHERE id = ?`,
    [id]
  );
  return rows[0];
};

exports.getCardsByList = async (listId) => {
  const [rows] = await db.query(
    `SELECT * FROM cards
     WHERE list_id = ? AND is_archived = FALSE
     ORDER BY position`,
    [listId]
  );
  return rows;
};

exports.updateCard = async (id, title, description, dueDate) => {
  const [result] = await db.query(
    `UPDATE cards
     SET title = ?, description = ?, due_date = ?
     WHERE id = ?`,
    [title, description, dueDate, id]
  );
  return result;
};

exports.archiveCard = async (id) => {
  const [result] = await db.query(
    `UPDATE cards SET is_archived = TRUE WHERE id = ?`,
    [id]
  );
  return result;
};

exports.deleteCard = async (id) => {
  const [result] = await db.query(
    `DELETE FROM cards WHERE id = ?`,
    [id]
  );
  return result;
};

exports.reorderCards = async (cards) => {
  const queries = cards.map(({ id, list_id, position }) =>
    db.query(
      `UPDATE cards
       SET list_id = ?, position = ?
       WHERE id = ?`,
      [list_id, position, id]
    )
  );
  await Promise.all(queries);
};
