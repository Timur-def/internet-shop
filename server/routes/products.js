// server/routes/products.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Product = require("../models/Product");
const fs = require("fs"); // Import the 'fs' module

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const fileExtension = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + fileExtension); // Generate a new filename
  },
});

const upload = multer({ storage: storage });

// Get all products
router.get("/", async (req, res) => {
  console.log("GET /api/products called");
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server Error", error: err.message }); // Send JSON
  }
});

// Add a new product (with image upload)
router.post("/", upload.single("image"), async (req, res) => {
  console.log("POST /api/products called"); // Log that the POST route is called
  try {

    const { name, price } = req.body;
    const image = req.file ? req.file.filename : null;

    console.log("Name:", name, "Price:", price, "Image:", image); // Log individual fields

    const newProduct = new Product({
      name,
      price,
      image: image,
    });

    try {
      const product = await newProduct.save();
      res.json(product);
    } catch (validationErr) {
      console.error("MongoDB Validation Error:", validationErr);
      res
        .status(400)
        .json({ message: "Validation Error", error: validationErr.message }); // 400 Bad Request
      return;
    }
  } catch (err) {
    console.error("Error saving product:", err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

// Delete a product
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Delete the image file, if it exists
    if (product.image) {
      const imagePath = path.join(__dirname, "../uploads", product.image);
      fs.unlink(imagePath, (err) => {
        if (err) {
          console.error("Error deleting image:", err);
          // Don't block the deletion of the product if image deletion fails
        }
      });
    }

    await Product.deleteOne({ _id: req.params.id });

    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

module.exports = router;
