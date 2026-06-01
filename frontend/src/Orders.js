import { useEffect, useState } from "react";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [productId, setProductId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [quantity, setQuantity] = useState("");

  const fetchOrders = () => {
    fetch("http://127.0.0.1:8002/order/")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const createOrder = () => {
    fetch("http://127.0.0.1:8002/order/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        product_id: Number(productId),
        customer_id: Number(customerId),
        quantity: Number(quantity),
      }),
    }).then(() => fetchOrders());
  };

  return (
    <div>
      <h2>Orders</h2>

      <input
        placeholder="Product ID"
        onChange={(e) => setProductId(e.target.value)}
      />
      <input
        placeholder="Customer ID"
        onChange={(e) => setCustomerId(e.target.value)}
      />
      <input
        placeholder="Quantity"
        onChange={(e) => setQuantity(e.target.value)}
      />

      <button onClick={createOrder}>Create Order</button>

      <ul>
        {orders.map((o) => (
          <li key={o.id}>
            Order #{o.id} | Product: {o.product_id} | Qty: {o.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Orders;