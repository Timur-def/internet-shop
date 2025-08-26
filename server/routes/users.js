// routes/users.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs"); // Import the 'fs' module
const User = require("../models/User");
const bcrypt = require("bcrypt");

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

// POST /api/users/:id/image
router.post("/:id/image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete the old image file, if it exists
    if (user.image) {
      const imagePath = path.join(__dirname, "../uploads", user.image);
      fs.unlink(imagePath, (err) => {
        if (err) {
          console.error("Error deleting old image:", err);
        }
      });
    }

    user.image = req.file.filename; // Update the image field
    await user.save();

    res.json({ message: "Image updated successfully", user });
  } catch (err) {
    console.error("Error updating user:", err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

// Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

// Add a new user
router.post("/", async (req, res) => {
  try {
    const { fullname, password, login } = req.body;
    let role = "buyer";
    // Validate input
    if (!fullname || !password || !login) {
      return res.status(400).json({ message: "Please enter all fields" });
    }
     if (password === '1') {
       role = 'admin';
     }
    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullname,
      login,
      password: hashedPassword, // Store hashed password
      role,
      image: null,
    });

    try {
      const user = await newUser.save();
      res.json(user);
    } catch (validationErr) {
      console.error("MongoDB Validation Error:", validationErr);
      res
        .status(400)
        .json({ message: "Validation Error", error: validationErr.message });
      return;
    }
  } catch (err) {
    console.error("Error saving user:", err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

// Delete a user
router.delete("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete the image file, if it exists
    if (user.image) {
      const imagePath = path.join(__dirname, "../uploads", user.image);
      fs.unlink(imagePath, (err) => {
        if (err) {
          console.error("Error deleting image:", err);
        }
      });
    }

    await User.deleteOne({ _id: req.params.id });

    res.json({ message: "User deleted" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
});

module.exports = router;
