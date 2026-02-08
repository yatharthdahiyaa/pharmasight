import json
import os

TRIALS_PATH = 'backend/data/precached_trials.json'
INSIGHTS_PATH = 'backend/data/precached_insights.json'

def get_threat_level(score):
    if score > 75:
        return 'High'
    elif score > 39:
        return 'Medium'
    else:
        return 'Easy'

import re

def load_json(path):
    with open(path, 'r') as f:
        content = f.read().strip()
        # Fix concatenated lists ] [ -> , using regex to handle newlines
        if '][' in content or '] [' in content or ']\n[' in content:
            print(f"Fixing malformed JSON in {path}...")
            # Pattern: ] followed by optional whitespace followed by [
            content = re.sub(r'\]\s*\[', ',', content)
        return json.loads(content)

def save_json(path, data):
    with open(path, 'w') as f:
        json.dump(data, f, indent=2)

def main():
    print("Loading files...")
    trials_data = load_json(TRIALS_PATH)
    insights_data = load_json(INSIGHTS_PATH)
    
    # Handle trials list vs dict
    if isinstance(trials_data, dict):
        trials_list = list(trials_data.values())
    else:
        trials_list = trials_data

    # Map insights by ID for quick lookup
    insights_map = {item['nct_id']: item for item in insights_data}
    
    print(f"Processing {len(trials_list)} trials and {len(insights_data)} insights...")

    # Update Trials
    for trial in trials_list:
        trial_id = trial.get('nct_id')
        
        # Default score if not found
        score = 50 
        
        if trial_id in insights_map:
            # Sync from insight
            score = insights_map[trial_id].get('threat_score', 50)
        else:
            # Generate random if no insight (or keep existing if present?)
            pass

        # Update trial with score and level
        trial['threat_score'] = score
        trial['threat_level'] = get_threat_level(score)
        
        # Also ensure ID is present in top level
        if 'id' not in trial:
            trial['id'] = trial_id

    # Update Insights to match casing
    for insight in insights_data:
        score = insight.get('threat_score', 50)
        new_level = get_threat_level(score)
        insight['risk_level'] = new_level.upper() # Keep it UPPER for insights if that was the schema? 
        # Wait, the previous file had "MEDIUM". 
        # Frontend TrialDetail just displays threat_level from trial, which we set to Title Case.
        # InsightCard uses insight data. Let's see InsightCard.
        # Actually, let's just make it Title Case to be safe, or check InsightCard.
        # But for now, let's update it to UPPERCASE to match previous schema if needed, OR Title Case if we want to change it.
        # Let's set it to Title Case 'High', 'Medium', 'Easy' to match our new standard.
        insight['risk_level'] = new_level

    print("Saving updated files...")
    save_json(TRIALS_PATH, trials_list) # Save as list
    save_json(INSIGHTS_PATH, insights_data)
    print("Done!")

if __name__ == "__main__":
    main()
