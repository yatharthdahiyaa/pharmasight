"""
Delete first 25 trials and their corresponding insights.
"""
import json

# Load trials
with open("backend/data/precached_trials.json", "r") as f:
    trials = json.load(f)

# Identify first 25 to delete
to_delete = trials[:25]
kept_trials = trials[25:]

deleted_ids = set(t.get("nct_id") for t in to_delete)
# Also check 'id' just in case
for t in to_delete:
    if t.get("id"):
        deleted_ids.add(t.get("id"))

print(f"Deleting {len(to_delete)} trials. IDs: {list(deleted_ids)[:5]}...")

# Load insights
with open("backend/data/precached_insights.json", "r") as f:
    insights = json.load(f)

initial_insights_count = len(insights)
# Filter insights
kept_insights = [i for i in insights if i.get("nct_id") not in deleted_ids and i.get("id") not in deleted_ids]

print(f"Deleted {initial_insights_count - len(kept_insights)} insights.")
print(f"Remaining trials: {len(kept_trials)}")
print(f"Remaining insights: {len(kept_insights)}")

# Save
with open("backend/data/precached_trials.json", "w") as f:
    json.dump(kept_trials, f, indent=2)

with open("backend/data/precached_insights.json", "w") as f:
    json.dump(kept_insights, f, indent=2)
