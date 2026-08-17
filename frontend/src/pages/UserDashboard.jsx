import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function UserDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "lost",
    location: "",
    itemTime: "", // Field for the user to select date & time
    contactEmail: user?.email || "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      const res = await api.get("/lost-found");
      const data = Array.isArray(res.data) ? res.data : res.data.items || [];
      setItems(data);
    } catch (err) {
      setError("Failed to fetch items.");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await api.post("/lost-found", formData);
      setMessage("Item reported successfully!");
      setFormData({
        title: "",
        description: "",
        status: "lost",
        location: "",
        itemTime: "",
        contactEmail: user?.email || "",
      });
      fetchItems();
    } catch (err) {
      setError("Failed to submit item report.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      {/* Top Navbar */}
      <header style={styles.navbar}>
        <h2 style={styles.logo}>🔍 Lost & Found Portal</h2>
        <button onClick={handleLogout} style={styles.topLogoutBtn}>
          Logout
        </button>
      </header>

      <main style={styles.mainContent}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Report an Item</h3>

          {message && <p style={styles.successMessage}>{message}</p>}
          {error && <p style={styles.errorMessage}>{error}</p>}

          <form onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>Title:</label>
            <input
              type="text"
              placeholder="e.g. Red Backpack, Black Wallet"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              style={styles.input}
            />

            <label style={styles.label}>Description:</label>
            <textarea
              placeholder="Provide details about the item..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              style={styles.textarea}
            />

            <label style={styles.label}>Status:</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              style={styles.input}
            >
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>

            <label style={styles.label}>Location:</label>
            <input
              type="text"
              placeholder="e.g. Library 2nd Floor, Cafeteria"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              required
              style={styles.input}
            />

            {/* Date and Time Field */}
            <label style={styles.label}>Date & Time Lost/Found:</label>
            <input
              type="datetime-local"
              value={formData.itemTime}
              onChange={(e) => setFormData({ ...formData, itemTime: e.target.value })}
              required
              style={styles.input}
            />

            <label style={styles.label}>Contact Email:</label>
            <input
              type="email"
              placeholder="your.email@example.com"
              value={formData.contactEmail}
              onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
              required
              style={styles.input}
            />

            <button type="submit" style={styles.submitBtn}>
              Submit Report
            </button>
          </form>

          <button onClick={handleLogout} style={styles.bottomLogoutBtn}>
            Logout
          </button>
        </div>

        {/* Display Submitted Items with Time */}
        <div style={styles.reportsSection}>
          <h3 style={styles.recentTitle}>Recent Reports</h3>
          {items.length === 0 ? (
            <p style={styles.emptyText}>No reported items found.</p>
          ) : (
            <div style={styles.itemGrid}>
              {items.map((item, index) => (
                <div key={item._id || index} style={styles.itemCard}>
                  <div style={styles.cardHeader}>
                    <h4>{item.title}</h4>
                    <span style={styles.statusBadge}>{item.status}</span>
                  </div>
                  <p>{item.description}</p>
                  <div style={styles.detailsMeta}>
                    <span>📍 {item.location}</span>
                    <span>⏰ {item.itemTime ? new Date(item.itemTime).toLocaleString() : "N/A"}</span>
                    <span>✉️ {item.contactEmail}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#fff0f3",
    fontFamily: "'Poppins', sans-serif",
    paddingBottom: "50px",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  logo: { color: "#5e1724", margin: 0, fontSize: "20px" },
  topLogoutBtn: {
    padding: "8px 22px",
    borderRadius: "20px",
    backgroundColor: "#ff758f",
    color: "#ffffff",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
  },
  mainContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "30px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    padding: "35px 40px",
    width: "100%",
    maxWidth: "520px",
    boxShadow: "0 8px 24px rgba(255, 182, 193, 0.3)",
    textAlign: "center",
  },
  cardTitle: { color: "#4a121a", margin: "0 0 15px 0", fontSize: "22px" },
  successMessage: { color: "#2a9d8f", fontWeight: "bold" },
  errorMessage: { color: "#e63946", fontWeight: "bold" },
  form: { display: "flex", flexDirection: "column", textAlign: "left", gap: "10px" },
  label: { color: "#555", fontSize: "14px", fontWeight: "500" },
  input: {
    padding: "11px",
    borderRadius: "10px",
    border: "1px solid #ffccd5",
    outline: "none",
    backgroundColor: "#ffffff",
    fontSize: "14px",
  },
  textarea: {
    padding: "11px",
    borderRadius: "10px",
    border: "1px solid #ffccd5",
    outline: "none",
    backgroundColor: "#ffffff",
    fontSize: "14px",
    minHeight: "80px",
  },
  submitBtn: {
    marginTop: "15px",
    padding: "12px",
    backgroundColor: "#f792a1",
    color: "#ffffff",
    border: "1px solid #e06d80",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "15px",
  },
  bottomLogoutBtn: {
    marginTop: "20px",
    background: "none",
    border: "none",
    color: "#888",
    cursor: "pointer",
    textDecoration: "underline",
    fontSize: "14px",
  },
  reportsSection: { marginTop: "40px", textAlign: "center", maxWidth: "520px", width: "100%" },
  recentTitle: { color: "#4a121a" },
  emptyText: { color: "#888", fontStyle: "italic" },
  itemGrid: { display: "flex", flexDirection: "column", gap: "12px" },
  itemCard: {
    backgroundColor: "#ffffff",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
    textAlign: "left",
  },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  statusBadge: {
    padding: "4px 10px",
    borderRadius: "12px",
    backgroundColor: "#ffccd5",
    color: "#c9184a",
    fontSize: "12px",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  detailsMeta: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    fontSize: "12px",
    color: "#666",
    marginTop: "8px",
  },
};