"use client";

import { useCart } from "./context/CartContext";

const foods = [
  {
    id: 1,
    name: "Chicken Burger",
    category: "Burger",
    price: 149,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    rating: "4.8"
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500",
    rating: "4.7"
  },
  {
    id: 3,
    name: "French Fries",
    category: "Snacks",
    price: 99,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
    rating: "4.5"
  },
  {
    id: 4,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 199,
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500",
    rating: "4.9"
  }
];

export default function Home() {
  const { addToCart } = useCart();

  return (
    <main className="home">

      <section className="hero">
        <div>
          <p className="tagline">WELCOME TO FOODIE</p>

          <h1>
            Delicious Food,
            <br />
            Delivered To You!
          </h1>

          <p>
            Enjoy your favourite meals at your
            doorstep. Fresh, tasty and affordable.
          </p>

          <a href="/menu" className="hero-btn">
            Explore Menu
          </a>
        </div>

        <div className="hero-emoji">🍔</div>
      </section>

      <section className="food-section">

        <h2>Popular Foods</h2>
        <p>Explore our delicious food collection.</p>

        <div className="food-grid">

          {foods.map((food) => (
            <div className="food-card" key={food.id}>

              <img
                src={food.image}
                alt={food.name}
              />

              <div className="food-info">

                <span className="rating">
                  ⭐ {food.rating}
                </span>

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
          ))}

        </div>
      </section>

    </main>
  );
}
