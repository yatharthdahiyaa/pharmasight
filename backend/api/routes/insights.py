from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from backend.database.database import get_db
from backend.database.models import Trial, Prediction, Insight
from backend.database.schemas import InsightResponse
from backend.ai.llm_insights import generate_insight

router = APIRouter()

@router.get("/{trial_id}", response_model=InsightResponse)
async def get_insight(trial_id: str, db: AsyncSession = Depends(get_db)):
    """
    Insight Pipeline:
    1. Check Cache (DB)
    2. Fetch Trial and Prediction Data
    3. Run AI Generation (Tier 1 -> 2 -> 3)
    4. Save to DB
    """
    
    # 1. Check Cache
    result = await db.execute(select(Insight).where(Insight.trial_id == trial_id))
    insight = result.scalar_one_or_none()
    
    if insight:
        return insight
        
    # 2. Fetch Dependencies
    trial_res = await db.execute(select(Trial).where(Trial.id == trial_id))
    trial = trial_res.scalar_one_or_none()
    
    pred_res = await db.execute(select(Prediction).where(Prediction.trial_id == trial_id))
    prediction = pred_res.scalar_one_or_none()
    
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found. Please generate prediction first.")
        
    # 3. Prepare Payload
    payload = {
        "trial": trial.raw_data,
        "features": {}, # Not strictly needed by prompt logic, but useful context
        "threat_score": prediction.threat_score,
        "confidence": prediction.confidence,
        "revenue_risk": prediction.revenue_at_risk,
        "feature_importance": prediction.feature_importance
    }
    
    # 4. Generate Insight
    content_json, tier_used = await generate_insight(payload)
    
    # 5. Save
    new_insight = Insight(
        trial_id=trial_id,
        content=content_json,
        tier_used=tier_used
    )
    
    db.add(new_insight)
    await db.commit()
    await db.refresh(new_insight)
    
    return new_insight