const Media = require("../models/Media");
const Event = require("../models/Event");

const searchEvents = async (req, res) => {

    try {

        const { q } = req.query;

        const events = await Event.find({
            title: {
                $regex: q,
                $options: "i"
            }
        });

        res.status(200).json(events);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const searchMedia = async (req, res) => {

    try {

        const {
            event,
            user,
            tag
        } = req.query;

        let query = {};

        if (tag) {

            query.tags = {
                $regex: tag,
                $options: "i"
            };

        }

        let mediaQuery = Media.find(query)
            .populate(
                "event",
                "title category"
            )
            .populate(
                "uploadedBy",
                "name role"
            );

        const media = await mediaQuery;

        let filteredMedia = media;

        if (event) {

            filteredMedia =
                filteredMedia.filter(item =>
                    item.event &&
                    item.event.title
                        .toLowerCase()
                        .includes(
                            event.toLowerCase()
                        )
                );

        }

        if (user) {

            filteredMedia =
                filteredMedia.filter(item =>
                    item.uploadedBy &&
                    item.uploadedBy.name
                        .toLowerCase()
                        .includes(
                            user.toLowerCase()
                        )
                );

        }

        res.status(200).json(filteredMedia);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    searchMedia,
    searchEvents
};