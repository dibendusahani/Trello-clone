const express = require("express");
const router = express.Router();

const {
  createCard,
  getCardDetails,
  updateCard,
  deleteCard,
  archiveCard,
  reorderCards,
  addLabel,
  removeLabel,
  assignMember,
  removeMember,
  createChecklist,
  addChecklistItem,
  toggleChecklistItem,
  addComment,
  addAttachment
} = require("../controllers/card.controller");

/* Cards */
router.post("/lists/:listId/cards", createCard);
router.get("/cards/:id", getCardDetails);
router.put("/cards/:id", updateCard);
router.delete("/cards/:id", deleteCard);
router.put("/cards/:id/archive", archiveCard);

/* Drag & Drop */
router.put("/cards/reorder", reorderCards);

/* Labels */
router.post("/cards/:cardId/labels", addLabel);
router.delete("/cards/:cardId/labels/:labelId", removeLabel);

/* Members */
router.post("/cards/:cardId/members", assignMember);
router.delete("/cards/:cardId/members/:memberId", removeMember);

/* Checklists */
router.post("/cards/:cardId/checklists", createChecklist);
router.post("/checklists/:id/items", addChecklistItem);
router.put("/checklist-items/:id", toggleChecklistItem);

/* Comments */
router.post("/cards/:cardId/comments", addComment);

/* Attachments */
router.post("/cards/:cardId/attachments", addAttachment);

module.exports = router;
