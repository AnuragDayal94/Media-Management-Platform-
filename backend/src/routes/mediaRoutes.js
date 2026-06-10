const express = require("express");

const {
    uploadMedia,
    getEventMedia,
    toggleLike,
    toggleFavorite,
    downloadMedia,
    deleteMedia
} = require("../controllers/mediaController");

const {
    protect
} = require("../middleware/authMiddleware");

const upload =
    require("../middleware/uploadMiddleware");

const router = express.Router();

router.get(
    "/event/:eventId",
    getEventMedia
);

router.post(
    "/:mediaId/like",
    protect,
    toggleLike
);

router.post(
    "/upload",
    protect,
    upload.single("media"),
    uploadMedia
);

router.post(
    "/:mediaId/favorite",
    protect,
    toggleFavorite
);

router.get(
    "/:mediaId/download",
    downloadMedia
);

router.delete(
  "/:mediaId",
  protect,
  deleteMedia
);

module.exports = router;