# Quick Reference Card

## 🎯 TL;DR - Your Model Goes Here

```
/vercel/share/v0-project/backend_example/models/risk_model.pkl
```

## 🚀 Start Everything (3 Commands)

### Terminal 1: Python Backend
```bash
cd backend_example
python -m venv venv
source venv/bin/activate    # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### Terminal 2: Next.js Frontend
```bash
pnpm install
pnpm dev
```

### Terminal 3: Open Browser
```
http://localhost:3000
```

---

## 📝 File Locations Quick Map

```
Your model file:
└─ backend_example/models/risk_model.pkl

Frontend dashboard:
└─ app/page.tsx

Input form:
└─ components/PatientForm.tsx (13 fields)

Results display:
└─ components/RiskAssessmentCard.tsx

API route (proxy):
└─ app/api/predict/route.ts

Python backend:
└─ backend_example/app.py

Config:
└─ .env.local (set NEXT_PUBLIC_BACKEND_URL)
```

---

## 🔄 Data Flow (What Happens When You Click "Predict Risk")

```
1. Form submitted with 13 fields
   ↓
2. Frontend calls /api/predict (Next.js route)
   ↓
3. Next.js calls http://localhost:8000/predict (Python backend)
   ↓
4. Python loads model from models/risk_model.pkl
   ↓
5. Model.predict_proba([13 features]) → probability
   ↓
6. Returns {"risk": "High Risk", "probability": 0.82}
   ↓
7. Frontend displays results
```

---

## ✅ Working? Check These

| Item | Check Command | Expected |
|------|---|---|
| Model file exists | `ls backend_example/models/risk_model.pkl` | ✓ File exists |
| Model is valid | `python -c "import pickle; pickle.load(open('backend_example/models/risk_model.pkl', 'rb'))"` | ✓ No error |
| Backend running | `curl http://localhost:8000/health` | `{"status": "ok", "model_loaded": true}` |
| Frontend running | Open `http://localhost:3000` | ✓ Dashboard loads |

---

## 🛠️ Common Tweaks

### Change Risk Threshold
**File:** `backend_example/app.py`, line ~120
```python
risk = "High Risk" if probability > 0.5 else "Low Risk"
# Change 0.5 to your threshold
```

### Change Form Fields
**File:** `components/PatientForm.tsx`, line ~55
Update the `fields` array to match your model inputs

### Change Backend URL
**File:** `.env.local`
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000  # Local
NEXT_PUBLIC_BACKEND_URL=https://api.example.com # Production
```

### Change Response Format
**File:** `backend_example/app.py`, line ~27
Update `PredictionRequest` class to match your model's inputs

---

## 🚨 Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| "Model not loaded" | File missing | Copy `.pkl` to `backend_example/models/` |
| "Failed to get prediction" | Backend not running | Run `python app.py` in Terminal 1 |
| "Port 8000 in use" | Process running | `lsof -i :8000 && kill -9 <PID>` |
| "Port 3000 in use" | Process running | `lsof -i :3000 && kill -9 <PID>` |
| CORS Error | Backend URL wrong | Check `.env.local` has correct URL |

---

## 📚 Documentation

| File | Read When |
|------|-----------|
| **QUICKSTART.md** | You want to start fast |
| **SETUP_VISUAL_GUIDE.md** | You want step-by-step with diagrams |
| **ML_MODEL_SETUP.md** | You need detailed reference |
| **MODEL_INTEGRATION_SUMMARY.md** | You want architecture overview |
| **README_MODEL_INTEGRATION.md** | You want complete guide |

---

## 🌍 Environment Variables

### Development (.env.local)
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

### Production (Vercel Dashboard)
```bash
NEXT_PUBLIC_BACKEND_URL=https://your-backend-domain.com
```

---

## 📊 Input Features (13 Fields)

The form sends these 13 fields to your model:

1. **Age** (int) - Years
2. **Gender** (str) - "Male" / "Female"
3. **Respiratory Rate** (float) - breaths/min
4. **Body Temperature** (float) - °C
5. **Oxygen Saturation** (float) - %
6. **Systolic Blood Pressure** (int) - mmHg
7. **Diastolic Blood Pressure** (int) - mmHg
8. **Weight (kg)** (float) - kg
9. **Height (m)** (float) - m
10. **Derived_HRV** (float) - Heart Rate Variability
11. **Derived_Pulse_Pressure** (float) - mmHg
12. **Derived_MAP** (float) - Mean Arterial Pressure

---

## 🔌 API Endpoints

### Health Check
```
GET http://localhost:8000/health
Response: {"status": "ok", "model_loaded": true}
```

### Prediction
```
POST /api/predict (Next.js route)
  → forwards to →
POST http://localhost:8000/predict (Python backend)

Request: {13 patient fields}
Response: {"risk": "High Risk", "probability": 0.82}
```

### API Docs
```
http://localhost:8000/docs
(Swagger UI - try requests here)
```

---

## 🎯 Model Requirements

Your `.pkl` file should be:
- ✅ Scikit-learn classifier
- ✅ Has `predict_proba()` method
- ✅ Returns shape (1, 2) for binary classification
- ✅ Expects 12 features (auto-generated: Age + Gender + 11 others)

Example:
```python
from sklearn.ensemble import RandomForestClassifier
import pickle

model = RandomForestClassifier()
model.fit(X_train, y_train)  # 12 features, binary target
pickle.dump(model, open('risk_model.pkl', 'wb'))
```

---

## 🚀 Deploy

### Next.js (Frontend) → Vercel
```bash
# Push to GitHub
git push origin main

# On vercel.com:
# 1. Import GitHub repo
# 2. Set NEXT_PUBLIC_BACKEND_URL env var
# 3. Deploy
```

### Python (Backend) → Pick One
- **Render.com** - `git push`
- **Railway** - Connect GitHub
- **AWS Lambda** - Use Mangum wrapper
- **Google Cloud Run** - Docker container

Backend must be accessible at URL you set in `NEXT_PUBLIC_BACKEND_URL`

---

## 💡 Pro Tips

1. **Keep terminals open** - Monitor logs for errors
2. **Test API directly** - Visit `http://localhost:8000/docs`
3. **Check .env.local** - Most issues are wrong backend URL
4. **Restart backend** - After updating model file
5. **Use virtual env** - Keeps Python clean (already set up)

---

## 📞 Need Help?

1. Check error logs in both terminals
2. Read QUICKSTART.md
3. Visit http://localhost:8000/docs to test API
4. Verify model file exists and is valid pickle
5. Check .env.local has correct backend URL

---

**Ready?** Copy your `.pkl` file, start the servers, and test! 🎉
