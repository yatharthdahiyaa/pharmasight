from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from backend.database.database import get_db
from backend.database.models import Trial
from backend.database.schemas import TrialListResponse, TrialResponse
from backend.data.generate_synthetic import load_precached_trials, generate_random_id

router = APIRouter()

@router.get("/", response_model=TrialListResponse)
async def get_trials(db: AsyncSession = Depends(get_db)):
    """
    SIMPLIFIED: Use only precached JSON data.
    Priority:
    1. Database (Cached) - Return if data exists
    2. Precached JSON - Load and save to DB
    """
    
    # 1. DB Check (Return cached data if exists)
    result = await db.execute(select(Trial))
    db_trials = result.scalars().all()
    
    if db_trials:
        return TrialListResponse(trials=db_trials, source="db", next_page_token=None)
    
    # 2. Precached JSON (Primary Source)
    precached_data = load_precached_trials()
    
    if precached_data:
        created_trials = []
        trials_list = list(precached_data.values()) if isinstance(precached_data, dict) else precached_data
        
        for trial_dict in trials_list:
            trial_id = trial_dict.get('nct_id') or trial_dict.get('id') or generate_random_id()
            
            new_trial = Trial(
                id=str(trial_id),
                source='precached_json',
                raw_data=trial_dict
            )
            db.add(new_trial)
            created_trials.append(new_trial)
            
        await db.commit()
        
        for t in created_trials:
            await db.refresh(t)
            
        return TrialListResponse(trials=created_trials, source="precached_json", next_page_token=None)
    
    # No data available
    raise HTTPException(status_code=500, detail="No precached trial data found")

@router.get("/{trial_id}", response_model=TrialResponse)
async def get_trial(trial_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Trial).where(Trial.id == trial_id))
    trial = result.scalar_one_or_none()
    
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
        
    return trial