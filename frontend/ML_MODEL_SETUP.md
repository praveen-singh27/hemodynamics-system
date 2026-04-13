# ML Model Integration Guide

## Overview

This dashboard integrates with a trained ML model to predict patient risk. The system uses a **Next.js frontend** and a **Python backend** (FastAPI) to load and use your trained `.pkl` file.

---

## File Structure

```
/vercel/share/v0-project/
├── app/
│   ├── api/predict/route.ts       ← Next.js API route that calls Python backend
│   └── page.tsx                    ← Main dashboard
├── backend_example/
│   ├── app.py                      ← Python FastAPI app (use this as template)
│   └── models/                     ← Place your .pkl file here
│       └── risk_model.pkl          ← YOUR TRAINED MODEL GOES HERE
├── components/
│   ├── PatientForm.tsx             ← Input form for patient data
│   └── ...
└── ML_MODEL_SETUP.md               ← This file
```

---

## Step 1: Prepare Your Python Backend

### Option A: Using the Provided FastAPI Template

1. **Create a Python virtual environment:**
   ```bash
   cd backend_example
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies:**
   ```bash
   pip install fastapi uvicorn scikit-learn numpy pandas
   ```

3. **Place your `.pkl` file:**
   ```bash
   # Create models directory if it doesn't exist
   mkdir -p models
   
   # Copy your trained model
   cp /path/to/your/model.pkl models/risk_model.pkl
   ```

4. **Update `app.py` if needed:**
   - Review the `PredictionRequest` class to match your model's expected input features
   - Adjust the feature preparation in the `predict` function if feature order differs
   - Update the risk classification threshold (currently 0.5) if needed

5. **Run the backend:**
   ```bash
   python app.py
   ```
   
   You should see:
   ```
   ✓ Model loaded from models/risk_model.pkl
   🚀 Starting server on http://localhost:8000
   ```

### Option B: Using Your Own Backend

If you have an existing FastAPI, Flask, or Django backend:

- Ensure your backend has a POST endpoint at `/predict`
- It should accept the JSON body specified in `app.py` (around line 27)
- It should return: `{ "risk": "High Risk", "probability": 0.82 }`

---

## Step 2: Configure the Frontend

The Next.js API route (`app/api/predict/route.ts`) acts as a proxy to your Python backend.

### For Development (Local Backend)

1. **Make sure Python backend is running:**
   ```bash
   # In terminal 1 - Python backend
   cd backend_example
   python app.py
   ```

2. **Run the Next.js frontend:**
   ```bash
   # In terminal 2 - Next.js app
   npm run dev
   # or
   pnpm dev
   ```

3. **Access the dashboard:**
   Open `http://localhost:3000` in your browser

### For Production Deployment

Set the backend URL as an environment variable:

**In `.env.local` (development):**
```
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

**On Vercel (production):**
1. Go to your Vercel project settings
2. Click "Environment Variables"
3. Add: `NEXT_PUBLIC_BACKEND_URL=https://your-backend-url.com`

---

## Step 3: Test the Integration

1. Fill in patient data in the form
2. Click "Predict Risk"
3. The dashboard will:
   - Send data to `/api/predict` (Next.js route)
   - Which forwards it to your Python backend
   - Receive the prediction and display results

### Expected Response Format

```json
{
  "risk": "High Risk",
  "probability": 0.82
}
```

---

## Troubleshooting

### "Model not loaded" error
- Verify `.pkl` file is at `backend_example/models/risk_model.pkl`
- Check file permissions
- Ensure file is a valid pickle file: `python -c "import pickle; pickle.load(open('models/risk_model.pkl', 'rb'))"`

### "Failed to get prediction"
- Check Python backend is running: `http://localhost:8000/health`
- Verify input features match your model's expected order
- Check Python backend logs for error details

### CORS errors
- Make sure CORS is enabled in your Python backend
- The provided `app.py` includes CORS configuration for `localhost:3000`

### Port conflicts
- Python backend: Change port from 8000 to another (e.g., 5000)
- Update `NEXT_PUBLIC_BACKEND_URL` accordingly

---

## Input Feature Mapping

The form sends patient data with these field names:

| Frontend Field | Sent As | Type | Notes |
|---|---|---|---|
| Patient ID | patientId | string | Auto-generated |
| Age | Age | number | Years |
| Gender | Gender | string | "Male" or "Female" |
| Respiratory Rate | Respiratory Rate | number | breaths/min |
| Body Temperature | Body Temperature | number | °C |
| Oxygen Saturation | Oxygen Saturation | number | % |
| Systolic BP | Systolic Blood Pressure | number | mmHg |
| Diastolic BP | Diastolic Blood Pressure | number | mmHg |
| Weight | Weight (kg) | number | kg |
| Height | Height (m) | number | m |
| Derived HRV | Derived_HRV | number | - |
| Pulse Pressure | Derived_Pulse_Pressure | number | mmHg |
| MAP | Derived_MAP | number | mmHg |

If your model expects different field names or order, update:
1. `PatientForm.tsx` - field names in the form
2. `app/page.tsx` - the JSON mapping in `handlePredictRisk`
3. `backend_example/app.py` - `PredictionRequest` class and feature preparation

---

## Advanced: Deploying Python Backend to Production

### Option 1: Vercel Edge Runtime (Python)
Currently not supported. Use serverless options below.

### Option 2: Render.com or Railway
1. Push `backend_example/` to GitHub
2. Deploy on Render/Railway
3. Set `NEXT_PUBLIC_BACKEND_URL` to your deployed URL

### Option 3: AWS Lambda + API Gateway
Convert your FastAPI to AWS Lambda using Mangum:
```bash
pip install mangum
```

### Option 4: Google Cloud Run
```bash
gcloud run deploy risk-predictor --source backend_example
```

---

## Model Requirements

Your `.pkl` file should be a scikit-learn classifier with:
- `predict_proba()` method that returns class probabilities
- Expects input shape: (1, 12) for 12 features

Example model creation:
```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import pickle

# Train your model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Save it
with open('risk_model.pkl', 'wb') as f:
    pickle.dump(model, f)
```

---

## Next Steps

1. ✅ Place your `.pkl` file in `backend_example/models/`
2. ✅ Start Python backend: `python backend_example/app.py`
3. ✅ Start Next.js frontend: `pnpm dev`
4. ✅ Test with sample patient data

Need help? Check the logs in both terminals for error messages.
