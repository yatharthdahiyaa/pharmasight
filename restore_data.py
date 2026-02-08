"""
Regenerate missing trials (SYN-001 to SYN-025) to restore total count to 200.
Ensures all required fields are present.
"""
import json
import random

random.seed(42) # Use fixed seed for reproducibility

# Load existing
with open("backend/data/precached_trials.json", "r") as f:
    existing_trials = json.load(f)

# Determine missing IDs
existing_ids = set(t.get("nct_id") for t in existing_trials)
missing_ids = [f"SYN-{i:03d}" for i in range(1, 26) if f"SYN-{i:03d}" not in existing_ids]

print(f"Regenerating {len(missing_ids)} trials: {missing_ids}")

new_trials = []
new_insights = []

sponsors = ["BioNova", "LifeGen", "MedicaLabs", "CuraThera", "NeuroPharm", "PharmaCorp", "ArgoBio", "Zenith", "Apex", "Vertex"]
phases = ["Phase 1", "Phase 2", "Phase 3", "Phase 4"]
indications = ["Oncology", "Neurology", "Immunology", "Cardiology", "Dermatology", "Rare Disease"]

for nct_id in missing_ids:
    phase = random.choice(phases)
    indication = random.choice(indications)
    sponsor = random.choice(sponsors)
    
    # Generate Trial
    trial = {
        "nct_id": nct_id,
        "id": nct_id,
        "sponsor": sponsor,
        "phase": phase,
        "enrollment": random.randint(50, 2000),
        "is_randomized": random.choice([0, 1]),
        "is_placebo_controlled": random.choice([0, 1]),
        "primary_endpoint": "Efficacy", # Simplified
        "indication": indication,
        "trial_age_days": random.randint(100, 1500),
        "countries_count": random.randint(1, 30),
        "has_fda_fasttrack": random.choice([0, 1]),
        "sponsor_approval_rate": round(random.uniform(0.3, 0.9), 2),
        "market_size_billions": round(random.uniform(1.0, 20.0), 1),
        "title": f"A {phase} Study of Experimental Compound in {indication}",
        "confidence": round(0.80 + (random.random() * 0.15), 3)
    }

    # Threat Score
    r = random.random()
    if r < 0.4:
        trial["threat_level"] = "Low"
        trial["threat_score"] = random.randint(22, 39)
    elif r < 0.8:
        trial["threat_level"] = "High"
        trial["threat_score"] = random.randint(76, 95)
    else:
        trial["threat_level"] = "Medium"
        trial["threat_score"] = random.randint(40, 75)

    new_trials.append(trial)
    
    # Generate Insight
    insight = {
        "nct_id": nct_id,
        "id": nct_id,
        "threat_score": trial["threat_score"],
        "threat_level": trial["threat_level"],
        "risk_level": trial["threat_level"], # Backend uses both keys sometimes
        "confidence": trial["confidence"],
        "executive_summary": f"This trial for {indication} shows {trial['threat_level']} risk characteristics based on enrollment and market factors.",
        "recommended_actions": ["Monitor enrollment", "Review protocol"]
    }
    new_insights.append(insight)

# Load existing insights
with open("backend/data/precached_insights.json", "r") as f:
    existing_insights = json.load(f)

# Combine
all_trials = new_trials + existing_trials
# Sort by ID
all_trials.sort(key=lambda x: x.get("nct_id"))

all_insights = new_insights + existing_insights
# Sort by ID
all_insights.sort(key=lambda x: x.get("nct_id"))

print(f"Total trials now: {len(all_trials)}")
print(f"Total insights now: {len(all_insights)}")

# Save
with open("backend/data/precached_trials.json", "w") as f:
    json.dump(all_trials, f, indent=2)

with open("backend/data/precached_insights.json", "w") as f:
    json.dump(all_insights, f, indent=2)
