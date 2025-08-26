
    const mongoose = require('mongoose');

    const ProductSchema = new mongoose.Schema({
      name: { type: String, required: true },
      price: { type: Number, required: true },
      image: { type: String }, // Store the path to the image
    });

    module.exports = mongoose.model('Product', ProductSchema);
