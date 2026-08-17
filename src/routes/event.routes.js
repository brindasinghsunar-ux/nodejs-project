const express = require("express");
const router = express.Router();
const {
  createItem,
  getItems,
  getItemById,
  deleteItem,
} = require("../controllers/event.controller");
const { protect } = require("../middleware/auth");
const upload = require("../config/uploads");

// Extract multer instance if it was exported inside an object
const uploadMiddleware = upload.single ? upload : upload.upload;

router
  .route("/")
  .get(getItems)
  .post(protect, uploadMiddleware.single("image"), createItem);

router
  .route("/:id")
  .get(getItemById)
  .delete(protect, deleteItem);

module.exports = router;