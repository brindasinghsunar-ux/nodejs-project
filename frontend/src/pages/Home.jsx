import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={styles.container}>
      {/* Import Google Font for cursive styling */}
      <link
        href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&display=swap"
        rel="stylesheet"
      />

      <header style={styles.navbar}>
        <h2 style={styles.logo}>🌸 Lost & Found Portal</h2>
        <div style={styles.navButtons}>
          <Link to="/login" style={styles.loginBtn}>Login</Link>
          <Link to="/register" style={styles.registerBtn}>Register</Link>
        </div>
      </header>

      <main style={styles.hero}>
        <div style={styles.heroCard}>
          <h1 style={styles.cursiveTitle}>Let's found it</h1>
          <p style={styles.subtitle}>
            Easily report lost items or check items found around the campus!
          </p>
          <div style={styles.ctaGroup}>
            <Link to="/login" style={styles.primaryBtn}>Get Started</Link>
          </div>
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
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 40px",
    backgroundColor: "#ffffff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  logo: {
    color: "#ff4d6d",
    margin: 0,
    fontSize: "20px",
    fontWeight: "600",
  },
  navButtons: {
    display: "flex",
    gap: "15px",
  },
  loginBtn: {
    padding: "8px 22px",
    borderRadius: "20px",
    border: "2px solid #ff758f",
    color: "#ff758f",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "14px",
  },
  registerBtn: {
    padding: "8px 22px",
    borderRadius: "20px",
    backgroundColor: "#ff758f",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "14px",
  },
  hero: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "80px 20px",
  },
  heroCard: {
    backgroundColor: "#ffffff",
    padding: "50px 40px",
    borderRadius: "24px",
    textAlign: "center",
    maxWidth: "520px",
    width: "100%",
    boxShadow: "0 8px 24px rgba(255, 182, 193, 0.3)",
  },
  cursiveTitle: {
    fontFamily: "'Dancing Script', cursive",
    color: "#a4133c",
    fontSize: "56px",
    fontWeight: "700",
    margin: "0 0 15px 0",
    lineHeight: "1.2",
  },
  subtitle: {
    color: "#555",
    fontSize: "15px",
    marginBottom: "30px",
    lineHeight: "1.5",
  },
  ctaGroup: {
    display: "flex",
    justifyContent: "center",
  },
  primaryBtn: {
    padding: "12px 36px",
    backgroundColor: "#ff4d6d",
    color: "#ffffff",
    borderRadius: "25px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "15px",
    boxShadow: "0 4px 12px rgba(255, 77, 109, 0.3)",
  },
};