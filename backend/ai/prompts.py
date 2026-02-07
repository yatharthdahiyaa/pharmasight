def construct_insight_prompt(data: dict) -> str:
    """
    Constructs the A+ Prompt for LLMs.
    """
    trial = data.get('trial', {})
    feature_importance = data.get('feature_importance', {})
    threat = data.get('threat_score', 0)
    conf = data.get('confidence', 0)
    revenue = data.get('revenue_risk', 0)
    
    # Get top risk driver from feature importance
    top_driver = 'Unknown'
    if feature_importance:
        top_driver = max(feature_importance.items(), key=lambda x: x[1])[0]
    
    prompt = f"""
    Analyze the following clinical trial data and generate a strategic risk assessment.

    TRIAL DATA:
    - ID: {trial.get('nct_id') or trial.get('id', 'N/A')}
    - Sponsor: {trial.get('sponsor', 'N/A')}
    - Phase: {trial.get('phase', 'N/A')}
    - Indication: {trial.get('indication', 'N/A')}
    - Enrollment: {trial.get('enrollment', 0)}
    - Countries: {trial.get('countries_count', 1)}
    - FDA Fast Track: {trial.get('has_fda_fasttrack', False)}
    - Trial Age (days): {trial.get('trial_age_days', 0)}
    
    ANALYTICS DATA:
    - Threat Score (0-100): {threat}
    - Confidence: {conf:.2%}
    - Revenue at Risk: ${revenue:,.2f}
    - Top Risk Driver: {top_driver}
    
    INSTRUCTIONS:
    Provide a JSON response with the following structure exactly:
    {{
        "priority": "HIGH" or "MED" or "LOW",
        "executive_summary": "A 2-sentence strategic summary.",
        "risk_breakdown": {{
            "operational": "Assessment of operational risks.",
            "clinical": "Assessment of clinical risks.",
            "regulatory": "Assessment of regulatory risks."
        }},
        "recommended_actions": [
            "Action 1",
            "Action 2",
            "Action 3"
        ],
        "quantitative_backing": {{
            "threat_score": {threat},
            "confidence": {conf},
            "key_factors": ["factor1", "factor2"]
        }}
    }}
    
    Do not include markdown formatting (like ```json). Return the raw JSON string.
    """
    return prompt