import { Routes, Route, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import FooterAdmin from "./components/adminfooter.jsx";

// User pages
import Home from "./home/home.jsx";
import ReportIssue from "./new/Report.jsx";
import MyReports from "./myposts/Myreports.jsx";
import Profile from "./profile/Profile.jsx";
import Login from "./signup/Login.jsx";

// Admin pages
import DashboardAdmin from "./dashboardadmin/DashboardAdmin.jsx";
import Complaints from "./complaints/complaints.jsx";
import AdminAnalysis from "./analysis/AdminAnalysis.jsx";
import AdminProfile from "./adminprofile/AdminProfile.jsx";
import AdminLogin from "./Adminlogin/AdminLogin.jsx";
import AdminSignup from "./adminsignup/AdminSignup.jsx";
import UserSignup from "./signup/Signup.jsx";
import Navbar from "./components/Navbar";
import "./index.css";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* 👇 Add class here */}
      <div className="main-content pb-5">
        <Routes>
          {/* ---------- User Routes ---------- */}
          <Route path="/" element={<Home />} />
          <Route path="/newpost" element={<ReportIssue />} />
          <Route path="/mypost" element={<MyReports />} />
          <Route path="/signup" element={<UserSignup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile" element={<Profile />} />

          {/* ---------- Admin Routes ---------- */}
          <Route path="/admin" element={<DashboardAdmin />} />
          <Route path="/admin/complaints" element={<Complaints />} />
          <Route path="/admin/analysis" element={<AdminAnalysis />} />
          <Route path="/admin/profile" element={<AdminProfile />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/signup" element={<AdminSignup />} />
        </Routes>
      </div>

      {/* Footer */}
      {isAdminRoute ? <FooterAdmin /> : <Footer />}
    </div>
  );
}

export default App;
