import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useContext(CartContext);

  // Calculate total
  const total = cart.reduce((sum, item) => {
    const price = Number(item.product?.price || 0);
    return sum + price * item.quantity;
  }, 0);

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
            marginBottom: "30px",
          }}
        >
          🛒 My Cart
        </h1>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "50px",
              textAlign: "center",
              borderRadius: "12px",
              boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h2>Your Cart is Empty 🛒</h2>

            <p
              style={{
                color: "#666",
                marginBottom: "25px",
              }}
            >
              Add some fresh groceries to your cart.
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
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            {cart.map((item) => (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  background: "white",
                  border: "1px solid #ddd",
                  padding: "20px",
                  marginBottom: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
              >
                {/* Product Image */}
                <img
                  src={
                    item.product?.image ||
                    "https://via.placeholder.com/120?text=Product"
                  }
                  alt={item.product?.name || "Product"}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />

                {/* Product Information */}
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    {item.product?.name}
                  </h3>

                  <p
                    style={{
                      color: "#2e7d32",
                      fontWeight: "bold",
                      fontSize: "18px",
                    }}
                  >
                    ₹{item.product?.price}
                  </p>

                  <p
                    style={{
                      color: "#777",
                      marginTop: "5px",
                    }}
                  >
                    {item.product?.unit || ""}
                  </p>
                </div>

                {/* Quantity */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <button
                    onClick={() => decreaseQty(item._id)}
                    style={{
                      width: "35px",
                      height: "35px",
                      border: "1px solid #ccc",
                      background: "white",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    -
                  </button>

                  <span
                    style={{
                      minWidth: "25px",
                      textAlign: "center",
                      fontWeight: "bold",
                    }}
                  >
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item._id)}
                    style={{
                      width: "35px",
                      height: "35px",
                      border: "none",
                      background: "#2e7d32",
                      color: "white",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    +
                  </button>
                </div>

                {/* Item Total */}
                <div
                  style={{
                    minWidth: "100px",
                    textAlign: "right",
                  }}
                >
                  <strong>
                    ₹
                    {Number(item.product?.price || 0) *
                      item.quantity}
                  </strong>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item._id)}
                  style={{
                    background: "#d32f2f",
                    color: "white",
                    border: "none",
                    padding: "10px 15px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  🗑️ Remove
                </button>
              </div>
            ))}

            {/* Order Summary */}
            <div
              style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                marginTop: "30px",
              }}
            >
              <h2>Order Summary</h2>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "20px",
                  fontSize: "18px",
                }}
              >
                <span>Subtotal</span>
                <strong>₹{total}</strong>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "10px",
                  color: "#555",
                }}
              >
                <span>Delivery</span>
                <span>FREE</span>
              </div>

              <hr
                style={{
                  margin: "20px 0",
                  border: "none",
                  borderTop: "1px solid #ddd",
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "22px",
                  fontWeight: "bold",
                }}
              >
                <span>Total</span>
                <span style={{ color: "#2e7d32" }}>
                  ₹{total}
                </span>
              </div>

              <Link
                to="/checkout"
                style={{
                  textDecoration: "none",
                }}
              >
                <button
                  style={{
                    width: "100%",
                    marginTop: "25px",
                    background: "#2e7d32",
                    color: "white",
                    padding: "15px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "17px",
                    fontWeight: "bold",
                  }}
                >
                  🛒 Proceed to Checkout
                </button>
              </Link>

              <Link
                to="/products"
                style={{
                  textDecoration: "none",
                }}
              >
                <button
                  style={{
                    width: "100%",
                    marginTop: "12px",
                    background: "white",
                    color: "#2e7d32",
                    padding: "13px",
                    border: "1px solid #2e7d32",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "16px",
                  }}
                >
                  ← Continue Shopping
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;