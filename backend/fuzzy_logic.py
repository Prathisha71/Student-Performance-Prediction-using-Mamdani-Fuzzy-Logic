import numpy as np
import skfuzzy as fuzz


def create_universe():
    x_cgpa = np.arange(0, 10.1, 0.1)
    x_attendance = np.arange(0, 101, 1)
    x_total = np.arange(0, 101, 1)
    return x_cgpa, x_attendance, x_total


def create_memberships():
    x_cgpa, x_attendance, x_total = create_universe()

    memberships = {
        "cgpa": {
            "low": fuzz.trimf(x_cgpa, [0, 0, 5]),
            "medium": fuzz.trimf(x_cgpa, [3.5, 5.5, 7]),
            "high": fuzz.trimf(x_cgpa, [6, 8, 10]),
        },
        "attendance": {
            "low": fuzz.trimf(x_attendance, [0, 0, 55]),
            "mandatory": fuzz.trimf(x_attendance, [45, 70, 85]),
            "high": fuzz.trimf(x_attendance, [75, 100, 100]),
        },
        "total": {
            "fail": fuzz.trimf(x_total, [0, 0, 40]),
            "needs_improvement": fuzz.trimf(x_total, [25, 45, 60]),
            "satisfactory": fuzz.trimf(x_total, [50, 65, 75]),
            "good": fuzz.trimf(x_total, [68, 78, 88]),
            "excellent": fuzz.trimf(x_total, [82, 100, 100]),
        },
    }

    return x_cgpa, x_attendance, x_total, memberships


def fuzzify_input(cgpa, attendance, total_marks):
    x_cgpa, x_attendance, x_total, memberships = create_memberships()

    return {
        "cgpa": {
            "low": fuzz.interp_membership(x_cgpa, memberships["cgpa"]["low"], cgpa),
            "medium": fuzz.interp_membership(x_cgpa, memberships["cgpa"]["medium"], cgpa),
            "high": fuzz.interp_membership(x_cgpa, memberships["cgpa"]["high"], cgpa),
        },
        "attendance": {
            "low": fuzz.interp_membership(x_attendance, memberships["attendance"]["low"], attendance),
            "mandatory": fuzz.interp_membership(x_attendance, memberships["attendance"]["mandatory"], attendance),
            "high": fuzz.interp_membership(x_attendance, memberships["attendance"]["high"], attendance),
        },
        "total": {
            "fail": fuzz.interp_membership(x_total, memberships["total"]["fail"], total_marks),
            "needs_improvement": fuzz.interp_membership(x_total, memberships["total"]["needs_improvement"], total_marks),
            "satisfactory": fuzz.interp_membership(x_total, memberships["total"]["satisfactory"], total_marks),
            "good": fuzz.interp_membership(x_total, memberships["total"]["good"], total_marks),
            "excellent": fuzz.interp_membership(x_total, memberships["total"]["excellent"], total_marks),
        },
    }


def infer_rules(fuzz):
    x_cgpa, x_attendance, x_total, memberships = create_memberships()

    rule_outputs = {
        "excellent": np.zeros_like(x_total),
        "good": np.zeros_like(x_total),
        "satisfactory": np.zeros_like(x_total),
        "needs_improvement": np.zeros_like(x_total),
        "fail": np.zeros_like(x_total),
    }

    activations = []

    def add_rule(name, strength, target):
        clip = np.fmin(strength, memberships["total"][target])
        rule_outputs[target] = np.fmax(rule_outputs[target], clip)
        activations.append({"rule": name, "strength": float(strength), "target": target})

    cg_low = fuzz["cgpa"]["low"]
    cg_med = fuzz["cgpa"]["medium"]
    cg_high = fuzz["cgpa"]["high"]
    att_low = fuzz["attendance"]["low"]
    att_man = fuzz["attendance"]["mandatory"]
    att_hi = fuzz["attendance"]["high"]
    tot_fail = fuzz["total"]["fail"]
    tot_needs = fuzz["total"]["needs_improvement"]
    tot_sat = fuzz["total"]["satisfactory"]
    tot_good = fuzz["total"]["good"]
    tot_ex = fuzz["total"]["excellent"]

    add_rule(
        "If CGPA is high and Attendance is high and Total is excellent then Performance is Excellent",
        np.fmin(np.fmin(cg_high, att_hi), tot_ex),
        "excellent",
    )

    add_rule(
        "If CGPA is high and Attendance is mandatory and Total is good then Performance is Good",
        np.fmin(np.fmin(cg_high, att_man), tot_good),
        "good",
    )

    add_rule(
        "If CGPA is medium and Attendance is high and Total is satisfactory then Performance is Satisfactory",
        np.fmin(np.fmin(cg_med, att_hi), tot_sat),
        "satisfactory",
    )

    add_rule(
        "If CGPA is medium and Attendance is mandatory and Total is needs improvement then Performance is Needs Improvement",
        np.fmin(np.fmin(cg_med, att_man), tot_needs),
        "needs_improvement",
    )

    add_rule(
        "If CGPA is low or Attendance is low or Total is fail then Performance is Fail",
        np.fmax(np.fmax(cg_low, att_low), tot_fail),
        "fail",
    )

    add_rule(
        "If CGPA is high and Total is excellent then Performance is Excellent",
        np.fmin(cg_high, tot_ex),
        "excellent",
    )

    add_rule(
        "If Attendance is high and Total is good then Performance is Good",
        np.fmin(att_hi, tot_good),
        "good",
    )

    add_rule(
        "If CGPA is medium and Total is satisfactory then Performance is Satisfactory",
        np.fmin(cg_med, tot_sat),
        "satisfactory",
    )

    aggregated = np.fmax(
        np.fmax(np.fmax(rule_outputs["fail"], rule_outputs["needs_improvement"]),
                 np.fmax(rule_outputs["satisfactory"], rule_outputs["good"])),
        rule_outputs["excellent"],
    )

    return {
        "outputs": rule_outputs,
        "aggregated": aggregated,
        "activations": activations,
        "universe": x_total,
    }


