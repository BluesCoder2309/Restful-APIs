//Import Express
import express from "express";
import bodyParser from "body-parser";
import productRouter from "./src/features/product/product.routes.js";
import userRouter from "./src/features/user/user.routes.js";

// Create Server
const server = express();

server.use(bodyParser.json());

// For requests related to product, redirect to product routes
server.use("/api/products", productRouter);

// For requests related to user signIn & signUp, redirect to user routes
server.use("/api/users", userRouter);

// Default request handler
server.get("/", (req, res) => {
   res.send("Welcome to Ecommerce Server");
});

// Specify port
server.listen(3200, () => {
   console.log("Server is running at 3200");
});
