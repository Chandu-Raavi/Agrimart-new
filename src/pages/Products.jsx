import { useState, useEffect } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/products"); // ✅ Corrected path
        setProducts(res.data); // ✅ now products will be set correctly
      } catch (err) {
        console.error("❌ Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (product) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("⚠️ Please login first to add items to cart!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/cart/add", {
        userId: user.id,
        productId: product.id,
        quantity: 1,
      });

      alert(`✅ ${product.name} added to cart!`);
      window.dispatchEvent(new Event("cartChanged"));
    } catch (err) {
      console.error("❌ Error adding to cart:", err);
      alert("Failed to add product to cart");
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Available Products 🛒
      </h2>

      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-green-600"
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="p-4 bg-green-50 rounded-xl shadow-md hover:shadow-2xl transition"
            >
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h4 className="text-xl font-semibold text-gray-800">
                {product.name}
              </h4>
              <p className="text-gray-600">{product.category}</p>
              <p className="text-green-700 font-bold">₹{product.price}</p>
              <button
                onClick={() => handleAddToCart(product)}
                className="mt-3 w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-600 col-span-full text-center">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}
