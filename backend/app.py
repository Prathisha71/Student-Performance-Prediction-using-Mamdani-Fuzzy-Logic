from flask import Flask, request, jsonify
from flask_cors import CORS
from fuzzy_logic import evaluate_prediction
from database import init_db, insert_prediction, fetch_predictions

app = Flask(__name__)
CORS(app)
app.config["DATABASE"] = "database.db"

with app.app_context():
    init_db(app.config["DATABASE"])


@app.route("/api/ping", methods=["GET"])
def ping():
    return jsonify({"status": "ok", "message": "Student Performance Prediction API is running."})


@app.route("/api/predict", methods=["POST"])
def predict():
    try:
        payload = request.get_json(force=True)
        required_fields = ["cgpa", "attendance", "internals", "cat1", "cat2", "fat"]
        for field in required_fields:
            if field not in payload:
                return jsonify({"error": f"Missing field: {field}"}), 400

        cgpa = float(payload["cgpa"])
        attendance = float(payload["attendance"])
        internals = float(payload["internals"])
        cat1 = float(payload["cat1"])
        cat2 = float(payload["cat2"])
        fat = float(payload["fat"])

        if not (0 <= cgpa <= 10):
            return jsonify({"error": "CGPA must be between 0 and 10."}), 400
        if not (0 <= attendance <= 100):
            return jsonify({"error": "Attendance must be between 0 and 100."}), 400
        if not (0 <= internals <= 30):
            return jsonify({"error": "Internals must be between 0 and 30."}), 400
        if not (0 <= cat1 <= 15):
            return jsonify({"error": "CAT 1 must be between 0 and 15."}), 400
        if not (0 <= cat2 <= 15):
            return jsonify({"error": "CAT 2 must be between 0 and 15."}), 400
        if not (0 <= fat <= 40):
            return jsonify({"error": "FAT must be between 0 and 40."}), 400

        result = evaluate_prediction(cgpa, attendance, internals, cat1, cat2, fat)
        record = {
            "cgpa": cgpa,
            "attendance": attendance,
            "internals": internals,
            "cat1": cat1,
            "cat2": cat2,
            "fat": fat,
            "total_marks": result["total_marks"],
            "predicted_performance": result["predicted_performance"],
            "confidence_score": result["confidence_score"],
            "fuzzy_score": result["fuzzy_score"],
            "recommendations": result["recommendations"],
            "rule_explanations": result["rule_explanations"],
            "membership_contributions": result["membership_contributions"],
        }
        insert_prediction(record, app.config["DATABASE"])

        return jsonify(result)
    except ValueError:
        return jsonify({"error": "Invalid numeric input provided."}), 400
    except Exception as exc:
        return jsonify({"error": "Server error", "details": str(exc)}), 500


@app.route("/api/predictions", methods=["GET"])
def predictions():
    history = fetch_predictions(app.config["DATABASE"])
    return jsonify({"history": history})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
