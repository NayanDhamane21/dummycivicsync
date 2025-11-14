import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Badge, Spinner } from "react-bootstrap";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const MyReports = () => {
  const [myReports, setMyReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Fetch reports for the logged-in user (session-based)
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/me", {
          method: "GET",
          credentials: "include", // 👈 include session cookie
        });

        const userData = await res.json();

        if (!userData.success || !userData.user) {
          // 👈 Not logged in — redirect to login page
          navigate("/login");
          return;
        }

        // ✅ Now fetch reports for the current logged-in user
        const reportRes = await fetch(
          `http://localhost:5000/api/users/${userData.user.username}/reports`,
          {
            credentials: "include",
          }
        );

        const reportData = await reportRes.json();
        if (reportData.success) {
          setMyReports(reportData.reports);
        } else {
          console.error("Failed to load reports:", reportData.message);
        }
      } catch (error) {
        console.error("Error fetching user reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [navigate]);

  // --- Badge color function ---
  const getStatusBadge = (status) => {
    switch (status) {
      case "Resolved":
        return "success";
      case "In Progress":
        return "warning";
      default:
        return "secondary";
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="success" />
        <h5 className="mt-3">Loading your reports...</h5>
      </div>
    );
  }

  return (
    <div
      className="container py-4"
      style={{
        background: "linear-gradient(to bottom right, #e8f5e9, #a5d6a7)",
        minHeight: "100vh",
      }}
    >
      <h2 className="text-center mb-4 fw-bold text-success">My Reports</h2>

      {myReports.length === 0 ? (
        <div className="text-center text-muted mt-5">
          <h5>No reports submitted yet.</h5>
          <p>Once you report an issue, it will appear here.</p>
        </div>
      ) : (
        <div className="row justify-content-center">
          {myReports.map((report) => (
            <div key={report._id} className="col-md-6 mb-4">
              <Card className="shadow-lg border-0 rounded-4">
                <Card.Img
                  variant="top"
                  src={
                    report.imageUrl?.startsWith("/uploads/")
                      ? `http://localhost:5000${report.imageUrl}`
                      : report.imageUrl
                  }
                  style={{
                    borderTopLeftRadius: "1rem",
                    borderTopRightRadius: "1rem",
                    height: "250px",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/800x250.png?text=No+Image";
                  }}
                />
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="text-success fw-semibold mb-0">
                      {report.category}
                    </h5>
                    <Badge bg={getStatusBadge(report.status)} className="px-3 py-2">
                      {report.status}
                    </Badge>
                  </div>
                  <Card.Text className="text-secondary mb-2">
                    {report.description}
                  </Card.Text>
                 <p className="text-muted mb-0">
                 <FaMapMarkerAlt className="me-2 text-danger" />
                 {report.location?.address
                 ? report.location.address
                 : report.location
                 ? `Lat: ${report.location.latitude?.toFixed(4)}, Lng: ${report.location.longitude?.toFixed(4)}`
                   : "Location not provided"}
                  </p>

                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReports;
