import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function AdminRoute({ children }) {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "20px",
        }}
      >
        ⏳ Checking admin access...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return (
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
          padding: "30px",
        }}
      >
        <h1 style={{ color: "red" }}>
          ⚠️ Access Denied
        </h1>

        <p>
          You do not have permission to access the Admin Dashboard.
        </p>

        <button
          onClick={() => window.history.back()}
          style={{
            background: "#2e7d32",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "7px",
            cursor: "pointer",
          }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return children;
}

export default AdminRoute;