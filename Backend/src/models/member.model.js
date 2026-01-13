const db = require("../config/db");

exports.getAllMembers = async () => {
  const [rows] = await db.query(`SELECT * FROM members`);
  return rows;
};

exports.assignMember = async (cardId, memberId) => {
  const [result] = await db.query(
    `INSERT IGNORE INTO card_members (card_id, member_id)
     VALUES (?, ?)`,
    [cardId, memberId]
  );
  return result;
};

exports.removeMember = async (cardId, memberId) => {
  const [result] = await db.query(
    `DELETE FROM card_members
     WHERE card_id = ? AND member_id = ?`,
    [cardId, memberId]
  );
  return result;
};
