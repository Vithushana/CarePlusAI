from pathlib import Path

import joblib
import numpy as np
from fastapi import FastAPI
from pydantic import BaseModel, Field

MODEL_PATH = Path(__file__).parent / "model" / "risk_model.joblib"

app = FastAPI(title="CarePulse AI ML Service")


class RiskInput(BaseModel):
    age: int = Field(..., ge=50, le=110)
    mobility_score: int = Field(..., ge=1, le=10)
    medication_missed_count: int = Field(..., ge=0, le=30)
    sleep_hours: float = Field(..., ge=0, le=24)
    fall_history: int = Field(..., ge=0, le=1)
    mood_score: int = Field(..., ge=1, le=10)
    appetite_score: int = Field(..., ge=1, le=10)
    heart_rate: int = Field(..., ge=40, le=160)
    systolic_bp: int = Field(..., ge=80, le=220)
    pain_level: int = Field(..., ge=0, le=10)


def load_model():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            "Model file not found. Run: python app/model/train_model.py"
        )

    return joblib.load(MODEL_PATH)


model = load_model()


@app.get("/health")
def health():
    return {
        "status": "OK",
        "service": "CarePulse AI ML Service"
    }


@app.post("/predict-risk")
def predict_risk(data: RiskInput):
    features = np.array([[
        data.age,
        data.mobility_score,
        data.medication_missed_count,
        data.sleep_hours,
        data.fall_history,
        data.mood_score,
        data.appetite_score,
        data.heart_rate,
        data.systolic_bp,
        data.pain_level
    ]])

    prediction = model.predict(features)[0]
    probabilities = model.predict_proba(features)[0]
    confidence = float(max(probabilities))

    return {
        "risk_level": prediction,
        "confidence": round(confidence, 2)
    }
