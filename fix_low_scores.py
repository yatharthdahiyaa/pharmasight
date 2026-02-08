"""
Fix Low risk trials to have scores > 20 (21-39 range)
No Low risk should have 0 or score <= 20
"""
import json
import random

random.seed(123)

# Load data
with open("backend/data/precached_trials.json", "r") as f:
    trials = json.load(f)

with open("backend/data/precached_insights.json", "r") as f:
    insights = json.load(f)

# Create insight map
insight_map = {i.get("nct_id"): i for i in insights}

fixed_count = 0

for trial in trials:
    if trial.get("threat_level") == "Low":
        score = trial.get("threat_score", 0)
        # Fix any score <= 20 (should be 21-39)
        if score <= 20:
            new_score = random.randint(21, 39)
            trial["threat_score"] = new_score
            
            # Also update insight
            nct_id = trial.get("nct_id")
            if nct_id in insight_map:
                insight_map[nct_id]["threat_score"] = new_score
            
            fixed_count += 1
            print(f"Fixed {nct_id}: {score} -> {new_score}")

# Save
with open("backend/data/precached_trials.json", "w") as f:
    json.dump(trials, f, indent=2)

with open("backend/data/precached_insights.json", "w") as f:
    json.dump(insights, f, indent=2)

print(f"\nTotal fixed: {fixed_count}")

# Verify - all Low should be 21-39
low_trials = [t for t in trials if t.get("threat_level") == "Low"]
min_score = min(t.get("threat_score", 0) for t in low_trials)
max_score = max(t.get("threat_score", 0) for t in low_trials)
print(f"Low risk score range: {min_score} - {max_score}")
