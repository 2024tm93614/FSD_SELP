import { useState, useEffect } from "react";
import axios from "axios";
import "../../styles/Equipment.css";

function EquipmentForm({ item, onClose }) {
  const [form, setForm] = useState({
    name: "",
    category: "",
    conditionStatus: "GOOD",
    quantity: 1,
    available: 1,
  });

  useEffect(() => {
    if (item) setForm(item);
  }, [item]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (item) {
      await axios.put(`http://localhost:8081/api/equipment/${item.id}`, form);
    } else {
      await axios.post("http://localhost:8081/api/equipment", form);
    }
    onClose();
  };

  return (
    <div className="form-popup">
      <h3>{item ? "Edit Equipment" : "Add Equipment"}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Equipment Name</label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="e.g., Laptop, Projector"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            type="text"
            name="category"
            placeholder="e.g., Electronics, Sports"
            value={form.category}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="conditionStatus">Condition</label>
          <select
            id="conditionStatus"
            name="conditionStatus"
            value={form.conditionStatus}
            onChange={handleChange}
          >
            <option value="GOOD">Good</option>
            <option value="NEW">New</option>
            <option value="DAMAGED">Damaged</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Total Quantity</label>
          <input
            id="quantity"
            type="number"
            name="quantity"
            placeholder="Enter total items"
            value={form.quantity}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="available">Available Quantity</label>
          <input
            id="available"
            type="number"
            name="available"
            placeholder="Enter currently available items"
            value={form.available}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit">{item ? "Update" : "Save"}</button>
          <button
            type="button"
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EquipmentForm;
