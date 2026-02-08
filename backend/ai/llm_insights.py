import json
import os
import logging
from typing import Dict, Any, Optional

from backend.ai.ollama_client import generate_insight_ollama
from backend.ai.groq_client import generate_insight_groq
from backend.ai.templates import get_template_insight
from backend.ai.prompts import construct_insight_prompt

logger = logging.getLogger(__name__)

# --- CONSTRAINT: Load Precached Insights ---
# Load once at startup to avoid file I/O on every request
PRECACHED_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "precached_insights.json")
_precached_insights_map: Dict[str, dict] = {}

try:
    if os.path.exists(PRECACHED_PATH):
        with open(PRECACHED_PATH, 'r') as f:
            raw_data = json.load(f)
        # Handle both list and dict formats
        if isinstance(raw_data, list):
            # New format: list of insights
            for insight in raw_data:
                nct_id = insight.get('nct_id')
                if nct_id:
                    _precached_insights_map[nct_id] = insight
        elif isinstance(raw_data, dict):
            # Old format: dict keyed by index or nct_id
            for key, insight in raw_data.items():
                nct_id = insight.get('nct_id') if isinstance(insight, dict) else None
                if nct_id:
                    _precached_insights_map[nct_id] = insight
        logger.info(f"Loaded {len(_precached_insights_map)} precached insights, indexed by nct_id")
    else:
        logger.warning(f"Precached insights file not found at {PRECACHED_PATH}")
except Exception as e:
    logger.error(f"Failed to load precached insights: {e}")


async def generate_insight(payload: dict):
    """
    A+ Multistage Insight Pipeline.
    
    LOGIC FLOW (Strict):
    1. Check Precached (JSON) -> Return if exists.
    2. Tier 1: Ollama (Local)
    3. Tier 2: Groq (Cloud)
    4. Tier 3: Template (Deterministic Fallback)
    """
    
    trial = payload.get('trial', {})
    # FIX: Check both 'nct_id' and 'id' for matching precached insights
    trial_id = trial.get('nct_id') or trial.get('id')
    
    # 0. Check Precached Data (Highest Priority per constraints)
    if trial_id and trial_id in _precached_insights_map:
        logger.info(f"Returning precached insight for trial {trial_id}")
        content = _precached_insights_map[trial_id]
        return content, "Precached (Tier 0)"

    # Prepare Prompt for LLMs
    prompt = construct_insight_prompt(payload)
    result_json = None
    tier_used = "None"

    # 1. Tier 1: Ollama (Local)
    try:
        logger.info("Attempting Tier 1: Ollama")
        response = await generate_insight_ollama(prompt)
        if response:
            parsed = json.loads(response)
            result_json = parsed
            tier_used = "Tier 1 (Ollama)"
    except Exception as e:
        logger.warning(f"Tier 1 failed: {e}")
    
    # 2. Tier 2: Groq (Cloud) - Only if Tier 1 failed
    if result_json is None:
        try:
            logger.info("Attempting Tier 2: Groq")
            response = await generate_insight_groq(prompt)
            if response:
                parsed = json.loads(response)
                result_json = parsed
                tier_used = "Tier 2 (Groq)"
        except Exception as e:
            logger.warning(f"Tier 2 failed: {e}")
            
    # 3. Tier 3: Template Fallback (Guaranteed Deterministic)
    if result_json is None:
        logger.info("Falling back to Tier 3: Template")
        response = get_template_insight(payload)
        result_json = json.loads(response)
        tier_used = "Tier 3 (Template)"
        
    return result_json, tier_used