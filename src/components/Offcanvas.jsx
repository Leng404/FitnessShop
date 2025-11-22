import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";

export default function FetchAPI() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    axios
      .get("https://leng404.github.io/fitness-gym-api/data.json")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load API");
        setLoading(false);
      });
  }, []);

  // Add product to cart
  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  // Total calculation
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  if (loading) return <p className="text-center text-xl mt-10">Loading...</p>;
  if (error) return <p className="text-center text-xl text-red-600 mt-10">{error}</p>;

  return (
    <div className="p-6">
      <Navbar />

      <h1 className="text-3xl font-bold mt-6">API Products</h1>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {products.map((i) => (
          <div key={i.id} className="shadow-lg rounded-lg p-4 flex flex-col">
            <img
              src={i.image}
              alt={i.name}
              loading="lazy"
              className="w-full h-60 object-cover rounded-md"
            />
            <h2 className="text-xl font-semibold mt-3">{i.name}</h2>
            <p className="text-gray-600">
              {i.description ? i.description.slice(0, 30) + "..." : ""}
            </p>
            <p className="text-red-600 font-bold mt-2">${Number(i.price).toFixed(2)}</p>
            <button
              onClick={() => addToCart(i)}
              className="mt-auto py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Offcanvas Cart */}
      {cartOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-40 z-40"
            onClick={() => setCartOpen(false)}
          ></div>

          <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 p-5 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center border-b pb-3">
                <h2 className="text-xl font-semibold">Your Cart</h2>
                <button
                  onClick={() => setCartOpen(false)}
                  className="text-xl font-bold"
                >
                  ×
                </button>
              </div>

              <div className="mt-4 h-[70%] overflow-y-auto space-y-4">
                {cart.length === 0 && <p>Your cart is empty.</p>}

                {cart.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 border p-2 rounded-md"
                  >
                    <img
                      src={item.image}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-red-600 font-semibold">
                        ${Number(item.price).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total + Checkout */}
            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total:</span>
                <span className="text-red-600">${total.toFixed(2)}</span>
              </div>
              <button className="w-full mt-4 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}

      {/* Open Cart Button */}
      <button
        onClick={() => setCartOpen(true)}
        className="fixed bottom-5 right-5 bg-blue-600 text-white p-4 rounded-full shadow-lg"
      >
        Open Cart ({cart.length})
      </button>
    </div>
  );
}
