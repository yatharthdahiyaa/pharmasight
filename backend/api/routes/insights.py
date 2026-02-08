from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from backend.database.database import get_db
from backend.database.models import Insight
from backend.database.schemas import InsightResponse
from backend.ai.llm_insights import _precached_insights_map

router = APIRouter()

@router.get("/{trial_id}", response_model=InsightResponse)
async def get_insight(trial_id: str, db: AsyncSession = Depends(get_db)):
    """
    SIMPLIFIED: Use only precached JSON insights.
    No Ollama, no Groq - just precached data.
    """
    
    # 1. Check Cache (DB)
    result = await db.execute(select(Insight).where(Insight.trial_id == trial_id))
    insight = result.scalar_one_or_none()
    
    if insight:
        return insight
    
    # 2. Check Precached JSON - return if found
    if trial_id in _precached_insights_map:
        precached = _precached_insights_map[trial_id]
        # Save to DB for future cache hits
        new_insight = Insight(
            trial_id=trial_id,
            content=precached,
            tier_used="Precached (Tier 0)"
        )
        db.add(new_insight)
        await db.commit()
        await db.refresh(new_insight)
        return new_insight
    
    # No precached insight found
    raise HTTPException(status_code=404, detail=f"No precached insight found for trial {trial_id}")