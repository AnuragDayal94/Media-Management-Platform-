const express = require("express");

const {
    searchMedia,
    searchEvents
} = require("../controllers/searchController");

const router = express.Router();

router.get("/", searchMedia);

router.get("/events", searchEvents);

module.exports = router;