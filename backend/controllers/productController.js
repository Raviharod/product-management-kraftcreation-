const Product = require("../models/Product");

//create
exports.createProduct = async (req,res)=>{
  console.log("reached to product controllers")
  const product = await Product.create(req.body);
  res.status(201).json(product);
}

exports.getProducts = async (req,res)=>{
  const products = await Product.find();
  // console.log(products)
  res.status(200).json({products})
}

exports.getProductById = async (req,res)=>{
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }
    res.json(product);
  } catch {
    res.status(500).json({ msg: "Invalid ID" });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json({ msg: "Product deleted successfully" });
  } catch {
    res.status(500).json({ msg: "Delete failed" });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Product.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "Product not found" });
    }

    res.json(updated);
  } catch {
    res.status(500).json({ msg: "Update failed" });
  }
};


