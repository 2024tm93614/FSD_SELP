import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/Equipment.css";
import EquipmentForm from "./EquipmentForm";

function EquipmentList() {
  const [equipment, setEquipment] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState("");
  const [filterAvailable, setFilterAvailable] = useState("ALL");

  const fetchEquipment = async () => {
    const res = await axios.get("http://localhost:8081/api/equipment");
    setEquipment(res.data);
    setFiltered(res.data);
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  useEffect(() => {
    let result = equipment;

    if (search.trim() !== "") {
      result = result.filter(
        (eq) =>
          eq.name.toLowerCase().includes(search.toLowerCase()) ||
          eq.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filterAvailable === "AVAILABLE") {
      result = result.filter((eq) => eq.available > 0);
    } else if (filterAvailable === "UNAVAILABLE") {
      result = result.filter((eq) => eq.available === 0);
    }

    setFiltered(result);
  }, [search, filterAvailable, equipment]);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8081/api/equipment/${id}`);
    fetchEquipment();
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditItem(null);
    fetchEquipment();
  };

  return (
    <div className="dashboard">
      <h2>Equipment Management</h2>

      {/* 🔹 Search and Filter Bar */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterAvailable}
          onChange={(e) => setFilterAvailable(e.target.value)}
        >
          <option value="ALL">All</option>
          <option value="AVAILABLE">Available</option>
          <option value="UNAVAILABLE">Unavailable</option>
        </select>

        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Add Equipment
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && <EquipmentForm item={editItem} onClose={handleFormClose} />}

      {/* Table */}
      <table className="equipment-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Condition</th>
            <th>Quantity</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((eq) => (
              <tr key={eq.id}>
                <td>{eq.name}</td>
                <td>{eq.category}</td>
                <td>{eq.conditionStatus}</td>
                <td>{eq.quantity}</td>
                <td>{eq.available}</td>
                <td>
                  <button onClick={() => handleEdit(eq)}>Edit</button>{" "}
                  <button onClick={() => handleDelete(eq.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center", color: "#777" }}>
                No equipment found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EquipmentList;
