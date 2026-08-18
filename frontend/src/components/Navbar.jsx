import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 50px",
        background: "#2e7d32",
        color: "#fff",
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        🛒 EasyPick
      </Link>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        <Link to="/products" style={linkStyle}>
          Products
        </Link>

        <Link to="/cart" style={linkStyle}>
          Cart
        </Link>

        {/* User is logged in */}
        {user ? (
          <>
            <Link to="/orders" style={linkStyle}>
              📦 Orders
            </Link>

            {/* Admin link */}
            {user.role === "admin" && (
              <Link to="/admin" style={linkStyle}>
                👨‍💼 Admin
              </Link>
            )}

            <span
              style={{
                color: "white",
                fontWeight: "bold",
              }}
            >
              👤 {user.name}
            </span>

            <button
              onClick={logout}
              style={{
                background: "white",
                color: "#2e7d32",
                border: "none",
                padding: "8px 15px",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={linkStyle}>
              Login
            </Link>

            <Link to="/signup" style={linkStyle}>
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
};

export default Navbar;