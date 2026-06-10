
const User = require("../models/User");
const Event = require("../models/Event");
const Media = require("../models/Media");
const Comment = require("../models/Comment");

const adminDashboard = async (req, res) => {
    res.json({
        message: "Welcome Admin",
        user: req.user
    });

};

const getDashboardStats =
async (req, res) => {

    try {

        const totalUsers =
            await User.countDocuments();

        const totalEvents =
            await Event.countDocuments();

        const totalMedia =
            await Media.countDocuments();

        const totalComments =
            await Comment.countDocuments();

        res.status(200).json({

            totalUsers,
            totalEvents,
            totalMedia,
            totalComments

        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getRecentEvents =
async (req, res) => {

    try {

        const recentEvents =
            await Event.find()
                .populate(
                    "createdBy",
                    "name role"
                )
                .sort({
                    createdAt: -1
                })
                .limit(5);

        res.status(200).json(
            recentEvents
        );

    } catch (error) {

        res.status(500).json({
            message:
                error.message
        });

    }

};

const getRecentMedia =
async (req, res) => {

    try {

        const recentMedia =
            await Media.find()
                .populate(
                    "event",
                    "title"
                )
                .populate(
                    "uploadedBy",
                    "name role"
                )
                .sort({
                    createdAt: -1
                })
                .limit(5);

        res.status(200).json(
            recentMedia
        );

    } catch (error) {

        res.status(500).json({
            message:
                error.message
        });

    }

};

module.exports = {
    adminDashboard,
    getDashboardStats,
    getRecentEvents,
    getRecentMedia
};