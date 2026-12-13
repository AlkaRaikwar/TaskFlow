import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
function makeToken(user) { return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" }); }
const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });
export async function register(req, res) {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";
  if (!name || !email || !password) return res.status(400).json({ message: "Name, email and password are required" });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: "A valid email is required" });
  if (password.length < 8 || password.length > 128) return res.status(400).json({ message: "Password must be 8 to 128 characters" });
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: "Email already registered" });
  const hashed = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ name, email, password: hashed });
    return res.status(201).json({ token: makeToken(user), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "Email already registered" });
    throw error;
  }
}
export async function login(req, res) {
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";
  if (!email || !password) return res.status(400).json({ message: "Email and password are required" });
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Invalid email or password" });
  return res.json({ token: makeToken(user), user: publicUser(user) });
}
// BUG FIX SV-013: Let the frontend restore the authenticated user from its saved token.
export async function getCurrentUser(req, res) { return res.json({ user: publicUser(req.user) }); }
