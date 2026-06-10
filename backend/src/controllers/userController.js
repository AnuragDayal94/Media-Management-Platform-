const Media = require("../models/Media");

const getMyFavorites = async (req, res) => {

    try {

        const userId = req.user.id;

        const favoriteMedia =
            await Media.find({
                favorites: userId
            })
            .populate(
                "event",
                "title category"
            )
            .populate(
                "uploadedBy",
                "name role"
            )
            .sort({
                createdAt: -1
            });

        res.status(200).json(
            favoriteMedia
        );

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const User = require("../models/User");

const getMyProfile = async (req, res) => {

    try {

        const user = await User.findById(
            req.user.id
        ).select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.status(200).json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getMyProfile,
    getMyFavorites
};