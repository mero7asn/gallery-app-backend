const fs = require("fs");
const Image = require("../models/Image");

// Create
exports.createImage = async (req, res) => {
  try {
    const image = await Image.create({ title: req.body.title, image: req.file.filename });
    res.status(201).json(image);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All
exports.getAllImages = async (req, res) => {
  const images = await Image.find();
  res.json(images);
};

// Get By ID
exports.getImageById = async (req, res) => {
  const image = await Image.findById(req.params.id);
  if (!image) return res.status(404).json({ error: "Image not found" });
  res.json(image);
};

// Update
exports.updateImage = async (req, res) => {
  const image = await Image.findById(req.params.id);
  if (!image) return res.status(404).json({ error: "Image not found" });

  if (req.file) {
    fs.unlinkSync(`uploads/${image.image}`);
    image.image = req.file.filename;
  }
  if (req.body.title) image.title = req.body.title;

  await image.save();
  res.json(image);
};

// Delete
exports.deleteImage = async (req, res) => {
  const image = await Image.findByIdAndDelete(req.params.id);
  if (!image) return res.status(404).json({ error: "Image not found" });

  fs.unlinkSync(`uploads/${image.image}`);
  res.json({ message: "Image deleted" });
};
