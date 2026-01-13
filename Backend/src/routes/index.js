const express = require("express");
const router = express.Router();

const boardRoutes = require("./board.routes");
const listRoutes = require("./list.routes");
const cardRoutes = require("./card.routes");
const searchRoutes = require("./search.routes");

router.use("/boards", boardRoutes);
router.use(listRoutes);
router.use(cardRoutes);
router.use(searchRoutes);

module.exports = router;
