"""
Expand to 200 trials total:
- Rename "Easy" to "Low" 
- Add 75 more trials (to go from 125 to 200)
- Distribution for new 75: 40% Low, 40% High, 20% Medium
- Low risk scores: 22-39
"""
import json
import random

random.seed(2025)

# Configuration for NEW trials (75 to add)
NEW_TRIALS = 75
LOW_COUNT = 30   # 40% of 75
HIGH_COUNT = 30  # 40% of 75
MEDIUM_COUNT = 15  # 20% of 75

SPONSORS = [
    "Pfizer", "Novartis", "Roche", "Johnson & Johnson", "Merck", 
    "AstraZeneca", "Sanofi", "GlaxoSmithKline", "AbbVie", "Bristol-Myers Squibb",
    "Eli Lilly", "Amgen", "Gilead", "Biogen", "Regeneron",
    "Moderna", "BioNTech", "Takeda", "Bayer", "Boehringer Ingelheim"
]

PHASES = ["Phase 1", "Phase 1/2", "Phase 2", "Phase 2/3", "Phase 3", "Phase 4"]
INDICATIONS = ["Oncology", "Cardiology", "Neurology", "Immunology", "Dermatology",
    "Infectious Disease", "Endocrinology", "Pulmonology", "Gastroenterology", 
    "Rheumatology", "Hematology", "Nephrology", "Ophthalmology", "Rare Disease"]
PRIMARY_ENDPOINTS = ["ORR", "PFS", "OS", "Safety", "DFS", "CR", "HbA1c", "EASI-75", "PASI-90"]

LOW_SUMMARIES = [
    "Low-risk trial with strong sponsor track record and well-established endpoints. Enrollment targets are achievable.",
    "Favorable risk profile with mature study design. Geographic distribution supports robust recruitment.",
    "Well-controlled study with low operational complexity. Sponsor's historical approval rate reduces uncertainty.",
    "Minimal competitive threat with differentiated mechanism. Strong enrollment momentum.",
    "Low execution risk due to focused indication and proven trial design.",
]

HIGH_SUMMARIES = [
    "Critical threat level requiring immediate strategic response. Large enrollment and well-funded sponsor create competitive pressure.",
    "High-priority competitor trial with substantial market disruption potential. Accelerated development timeline.",
    "Aggressive Phase 3 program with potential for first-mover advantage. Strong clinical data package.",
    "Major competitive threat with breakthrough therapy designation and expedited review pathway.",
    "High-risk trial from well-resourced competitor targeting core indication.",
]

MEDIUM_SUMMARIES = [
    "Moderate execution risk driven by mid-sized enrollment and multi-country complexity.",
    "Mixed risk profile with some operational challenges offset by strong clinical design.",
    "Balanced threat assessment with manageable operational risks.",
    "Moderate competitive threat with established sponsor but some regulatory uncertainty.",
    "Medium priority surveillance recommended. Trial design is sound.",
]

LOW_ACTIONS = [
    ["Continue routine monitoring.", "Maintain quarterly updates.", "No immediate action required."],
    ["Standard surveillance appropriate.", "Update competitive landscape annually.", "Monitor for amendments."],
]

HIGH_ACTIONS = [
    ["Accelerate internal development timeline.", "Initiate strategic partnership discussions.", "Prepare contingency plans."],
    ["Escalate to executive leadership.", "Consider acquiring complementary assets.", "Develop counter-positioning."],
]

MEDIUM_ACTIONS = [
    ["Increase monitoring cadence to monthly.", "Assess impact scenarios.", "Prepare contingency options."],
    ["Conduct deeper competitive analysis.", "Evaluate differentiation opportunities.", "Monitor regulatory milestones."],
]

def generate_trial(trial_num, risk_level):
    if risk_level == "Low":
        threat_score = random.randint(22, 39)  # Updated range
    elif risk_level == "High":
        threat_score = random.randint(76, 95)
    else:
        threat_score = random.randint(40, 75)
    
    trial_id = f"SYN-{trial_num:03d}"
    
    if risk_level == "High":
        enrollment = random.randint(800, 3000)
        countries = random.randint(10, 25)
        sponsor_rate = round(random.uniform(0.70, 0.90), 2)
        market_size = round(random.uniform(8.0, 25.0), 1)
        has_fasttrack = random.choice([0, 1, 1])
    elif risk_level == "Low":
        enrollment = random.randint(50, 400)
        countries = random.randint(1, 6)
        sponsor_rate = round(random.uniform(0.35, 0.55), 2)
        market_size = round(random.uniform(1.0, 5.0), 1)
        has_fasttrack = random.choice([0, 0, 0, 1])
    else:
        enrollment = random.randint(200, 1000)
        countries = random.randint(4, 12)
        sponsor_rate = round(random.uniform(0.50, 0.70), 2)
        market_size = round(random.uniform(3.0, 12.0), 1)
        has_fasttrack = random.choice([0, 1])
    
    confidence = round(random.uniform(0.80, 0.95), 3)
    
    return {
        "nct_id": trial_id,
        "sponsor": random.choice(SPONSORS),
        "phase": random.choice(PHASES),
        "enrollment": enrollment,
        "is_randomized": random.choice([0, 1]),
        "is_placebo_controlled": random.choice([0, 1]),
        "primary_endpoint": random.choice(PRIMARY_ENDPOINTS),
        "indication": random.choice(INDICATIONS),
        "trial_age_days": random.randint(100, 1200),
        "countries_count": countries,
        "has_fda_fasttrack": has_fasttrack,
        "sponsor_approval_rate": sponsor_rate,
        "market_size_billions": market_size,
        "threat_score": threat_score,
        "threat_level": risk_level,
        "confidence": confidence,
        "id": trial_id,
        "title": f"A Phase {random.choice(['1', '2', '3'])} Study of {random.choice(['Novel', 'Investigational', 'Experimental'])} {random.choice(['Compound', 'Therapy', 'Treatment'])} in {random.choice(INDICATIONS)}"
    }, confidence

