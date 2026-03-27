const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const auth = require("../middlewares/authMiddleware");

const { body } = require("express-validator");
const validateMiddleware = require("../middlewares/validateMiddleware")

const productValidation = [
  body("metaTitle")
    .notEmpty()
    .withMessage("Meta title is required")
    .isLength({ max: 60 })
    .withMessage("Meta title max 60 chars"),

  body("name")
    .notEmpty()
    .withMessage("Product name is required"),

  body("slug")
    .notEmpty()
    .withMessage("Slug is required")
    .matches(/^[a-z0-9-]+$/)
    .withMessage("Slug must be URL friendly"),

  body("price")
    .notEmpty()
    .withMessage("Price required")
    .isNumeric()
    .withMessage("Price must be a number"),

  body("discountedPrice")
    .optional()
    .isNumeric()
    .withMessage("Discount price must be number"),

  body("images")
    .isArray({ min: 1 })
    .withMessage("At least one image required"),

  body("description")
    .notEmpty()
    .withMessage("Description required"),
];

router.post("/addProduct",auth,productValidation,validateMiddleware, productController.createProduct);
router.get("/products", productController.getProducts);
router.get("/product/:id", productController.getProductById)
router.delete("/product/:id", auth, productController.deleteProduct);
router.put("/product/:id", auth,productValidation,validateMiddleware, productController.updateProduct)


module.exports = router;