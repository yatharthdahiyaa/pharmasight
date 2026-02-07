import xgboost as xgb
import numpy as np
from backend.config import get_settings
from typing import Dict, Any, List

# Global model variable
_model = None

def load_model():
    global _model
    if _model is None:
        settings = get_settings()
        try:
            _model = xgb.XGBRegressor()
            _model.load_model(settings.MODEL_PATH)
            print("Model loaded successfully.")
        except Exception as e:
            print(f"Error loading model: {e}. Ensure train_model.py has been run.")
            # Raise to avoid running without model
            raise FileNotFoundError(f"Model file not found at {settings.MODEL_PATH}. Run training script first.")
    return _model

def calculate_confidence(prediction: float, features: List[float]) -> float:
    """
    Mock confidence calculation.
    """
    # Base confidence on enrollment (index 2) and trial age (index 7)
    enrollment = features[2]
    age = features[7]
    
    if enrollment < 50:
        base_conf = 0.6
    elif enrollment < 200:
        base_conf = 0.75
    else:
        base_conf = 0.85
        
    # Adjust for age (older trials might have more data, but are riskier?)
    # Just keeping it deterministic for now
    return min(float(base_conf), 0.99)

def calculate_revenue_at_risk(threat_score: float, budget: float) -> float:
    """Risk % of budget based on threat score."""
    risk_factor = threat_score / 100.0
    return float(budget * risk_factor)

def predict_threat(trial_data: dict) -> Dict[str, Any]:
    model = load_model()
    
    # 1. Extract features
    features, feature_names = extract_features_from_data(trial_data)
    
    # 2. Reshape for XGBoost (1, 12)
    X = np.array(features).reshape(1, -1)
    
    # 3. Predict
    threat_score = float(model.predict(X)[0])
    threat_score = max(0.0, min(100.0, threat_score)) # Clamp 0-100
    
    # 4. Confidence
    confidence = calculate_confidence(threat_score, features)
    
    # 5. Feature Importance
    # Retrieve gain importance from the model
    importance_dict = model.get_booster().get_score(importance_type='gain')
    
    # Map to feature names
    # Since we trained with 12 features, the keys will be f0...f11
    mapped_importance = {}
    
    for i, name in enumerate(feature_names):
        key = f"f{i}"
        if key in importance_dict:
            mapped_importance[name] = round(importance_dict[key], 4)
        else:
            mapped_importance[name] = 0.0
            
    # 6. Revenue at Risk
    # Note: The schema for features doesn't include budget, but trial_data should.
    # If not in trial_data, use a default or derive.
    budget = trial_data.get('budget', 0)
    # If budget wasn't in trial_data, try to derive roughly from enrollment * 100k
    if budget == 0:
        budget = trial_data.get('enrollment', 100) * 100000
        
    revenue_risk = calculate_revenue_at_risk(threat_score, budget)
    
    return {
        "threat_score": threat_score,
        "confidence": confidence,
        "feature_importance": mapped_importance,
        "revenue_at_risk": revenue_risk
    }

# Helper import
from backend.ml.feature_engineering import extract_features as extract_features_from_data