import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />

      <div className="food-info">
        <h3>{food.name}</h3>

        <p>{food.description}</p>

        <p>⭐ {food.rating}</p>

        <h3>₹{food.price}</h3>

        <Link to={`/food/${food.id}`}>
          View Details
        </Link>

        <button onClick={() => addToCart(food)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;