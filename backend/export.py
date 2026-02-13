import pandas as pd
import duckdb
import os
from database import DB_PATH

def export_to_csv(query, output_filename):
    """
    Exports the results of a SQL query from DuckDB to a CSV file.
    Useful for filtered views or full analytical tables.
    """
    conn = duckdb.connect(DB_PATH)
    try:
        df = conn.execute(query).df()
        output_path = os.path.join("exports", output_filename)
        if not os.path.exists("exports"):
            os.makedirs("exports")
        
        df.to_csv(output_path, index=False)
        return output_path
    finally:
        conn.close()

def export_full_database_dump(output_filename):
    """
    Export the entire analytical view to a CSV.
    """
    return export_to_csv("SELECT * FROM v_analytical_offerings", output_filename)

if __name__ == "__main__":
    # Example export
    path = export_full_database_dump("hks_analytical_dump.csv")
    print(f"Export complete: {path}")
