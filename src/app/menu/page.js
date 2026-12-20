"use client";

import { useState } from "react";
import { useCart } from "../context/CartContext";

const foods = [
  {
    id: 1,
    name: "Chicken Burger",
    category: "Burger",
    price: 149,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500"
  },
  {
    id: 3,
    name: "French Fries",
    category: "Snacks",
    price: 99,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
  },
  {
    id: 4,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 199,
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500"
  },
  {
    id: 5,
    name: "Veg Pizza",
    category: "Pizza",
    price: 199,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
  },
  {
    id: 6,
    name: "Cheese Burger",
    category: "Burger",
    price: 179,
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500"
  }
];

export default function MenuPage() {
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Burger",
    "Pizza",
    "Snacks",
    "Biryani"
  ];

  const filteredFoods = foods.filter((food) => {
    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || food.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="menu-page">

      <h1>Our Food Menu 🍕</h1>

      <p>Choose your favourite food!</p>

      <input
        type="text"
        className="search-box"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="categories">
        {categories.map((item) => (
          <button
            key={item}
            className={
              category === item ? "active-category" : ""
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="food-grid">

        {filteredFoods.length > 0 ? (
          filteredFoods.map((food) => (
            <div className="food-card" key={food.id}>

              <img
                src={food.image}
                alt={food.name}
              />

              <div className="food-info">

                <h3>{food.name}</h3>

                <p>{food.category}</p>

                <div className="food-bottom">

                  <h3>₹{food.price}</h3>

                  <button
                    onClick={() => addToCart(food)}
                  >
                    Add to Cart
                  </button>

                </div>

              </div>
            </div>
          ))
        ) : (
          <p>No food items found.</p>
        )}

      </div>

    </main>
  );
}