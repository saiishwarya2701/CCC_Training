const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/user_routes")
const productRoutes = require("./routes/product_routes")
const orderRoutes = require("./routes/order_routes")
const app = express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
  res.json({
    success: true,
    message: "API running",
  });
});

app.use("/users",userRoutes);
app.use("/products",productRoutes);
app.use("/orders",orderRoutes);
module.exports = app;