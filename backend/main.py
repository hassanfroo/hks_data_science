from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import duckdb
from .database import DB_PATH

app = FastAPI(title="HKS Course Analytics API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/courses")
async def get_courses():
    conn = duckdb.connect(DB_PATH)
    results = conn.execute("SELECT * FROM v_analytical_offerings").df().to_dict(orient="records")
    conn.close()
    return results

@app.get("/api/health")
async def health_check():
    return {"status": "ok", "db": DB_PATH}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
