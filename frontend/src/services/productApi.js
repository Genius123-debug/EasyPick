import API from "./api";

// Get all products
export const getProducts = async () => {
  const response = await API.get("/products");
  return response.data;
};

// Add product
export const addProduct = async (productData) => {
  const response = await API.post("/products", productData);
  return response.data;
};

// Update product
export const updateProduct = async (id, productData) => {
  const response = await API.put(`/products/${id}`, productData);
  return response.data;
};

// Delete product
export const deleteProduct = async (id) => {
  const response = await API.delete(`/products/${id}`);
  return response.data;
};