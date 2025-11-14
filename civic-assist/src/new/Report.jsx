import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function ReportIssue() {
  const [formData, setFormData] = useState({
    image: null,
    description: "",
    location: "",
    category: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null); // <-- track logged-in user

  // ✅ Check session on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/me", {
          credentials: "include", // include session cookie
        });
        const data = await res.json();
        if (data.success) {
          setUser(data.user); // backend session verified ✅
        } else {
          window.location.href = "/login"; // redirect if not logged in
        }
      } catch (err) {
        console.error("Error checking session:", err);
        window.location.href = "/login";
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!user) {
    alert("Please log in before submitting a report.");
    window.location.href = "/login";
    return;
  }

  setSubmitting(true);

  try {
    // 🗺️ Try to get user's current GPS location
    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 10000,
      });
    });

    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    // 🧾 Prepare form data for backend
    const data = new FormData();
    data.append("imageUrl", formData.image);
    data.append("description", formData.description);
    data.append("category", formData.category);
    data.append("location[latitude]", latitude);
    data.append("location[longitude]", longitude);

    // ✅ Send request with session cookie
    const res = await fetch("http://localhost:5000/api/reports", {
      method: "POST",
      credentials: "include",
      body: data,
    });

    if (res.status === 401) {
      alert("Session expired. Please log in again.");
      window.location.href = "/login";
      return;
    }

    const result = await res.json();

    if (result.success) {
      alert("✅ Report submitted successfully!");
      setFormData({
        image: null,
        description: "",
        location: "",
        category: "",
      });
    } else {
      alert("❌ Failed to submit report: " + result.message);
    }
  } catch (error) {
    console.error("Error submitting report:", error);
    if (error.code === 1) {
      alert("Please allow location access to submit a report.");
    } else {
      alert("Something went wrong. Try again later.");
    }
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div
      className="container py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
      }}
    >
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <h3 className="text-center mb-4 text-primary fw-bold">
                Report a Civic Issue
              </h3>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Upload Image</label>
                  <input
                    type="file"
                    name="image"
                    accept="image/*"
                    className="form-control"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Description</label>
                  <textarea
                    name="description"
                    className="form-control"
                    rows="3"
                    placeholder="Describe the issue..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-control"
                    placeholder="Enter location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Category</label>
                  <select
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Road">🛣️ Road</option>
                    <option value="Streetlight">💡 Streetlight</option>
                    <option value="Water">💧 Water</option>
                    <option value="Sanitation">🚽 Sanitation</option>
                    <option value="Trash">🗑️ Trash</option>
                    <option value="Other">🔧 Other</option>
                  </select>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary fw-semibold rounded-pill py-2"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Report"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportIssue;