def generate_insight(trial, confidence):
    risk_level = trial["threat_level"]
    
    if risk_level == "Low":
        summary = random.choice(LOW_SUMMARIES)
        actions = random.choice(LOW_ACTIONS)
    elif risk_level == "High":
        summary = random.choice(HIGH_SUMMARIES)
        actions = random.choice(HIGH_ACTIONS)
    else:
        summary = random.choice(MEDIUM_SUMMARIES)
        actions = random.choice(MEDIUM_ACTIONS)
    
    return {
        "nct_id": trial["nct_id"],
        "threat_score": trial["threat_score"],
        "confidence": confidence,
        "revenue_impact_millions": round(trial["market_size_billions"] * random.uniform(40, 80), 1),
        "risk_level": risk_level,
        "executive_summary": summary,
        "recommended_actions": actions
    }

def main():
    # Load existing data
    with open("backend/data/precached_trials.json", "r") as f:
        trials = json.load(f)
    with open("backend/data/precached_insights.json", "r") as f:
        insights = json.load(f)
    
    print(f"Existing: {len(trials)} trials, {len(insights)} insights")
    
    # 1. Rename "Easy" to "Low" in existing data
    for trial in trials:
        if trial.get("threat_level") == "Easy":
            trial["threat_level"] = "Low"
            # Also update score to be in 22-39 range if currently below 22
            if trial.get("threat_score", 0) < 22:
                trial["threat_score"] = random.randint(22, 39)
    
    for insight in insights:
        if insight.get("risk_level") == "Easy":
            insight["risk_level"] = "Low"
    
    print("Renamed 'Easy' to 'Low' in existing data")
    
    # 2. Add 75 new trials (starting from SYN-126)
    start_num = len(trials) + 1
    new_trials = []
    new_insights = []
    trial_num = start_num
    
    # Low (40%)
    for _ in range(LOW_COUNT):
        trial, conf = generate_trial(trial_num, "Low")
        new_trials.append(trial)
        new_insights.append(generate_insight(trial, conf))
        trial_num += 1
    
    # High (40%)
    for _ in range(HIGH_COUNT):
        trial, conf = generate_trial(trial_num, "High")
        new_trials.append(trial)
        new_insights.append(generate_insight(trial, conf))
        trial_num += 1
    
    # Medium (20%)
    for _ in range(MEDIUM_COUNT):
        trial, conf = generate_trial(trial_num, "Medium")
        new_trials.append(trial)
        new_insights.append(generate_insight(trial, conf))
        trial_num += 1
    
    # Shuffle new trials
    combined = list(zip(new_trials, new_insights))
    random.shuffle(combined)
    new_trials, new_insights = zip(*combined)
    new_trials, new_insights = list(new_trials), list(new_insights)
    
    # Re-number after shuffle
    for i, (trial, insight) in enumerate(zip(new_trials, new_insights), start_num):
        new_id = f"SYN-{i:03d}"
        trial["nct_id"] = new_id
        trial["id"] = new_id
        insight["nct_id"] = new_id
    
    # Combine
    all_trials = trials + new_trials
    all_insights = insights + new_insights
    
    # Save
    with open("backend/data/precached_trials.json", "w") as f:
        json.dump(all_trials, f, indent=2)
    with open("backend/data/precached_insights.json", "w") as f:
        json.dump(all_insights, f, indent=2)
    
    # Stats
    low = sum(1 for t in all_trials if t.get("threat_level") == "Low")
    high = sum(1 for t in all_trials if t.get("threat_level") == "High")
    medium = sum(1 for t in all_trials if t.get("threat_level") == "Medium")
    
    print(f"\n=== FINAL TOTALS ===")
    print(f"Total Trials: {len(all_trials)}")
    print(f"Low Risk:   {low}")
    print(f"High Risk:  {high}")
    print(f"Medium Risk: {medium}")

if __name__ == "__main__":
    main()
