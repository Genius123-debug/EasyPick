import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  // ===============================
  // Fetch Orders
  // ===============================
  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/orders/my-orders");

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        setError("Unable to load orders.");
      }
    } catch (error) {
      console.error("Orders Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load your orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ===============================
  // Cancel Order
  // ===============================
  const handleCancelOrder = async (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) {
      return;
    }

    try {
      setCancellingId(orderId);

      const response = await API.put(
        `/orders/cancel/${orderId}`
      );

      if (response.data.success) {
        alert("✅ Order cancelled successfully!");

        // Update order status immediately
        setOrders((previousOrders) =>
          previousOrders.map((order) =>
            order._id === orderId
              ? {
                  ...order,
                  orderStatus: "Cancelled",
                }
              : order
          )
        );
      }
    } catch (error) {
      console.error("Cancel Order Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to cancel order."
      );
    } finally {
      setCancellingId(null);
    }
  };

  // ===============================
  // Loading
  // ===============================
  if (loading) {
    return (
      <div
        style={{
          padding: "70px",
          textAlign: "center",
          fontSize: "20px",
        }}
      >
        ⏳ Loading your orders...
      </div>
    );
  }

  // ===============================
  // Error
  // ===============================
  if (error) {
    return (
      <div
        style={{
          padding: "70px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "red" }}>
          ⚠️ {error}
        </h2>

        <button
          onClick={fetchOrders}
          style={{
            marginTop: "15px",
            padding: "10px 20px",
            background: "#2e7d32",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Try Again
        </button>
      </div>
    );
  }

  // ===============================
  // Main Page
  // ===============================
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
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          📦 My Orders
        </h1>

        {/* No Orders */}
        {orders.length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "50px",
              textAlign: "center",
              borderRadius: "12px",
              boxShadow:
                "0 3px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h2>No Orders Yet 📦</h2>

            <p
              style={{
                color: "#666",
                marginBottom: "25px",
              }}
            >
              You haven't placed any orders yet.
            </p>

            <Link to="/products">
              <button
                style={{
                  background: "#2e7d32",
                  color: "white",
                  padding: "12px 25px",
                  border: "none",
                  borderRadius: "7px",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                Start Shopping
              </button>
            </Link>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              style={{
                background: "white",
                borderRadius: "14px",
                padding: "25px",
                marginBottom: "25px",
                boxShadow:
                  "0 3px 12px rgba(0,0,0,0.08)",
              }}
            >
              {/* ================= HEADER ================= */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                  borderBottom:
                    "1px solid #eee",
                  paddingBottom: "15px",
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>
                    Order #
                    {order._id
                      .slice(-6)
                      .toUpperCase()}
                  </h3>

                  <p
                    style={{
                      color: "#777",
                      margin:
                        "6px 0 0",
                    }}
                  >
                    {new Date(
                      order.createdAt
                    ).toLocaleDateString(
                      "en-IN",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </p>
                </div>

                {/* Status */}
                <span
                  style={{
                    background:
                      order.orderStatus ===
                      "Cancelled"
                        ? "#ffebee"
                        : order.orderStatus ===
                          "Delivered"
                        ? "#e8f5e9"
                        : "#fff8e1",
                    color:
                      order.orderStatus ===
                      "Cancelled"
                        ? "#c62828"
                        : order.orderStatus ===
                          "Delivered"
                        ? "#2e7d32"
                        : "#ef6c00",
                    padding:
                      "8px 16px",
                    borderRadius:
                      "20px",
                    fontWeight:
                      "bold",
                  }}
                >
                  {order.orderStatus}
                </span>
              </div>

              {/* ================= PRODUCTS ================= */}
              <div
                style={{
                  marginTop: "20px",
                }}
              >
                {order.items.map(
                  (item, index) => (
                    <div
                      key={
                        item._id ||
                        index
                      }
                      style={{
                        display:
                          "flex",
                        alignItems:
                          "center",
                        gap: "15px",
                        padding:
                          "15px 0",
                        borderBottom:
                          index !==
                          order.items
                            .length -
                            1
                            ? "1px solid #eee"
                            : "none",
                      }}
                    >
                      <img
                        src={
                          item.product
                            ?.image ||
                          "https://via.placeholder.com/80?text=Product"
                        }
                        alt={
                          item.product
                            ?.name ||
                          "Product"
                        }
                        style={{
                          width: "70px",
                          height: "70px",
                          objectFit:
                            "cover",
                          borderRadius:
                            "8px",
                        }}
                      />

                      <div
                        style={{
                          flex: 1,
                        }}
                      >
                        <h4
                          style={{
                            margin: 0,
                          }}
                        >
                          {item.product
                            ?.name ||
                            "Product"}
                        </h4>

                        <p
                          style={{
                            margin:
                              "5px 0",
                            color:
                              "#777",
                          }}
                        >
                          Quantity:{" "}
                          {
                            item.quantity
                          }
                        </p>

                        <p
                          style={{
                            margin: 0,
                            color:
                              "#777",
                          }}
                        >
                          Price: ₹
                          {
                            item.price
                          }
                        </p>
                      </div>

                      <strong>
                        ₹
                        {item.price *
                          item.quantity}
                      </strong>
                    </div>
                  )
                )}
              </div>

              {/* ================= ORDER INFO ================= */}
              <div
                style={{
                  marginTop: "20px",
                  paddingTop: "15px",
                  borderTop:
                    "1px solid #eee",
                }}
              >
                <p>
                  <strong>
                    Payment:
                  </strong>{" "}
                  {
                    order.paymentMethod
                  }
                </p>

                <p>
                  <strong>
                    Payment Status:
                  </strong>{" "}
                  {
                    order.paymentStatus
                  }
                </p>

                <p>
                  <strong>
                    Delivery Address:
                  </strong>{" "}
                  {
                    order.deliveryAddress
                  }
                </p>

                {/* Total */}
                <div
                  style={{
                    display:
                      "flex",
                    justifyContent:
                      "space-between",
                    alignItems:
                      "center",
                    marginTop:
                      "20px",
                    fontSize:
                      "20px",
                  }}
                >
                  <strong>
                    Total Amount
                  </strong>

                  <strong
                    style={{
                      color:
                        "#2e7d32",
                    }}
                  >
                    ₹
                    {
                      order.totalAmount
                    }
                  </strong>
                </div>

                {/* ================= CANCEL BUTTON ================= */}
                {order.orderStatus !==
                  "Cancelled" &&
                  order.orderStatus !==
                    "Delivered" && (
                    <button
                      onClick={() =>
                        handleCancelOrder(
                          order._id
                        )
                      }
                      disabled={
                        cancellingId ===
                        order._id
                      }
                      style={{
                        width: "100%",
                        marginTop:
                          "20px",
                        padding:
                          "12px",
                        background:
                          cancellingId ===
                          order._id
                            ? "#aaa"
                            : "#d32f2f",
                        color:
                          "white",
                        border:
                          "none",
                        borderRadius:
                          "7px",
                        cursor:
                          cancellingId ===
                          order._id
                            ? "not-allowed"
                            : "pointer",
                        fontSize:
                          "16px",
                        fontWeight:
                          "bold",
                      }}
                    >
                      {cancellingId ===
                      order._id
                        ? "Cancelling..."
                        : "❌ Cancel Order"}
                    </button>
                  )}

                {/* Cancelled message */}
                {order.orderStatus ===
                  "Cancelled" && (
                  <div
                    style={{
                      marginTop:
                        "20px",
                      padding:
                        "12px",
                      background:
                        "#ffebee",
                      color:
                        "#c62828",
                      borderRadius:
                        "7px",
                      textAlign:
                        "center",
                      fontWeight:
                        "bold",
                    }}
                  >
                    ❌ This order has
                    been cancelled.
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Orders;