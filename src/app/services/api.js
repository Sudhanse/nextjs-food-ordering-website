import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

// Get all foods
export const getFoods = () =>
  API.get("/foods");

// Get single food
export const getFood = (id) =>
  API.get(`/foods/${id}`);

// Add food
export const addFood = (food) =>
  API.post("/foods", food);

// Update food
export const updateFood = (id, food) =>
  API.put(`/foods/${id}`, food);

// Delete food
export const deleteFood = (id) =>
  API.delete(`/foods/${id}`);

// Place order
export const placeOrder = (order) =>
  API.post("/orders", order);

// Get orders
export const getOrders = () =>
  API.get("/orders");
