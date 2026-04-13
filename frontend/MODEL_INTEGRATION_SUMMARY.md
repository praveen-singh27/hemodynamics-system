# Model Integration Summary

## Architecture Overview

```
┌─────────────────────────────────┐
│    Next.js Frontend              │
│  http://localhost:3000           │
│                                  │
│  • PatientForm.tsx              │
│  • RiskAssessmentCard.tsx       │
│  • VitalSignsChart.tsx          │
└──────────────┬──────────────────┘
               │ POST /api/predict
               │ (patient data)
               ▼
┌─────────────────────────────────┐
│  Next.js API Route               │
│  /app/api/predict/route.ts       │
│  (forwards to Python backend)    │
└──────────────┬──────────────────┘
               │ Proxy Request
               ▼
┌─────────────────────────────────┐
│   Python FastAPI Backend          │
│  http://localhost:8000           │
│  /backend_example/app.py          │
│                                  │
│  • Loads your .pkl model         │
│  • Processes patient features    │
│  • Returns risk prediction       │
└──────────────┬──────────────────┘
               │ Response
               ▼
┌─────────────────────────────────┐
│  /models/risk_model.pkl          │
│  Your Trained ML Model           │
└─────────────────────────────────┘
```

---

## Where to Place Your Model

### Directory Structure
```
/vercel/share/v0-project/
├── backend_example/
│   ├── app.py                     ← FastAPI server
│   ├── models/                    ← Create this folder
│   │   └── risk_model.pkl         ← PUT YOUR MODEL HERE
│   ├── requirements.txt
│   └── venv/                      ← Python virtual env
├── QUICKSTART.md
└── ML_MODEL_SETUP.md
```

### How to Add Your Model
```bash
# 1. Navigate to backend directory
cd backend_example

# 2. Create models folder
mkdir -p models

# 3. Copy your .pkl file
cp /path/to/your/trained_model.pkl models/risk_model.pkl

# 4. Verify it loads
python -c "import pickle; pickle.load(open('models/risk_model.pkl', 'rb'))"
# ✓ Should not error
```

---

## Data Flow

### 1. User Submits Form
User fills 13 fields and clicks "Predict Risk"

**Form Fields:**
- Patient ID, Age, Gender
- Respiratory Rate, Temperature, SpO₂
- Systolic/Diastolic BP
- Weight, Height
- Derived_HRV, Pulse Pressure, MAP

### 2. Frontend Sends Request
```javascript
POST /api/predict
Content-Type: application/json

{
  "Age": 45,
  "Gender": "Male",
  "Respiratory Rate": 18,
  "Body Temperature": 98.6,
  "Oxygen Saturation": 96,
  "Systolic Blood Pressure": 120,
  "Diastolic Blood Pressure": 80,
  "Weight (kg)": 70,
  "Height (m)": 1.75,
  "Derived_HRV": 50,
  "Derived_Pulse_Pressure": 40,
  "Derived_MAP": 93
}
```

### 3. Next.js Proxy Route
`/app/api/predict/route.ts` forwards request to Python backend at:
```
${NEXT_PUBLIC_BACKEND_URL}/predict
```

Default: `http://localhost:8000/predict`

### 4. Python Model Predicts
- Receives 13 features
- Loads `.pkl` model from `models/risk_model.pkl`
- Calls `model.predict_proba(features)`
- Returns probability of positive class

### 5. Response
```json
{
  "risk": "High Risk",
  "probability": 0.82
}
```

### 6. Display Results
- Risk percentage: **82%**
- Risk category: **High Risk** (red badge)
- Progress bar fills 82%

---

## Configuration Files

### `.env.local` (Frontend)
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```
Set this to your Python backend URL.

**Local development:** `http://localhost:8000`
**Production:** `https://your-backend.com`

### `backend_example/app.py`
- **Line 45-60:** Update `PredictionRequest` class if your model has different input fields
- **Line 113:** Adjust `predict_proba` call if your model structure differs
- **Line 120:** Change risk threshold (currently 0.5) if needed

---

## Running Everything

### Terminal 1: Start Python Backend
```bash
cd backend_example
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Check: http://localhost:8000/health → `{"status": "ok", "model_loaded": true}`

### Terminal 2: Start Next.js Frontend
```bash
pnpm install
pnpm dev
```

Check: http://localhost:3000 → Dashboard loads

### Terminal 3: Monitor Logs
Keep terminals open to see request/response logs and any errors.

---

## Troubleshooting Checklist

- [ ] Model file exists: `backend_example/models/risk_model.pkl`
- [ ] Model is valid pickle: `python -c "import pickle; pickle.load(open(...))"`
- [ ] Python backend running: `http://localhost:8000/health`
- [ ] Frontend running: `http://localhost:3000`
- [ ] No port conflicts (3000, 8000)
- [ ] `.env.local` has correct backend URL
- [ ] Form input matches model features (check `app.py` line ~45)

---

## Production Deployment

### Deploy Frontend (Next.js)
1. Push to GitHub
2. Connect to Vercel: `vercel.com`
3. Set environment variable: `NEXT_PUBLIC_BACKEND_URL=<your-backend-url>`
4. Deploy

### Deploy Backend (Python)
Options:
- **Render.com** - Simple, free tier
- **Railway** - Generous free tier
- **AWS Lambda** - Requires Mangum
- **Google Cloud Run** - Container deployment
- **Your own server** - Full control

Backend must be accessible at the URL set in `NEXT_PUBLIC_BACKEND_URL`

---

## Files Reference

| File | Purpose |
|------|---------|
| `ML_MODEL_SETUP.md` | Detailed integration guide |
| `QUICKSTART.md` | 5-minute setup instructions |
| `backend_example/app.py` | Python FastAPI server (load your model here) |
| `backend_example/models/` | **Place your .pkl file here** |
| `/app/api/predict/route.ts` | Next.js API proxy to Python |
| `components/PatientForm.tsx` | Input form for 13 patient fields |
| `components/RiskAssessmentCard.tsx` | Display prediction results |
| `.env.local` | Environment configuration |

---

## Next Steps

1. ✅ Place `.pkl` file in `backend_example/models/risk_model.pkl`
2. ✅ Run Python backend: `cd backend_example && python app.py`
3. ✅ Run Next.js frontend: `pnpm dev`
4. ✅ Test at http://localhost:3000
5. ✅ Deploy both services when ready

**Questions?** Check `ML_MODEL_SETUP.md` for detailed docs.
