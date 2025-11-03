// src/components/layout/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import "../../styles/Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="nav-top">
        <h1 className="nav-title">🎓 FSD Equipment Management</h1>
      </div>

      <div className="nav-bottom">
        {!role && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}

        {role === "STUDENT" && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/borrow">Borrow Equipment</Link>
            <Link to="/requests">My Requests</Link>
          </>
        )}

        {role === "ADMIN" && (
          <>
            <Link to="/admin">Manage Equipment</Link>
            <Link to="/requests">All Requests</Link>
          </>
        )}

        {role && (
          <>
            <span className="welcome-text">Hi, {name} 👋</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
