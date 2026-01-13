const express = require("express");
const router = express.Router();

const {
  searchCards,
  filterCards
} = require("../controllers/search.controller");

/* Search & Filter */
router.get("/search", searchCards);
router.get("/filter", filterCards);

module.exports = router;
