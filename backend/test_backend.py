import sys
import os

# --- PATH FIX ---
# Allow imports like 'from backend.ai...' when running from backend/ folder
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# -----------------

import traceback
import asyncio
import json

# 1. PREREQUISITE CHECK: Folder Structure & Precached Files
print("\n--- 🧪 PREREQUISITE CHECK: Structure & Data Files ---")
required_structure = {
    "ai/__init__.py": False,
    "api/routes/__init__.py": False, 
    "api/routes/trials.py": False,
    "api/routes/predictions.py": False,
    "api/routes/insights.py": False,
    "data/__init__.py": False,
    "database/__init__.py": False,
    "ml/__init__.py": False,
    "models": False,
    # NEW: Check for precached files
    "data/precached_trials.json": False,
    "data/precached_insights.json": False
}

for path in required_structure:
    if os.path.exists(path):
        required_structure[path] = True
        print(f"  ✅ {path}")
    else:
        print(f"  ⚠️  MISSING: {path} (Will use fallback)")

# 2. IMPORTS (The "Connection" Test)
print("\n--- 🧪 IMPORT MODULES (Connection Test) ---")
try:
    from backend.config import get_settings
    from backend.data.generate_synthetic import load_precached_trials, generate_synthetic_trials
    from backend.ml.feature_engineering import extract_features
    from backend.ai.llm_insights import generate_insight
    from backend.database.database import engine, Base
    from backend.database.models import Trial, Prediction, Insight
    from fastapi.testclient import TestClient
    from main import app
    import pandas as pd
    import numpy as np
    print("  ✅ All modules imported successfully (No structural errors)")
except Exception as e:
    print(f"  ❌ Import Error (Structure/File Issue): {e}")
    traceback.print_exc()
    sys.exit(1)

# Setup Test Client (Virtual Server - No external start needed)
client = TestClient(app)

# Helper to reset DB (Async)
async def reset_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)

# --- TEST 1: PRECACHED DATA LOADER ---
print("\n--- 🧪 TEST 1: Precached Data Loading ---")
try:
    precached = load_precached_trials()
    if precached:
        print(f"  ✅ Loaded {len(precached)} trials from precached JSON")
    else:
        print(f"  ⚠️  No JSON found (Fallback to Synthetic is active)")
except Exception as e:
    print(f"  ❌ Loader Error: {e}")

# --- TEST 2: FEATURE ENGINEERING ---
print("\n--- 🧪 TEST 2: Feature Engineering ---")
try:
    trial_data = generate_synthetic_trials(1)[0]
    vector, names = extract_features(trial_data)
    
    if len(vector) == 12 and names[7] == "trial_age_days":
        print(f"  ✅ Features extracted correctly (Length: {len(vector)})")
    else:
        print(f"  ❌ Feature mismatch")
except Exception as e:
    print(f"  ❌ Error: {e}")

# --- TEST 3: API INTEGRATION (Full End-to-End) ---
async def run_integration_test():
    print("\n--- 🧪 TEST 3: API Endpoints (Full Dry Run) ---")

    # Reset DB (Async)
    await reset_db()

    try:
        # 3a. GET /trials
        response = client.get("/trials")
        assert response.status_code == 200, f"GET /trials failed: {response.text}"
        data = response.json()
        
        # Logic Check
        source = data['source']
        if source == 'precached_json':
            print(f"  ✅ GET /trials: Using Precached JSON (Correct Priority)")
        elif source == 'synthetic_fallback':
            print(f"  ⚠️  GET /trials: Using Synthetic Fallback (JSON files missing?)")
        else:
            print(f"  ✅ GET /trials: Source={source}")

        trial_id = data['trials'][0]['id']

        # 3b. POST /predict
        settings = get_settings()
        if not os.path.exists(settings.MODEL_PATH):
            print(f"  ⚠️  Skipping POST /predict: Model file missing.")
        else:
            response = client.post("/predict", json={"trial_id": trial_id})
            assert response.status_code == 200
            print(f"  ✅ POST /predict: ML Model running")

        # 3c. GET /insights
        response = client.get(f"/insights/{trial_id}")
        assert response.status_code == 200
        insight = response.json()
        
        if insight['tier_used'] == "Precached (Tier 0)":
            print(f"  ✅ GET /insights: Used Precached JSON Insight")
        elif insight['tier_used'] == "Tier 3 (Template)":
            print(f"  ⚠️  GET /insights: Used Template (LLMs likely offline or JSON missing)")
        else:
            print(f"  ✅ GET /insights: Tier={insight['tier_used']}")

    except AssertionError as e:
        print(f"  ❌ API Test Failed: {e}")
    except Exception as e:
        print(f"  ❌ Error: {e}")
        traceback.print_exc()

# --- MAIN EXECUTION ---
async def main():
    await run_integration_test()
    print("\n--- 🧪 CHECK COMPLETE ---")
    print("If all '✅' appear, your backend is correctly connected and logic is sound.")

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except Exception as e:
        print(f"\n❌ CRITICAL FAILURE: {e}")
        traceback.print_exc()