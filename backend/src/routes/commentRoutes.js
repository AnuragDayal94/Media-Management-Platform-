const express = require("express");

const {
    addComment,
    getComments,
    deleteComment
} = require("../controllers/commentController");

const {
    protect
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get(
    "/media/:mediaId/comments",
    getComments
);

router.post(
    "/media/:mediaId/comments",
    protect,
    addComment
);

router.delete(
    "/comments/:commentId",
    protect,
    deleteComment
);

module.exports = router;