import { useEffect, useState } from "react";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const fetchCustomers = () => {
    fetch("http://127.0.0.1:8002/customer/")
      .then((res) => res.json())
      .then((data) => setCustomers(data));
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const addCustomer = () => {
    fetch("http://127.0.0.1:8002/customer/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    }).then(() => {
      setName("");
      setEmail("");
      fetchCustomers();
    });
  };

  const deleteCustomer = (id) => {
    fetch(`http://127.0.0.1:8002/customer/${id}`, {
      method: "DELETE",
    }).then(() => fetchCustomers());
  };

  return (
    <div>
      <h2>Customers</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={addCustomer}>Add</button>

      <ul>
        {customers.map((c) => (
          <li key={c.id}>
            {c.name} - {c.email}
            <button onClick={() => deleteCustomer(c.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Customers;
