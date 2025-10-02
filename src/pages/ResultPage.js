// src/components/ResultPage.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ResultPage.css";

const ResultPage = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedResult = localStorage.getItem("predictionResult");
    if (savedResult) {
      setResult(JSON.parse(savedResult));
      setLoading(false);
    }
  }, [navigate]);

  const getDiseaseInfo = (diseaseName) => {
    const diseaseInfo = {
      Nail_psoriasis: {
        description:
          "Psoriasis affecting the nails, causing pitting, discoloration, and thickening.",
        treatment:
          "Topical treatments, phototherapy, or systemic medications. Consult a dermatologist.",
      },
      "SJS-TEN": {
        description:
          "Stevens-Johnson Syndrome / Toxic Epidermal Necrolysis – a severe, life-threatening skin reaction.",
        treatment:
          "EMERGENCY. Seek immediate medical attention. Hospitalization required.",
      },
      Vitiligo: {
        description:
          "A condition where skin loses pigment, resulting in white patches.",
        treatment:
          "Topical corticosteroids, phototherapy, or cosmetic camouflage. Consult a dermatologist.",
      },
      acne: {
        description:
          "A common skin condition that occurs when hair follicles become clogged with oil and dead skin cells.",
        treatment:
          "Use over-the-counter treatments with benzoyl peroxide or salicylic acid. Maintain good skincare habits.",
      },
      hyperpigmentation: {
        description:
          "Darkening of skin due to excess melanin production, often from sun exposure or inflammation.",
        treatment:
          "Use sunscreen daily, and consider topical treatments like hydroquinone or retinoids.",
      },
    };

    return (
      diseaseInfo[diseaseName] || {
        description:
          "Please consult a dermatologist for proper diagnosis and treatment.",
        treatment:
          "Seek professional medical advice for accurate diagnosis and care.",
      }
    );
  };

  if (loading) {
    return (
      <div className="result-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Analyzing skin condition...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="result-page">
        <div className="error-container">
          <h2>No result found</h2>
          <p>Please go back and upload an image</p>
          <button onClick={() => navigate("/upload")}>Upload Image</button>
        </div>
      </div>
    );
  }

  const diseaseInfo = getDiseaseInfo(result.prediction);

  return (
    <div className="result-page">
      <div className="result-card">
        <h1>Predicted Skin Disease</h1>

        <div className="result-main">
          <div className="disease-name">{result.prediction}</div>

          <div className="disease-description">
            <h3>Description</h3>
            <p>{diseaseInfo.description}</p>
          </div>

          <div className="treatment-advice">
            <h3>Treatment Advice</h3>
            <p>{diseaseInfo.treatment}</p>
          </div>

          <div
            className="upload-another-button"
            style={{ marginTop: "20px", textAlign: "center" }}
          >
            <button onClick={() => navigate("/upload")}>
              Upload Another Photo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
