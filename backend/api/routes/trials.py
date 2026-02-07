from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from backend.database.database import get_db
from backend.database.models import Trial
from backend.database.schemas import TrialListResponse, TrialResponse
from backend.data.fetch_trials import fetch_external_trials
from backend.data.generate_synthetic import generate_synthetic_trials, load_precached_trials, generate_random_id

router = APIRouter()

@router.get("/", response_model=TrialListResponse)
async def get_trials(db: AsyncSession = Depends(get_db)):
    """
    Priority Chain:
    1. API-first (External) - Skipped/Stubbed usually
    2. Database (Cached)
    3. Precached JSON (Primary Source per constraints)
    4. Synthetic Fallback (Random generation)
    """
    
    # 1. API Check (Optional/Stub)
    # external_data = await fetch_external_trials()
    # if external_data: return TrialListResponse(trials=[], source="api")
    
    # 2. DB Fallback (Check if data already exists in SQLite)
    result = await db.execute(select(Trial))
    db_trials = result.scalars().all()
    
    if db_trials:
        return TrialListResponse(trials=db_trials, source="db")
    
    # 3. Precached JSON (Primary Source)
    # Load from backend/data/precached_trials.json
    precached_data = load_precached_trials()
    
    if precached_data:
        # Convert JSON dicts to ORM objects and save to DB
        created_trials = []
        # FIX: precached_data could be a dict with numeric keys or a list
        trials_list = list(precached_data.values()) if isinstance(precached_data, dict) else precached_data
        
        for trial_dict in trials_list:
            # FIX: Use nct_id from JSON, fallback to id, then generate random
            trial_id = trial_dict.get('nct_id') or trial_dict.get('id') or generate_random_id()
            
            new_trial = Trial(
                id=str(trial_id),
                source='precached_json',
                raw_data=trial_dict
            )
            db.add(new_trial)
            created_trials.append(new_trial)
            
        await db.commit()
        
        # Refresh to return valid response objects
        for t in created_trials:
            await db.refresh(t)
            
        return TrialListResponse(trials=created_trials, source="precached_json")
    
    # 4. Synthetic Fallback (If JSON file missing or empty)
    print("Precached data not found. Generating synthetic trials...")
    synthetic_trials = generate_synthetic_trials(count=50)
    
    created_trials = []
    for trial_dict in synthetic_trials:
        new_trial = Trial(
            id=trial_dict['id'],
            source='synthetic_fallback',
            raw_data=trial_dict
        )
        db.add(new_trial)
        created_trials.append(new_trial)
        
    await db.commit()
    for t in created_trials:
        await db.refresh(t)
        
    return TrialListResponse(trials=created_trials, source="synthetic_fallback")

@router.get("/{trial_id}", response_model=TrialResponse)
async def get_trial(trial_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Trial).where(Trial.id == trial_id))
    trial = result.scalar_one_or_none()
    
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
        
    return trial