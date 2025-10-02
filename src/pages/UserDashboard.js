// src/components/UserDashboard.js
import React, { useEffect, useState } from "react";
import "./UserDashboard.css";

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [uploads, setUploads] = useState([]);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedInUser);

    const allPredictions = JSON.parse(localStorage.getItem("predictions")) || [];
    const userUploads = allPredictions.filter((p) => p.email === loggedInUser?.email);
    setUploads(userUploads);
  }, []);

  const handleDeleteUpload = (timestamp) => {
    const filteredUploads = uploads.filter((u) => u.timestamp !== timestamp);
    setUploads(filteredUploads);

    const allPredictions = JSON.parse(localStorage.getItem("predictions")) || [];
    const updatedPredictions = allPredictions.filter(
      (p) => !(p.email === user.email && p.timestamp === timestamp)
    );
    localStorage.setItem("predictions", JSON.stringify(updatedPredictions));
  };

  if (!user) {
    return (
      <div className="dashboard-container">
        <p>Please login to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h1>Take a look at your Skin Analysis Timeline, {user.fullName || user.name}</h1>

      {uploads.length === 0 ? (
        <p>No uploads found.</p>
      ) : (
        <div className="upload-history">
          <table>
            <thead>
              <tr>
                <th>Uploaded Image</th>
                <th>Prediction</th>
                <th>Timestamp</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {uploads.map((upload, idx) => (
                <tr key={idx}>
                  <td>
                    {upload.image ? (
                      <img src={upload.image} alt="Skin Upload" className="uploaded-img" />
                    ) : (
                      "N/A"
                    )}
                  </td>
                  <td>{upload.prediction}</td>
                  <td>{upload.timestamp}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteUpload(upload.timestamp)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
