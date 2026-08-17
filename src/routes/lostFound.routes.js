const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// GET all reported items
router.get("/", async (req, res) => {
  try {
    // Search across possible database collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    const names = collections.map((c) => c.name);

    let items = [];
    if (names.includes("lostfounds")) {
      items = await mongoose.connection.db.collection("lostfounds").find({}).toArray();
    } else if (names.includes("items")) {
      items = await mongoose.connection.db.collection("items").find({}).toArray();
    } else if (names.includes("lostfoundsmodels")) {
      items = await mongoose.connection.db.collection("lostfoundsmodels").find({}).toArray();
    }

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

module.exports = router;