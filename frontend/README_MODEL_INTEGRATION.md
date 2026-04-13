# Clinical Risk Predictor - ML Model Integration

Your dashboard is ready! Now integrate your trained `.pkl` model.

## 🎯 Quick Answer: Where Does Your Model Go?

**Place your `.pkl` file here:**
```
backend_example/models/risk_model.pkl
```

## 📋 Complete Setup (5 minutes)

### 1. Copy Your Model
```bash
cd backend_example
mkdir -p models
cp /path/to/your/trained_model.pkl models/risk_model.pkl
```

### 2. Start Python Backend
```bash
cd backend_example
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

**Expected output:**
```
✓ Model loaded from models/risk_model.pkl
🚀 Starting server on http://localhost:8000
```

### 3. Start Next.js Frontend (New Terminal)
```bash
pnpm install
pnpm dev
```

**Expected output:**
```
▲ Next.js ready
- ready started server on 0.0.0.0:3000
```

### 4. Open Browser
```
http://localhost:3000
```

Fill the form and click "Predict Risk" ✓

---

## 📁 Project Structure

```
/vercel/share/v0-project/
│
├── app/
│   ├── api/predict/route.ts          ← Calls Python backend
│   ├── page.tsx                      ← Main dashboard
│   └── globals.css
│
├── components/
│   ├── PatientForm.tsx               ← 13-field input form
│   ├── RiskAssessmentCard.tsx        ← Shows results
│   ├── VitalSignsChart.tsx           ← Live data visualization
│   ├── AlertsWarnings.tsx
│   ├── PredictiveInsights.tsx
│   └── ClinicalRecommendations.tsx
│
├── backend_example/
│   ├── app.py                        ← FastAPI server
│   ├── models/
│   │   └── risk_model.pkl            ← YOUR MODEL HERE ✓
│   ├── requirements.txt
│   └── venv/                         ← Python virtual env
│
├── QUICKSTART.md                     ← 5-min setup guide
├── SETUP_VISUAL_GUIDE.md            ← Step-by-step with diagrams
├── ML_MODEL_SETUP.md                 ← Detailed reference
├── MODEL_INTEGRATION_SUMMARY.md     ← Architecture overview
├── .env.example                      ← Environment template
├── .env.local                        ← Your configuration
│
└── README_MODEL_INTEGRATION.md       ← This file
```

---

## 🔌 Architecture

```
Browser (http://localhost:3000)
    ↓ POST /api/predict
Next.js API Route (/app/api/predict/route.ts)
    ↓ POST http://localhost:8000/predict
Python FastAPI (http://localhost:8000)
    ↓ Loads model
models/risk_model.pkl
    ↓ predict_proba()
Returns: {"risk": "High Risk", "probability": 0.82}
    ↑ Response back to browser
```

---

## ⚙️ Input/Output Format

### Input (13 Patient Fields)
```json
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

### Output (Model Prediction)
```json
{
  "risk": "High Risk",
  "probability": 0.82
}
```

---

## 🛠️ Customization

### Change Form Fields
**File:** `components/PatientForm.tsx` (line ~55)

Update the `fields` array to match your model's input features.

### Change Model Threshold
**File:** `backend_example/app.py` (line ~120)

```python
# Currently: High Risk if probability > 0.5
risk = "High Risk" if probability > 0.5 else "Low Risk"
```

### Change Backend URL
**File:** `.env.local`

```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

For production:
```bash
NEXT_PUBLIC_BACKEND_URL=https://your-ml-api.com
```

---

## 🐛 Troubleshooting

### "Model not loaded"
```bash
# Check file exists
ls -la backend_example/models/risk_model.pkl

# Verify it's valid pickle
python -c "import pickle; pickle.load(open('backend_example/models/risk_model.pkl', 'rb'))"
```

### "Failed to get prediction"
```bash
# Check backend is running
curl http://localhost:8000/health

# Should return: {"status": "ok", "model_loaded": true}
```

### Port already in use
```bash
# Find what's using port 8000 (Mac/Linux)
lsof -i :8000
kill -9 <PID>

# Find what's using port 8000 (Windows)
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| **QUICKSTART.md** | Get running in 5 minutes |
| **SETUP_VISUAL_GUIDE.md** | Step-by-step with diagrams |
| **ML_MODEL_SETUP.md** | Detailed reference guide |
| **MODEL_INTEGRATION_SUMMARY.md** | Architecture & data flow |
| **.env.example** | Environment template |

**Read in order:** QUICKSTART → SETUP_VISUAL_GUIDE → ML_MODEL_SETUP for details

---

## 🚀 Production Deployment

### Frontend (Next.js)
1. Push to GitHub
2. Deploy on Vercel
3. Set env: `NEXT_PUBLIC_BACKEND_URL=<your-backend-url>`

### Backend (Python + Model)
Deploy to one of:
- **Render.com** (simple, free tier)
- **Railway** (generous free tier)
- **AWS Lambda** (with Mangum)
- **Google Cloud Run** (container)
- Your own server (full control)

Backend URL must be publicly accessible and set in frontend env variables.

---

## 📊 Feature Highlights

✅ **Real-time Vital Signs Monitoring** - Live chart updates every 2 seconds
✅ **Risk Assessment** - Color-coded risk levels (green/amber/red)
✅ **ML Model Integration** - Plugs into your trained scikit-learn model
✅ **Professional UI** - Hospital-grade dark theme design
✅ **Responsive Layout** - Works on desktop and mobile
✅ **Error Handling** - Graceful failures with user feedback
✅ **Loading States** - Spinner shows while waiting for predictions
✅ **API Proxy** - Next.js API route hides backend URL from browser

---

## 🔐 Security Notes

- Your `.pkl` file is only loaded on the backend (not exposed to browser)
- API requests are proxied through Next.js (can add auth/middleware here)
- Model runs server-side (no client-side inference)
- For production: Add authentication, rate limiting, input validation

---

## ✓ Verification Checklist

After setup:
- [ ] `backend_example/models/risk_model.pkl` exists
- [ ] Python backend starts without errors
- [ ] Python shows "✓ Model loaded"
- [ ] Can visit `http://localhost:8000/health` 
- [ ] Can visit `http://localhost:3000`
- [ ] Form has pre-filled patient data
- [ ] "Predict Risk" button works
- [ ] Results display after submission

---

## 📞 Common Questions

**Q: Can I use a different ML framework (TensorFlow, PyTorch)?**
A: Yes! Modify `backend_example/app.py` to load your model instead of pickle.

**Q: Can I add more input fields?**
A: Yes! Update `PatientForm.tsx` and `app.py` to match your model's inputs.

**Q: Can I deploy just the frontend without a backend?**
A: Not recommended. The model must run somewhere. Use one of the deployment options listed above.

**Q: Can I run this locally without a Python backend?**
A: Not with a real model. You need a backend service to load and run the model.

---

## 🎉 You're All Set!

1. Copy `.pkl` to `backend_example/models/`
2. Run Python backend
3. Run Next.js frontend
4. Open http://localhost:3000
5. Test with patient data

For detailed instructions, see **QUICKSTART.md**

---

**Questions?** Check the documentation files above or review the Python backend setup in `backend_example/app.py`.
