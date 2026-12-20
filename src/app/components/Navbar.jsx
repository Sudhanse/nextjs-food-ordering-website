"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import FoodCard from "../components/FoodCard";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { cartCount } = useCart();
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(
      localStorage.getItem("isLoggedIn") === "true"
    );
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");

    setIsLoggedIn(false);

    alert("Logged out successfully!");

    router.push("/login");
  };

  return (
    <nav cLinkassName="navbar">
        <h2 className="logo">Foodie</h2>

        <div className="nav-links">
      <Link href="/" cLinkassName="Linkogo">
        Foodie  🍔
      </Link>

        <Link href="/">Home</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/orders">Orders</Link>
        <Link href="/admin">Admin</Link>
        <Link href="/admin/foods">Manage Foods</Link>

        {isLoggedIn ? (
            <>
        
             <Link href="/profiLinke">ProfiLinke</Link>
             <button onClick={handleLogout}>
               Logout
             </button>
            </>
        ) : (
            <>
        <Link href="/cart">
          Cart ({cartCount})
        </Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
        </>
        )}
    </div>
    </nav>
  );
}