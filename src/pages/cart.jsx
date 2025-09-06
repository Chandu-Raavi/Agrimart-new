import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Fetch cart items on load
  useEffect(() => {
    const fetchCart = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;

      try {
        const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
        setCartItems(res.data);
      } catch (err) {
        console.error("❌ Error fetching cart:", err);
      }
    };
    fetchCart();
  }, []);

  // Update quantity
  const updateQuantity = async (cartItemId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await axios.put("http://localhost:5000/api/cart/update", {
        cartItemId,
        quantity: newQuantity,
      });

      setCartItems((prev) =>
        prev.map((item) =>
          item.cart_id === cartItemId ? { ...item, quantity: newQuantity } : item
        )
      );
    } catch (err) {
      console.error("❌ Error updating quantity:", err);
    }
  };

  // Remove item
  const removeFromCart = async (cartItemId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/remove/${cartItemId}`);
      setCartItems((prev) => prev.filter((item) => item.cart_id !== cartItemId));
    } catch (err) {
      console.error("❌ Error removing item:", err);
    }
  };

  // Total price
  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // Proceed to checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) return alert("Your cart is empty!");
    navigate("/checkout", { state: { cartItems, totalPrice } });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-6 text-center">Your Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart items */}
          <div className="flex-1 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.cart_id}
                className="flex items-center justify-between bg-green-50 p-4 rounded-lg shadow hover:shadow-lg transition"
              >
                <img
                  src={item.image_url}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1 ml-4">
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-gray-600">₹{item.price} per kg</p>
                  <div className="flex items-center mt-2 space-x-2">
                    <button
                      className={`px-2 py-1 rounded ${
                        item.quantity === 1
                          ? "bg-gray-100 cursor-not-allowed"
                          : "bg-gray-200 hover:bg-gray-300"
                      }`}
                      onClick={() =>
                        updateQuantity(item.cart_id, item.quantity - 1)
                      }
                      disabled={item.quantity === 1}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                      onClick={() =>
                        updateQuantity(item.cart_id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-700">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                  <button
                    className="text-red-600 mt-2 hover:text-red-800"
                    onClick={() => removeFromCart(item.cart_id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary / Checkout */}
          <div className="w-full lg:w-1/3 bg-green-100 p-6 rounded-xl shadow-md h-max">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="flex justify-between mb-2">
              <span>Items:</span>
              <span>{cartItems.length}</span>
            </div>
            <div className="flex justify-between font-bold text-lg mb-4">
              <span>Total:</span>
              <span>₹{totalPrice.toFixed(2)}</span>
            </div>
            <button
              className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
