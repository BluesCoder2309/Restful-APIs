// Manage Routes/Paths to Product Controller

// 1. Import Express
import express from "express";
import ProductController from "./product.controller.js";

// 2. Initialize Express Router
const productRouter = express.Router();

const productController = new ProductController();

//All paths to the controller methods
productRouter.get("/", productController.getAllProduct);
productRouter.post("/", productController.addProduct);

export default productRouter;
