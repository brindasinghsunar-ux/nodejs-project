const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const dns = require("dns");

dotenv.config();

const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/auth.routes");
const eventRoutes = require("./src/routes/event.routes");
const registrationRoutes = require("./src/routes/registration.routes");
const lostFoundRoutes = require("./src/routes/lostFound.routes"); 
const adminRoutes = require("./src/routes/admin.routes");

const port = process.env.PORT || 3000;
const app = express();

// Enable CORS for frontend running on Vite
app.use(
  cors({
    origin: "http://localhost:5176",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

dns.setServers(["8.8.8.8", "1.1.1.1"]);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

connectDB();

// API Endpoints (with fallbacks for both prefix styles)
app.use("/api/v1/auth", authRoutes);
app.use("/auth", authRoutes);

app.use("/api/v1/events", eventRoutes);
app.use("/events", eventRoutes);

app.use("/api/v1/registrations", registrationRoutes);
app.use("/registrations", registrationRoutes);

// Lost & Found Endpoints
app.use("/api/v1/lost-found", lostFoundRoutes);
app.use("/lost-found", lostFoundRoutes);

// Admin Endpoints
app.use("/api/v1/admin", adminRoutes);
app.use("/admin", adminRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Event Management API" });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});