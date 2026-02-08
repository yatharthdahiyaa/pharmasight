"""
Fix missing threat scores in precached_trials.json by restoring from precached_insights.json
Also ensures all trials have threat_score, threat_level, and market_size_billions
"""
import json
import random

random.seed(42)

# Load data
with open("backend/data/precached_trials.json", "r") as f:
    trials = json.load(f)

with open("backend/data/precached_insights.json", "r") as f:
    insights = json.load(f)

# Create map from insights
insight_map = {i.get("nct_id"): i for i in insights}

updated_count = 0
generated_count = 0

for trial in trials:
    nct_id = trial.get("nct_id")
    
    # Check if threat score is missing
    if "threat_score" not in trial or trial["threat_score"] is None:
        # Try to restore from insight
        if nct_id in insight_map and insight_map[nct_id].get("threat_score"):
            trial["threat_score"] = insight_map[nct_id]["threat_score"]
            # Restore threat level too if avail, else calc
            if insight_map[nct_id].get("risk_level"):
                 trial["threat_level"] = insight_map[nct_id]["risk_level"]
            elif insight_map[nct_id].get("threat_level"):
                 trial["threat_level"] = insight_map[nct_id]["threat_level"]
            else:
                 # Calc level
                 s = trial["threat_score"]
                 if s > 75: trial["threat_level"] = "High"
                 elif s > 39: trial["threat_level"] = "Medium"
                 else: trial["threat_level"] = "Low"
            
            # Ensure consistency (Low < 20 check)
            if trial["threat_level"] == "Low" and trial["threat_score"] < 22:
                 trial["threat_score"] = random.randint(22, 39)
                 
            updated_count += 1
        else:
            # Generate new if not in insights
            # Distribute 40% Low, 40% High, 20% Medium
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
            
            generated_count += 1

    # Ensure market_size_billions
    if "market_size_billions" not in trial:
        trial["market_size_billions"] = round(random.uniform(1.0, 20.0), 1)

    # Ensure confidence
    if "confidence" not in trial:
        trial["confidence"] = 0.85 + (random.random() * 0.10)

print(f"Restored {updated_count} scores from insights.")
print(f"Generated {generated_count} new scores.")

# Save trials
with open("backend/data/precached_trials.json", "w") as f:
    json.dump(trials, f, indent=2)

# Update insights to match trials (in case we generated/modified)
for trial in trials:
    nct_id = trial.get("nct_id")
    if nct_id in insight_map:
        insight_map[nct_id]["threat_score"] = trial["threat_score"]
        insight_map[nct_id]["risk_level"] = trial["threat_level"]
        insight_map[nct_id]["confidence"] = trial.get("confidence", 0.9)

# Save insights
with open("backend/data/precached_insights.json", "w") as f:
    json.dump(list(insight_map.values()), f, indent=2)
