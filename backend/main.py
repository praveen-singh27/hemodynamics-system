from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import joblib

app = FastAPI()

# ✅ 1. DEFINE MODEL CLASS FIRST
class PatientData(BaseModel):
    Age: float
    Gender: str
    Respiratory_Rate: float
    Body_Temperature: float
    Oxygen_Saturation: float
    Systolic_Blood_Pressure: float
    Diastolic_Blood_Pressure: float
    Weight_kg: float
    Height_m: float
    Derived_HRV: float
    Derived_Pulse_Pressure: float
    Derived_MAP: float


# ✅ 2. THEN USE IT
def preprocess(data: PatientData):
    df = pd.DataFrame([data.dict()])

    # ✅ Rename columns
    df = df.rename(columns={
        "Respiratory_Rate": "Respiratory Rate",
        "Body_Temperature": "Body Temperature",
        "Oxygen_Saturation": "Oxygen Saturation",
        "Systolic_Blood_Pressure": "Systolic Blood Pressure",
        "Diastolic_Blood_Pressure": "Diastolic Blood Pressure",
        "Weight_kg": "Weight (kg)",
        "Height_m": "Height (m)"
    })

   
    df["Gender"] = df["Gender"].map({
        "Male": 1,
        "Female": 0
    })

    
    df = df[[
        "Respiratory Rate",
        "Body Temperature",
        "Oxygen Saturation",
        "Systolic Blood Pressure",
        "Diastolic Blood Pressure",
        "Age",
        "Gender",
        "Weight (kg)",
        "Height (m)",
        "Derived_HRV",
        "Derived_Pulse_Pressure",
        "Derived_MAP"
    ]]

    return df


# ✅ 3. LOAD MODEL
model = joblib.load("model/xgb_risk_model.pkl")


# ✅ 4. API
@app.post("/api/predict")
def predict(data: PatientData):
    df = preprocess(data)

    prediction = model.predict(df)[0]
    probability = model.predict_proba(df)[0][1]

    return {
        "risk": "High Risk" if prediction == 1 else "Low Risk",
        "probability": float(probability)
    }