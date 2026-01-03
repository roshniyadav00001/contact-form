const express = require("express");
const Contact = require("../models/Contact");
const router = express.Router();

// POST contact
router.post("/", async (req, res) => {
  const contact = await Contact.create(req.body);
  res.json({ success: true, contact });
});

// GET contacts
router.get("/", async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});

// DELETE contact (BONUS)
router.delete("/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
