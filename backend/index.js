import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import upload from "./middlwere/multer.js";
import authRoutes from "./routes/authRoutes.js";

import { connectDb } from "./config/db.js";
import { Category } from "./schema.js";
import { Product } from "./Schemamain.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 8000;

await connectDb();

// Helper: wraps multer in a promise so errors are catchable
const multerUpload = (req, res) =>
  new Promise((resolve, reject) => {
    upload.single("image")(req, res, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });

// ================= AUTH ROUTES =================
app.use("/api/auth", authRoutes);



// ================= CATEGORY =================

// ADD CATEGORY
app.post("/category/add", async (req, res) => {
  try {

    const category = new Category(req.body);

    await category.save();

    res.status(201).json({
      success: true,
      category,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});


// GET CATEGORY
app.get("/category/get", async (req, res) => {
  try {

    const categories = await Category.find();

    res.json({
      success: true,
      categories,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});




// ================= PRODUCT =================


// ADD PRODUCT
app.post("/product/add", async (req, res) => {
  try {

    // Run multer upload first — catches Cloudinary errors as JSON
    await multerUpload(req, res);

    const {
      name,
      price,
      DiscountedPrice,
      description,
      category,
    } = req.body;

    // IMAGE CHECK
    if (!req.file) {
      return res.status(400).json({
        message: "Image is required",
      });
    }

    const product = new Product({
      name,
      price,
      DiscountedPrice,
      description,
      category,
      image: req.file.path,
    });

    await product.save();

    res.status(201).json({
      success: true,
      product,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message || "Add product failed",
    });
  }
});




// GET PRODUCTS
app.get("/products", async (req, res) => {
  try {

    const products = await Product.find()
      .populate("category", "name slug");

    res.json({
      success: true,
      products,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});




// UPDATE PRODUCT
app.put("/product/update/:id", async (req, res) => {
  try {

    // Run multer upload first — catches Cloudinary errors as JSON
    await multerUpload(req, res);

    console.log("BODY => ", req.body);
    console.log("FILE => ", req.file);

    const { id } = req.params;

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    product.name = req.body.name;
    product.price = req.body.price;
    product.DiscountedPrice = req.body.DiscountedPrice;
    product.description = req.body.description;
    product.category = req.body.category;

    // IMAGE UPDATE
    if (req.file) {
      product.image = req.file.path;
    }

    await product.save();

    res.json({
      success: true,
      product,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message || "Update product failed",
    });
  }
});

// DELETE PRODUCT
app.delete("/product/delete/:id", async (req, res) => {

  try {

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid ID",
      });
    }

    const deleted =
      await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      success: true,
      message: "Product deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
});



// Global error handler — always returns JSON, never HTML
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({
    message: err.message || "Internal Server Error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});