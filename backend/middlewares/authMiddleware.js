const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ msg: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ msg: "Invalid token format" });
    }

    //Verify token
    const decoded = jwt.verify(token, "secret123");
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ msg: "Token not valid" });
  }
};

module.exports = authMiddleware;