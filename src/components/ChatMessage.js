import React from "react";
import "../styles/chat.css";

export default function ChatMessage({ sender, text }) {
  return (
    <div className={`message-row ${sender}`}>
      <div className={`message-bubble ${sender}`}>
        {text}
      </div>
    </div>
  );
}
