# Quick Start Guide

Get the Clinical Risk Predictor running in 5 minutes.

## Prerequisites
- Node.js 18+ and pnpm
- Python 3.8+ 
- Your trained `.pkl` model file

## Step 1: Setup Frontend (Next.js)

```bash
# Install dependencies
pnpm install

# Create environment file
cp .env.example .env.local

# Start dev server
pnpm dev
```

Frontend now runs at **http://localhost:3000**

## Step 2: Setup Backend (Python + ML Model)

```bash
cd backend_example

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn scikit-learn numpy pandas

# Create models directory and add your model
mkdir -p models
cp /path/to/your/risk_model.pkl models/

# Start backend
python app.py
```

Backend now runs at **http://localhost:8000**

## Step 3: Test the Integration

1. Open **http://localhost:3000** in your browser
2. Fill in patient data (pre-filled with example values)
3. Click **"Predict Risk"**
4. See the ML model prediction displayed

## Expected Output

```json
{
  "risk": "High Risk",
  "probability": 0.82
}
```

---

## Troubleshooting

### Error: "Failed to get prediction"
- ✅ Check Python backend is running: `http://localhost:8000/health`
- ✅ Check model file exists: `backend_example/models/risk_model.pkl`
- ✅ Check both servers are in different terminals

### Error: "Model not loaded"
- ✅ Verify pickle file is valid: `python -c "import pickle; pickle.load(open('backend_example/models/risk_model.pkl', 'rb'))"`
- ✅ Check file permissions
- ✅ Restart Python backend

### CORS Error
- ✅ Frontend must be `http://localhost:3000`
- ✅ Backend must be `http://localhost:8000`
- ✅ Check no port conflicts

---

## File Structure

```
/backend_example/
├── app.py                 ← Your ML service (FastAPI)
├── models/
│   └── risk_model.pkl     ← Your trained model goes here
├── venv/
└── requirements.txt

/app/
├── api/predict/route.ts   ← Next.js API proxy
└── page.tsx              ← Main dashboard

/components/
└── PatientForm.tsx        ← Input form
└── RiskAssessmentCard.tsx ← Results display
```

---

## Next Steps

- 📖 Read `ML_MODEL_SETUP.md` for detailed configuration
- 🚀 Deploy to production using Vercel + Python backend (Render, Railway, etc.)
- 📊 Customize form fields in `PatientForm.tsx` to match your model
- 🔐 Add authentication if needed

---

## Support

For issues, check:
1. **ML_MODEL_SETUP.md** - Detailed integration guide
2. Terminal logs for error messages
3. Browser console (F12) for frontend errors
