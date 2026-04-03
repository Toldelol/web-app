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
├── backend/                          # FastAPI backend
│   ├── app.py                        # Huvudfil
│   ├── models/
│   │   └── quote.py                  # SQLAlchemy modell
│   ├── schemas/
│   │   └── quote.py                  # Pydantic schemas
│   ├── routes/
│   │   └── quotes.py                 # Alla CRUD-endpoints
│   └── requirements.txt
│
├── frontend/                         # React frontend
│   ├── src/
│   │   ├── App.jsx
│   │   └── components/
│   │       ├── QuoteForm.jsx
│   │       └── QuoteList.jsx
│   └── package.json
│
├── README.md
└── .gitignore

---

## Installation

### Backend

I git bash

cd backend

python -m venv venv

source venv/Scripts/activate   (på Mac/Linux: source venv/bin/activate)

pip install -r requirements.txt

### Frontend

cd frontend

npm install

## Starta applikationen

### Starta backend

cd backend

source venv/Scripts/activate   (på Mac/Linux: source venv/bin/activate)

uvicorn app:app --reload --port 8000

### Starta frontend

cd frontend

npm run dev

## URL

Backend: http://127.0.0.1:8000

Frontend: http://localhost:5173


## Endpoints
- POST /quotes
- GET /quotes
- GET /quotes/{id}
- PUT /quotes/{id}
- DELETE /quotes/{id}

Swagger UI: http://127.0.0.1:8000/docs

## Funktioner

- Lägg till, visa, redigera och ta bort citat