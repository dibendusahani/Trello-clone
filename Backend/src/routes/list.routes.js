const express = require("express");
const router = express.Router();

const {
  createList,
  updateList,
  deleteList,
  reorderLists
} = require("../controllers/list.controller");

/* Lists */
router.post("/boards/:boardId/lists", createList);
router.put("/lists/:id", updateList);
router.delete("/lists/:id", deleteList);

/* Drag & Drop */
router.put("/lists/reorder", reorderLists);

module.exports = router;
