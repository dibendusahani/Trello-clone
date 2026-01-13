const db = require("../config/db");

exports.createChecklist = async (id, cardId, title) => {
  const [result] = await db.query(
    `INSERT INTO checklists (id, card_id, title)
     VALUES (?, ?, ?)`,
    [id, cardId, title]
  );
  return result;
};

exports.addChecklistItem = async (id, checklistId, content) => {
  const [result] = await db.query(
    `INSERT INTO checklist_items (id, checklist_id, content)
     VALUES (?, ?, ?)`,
    [id, checklistId, content]
  );
  return result;
};

exports.toggleChecklistItem = async (id, isCompleted) => {
  const [result] = await db.query(
    `UPDATE checklist_items
     SET is_completed = ?
     WHERE id = ?`,
    [isCompleted, id]
  );
  return result;
};
