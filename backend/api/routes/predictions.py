from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from backend.database.database import get_db
from backend.database.models import Trial, Prediction
from backend.database.schemas import PredictionResponse
from backend.ml.predict import predict_threat

router = APIRouter()

@router.post("/", response_model=PredictionResponse)
async def create_prediction(trial_id: str, db: AsyncSession = Depends(get_db)):
    """
    Runs ML Prediction Pipeline:
    1. Fetch Trial
    2. Check Cache (DB)
    3. If no cache, Run Feature Engineering -> XGBoost
    4. Save to DB
    5. Return
    """
    
    # 1. Fetch Trial
    result = await db.execute(select(Trial).where(Trial.id == trial_id))
    trial = result.scalar_one_or_none()
    
    if not trial:
        raise HTTPException(status_code=404, detail="Trial not found")
    
    # 2. Check Cache
    result_pred = await db.execute(select(Prediction).where(Prediction.trial_id == trial_id))
    prediction = result_pred.scalar_one_or_none()
    
    if prediction:
        return prediction
        
    # 3. Run Pipeline
    # Note: trial.raw_data contains the dictionary we need
    ml_output = predict_threat(trial.raw_data)
    
    # 4. Save
    new_prediction = Prediction(
        trial_id=trial_id,
        threat_score=ml_output['threat_score'],
        confidence=ml_output['confidence'],
        feature_importance=ml_output['feature_importance'],
        revenue_at_risk=ml_output['revenue_at_risk']
    )
    
    db.add(new_prediction)
    await db.commit()
    await db.refresh(new_prediction)
    
    return new_prediction