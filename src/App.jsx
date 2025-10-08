import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import OrderHistory from "./components/OrderHistory";
import CheckoutSummary from "./components/CheckoutSummary";
import Signup from "./components/Signup";
import Login from "./components/Login"; // Make sure you have a Login component
import toast from "react-hot-toast";
import productsData from "./data/products.json";

export default function App() {
  const [products] = useState(productsData);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);
  const [checkoutItems, setCheckoutItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [view, setView] = useState("login"); // "login", "signup", "shop", "wishlist", "orders", "admin"
  const [user, setUser] = useState(null);
  const [showAuthForm, setShowAuthForm] = useState(false); // Controls Sign In / Sign Up form visibility

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setView(parsedUser.role === "admin" ? "admin" : "shop");
      fetchOrders(parsedUser.email);
    }
  }, []);

  // -----------------------------
  // AUTH functions
  // -----------------------------
  const handleLogin = async (email, password) => {
    try {
      const res = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Invalid credentials");
        return;
      }

      setUser(data);
      localStorage.setItem("user", JSON.stringify(data));
      toast.success("Logged in successfully!");
      setView(data.role === "admin" ? "admin" : "shop");
      setShowAuthForm(false);
      fetchOrders(data.email);
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  const handleSignup = async (email, password) => {
    try {
      const res = await fetch("http://localhost:8080/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Signup failed");
        return;
      }

      toast.success("Signup successful! Please login");
      setView("login");
      setShowAuthForm(true); // show login form after signup
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setView("login");
    setShowAuthForm(true);
    toast.success("Logged out");
  };

  // -----------------------------
  // CART functions
  // -----------------------------
  const addToCart = (product) => {
    if (!user) return toast.error("Please login to add items to cart");

    setCart((prev) => {
      const exist = prev.find((i) => i.id === product.id);
      if (exist) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      toast.success(`${product.title} added to cart`);
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, qty) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0));
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const toggleWishlist = (product) => {
    if (!user) return toast.error("Please login to add/remove wishlist");

    const exist = wishlist.find((i) => i.id === product.id);
    if (exist) {
      setWishlist((prev) => prev.filter((i) => i.id !== product.id));
      toast("Removed from wishlist");
    } else {
      setWishlist((prev) => [...prev, product]);
      toast.success("Added to wishlist");
    }
  };

  // -----------------------------
  // ORDERS & CHECKOUT
  // -----------------------------
  const fetchOrders = async (email) => {
    try {
      const res = await fetch(`http://localhost:8080/orders/${email}`);
      const data = await res.json();
      if (res.ok) setOrders(data);
    } catch (err) {
      toast.error("Failed to fetch orders");
    }
  };

  const handleBuyClick = (selectedItems) => {
    if (!user) return toast.error("Please login to buy items");
    if (selectedItems.length === 0) return toast.error("Select items to buy");
    setCheckoutItems(selectedItems);
    setIsCheckoutOpen(true);
  };

  const handleFinalPay = async () => {
    const total = checkoutItems.reduce((s, it) => s + it.price * it.qty, 0);
    const newOrder = { email: user.email, items: checkoutItems, total, date: new Date().toLocaleString() };

    try {
      const res = await fetch("http://localhost:8080/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder),
      });
      const data = await res.json();

      if (!res.ok) return toast.error(data.message || "Order failed");

      setOrders((prev) => [...prev, data.order]);
      setCart((prev) => prev.filter((c) => !checkoutItems.some((it) => it.id === c.id)));
      setCheckoutItems([]);
      setIsCheckoutOpen(false);
      toast.success("Order placed successfully!");
      setView("orders");
    } catch (err) {
      console.error(err);
      toast.error("Server error");
    }
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // -----------------------------
  // UI RENDER
  // -----------------------------
  return (
    <div>
      <Navbar
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        user={user}
        onLogout={handleLogout}
        showAuthForm={showAuthForm}
        setShowAuthForm={setShowAuthForm}
        onNavigate={(path) => setView(path)} // optional navigation
      />

      {/* Authentication forms */}
      {!user && showAuthForm && view === "login" && (
        <Login onLogin={handleLogin} onSwitch={() => setView("signup")} />
      )}
      {!user && showAuthForm && view === "signup" && (
        <Signup onSignup={handleSignup} onSwitch={() => setView("login")} />
      )}

      {/* Logged in user views */}
      {user && view !== "admin" && (
        <>
          <div className="flex justify-center gap-4 my-4">
            <button
              className={`px-4 py-2 rounded ${view === "shop" ? "bg-teal-600 text-white" : "bg-gray-200"}`}
              onClick={() => setView("shop")}
            >
              Shop
            </button>
            <button
              className={`px-4 py-2 rounded ${view === "wishlist" ? "bg-teal-600 text-white" : "bg-gray-200"}`}
              onClick={() => setView("wishlist")}
            >
              Wishlist
            </button>
            <button
              className={`px-4 py-2 rounded ${view === "orders" ? "bg-teal-600 text-white" : "bg-gray-200"}`}
              onClick={() => setView("orders")}
            >
              Orders
            </button>
          </div>

          <main className="p-4">
            {view === "shop" && (
              <ProductList products={products} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />
            )}
            {view === "wishlist" && (
              <Wishlist
                wishlist={wishlist}
                addToCart={addToCart}
                removeFromWishlist={(id) => setWishlist((prev) => prev.filter((i) => i.id !== id))}
              />
            )}
            {view === "orders" && <OrderHistory user={user} />}
          </main>

          {isCartOpen && (
            <Cart
              products={products}
              cart={cart}
              onClose={() => setIsCartOpen(false)}
              updateQty={updateQty}
              removeFromCart={removeFromCart}
              handleBuy={handleBuyClick}
            />
          )}

          {isCheckoutOpen && (
            <CheckoutSummary
              items={checkoutItems}
              onClose={() => setIsCheckoutOpen(false)}
              onPay={handleFinalPay}
            />
          )}
        </>
      )}

      {/* Admin view */}
      {user && view === "admin" && (
        <div className="p-6 text-center">
          <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>
          <p>Welcome, {user.email}! You are logged in as admin.</p>
          <p className="text-gray-600 mt-2">You can manage users and orders here (coming soon).</p>
        </div>
      )}

      {/* Guest users can still see products */}
      {!user && !showAuthForm && (
        <main className="p-4">
          <ProductList products={products} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlist={wishlist} />
        </main>
      )}
    </div>
  );
}
