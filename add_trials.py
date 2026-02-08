"""
ADD 100 new trials to existing precached_trials.json and precached_insights.json
with specific risk distribution:
- 40% Easy (low threat, score 20-39)
- 40% High (high threat, score 76-95)
- 20% Medium (medium threat, score 40-75)
"""

import json
import random

# Seed for reproducibility
random.seed(2024)

# Configuration - ADD 100 new trials
NEW_TRIALS = 100
EASY_COUNT = 40  # 40% - Low risk
HIGH_COUNT = 40  # 40% - High risk
MEDIUM_COUNT = 20  # 20% - Medium risk

# Sample data pools
SPONSORS = [
    "Pfizer", "Novartis", "Roche", "Johnson & Johnson", "Merck", 
    "AstraZeneca", "Sanofi", "GlaxoSmithKline", "AbbVie", "Bristol-Myers Squibb",
    "Eli Lilly", "Amgen", "Gilead", "Biogen", "Regeneron",
    "Moderna", "BioNTech", "Takeda", "Bayer", "Boehringer Ingelheim"
]

PHASES = ["Phase 1", "Phase 1/2", "Phase 2", "Phase 2/3", "Phase 3", "Phase 4"]

INDICATIONS = [
    "Oncology", "Cardiology", "Neurology", "Immunology", "Dermatology",
    "Infectious Disease", "Endocrinology", "Pulmonology", "Gastroenterology", 
    "Rheumatology", "Hematology", "Nephrology", "Ophthalmology", "Rare Disease"
]

PRIMARY_ENDPOINTS = ["ORR", "PFS", "OS", "Safety", "DFS", "CR", "HbA1c", "EASI-75", "PASI-90"]

# Executive summary templates by risk level
EASY_SUMMARIES = [
    "Low-risk trial with strong sponsor track record and well-established endpoints. Enrollment targets are achievable with current site activation rates.",
    "Favorable risk profile with mature study design and experienced sponsor. Geographic distribution supports robust recruitment.",
    "Well-controlled study with low operational complexity. Sponsor's historical approval rate and regulatory relationships reduce uncertainty.",
    "Minimal competitive threat with differentiated mechanism of action. Strong enrollment momentum and experienced clinical operations team.",
    "Low execution risk due to focused indication and proven trial design. FDA breakthrough designation provides regulatory de-risking.",
]

HIGH_SUMMARIES = [
    "Critical threat level requiring immediate strategic response. Large enrollment, fast timeline, and well-funded sponsor create significant competitive pressure.",
    "High-priority competitor trial with substantial market disruption potential. Accelerated development timeline poses urgent threat to portfolio.",
    "Aggressive Phase 3 program with potential for first-mover advantage. Strong clinical data package and experienced development team.",
    "Major competitive threat with breakthrough therapy designation and expedited review pathway. Market entry could significantly erode share.",
    "High-risk trial from well-resourced competitor targeting core indication. Early efficacy signals suggest strong approval probability.",
]

MEDIUM_SUMMARIES = [
    "Moderate execution risk driven by mid-sized enrollment and multi-country complexity. Sponsor performance is solid but not exceptional.",
    "Mixed risk profile with some operational challenges offset by strong clinical design. Timeline monitoring recommended.",
    "Balanced threat assessment with manageable operational risks. Key success factors include enrollment pace and data quality.",
    "Moderate competitive threat with established sponsor but some regulatory uncertainty. Continue monitoring for protocol amendments.",
    "Medium priority surveillance recommended. Trial design is sound but execution timelines show some variance from plan.",
]

# Recommended actions by risk level
EASY_ACTIONS = [
    ["Continue routine monitoring of enrollment milestones.", "Maintain quarterly competitive intelligence updates.", "No immediate action required."],
    ["Standard surveillance protocol appropriate.", "Update competitive landscape annually.", "Monitor for protocol amendments."],
    ["Keep existing monitoring cadence.", "Review at next quarterly strategy meeting.", "No escalation needed."],
]

HIGH_ACTIONS = [
    ["Accelerate internal development timeline immediately.", "Initiate strategic partnership discussions.", "Prepare market access contingency plans."],
    ["Escalate to executive leadership for strategic review.", "Consider acquiring or partnering on complementary assets.", "Develop counter-positioning strategy."],
    ["Commission detailed competitive intelligence report.", "Evaluate lifecycle management options.", "Prepare defensive pricing strategy."],
]

MEDIUM_ACTIONS = [
    ["Increase monitoring cadence to monthly reviews.", "Assess impact scenarios at next portfolio review.", "Prepare contingency response options."],
    ["Conduct deeper competitive analysis within 30 days.", "Evaluate differentiation opportunities.", "Monitor regulatory milestones closely."],
    ["Schedule strategy session to discuss positioning.", "Review clinical development timeline flexibility.", "Strengthen key opinion leader engagement."],
]

