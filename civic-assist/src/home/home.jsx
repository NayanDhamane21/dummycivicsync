import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Button, Form, Spinner } from "react-bootstrap";
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaComment } from "react-icons/fa";
import axios from "axios";

const Home = () => {
  const [reports, setReports] = useState([]);
  const [liked, setLiked] = useState({});
  const [commentTexts, setCommentTexts] = useState({});
  const [loading, setLoading] = useState(true);

  // --- Fetch Reports from Backend ---
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reports");
        setReports(res.data.reports || []);
      } catch (error) {
        console.error("Error fetching reports:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // --- Handle Like ---
  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
    setReports((prevReports) =>
      prevReports.map((r) =>
        r._id === id
          ? { ...r, likes: liked[id] ? r.likes - 1 : r.likes + 1 }
          : r
      )
    );
  };

  // --- Handle Comment (store in DB) ---
  const handleComment = async (reportId) => {
    const text = commentTexts[reportId]?.trim();
    if (!text) return;

    try {
      const username = "guestUser"; // replace with actual logged-in username
      const res = await axios.post("http://localhost:5000/api/comments", {
        reportId,
        username,
        text,
      });

      // Update UI instantly
      setReports((prevReports) =>
        prevReports.map((r) =>
          r._id === reportId
            ? { ...r, comments: [...(r.comments || []), res.data.comment.text] }
            : r
        )
      );

      // Clear comment input for that specific report
      setCommentTexts((prev) => ({ ...prev, [reportId]: "" }));
    } catch (error) {
      console.error("Error adding comment:", error);
      alert("Failed to add comment");
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <Spinner animation="border" variant="success" />
      </div>
    );
  }

  return (
    <div
      className="container py-4"
      style={{
        backgroundColor: "white",
        minHeight: "100vh",
      }}
    >
      <h2 className="text-center mb-4 fw-bold text-success">Community Feed</h2>

      <div className="row justify-content-center">
        {reports.length === 0 ? (
          <p className="text-center text-muted">No reports found.</p>
        ) : (
          reports.map((report) => (
            <div key={report._id} className="col-md-4 col-sm-6 mb-4">
              <Card className="shadow-lg border-0 rounded-4">
                <Card.Img
                  variant="top"
                  src={`http://localhost:5000${report.imageUrl}`}
                  style={{
                    borderTopLeftRadius: "1rem",
                    borderTopRightRadius: "1rem",
                    height: "250px",
                    objectFit: "cover",
                  }}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x250?text=No+Image";
                  }}
                />
                <Card.Body>
                  <Card.Text className="text-secondary mb-2">
                    {report.description}
                  </Card.Text>
                  <p className="text-muted">
                    <FaMapMarkerAlt className="me-2 text-danger" />
                    {report.location?.address || "Unknown Location"}
                  </p>

                  <div className="d-flex justify-content-between align-items-center">
                    <Button
                      variant="light"
                      className="d-flex align-items-center"
                      onClick={() => toggleLike(report._id)}
                    >
                      {liked[report._id] ? (
                        <FaHeart className="text-danger me-2" />
                      ) : (
                        <FaRegHeart className="me-2" />
                      )}
                      {report.likes || 0}
                    </Button>

                    <Form
                      className="d-flex"
                      onSubmit={(e) => e.preventDefault()}
                    >
                      <Form.Control
                        type="text"
                        placeholder="Add comment..."
                        value={commentTexts[report._id] || ""}
                        onChange={(e) =>
                          setCommentTexts((prev) => ({
                            ...prev,
                            [report._id]: e.target.value,
                          }))
                        }
                        className="me-2"
                      />
                      <Button
                        variant="success"
                        onClick={() => handleComment(report._id)}
                      >
                        <FaComment />
                      </Button>
                    </Form>
                  </div>

                  <div className="mt-3">
                    {(report.comments || []).map((c, idx) => (
                      <p key={idx} className="small text-muted mb-1">
                        💬 {c}
                      </p>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
