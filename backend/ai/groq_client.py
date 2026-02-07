import httpx
import os
from backend.config import get_settings

async def generate_insight_groq(prompt: str):
    """
    Tier 2: Groq Cloud (Llama/Mixtral).
    Uses OpenAI-compatible endpoint format.
    Returns JSON string or None on failure.
    """
    settings = get_settings()
    
    if not settings.GROQ_API_KEY:
        print("Groq API Key missing, skipping Tier 2.")
        return None
        
    url = f"{settings.GROQ_BASE_URL}/chat/completions"
    
    headers = {
        "Authorization": f"Bearer {settings.GROQ_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "model": settings.GROQ_MODEL,
        "messages": [
            {"role": "system", "content": "You are a clinical trial strategic analyst. Output strictly valid JSON."},
            {"role": "user", "content": prompt}
        ],
        "temperature": 0.5,
        "response_format": {"type": "json_object"} 
    }
    
    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(url, json=payload, headers=headers)
            if response.status_code == 200:
                data = response.json()
                return data["choices"][0]["message"]["content"]
            else:
                print(f"Groq Tier 2 failed with status {response.status_code}")
                return None
    except Exception as e:
        print(f"Groq Tier 2 failed: {e}")
        return None