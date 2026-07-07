const Product = require("../model/product_model")

async function createProduct(req,res){
        try{
          const product = await Product.create(req.body);
          res.status(201).json({
          success: true,
          data: product,
          });
        }catch(error){
          res.status(400).json({
            success:false,
            message: error.message,
          });
        }
}
async function getProduct(req,res){
  try{
    const product = await Product.find();
    res.status(200).json({
      success: true,
      data: product,
    });
  }catch(error){
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}
async function getProductById(req,res){
  try{
    const product = await Product.findById(req.params.id);
    if(!product){
      return res.status(404).json({
        success:false,
        message: "User Not Found",
      });
    }
    res.status(200).json({
      success:true,
      data:product,
    });
  }catch(error){
    res.status(400).json({
        success:false,
        message: error.message,
    });
  }
}
async function updateProductById(req,res){
  try{
    const product = await Product.findByIdAndUpdate(req.params.id,req.body,{
      new: true,
      runValidators: true,
    });
    if(!product){
      return res.status(404).json({
        success:false,
        message: "User Not Found",
      });
    }
    res.status(200).json({
      success: true,
      data: product,
    })
  }
   catch(error){
    res.status(400).json({
        success:false,
        message: error.message,
    });
}
}
async function deleteProductById(req,res){
      try{
    const product = await Product.findByIdAndDelete(req.params.id);
    if(!product){
      return res.status(404).json({
        success:false,
        message: "User Not Found",
      });
    }
    res.status(200).json({
      success: true
    })
  }
   catch(error){
    res.status(400).json({
        success:false,
        message: error.message,
    });
}
}

module.exports = {
      createProduct,getProduct,getProductById,updateProductById,deleteProductById
};