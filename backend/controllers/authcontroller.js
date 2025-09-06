import { db } from "../config/db.js";
import bcrypt from "bcryptjs";
import { transporter } from "../config/nodemailer.js";
import util from "util";

const query = util.promisify(db.query).bind(db);

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// ---------------- SIGNUP ----------------
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: "All fields are required" });

    const [existing] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (existing.length > 0) return res.status(400).json({ error: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOTP();

    await db.query(
      "INSERT INTO users (name, email, password, otp) VALUES (?, ?, ?, ?)",
      [name, email, hashedPassword, otp]
    );

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP for Agrimart Signup",
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
    });

    res.json({ message: "Signup successful. OTP sent to your email." });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ---------------- LOGIN ----------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    // Admin check
    const [admins] = await db.query("SELECT * FROM admins WHERE email = ?", [email]);
    if (admins.length > 0) {
      const admin = admins[0];
      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) return res.status(400).json({ error: "Invalid email or password" });

      return res.json({
        message: "Admin login successful",
        role: "admin",
        user: { id: admin.id, name: admin.name, email: admin.email },
      });
    }

    // User check
    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (users.length === 0) return res.status(400).json({ error: "Invalid email or password" });

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid email or password" });

    const otp = generateOTP();
    await db.query("UPDATE users SET otp = ? WHERE email = ?", [otp, email]);

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP for Agrimart Login",
      text: `Your OTP is ${otp}. It is valid for 5 minutes.`,
    });

    res.json({
      message: "OTP sent to your email. Please verify to complete login.",
      role: "user",
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ---------------- VERIFY OTP ----------------
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ error: "Email and OTP required" });

    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (users.length === 0) return res.status(400).json({ error: "User not found" });

    const user = users[0];
    if (user.otp !== otp) return res.status(400).json({ error: "Invalid OTP" });

    await db.query("UPDATE users SET otp = NULL WHERE email = ?", [email]);

    res.json({
      message: "User login successful",
      user: { id: user.id, name: user.name, email: user.email, role: "user" },
    });
  } catch (err) {
    console.error("Verify OTP error:", err);
    res.status(500).json({ error: err.message });
  }
};
