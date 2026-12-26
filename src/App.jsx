
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate
} from "react-router-dom";

import NavBar from "./Components/NavBar";

import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import Login from "./Components/Login";
import Register from "./Components/Register";
import UserDashboard from "./pages/UserDashboard";

import "./CSS/style.css";

const API_URL = import.meta.env.VITE_API_URL;

function AppLayout() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("plantoUser"));
    } catch {
      return null;
    }
  });

  const [cartItems, setCartItems] = useState([]);

  // Add product to cart
  function addToCart(product) {
    const id = String(product.id ?? product._id);

    setCartItems((previous) => {
      const existing = previous.find(
        (item) => String(item.id) === id
      );

      if (existing) {
        return previous.map((item) =>
          String(item.id) === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previous,
        {
          ...product,
          id,
          quantity: 1
        }
      ];
    });
  }

  // Update product quantity
  function updateQuantity(id, amount) {
    setCartItems((previous) =>
      previous
        .map((item) =>
          String(item.id) === String(id)
            ? {
                ...item,
                quantity: item.quantity + amount
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Remove product completely
  function removeFromCart(id) {
    setCartItems((previous) =>
      previous.filter(
        (item) => String(item.id) !== String(id)
      )
    );
  }

  // Total number of products
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Login
  function handleLogin(data) {
    const loggedInUser = data.user ?? data;

    setUser(loggedInUser);
    sessionStorage.setItem(
      "plantoUser",
      JSON.stringify(loggedInUser)
    );

    navigate("/dashboard");
  }

  // Logout
async function handleLogout() {
  try {
    await fetch(`${API_URL}/users/logout`, {
      method: "POST",
      credentials: "include"
    });
  } catch (error) {
    console.error("Logout error:", error);
  } finally {
    setUser(null);
    setCartItems([]);

    sessionStorage.removeItem("plantoUser");

    // Return to PLANTO homepage after logout
    navigate("/", { replace: true });
  }
}

  return (
    <>
      {/* Global Navbar */}
      <NavBar
        user={user}
        cartCount={cartCount}
        onHome={() => navigate("/")}
        onCartClick={() => navigate("/cart")}
        onLoginClick={() => navigate("/login")}
        onDashboardClick={() => navigate("/dashboard")}
        onLogout={handleLogout}
      />

      {/* Application Pages */}
      <Routes>
        <Route
          path="/"
          element={
            <Home
              cartItems={cartItems}
              onAddToCart={addToCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cartItems}
              onIncrease={(id) => updateQuantity(id, 1)}
              onDecrease={(id) => updateQuantity(id, -1)}
              onRemove={removeFromCart}
            />
          }
        />

        <Route
          path="/login"
          element={
            <Login onLogin={handleLogin} />
          }
        />

        <Route
          path="/register"
          element={
            <Register />
          }
        />

        <Route
          path="/dashboard"
          element={
            user ? (
              <UserDashboard user={user} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
