const connectDB = require("./config/db");
const app = require("./app");

connectDB();

app.listen(8080, ()=>{
  console.log("server is running on port http://localhost:8080")
})