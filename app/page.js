"use client";
import { useState } from "react";

export default function Home() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Shoes", price: 1000 },
    { id: 2, name: "T-Shirt", price: 500 }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">My Store</h1>

      <p>Cart Items: {cart.length}</p>

      <div className="grid grid-cols-2 gap-5 mt-5">
        {products.map((p) => (
          <div key={p.id} className="border p-5">
            <h2>{p.name}</h2>
            <p>₹{p.price}</p>
            <button
              onClick={() => addToCart(p)}
              className="bg-blue-500 text-white px-3 py-1 mt-2"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}