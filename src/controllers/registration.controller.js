const Claim = require("../models/registrationModel");

// Submit a Claim for a Found Item
exports.createClaim = async (req, res) => {
  try {
    const { itemId, proofDescription } = req.body;

    const claim = await Claim.create({
      item: itemId,
      claimant: req.user._id,
      proofDescription,
    });

    res.status(201).json({ success: true, data: claim });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get User's Claims
exports.getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ claimant: req.user._id }).populate("item");
    res.status(200).json({ success: true, data: claims });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};