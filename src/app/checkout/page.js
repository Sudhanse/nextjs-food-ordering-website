"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../services/api";

export default function CheckoutPage() {
  const { cart, total, setCart } = useCart();
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const newOrderId = "FOOD" + Date.now();

    setOrderId(newOrderId);
    setOrderPlaced(true);

    // Clear cart after demo order
    setCart([]);
  };

  if (orderPlaced) {
    return (
      <div className="success-container">
        <div className="success-card">
          <h1>🎉 Order Placed Successfully!</h1>

          <p>Thank you, {formData.name}!</p>

          <h3>Order ID: {orderId}</h3>

          <p>Your order has been received.</p>

          <p>Payment: {formData.payment}</p>

          <Link href="/" className="home-btn">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty!</h2>

        <Link href="/menu" className="home-btn">
          Explore Menu
        </Link>
      </div>
    );
  }

  return (
    <main className="checkout-container">

      <h1>Checkout</h1>

      <div className="checkout-grid">

        {/* Customer Details */}

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >

          <h2>Delivery Information</h2>

          <label>Customer Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>

          <input
            type="tel"
            name="phone"
            placeholder="Enter mobile number"
            pattern="[0-9]{10}"
            maxLength="10"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label>Delivery Address</label>

          <textarea
            name="address"
            placeholder="Enter your delivery address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <h2>Payment Method</h2>

          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
          >
            <option>Cash on Delivery</option>
            <option>UPI (Demo Only)</option>
          </select>

          <button type="submit" className="place-order-btn">
            Place Order
          </button>

        </form>

        {/* Order Summary */}

        <div className="checkout-summary">

          <h2>Order Summary</h2>

          {cart.map((item) => (

            <div className="summary-item" key={item.id}>

              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>

            </div>

          ))}

          <hr />

          <h3>Total: ₹{total}</h3>

          <p>Delivery: Free</p>

        </div>

      </div>

    </main>
  );
}