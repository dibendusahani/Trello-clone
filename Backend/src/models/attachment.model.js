const db = require("../config/db");

exports.addAttachment = async (id, cardId, fileUrl) => {
  const [result] = await db.query(
    `INSERT INTO attachments (id, card_id, file_url)
     VALUES (?, ?, ?)`,
    [id, cardId, fileUrl]
  );
  return result;
};

exports.getAttachmentsByCard = async (cardId) => {
  const [rows] = await db.query(
    `SELECT * FROM attachments
     WHERE card_id = ?`,
    [cardId]
  );
  return rows;
};
