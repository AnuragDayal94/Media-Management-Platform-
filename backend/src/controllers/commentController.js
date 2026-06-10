const Comment = require("../models/Comment");
const Media = require("../models/Media");

const addComment = async (req, res) => {

    try {

        const { mediaId } = req.params;

        const { text } = req.body;

        if (!text) {
            return res.status(400).json({
                message: "Comment text is required"
            });
        }

        const media = await Media.findById(mediaId);

        if (!media) {
            return res.status(404).json({
                message: "Media not found"
            });
        }

        const comment = await Comment.create({
            media: mediaId,
            user: req.user.id,
            text
        });

        const populatedComment =
            await Comment.findById(comment._id)
            .populate("user", "name role");

        res.status(201).json({
            message: "Comment added successfully",
            comment: populatedComment
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getComments = async (req, res) => {

    try {

        const { mediaId } = req.params;

        const comments = await Comment.find({
            media: mediaId
        })
        .populate(
            "user",
            "name role"
        )
        .sort({
            createdAt: -1
        });

        res.status(200).json(comments);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteComment = async (req, res) => {

    try {

        const { commentId } = req.params;

        const comment =
            await Comment.findById(commentId);

        if (!comment) {

            return res.status(404).json({
                message: "Comment not found"
            });

        }

        const isOwner =
            comment.user.toString() ===
            req.user.id;

        const isAdmin =
            req.user.role === "admin";

        if (!isOwner && !isAdmin) {

            return res.status(403).json({
                message:
                    "You are not allowed to delete this comment"
            });

        }

        await Comment.findByIdAndDelete(
            commentId
        );

        res.status(200).json({
            message:
                "Comment deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    addComment,
    getComments,
    deleteComment
};