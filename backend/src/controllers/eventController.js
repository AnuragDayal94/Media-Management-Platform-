const Event = require("../models/Event");

// create event
const createEvent = async (req, res) => {
    try {

        const {
            title,
            description,
            date,
            category,
            visibility
        } = req.body;

        if (
            !title ||
            !description ||
            !date ||
            !category
        ) {
            return res.status(400).json({
                message: "Please provide all required fields"
            });
        }

        const event = await Event.create({
            title,
            description,
            date,
            category,
            visibility,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: "Event created successfully",
            event
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


//sorting
const getEvents = async (req, res) => {

    try {

        const { sort } = req.query;

        let sortOption = {};

        if (sort === "date") {
            sortOption = { date: -1 };
        }

        if (sort === "title") {
            sortOption = { title: 1 };
        }

        if (sort === "category") {
            sortOption = { category: 1 };
        }

        const events = await Event.find()
            .populate(
                "createdBy",
                "name email role"
            )
            .sort(sortOption);

        res.status(200).json(events);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getPublicEvents = async (req, res) => {

    try {

        const events = await Event.find({
            visibility: "public"
        })
        .populate(
            "createdBy",
            "name role"
        )
        .sort({
            createdAt: -1
        });

        res.status(200).json(events);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getPrivateEvents = async (req, res) => {

    try {

        const events = await Event.find({
            visibility: "private"
        })
        .populate(
            "createdBy",
            "name role"
        )
        .sort({
            createdAt: -1
        });

        res.status(200).json(events);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getSingleEvent = async (req, res) => {

    try {

        const { eventId } = req.params;

        const event = await Event.findById(eventId)
            .populate(
                "createdBy",
                "name email role"
            );

        if (!event) {

            return res.status(404).json({
                message: "Event not found"
            });

        }

        res.status(200).json(event);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const updateEvent = async (req, res) => {

    try {

        const { eventId } = req.params;

        const event =
            await Event.findById(eventId);

        if (!event) {

            return res.status(404).json({
                message: "Event not found"
            });

        }

        const isOwner =
            event.createdBy.toString() ===
            req.user.id;

        const isAdmin =
            req.user.role === "admin";

        if (!isOwner && !isAdmin) {

            return res.status(403).json({
                message:
                    "You are not allowed to update this event"
            });

        }

        const updatedEvent =
            await Event.findByIdAndUpdate(
                eventId,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        res.status(200).json({
            message:
                "Event updated successfully",
            event: updatedEvent
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const deleteEvent = async (req, res) => {

    try {

        const { eventId } = req.params;

        const event =
            await Event.findById(eventId);

        if (!event) {

            return res.status(404).json({
                message: "Event not found"
            });

        }

        const isOwner =
            event.createdBy.toString() ===
            req.user.id;

        const isAdmin =
            req.user.role === "admin";

        if (!isOwner && !isAdmin) {

            return res.status(403).json({
                message:
                    "You are not allowed to delete this event"
            });

        }

        await Event.findByIdAndDelete(
            eventId
        );

        res.status(200).json({
            message:
                "Event deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createEvent,
    getEvents,
    getSingleEvent,
    getPublicEvents,
    getPrivateEvents,
    updateEvent,
    deleteEvent
};