def defuzzify(aggregated, universe):
    if np.fmax.reduce(aggregated) == 0:
        return 0.0
    return float(fuzz.defuzz(universe, aggregated, "centroid"))


def classify_score(score):
    if score < 40:
        return "Fail"
    if score < 55:
        return "Needs Improvement"
    if score < 70:
        return "Satisfactory"
    if score < 85:
        return "Good"
    return "Excellent"


def score_confidence(activations):
    best = max((entry["strength"] for entry in activations), default=0.0)
    return round(float(best) * 100, 1)


def build_explanation(activations):
    explanation = []
    for entry in activations:
        explanation.append({
            "rule": entry["rule"],
            "target": entry["target"].replace("_", " ").title(),
            "activation": round(entry["strength"] * 100, 1),
        })
    return explanation


def recommendations(prediction_label):
    tips = {
        "Excellent": [
            "Keep refining your study schedule to stay consistent.",
            "Review past papers and share your best practices with peers.",
            "Use your strong performance to explore advanced topics.",
        ],
        "Good": [
            "Strengthen weaker sections and focus on high-value concepts.",
            "Maintain your attendance streak to support steady progress.",
            "Practice additional mock tests before the next exam.",
        ],
        "Satisfactory": [
            "Improve time management for assignments and revision.",
            "Ask instructors for clarification on difficult topics.",
            "Track your internal marks and address gaps every week.",
        ],
        "Needs Improvement": [
            "Attend extra tutorials and form small study groups.",
            "Set weekly goals for CATs and final exam preparation.",
            "Focus on attendance and regular practice to build momentum.",
        ],
        "Fail": [
            "Book a meeting with your instructor to create an improvement plan.",
            "Review fundamentals and solve step-by-step problems daily.",
            "Use attendance and internal evaluations to identify weak areas.",
        ],
    }
    return tips.get(prediction_label, [])


def evaluate_prediction(cgpa, attendance, internals, cat1, cat2, fat):
    total_marks = internals + cat1 + cat2 + fat
    fuzzified = fuzzify_input(cgpa, attendance, total_marks)
    rule_inf = infer_rules(fuzzified)
    crisp_score = defuzzify(rule_inf["aggregated"], rule_inf["universe"])
    label = classify_score(crisp_score)
    confidence = score_confidence(rule_inf["activations"])
    explanation = build_explanation(rule_inf["activations"])

    membership_contributions = {
        "cgpa": fuzzified["cgpa"],
        "attendance": fuzzified["attendance"],
        "total": fuzzified["total"],
        "outputs": {
            "fail": float(np.max(rule_inf["outputs"]["fail"])),
            "needs_improvement": float(np.max(rule_inf["outputs"]["needs_improvement"])),
            "satisfactory": float(np.max(rule_inf["outputs"]["satisfactory"])),
            "good": float(np.max(rule_inf["outputs"]["good"])),
            "excellent": float(np.max(rule_inf["outputs"]["excellent"])),
        },
    }

    return {
        "predicted_performance": label,
        "total_marks": round(total_marks, 1),
        "fuzzy_score": round(crisp_score, 1),
        "confidence_score": confidence,
        "recommendations": recommendations(label),
        "rule_explanations": explanation,
        "membership_contributions": membership_contributions,
    }
