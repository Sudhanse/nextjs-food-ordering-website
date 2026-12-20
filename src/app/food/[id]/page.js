"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import { getFoods } from "../../services/api";
import { useCart } from "../../context/CartContext";

export default function FoodDetailsPage() {
  const params = useParams();
  const { addToCart } = useCart();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const foods = await getFoods();

        const selectedFood = foods.find(
          (item) => String(item.id) === String(params.id)
        );

        if (!selectedFood) {
          setError("Food item not found.");
        } else {
          setFood(selectedFood);
        }
      } catch (err) {
        console.error(err);
        setError("Unable to load food details.");
      } finally {
        setLoading(false);
      }
    };

    fetchFood();
  }, [params.id]);

  if (loading) return <h2>Loading food details...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="food-details-container">
      <div className="food-details-card">
        {food.image && (
          <img src={food.image} alt={food.name} />
        )}

        <div className="food-details-info">
          <h1>{food.name}</h1>

          <p>Category: {food.category}</p>

          <h2>₹{food.price}</h2>

          <button onClick={() => addToCart(food)}>
            Add to Cart
          </button>

          <Link href="/menu">
            Back to Menu
          </Link>
        </div>
      </div>
    </div>
  );
}