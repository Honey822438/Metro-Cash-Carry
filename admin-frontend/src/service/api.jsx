import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const api = axios.create({
  baseURL: API_URL,
});

// Add token to headers for every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

export const signup = (data) => api.post("/signup", data);
export const login = (data) => api.post("/login", data);
export const getProducts = (all = false) => api.get(`/products${all ? "?all=true" : ""}`);
export const addProduct = (data) => api.post("/product", data);
export const updateProduct = (id, data) => api.put(`/product/${id}`, data);
export const deleteProduct = (id) => api.delete(`/product/${id}`);
export const getCart = () => api.get("/cart");
export const addToCart = (productId, quantity = 1) => api.post("/cart", { productId, quantity });
export const updateCartItem = (cartItemId, quantity) => api.put("/cart", { cartItemId, quantity });
export const removeFromCart = (cartItemId) => api.delete(`/cart/${cartItemId}`);
export const placeOrder = (orderData) => api.post("/order", orderData);
export const getOrders = () => api.get("/orders");
export const getAllOrders = () => api.get("/admin/orders");

export default api;
