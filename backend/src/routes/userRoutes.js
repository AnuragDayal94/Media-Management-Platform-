const express = require("express");

const {
    getMyProfile,
    getMyFavorites
} = require("../controllers/userController");

const {
    protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
    "/me",
    protect,
    getMyProfile
);

router.get(
    "/me/favorites",
    protect,
    getMyFavorites
);

module.exports = router;