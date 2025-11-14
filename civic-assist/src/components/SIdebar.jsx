import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaPlusSquare,
  FaFileAlt,
  FaUser,
  FaBars,
} from "react-icons/fa";

const Sidebar = () => {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", icon: <FaHome />, label: "Home" },
    { path: "/newpost", icon: <FaPlusSquare />, label: "Report" },
    { path: "/mypost", icon: <FaFileAlt />, label: "My Posts" },
    { path: "/profile", icon: <FaUser />, label: "Profile" },
  ];

  return (
    <div
      style={{
        width: expanded ? "200px" : "70px",
        backgroundColor: "#fff",
        color: "#000",
        height: "100vh",
        borderRight: "1px solid #ddd",
        transition: "width 0.3s ease",
        position: "fixed",
        top: "60px", // below navbar
        left: 0,
        paddingTop: "10px",
        zIndex: 998,
      }}
    >
      {/* Toggle Button */}
      <div
        style={{
          display: "flex",
          justifyContent: expanded ? "flex-end" : "center",
          alignItems: "center",
          padding: "10px 15px",
          cursor: "pointer",
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <FaBars size={22} />
      </div>

      {/* Navigation Links */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              color: location.pathname === item.path ? "#000" : "#555",
              fontWeight: location.pathname === item.path ? "600" : "normal",
              padding: "10px 20px",
              borderRadius: "10px",
              backgroundColor:
                location.pathname === item.path ? "#f2f2f2" : "transparent",
              transition: "0.2s ease",
            }}
          >
            <span style={{ fontSize: "20px", marginRight: expanded ? "15px" : "0" }}>
              {item.icon}
            </span>
            {expanded && <span style={{ fontSize: "15px" }}>{item.label}</span>}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
