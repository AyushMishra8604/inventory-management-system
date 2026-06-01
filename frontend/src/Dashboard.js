import { useEffect, useState } from "react";

function Dashboard({ refreshTrigger }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = () => {
    setLoading(true);
    setError("");

   fetch("https://YOUR-BACKEND-URL/product/")
      .then((res) => {
        if (!res.ok) throw new Error("API Error");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Backend not connected ❌");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, [refreshTrigger]);

  const deleteProduct = (id) => {
    fetch(`http://127.0.0.1:8001/product/${id}`, {
      method: "DELETE",
    }).then(() => fetchProducts());
  };

  const totalProducts = products.length;

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  const totalValue = products.reduce(
    (sum, p) => sum + p.stock * p.price,
    0
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📦 Inventory Dashboard</h1>

      {/* ERROR */}
      {error && <div style={styles.error}>{error}</div>}

      {/* LOADING */}
      {loading ? (
        <h3>Loading data...</h3>
      ) : (
        <>
          {/* STATS */}
          <div style={styles.statsRow}>
            <div style={{ ...styles.card, background: "#E3F2FD" }}>
              <h3>Total Products</h3>
              <h2>{totalProducts}</h2>
            </div>

            <div style={{ ...styles.card, background: "#E8F5E9" }}>
              <h3>Total Stock</h3>
              <h2>{totalStock}</h2>
            </div>

            <div style={{ ...styles.card, background: "#FFF3E0" }}>
              <h3>Total Value</h3>
              <h2>₹{totalValue}</h2>
            </div>
          </div>

          {/* PRODUCTS */}
          <div>
            {products.map((p) => (
              <div key={p.id} style={styles.productCard}>
                <div>
                  <h3 style={{ margin: 0 }}>{p.name}</h3>
                  <p style={styles.text}>📦 Stock: {p.stock}</p>
                  <p style={styles.text}>💰 Price: ₹{p.price}</p>
                </div>

                <button
                  onClick={() => deleteProduct(p.id)}
                  style={styles.deleteBtn}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;

/* ================= UI STYLES ================= */

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f7f7f7",
    minHeight: "100vh",
  },

  title: {
    textAlign: "center",
    marginBottom: "20px",
  },

  statsRow: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    flexWrap: "wrap",
  },

  card: {
    flex: 1,
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    minWidth: "150px",
  },

  productCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "10px",
    background: "white",
    boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
  },

  deleteBtn: {
    background: "#ff4d4d",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  text: {
    margin: "3px 0",
    color: "#444",
  },

  error: {
    background: "#ffebee",
    color: "#c62828",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    textAlign: "center",
  },
};