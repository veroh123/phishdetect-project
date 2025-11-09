import React, { useState } from "react";

export default function Scanner() {
  const [url, setUrl] = useState("");
  const [prediction, setPrediction] = useState("");
  const [confidence, setConfidence] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!url) {
      setErrorMsg("Please enter a URL.");
      return;
    }

    setLoading(true);
    setPrediction("");
    setConfidence(null);

    try {
      const res = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Backend error: ${res.status} ${text}`);
      }

      const data = await res.json();

      // backend expected keys: result or prediction and confidence
      const resultText = data.result ?? data.prediction ?? data.label ?? "unknown";
      const conf = data.confidence ?? data.score ?? null;

      setPrediction(resultText);
      setConfidence(conf);
    } catch (err) {
      console.error(err);
      setErrorMsg("Error connecting to backend. Make sure backend is running at http://127.0.0.1:5000");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="scanner container">
      <h1>Website Phishing Scanner</h1>

      <form className="scanner-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter website URL (e.g. https://example.com)"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="input"
        />
        <button className="btn primary" type="submit" disabled={loading}>
          {loading ? "Scanning..." : "Scan Website"}
        </button>
      </form>

      {errorMsg && <div className="notice error">{errorMsg}</div>}

      {prediction && (
        <div className="result">
          <div className={`badge ${prediction.toLowerCase().includes("phish") ? "bad" : "good"}`}>
            {prediction.toUpperCase()}
          </div>
          {confidence !== null && (
            <div className="confidence">Confidence: {confidence}%</div>
          )}
        </div>
      )}

      <div style={{ marginTop: 20 }}>
        <a className="link" href="/">← Back to Home</a>
      </div>
    </div>
  );
}
