// Manage Routes/Paths to Product Controller

// 1. Import Express
import express from "express";
import ProductController from "./product.controller.js";
import upload from "../../middlewares/fileUpload.middleware.js";

// 2. Initialize Express Router
const productRouter = express.Router();

const productController = new ProductController();

//All paths to the controller methods
productRouter.get("/", productController.getAllProduct);

productRouter.post(
   "/",
   upload.single("imageUrl"),
   productController.addProduct,
);

//http://localhost:3200/api/products/filter?minPrice=10&maxPrice=20&category=Category2
productRouter.get("/filtered", productController.filterProducts)

productRouter.get("/:id", productController.getOneProduct);

export default productRouter;
