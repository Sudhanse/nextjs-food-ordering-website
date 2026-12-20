"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const {
    cart,
    setCart,
    removeFromCart,
    total,
  } = useCart();

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <main className="cart-container">

      <h1>Shopping Cart 🛒</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some delicious food to continue.</p>

          <Link href="/menu" className="shop-btn">
            Explore Menu
          </Link>
        </div>
      ) : (

        <div className="cart-content">

          <div className="cart-items">

            {cart.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-details">

                  <h3>{item.name}</h3>

                  <p>Price: ₹{item.price}</p>

                  <div className="quantity-control">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>

                  </div>

                  <p>
                    Subtotal: ₹
                    {item.price * item.quantity}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>
              Total Items:{" "}
              {cart.reduce(
                (sum, item) => sum + item.quantity,
                0
              )}
            </p>

            <h3>Total: ₹{total}</h3>

            <Link href="/checkout" className="checkout-btn">
              Proceed to Checkout
            </Link>

            <Link href="/menu" className="continue-btn">
              Continue Shopping
            </Link>

          </div>

        </div>

      )}

    </main>
  );
}