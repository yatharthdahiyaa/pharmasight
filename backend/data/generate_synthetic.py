import random
import string
from typing import List
# --- ADD THIS TO YOUR EXISTING generate_synthetic.py ---
import os
import json

def load_precached_trials():
    """
    Loads trials from backend/data/precached_trials.json if it exists.
    Returns a list of trial dictionaries.
    """
    # This file is in backend/data/precached_trials.json
    file_path = os.path.join(os.path.dirname(__file__), "precached_trials.json")
    
    if os.path.exists(file_path):
        try:
            with open(file_path, 'r') as f:
                data = json.load(f)
                # Handle various JSON formats
                if isinstance(data, list):
                    return data
                elif isinstance(data, dict):
                    if "trials" in data:
                        return data["trials"]
                    else:
                        # FIX: Dict with numeric keys like {"0": {...}, "1": {...}}
                        return list(data.values())
        except Exception as e:
            print(f"Error loading precached trials: {e}")
    
    # Return empty list so the system falls back to DB or Synthetic generation
    return []
def generate_random_id():
    return "NCT" + ''.join(random.choices(string.digits, k=8))

def generate_synthetic_trials(count: int = 50) -> List[dict]:
    trials = []
    
    # FIX: Use exact field names and values from feature_engineering.py
    sponsors = ["Pfizer", "Novartis", "Roche", "Merck", "Johnson & Johnson", "AstraZeneca"]
    phases = ["Phase I", "Phase II", "Phase III", "Phase IV"]  # Match PHASE_MAP exactly
    endpoints = ["Overall Survival", "Progression Free Survival", "Response Rate", "Safety", "Quality of Life"]
    indications = ["Oncology", "Cardiology", "Neurology", "Immunology", "Dermatology", "Endocrinology"]
    
    for i in range(count):
        trial = {
            # Required ID (use nct_id to match precached format)
            "nct_id": generate_random_id(),
            
            # FIX: Use exact ML feature field names from feature_engineering.py
            "sponsor": random.choice(sponsors),
            "phase": random.choice(phases),
            "enrollment": random.randint(50, 2000),
            "is_randomized": random.choice([True, False]),
            "is_placebo_controlled": random.choice([True, False]),
            "primary_endpoint": random.choice(endpoints),
            "indication": random.choice(indications),
            "trial_age_days": random.randint(100, 1200),
            "countries_count": random.randint(1, 25),
            "has_fda_fasttrack": random.choice([True, False]),
            "sponsor_approval_rate": round(random.uniform(0.4, 0.8), 2),
            "market_size_billions": round(random.uniform(1, 20), 1),
            
            # Additional metadata (not used by ML but useful for display)
            "source": "synthetic",
            "title": f"Study of Drug {i} in {random.choice(indications)}",
        }
        trials.append(trial)
        
    return trials