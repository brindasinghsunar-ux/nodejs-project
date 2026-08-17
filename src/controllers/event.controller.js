const Item = require("../models/eventModels");

// Create a new Lost/Found Item
exports.createItem = async (req, res) => {
  try {
    const { title, description, category, type, location, dateOccurred } = req.body;
    const image = req.file ? req.file.path : "";

    const item = await Item.create({
      title,
      description,
      category,
      type,
      location,
      dateOccurred,
      image,
      user: req.user._id,
    });

    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all Items (with optional filter for Lost or Found)
exports.getItems = async (req, res) => {
  try {
    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.category) filters.category = req.query.category;

    const items = await Item.find(filters).populate("user", "name email");
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Single Item by ID
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("user", "name email");
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete Item
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    if (item.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized to delete this item" });
    }

    await item.deleteOne();
    res.status(200).json({ success: true, message: "Item removed" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};