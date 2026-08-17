import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const res = await axios.post("http://localhost:3000/api/v1/auth/register", formData);
      setMessage("Registration successful!");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(180deg, #ffffff 0%, #fff0f3 100%)",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
      }}
    >
      <h2 style={{ color: "#4a1525", marginBottom: "20px", fontSize: "28px" }}>
        Register Page
      </h2>

      <div
        style={{
          width: "100%",
          maxWidth: "380px",
          backgroundColor: "#ffffff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(255, 182, 193, 0.25)",
          border: "1px solid #ffe6ea",
        }}
      >
        {message && (
          <p style={{ color: "#2e7d32", textAlign: "center", fontWeight: "600", marginBottom: "15px" }}>
            {message}
          </p>
        )}
        {error && (
          <p style={{ color: "#d32f2f", textAlign: "center", fontWeight: "600", marginBottom: "15px" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#5a4a4e", fontWeight: "500", textAlign: "center" }}>
              Name:
            </label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #f8c8d8",
                backgroundColor: "#fffbfd",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#5a4a4e", fontWeight: "500", textAlign: "center" }}>
              Email:
            </label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #f8c8d8",
                backgroundColor: "#fffbfd",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", marginBottom: "6px", color: "#5a4a4e", fontWeight: "500", textAlign: "center" }}>
              Password:
            </label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid #f8c8d8",
                backgroundColor: "#fffbfd",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#f7a8b8",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(247, 168, 184, 0.4)",
            }}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}