const db = require("../config/db");

exports.addComment = async (id, cardId, content) => {
  const [result] = await db.query(
    `INSERT INTO comments (id, card_id, content)
     VALUES (?, ?, ?)`,
    [id, cardId, content]
  );
  return result;
};

exports.getCommentsByCard = async (cardId) => {
  const [rows] = await db.query(
    `SELECT * FROM comments
     WHERE card_id = ?
     ORDER BY created_at DESC`,
    [cardId]
  );
  return rows;
};
