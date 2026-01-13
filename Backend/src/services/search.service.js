const db = require("../config/db");

exports.searchCardsByTitle = async (query) => {
  const [rows] = await db.query(
    `SELECT * FROM cards
     WHERE title LIKE ? AND is_archived = FALSE`,
    [`%${query}%`]
  );
  return rows;
};

exports.filterCards = async ({ label, member, due }) => {
  let sql = `
    SELECT DISTINCT c.*
    FROM cards c
    LEFT JOIN card_labels cl ON c.id = cl.card_id
    LEFT JOIN card_members cm ON c.id = cm.card_id
    WHERE c.is_archived = FALSE
  `;

  const params = [];

  if (label) {
    sql += " AND cl.label_id = ?";
    params.push(label);
  }

  if (member) {
    sql += " AND cm.member_id = ?";
    params.push(member);
  }

  if (due) {
    sql += " AND c.due_date = ?";
    params.push(due);
  }

  const [rows] = await db.query(sql, params);
  return rows;
};
