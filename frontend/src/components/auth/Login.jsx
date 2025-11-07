import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/Auth.css"; 
import { toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "STUDENT") navigate("/dashboard");
    else if (role === "ADMIN") navigate("/admin");
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post("http://localhost:8081/api/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);

      //alert(`Welcome ${res.data.name}! Logged in as ${res.data.role}`);
      toast.success(`Welcome ${res.data.name}! Logged in as ${res.data.role}`);

      if (res.data.role === "STUDENT") navigate("/dashboard");
      else if (res.data.role === "ADMIN") navigate("/admin");
      else navigate("/login");
    } catch (err) {
      console.error("Login error:", err);
      //setError("Invalid email or password. Please try again.");
      toast.error("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>

        {}
        {error && <p className="error-text">{error}</p>}

        <p className="switch-text">
          Don’t have an account?{" "}
          <Link to="/signup" className="link">
            Signup here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
