// import { Link, useLocation } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "bootstrap-icons/font/bootstrap-icons.css";

// const Footer = () => {
//   const location = useLocation();

//   return (
//     <nav className="navbar navbar-dark bg-primary fixed-bottom">
//       <div className="container-fluid d-flex justify-content-around">
//         <Link
//           to="/"
//           className={`text-white text-center text-decoration-none ${location.pathname === "/" ? "fw-bold" : ""}`}
//         >
//           <i className="bi bi-house-door-fill fs-4"></i>
//           <div>Home</div>
//         </Link>

//         <Link
//           to="/newpost"
//           className={`text-white text-center text-decoration-none ${location. pathname === "/newpost" ? "fw-bold" : ""}`}
//         >
//           <i className="bi bi-plus-square-fill fs-4"></i>
//           <div>New Post</div>
//         </Link>

//         <Link
//           to="/mypost"
//           className={`text-white text-center text-decoration-none ${location.pathname === "/mypost" ? "fw-bold" : ""}`}
//         >
//           <i className="bi bi-file-earmark-text-fill fs-4"></i>
//           <div>My Posts</div>
//         </Link>

//         <Link
//           to="/profile"
//           className={`text-white text-center text-decoration-none ${location.pathname === "/profile" ? "fw-bold" : ""}`}
//         >
//           <i className="bi bi-person-fill fs-4"></i>
//           <div>Profile</div>
//         </Link> 

//         <Link
//           to="/admin/signup"
//           className={`text-white text-center text-decoration-none ${location.pathname === "/admin/signup" ? "fw-bold" : ""}`}
//         >
//           <i className="bi bi-person-fill fs-4"></i>
//           <div>admin</div>
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Footer;





// NEW FOOTER 
import React from "react";
import { FaInstagramSquare, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#f8f9fa",
        color: "#333",
        padding: "20px 0",
        textAlign: "center",
        borderTop: "1px solid #ddd",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
        {/* Social Icons */}
        <div style={{ display: "flex", gap: "15px", fontSize: "1.5rem" }}>
          <a href="#" style={{ color: "#333" }}><FaInstagramSquare /></a>
          <a href="#" style={{ color: "#333" }}><FaFacebook /></a>
          <a href="#" style={{ color: "#333" }}><FaTwitter /></a>
          <a href="#" style={{ color: "#333" }}><FaLinkedin /></a>
        </div>

        {/* Brand */}
        <div style={{ fontWeight: "bold", fontSize: "1rem" }}>
          &copy; Wanderlust
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "15px" }}>
          <a href="/privacy" style={{ color: "#333", textDecoration: "none" }}>Privacy</a>
          <a href="/terms" style={{ color: "#333", textDecoration: "none" }}>Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
