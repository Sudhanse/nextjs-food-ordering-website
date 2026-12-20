"use client";

import { useEffect, useState } from "react";
import { getOrders } from "../services/api";
import OrderTracker from "../components/OrderTracker";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [noProfile, setNoProfile] = useState(false);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        // Get customer profile
        const profileData = localStorage.getItem("customerProfile");

        if (!profileData) {
          setNoProfile(true);
          return;
        }

        const profile = JSON.parse(profileData);

        if (!profile.phone) {
          setNoProfile(true);
          return;
        }

        // Get orders from JSON Server
        const data = await getOrders();

        // Filter orders using customer phone
        const myOrders = data.filter(
          (order) =>
            String(order.phone) === String(profile.phone)
        );

        setOrders(myOrders.reverse());

      } catch (err) {
        console.error(err);
        setError("Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyOrders();
  }, []);

  if (loading) return <h2>Loading your orders...</h2>;

  if (error) return <p>{error}</p>;

  if (noProfile) {
    return (
      <div className="orders-container">
        <h2>Please update your profile first.</h2>
        <a href="/profile">Go to Profile</a>
      </div>
    );
  }

  return (
    <div className="orders-container">
      <h1>My Order History</h1>

      {orders.length === 0 ? (
        <p>You have not placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h3>Order #{order.id}</h3>

            <p><strong>Name:</strong> {order.name}</p>
            <p><strong>Phone:</strong> {order.phone}</p>
            <p><strong>Address:</strong> {order.address}</p>
            <p><strong>Payment:</strong> {order.payment}</p>

            <h4>Ordered Foods</h4>

            {order.items?.map((item) => (
              <p key={item.id}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <h3>Total: ₹{order.total}</h3>

            <p>
              <strong>Order Status:</strong>{" "}
              <span className="order-status">
                {order.status || "Pending"}
              </span>
            </p>
          </div>
        ))
      )}
    </div>
  );
}