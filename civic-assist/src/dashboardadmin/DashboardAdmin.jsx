import React from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import "bootstrap/dist/css/bootstrap.min.css";
import "./DashboardAdmin.css";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, ArcElement, CategoryScale, LinearScale, Tooltip, Legend);

const AdminDashboard = () => {
  const barData = {
    labels: ["Streetlight", "Potholes", "Garbage", "Water", "Noise"],
    datasets: [
      {
        label: "Complaints (Last 30 Days)",
        data: [50, 80, 40, 70, 30],
        backgroundColor: "#00ff88",
        borderRadius: 8,
      },
    ],
  };

  const doughnutData = {
    labels: ["Pending", "In Progress", "Resolved"],
    datasets: [
      {
        data: [40, 60, 33],
        backgroundColor: ["#ff4040", "#f4d03f", "#00ff88"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="admin-dashboard container mt-4">
      <h4 className="text-light fw-bold mb-4">Admin Dashboard</h4>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className="summary-card bg-dark text-light p-3 rounded-3">
            <h6>Total Complaints</h6>
            <h3>120</h3>
            <small className="text-success">+5% from last month</small>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="summary-card bg-dark text-light p-3 rounded-3">
            <h6>Pending</h6>
            <h3>30</h3>
            <small className="text-danger">-3% from last month</small>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="summary-card bg-dark text-light p-3 rounded-3">
            <h6>In-Progress</h6>
            <h3>45</h3>
            <small className="text-success">+3% from last month</small>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="summary-card bg-dark text-light p-3 rounded-3">
            <h6>Resolved</h6>
            <h3>27</h3>
            <small className="text-success">+8% from last month</small>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="chart-section row g-3">
        <div className="col-md-7">
          <div className="chart-card bg-dark p-3 rounded-3">
            <h6 className="text-light mb-3">Complaint Trends of Last 30 Days</h6>
            <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          </div>
        </div>
        <div className="col-md-5">
          <div className="chart-card bg-dark p-3 rounded-3">
            <h6 className="text-light mb-3">Complaint Resolution Overview</h6>
            <Doughnut data={doughnutData} />
            <p className="text-center text-secondary mt-3 mb-0">Total Complaints: 100</p>
          </div>
        </div>
      </div>

      {/* Top Complaint Categories */}
      <div className="top-categories mt-4">
        <h6 className="text-light mb-3">Top Complaint Categories</h6>
        <div className="bg-dark text-light p-3 mb-2 rounded-3">
          <strong>Garbage</strong>
          <p className="mb-1">120 complaints <span className="text-success">↑ 35% vs last week</span></p>
          <div className="progress" style={{ height: "5px" }}>
            <div className="progress-bar bg-success" style={{ width: "35%" }}></div>
          </div>
        </div>

        <div className="bg-dark text-light p-3 mb-2 rounded-3">
          <strong>Streetlight</strong>
          <p className="mb-1">80 complaints <span className="text-success">↑ 23% vs last week</span></p>
          <div className="progress" style={{ height: "5px" }}>
            <div className="progress-bar bg-info" style={{ width: "23%" }}></div>
          </div>
        </div>

        <div className="bg-dark text-light p-3 rounded-3">
          <strong>Potholes</strong>
          <p className="mb-1">60 complaints <span className="text-success">↑ 17% vs last week</span></p>
          <div className="progress" style={{ height: "5px" }}>
            <div className="progress-bar bg-warning" style={{ width: "17%" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
