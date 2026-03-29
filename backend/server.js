import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { signup, login } from "./src/authUser.js";
import { addProduct, getProducts, updateProduct, deleteProduct } from "./src/product.js";
import { addToCart, getCart, updateCartItem, removeFromCart } from "./src/cart.js";
import { placeOrder, getOrders, getAllOrders } from "./src/order.js";
import { authMiddleware, adminMiddleware } from "./src/middleware.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// AUTH
app.post("/signup", signup);
app.post("/login", login);

// PRODUCTS
app.get("/products", getProducts);
app.post("/product", authMiddleware, adminMiddleware, addProduct);
app.put("/product/:id", authMiddleware, adminMiddleware, updateProduct);
app.delete("/product/:id", authMiddleware, adminMiddleware, deleteProduct);

// CART
app.post("/cart", authMiddleware, addToCart);
app.get("/cart", authMiddleware, getCart);
app.put("/cart", authMiddleware, updateCartItem);
app.delete("/cart/:cartItemId", authMiddleware, removeFromCart);

// ORDER
app.post("/order", authMiddleware, placeOrder);
app.get("/orders", authMiddleware, getOrders);
app.get("/admin/orders", authMiddleware, adminMiddleware, getAllOrders);

const server = app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error("Error: Port 5000 is already in use. Please stop the Docker backend container or any other process using this port.");
  } else {
    console.error("Server error:", err);
  }
  process.exit(1);
});

// Global error handlers to prevent silent termination
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
});