import { useEffect, useState } from "react";
import API from "../services/api";

function Admin() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(false);
  const [error, setError] = useState("");

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [productForm, setProductForm] = useState({
    name: "",
    description: "",
    category: "",
    brand: "EasyPick",
    price: "",
    discountPrice: "",
    stock: "",
    image: "",
    unit: "1 kg",
    rating: 5,
    featured: false,
  });

  // ======================================
  // FETCH ORDERS
  // ======================================

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/orders/admin/all");

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        setError(
          response.data.message || "Unable to load orders."
        );
      }
    } catch (error) {
      console.error("Admin Orders Error:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load admin orders."
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // FETCH PRODUCTS
  // ======================================

  const fetchProducts = async () => {
    try {
      setProductLoading(true);

      const response = await API.get("/products");

      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.error("Products Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to load products."
      );
    } finally {
      setProductLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  // ======================================
  // UPDATE ORDER STATUS
  // ======================================

  const updateStatus = async (orderId, status) => {
    try {
      const response = await API.put(
        `/orders/status/${orderId}`,
        {
          status,
        }
      );

      if (response.data.success) {
        alert("Order status updated successfully!");
        fetchOrders();
      }
    } catch (error) {
      console.error("Update Status Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to update order status."
      );
    }
  };

  // ======================================
  // PRODUCT FORM CHANGE
  // ======================================

  const handleProductChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProductForm({
      ...productForm,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // ======================================
  // RESET PRODUCT FORM
  // ======================================

  const resetProductForm = () => {
    setProductForm({
      name: "",
      description: "",
      category: "",
      brand: "EasyPick",
      price: "",
      discountPrice: "",
      stock: "",
      image: "",
      unit: "1 kg",
      rating: 5,
      featured: false,
    });

    setEditingProduct(null);
    setShowProductForm(false);
  };

  // ======================================
  // ADD / UPDATE PRODUCT
  // ======================================

  const handleProductSubmit = async (e) => {
    e.preventDefault();

    try {
      const productData = {
        name: productForm.name,
        description: productForm.description,
        category: productForm.category,
        brand: productForm.brand,
        price: Number(productForm.price),
        discountPrice: Number(
          productForm.discountPrice || 0
        ),
        stock: Number(productForm.stock || 0),
        image: productForm.image,
        unit: productForm.unit,
        rating: Number(productForm.rating || 5),
        featured: productForm.featured,
      };

      let response;

      if (editingProduct) {
        response = await API.put(
          `/products/${editingProduct._id}`,
          productData
        );
      } else {
        response = await API.post(
          "/products",
          productData
        );
      }

      if (response.data.success) {
        alert(
          editingProduct
            ? "Product updated successfully!"
            : "Product added successfully!"
        );

        resetProductForm();
        fetchProducts();
      }
    } catch (error) {
      console.error("Product Save Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to save product."
      );
    }
  };

  // ======================================
  // EDIT PRODUCT
  // ======================================

  const handleEditProduct = (product) => {
    setEditingProduct(product);

    setProductForm({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "",
      brand: product.brand || "EasyPick",
      price: product.price || "",
      discountPrice: product.discountPrice || "",
      stock: product.stock || "",
      image: product.image || "",
      unit: product.unit || "1 kg",
      rating: product.rating || 5,
      featured: product.featured || false,
    });

    setShowProductForm(true);

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  // ======================================
  // DELETE PRODUCT
  // ======================================

  const handleDeleteProduct = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await API.delete(
        `/products/${productId}`
      );

      if (response.data.success) {
        alert("Product deleted successfully!");
        fetchProducts();
      }
    } catch (error) {
      console.error("Delete Product Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to delete product."
      );
    }
  };

  // ======================================
  // LOADING
  // ======================================

  if (loading) {
    return (
      <div
        style={{
          padding: "60px",
          textAlign: "center",
        }}
      >
        <h2>⏳ Loading Admin Dashboard...</h2>
      </div>
    );
  }

  // ======================================
  // ERROR
  // ======================================

  if (error) {
    return (
      <div
        style={{
          padding: "60px",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "red" }}>
          ⚠️ {error}
        </h2>

        <button
          onClick={fetchOrders}
          style={{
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

  // ======================================
  // DASHBOARD STATISTICS
  // ======================================

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (sum, order) =>
      sum + Number(order.totalAmount || 0),
    0
  );

  const deliveredOrders = orders.filter(
    (order) =>
      order.orderStatus === "Delivered"
  ).length;

  const pendingOrders = orders.filter(
    (order) =>
      order.orderStatus !== "Delivered" &&
      order.orderStatus !== "Cancelled"
  ).length;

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
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* ======================================
            DASHBOARD TITLE
        ====================================== */}

        <h1
          style={{
            textAlign: "center",
            marginBottom: "35px",
          }}
        >
          👨‍💼 EasyPick Admin Dashboard
        </h1>

        {/* ======================================
            STATISTICS
        ====================================== */}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "35px",
          }}
        >
          <div style={cardStyle}>
            <h2>📦</h2>
            <h3>Total Orders</h3>

            <p style={numberStyle}>
              {totalOrders}
            </p>
          </div>

          <div style={cardStyle}>
            <h2>💰</h2>
            <h3>Total Revenue</h3>

            <p style={numberStyle}>
              ₹{totalRevenue}
            </p>
          </div>

          <div style={cardStyle}>
            <h2>⏳</h2>
            <h3>Pending Orders</h3>

            <p style={numberStyle}>
              {pendingOrders}
            </p>
          </div>

          <div style={cardStyle}>
            <h2>✅</h2>
            <h3>Delivered Orders</h3>

            <p style={numberStyle}>
              {deliveredOrders}
            </p>
          </div>
        </div>

        {/* ======================================
            PRODUCT MANAGEMENT
        ====================================== */}

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            marginBottom: "35px",
            boxShadow:
              "0 3px 12px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "20px",
            }}
          >
            <h2 style={{ margin: 0 }}>
              🛍️ Product Management
            </h2>

            <button
              onClick={() => {
                if (showProductForm) {
                  resetProductForm();
                } else {
                  setShowProductForm(true);
                }
              }}
              style={{
                background: "#2e7d32",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "7px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {showProductForm
                ? "✖ Close Form"
                : "➕ Add Product"}
            </button>
          </div>

          {/* PRODUCT FORM */}

          {showProductForm && (
            <form
              onSubmit={handleProductSubmit}
              style={{
                background: "#f8f9fa",
                padding: "25px",
                borderRadius: "10px",
                marginBottom: "25px",
              }}
            >
              <h3>
                {editingProduct
                  ? "✏️ Edit Product"
                  : "➕ Add New Product"}
              </h3>

              <div style={formGridStyle}>
                <input
                  name="name"
                  placeholder="Product Name"
                  value={productForm.name}
                  onChange={handleProductChange}
                  required
                  style={inputStyle}
                />

                <input
                  name="category"
                  placeholder="Category"
                  value={productForm.category}
                  onChange={handleProductChange}
                  required
                  style={inputStyle}
                />

                <input
                  name="brand"
                  placeholder="Brand"
                  value={productForm.brand}
                  onChange={handleProductChange}
                  style={inputStyle}
                />

                <input
                  name="unit"
                  placeholder="Unit e.g. 1 kg"
                  value={productForm.unit}
                  onChange={handleProductChange}
                  style={inputStyle}
                />

                <input
                  name="price"
                  type="number"
                  placeholder="Price"
                  value={productForm.price}
                  onChange={handleProductChange}
                  required
                  min="0"
                  style={inputStyle}
                />

                <input
                  name="discountPrice"
                  type="number"
                  placeholder="Discount Price"
                  value={productForm.discountPrice}
                  onChange={handleProductChange}
                  min="0"
                  style={inputStyle}
                />

                <input
                  name="stock"
                  type="number"
                  placeholder="Stock"
                  value={productForm.stock}
                  onChange={handleProductChange}
                  min="0"
                  style={inputStyle}
                />

                <input
                  name="rating"
                  type="number"
                  placeholder="Rating"
                  value={productForm.rating}
                  onChange={handleProductChange}
                  min="0"
                  max="5"
                  step="0.1"
                  style={inputStyle}
                />

                <input
                  name="image"
                  placeholder="Product Image URL"
                  value={productForm.image}
                  onChange={handleProductChange}
                  style={{
                    ...inputStyle,
                    gridColumn: "1 / -1",
                  }}
                />

                <textarea
                  name="description"
                  placeholder="Product Description"
                  value={productForm.description}
                  onChange={handleProductChange}
                  required
                  rows="4"
                  style={{
                    ...inputStyle,
                    gridColumn: "1 / -1",
                    resize: "vertical",
                  }}
                />
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  margin: "15px 0",
                }}
              >
                <input
                  type="checkbox"
                  name="featured"
                  checked={productForm.featured}
                  onChange={handleProductChange}
                />

                ⭐ Featured Product
              </label>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  type="submit"
                  style={{
                    background: "#2e7d32",
                    color: "white",
                    border: "none",
                    padding: "12px 25px",
                    borderRadius: "7px",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  {editingProduct
                    ? "💾 Update Product"
                    : "➕ Add Product"}
                </button>

                <button
                  type="button"
                  onClick={resetProductForm}
                  style={{
                    background: "#777",
                    color: "white",
                    border: "none",
                    padding: "12px 25px",
                    borderRadius: "7px",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* PRODUCT LIST */}

          {productLoading ? (
            <p>⏳ Loading products...</p>
          ) : products.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "30px",
                background: "#fafafa",
                borderRadius: "8px",
              }}
            >
              <h3>No Products Found</h3>
              <p>Add your first product using the button above.</p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "20px",
              }}
            >
              {products.map((product) => (
                <div
                  key={product._id}
                  style={{
                    border: "1px solid #eee",
                    borderRadius: "10px",
                    overflow: "hidden",
                    background: "white",
                  }}
                >
                  <img
                    src={
                      product.image ||
                      "https://via.placeholder.com/300x200?text=Product"
                    }
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "cover",
                    }}
                  />

                  <div style={{ padding: "15px" }}>
                    <h3 style={{ marginTop: 0 }}>
                      {product.name}
                    </h3>

                    <p
                      style={{
                        color: "#777",
                        minHeight: "40px",
                      }}
                    >
                      {product.description}
                    </p>

                    <p>
                      <strong>Category:</strong>{" "}
                      {product.category}
                    </p>

                    <p>
                      <strong>Price:</strong>{" "}
                      ₹{product.price}
                    </p>

                    {product.discountPrice > 0 && (
                      <p>
                        <strong>Discount Price:</strong>{" "}
                        ₹{product.discountPrice}
                      </p>
                    )}

                    <p>
                      <strong>Stock:</strong>{" "}
                      <span
                        style={{
                          color:
                            product.stock > 0
                              ? "#2e7d32"
                              : "#c62828",
                          fontWeight: "bold",
                        }}
                      >
                        {product.stock}
                      </span>
                    </p>

                    <p>
                      <strong>Unit:</strong>{" "}
                      {product.unit}
                    </p>

                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        marginTop: "15px",
                      }}
                    >
                      <button
                        onClick={() =>
                          handleEditProduct(product)
                        }
                        style={{
                          flex: 1,
                          background: "#1976d2",
                          color: "white",
                          border: "none",
                          padding: "10px",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                      >
                        ✏️ Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDeleteProduct(
                            product._id
                          )
                        }
                        style={{
                          flex: 1,
                          background: "#d32f2f",
                          color: "white",
                          border: "none",
                          padding: "10px",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ======================================
            ALL ORDERS
        ====================================== */}

        <h2 style={{ marginBottom: "20px" }}>
          📋 All Orders
        </h2>

        {orders.length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "50px",
              textAlign: "center",
              borderRadius: "12px",
            }}
          >
            <h2>No Orders Found</h2>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              style={{
                background: "white",
                borderRadius: "12px",
                padding: "25px",
                marginBottom: "20px",
                boxShadow:
                  "0 3px 12px rgba(0,0,0,0.08)",
              }}
            >
              {/* Order Header */}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                  borderBottom: "1px solid #eee",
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
                      margin: "6px 0 0",
                      color: "#777",
                    }}
                  >
                    {new Date(
                      order.createdAt
                    ).toLocaleString("en-IN")}
                  </p>
                </div>

                <span
                  style={{
                    padding: "8px 14px",
                    borderRadius: "20px",
                    background:
                      order.orderStatus ===
                      "Cancelled"
                        ? "#ffebee"
                        : "#e8f5e9",
                    color:
                      order.orderStatus ===
                      "Cancelled"
                        ? "#c62828"
                        : "#2e7d32",
                    fontWeight: "bold",
                  }}
                >
                  {order.orderStatus}
                </span>
              </div>

              {/* Customer */}

              <div
                style={{
                  marginTop: "20px",
                  padding: "15px",
                  background: "#fafafa",
                  borderRadius: "8px",
                }}
              >
                <h3>👤 Customer</h3>

                <p>
                  <strong>Name:</strong>{" "}
                  {order.user?.name || "N/A"}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {order.user?.email || "N/A"}
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  {order.user?.phone || "N/A"}
                </p>
              </div>

              {/* Products */}

              <div style={{ marginTop: "20px" }}>
                <h3>🛒 Products</h3>

                {order.items.map((item, index) => (
                  <div
                    key={item._id || index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px",
                      padding: "12px 0",
                      borderBottom:
                        "1px solid #eee",
                    }}
                  >
                    <img
                      src={
                        item.product?.image ||
                        "https://via.placeholder.com/70?text=Product"
                      }
                      alt={
                        item.product?.name ||
                        "Product"
                      }
                      style={{
                        width: "70px",
                        height: "70px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />

                    <div style={{ flex: 1 }}>
                      <strong>
                        {item.product?.name ||
                          "Product"}
                      </strong>

                      <p
                        style={{
                          margin: "5px 0",
                          color: "#777",
                        }}
                      >
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <strong>
                      ₹
                      {item.price *
                        item.quantity}
                    </strong>
                  </div>
                ))}
              </div>

              {/* Order Details */}

              <div
                style={{
                  marginTop: "20px",
                  borderTop: "1px solid #eee",
                  paddingTop: "15px",
                }}
              >
                <p>
                  <strong>Payment:</strong>{" "}
                  {order.paymentMethod}
                </p>

                <p>
                  <strong>Payment Status:</strong>{" "}
                  {order.paymentStatus}
                </p>

                <p>
                  <strong>
                    Delivery Address:
                  </strong>{" "}
                  {order.deliveryAddress}
                </p>

                <h2
                  style={{
                    color: "#2e7d32",
                  }}
                >
                  Total: ₹{order.totalAmount}
                </h2>
              </div>

              {/* Status Update */}

              <div
                style={{
                  marginTop: "20px",
                  padding: "20px",
                  background: "#f1f8e9",
                  borderRadius: "8px",
                }}
              >
                <h3>🔄 Update Order Status</h3>

                <select
                  value={order.orderStatus}
                  onChange={(e) =>
                    updateStatus(
                      order._id,
                      e.target.value
                    )
                  }
                  style={{
                    padding: "10px",
                    fontSize: "16px",
                    borderRadius: "6px",
                    border:
                      "1px solid #ccc",
                  }}
                >
                  <option value="Placed">
                    Placed
                  </option>

                  <option value="Accepted">
                    Accepted
                  </option>

                  <option value="Packed">
                    Packed
                  </option>

                  <option value="Out For Delivery">
                    Out For Delivery
                  </option>

                  <option value="Delivered">
                    Delivered
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ======================================
// STYLES
// ======================================

const cardStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow:
    "0 3px 12px rgba(0,0,0,0.08)",
};

const numberStyle = {
  fontSize: "28px",
  fontWeight: "bold",
  color: "#2e7d32",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  border: "1px solid #ccc",
  borderRadius: "7px",
  fontSize: "15px",
  boxSizing: "border-box",
};

const formGridStyle = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "15px",
};

export default Admin;