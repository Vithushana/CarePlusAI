# CarePulse AI — Smart Elder Care Risk Prediction System

This is a starter full-stack project with:

- Backend: Node.js + Express + MongoDB
- Frontend: React + Vite + Tailwind CSS
- ML Service: Python + FastAPI + Scikit-learn

## Folder Structure

```txt
carepulse-ai-starter/
├── backend/
├── frontend/
└── ml-service/
```

---

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

---

## 2. ML Service Setup

```bash
cd ml-service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app/model/train_model.py
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

ML service runs on:

```txt
http://127.0.0.1:8000
```

---

## 3. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

## Demo Login Flow

1. Register a user using the frontend register page.
2. Login using the same email/password.
3. Add a resident.
4. Add care notes.
5. Run AI risk prediction.
6. View dashboard and alerts.

---

## Important

Update MongoDB connection string in:

```txt
backend/.env
```

Example:

```env
MONGO_URI=mongodb://127.0.0.1:27017/carepulse_ai
```

or use MongoDB Atlas URI.
