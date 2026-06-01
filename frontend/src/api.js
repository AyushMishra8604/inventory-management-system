const BASE_URL = "http://127.0.0.1:8002";

export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/product/`);
  return res.json();
};

export const getCustomers = async () => {
  const res = await fetch(`${BASE_URL}/customer/`);
  return res.json();
};

export const getOrders = async () => {
  const res = await fetch(`${BASE_URL}/order/`);
  return res.json();
};