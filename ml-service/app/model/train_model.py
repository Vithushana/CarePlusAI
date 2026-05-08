from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "elder_care_dataset.csv"
MODEL_PATH = BASE_DIR / "risk_model.joblib"
METRICS_PATH = BASE_DIR / "model_metrics.txt"


def generate_dataset(rows=1200, seed=42):
    rng = np.random.default_rng(seed)

    data = []

    for _ in range(rows):
        age = int(rng.integers(60, 96))
        mobility_score = int(rng.integers(1, 11))
        medication_missed_count = int(rng.integers(0, 8))
        sleep_hours = round(float(rng.uniform(3.0, 9.5)), 1)
        fall_history = int(rng.choice([0, 1], p=[0.72, 0.28]))
        mood_score = int(rng.integers(1, 11))
        appetite_score = int(rng.integers(1, 11))
        heart_rate = int(rng.integers(55, 115))
        systolic_bp = int(rng.integers(95, 180))
        pain_level = int(rng.integers(0, 11))

        risk_score = 0

        if age >= 80:
            risk_score += 2
        elif age >= 70:
            risk_score += 1

        if mobility_score <= 3:
            risk_score += 3
        elif mobility_score <= 6:
            risk_score += 1

        if medication_missed_count >= 4:
            risk_score += 3
        elif medication_missed_count >= 2:
            risk_score += 1

        if sleep_hours < 5:
            risk_score += 2

        if fall_history == 1:
            risk_score += 3

        if mood_score <= 3:
            risk_score += 2

        if appetite_score <= 3:
            risk_score += 2

        if heart_rate > 100:
            risk_score += 1

        if systolic_bp > 150:
            risk_score += 1

        if pain_level >= 7:
            risk_score += 2
        elif pain_level >= 4:
            risk_score += 1

        if risk_score >= 9:
            risk_level = "High"
        elif risk_score >= 5:
            risk_level = "Medium"
        else:
            risk_level = "Low"

        data.append({
            "age": age,
            "mobility_score": mobility_score,
            "medication_missed_count": medication_missed_count,
            "sleep_hours": sleep_hours,
            "fall_history": fall_history,
            "mood_score": mood_score,
            "appetite_score": appetite_score,
            "heart_rate": heart_rate,
            "systolic_bp": systolic_bp,
            "pain_level": pain_level,
            "risk_level": risk_level
        })

    return pd.DataFrame(data)


def train():
    df = generate_dataset()
    df.to_csv(DATA_PATH, index=False)

    X = df.drop(columns=["risk_level"])
    y = df["risk_level"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    model = RandomForestClassifier(
        n_estimators=160,
        random_state=42,
        class_weight="balanced"
    )

    model.fit(X_train, y_train)

    predictions = model.predict(X_test)
    accuracy = accuracy_score(y_test, predictions)
    report = classification_report(y_test, predictions)

    joblib.dump(model, MODEL_PATH)

    with open(METRICS_PATH, "w", encoding="utf-8") as f:
        f.write(f"Accuracy: {accuracy:.4f}\n\n")
        f.write(report)

    print("✅ Dataset saved:", DATA_PATH)
    print("✅ Model saved:", MODEL_PATH)
    print("✅ Metrics saved:", METRICS_PATH)
    print(f"✅ Accuracy: {accuracy:.4f}")


if __name__ == "__main__":
    train()
