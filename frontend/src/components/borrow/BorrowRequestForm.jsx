// src/components/borrow/BorrowRequestForm.jsx
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../styles/Borrow.css";
import { toast } from "react-toastify";


function BorrowRequestForm() {
  const navigate = useNavigate();
  const [equipmentList, setEquipmentList] = useState([]);
  const [form, setForm] = useState({ equipmentId: "", purpose: "" });
  const [message, setMessage] = useState("");
  const studentName = localStorage.getItem("name");

  useEffect(() => {
    const fetchEquipment = async () => {
      try {
        const res = await axios.get("http://localhost:8081/api/equipment");
        const availableItems = res.data.filter((eq) => eq.available > 0);
        setEquipmentList(availableItems);
      } catch (err) {
        console.error("Error fetching equipment:", err);
      }
    };
    fetchEquipment();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8081/api/borrow", {
        ...form,
        studentName: studentName,
      });
      toast.success("Borrow request submitted successfully!✓");
      setMessage("✅ Borrow request submitted successfully!");
    } catch (err) {
      console.error("Error submitting request:", err);
       toast.error("Failed to submit request");
      setMessage("❌ Failed to submit request. Please try again.");
    }
  };

  return (
    <div className="borrow-container">
      <div className="borrow-card">
        <h2>Borrow Equipment</h2>

        {message ? (
          <>
            <p>{message}</p>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* ✅ Dropdown for available equipment */}
            <select
              name="equipmentId"
              value={form.equipmentId}
              onChange={handleChange}
              required
            >
              <option value="">-- Select Equipment --</option>
              {equipmentList.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.name} ({eq.category}) - Available: {eq.available}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="purpose"
              placeholder="Purpose of Use"
              value={form.purpose}
              onChange={handleChange}
              required
            />

            <button type="submit" className="btn btn-primary">
              Submit Request
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default BorrowRequestForm;
