.\venv\Scripts\Activate.ps1
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
from feature_extraction import extract_features

app = Flask(__name__)
CORS(app)

# Load model and scaler
model = joblib.load("phishing_model_16_features.pkl")
scaler = joblib.load("scaler.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    url = data.get("url", "")

    features = extract_features(url)
    features = scaler.transform([features])

    prediction = model.predict(features)[0]
    proba = model.predict_proba(features)[0]
    confidence = round(max(proba) * 100, 2)
    label = "phishing" if prediction == 1 else "legitimate"

    return jsonify({
        "result": label,
        "confidence": confidence
    })

if __name__ == "__main__":
    app.run(debug=True)