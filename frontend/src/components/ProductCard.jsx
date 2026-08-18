import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const sellingPrice =
    product.discountPrice > 0
      ? product.discountPrice
      : product.price;

  const handleAddToCart = () => {
    addToCart({
      ...product,
      id: product._id,
      price: sellingPrice,
    });

    alert(`${product.name} added to cart!`);
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "12px",
        padding: "15px",
        boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
      }}
    >
      <img
        src={
          product.image ||
          "https://via.placeholder.com/300x200?text=EasyPick"
        }
        alt={product.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h3>{product.name}</h3>

      <p style={{ color: "#777" }}>
        {product.category}
      </p>

      <p
        style={{
          color: "#2e7d32",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        ₹{sellingPrice}
      </p>

      {product.discountPrice > 0 && (
        <p
          style={{
            color: "#999",
            textDecoration: "line-through",
          }}
        >
          ₹{product.price}
        </p>
      )}

      <p style={{ color: "#666" }}>
        {product.unit}
      </p>

      <p
        style={{
          color: product.stock > 0 ? "green" : "red",
          fontWeight: "bold",
        }}
      >
        {product.stock > 0
          ? `In Stock (${product.stock})`
          : "Out of Stock"}
      </p>

      <button
        onClick={handleAddToCart}
        disabled={product.stock <= 0}
        style={{
          width: "100%",
          padding: "12px",
          background:
            product.stock > 0 ? "#2e7d32" : "#999",
          color: "white",
          border: "none",
          borderRadius: "7px",
          fontSize: "16px",
          fontWeight: "bold",
          cursor:
            product.stock > 0
              ? "pointer"
              : "not-allowed",
        }}
      >
        {product.stock > 0
          ? "🛒 Add to Cart"
          : "Out of Stock"}
      </button>
    </div>
  );
}

export default ProductCard;