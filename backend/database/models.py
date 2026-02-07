from sqlalchemy import Column, Integer, String, Float, JSON, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from backend.database.database import Base

class Trial(Base):
    __tablename__ = "trials"
    
    id = Column(String, primary_key=True, index=True)
    source = Column(String, default="synthetic") # api, db, synthetic
    raw_data = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    prediction = relationship("Prediction", back_populates="trial", uselist=False)
    insight = relationship("Insight", back_populates="trial", uselist=False)

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    trial_id = Column(String, ForeignKey("trials.id"), unique=True)
    
    threat_score = Column(Float) # 0-100
    confidence = Column(Float) # 0-1
    feature_importance = Column(JSON)
    revenue_at_risk = Column(Float)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    trial = relationship("Trial", back_populates="prediction")

class Insight(Base):
    __tablename__ = "insights"
    
    id = Column(Integer, primary_key=True, index=True)
    trial_id = Column(String, ForeignKey("trials.id"), unique=True)
    
    content = Column(JSON) # The A+ insight structure
    tier_used = Column(String) # Tier 1, 2, or 3
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    trial = relationship("Trial", back_populates="insight")