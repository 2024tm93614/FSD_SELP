import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import EquipmentList from "./components/equipment/EquipmentList";
import BorrowRequestForm from "./components/borrow/BorrowRequestForm";
import BorrowRequestList from "./components/borrow/BorrowRequestList";
import StudentDashboard from "./components/dashboard/StudentDashboard";
import Navbar from "./components/layout/Navbar";
import ToastProvider from "./components/common/ToastProvider";
import ProtectedRoute from "./components/common/ProtectedRoute";
import "./styles/Navbar.css";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="main-wrapper">
        <div className="content-box">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<EquipmentList />} />
            <Route path="/borrow" element={<BorrowRequestForm />} />
            <Route path="/requests" element={<BorrowRequestList />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
          </Routes>
        </div>
      </main>

    
      <ToastProvider />
    </Router>
  );
}

export default App;
