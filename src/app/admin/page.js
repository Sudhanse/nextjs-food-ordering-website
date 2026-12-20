"use client";

import { useEffect, useState } from "react";

import {
  getFoods,
  addFood,
  updateFood,
  deleteFood,
  getOrders,
  updateOrder,
} from "../services/api";

export default function AdminPage() {

  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
    rating: "4.5",
  });

  // LOAD DATA

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [foodData, orderData] = await Promise.all([
        getFoods(),
        getOrders(),
      ]);

      setFoods(foodData);
      setOrders(orderData);

    } catch (err) {
      setError("Unable to load data. Check JSON Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // INPUT CHANGE

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ADD / UPDATE FOOD

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const foodData = {
        ...form,
        price: Number(form.price),
        rating: Number(form.rating),
      };

      if (editingId !== null) {

        await updateFood(editingId, foodData);

        alert("Food updated successfully!");

      } else {

        await addFood({
          ...foodData,
          id: String(Date.now()),
        });

        alert("Food added successfully!");

      }

      setForm({
        name: "",
        category: "",
        price: "",
        description: "",
        image: "",
        rating: "4.5",
      });

      setEditingId(null);

      await loadData();

    } catch (err) {
      alert("Unable to save food item.");
    }
  };

  // EDIT FOOD

  const handleEdit = (food) => {

    setEditingId(food.id);

    setForm({
      name: food.name,
      category: food.category,
      price: String(food.price),
      description: food.description || "",
      image: food.image || "",
      rating: String(food.rating || 4.5),
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE FOOD

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food?"
    );

    if (!confirmDelete) return;

    try {
      await deleteFood(id);

      await loadData();

      alert("Food deleted successfully!");

    } catch (err) {
      alert("Unable to delete food.");
    }
  };

  // CANCEL EDIT

  const cancelEdit = () => {

    setEditingId(null);

    setForm({
      name: "",
      category: "",
      price: "",
      description: "",
      image: "",
      rating: "4.5",
    });
  };

  // UPDATE ORDER STATUS

  const handleStatusChange = async (id, status) => {

    try {
      await updateOrder(id, { status });

      await loadData();

    } catch (err) {
      alert("Unable to update order status.");
    }
  };

  if (loading) {
    return <h2 className="admin-loading">Loading Dashboard...</h2>;
  }

  return (

    <main className="admin-container">

      <h1>Admin Dashboard</h1>

      <p>Manage your food ordering website.</p>

      {error && <p className="admin-error">{error}</p>}

      {/* DASHBOARD CARDS */}

      <div className="admin-stats">

        <div className="stat-card">
          <h3>Total Foods</h3>
          <h2>{foods.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Orders</h3>
          <h2>
            {orders.filter(
              (order) => order.status === "Pending"
            ).length}
          </h2>
        </div>

      </div>

      {/* FOOD FORM */}

      <section className="admin-section">

        <h2>
          {editingId !== null
            ? "Edit Food"
            : "Add New Food"}
        </h2>

        <form
          className="admin-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Food Name"
            value={form.name}
            onChange={handleChange}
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
            type="number"
            name="price"
            placeholder="Price"
            min="1"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="rating"
            placeholder="Rating"
            min="0"
            max="5"
            step="0.1"
            value={form.rating}
            onChange={handleChange}
          />

          <input
            type="url"
            name="image"
            placeholder="Food Image URL"
            value={form.image}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Food Description"
            value={form.description}
            onChange={handleChange}
          />

          <button type="submit">
            {editingId !== null
              ? "Update Food"
              : "Add Food"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-btn"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}

        </form>

      </section>

      {/* FOOD TABLE */}

      <section className="admin-section">

        <h2>Manage Food Items</h2>

        <div className="table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {foods.map((food) => (

                <tr key={food.id}>

                  <td>
                    <img
                      src={food.image}
                      alt={food.name}
                      width="65"
                    />
                  </td>

                  <td>{food.name}</td>

                  <td>{food.category}</td>

                  <td>₹{food.price}</td>

                  <td>

                    <button
                      onClick={() => handleEdit(food)}
                      className="edit-btn"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(food.id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

              {foods.length === 0 && (
                <tr>
                  <td colSpan="5">No food items found.</td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

      {/* ORDER MANAGEMENT */}

      <section className="admin-section">

        <h2>Customer Orders</h2>

        <div className="table-wrapper">

          <table className="admin-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>

              {orders.map((order) => (

                <tr key={order.id}>

                  <td>{order.id}</td>

                  <td>{order.name}</td>

                  <td>₹{order.total}</td>

                  <td>{order.status || "Pending"}</td>

                  <td>

                    <select
                      value={order.status || "Pending"}
                      onChange={(e) =>
                        handleStatusChange(
                          order.id,
                          e.target.value
                        )
                      }
                    >

                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Preparing">
                        Preparing
                      </option>

                      <option value="Out for Delivery">
                        Out for Delivery
                      </option>

                      <option value="Delivered">
                        Delivered
                      </option>

                      <option value="Cancelled">
                        Cancelled
                      </option>

                    </select>

                  </td>

                </tr>

              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan="5">
                    No customer orders available.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </main>
  );
}