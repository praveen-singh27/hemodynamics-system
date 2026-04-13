"""
FastAPI backend for Clinical Risk Prediction Model
Place your .pkl file in the models/ directory

Setup:
1. Install dependencies: pip install fastapi uvicorn scikit-learn numpy pandas
2. Place your trained model as: models/risk_model.pkl
3. Run: uvicorn app:app --reload --host localhost --port 8000
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np
import os

app = FastAPI()

# Add CORS middleware to allow requests from Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained ML model
MODEL_PATH = "models/risk_model.pkl"

if os.path.exists(MODEL_PATH):
    with open(MODEL_PATH, "rb") as f:
        model = pickle.load(f)
    print(f"✓ Model loaded from {MODEL_PATH}")
else:
    print(f"⚠ Warning: Model file not found at {MODEL_PATH}")
    print(f"Place your .pkl file at: {os.path.abspath(MODEL_PATH)}")
    model = None


class PredictionRequest(BaseModel):
    Age: int
    Gender: str
    Respiratory_Rate: float  # "Respiratory Rate"
    Body_Temperature: float  # "Body Temperature"
    Oxygen_Saturation: float  # "Oxygen Saturation"
    Systolic_Blood_Pressure: int  # "Systolic Blood Pressure"
    Diastolic_Blood_Pressure: int  # "Diastolic Blood Pressure"
    Weight_kg: float  # "Weight (kg)"
    Height_m: float  # "Height (m)"
    Derived_HRV: float
    Derived_Pulse_Pressure: float
    Derived_MAP: float

    class Config:
        schema_extra = {
            "example": {
                "Age": 45,
                "Gender": "Male",
                "Respiratory_Rate": 18,
                "Body_Temperature": 98.6,
                "Oxygen_Saturation": 96,
                "Systolic_Blood_Pressure": 120,
                "Diastolic_Blood_Pressure": 80,
                "Weight_kg": 70,
                "Height_m": 1.75,
                "Derived_HRV": 50,
                "Derived_Pulse_Pressure": 40,
                "Derived_MAP": 93,
            }
        }


class PredictionResponse(BaseModel):
    risk: str
    probability: float


@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "ok", "model_loaded": model is not None}


@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    """
    Make prediction using the trained ML model
    """
    if model is None:
        return {
            "risk": "Error",
            "probability": 0,
            "error": "Model not loaded. Please place .pkl file in models/ directory",
        }

    try:
        # Prepare input features in the order expected by your model
        features = np.array([[
            request.Age,
            1 if request.Gender.lower() == "male" else 0,  # Convert to numeric
            request.Respiratory_Rate,
            request.Body_Temperature,
            request.Oxygen_Saturation,
            request.Systolic_Blood_Pressure,
            request.Diastolic_Blood_Pressure,
            request.Weight_kg,
            request.Height_m,
            request.Derived_HRV,
            request.Derived_Pulse_Pressure,
            request.Derived_MAP,
        ]])

        # Get probability prediction
        probability = model.predict_proba(features)[0][1]  # Probability of positive class

        # Classify risk
        risk = "High Risk" if probability > 0.5 else "Low Risk"

        return PredictionResponse(
            risk=risk,
            probability=float(probability),
        )

    except Exception as e:
        print(f"Prediction error: {str(e)}")
        return {
            "risk": "Error",
            "probability": 0,
            "error": str(e),
        }


if __name__ == "__main__":
    import uvicorn

    print("=" * 60)
    print("Clinical Risk Predictor - ML Backend")
    print("=" * 60)
    print(f"\n📍 Model path: {os.path.abspath(MODEL_PATH)}")
    print(f"📍 Model loaded: {model is not None}")
    print("\n🚀 Starting server on http://localhost:8000")
    print("📚 API docs available at http://localhost:8000/docs\n")

    uvicorn.run(app, host="localhost", port=8000)
