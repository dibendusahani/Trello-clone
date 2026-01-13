const { v4: uuidv4 } = require("uuid");
const Card = require("../models/card.model");
const Label = require("../models/label.model");
const Member = require("../models/member.model");
const Checklist = require("../models/checklist.model");
const Comment = require("../models/comment.model");
const Attachment = require("../models/attachment.model");

exports.createCard = async (req, res) => {
  const { listId } = req.params;
  const { title, position } = req.body;
  const id = uuidv4();

  await Card.createCard(id, listId, title, position);
  res.status(201).json({ id, title, position });
};

exports.getCardDetails = async (req, res) => {
  const card = await Card.getCardById(req.params.id);
  if (!card) return res.status(404).json({ message: "Card not found" });

  card.comments = await Comment.getCommentsByCard(card.id);
  card.attachments = await Attachment.getAttachmentsByCard(card.id);

  res.json(card);
};

exports.updateCard = async (req, res) => {
  const { title, description, due_date } = req.body;
  await Card.updateCard(req.params.id, title, description, due_date);
  res.json({ message: "Card updated" });
};

exports.archiveCard = async (req, res) => {
  await Card.archiveCard(req.params.id);
  res.json({ message: "Card archived" });
};

exports.deleteCard = async (req, res) => {
  await Card.deleteCard(req.params.id);
  res.json({ message: "Card deleted" });
};

exports.reorderCards = async (req, res) => {
  await Card.reorderCards(req.body.cards);
  res.json({ message: "Cards reordered" });
};

/* Labels */
exports.addLabel = async (req, res) => {
  await Label.addLabelToCard(req.params.cardId, req.body.labelId);
  res.json({ message: "Label added" });
};

exports.removeLabel = async (req, res) => {
  await Label.removeLabelFromCard(req.params.cardId, req.params.labelId);
  res.json({ message: "Label removed" });
};

/* Members */
exports.assignMember = async (req, res) => {
  await Member.assignMember(req.params.cardId, req.body.memberId);
  res.json({ message: "Member assigned" });
};

exports.removeMember = async (req, res) => {
  await Member.removeMember(req.params.cardId, req.params.memberId);
  res.json({ message: "Member removed" });
};

/* Checklists */
exports.createChecklist = async (req, res) => {
  const id = uuidv4();
  await Checklist.createChecklist(id, req.params.cardId, req.body.title);
  res.status(201).json({ id });
};

exports.addChecklistItem = async (req, res) => {
  const id = uuidv4();
  await Checklist.addChecklistItem(id, req.params.id, req.body.content);
  res.status(201).json({ id });
};

exports.toggleChecklistItem = async (req, res) => {
  await Checklist.toggleChecklistItem(req.params.id, req.body.is_completed);
  res.json({ message: "Checklist updated" });
};

/* Comments */
exports.addComment = async (req, res) => {
  const id = uuidv4();
  await Comment.addComment(id, req.params.cardId, req.body.content);
  res.status(201).json({ id });
};

/* Attachments */
exports.addAttachment = async (req, res) => {
  const id = uuidv4();
  await Attachment.addAttachment(id, req.params.cardId, req.body.file_url);
  res.status(201).json({ id });
};
