from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from datetime import datetime

# --- Trial Schemas ---
class TrialBase(BaseModel):
    id: str
    source: str
    raw_data: Dict[str, Any]

class TrialCreate(TrialBase):
    pass

class TrialResponse(TrialBase):
    created_at: datetime
    
    class Config:
        from_attributes = True

class TrialListResponse(BaseModel):
    trials: List[TrialResponse]
    source: str # Indicates which fallback provided the data
    next_page_token: Optional[str] = None

# --- Prediction Schemas ---
class PredictionRequest(BaseModel):
    trial_id: str

class PredictionResponse(BaseModel):
    id: int
    trial_id: str
    threat_score: float
    confidence: float
    feature_importance: Dict[str, float]
    revenue_at_risk: float
    created_at: datetime
    
    class Config:
        from_attributes = True

# --- Insight Schemas ---
class InsightResponse(BaseModel):
    id: int
    trial_id: str
    content: Dict[str, Any]
    tier_used: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# --- Health Check ---
class HealthResponse(BaseModel):
    status: str
    version: str