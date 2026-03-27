const dotenv = require("dotenv")
dotenv.config();
const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const productRoutes = require("./routers/productRoutes");
const authRoutes = require("./routers/authRoutes");

const app = express()


// Middleware
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
  })
);
app.use(helmet());

//Routes 
app.use("/api", productRoutes);
app.use("/auth", authRoutes);

//test route
app.get("/", (req,res)=>{
  res.send("app is running...")
})

module.exports = app;
