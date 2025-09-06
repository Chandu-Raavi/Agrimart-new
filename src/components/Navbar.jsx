import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Navbar() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  const checkAuth = () => {
    const admin = JSON.parse(localStorage.getItem("admin"));
    const user = JSON.parse(localStorage.getItem("user"));

    if (admin) setCurrentUser({ ...admin, role: "admin" });
    else if (user) setCurrentUser({ ...user, role: "user" });
    else setCurrentUser(null);
  };

  const fetchCartCount = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      setCartCount(0);
      return;
    }
    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${user.id}`);
      setCartCount(res.data.length);
    } catch (err) {
      console.error("❌ Error fetching cart count:", err);
    }
  };

  useEffect(() => {
    checkAuth();
    fetchCartCount();

    const handleAuthChange = () => {
      checkAuth();
      fetchCartCount();
    };
    const handleCartChange = () => fetchCartCount();

    window.addEventListener("authChanged", handleAuthChange);
    window.addEventListener("cartChanged", handleCartChange);

    return () => {
      window.removeEventListener("authChanged", handleAuthChange);
      window.removeEventListener("cartChanged", handleCartChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("user");
    setCurrentUser(null);
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold text-green-600 cursor-pointer"
        >
          AgriMart
        </h1>

        {/* Middle navigation links (Admin links) */}
        <div className="flex items-center gap-6">
          {currentUser?.role === "admin" && (
            <>
              <Link
                to="/admin/dashboard"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                Dashboard
              </Link>
              <Link
                to="/admin/add-product"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                Add Product
              </Link>
              <Link
                to="/admin/manage-products"
                className="text-gray-700 hover:text-green-600 font-medium"
              >
                Manage Products
              </Link>
            </>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Products link as text just left of Cart */}
          {currentUser?.role === "user" && (
            <Link
              to="/products"
              className="text-gray-700 hover:text-green-600 font-medium"
            >
              Products
            </Link>
          )}

          {currentUser?.role === "user" && (
            <button
              onClick={() => navigate("/cart")}
              className="relative px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Cart
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {currentUser ? (
            <>
              <span className="text-gray-700">
                Hello,{" "}
                <span className="font-semibold">
                  {currentUser.name || currentUser.email}
                </span>
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
