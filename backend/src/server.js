const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const adminRoutes = require("./routes/adminRoutes");
const eventRoutes = require("./routes/eventRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
const commentRoutes = require("./routes/commentRoutes");
const searchRoutes = require("./routes/searchRoutes");
const userRoutes =require("./routes/userRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.use(cors());

app.use("/api/auth", authRoutes);
//test
app.use("/api/test", testRoutes);
app.use("/api/admin", adminRoutes);
//cont.
app.use("/api/events", eventRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api", commentRoutes);
app.use(
    "/api/search",
    searchRoutes
);
app.use(
    "/api/users",
    userRoutes
);

app.get("/", (req, res) => {
    res.send("Backend is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});