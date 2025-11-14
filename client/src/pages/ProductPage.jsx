import React, { useState, useEffect } from "react";

function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // start as true for auto-fetch
  const [error, setError] = useState("");

  async function getAllProducts() {
    setError("");
    try {
      const response = await fetch("http://localhost:8142/get-all-products", {
        method: "GET",
        headers: {
          authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });

      if (!response.ok) throw new Error("Failed to fetch products");

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // Auto-fetch on component mount
  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Welcome to Product Page</h1>

      {loading && <p className="text-gray-600 mb-4">Loading products...</p>}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.length > 0
          ? products.map((product) => (
              <div
                key={product.id}
                className="border p-4 rounded-lg shadow hover:shadow-lg transition"
              >
                <h2 className="font-semibold text-lg">{product.name}</h2>
                <p className="text-gray-600">{product.description}</p>
                <p className="font-bold mt-2">${product.price}</p>
              </div>
            ))
          : !loading && <p className="text-gray-500">No products available.</p>}
      </div>
    </div>
  );
}

export default ProductPage;
