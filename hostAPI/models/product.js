// creating instance
const mongoose = require("mongoose");

// schema:- document

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: [true, "price must be provided"],
  },
  featured: {
    type: Boolean,
    default: true,
  },
  rating: {
    type: Number,
    default: 4.9,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  company: {
    type: String,
    enum: {
      values: ["apple", "samsung", "dell", "mi"],
      message: `{VALUE} is not supported`,
    },
  },
});

// ADDING INTO THE COLLECTION

// model is method or we can say that constructor
// first data write in singular after implementation it can easily convert nto plural like Product
module.exports = mongoose.model("Product", productSchema);
