const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --------------------
// File paths
// --------------------
const DATA_DIR = path.join(__dirname, "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

// Ensure data folder & files exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, "[]");
if (!fs.existsSync(ORDERS_FILE)) fs.writeFileSync(ORDERS_FILE, "[]");

const readJSON = (file) => JSON.parse(fs.readFileSync(file, "utf-8"));
const writeJSON = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// --------------------
// Routes
// --------------------

// Signup
app.post("/signup", (req, res) => {
  const { email, password } = req.body;
  const users = readJSON(USERS_FILE);

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: "User already exists" });
  }

  const newUser = { email, password, role: "user" };
  users.push(newUser);
  writeJSON(USERS_FILE, users);

  console.log("✅ users.json updated", users);
  res.json({ message: "Signup successful" });
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const users = readJSON(USERS_FILE);
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  res.json({ email: user.email, role: user.role });
});

// Orders
app.post("/orders", (req, res) => {
  const { email, items, total } = req.body;
  const orders = readJSON(ORDERS_FILE);

  const newOrder = { id: Date.now(), email, items, total, date: new Date().toLocaleString() };
  orders.push(newOrder);
  writeJSON(ORDERS_FILE, orders);

  console.log("✅ orders.json updated", orders);
  res.json({ message: "Order placed successfully", order: newOrder });
});

// Get orders
app.get("/orders/:email", (req, res) => {
  const orders = readJSON(ORDERS_FILE);
  const userOrders = orders.filter(o => o.email === req.params.email);
  res.json(userOrders);
});

// Test route
app.get("/", (req, res) => res.send("Backend is running 🚀"));

// Start server
const PORT = 8080;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
