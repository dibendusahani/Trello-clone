const db = require("../config/db");

exports.createBoard = async (id, title, background) => {
  const [result] = await db.query(
    `INSERT INTO boards (id, title, background)
     VALUES (?, ?, ?)`,
    [id, title, background]
  );
  return result;
};

exports.getAllBoards = async () => {
  const [rows] = await db.query(
    `SELECT * FROM boards ORDER BY created_at DESC`
  );
  return rows;
};

exports.getBoardById = async (id) => {
  const [rows] = await db.query(
    `SELECT * FROM boards WHERE id = ?`,
    [id]
  );
  return rows[0];
};

exports.deleteBoard = async (id) => {
  const [result] = await db.query(
    `DELETE FROM boards WHERE id = ?`,
    [id]
  );
  return result;
};
