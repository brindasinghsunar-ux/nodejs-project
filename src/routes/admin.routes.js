const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Get all registered users
router.get("/users", async (req, res) => {
  try {
    const users = await mongoose.connection.db.collection("users").find({}).toArray();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// Get all lost & found items
router.get("/items", async (req, res) => {
  try {
    const collections = await mongoose.connection.db.listCollections().toArray();
    const names = collections.map((c) => c.name);

    let items = [];
    if (names.includes("lostfounds")) {
      items = await mongoose.connection.db.collection("lostfounds").find({}).toArray();
    } else if (names.includes("items")) {
      items = await mongoose.connection.db.collection("items").find({}).toArray();
    }

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

module.exports = router;