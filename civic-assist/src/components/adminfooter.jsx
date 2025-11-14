import { Link, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const adminFooter = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-dark bg-dark fixed-bottom">
      <div className="container-fluid d-flex justify-content-around">
        
        {/* Dashboard */}
        <Link
          to="/admin"
          className={`text-center text-decoration-none ${
            location.pathname === "/admin" ? "text-warning fw-bold" : "text-white"
          }`}
        >
          <i className="bi bi-speedometer2 fs-4"></i>
          <div>Dashboard</div>
        </Link>

        {/* Complaints */}
        <Link
          to="/admin/complaints"
          className={`text-center text-decoration-none ${
            location.pathname === "/admin/complaints" ? "text-warning fw-bold" : "text-white"
          }`}
        >
          <i className="bi bi-exclamation-octagon-fill fs-4"></i>
          <div>Complaints</div>
        </Link>

        {/* Analysis */}
        <Link
          to="/admin/analysis"
          className={`text-center text-decoration-none ${
            location.pathname === "/admin/analysis" ? "text-warning fw-bold" : "text-white"
          }`}
        >
          <i className="bi bi-graph-up-arrow fs-4"></i>
          <div>Analysis</div>
        </Link>

        {/* Profile */}
        <Link
          to="/admin/profile"
          className={`text-center text-decoration-none ${
            location.pathname === "/admin/profile" ? "text-warning fw-bold" : "text-white"
          }`}
        >
          <i className="bi bi-person-circle fs-4"></i>
          <div>Profile</div>
        </Link>
      </div>
    </nav>
  );
};

export default adminFooter;
