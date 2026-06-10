const express = require("express");

const {
    adminDashboard,
    getDashboardStats,
    getRecentEvents,
    getRecentMedia
} = require("../controllers/adminController");

const {
    protect,
    
} = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.get(
    "/dashboard",
    protect,
    authorizeRoles("admin"),
    adminDashboard
);

router.get(
    "/stats",
    protect,
    authorizeRoles("admin"),
    getDashboardStats
);

router.get(
    "/recent-events",
    protect,
    authorizeRoles("admin"),
    getRecentEvents
);

router.get(
    "/recent-media",
    protect,
    authorizeRoles("admin"),
    getRecentMedia
);

module.exports = router;