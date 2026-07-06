import axios from "axios";
const apiBaseUrl =
  import.meta.env.VITE_Product_API_BASE_URL || "http://localhost:3000";

export const getPaymentByUser = async ({ userId, products }) => {
  const response = await axios.post(`${apiBaseUrl}/api/payments/checkout`, {
    userId,
    products,
  });
  return response.data;
};

export const getPaymentsByUser = async (userId) => {
  const response = await axios.get(`${apiBaseUrl}/api/payments/${userId}`);
  return response.data;
};
