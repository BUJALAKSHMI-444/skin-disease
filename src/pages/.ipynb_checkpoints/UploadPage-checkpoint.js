// src/components/UploadPage.js
import React, { useState, useEffect } from "react";
import "./UploadPage.css";
import { useNavigate } from "react-router-dom";

function UploadPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (!loggedInUser) {
      if (users.length > 0) {
        alert("Please login to upload.");
        navigate("/login");
      } else {
        alert("Please register to upload.");
        navigate("/");
      }
    } else {
      setUser(loggedInUser);
    }
  }, [navigate]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleResult = async () => {
    if (!selectedFile) return alert("Please select a file first.");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", selectedFile);
    if (user?.email) {
      formData.append("email", user.email);
    }

    try {
      const response = await fetch("http://16.170.204.250:5000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Prediction failed");
      }

      const data = await response.json();

      // Save for ResultPage
      localStorage.setItem("predictionResult", JSON.stringify(data));

      // Save to predictions array for Admin/User dashboard including uploaded image
      const existingPredictions = JSON.parse(localStorage.getItem("predictions")) || [];

      // Convert image to base64 if not already done
      let imageBase64 = preview; // preview already contains base64 string

      const newPrediction = {
        ...data,
        email: user?.email || "guest@example.com",
        timestamp: new Date().toLocaleString(),
        image: imageBase64, // store uploaded image
      };

      localStorage.setItem(
        "predictions",
        JSON.stringify([newPrediction, ...existingPredictions])
      );

      navigate("/result");
    } catch (error) {
      alert("Error connecting to server or prediction failed");
      console.error("Prediction error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grad-wrapper-bg">
      <div className="upload-container" id="upload-section">
        <div className="upload-box">
          <h2>Upload Your Skin Disease Photo</h2>

          {preview && (
            <div className="image-preview">
              <img src={preview} alt="Selected skin" />
            </div>
          )}

          <div className="input-group">
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {selectedFile && (
              <p className="filename">Selected: {selectedFile.name}</p>
            )}
          </div>

          <button
            className="upload-btn"
            onClick={handleResult}
            disabled={loading}
          >
            {loading ? "Processing..." : "Get Result"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default UploadPage;
