import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AdminLogin() {
  const [id, setId] = useState("");
  const [pwd, setPwd] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const selectedDB = location.state?.db;

  const handleLogin = () => {
    navigate("/chat", { state: { db: selectedDB, admin: id } });
  };

  // INLINE CSS STYLES
  const styles = {
    pageContainer: {
      width: "100vw",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#0b0b0b",
    },

    card: {
      width: "420px",
      maxWidth: "90%",
      padding: "40px 35px",
      background: "rgba(20, 20, 20, 0.65)",
      borderRadius: "18px",
      backdropFilter: "blur(14px)",
      textAlign: "center",
      boxShadow: "0 0 35px rgba(255, 45, 80, 0.25)",
    },

    title: {
      fontSize: "28px",
      fontWeight: "600",
      color: "#ffe3e9",
      marginBottom: "12px",
    },

    subtitle: {
      color: "#c2aab0",
      marginBottom: "35px",
      fontSize: "16px",
    },

    inputBox: {
      width: "100%",
      maxWidth: "330px",
      padding: "14px",
      margin: "12px auto",
      display: "block",
      borderRadius: "10px",
      border: "1px solid rgba(255, 45, 80, 0.4)",
      background: "rgba(255, 255, 255, 0.08)",
      color: "white",
      fontSize: "16px",
      outline: "none",
    },

    button: {
      width: "100%",
      maxWidth: "330px",
      padding: "14px",
      margin: "50px auto 0",
      display: "block",
      borderRadius: "10px",
      border: "1px solid rgba(255, 45, 80, 0.4)",
      background: "rgba(255, 45, 80, 0.1)",
      color: "#ff2b4f",
      fontSize: "17px",
      cursor: "pointer",
      transition: "0.3s ease",
    },
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        <h1 style={styles.title}>Admin Login</h1>

        <p style={styles.subtitle}>
          Selected Database: <b>{selectedDB}</b>
        </p>

        <input
          type="text"
          placeholder="Admin ID"
          style={styles.inputBox}
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.inputBox}
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />

        <button
          style={styles.button}
          onMouseOver={(e) => {
            e.target.style.background = "#ff2b4f";
            e.target.style.color = "white";
            e.target.style.boxShadow = "0 0 17px rgba(255, 45, 80, 0.6)";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "rgba(255, 45, 80, 0.1)";
            e.target.style.color = "#ff2b4f";
            e.target.style.boxShadow = "none";
          }}
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default AdminLogin;
