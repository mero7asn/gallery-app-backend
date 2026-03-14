const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose
  .connect("mongodb://localhost:27017/galleryDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/api/images", require("./routes/imageRoutes"));

app.listen(3000, () => console.log("Server running on port 3000"));
