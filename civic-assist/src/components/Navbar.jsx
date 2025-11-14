import React, { useState, useEffect } from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown } from "react-bootstrap";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Fetch logged-in user from backend
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/me", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.success && data.user) {
          setUser(data.user);
        }
      } catch (err) {
        console.log("User not logged in");
      }
    };
    fetchUser();
  }, [location.pathname]);

  // ✅ Handle Logout
  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/api/users/logout", {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "60px",
        backgroundColor: "#fff",
        color: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        borderBottom: "1px solid #ddd",
        zIndex: 999,
      }}
    >
      {/* Logo */}
      <Link
  to="/"
  style={{
    textDecoration: "none",
    color: "black",
  }}
>
  <h2
    style={{
      fontWeight: "bold",
      fontSize: "1.3rem",
      margin: 0,
      cursor: "pointer",
    }}
  >
    Civic Assist
  </h2>
</Link>


       <Link
        to="/newpost"
        className={`text-success text-decoration-none text-center ${
          location.pathname === "/newpost" ? "fw-bold" : ""
        }`}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "16px",
        }}
      >
        <i className="bi bi-plus-square-fill fs-5"></i>
        <span>New Post</span>
      </Link>

      {/* Right Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          fontSize: "20px",
        }}
      >
        <FaBell
          title="Notifications"
          style={{ cursor: "pointer", color: "#000" }}
        />

        {/* ✅ Conditional Rendering */}
        {/* ✅ Conditional Rendering */}
{!user ? (
  <div style={{ display: "flex", gap: "10px" }}>
    
    <Link
      to="/login"
      style={{
        textDecoration: "none",
        color: "#000",
        border: "1px solid #000",
        padding: "6px 14px",
        borderRadius: "6px",
        fontSize: "15px",
        fontWeight: "500",
        transition: "0.2s",
      }}
    >
      Login
    </Link>

    <Link
      to="/signup"
      style={{
        textDecoration: "none",
        color: "#fff",
        backgroundColor: "#28a745",
        border: "1px solid #28a745",
        padding: "6px 14px",
        borderRadius: "6px",
        fontSize: "15px",
        fontWeight: "500",
        transition: "0.2s",
      }}
    >
      Signup
    </Link>
  </div>
) : (
  <div
  onClick={() => navigate("/profile")}
  style={{
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    color: "#000",
  }}
>
  <FaUserCircle size={24} />
 
</div>

)}

      </div>
    </nav>
  );
};

export default Navbar;
