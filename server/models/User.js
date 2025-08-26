const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  login: { type: String, required: true },
  password: { type:  String, required: true },
  role: { type: String, required: true },
  image: { type: String }, 
});

module.exports = mongoose.model("User", UserSchema);
