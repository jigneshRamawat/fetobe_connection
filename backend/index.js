import express from "express";
import mongoose from "mongoose";
import { connectDb } from "./config/db.js";
import "dotenv/config";
import cors from  "cors";


const PORT = process.env.PORT || 8000;

const app = express();
app.use(express.json());
app.use(cors());

await connectDb();
const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  DiscountedPrice: {
    type: Number,
    required: true,
  },
});

const Product = mongoose.model("Product", ProductSchema);

app.post("/product/add", async (req, res) => {
  try {
    const product = req.body;

    const newproduct = new Product(product);
    await newproduct.save();

    res.json({
      success: true,
      message: "Product added successfully",
      product: newproduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error adding product",
      error: error.message,
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

app.put("/product/update/:id", async (req, res) => {
  const { id } = req.params;
  const regex = /^[0-9A-Za-z]+$/;
  if (!regex.test(id)) {
    res.status(400).json({ message: "ID has to be a string or number" });
  }
  const updatedProduct = await Product.findByIdAndUpdate(id, req.body);
  if (!updatedProduct) {
    res.status(404).json({ message: "Product not found" });
  } else {
        res.status(200).json({
         success: true,
         message: "Product updated successfully",
         product: updatedProduct
      })
    }
});

app.delete("/product/delete/:id", async(req,res)=>{

    try{
           const {id} = req.params;
    const regex = /^[0-9A-Za-z]+$/;
    if (!regex.test(id)) {
      res.status(400).json({ message: "ID has to be a string or number" });
    }
    const deletedProduct = await Product.findByIdAndDelete(id, req.body); 
   if(!deletedProduct){
    res.status(404).json({message:"Product not found"})
   }
   else{
    res.status(200).json({message:"Product deleted successfully"})
    console.log("deleted")
   }

    }catch(error){
        res.json({message:error.message})
    }

})




app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
