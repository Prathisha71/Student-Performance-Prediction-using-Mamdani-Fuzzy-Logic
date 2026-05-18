import sqlite3
from datetime import datetime
import os


def get_db_path(db_path=None):
    if db_path:
        return os.path.abspath(db_path)
    return os.path.abspath(os.path.join(os.path.dirname(__file__), "database.db"))


def get_connection(db_path=None):
    path = get_db_path(db_path)
    conn = sqlite3.connect(path, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_db(db_path=None):
    conn = get_connection(db_path)
    cursor = conn.cursor()
    cursor.execute(
        """
        CREATE TABLE IF NOT EXISTS predictions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp TEXT NOT NULL,
            cgpa REAL NOT NULL,
            attendance REAL NOT NULL,
            internals REAL NOT NULL,
            cat1 REAL NOT NULL,
            cat2 REAL NOT NULL,
            fat REAL NOT NULL,
            total_marks REAL NOT NULL,
            predicted_performance TEXT NOT NULL,
            confidence_score REAL NOT NULL,
            fuzzy_score REAL NOT NULL,
            recommendations TEXT NOT NULL,
            rule_explanations TEXT NOT NULL,
            membership_contributions TEXT NOT NULL
        )
        """
    )
    conn.commit()
    conn.close()


def insert_prediction(payload, db_path=None):
    conn = get_connection(db_path)
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO predictions (
            timestamp, cgpa, attendance, internals, cat1, cat2, fat,
            total_marks, predicted_performance, confidence_score, fuzzy_score,
            recommendations, rule_explanations, membership_contributions
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            datetime.utcnow().isoformat(),
            payload["cgpa"],
            payload["attendance"],
            payload["internals"],
            payload["cat1"],
            payload["cat2"],
            payload["fat"],
            payload["total_marks"],
            payload["predicted_performance"],
            payload["confidence_score"],
            payload["fuzzy_score"],
            ", ".join(payload["recommendations"]),
            str(payload["rule_explanations"]),
            str(payload["membership_contributions"]),
        ),
    )
    conn.commit()
    conn.close()


def fetch_predictions(db_path=None):
    conn = get_connection(db_path)
    cursor = conn.cursor()
    cursor.execute(
        "SELECT * FROM predictions ORDER BY id DESC LIMIT 50"
    )
    rows = cursor.fetchall()
    conn.close()
    return [dict(row) for row in rows]
