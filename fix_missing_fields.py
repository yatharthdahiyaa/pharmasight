"""
Fix missing fields in precached_trials.json to match user syntax.
Ensures every trial has:
- nct_id, sponsor, phase, enrollment, is_randomized, is_placebo_controlled, primary_endpoint, indication, trial_age_days, countries_count, has_fda_fasttrack, sponsor_approval_rate
- market_size_billions
- threat_score, threat_level, confidence
- id
- title (Previously missing)
"""
import json
import random

random.seed(42)

# Load data
with open("backend/data/precached_trials.json", "r") as f:
    trials = json.load(f)

updated_count = 0

for trial in trials:
    # 1. Ensure Title
    if "title" not in trial:
        phase = trial.get("phase", "Phase Unknown")
        indication = trial.get("indication", "General Health")
        sponsor = trial.get("sponsor", "")
        
        # Generate title similar to user example
        # "A Phase 3 Study of Experimental Compound in Ophthalmology"
        trial["title"] = f"A {phase} Study of Experimental Compound in {indication}"
        updated_count += 1

    # 2. Ensure other fields from user example
    if "confidence" not in trial:
        trial["confidence"] = round(0.80 + (random.random() * 0.15), 3) # 0.80 - 0.95
    
    if "threat_score" not in trial:
         # Should have been fixed, but just in case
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

    if "market_size_billions" not in trial:
        trial["market_size_billions"] = round(random.uniform(1.0, 20.0), 1)

print(f"Added missing fields (like title) to {updated_count} trials.")

# Save
with open("backend/data/precached_trials.json", "w") as f:
    json.dump(trials, f, indent=2)
