// src/components/Admin.js
import React, { useEffect, useState } from "react";
import "./Admin.css";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [lastUserLogin, setLastUserLogin] = useState(null);
  const [expandedUser, setExpandedUser] = useState(null);
  const [predictions, setPredictions] = useState([]);

  const modelMetrics = {
    trainingAccuracy: "97.47%",
    validationAccuracy: "91.9%",
    trainingLoss: "7.10%",
    validationLoss: "9.1%",
    precision: "89.5%",
    recall: "92.3%",
    f1Score: "90.8%",
  };

  useEffect(() => {
    try {
      // Get all users (excluding admin if stored in same list)
      const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
      const filteredUsers = storedUsers.filter((u) => u.role !== "admin");
      setUsers(Array.isArray(filteredUsers) ? filteredUsers : []);

      // Last logged-in user (ignore admin)
      const lastLogin = JSON.parse(localStorage.getItem("loggedInUser")) || null;
      if (lastLogin && lastLogin.role !== "admin") {
        setLastUserLogin(lastLogin);
      }

      // Predictions from localStorage
      const storedPredictions = JSON.parse(localStorage.getItem("predictions")) || [];
      storedPredictions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      setPredictions(storedPredictions);
    } catch (error) {
      console.error("Error reading localStorage:", error);
      setUsers([]);
      setLastUserLogin(null);
      setPredictions([]);
    }
  }, []);

  const handleDeleteUser = (email) => {
    const filteredUsers = users.filter((user) => user.email !== email);
    setUsers(filteredUsers);
    localStorage.setItem("users", JSON.stringify(filteredUsers));

    if (lastUserLogin?.email === email) {
      setLastUserLogin(null);
    }

    // Delete user's predictions
    const remainingPredictions = predictions.filter((p) => p.email !== email);
    setPredictions(remainingPredictions);
    localStorage.setItem("predictions", JSON.stringify(remainingPredictions));
  };

  const toggleHistory = (email) => {
    setExpandedUser(expandedUser === email ? null : email);
  };

  const getUserUploads = (email) => {
    return predictions.filter((p) => p.email === email);
  };

  return (
    <div className="admin-container">
      <h1>Welcome, Admin 👋</h1>
      

      {/* System Info */}
      <section className="admin-section system-info">
        <h3>System Info</h3>
        <p>Total Registered Users: <strong>{users?.length || 0}</strong></p>
        <p>Last User Login: <strong>{lastUserLogin?.fullName || "No user logged in yet"}</strong></p>
        <p>Website Status: <strong>Online</strong></p>
      </section>

      {/* Model Metrics */}
      <section className="admin-section model-info">
        <h3>MobileNetV2 Model Metrics</h3>
        <p>Training Accuracy: <strong>{modelMetrics.trainingAccuracy}</strong></p>
        <p>Validation Accuracy: <strong>{modelMetrics.validationAccuracy}</strong></p>
        <p>Training Loss: <strong>{modelMetrics.trainingLoss}</strong></p>
        <p>Validation Loss: <strong>{modelMetrics.validationLoss}</strong></p>
        <p>Precision: <strong>{modelMetrics.precision}</strong></p>
        <p>Recall: <strong>{modelMetrics.recall}</strong></p>
        <p>F1 Score: <strong>{modelMetrics.f1Score}</strong></p>
        <p>Total Predictions Made: <strong>{predictions.length}</strong></p>
      </section>

      {/* User Management */}
      <section className="admin-section user-management">
        <h3>User Management</h3>
        {users?.length === 0 ? (
          <p>No registered users.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <React.Fragment key={index}>
                  <tr>
                    <td>
                      {user?.photo ? (
                        <img src={user.photo} alt={user.fullName || "User"} className="user-photo" />
                      ) : (
                        <div className="user-initial">
                          {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                      )}
                    </td>
                    <td>{user?.fullName || "Unknown"}</td>
                    <td>{user?.email || "Unknown"}</td>
                    <td>
                      <button className="delete-btn" onClick={() => handleDeleteUser(user?.email)}>Delete</button>
                      <button className="history-btn" onClick={() => toggleHistory(user?.email)}>
                        {expandedUser === user?.email ? "Hide History" : "View History"}
                      </button>
                    </td>
                  </tr>

                  {expandedUser === user?.email && (
                    <tr>
                      <td colSpan="4">
                        {getUserUploads(user.email).length > 0 ? (
                          <table className="history-table">
                            <thead>
                              <tr>
                                <th>Prediction</th>
                                <th>Class Probabilities</th>
                                <th>Confidence</th>
                                <th>Timestamp</th>
                              </tr>
                            </thead>
                            <tbody>
                              {getUserUploads(user.email).map((upload, idx) => {
                                const probs = upload.probabilities || upload.all_predictions;
                                return (
                                  <tr key={idx}>
                                    <td>{upload.prediction}</td>
                                    <td>
                                      {probs ? (
                                        <ul style={{ paddingLeft: "15px", margin: 0 }}>
                                          {Object.entries(probs).map(([cls, prob]) => (
                                            <li key={cls}>{cls}: {(prob * 100).toFixed(2)}%</li>
                                          ))}
                                        </ul>
                                      ) : "N/A"}
                                    </td>
                                    <td>{upload.confidence ? `${(upload.confidence * 100).toFixed(2)}%` : "N/A"}</td>
                                    <td>{upload.timestamp}</td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        ) : <p>No uploads found for this user.</p>}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};

export default Admin;
