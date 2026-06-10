const express = require("express");

const {
    createEvent,
    getEvents,
    getSingleEvent,
    getPublicEvents,
    getPrivateEvents,
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");

const {
    protect
} = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
    "/public",
    getPublicEvents
);

router.get(
    "/private",
    protect,
    getPrivateEvents
);

router.get(
    "/:eventId",
    getSingleEvent
);

router.put(
    "/:eventId",
    protect,
    updateEvent
);

router.delete(
    "/:eventId",
    protect,
    deleteEvent
);

router.get("/", getEvents);

router.post(
    "/",
    protect,
    authorizeRoles(
        "admin",
        "photographer",
        "member"
    ),
    createEvent
);

module.exports = router;