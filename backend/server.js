
const express = require("express");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "../.env") });

const connectDB = require("./config/database");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Frontend
const frontendPath = path.join(__dirname, "../frontend");
app.use(express.static(frontendPath));

// API routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/planner", require("./routes/plannerRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));
app.use("/api/quizzes", require("./routes/quizRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));

// Homepage
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "SmartStudy backend is running!",
        application: "SmartStudy",
        version: "1.0.0"
    });
});

// Dashboard test
app.get("/api/dashboard", (req, res) => {
    res.json({
        success: true,
        data: {
            studyHours: 12.5,
            completedLessons: 24,
            averageScore: 85,
            studyStreak: 7
        }
    });
});

// Start server after database connection
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log("SmartStudy Server Started");
            console.log(`http://localhost:${PORT}`);
            console.log("--------------------------------");
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
