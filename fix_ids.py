"""
FIX duplicate IDs in precached data by assigning unique sequential IDs
"""
import json

# Load existing data
with open("backend/data/precached_trials.json", "r") as f:
    trials = json.load(f)

with open("backend/data/precached_insights.json", "r") as f:
    insights = json.load(f)

print(f"Trials: {len(trials)}, Insights: {len(insights)}")

# Check for duplicates
ids = [t.get('nct_id') or t.get('id') for t in trials]
print(f"Unique IDs before fix: {len(set(ids))}")

# Re-assign unique IDs
for i, trial in enumerate(trials, 1):
    new_id = f"SYN-{i:03d}"
    trial["nct_id"] = new_id
    trial["id"] = new_id

# Match insights to new IDs
for i, insight in enumerate(insights, 1):
    new_id = f"SYN-{i:03d}"
    insight["nct_id"] = new_id

# Verify uniqueness
ids_after = [t.get('nct_id') for t in trials]
print(f"Unique IDs after fix: {len(set(ids_after))}")

# Save fixed data
with open("backend/data/precached_trials.json", "w") as f:
    json.dump(trials, f, indent=2)
    
with open("backend/data/precached_insights.json", "w") as f:
    json.dump(insights, f, indent=2)

print(f"Fixed! {len(trials)} trials with unique IDs SYN-001 to SYN-{len(trials):03d}")
