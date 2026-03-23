# Nexus Analytics: Student Academic Performance

A modern, highly-polished SaaS dashboard for analyzing student academic data. Built with a decoupled architecture featuring a blazing-fast Python API and a stunning Next.js App Router frontend.

## Architecture
- **Backend:** Python, FastAPI, Pandas (`uvicorn`)
- **Frontend:** Next.js (React), Recharts, Lucide Icons, pure CSS (Premium Minimalist Dark Theme)

## Getting Started

### 1. Run the Backend API
Navigate to the `backend` directory, install dependencies, and start the FastAPI server:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
*Note: The backend expects the Kaggle CSV dataset to be located at `backend/assets/student_academic_performance.csv`.*

### 2. Run the Next.js Frontend
In a separate terminal, navigate to the `frontend` directory and start the Next.js development server:
```bash
cd frontend
npm install
npm run dev
```

### 3. View the Dashboard
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features
- **Study Efficacy Matrix:** A scatter/line composed chart mapping GPA against study hours.
- **Behavioral Spider Radar:** Habit mapping comparing top performers against struggling students across 6 metrics.
- **Engagement Synthesizer:** An area chart analyzing attendance versus assignment completion rates.
- **Demographic Split:** A stacked bar chart isolating midterm and final exam averages.
- **Live Data Integration:** Import standard CSV datasets or manually inject student records directly from the UI.
