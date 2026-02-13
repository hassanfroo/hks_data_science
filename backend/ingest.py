import pandas as pd
import duckdb
import os
import glob
import json
from database import DB_PATH

def load_evaluation_data(file_path):
    """
    Ingest evaluation data from various formats into the raw schema.
    This is an example implementation for XLSX/CSV format.
    """
    conn = duckdb.connect(DB_PATH)
    
    # Example logic for a CSV/XLSX file containing course evals
    df = None
    if file_path.endswith('.csv'):
        df = pd.read_csv(file_path)
    elif file_path.endswith('.xlsx'):
        df = pd.read_excel(file_path)
    
    if df is not None:
        # 1. Resolve Professor
        for _, row in df.iterrows():
            prof_name = row.get('professor_name')
            course_code = row.get('course_code')
            
            # Upsert professor
            conn.execute("""
                INSERT OR IGNORE INTO professors (professor_id, name)
                VALUES (nextval('professor_id_seq'), ?)
            """, (prof_name,))
            
            prof_id = conn.execute("SELECT professor_id FROM professors WHERE name = ?", (prof_name,)).fetchone()[0]
            
            # Upsert Course
            conn.execute("""
                INSERT OR IGNORE INTO courses (course_code, title, concentration)
                VALUES (?, ?, ?)
            """, (course_code, row.get('course_title'), row.get('concentration')))
            
            # Insert Offering
            conn.execute("""
                INSERT INTO offerings (offering_id, course_code, semester, year, term)
                VALUES (nextval('offering_id_seq'), ?, ?, ?, ?)
            """, (course_code, row.get('semester'), row.get('year'), row.get('term')))
            
            off_id = conn.execute("SELECT max(offering_id) FROM offerings").fetchone()[0]
            
            # Insert Evaluation
            conn.execute("""
                INSERT INTO evaluations (eval_id, offering_id, professor_id, response_rate, n_respondents)
                VALUES (nextval('eval_id_seq'), ?, ?, ?, ?)
            """, (off_id, prof_id, row.get('response_rate'), row.get('n_respondents')))
            
            eval_id = conn.execute("SELECT max(eval_id) FROM evaluations").fetchone()[0]
            
            # Insert Metric Distributions (Simplified example)
            # In a real scenario, this would parse the specific categories
            metrics = {
                'instructor_rating': row.get('instructor_rating_dist'), # Assuming JSON string or dict
                'workload': row.get('workload_dist'),
                'course_overall': row.get('course_overall_dist')
            }
            
            for metric_type, dist in metrics.items():
                if isinstance(dist, str):
                    try:
                        dist = json.loads(dist)
                    except:
                        continue
                
                if isinstance(dist, dict):
                    for category, count in dist.items():
                        conn.execute("""
                            INSERT INTO metric_distributions (eval_id, metric_type, category, count)
                            VALUES (?, ?, ?, ?)
                        """, (eval_id, metric_type, category, count))
    
    conn.close()

if __name__ == "__main__":
    # Placeholder for batch ingestion
    data_dir = "data/raw"
    if not os.path.exists(data_dir):
        os.makedirs(data_dir)
    
    # Actual files would be placed in data/raw
    print("Ingestion script ready. Place raw files in data/raw for processing.")
