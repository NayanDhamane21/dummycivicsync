import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const AdminComplaints = () => {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const complaints = [
    {
      id: "#12345",
      location: "123, MG Road, Bangalore",
      user: "@Priya_Sharma",
      status: "Pending",
    },
    {
      id: "#67890",
      location: "456, Gachibowli, Hyderabad",
      user: "@Rohan_Singh",
      status: "InProgress",
    },
    {
      id: "#24680",
      location: "789, Connaught Place, New Delhi",
      user: "@Neha_Verma",
      status: "Resolved",
    },
    {
      id: "#13579",
      location: "101, Marine Drive, Mumbai",
      user: "@Amit_Patel",
      status: "Pending",
    },
    {
      id: "#97531",
      location: "55, Sector 18, Noida",
      user: "@Ravi_Kumar",
      status: "InProgress",
    },
  ];

  const getBadgeColor = (status) => {
    switch (status) {
      case "Pending":
        return "#FFD600";
      case "InProgress":
        return "#2196F3";
      case "Resolved":
        return "#00E676";
      default:
        return "#BDBDBD";
    }
  };

  const filteredComplaints = complaints.filter(
    (c) =>
      (filter === "All" || c.status === filter) &&
      c.id.toLowerCase().includes(search.toLowerCase())
  );

  const darkCardStyle = {
    backgroundColor: "#1e1e1e",
    color: "#fff",
    borderRadius: "12px",
    padding: "15px",
    marginBottom: "15px",
  };

  const buttonStyle = (status) => ({
    backgroundColor: filter === status ? "#00E676" : "#2e2e2e",
    color: filter === status ? "#000" : "#fff",
    border: "none",
    borderRadius: "20px",
    padding: "6px 16px",
    fontWeight: 500,
  });

  return (
    <div
      className="container py-4"
      style={{ backgroundColor: "#121212", minHeight: "100vh" }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-white fw-bold">Complaints</h3>
        <input
          type="text"
          placeholder="Search Complaint ID"
          className="form-control w-25 bg-dark text-white border-0"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="d-flex gap-2 mb-4">
        {["All", "Pending", "InProgress", "Resolved"].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            style={buttonStyle(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Complaint List */}
      {filteredComplaints.map((complaint, index) => (
        <div key={index} style={darkCardStyle}>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="fw-bold text-white mb-1">
                Complaint ID: {complaint.id}
              </h6>
              <p className="text-secondary mb-1">
                Location: {complaint.location}
              </p>
              <p className="text-secondary mb-0">
                User: {complaint.user}
              </p>
            </div>
            <span
              style={{
                backgroundColor: getBadgeColor(complaint.status),
                color: "#000",
                borderRadius: "8px",
                padding: "5px 10px",
                fontWeight: "bold",
                fontSize: "0.8rem",
              }}
            >
              {complaint.status}
            </span>
          </div>
        </div>
      ))}

      {filteredComplaints.length === 0 && (
        <p className="text-center text-secondary mt-5">No complaints found.</p>
      )}
    </div>
  );
};

export default AdminComplaints;
