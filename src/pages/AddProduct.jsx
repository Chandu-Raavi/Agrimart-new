import { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    image_url: "",
    description: "",
  });

  const [error, setError] = useState(""); // ✅ For duplicate error
  const [success, setSuccess] = useState(""); // ✅ Success message

  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    setError(""); // clear error on typing
    setSuccess(""); // clear success on typing
  };

  const handleAddProduct = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/products", newProduct);
      setSuccess(res.data.message);
      setError("");
      setNewProduct({
        name: "",
        category: "",
        price: "",
        stock: "",
        image_url: "",
        description: "",
      });
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data?.message) {
        setError(err.response.data.message); // show server-side message
      } else {
        setError("❌ Error adding product");
      }
      setSuccess("");
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add New Product</h1>
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={newProduct.category}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={newProduct.price}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={handleChange}
            className="border p-2 rounded"
          />
          <input
            type="text"
            name="image_url"
            placeholder="Image URL"
            value={newProduct.image_url}
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={newProduct.description}
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          />
        </div>

        {/* ✅ Error or Success message */}
        {error && (
          <p className="text-red-500 mt-2 font-medium">{error}</p>
        )}
        {success && (
          <p className="text-green-500 mt-2 font-medium">{success}</p>
        )}

        <button
          onClick={handleAddProduct}
          className="mt-4 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
        >
          Add Product
        </button>
      </div>
    </div>
  );
}
