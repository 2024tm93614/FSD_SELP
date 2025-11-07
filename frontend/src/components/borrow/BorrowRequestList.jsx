import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../../styles/Equipment.css";

function BorrowRequestList() {
  const [requests, setRequests] = useState([]);
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get("http://localhost:8081/api/borrow");
        let all = res.data;

        if (role === "STUDENT") {
          all = all.filter((r) => r.studentName === name);
        }

        setRequests(all);
      } catch (err) {
        console.error("Error fetching requests:", err);
        toast.error("Failed to load borrow requests!");
      }
    };

    fetchRequests();
  }, [name, role]);

  const handleAction = async (id, action) => {
    try {
      const res = await axios.put(
        `http://localhost:8081/api/borrow/${id}/status?status=${action.toUpperCase()}`
      );
      const updated = res.data;

      setRequests((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, status: updated.status } : r
        )
      );

      // ✅ Show toast message after email mock
      if (action === "APPROVED") {
        toast.success(
          `✅ Request approved! Email sent to ${updated.studentName} (${updated.email})`
        );
      } else if (action === "REJECTED") {
        toast.info(
          `⚠️ Request rejected! Email sent to ${updated.studentName}`
        );
      } else if (action === "RETURNED") {
        toast.success(
          `📩 Equipment marked returned! Email sent to ${updated.studentName}`
        );
      }
    } catch (err) {
      console.error(`Error updating request ${id}:`, err);
      toast.error("Error processing request. Please try again.");
    }
  };

  return (
    <div className="dashboard">
      <h2>{role === "STUDENT" ? "My Borrow Requests" : "All Borrow Requests"}</h2>

      {requests.length === 0 ? (
        <p>No requests found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Equipment</th>
              <th>Category</th>
              <th>Student</th>
              <th>Status</th>
              {role !== "STUDENT" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {requests.map((req) => (
              <tr key={req.id}>
                <td>{req.id}</td>
                <td>{req.equipmentName}</td>
                <td>{req.category}</td>
                <td>{req.studentName}</td>
                <td>{req.status}</td>
                {role !== "STUDENT" && (
                  <td>
                    <button
                      className="btn btn-primary"
                      onClick={() => handleAction(req.id, "APPROVED")}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleAction(req.id, "REJECTED")}
                      style={{ marginLeft: "0.5rem", background: "crimson" }}
                    >
                      Reject
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleAction(req.id, "RETURNED")}
                      style={{ marginLeft: "0.5rem", background: "green" }}
                    >
                      Mark Returned
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BorrowRequestList;