def generate_trial(trial_num, risk_level):
    """Generate a single trial with specified risk level"""
    
    if risk_level == "Easy":
        threat_score = random.randint(20, 39)
    elif risk_level == "High":
        threat_score = random.randint(76, 95)
    else:  # Medium
        threat_score = random.randint(40, 75)
    
    trial_id = f"SYN-{trial_num:03d}"
    
    # Generate realistic values based on risk level
    if risk_level == "High":
        enrollment = random.randint(800, 3000)
        countries = random.randint(10, 25)
        sponsor_rate = round(random.uniform(0.70, 0.90), 2)
        market_size = round(random.uniform(8.0, 25.0), 1)
        has_fasttrack = random.choice([0, 1, 1])
    elif risk_level == "Easy":
        enrollment = random.randint(50, 400)
        countries = random.randint(1, 6)
        sponsor_rate = round(random.uniform(0.35, 0.55), 2)
        market_size = round(random.uniform(1.0, 5.0), 1)
        has_fasttrack = random.choice([0, 0, 0, 1])
    else:  # Medium
        enrollment = random.randint(200, 1000)
        countries = random.randint(4, 12)
        sponsor_rate = round(random.uniform(0.50, 0.70), 2)
        market_size = round(random.uniform(3.0, 12.0), 1)
        has_fasttrack = random.choice([0, 1])
    
    confidence = round(random.uniform(0.80, 0.95), 3)
    
    trial = {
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
    }
    
    return trial, confidence

def generate_insight(trial, confidence):
    """Generate insight for a trial"""
    
    risk_level = trial["threat_level"]
    
    if risk_level == "Easy":
        summary = random.choice(EASY_SUMMARIES)
        actions = random.choice(EASY_ACTIONS)
    elif risk_level == "High":
        summary = random.choice(HIGH_SUMMARIES)
        actions = random.choice(HIGH_ACTIONS)
    else:
        summary = random.choice(MEDIUM_SUMMARIES)
        actions = random.choice(MEDIUM_ACTIONS)
    
    insight = {
        "nct_id": trial["nct_id"],
        "threat_score": trial["threat_score"],
        "confidence": confidence,
        "revenue_impact_millions": round(trial["market_size_billions"] * random.uniform(40, 80), 1),
        "risk_level": risk_level,
        "executive_summary": summary,
        "recommended_actions": actions
    }
    
    return insight

def main():
    # Load existing data
    with open("backend/data/precached_trials.json", "r") as f:
        raw_trials = json.load(f)
    
    with open("backend/data/precached_insights.json", "r") as f:
        raw_insights = json.load(f)
    
    # Convert to list if dict (handle both formats)
    if isinstance(raw_trials, dict):
        existing_trials = list(raw_trials.values())
    else:
        existing_trials = raw_trials
    
    if isinstance(raw_insights, dict):
        existing_insights = list(raw_insights.values())
    else:
        existing_insights = raw_insights
    
    print(f"Existing trials: {len(existing_trials)}")
    print(f"Existing insights: {len(existing_insights)}")
    
    # Start numbering after existing trials
    start_num = len(existing_trials) + 1  # Dynamic start
    
    new_trials = []
    new_insights = []
    
    trial_num = start_num
    
    # Generate Easy trials (40%)
    print(f"Adding {EASY_COUNT} Easy (low-risk) trials...")
    for _ in range(EASY_COUNT):
        trial, confidence = generate_trial(trial_num, "Easy")
        new_trials.append(trial)
        new_insights.append(generate_insight(trial, confidence))
        trial_num += 1
    
    # Generate High trials (40%)
    print(f"Adding {HIGH_COUNT} High (high-risk) trials...")
    for _ in range(HIGH_COUNT):
        trial, confidence = generate_trial(trial_num, "High")
        new_trials.append(trial)
        new_insights.append(generate_insight(trial, confidence))
        trial_num += 1
    
    # Generate Medium trials (20%)
    print(f"Adding {MEDIUM_COUNT} Medium trials...")
    for _ in range(MEDIUM_COUNT):
        trial, confidence = generate_trial(trial_num, "Medium")
        new_trials.append(trial)
        new_insights.append(generate_insight(trial, confidence))
        trial_num += 1
    
    # Shuffle new trials
    combined = list(zip(new_trials, new_insights))
    random.shuffle(combined)
    new_trials, new_insights = zip(*combined)
    new_trials = list(new_trials)
    new_insights = list(new_insights)
    
    # Re-number new trials after shuffle (starting from start_num)
    for i, (trial, insight) in enumerate(zip(new_trials, new_insights), start_num):
        new_id = f"SYN-{i:03d}"
        trial["nct_id"] = new_id
        trial["id"] = new_id
        insight["nct_id"] = new_id
    
    # Combine with existing data
    all_trials = existing_trials + new_trials
    all_insights = existing_insights + new_insights
    
    # Save combined trials as LIST format
    with open("backend/data/precached_trials.json", "w") as f:
        json.dump(all_trials, f, indent=2)
    print(f"Saved {len(all_trials)} total trials to precached_trials.json")
    
    # Save combined insights as LIST format
    with open("backend/data/precached_insights.json", "w") as f:
        json.dump(all_insights, f, indent=2)
    print(f"Saved {len(all_insights)} total insights to precached_insights.json")
    
    # Print distribution summary for NEW trials
    easy = sum(1 for t in new_trials if t["threat_level"] == "Easy")
    high = sum(1 for t in new_trials if t["threat_level"] == "High")
    medium = sum(1 for t in new_trials if t["threat_level"] == "Medium")
    
    print(f"\n=== NEW Trials Distribution ===")
    print(f"Easy (Low Risk):   {easy} ({easy}%)")
    print(f"High Risk:         {high} ({high}%)")
    print(f"Medium Risk:       {medium} ({medium}%)")
    print(f"New Trials Added:  {len(new_trials)}")
    print(f"\n=== TOTAL ===")
    print(f"Total Trials:      {len(all_trials)}")
    print(f"Total Insights:    {len(all_insights)}")

if __name__ == "__main__":
    main()
