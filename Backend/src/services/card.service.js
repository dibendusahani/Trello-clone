const Card = require("../models/card.model");
const Label = require("../models/label.model");
const Member = require("../models/member.model");
const Checklist = require("../models/checklist.model");
const Comment = require("../models/comment.model");
const Attachment = require("../models/attachment.model");

exports.createCard = async ({ id, listId, title, position }) => {
  await Card.createCard(id, listId, title, position);
  return { id, title, position };
};

exports.getCardDetails = async (cardId) => {
  const card = await Card.getCardById(cardId);
  if (!card) return null;

  card.comments = await Comment.getCommentsByCard(cardId);
  card.attachments = await Attachment.getAttachmentsByCard(cardId);

  return card;
};

exports.updateCard = async ({ id, title, description, dueDate }) => {
  await Card.updateCard(id, title, description, dueDate);
};

exports.archiveCard = async (id) => {
  await Card.archiveCard(id);
};

exports.deleteCard = async (id) => {
  await Card.deleteCard(id);
};

exports.reorderCards = async (cards) => {
  /**
   * Expected input:
   * [
   *   { id, list_id, position }
   * ]
   */
  await Card.reorderCards(cards);
};

/* ===== Labels ===== */

exports.addLabelToCard = async ({ cardId, labelId }) => {
  await Label.addLabelToCard(cardId, labelId);
};

exports.removeLabelFromCard = async ({ cardId, labelId }) => {
  await Label.removeLabelFromCard(cardId, labelId);
};

/* ===== Members ===== */

exports.assignMemberToCard = async ({ cardId, memberId }) => {
  await Member.assignMember(cardId, memberId);
};

exports.removeMemberFromCard = async ({ cardId, memberId }) => {
  await Member.removeMember(cardId, memberId);
};

/* ===== Checklists ===== */

exports.createChecklist = async ({ id, cardId, title }) => {
  await Checklist.createChecklist(id, cardId, title);
};

exports.addChecklistItem = async ({ id, checklistId, content }) => {
  await Checklist.addChecklistItem(id, checklistId, content);
};

exports.toggleChecklistItem = async ({ itemId, isCompleted }) => {
  await Checklist.toggleChecklistItem(itemId, isCompleted);
};

/* ===== Comments ===== */

exports.addComment = async ({ id, cardId, content }) => {
  await Comment.addComment(id, cardId, content);
};

/* ===== Attachments ===== */

exports.addAttachment = async ({ id, cardId, fileUrl }) => {
  await Attachment.addAttachment(id, cardId, fileUrl);
};
