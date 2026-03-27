const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
  metaTitle: String,
  name: { type: String, required: true },
  slug: String,
  price: Number,
  discountedPrice: Number,
  images: [String],
  description: String,
},
{timestamps:true}
);

module.exports = mongoose.model("Product", productSchema);

