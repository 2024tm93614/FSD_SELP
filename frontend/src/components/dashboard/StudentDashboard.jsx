// src/components/dashboard/StudentDashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../styles/Dashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    returned: 0,
  });

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8081/api/borrow/student/${name}`
        );
        const data = res.data;

        const total = data.length;
        const pending = data.filter((r) => r.status === "PENDING").length;
        const approved = data.filter((r) => r.status === "APPROVED").length;
        const returned = data.filter((r) => r.status === "RETURNED").length;

        setStats({ total, pending, approved, returned });
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      }
    };

    fetchRequests();
  }, [name]);

  return (
    <div className="dashboard-container">
      <h2>🎓 Welcome, {name}!</h2>
      <p>Your equipment borrowing summary:</p>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.total}</h3>
          <p>Total Requests</p>
        </div>
        <div className="stat-card pending">
          <h3>{stats.pending}</h3>
          <p>Pending</p>
        </div>
        <div className="stat-card approved">
          <h3>{stats.approved}</h3>
          <p>Approved</p>
        </div>
        <div className="stat-card returned">
          <h3>{stats.returned}</h3>
          <p>Returned</p>
        </div>
      </div>

      <div className="action-buttons">
        <button onClick={() => navigate("/borrow")}>Borrow Equipment</button>
        <button onClick={() => navigate("/requests")}>View My Requests</button>
      </div>
    </div>
  );
}

export default StudentDashboard;
