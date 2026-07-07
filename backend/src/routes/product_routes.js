const express = require("express");
const router = express.Router();

const {createProduct,getProduct,getProductById,updateProductById,deleteProductById} = require("../controllers/product_controller")
router.post("/",createProduct);
router.get("/",getProduct);
router.get("/:id",getProductById);
router.put("/:id",updateProductById);
router.delete("/:id",deleteProductById);

module.exports = router;