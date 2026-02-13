import duckdb
import os

DB_PATH = os.path.join("data", "hks_analytics.db")

def init_db():
    conn = duckdb.connect(DB_PATH)
    
    # Enable common extensions
    conn.execute("INSTALL icu; LOAD icu;")
    
    # Layer 2: Normalized Relational Model
    conn.execute("""
    CREATE TABLE IF NOT EXISTS courses (
        course_code VARCHAR PRIMARY KEY,
        title VARCHAR,
        description TEXT,
        concentration VARCHAR,
        is_stem BOOLEAN DEFAULT FALSE,
        is_core BOOLEAN DEFAULT FALSE
    );

    CREATE TABLE IF NOT EXISTS professors (
        professor_id INTEGER PRIMARY KEY,
        name VARCHAR UNIQUE
    );

    CREATE SEQUENCE IF NOT EXISTS professor_id_seq;

    CREATE TABLE IF NOT EXISTS offerings (
        offering_id INTEGER PRIMARY KEY,
        course_code VARCHAR REFERENCES courses(course_code),
        semester VARCHAR, -- e.g., 'Fall'
        year INTEGER,
        term VARCHAR,     -- e.g., 'Full'
        session VARCHAR,
        days VARCHAR,
        start_time TIME,
        end_time TIME,
        went_to_bidding BOOLEAN DEFAULT FALSE
    );

    CREATE SEQUENCE IF NOT EXISTS offering_id_seq;

    CREATE TABLE IF NOT EXISTS evaluations (
        eval_id INTEGER PRIMARY KEY,
        offering_id INTEGER REFERENCES offerings(offering_id),
        professor_id INTEGER REFERENCES professors(professor_id),
        response_rate DOUBLE,
        n_respondents INTEGER,
        n_enrolled INTEGER
    );

    CREATE SEQUENCE IF NOT EXISTS eval_id_seq;

    CREATE TABLE IF NOT EXISTS metric_distributions (
        eval_id INTEGER REFERENCES evaluations(eval_id),
        metric_type VARCHAR, -- 'instructor_rating', 'workload', 'course_overall', 'rigor'
        category VARCHAR,    -- e.g., 'Superior', 'Much more'
        count INTEGER
    );
    """)

    # Layer 3: Analytical Views
    conn.execute("""
    CREATE OR REPLACE VIEW v_metric_weights AS
    SELECT 'instructor_rating' as metric_type, 'Superior' as category, 100 as weight UNION ALL
    SELECT 'instructor_rating', 'Good', 75 UNION ALL
    SELECT 'instructor_rating', 'Average', 50 UNION ALL
    SELECT 'instructor_rating', 'Satisfactory', 25 UNION ALL
    SELECT 'instructor_rating', 'Poor', 0 UNION ALL
    
    SELECT 'workload', 'Much more', 100 UNION ALL
    SELECT 'workload', 'Somewhat more', 75 UNION ALL
    SELECT 'workload', 'Average', 50 UNION ALL
    SELECT 'workload', 'Somewhat less', 25 UNION ALL
    SELECT 'workload', 'Much less', 0 UNION ALL
    
    SELECT 'course_overall', 'Superior', 100 UNION ALL
    SELECT 'course_overall', 'Good', 75 UNION ALL
    SELECT 'course_overall', 'Average', 50 UNION ALL
    SELECT 'course_overall', 'Satisfactory', 25 UNION ALL
    SELECT 'course_overall', 'Poor', 0;

    CREATE OR REPLACE VIEW v_computed_metrics AS
    SELECT 
        md.eval_id,
        md.metric_type,
        SUM(md.count * mw.weight) / NULLIF(SUM(md.count), 0) as computed_score
    FROM metric_distributions md
    JOIN v_metric_weights mw ON md.metric_type = mw.metric_type AND md.category = mw.category
    GROUP BY 1, 2;

    CREATE OR REPLACE VIEW v_analytical_offerings AS
    SELECT 
        o.offering_id,
        o.course_code,
        c.title,
        c.concentration,
        o.semester,
        o.year,
        p.name as professor_name,
        e.response_rate,
        ir.computed_score as instructor_rating,
        wl.computed_score as workload,
        co.computed_score as course_rating
    FROM offerings o
    JOIN courses c ON o.course_code = c.course_code
    JOIN evaluations e ON o.offering_id = e.offering_id
    JOIN professors p ON e.professor_id = p.professor_id
    LEFT JOIN v_computed_metrics ir ON e.eval_id = ir.eval_id AND ir.metric_type = 'instructor_rating'
    LEFT JOIN v_computed_metrics wl ON e.eval_id = wl.eval_id AND wl.metric_type = 'workload'
    LEFT JOIN v_computed_metrics co ON e.eval_id = co.eval_id AND co.metric_type = 'course_overall';
    """)
    
    conn.close()
    print(f"Database initialized at {DB_PATH}")

if __name__ == "__main__":
    init_db()
