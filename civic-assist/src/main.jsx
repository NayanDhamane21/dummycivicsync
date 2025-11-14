import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css";
import Dashboard from "./dashboardadmin/DashboardAdmin.jsx";
import AdminComplaints from "./complaints/complaints";
import AdminAnalysis from "./analysis/AdminAnalysis";

import AdminProfile from "./adminprofile/AdminProfile.jsx";


ReactDOM.createRoot(document.getElementById("root")).render(
  
    <BrowserRouter>
      <App />
    </BrowserRouter>
  
);
