"use client";

import { useEffect, useState } from "react";

import {
  getFoods,
  addFood,
  updateFood,
  deleteFood,
} from "../../services/api";

export default function AdminFoodsPage() {
  const [foods, setFoods] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);

  // READ FOOD
  const fetchFoods = async () => {
    try {
      const data = await getFoods();
      setFoods(data);
    } catch (error) {
      console.error("Error fetching foods:", error);
      alert("Unable to load foods.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // CREATE AND UPDATE FOOD
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.category.trim()) {
      alert("Please enter food name and category.");
      return;
    }

    if (Number(form.price) <= 0) {
      alert("Please enter a valid price.");
      return;
    }

    const foodData = {
      ...form,
      price: Number(form.price),
    };

    try {
      if (editId !== null) {
        await updateFood(editId, foodData);
        alert("Food updated successfully!");
      } else {
        await addFood(foodData);
        alert("Food added successfully!");
      }

      setForm({
        name: "",
        price: "",
        category: "",
        image: "",
      });

      setEditId(null);
      fetchFoods();
    } catch (error) {
      console.error(error);
      alert("Unable to save food.");
    }
  };

  // EDIT FOOD
  const handleEdit = (food) => {
    setForm({
      name: food.name,
      price: food.price,
      category: food.category,
      image: food.image || "",
    });

    setEditId(food.id);
  };

  // DELETE FOOD
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food?"
    );

    if (!confirmDelete) return;

    try {
      await deleteFood(id);

      setFoods((previousFoods) =>
        previousFoods.filter((food) => food.id !== id)
      );

      alert("Food deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Unable to delete food.");
    }
  };

  if (loading) return <h2>Loading foods...</h2>;

  return (
    <div className="food-admin-container">
      <h1>Food Management</h1>

      {/* FOOD FORM */}
      <form onSubmit={handleSubmit} className="food-form">
        <h2>{editId !== null ? "Edit Food" : "Add New Food"}</h2>

        <input
          type="text"
          name="name"
          placeholder="Food Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Food Price"
          value={form.price}
          onChange={handleChange}
          min="1"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL (optional)"
          value={form.image}
          onChange={handleChange}
        />

        <button type="submit">
          {editId !== null ? "Update Food" : "Add Food"}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({
                name: "",
                price: "",
                category: "",
                image: "",
              });
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* FOOD LIST */}
      <h2>Available Foods ({foods.length})</h2>

      <div className="admin-food-list">
        {foods.length === 0 ? (
          <p>No food items available.</p>
        ) : (
          foods.map((food) => (
            <div className="admin-food-card" key={food.id}>
              {food.image && (
                <img src={food.image} alt={food.name} />
              )}

              <h3>{food.name}</h3>
              <p>Category: {food.category}</p>
              <p>Price: ₹{food.price}</p>

              <button onClick={() => handleEdit(food)}>
                Edit
              </button>

              <button onClick={() => handleDelete(food.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}