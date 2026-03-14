const express = require("express");
const multer = require("multer");
const router = express.Router();
const ctrl = require("../controllers/imageController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.post("/", upload.single("image"), ctrl.createImage);
router.get("/", ctrl.getAllImages);
router.get("/:id", ctrl.getImageById);
router.put("/:id", upload.single("image"), ctrl.updateImage);
router.delete("/:id", ctrl.deleteImage);

module.exports = router;
