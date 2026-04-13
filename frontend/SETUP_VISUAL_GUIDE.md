# Visual Setup Guide 🚀

## The Simple View

**Your Machine Has 2 Servers Running:**

```
YOUR BROWSER
    ↓
    └─ http://localhost:3000 ← Next.js Dashboard (Frontend)
         ↓ (calls API when you click "Predict Risk")
         └─ http://localhost:8000 ← Python ML Service (Backend)
              ↓ (loads your model)
              └─ /models/risk_model.pkl ← Your trained model
```

---

## Where Does Your Model Go?

### ✅ CORRECT - Where We Want Your File

```
/vercel/share/v0-project/
│
└── backend_example/                    ← This folder
    │
    ├── app.py                          ← Python server
    │
    └── models/                         ← Create this folder
        │
        └── risk_model.pkl              ← COPY YOUR FILE HERE ✓
```

### ❌ WRONG - Don't Put It Here

```
/vercel/share/v0-project/
├── app/
├── components/
└── backend_example/
    └── risk_model.pkl                  ← ✗ Wrong location
```

---

## Step-by-Step Setup with Terminal Commands

### Step 1️⃣: Copy Your Model

**Mac/Linux:**
```bash
# Make sure you're in the right folder
cd /vercel/share/v0-project/backend_example

# Create models folder
mkdir -p models

# Copy your trained model
cp /Users/yourname/Downloads/my_trained_model.pkl models/risk_model.pkl

# Verify it's there
ls -la models/
# Should show: risk_model.pkl
```

**Windows (PowerShell):**
```powershell
cd C:\path\to\backend_example

mkdir models

copy "C:\Users\yourname\Downloads\my_trained_model.pkl" "models\risk_model.pkl"

dir models\
REM Should show: risk_model.pkl
```

---

### Step 2️⃣: Setup Python Backend

```bash
# Go to backend folder
cd backend_example

# Create virtual environment (isolated Python)
python -m venv venv

# Activate it (different for Mac/Windows)
# Mac/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the Python server
python app.py
```

**You should see:**
```
✓ Model loaded from models/risk_model.pkl
🚀 Starting server on http://localhost:8000
📚 API docs available at http://localhost:8000/docs
```

✅ **Python backend is ready!**

---

### Step 3️⃣: Setup Next.js Frontend (New Terminal)

```bash
# Go back to main project folder
cd /vercel/share/v0-project

# Install JavaScript dependencies
pnpm install

# Start development server
pnpm dev
```

**You should see:**
```
▲ Next.js 15.x
- ready started server on 0.0.0.0:3000
- event compiled client and server successfully
```

✅ **Frontend is ready!**

---

### Step 4️⃣: Test It Works (New Browser Tab)

```
http://localhost:3000
```

Should see:
- ✓ Patient form with data fields
- ✓ "Predict Risk" button
- ✓ (Empty until you submit)

---

## What Each Server Does

### Frontend (Next.js) - Port 3000
```
Runs on: http://localhost:3000

Jobs:
├─ Show the dashboard UI
├─ Take patient input from form
├─ Call backend when "Predict Risk" clicked
├─ Display the results
└─ Show live vital signs chart
```

### Backend (Python) - Port 8000
```
Runs on: http://localhost:8000

Jobs:
├─ Load your .pkl model file
├─ Receive patient data from frontend
├─ Run prediction through model
├─ Return risk score
└─ Provide API docs at /docs
```

### Your Model (.pkl file)
```
Location: backend_example/models/risk_model.pkl

Job:
└─ Make the actual prediction
   (loaded by Python backend)
```

---

## The Communication Flow

### When You Click "Predict Risk"

```
1. User fills form in browser
   └─ Age: 45, Gender: Male, etc.

2. Frontend sends to /api/predict
   └─ POST to http://localhost:3000/api/predict

3. Next.js API route receives it
   └─ app/api/predict/route.ts

4. Next.js forwards to Python backend
   └─ POST to http://localhost:8000/predict

5. Python backend loads .pkl model
   └─ model.predict_proba([features])

6. Model returns probability
   └─ e.g., 0.82 (82% risk)

7. Python backend sends back
   └─ { "risk": "High Risk", "probability": 0.82 }

8. Next.js receives response
   └─ Forwards to frontend

9. Frontend displays results
   └─ Shows "High Risk - 82%"
```

---

## Common Issues & Fixes

### ❌ "Model not loaded"

**Cause:** Model file not in right place

**Fix:**
```bash
# Make sure you're here
cd /vercel/share/v0-project/backend_example

# Create the folder
mkdir -p models

# Copy your model here
cp /path/to/your/model.pkl models/risk_model.pkl

# Restart Python: Ctrl+C, then: python app.py
```

---

### ❌ "Failed to get prediction"

**Cause:** Servers not communicating

**Check:**
```bash
# In browser, visit:
http://localhost:8000/health

# Should see: {"status": "ok", "model_loaded": true}

# If error, Python backend isn't running
# → Go to Terminal 1, restart: python app.py
```

---

### ❌ "Port 3000/8000 already in use"

**Cause:** Another program using the port

**Fix - Mac/Linux:**
```bash
# Find what's using port 8000
lsof -i :8000

# Kill it
kill -9 <PID>

# Try again
python app.py
```

**Fix - Windows:**
```powershell
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

---

## Terminal Setup (Ideal Way)

Keep 3 terminals open:

```
Terminal 1: Python Backend
$ cd backend_example
$ python app.py
  ✓ Model loaded
  ✓ Server running on 8000

Terminal 2: Next.js Frontend
$ pnpm dev
  ✓ Server running on 3000

Terminal 3: Monitor Logs (Optional)
$ tail -f backend.log  # Your logs
```

---

## Checklist ✓

After setup, verify:

- [ ] Model file exists: `backend_example/models/risk_model.pkl`
- [ ] Python shows: `✓ Model loaded from models/risk_model.pkl`
- [ ] Can visit: `http://localhost:8000/health` (shows JSON)
- [ ] Can visit: `http://localhost:3000` (shows dashboard)
- [ ] Form has pre-filled data
- [ ] "Predict Risk" button exists
- [ ] Submitting form works (results appear)

**All checked? You're good to go!** 🎉

---

## Next: Production

When ready to go live:

1. **Python backend** → Deploy to Render.com / Railway / AWS
2. **Next.js frontend** → Deploy to Vercel
3. **Environment variable** → Update `NEXT_PUBLIC_BACKEND_URL` to your production backend URL
4. Test at your live domain

See `ML_MODEL_SETUP.md` for production details.

---

## Questions?

📖 Read these files in order:
1. **This file** - Visual guide
2. **QUICKSTART.md** - 5-minute setup
3. **ML_MODEL_SETUP.md** - Detailed reference
4. **MODEL_INTEGRATION_SUMMARY.md** - Architecture overview
