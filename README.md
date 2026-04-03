# Ancient Quotes App

**En fullstack CRUD-applikation med FastAPI + React**

Av: **Robin Begu**

---

## Beskrivning

Denna applikation låter användare mata in citat från exempelvis antiken eller andra gamla civilisationer.  
Projektet är byggt i försök enligt kurskraven och innehåller full CRUD-funktionalitet.

### Tekniker som används
- **Backend**: FastAPI + SQLAlchemy + SQLite + Pydantic
- **Frontend**: React + Vite + Fetch API
- **Databas**: SQLite (`quotes.db`)

---

## Projektstruktur

quotes-app/
├── backend/          # FastAPI backend
│   ├── app.py
│   ├── models/
│   ├── schemas/
│   ├── routes/
│   ├── venv/
│   └── quotes.db
├── frontend/         # React frontend
│   ├── src/
│   └── package.json
├── README.md
└── .gitignore


## Endpoints
- POST /quotes
- GET /quotes
- GET /quotes/{id}
- PUT /quotes/{id}
- DELETE /quotes/{id}

---

## Starta applikationen

### 1. Starta Backend

I git bash:

cd backend

python -m venv venv

source venv/Scripts/activate

# Eller på Mac/Linux: source venv/bin/activate

pip install -r requirements.txt

uvicorn app:app --reload --port 8000


Backend kommer att köras på: http://127.0.0.1:8000

### 2. Starta Frontend (I ett nytt fönster)

cd frontend

npm install

npm run dev

Frontend kommer att köras på: http://localhost:5173

