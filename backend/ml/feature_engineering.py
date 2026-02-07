import pandas as pd
import numpy as np
from datetime import datetime
from typing import List, Tuple

# --- 3. Categorical Encoding Mappings ---
# Must match exactly what was used during training to ensure vector alignment.
# Unknown categories default to 0 ("Other" or fallback).

SPONSOR_MAP = {
    "Pfizer": 1,
    "Novartis": 2,
    "Roche": 3,
    "Merck": 4,
    "Johnson & Johnson": 5,
    "AstraZeneca": 6
}

PHASE_MAP = {
    "Phase I": 1,
    "Phase II": 2,
    "Phase III": 3,
    "Phase IV": 4,
    # Alternate formats found in precached data
    "Phase 1": 1,
    "Phase 2": 2,
    "Phase 3": 3,
    "Phase 4": 4,
}

PRIMARY_ENDPOINT_MAP = {
    "Overall Survival": 1,
    "Progression Free Survival": 2,
    "Response Rate": 3,
    "Safety": 4,
    "Quality of Life": 5
}

INDICATION_MAP = {
    "Oncology": 1,
    "Cardiology": 2,
    "Neurology": 3,
    "Immunology": 4,
    "Dermatology": 5,
    "Endocrinology": 6
}

def get_encoded_value(value: str, mapping: dict) -> int:
    """Encodes a categorical value to integer. Fallback to 0 if unknown."""
    if not value:
        return 0
    return mapping.get(str(value), 0)

def extract_features(trial_data: dict) -> Tuple[List[float], List[str]]:
    """
    Extracts 12 deterministic, null-safe features from raw trial data.
    Returns a tuple: (feature_vector_list, feature_names_list).
    
    Feature Order:
    [
      sponsor_encoded,
      phase_encoded,
      enrollment,
      is_randomized,
      is_placebo_controlled,
      primary_endpoint_encoded,
      indication_encoded,
      trial_age_days,
      countries_count,
      has_fda_fasttrack,
      sponsor_approval_rate,
      market_size_billions
    ]
    """
    
    # Helper to get value or default
    def get_val(key, default=0):
        return trial_data.get(key, default)

    # --- Feature Extraction ---

    # 1. Sponsor Encoded
    sponsor = get_val('sponsor', 'Unknown')
    f1_sponsor_encoded = float(get_encoded_value(sponsor, SPONSOR_MAP))

    # 2. Phase Encoded
    phase = get_val('phase', 'Unknown')
    f2_phase_encoded = float(get_encoded_value(phase, PHASE_MAP))

    # 3. Enrollment
    f3_enrollment = float(get_val('enrollment', 0))

    # 4. Is Randomized
    f4_is_randomized = 1.0 if get_val('is_randomized', False) else 0.0

    # 5. Is Placebo Controlled
    f5_is_placebo_controlled = 1.0 if get_val('is_placebo_controlled', False) else 0.0

    # 6. Primary Endpoint Encoded
    endpoint = get_val('primary_endpoint', 'Unknown')
    f6_primary_endpoint_encoded = float(get_encoded_value(endpoint, PRIMARY_ENDPOINT_MAP))

    # 7. Indication Encoded
    indication = get_val('indication', 'Unknown')
    f7_indication_encoded = float(get_encoded_value(indication, INDICATION_MAP))

    # 8. Trial Age Days
    # Logic: If trial_age_days is present (new synthetic), use it.
    # Else, calculate from start_date if present (legacy/api).
    # Else, default to 0.
    age = get_val('trial_age_days')
    if age is None:
        start_date_str = get_val('start_date')
        if start_date_str:
            try:
                # Handle common date formats
                parsed_date = datetime.strptime(start_date_str.split('T')[0], "%Y-%m-%d")
                age = (datetime.now() - parsed_date).days
            except Exception:
                age = 0
        else:
            age = 0
    f8_trial_age_days = float(age)

    # 9. Countries Count
    f9_countries_count = float(get_val('countries_count', 1))

    # 10. Has FDA Fast Track
    f10_has_fda_fasttrack = 1.0 if get_val('has_fda_fasttrack', False) else 0.0

    # 11. Sponsor Approval Rate
    f11_sponsor_approval_rate = float(get_val('sponsor_approval_rate', 0.5))

    # 12. Market Size Billions
    f12_market_size_billions = float(get_val('market_size_billions', 0.0))

    # Construct Vector
    feature_vector = [
        f1_sponsor_encoded,
        f2_phase_encoded,
        f3_enrollment,
        f4_is_randomized,
        f5_is_placebo_controlled,
        f6_primary_endpoint_encoded,
        f7_indication_encoded,
        f8_trial_age_days,
        f9_countries_count,
        f10_has_fda_fasttrack,
        f11_sponsor_approval_rate,
        f12_market_size_billions
    ]

    # Feature Names
    feature_names = [
        "sponsor_encoded",
        "phase_encoded",
        "enrollment",
        "is_randomized",
        "is_placebo_controlled",
        "primary_endpoint_encoded",
        "indication_encoded",
        "trial_age_days",
        "countries_count",
        "has_fda_fasttrack",
        "sponsor_approval_rate",
        "market_size_billions"
    ]

    return feature_vector, feature_names