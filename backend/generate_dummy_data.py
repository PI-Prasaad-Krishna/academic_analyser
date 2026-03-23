import os
import csv
import random

random.seed(42) # For reproducible random data

def generate_data(n=250):
    data = []
    # Header matching the user's schema perfectly
    data.append([
        "Student_ID", "Age", "Gender", "Study_Hours_per_Day", "Sleep_Hours", 
        "Attendance_%", "Assignments_Completed_%", "Midterm_Score", 
        "Final_Score", "Stress_Level_(1-10)", "Social_Media_Hours", "GPA"
    ])
    
    for i in range(1, n+1):
        std_id = f"S{str(i).zfill(3)}"
        age = random.randint(18, 24)
        gender = random.choice(["Male", "Female"])
        
        # Adding some realistic statistical correlations for the charts
        study = round(random.gauss(5, 2), 1)
        study = max(1.0, min(10.0, study))
        
        sleep = round(random.gauss(7, 1.5), 1)
        sleep = max(4.0, min(10.0, sleep))
        
        attendance = round(random.gauss(85, 10), 1)
        attendance = max(50.0, min(100.0, attendance))
        
        assign = round(attendance * 0.7 + study * 2 + random.gauss(0, 5), 1)
        assign = max(0.0, min(100.0, assign))
        
        midterm = round(study * 3 + attendance * 0.4 + random.gauss(10, 8), 1)
        midterm = max(0.0, min(100.0, midterm))
        
        final = round(midterm * 0.6 + study * 3 + random.gauss(10, 5), 1)
        final = max(0.0, min(100.0, final))
        
        stress = int(max(1, min(10, round(10 - sleep + study * 0.3 + random.gauss(0, 1)))))
        
        social = round(max(0.0, min(8.0, 8 - study * 0.5 + random.gauss(0, 1))), 1)
        
        gpa = round(max(2.0, min(10.0, final * 0.08 + midterm * 0.02 + random.gauss(0, 0.5))), 1)
        
        data.append([
            std_id, age, gender, study, sleep, attendance, assign, 
            midterm, final, stress, social, gpa
        ])
        
    with open("dummy_students.csv", "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerows(data)

    print("Successfully generated dummy_students.csv with 250 rows!")

if __name__ == "__main__":
    generate_data()
