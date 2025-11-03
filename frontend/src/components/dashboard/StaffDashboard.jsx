import Navbar from "../layout/Navbar";

function StaffDashboard() {
  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h2>Welcome Staff!</h2>
        <p>Here you can view and manage borrow requests from students.</p>
      </div>
    </>
  );
}

export default StaffDashboard;
