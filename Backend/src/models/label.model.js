const db = require("../config/db");

exports.getAllLabels = async () => {
  const [rows] = await db.query(`SELECT * FROM labels`);
  return rows;
};

exports.addLabelToCard = async (cardId, labelId) => {
  const [result] = await db.query(
    `INSERT IGNORE INTO card_labels (card_id, label_id)
     VALUES (?, ?)`,
    [cardId, labelId]
  );
  return result;
};

exports.removeLabelFromCard = async (cardId, labelId) => {
  const [result] = await db.query(
    `DELETE FROM card_labels
     WHERE card_id = ? AND label_id = ?`,
    [cardId, labelId]
  );
  return result;
};
