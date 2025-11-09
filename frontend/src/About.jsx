import React from "react";

export default function About() {
  return (
    <div className="about container">
      <h1>About This Project</h1>

      <p>
        <strong>Project:</strong> AI Phishing Detection System<br/>
        <strong>What it solves:</strong> Detects phishing websites by analyzing URL structure and features,
        helping users avoid scams and credential theft.<br/>
        <strong>Technologies:</strong> React (frontend), Flask (backend), scikit-learn (Random Forest), joblib.
      </p>

      <h2>Model & Features</h2>
      <p>
        The backend extracts features such as URL length, presence of '@', number of dots,
        whether HTTPS is used, counts of special characters, keywords like "login" or "secure",
        and more. These features feed a Random Forest classifier trained on a labeled phishing dataset.
      </p>

      <h2>How to use</h2>
      <ol>
        <li>Start the backend server (Flask) at <code>http://127.0.0.1:5000</code>.</li>
        <li>Open this frontend and go to Scanner, paste a URL and click Scan.</li>
        <li>The model will return a result and a confidence score.</li>
      </ol>

      <h2>Contact</h2>
      <p>Built by Veronica — include this project on your CV and portfolio.</p>

      <a className="link" href="/">← Back to Home</a>
    </div>
  );
}
