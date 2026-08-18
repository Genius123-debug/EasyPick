import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../services/orderApi";

function Checkout() {
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    setError("");

    // Check address
    if (!deliveryAddress.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    // Check login
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login before placing an order.");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

      return;
    }

    try {
      setLoading(true);

      const orderData = {
        deliveryAddress: deliveryAddress.trim(),
        paymentMethod,
      };

      console.log("Placing order:", orderData);

      const data = await placeOrder(orderData);

      console.log("Order response:", data);

      if (data.success) {
        alert("🎉 Order Placed Successfully!");

        // Go to orders page
        navigate("/orders");
      } else {
        setError(data.message || "Unable to place order.");
      }
    } catch (error) {
      console.error("Order Error:", error);

      if (error.response) {
        setError(
          error.response.data?.message ||
            "Unable to place order."
        );
      } else if (error.request) {
        setError(
          "Unable to connect to the server. Please make sure your backend is running."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "80vh",
        padding: "40px 20px",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#2e7d32",
            marginBottom: "10px",
          }}
        >
          🛍️ Checkout
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Complete your EasyPick order
        </p>

        <form onSubmit={handlePlaceOrder}>
          {/* DELIVERY ADDRESS */}
          <label
            style={{
              display: "block",
              marginBottom: "8px",
              fontWeight: "bold",
            }}
          >
            📍 Delivery Address
          </label>

          <textarea
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="House No., Street, Area, City, State, PIN Code"
            rows={5}
            required
            style={{
              width: "100%",
              padding: "12px",
              border: "1px solid #ccc",
              borderRadius: "7px",
              fontSize: "16px",
              resize: "vertical",
              boxSizing: "border-box",
              marginBottom: "25px",
            }}
          />

          {/* PAYMENT METHOD */}
          <label
            style={{
              display: "block",
              marginBottom: "12px",
              fontWeight: "bold",
            }}
          >
            💳 Payment Method
          </label>

          <div
            style={{
              display: "flex",
              gap: "15px",
              marginBottom: "25px",
            }}
          >
            {/* COD */}
            <label
              style={{
                flex: 1,
                padding: "15px",
                border:
                  paymentMethod === "COD"
                    ? "2px solid #2e7d32"
                    : "1px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                background:
                  paymentMethod === "COD"
                    ? "#f1f8e9"
                    : "#fff",
              }}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={(e) =>
                  setPaymentMethod(e.target.value)
                }
              />

              <span style={{ marginLeft: "8px" }}>
                💵 Cash on Delivery
              </span>
            </label>

            {/* ONLINE */}
            <label
              style={{
                flex: 1,
                padding: "15px",
                border:
                  paymentMethod === "ONLINE"
                    ? "2px solid #2e7d32"
                    : "1px solid #ddd",
                borderRadius: "8px",
                cursor: "pointer",
                background:
                  paymentMethod === "ONLINE"
                    ? "#f1f8e9"
                    : "#fff",
              }}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="ONLINE"
                checked={paymentMethod === "ONLINE"}
                onChange={(e) =>
                  setPaymentMethod(e.target.value)
                }
              />

              <span style={{ marginLeft: "8px" }}>
                💳 Online Payment
              </span>
            </label>
          </div>

          {/* ERROR */}
          {error && (
            <div
              style={{
                color: "#b71c1c",
                background: "#ffebee",
                padding: "12px",
                borderRadius: "6px",
                marginBottom: "20px",
              }}
            >
              ⚠️ {error}
            </div>
          )}

          {/* PLACE ORDER */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              background: loading ? "#999" : "#2e7d32",
              color: "white",
              border: "none",
              borderRadius: "7px",
              fontSize: "17px",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading
              ? "⏳ Placing Order..."
              : "🛒 Place Order"}
          </button>

          {/* BACK TO CART */}
          <button
            type="button"
            onClick={() => navigate("/cart")}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
              background: "#fff",
              color: "#2e7d32",
              border: "1px solid #2e7d32",
              borderRadius: "7px",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            ← Back to Cart
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;