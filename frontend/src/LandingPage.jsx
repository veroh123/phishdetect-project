import React from "react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      className="hero"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      <div className="hero-overlay">
        <div className="container hero-card">
          <div className="hero-left">
            <h1>AI Phishing Detection System</h1>
            <p className="lead">
              Detect phishing websites instantly. Paste any URL and our AI model will
              analyze URL structure and patterns to tell you if it’s suspicious.
            </p>
            <div className="hero-actions">
              <button className="btn primary" onClick={() => navigate("/scanner")}>
                Start Scanning
              </button>
              <button className="btn light" onClick={() => navigate("/about")}>
                Learn More
              </button>
            </div>
          </div>
          <div className="hero-right">
            <img src="/hero.jpg" alt="Cybersecurity" className="hero-image" />
          </div>
        </div>
      </div>

      <section className="how-it-works container">
        <h2>How it works</h2>
        <p className="center">
          We extract meaningful URL features (domain length, use of special chars, path
          tokens, etc.) and feed them to a trained machine learning model that classifies
          the link as <strong>Phishing</strong> or <strong>Legitimate</strong>.
        </p>

        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <h3>Enter URL</h3>
            <p>Paste the link you want to check.</p>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <h3>AI Analysis</h3>
            <p>Backend extracts features and predicts.</p>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <h3>Result</h3>
            <p>Get a clear prediction and confidence score.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
