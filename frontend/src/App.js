import Dashboard from "./Dashboard";
import Customers from "./Customers";
import Orders from "./Orders";
import { useState } from "react";

function App() {
  const [tab, setTab] = useState("dashboard");

  return (
    <div style={{ fontFamily: "Arial", padding: 20 }}>
      <h1>Inventory Management System</h1>

      {/* NAVIGATION */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setTab("dashboard")}>Dashboard</button>
        <button onClick={() => setTab("customers")}>Customers</button>
        <button onClick={() => setTab("orders")}>Orders</button>
      </div>

      {/* TABS */}
      {tab === "dashboard" && <Dashboard />}
      {tab === "customers" && <Customers />}
      {tab === "orders" && <Orders />}
    </div>
  );
}

export default App;