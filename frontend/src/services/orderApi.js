import API from "./api";

// Place a new order
export const placeOrder = async (orderData) => {
  const response = await API.post("/orders", orderData);
  return response.data;
};

// Get logged-in user's orders
export const getMyOrders = async () => {
  const response = await API.get("/orders/my-orders");
  return response.data;
};

// Get single order
export const getOrderById = async (id) => {
  const response = await API.get(`/orders/${id}`);
  return response.data;
};

// Cancel order
export const cancelOrder = async (id) => {
  const response = await API.put(`/orders/cancel/${id}`);
  return response.data;
};