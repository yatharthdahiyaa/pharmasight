import json

# Tier 3: Template Fallback (Validated JSON)

def get_template_insight(data: dict):
    """
    Returns a structured JSON insight based on heuristics.
    """
    threat_score = data.get('threat_score', 0)
    revenue_risk = data.get('revenue_at_risk', 0)
    top_feature = max(data.get('feature_importance', {}).items(), key=lambda x: x[1], default=('Unknown', 0))
    
    # Determine Priority
    if threat_score > 75:
        priority = "HIGH"
        summary = "Critical operational threats detected. Immediate intervention required."
    elif threat_score > 40:
        priority = "MED"
        summary = "Moderate risk factors identified. Monitor key indicators closely."
    else:
        priority = "LOW"
        summary = "Trial progressing within acceptable risk parameters."
        
    actions = []
    if threat_score > 50:
        actions.append(f"Review {top_feature[0]} metrics immediately.")
        actions.append("Conduct risk mitigation meeting.")
    else:
        actions.append("Continue standard monitoring protocols.")
        
    insight = {
        "priority": priority,
        "executive_summary": summary,
        "risk_breakdown": {
            # FIX: Use actual ML feature names from feature_engineering.py
            "operational": "High" if top_feature[0] in ['countries_count', 'enrollment', 'trial_age_days'] else "Low",
            "clinical": "High" if top_feature[0] in ['is_randomized', 'is_placebo_controlled', 'phase_encoded'] else "Low"
        },
        "recommended_actions": actions[:5],
        "quantitative_backing": {
            "threat_score": threat_score,
            "revenue_at_risk": f"${revenue_risk:,.2f}",
            "key_driver": top_feature[0]
        }
    }
    
    return json.dumps(insight)