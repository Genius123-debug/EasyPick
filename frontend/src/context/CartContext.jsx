import { createContext, useEffect, useState } from "react";
import API from "../services/api";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // ==============================
  // GET CART FROM BACKEND
  // ==============================
  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCart([]);
      return;
    }

    try {
      setLoading(true);

      const response = await API.get("/cart");

      if (response.data.success) {
        setCart(response.data.cart || []);
      }
    } catch (error) {
      console.error("Get Cart Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // ADD PRODUCT TO CART
  // ==============================
  const addToCart = async (product) => {
    try {
      const response = await API.post("/cart/add", {
        productId: product._id,
        quantity: 1,
      });

      if (response.data.success) {
        await fetchCart();
        alert(`${product.name} added to cart!`);
      }
    } catch (error) {
      console.error("Add To Cart Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to add product to cart."
      );
    }
  };

  // ==============================
  // INCREASE QUANTITY
  // ==============================
  const increaseQty = async (id) => {
    const item = cart.find((item) => item._id === id);

    if (!item) return;

    try {
      await API.post("/cart/add", {
        productId: item.product._id,
        quantity: 1,
      });

      await fetchCart();
    } catch (error) {
      console.error("Increase Quantity Error:", error);
    }
  };

  // ==============================
  // DECREASE QUANTITY
  // ==============================
  const decreaseQty = async (id) => {
    const item = cart.find((item) => item._id === id);

    if (!item) return;

    if (item.quantity <= 1) {
      return;
    }

    // Temporary local update
    // We will add a proper decrease API next.
    setCart(
      cart.map((cartItem) =>
        cartItem._id === id
          ? {
              ...cartItem,
              quantity: cartItem.quantity - 1,
            }
          : cartItem
      )
    );
  };

  // ==============================
  // REMOVE ITEM
  // ==============================
  const removeItem = async (id) => {
    // We will connect this to backend
    // after adding the remove-cart API.
    setCart(cart.filter((item) => item._id !== id));
  };

  // ==============================
  // LOAD CART WHEN USER LOGS IN
  // ==============================
  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};