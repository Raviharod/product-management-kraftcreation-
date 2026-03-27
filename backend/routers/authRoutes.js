const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const validateMiddleware = require("../middlewares/validateMiddleware");
const { body } = require("express-validator");

router.post(
  "/register",
  [
    body("username").notEmpty().withMessage("Username required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be 6+ chars"),
  ],
  validateMiddleware,
  authController.register
);

router.post("/login", [
  body("username").notEmpty().withMessage("Username required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be 6+ chars"),
],
validateMiddleware,
authController.login)

module.exports = router;