import { useState, useEffect } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function LostFound() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "lost",
    location: "",
    contactEmail: user?.email || "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchItems = async () => {
    try {
      const res = await api.get("/lost-found");
      // Safely ensure we always extract an array
      const rawData = res.data;
      if (Array.isArray(rawData)) {
        setItems(rawData);
      } else if (Array.isArray(rawData?.items)) {
        setItems(rawData.items);
      } else if (Array.isArray(rawData?.data)) {
        setItems(rawData.data);
      } else if (Array.isArray(rawData?.data?.items)) {
        setItems(rawData.data.items);
      } else {
        setItems([]);
      }
    } catch (err) {
      console.error("Failed to fetch items:", err);
      setItems([]);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
        contactEmail: user?.email || "",
      });
      fetchItems();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit item report.");
    }
  };

  const safeItems = Array.isArray(items) ? items : [];

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
        background: "linear-gradient(180deg, #ffffff 0%, #fff0f3 100%)",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ color: "#4a1525", textAlign: "center", marginBottom: "20px" }}>
          🔍 Lost & Found Portal
        </h2>

        {/* Form Container */}
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 10px 25px rgba(255, 182, 193, 0.25)",
            border: "1px solid #ffe6ea",
            marginBottom: "30px",
          }}
        >
          <h3 style={{ margin: "0 0 15px 0", color: "#5a4a4e" }}>Report an Item</h3>

          {message && <p style={{ color: "#2e7d32", fontWeight: "600" }}>{message}</p>}
          {error && <p style={{ color: "#d32f2f", fontWeight: "600" }}>{error}</p>}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "12px" }}>
              <label style={{ display: "block", marginBottom: "4px", color: "#5a4a4e" }}>Title:</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Red Backpack, Black Wallet"
                required
                style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #f8c8d8", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ marginBottom: "12px" }}>
              <label style={{ display: "block", marginBottom: "4px", color: "#5a4a4e" }}>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Provide details about the item..."
                required
                rows="3"
                style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #f8c8d8", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ marginBottom: "12px" }}>
              <label style={{ display: "block", marginBottom: "4px", color: "#5a4a4e" }}>Status:</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #f8c8d8", boxSizing: "border-box" }}
              >
                <option value="lost">Lost</option>
                <option value="found">Found</option>
              </select>
            </div>

            <div style={{ marginBottom: "12px" }}>
              <label style={{ display: "block", marginBottom: "4px", color: "#5a4a4e" }}>Location:</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Library 2nd Floor, Cafeteria"
                required
                style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #f8c8d8", boxSizing: "border-box" }}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label style={{ display: "block", marginBottom: "4px", color: "#5a4a4e" }}>Contact Email:</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                required
                style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #f8c8d8", boxSizing: "border-box" }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#f7a8b8",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Submit Report
            </button>
          </form>
        </div>

        {/* Reported Items List */}
        <h3 style={{ color: "#4a1525" }}>Recent Reports</h3>
        {safeItems.length === 0 ? (
          <p style={{ color: "#777" }}>No reported items found.</p>
        ) : (
          safeItems.map((item) => (
            <div
              key={item._id || item.id}
              style={{
                backgroundColor: "#ffffff",
                padding: "15px 20px",
                borderRadius: "12px",
                marginBottom: "12px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
                borderLeft: item.status === "lost" ? "5px solid #e53935" : "5px solid #43a047",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h4 style={{ margin: 0, color: "#333" }}>{item.title}</h4>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    backgroundColor: item.status === "lost" ? "#ffebee" : "#e8f5e9",
                    color: item.status === "lost" ? "#c62828" : "#2e7d32",
                    textTransform: "uppercase",
                  }}
                >
                  {item.status}
                </span>
              </div>
              <p style={{ margin: "8px 0", color: "#666", fontSize: "14px" }}>{item.description}</p>
              <div style={{ fontSize: "12px", color: "#888" }}>
                <span>📍 {item.location}</span> | <span>✉️ {item.contactEmail}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}