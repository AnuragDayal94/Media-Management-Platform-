const Media = require("../models/Media");

const { DeleteObjectCommand } = require( "@aws-sdk/client-s3" );

const s3 = require("../config/s3");

const { PutObjectCommand } = require("@aws-sdk/client-s3");


const uploadMedia = async (req, res) => {

    try {

        const { eventId } = req.body;

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        if (!eventId) {
            return res.status(400).json({
                message: "Event ID required"
            });
        }

        const file = req.file;

        const fileKey =
            `${Date.now()}-${file.originalname}`;

        const uploadParams = {
            Bucket: process.env.AWS_BUCKET_NAME,

            Key: fileKey,

            Body: file.buffer,

            ContentType: file.mimetype
        };

        await s3.send(
            new PutObjectCommand(uploadParams)
        );

        const fileUrl =
            `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`;

        const media = await Media.create({

            event: eventId,

            uploadedBy: req.user.id,

            mediaType:
                file.mimetype.startsWith("image")
                    ? "image"
                    : "video",

            mediaUrl: fileUrl
        });

        res.status(201).json({
            message: "Media uploaded successfully",
            media
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getEventMedia = async (req, res) => {

    try {

        const { eventId } = req.params;

        const media = await Media.find({
            event: eventId
        })
        .populate(
            "uploadedBy",
            "name role"
        )
        .sort({
            createdAt: -1
        });

        res.status(200).json(media);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const toggleLike = async (req, res) => {

    try {

        const { mediaId } = req.params;

        const media = await Media.findById(mediaId);

        if (!media) {
            return res.status(404).json({
                message: "Media not found"
            });
        }

        const userId = req.user.id;

        const alreadyLiked =
            media.likedBy.includes(userId);

        if (alreadyLiked) {

            media.likedBy =
                media.likedBy.filter(
                    id => id.toString() !== userId
                );

        } else {

            media.likedBy.push(userId);

        }

        await media.save();

        res.status(200).json({
            message: alreadyLiked
                ? "Like removed"
                : "Media liked",

            totalLikes:
                media.likedBy.length
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const toggleFavorite = async (req, res) => {

    try {

        const { mediaId } = req.params;

        const media =
            await Media.findById(mediaId);

        if (!media) {

            return res.status(404).json({
                message: "Media not found"
            });

        }

        const userId = req.user.id;

        const alreadyFavorited =
            media.favorites.includes(userId);

        if (alreadyFavorited) {

            media.favorites =
                media.favorites.filter(
                    id => id.toString() !== userId
                );

        } else {

            media.favorites.push(userId);

        }

        await media.save();

        res.status(200).json({

            message:
                alreadyFavorited
                    ? "Removed from favorites"
                    : "Added to favorites",

            totalFavorites:
                media.favorites.length

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const downloadMedia = async (req, res) => {

    try {

        const { mediaId } = req.params;

        const media =
            await Media.findById(mediaId);

        if (!media) {

            return res.status(404).json({
                message: "Media not found"
            });

        }

        res.status(200).json({
            downloadUrl: media.mediaUrl
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteMedia =
async (req, res) => {

  try {

    const { mediaId } =
      req.params;

    const media =
      await Media.findById(
        mediaId
      );

    if (!media) {

      return res.status(404)
      .json({
        message:
          "Media not found"
      });

    }

    const isOwner =
      media.uploadedBy.toString()
      === req.user.id;

    const isAdmin =
      req.user.role ===
      "admin";

    if (
      !isOwner &&
      !isAdmin
    ) {

      return res.status(403)
      .json({
        message:
          "Not authorized"
      });

    }

    const fileKey =
      media.mediaUrl
        .split(".amazonaws.com/")[1];

    await s3.send(

      new DeleteObjectCommand({

        Bucket:
          process.env
          .AWS_BUCKET_NAME,

        Key:
          fileKey

      })

    );

    await Media.findByIdAndDelete(
      mediaId
    );

    res.status(200).json({

      message:
        "Media deleted successfully"

    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message
    });

  }

};

module.exports = {
    uploadMedia,
    getEventMedia,
    toggleLike,
    toggleFavorite,
    downloadMedia,
    deleteMedia
};