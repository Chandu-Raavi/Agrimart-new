import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState("login"); // "login" or "otp"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [pendingUser, setPendingUser] = useState(null); // hold user until OTP verified

  // ---------------- LOGIN ----------------
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      console.log("Login response:", res.data);

      setMessage(res.data.message);
      const role = res.data.role?.trim();

      if (role === "admin") {
        // ✅ Direct login for admin (no OTP)
        localStorage.setItem("admin", JSON.stringify(res.data.user));

        window.dispatchEvent(new Event("authChanged"));
        navigate("/admin/dashboard");
      } else if (role === "user") {
        // ✅ Normal users go to OTP step
        setPendingUser(res.data.user);
        setStep("otp");
      }
    } catch (err) {
      setMessage(err.response?.data?.error || "Server error");
    }
  };

  // ---------------- VERIFY OTP ----------------
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", {
        email,
        otp,
      });
      setMessage(res.data.message);

      const finalUser = res.data.user || pendingUser;

      localStorage.setItem("user", JSON.stringify(finalUser));

      window.dispatchEvent(new Event("authChanged"));

      // ✅ After OTP verified → go to products
      navigate("/products");
    } catch (err) {
      setMessage(err.response?.data?.error || "Server error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Login
        </h2>

        {message && (
          <p className="text-center text-red-600 mb-4">{message}</p>
        )}

        {/* LOGIN FORM */}
        {step === "login" && (
          <form className="space-y-4" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-green-300"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-green-300"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Login
            </button>
          </form>
        )}

        {/* OTP FORM */}
        {step === "otp" && (
          <form className="space-y-4" onSubmit={handleVerifyOtp}>
            <input
              type="text"
              placeholder="Enter OTP"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-green-300"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <button
              type="submit"
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Verify OTP
            </button>
          </form>
        )}

        {/* SIGNUP LINK (only in login step) */}
        {step !== "otp" && (
          <p className="text-sm text-gray-600 mt-4 text-center">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-green-600 hover:underline">
              Sign up
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
