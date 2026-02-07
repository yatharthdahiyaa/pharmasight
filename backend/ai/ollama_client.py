import httpx
import json
from backend.config import get_settings

async def generate_insight_ollama(prompt: str):
    """
    Tier 1: Local Llama 3.2 via Ollama.
    Returns JSON string or None on failure.
    """
    settings = get_settings()
    url = f"{settings.OLLAMA_BASE_URL}/api/generate"
    
    payload = {
        "model": settings.OLLAMA_MODEL,
        "prompt": prompt,
        "stream": False,
        "format": "json" # Request JSON output from Ollama
    }
    
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(url, json=payload)
            response.raise_for_status()
            data = response.json()
            return data.get("response")
    except Exception as e:
        print(f"Ollama Tier 1 failed: {e}")
        return None