const mongoose = require("mongoose");

const mediaSchema = new mongoose.Schema(
    {
        event: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true
        },

        uploadedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        mediaType: {
            type: String,
            enum: ["image", "video"],
            required: true
        },

        mediaUrl: {
            type: String,
            required: true
        },

        tags: {
            type: [String],
            default: []
        },

        likedBy: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
        ],

        favorites: {
            type: [
                {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User"
                }
            ],
            default: []
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "Media",
    mediaSchema
);