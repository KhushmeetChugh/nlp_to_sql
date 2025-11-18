import React from "react";
import { useNavigate } from "react-router-dom";
import "./selectdb.css";

function SelectDB() {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="title">Select Your Database</h1>
        <p className="subtitle">Choose an option to continue</p>

        <div className="btn-group">
          <button
            className="red-btn"
            onClick={() => navigate("/admin-login", { state: { db: "mysql" } })}
          >
            MySQL
          </button>

          <button
            className="red-btn"
            onClick={() => navigate("/admin-login", { state: { db: "mongodb" } })}
          >
            MongoDB
          </button>
        </div>
      </div>
    </div>
  );
}

export default SelectDB;
