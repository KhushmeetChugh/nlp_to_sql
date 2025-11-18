import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const location = useLocation();
  const chatEndRef = useRef(null);

  const db = location.state?.db;
  const admin = location.state?.admin;

  // Auto scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    // Fake bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: `Response for: ${input}` }
      ]);
    }, 600);

    setInput("");
  };

  // INLINE STYLES
  const styles = {
    pageContainer: {
      height: "100vh",
      width: "100vw",
      background: "#0b0b0b",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      boxSizing: "border-box",
    },

    card: {
      width: "90%",
      maxWidth: "900px",
      height: "90vh",
      background: "rgba(20, 20, 20, 0.6)",
      borderRadius: "18px",
      backdropFilter: "blur(14px)",
      boxShadow: "0 0 35px rgba(255, 45, 80, 0.25)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    },

    header: {
      padding: "20px",
      textAlign: "center",
      borderBottom: "1px solid rgba(255, 45, 80, 0.25)",
      color: "#ffe3e9",
      fontSize: "22px",
      fontWeight: "600",
    },

    chatArea: {
      flex: 1,
      overflowY: "auto",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },

    messageUser: {
      alignSelf: "flex-end",
      background: "#ff2b4f",
      color: "white",
      padding: "12px 16px",
      borderRadius: "12px",
      maxWidth: "70%",
      boxShadow: "0 0 10px rgba(255, 45, 80, 0.5)",
    },

    messageBot: {
      alignSelf: "flex-start",
      background: "rgba(255, 255, 255, 0.07)",
      color: "white",
      padding: "12px 16px",
      borderRadius: "12px",
      maxWidth: "70%",
      border: "1px solid rgba(255, 45, 80, 0.3)",
    },

    inputContainer: {
      padding: "18px",
      borderTop: "1px solid rgba(255, 45, 80, 0.25)",
      display: "flex",
      alignItems: "center",
      gap: "12px",
    },

    inputBox: {
      flex: 1,
      padding: "12px 15px",
      borderRadius: "10px",
      border: "1px solid rgba(255, 45, 80, 0.35)",
      background: "rgba(255, 255, 255, 0.08)",
      color: "white",
      outline: "none",
      fontSize: "16px",
    },

    sendBtn: {
      padding: "12px 22px",
      borderRadius: "10px",
      background: "rgba(255, 45, 80, 0.1)",
      border: "1px solid rgba(255, 45, 80, 0.5)",
      color: "#ff2b4f",
      cursor: "pointer",
      transition: "0.3s",
    },
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        
        {/* Header */}
        <div style={styles.header}>
          Chat — {db} | Admin: {admin}
        </div>

        {/* Chat Body */}
        <div style={styles.chatArea}>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              style={msg.sender === "user" ? styles.messageUser : styles.messageBot}
            >
              {msg.text}
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        {/* Input Area */}
        <div style={styles.inputContainer}>
          <input
            style={styles.inputBox}
            placeholder="Ask your NLP query..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          <button
            style={styles.sendBtn}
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
            onClick={sendMessage}
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default ChatPage;
