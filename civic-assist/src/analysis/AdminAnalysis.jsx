import React from "react";
import { Bar, Line, Doughnut, Pie } from "react-chartjs-2";
import "bootstrap/dist/css/bootstrap.min.css";
import "./AdminAnalysis.css";
import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const AdminAnalysis = () => {
  // Monthly Complaints (Line Chart)
  const monthlyData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    datasets: [
      {
        label: "Total Complaints",
        data: [80, 100, 70, 90, 120, 150, 130, 160, 140, 155],
        borderColor: "#00ff88",
        backgroundColor: "rgba(0,255,136,0.1)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Complaint Type Distribution (Pie Chart)
  const typeData = {
    labels: ["Potholes", "Streetlight", "Garbage", "Water", "Noise"],
    datasets: [
      {
        data: [30, 20, 25, 15, 10],
        backgroundColor: ["#36A2EB", "#FF6384", "#FFCE56", "#4BC0C0", "#9966FF"],
        borderWidth: 0,
      },
    ],
  };

  // Resolution Performance (Bar Chart)
  const performanceData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [
      {
        label: "Resolved",
        data: [50, 70, 90, 100],
        backgroundColor: "#00ff88",
        borderRadius: 8,
      },
      {
        label: "Pending",
        data: [40, 35, 30, 25],
        backgroundColor: "#ff4040",
        borderRadius: 8,
      },
    ],
  };

  // Admin Efficiency (Doughnut)
  const efficiencyData = {
    labels: ["Quick Responses", "Delayed Responses", "Unattended"],
    datasets: [
      {
        data: [60, 25, 15],
        backgroundColor: ["#00ff88", "#f4d03f", "#ff4040"],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="analysis-page container mt-4">
      <h4 className="text-light fw-bold mb-4">Complaint Analysis</h4>

      {/* Row 1 */}
      <div className="row g-3 mb-4">
        <div className="col-md-7">
          <div className="chart-box bg-dark p-3 rounded-3">
            <h6 className="text-light mb-3">Monthly Complaint Trends</h6>
            <Line data={monthlyData} />
          </div>
        </div>
        <div className="col-md-5">
          <div className="chart-box bg-dark p-3 rounded-3">
            <h6 className="text-light mb-3">Complaint Type Distribution</h6>
            <Pie data={typeData} />
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="row g-3 mb-4">
        <div className="col-md-7">
          <div className="chart-box bg-dark p-3 rounded-3">
            <h6 className="text-light mb-3">Resolution Performance</h6>
            <Bar data={performanceData} />
          </div>
        </div>
        <div className="col-md-5">
          <div className="chart-box bg-dark p-3 rounded-3">
            <h6 className="text-light mb-3">Admin Efficiency Overview</h6>
            <Doughnut data={efficiencyData} />
          </div>
        </div>
      </div>

      {/* Summary Insights */}
      <div className="bg-dark text-light p-3 rounded-3">
        <h6>Insights</h6>
        <ul className="text-secondary small">
          <li>Pothole complaints have increased by <span className="text-warning">15%</span> this month.</li>
          <li>Resolution rate improved by <span className="text-success">8%</span> from last week.</li>
          <li>Average response time: <span className="text-info">3.2 hours</span>.</li>
          <li>Most reported area: <span className="text-danger">Andheri, Mumbai</span>.</li>
        </ul>
      </div>
    </div>
  );
};

export default AdminAnalysis;
