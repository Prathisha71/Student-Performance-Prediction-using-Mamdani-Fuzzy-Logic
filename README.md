# Student Performance Prediction System using Mamdani Fuzzy Logic

A complete full-stack student performance prediction application using:

- Frontend: React + Tailwind CSS + Framer Motion
- Backend: Python Flask
- Fuzzy Logic: scikit-fuzzy
- Charts: Recharts
- Database: SQLite

The system predicts academic performance using a Mamdani fuzzy inference engine with explainable rules, confidence scoring, membership contribution charts, and student history tracking.

---

## Project Structure

- `backend/`
  - `app.py` — Flask API with prediction and history endpoints
  - `fuzzy_logic.py` — Mamdani fuzzy inference implementation
  - `database.py` — SQLite persistence layer
  - `requirements.txt` — Python dependencies
- `frontend/`
  - `package.json` — React app dependencies and scripts
  - `vite.config.js` — Vite configuration
  - `tailwind.config.js` — Tailwind setup
  - `postcss.config.js` — PostCSS pipeline
  - `src/` — React application source

---

## Features

- Animated dashboard with glassmorphism design
- Student metrics input form with validations
- Automatic total marks calculation
- Mamdani fuzzy inference with rule-level explainability
- Confidence score and improvement suggestions
- Membership contribution visualization
- Analytics charts and prediction history
- Dark/light mode toggle
- Mobile-responsive layout

---

## Setup Instructions

### 1. Backend Setup

1. Open a terminal in `d:\Student_predict\backend`
2. Create a virtual environment:

```powershell
python -m venv .venv
```

3. Activate the environment:

```powershell
.\.venv\Scripts\Activate
```

4. Install backend dependencies:

```powershell
pip install -r requirements.txt
```

5. Start the Flask server:

```powershell
python app.py
```

The backend will start at `http://localhost:5000`.

### 2. Frontend Setup

1. Open a terminal in `d:\Student_predict\frontend`
2. Install dependencies:

```powershell
npm install
```

3. Run the development server:

```powershell
npm run dev
```

The frontend will start at `http://localhost:5173`.

### 3. Usage

- Open the frontend URL in your browser.
- Enter the student metrics.
- Click **Predict Performance**.
- View the prediction result, confidence score, fuzzy reasoning, and history.

---

## Deployment Instructions

### Deploy Backend

- Use a WSGI server such as Gunicorn or Waitress for production.
- Set environment variables as needed.
- Ensure `backend/database.db` is writable by the app.

Example with Waitress:

```powershell
pip install waitress
waitress-serve --listen=0.0.0.0:5000 backend.app:app
```

### Deploy Frontend

- Build the React app:

```powershell
npm run build
```

- Serve the `frontend/dist` folder using any static server or integrate with the backend.

---

## API Endpoints

- `GET /api/ping` — health check
- `POST /api/predict` — submit student metrics and receive prediction details
- `GET /api/predictions` — retrieve recent student prediction history

---

## Notes

- The fuzzy inference engine uses Mamdani rules, aggregation with max, and centroid defuzzification.
- Student history persists in SQLite and is displayed inside the dashboard.
- The frontend is designed to be presentation-ready and mobile-friendly.
