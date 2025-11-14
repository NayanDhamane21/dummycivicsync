import React, { useState, useEffect } from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/me", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.success) {
          setUser(data.user);
        } else {
          navigate("/login");
        }
      } catch (err) {
        console.error(err);
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  if (loading) return <p>Loading profile...</p>;
  if (!user) return <p>User not found.</p>;

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : "-";

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
      }}
    >
      <Card
        className="shadow-lg p-4 rounded-4"
        style={{ width: "90%", maxWidth: "600px", background: "white", border: "none" }}
      >
        <div className="text-center mb-4">
          <img
            src={
              user.avatar ||
              "https://cdn-icons-png.flaticon.com/512/149/149071.png"
            }
            alt="User Avatar"
            className="rounded-circle shadow"
            width="120"
            height="120"
          />
          <h3 className="mt-3 fw-bold text-primary">{user.username || "-"}</h3>
          <p className="text-muted">Joined: {joinedDate}</p>
        </div>

        {/* ✅ My Posts + Logout buttons */}
        <div className="text-center mt-4 d-flex justify-content-center gap-3">
          <Button
            variant="info"
            className="px-4 rounded-pill"
            onClick={() => navigate("/mypost")}
          >
            My Posts
          </Button>

          <Button
            variant="danger"
            className="px-4 rounded-pill"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
