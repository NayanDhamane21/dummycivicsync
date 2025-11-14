import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminProfile.css";

axios.defaults.withCredentials = true;

const AdminProfile = () => {
  const [admin, setAdmin] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/admins/profile")
      .then(res => setAdmin(res.data.admin))
      .catch(() => window.location.href = "/admin/login");
  }, []);

  if (!admin) return <p className="text-light">Loading...</p>;

  return (
    <div className="admin-profile container py-4">
      <h4 className="text-light fw-bold mb-4">Admin Profile</h4>

      {/* Profile Card */}
      <div className="card bg-dark text-light rounded-4 border-0 p-3 mb-4 shadow-sm">
        <div className="d-flex align-items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Admin Avatar"
            className="admin-avatar me-3"
          />
          <div>
            <h5 className="mb-1">{admin.name}</h5>
            <p className="text-secondary mb-0">{admin.department} Department</p>
            <small className="text-muted">Joined {new Date(admin.createdAt).toLocaleDateString()}</small>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="card bg-dark text-light rounded-4 border-0 p-3 mb-4 shadow-sm">
        <h6 className="text-light mb-3">Personal Information</h6>
        <div className="info-grid">
          <div><strong>Email:</strong> <span>{admin.email}</span></div>
          <div><strong>Department:</strong> <span>{admin.department}</span></div>
        </div>
      </div>

      {/* Buttons */}
      <div className="d-flex justify-content-between mt-4">
        <button className="btn btn-outline-light px-4">Edit Profile</button>
        <button
          className="btn btn-danger px-4"
          onClick={async () => {
            await axios.post("http://localhost:5000/api/admins/logout");
            window.location.href = "/admin/login";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminProfile;
