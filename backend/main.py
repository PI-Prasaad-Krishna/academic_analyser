from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import io
import os

app = FastAPI(title="Academic Performance Analyser API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the initial dummy data globally
try:
    file_path = os.path.join("assets", "student_academic_performance.csv")
    df = pd.read_csv(file_path)
    print(f"Loaded {len(df)} initial records from {file_path}.")
except Exception as e:
    df = pd.DataFrame()
    print("No initial CSV found. Starting with empty dataset.")

@app.get("/")
def read_root():
    return {"message": "Academic Performance Analyser API is running."}

@app.get("/api/dashboard-data")
def get_dashboard_data():
    """Returns aggregated metrics and high-tier chart data for the React dashboard."""
    if df.empty:
        return {"error": "No data available"}
    
    # 1. Summary Statistics for Top Cards
    summary = {
        "total_students": len(df),
        "average_gpa": round(df["GPA"].mean(), 2),
        "average_attendance": round(df["Attendance_%"].mean(), 2),
        "average_stress": round(df["Stress_Level_(1-10)"].mean(), 2)
    }

    # 2. Scatter Plot Data: Study Hours vs GPA
    scatter_data = df[["Study_Hours_per_Day", "GPA", "Stress_Level_(1-10)", "Student_ID"]].to_dict(orient="records")

    # 3. Bar Chart Data: Average Scores by Subject (Midterm vs Final)
    avg_midterm = df["Midterm_Score"].mean()
    avg_final = df["Final_Score"].mean()
    score_comparison = [
        {"name": "Midterm", "score": round(avg_midterm, 2)},
        {"name": "Final", "score": round(avg_final, 2)}
    ]

    # 4. Radar Chart Data: Top Performers vs Struggling Brackets
    top_performers = df[df["GPA"] >= 8.5]
    struggling = df[df["GPA"] <= 6.5] # Broadened limit so it actually populates based on Kaggle data

    radar_data = [
        {
            "attribute": "Dedication (Study)",
            "Top": round((top_performers["Study_Hours_per_Day"].mean() / 10) * 100) if not top_performers.empty else 0,
            "Struggling": round((struggling["Study_Hours_per_Day"].mean() / 10) * 100) if not struggling.empty else 0,
        },
        {
            "attribute": "Rest (Sleep)",
            "Top": round((top_performers["Sleep_Hours"].mean() / 10) * 100) if not top_performers.empty else 0,
            "Struggling": round((struggling["Sleep_Hours"].mean() / 10) * 100) if not struggling.empty else 0,
        },
        {
            "attribute": "Engagement",
            "Top": round(top_performers["Attendance_%"].mean()) if not top_performers.empty else 0,
            "Struggling": round(struggling["Attendance_%"].mean()) if not struggling.empty else 0,
        },
        {
            "attribute": "Output",
            "Top": round(top_performers["Assignments_Completed_%"].mean()) if not top_performers.empty else 0,
            "Struggling": round(struggling["Assignments_Completed_%"].mean()) if not struggling.empty else 0,
        },
        {
            "attribute": "Stress",
            "Top": round((top_performers["Stress_Level_(1-10)"].mean() / 10) * 100) if not top_performers.empty else 0,
            "Struggling": round((struggling["Stress_Level_(1-10)"].mean() / 10) * 100) if not struggling.empty else 0,
        },
        {
            "attribute": "Distraction",
            "Top": round((top_performers["Social_Media_Hours"].mean() / 8) * 100) if not top_performers.empty else 0,
            "Struggling": round((struggling["Social_Media_Hours"].mean() / 8) * 100) if not struggling.empty else 0,
        }
    ]

    # 5. Area Chart: Engagement curve (Attendance vs Assignments over arbitrary sorted index)
    area_df = df.sort_values(by="Attendance_%")
    area_sample = area_df.iloc[::max(1, len(area_df)//50)][["Student_ID", "Attendance_%", "Assignments_Completed_%"]].to_dict(orient="records")

    # 6. Stacked Bar Chart: Gender Split
    gender_group = df.groupby("Gender").mean(numeric_only=True)
    gender_split = []
    if not gender_group.empty:
        for gender, row in gender_group.iterrows():
            gender_split.append({
                "gender": gender,
                "Midterm": round(row["Midterm_Score"], 1),
                "Final": round(row["Final_Score"], 1),
            })

    return {
        "summary": summary,
        "scatter_data": scatter_data,
        "score_comparison": score_comparison,
        "radar_data": radar_data,
        "area_sample": area_sample,
        "gender_split": gender_split
    }

@app.post("/api/upload")
async def upload_csv(file: UploadFile = File(...)):
    """Receives a CSV upload and replaces the current global dataset if schema matches."""
    global df
    contents = await file.read()
    try:
        new_df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
        required_columns = [
            "Student_ID", "Age", "Gender", "Study_Hours_per_Day", "Sleep_Hours", 
            "Attendance_%", "Assignments_Completed_%", "Midterm_Score", 
            "Final_Score", "Stress_Level_(1-10)", "Social_Media_Hours", "GPA"
        ]
        if all(col in new_df.columns for col in required_columns):
            df = new_df
            return {"message": f"Successfully loaded {len(df)} records.", "status": "success"}
        else:
            return {"error": "CSV is missing one or more required columns.", "status": "error"}
    except Exception as e:
         return {"error": str(e), "status": "error"}

@app.post("/api/add-student")
async def add_student(
    Student_ID: str = Form(...), Age: int = Form(...), Gender: str = Form(...),
    Study_Hours_per_Day: float = Form(...), Sleep_Hours: float = Form(...),
    Attendance: float = Form(...), Assignments_Completed: float = Form(...),
    Midterm_Score: float = Form(...), Final_Score: float = Form(...),
    Stress_Level: int = Form(...), Social_Media_Hours: float = Form(...), GPA: float = Form(...)
):
    global df
    new_record = {
        "Student_ID": Student_ID, "Age": Age, "Gender": Gender,
        "Study_Hours_per_Day": Study_Hours_per_Day, "Sleep_Hours": Sleep_Hours,
        "Attendance_%": Attendance, "Assignments_Completed_%": Assignments_Completed,
        "Midterm_Score": Midterm_Score, "Final_Score": Final_Score,
        "Stress_Level_(1-10)": Stress_Level, "Social_Media_Hours": Social_Media_Hours, "GPA": GPA
    }
    new_df = pd.DataFrame([new_record])
    if df.empty:
        df = new_df
    else:
        df = pd.concat([df, new_df], ignore_index=True)
    return {"message": f"Student {Student_ID} added successfully", "status": "success"}
