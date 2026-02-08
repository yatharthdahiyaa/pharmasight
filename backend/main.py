from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.config import get_settings
from backend.database.database import engine, Base
from backend.api.routes import trials, predictions, insights
from backend.database.schemas import HealthResponse
import logging

# Configure Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

settings = get_settings()

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, specify frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(trials.router, prefix="/trials", tags=["Trials"])
app.include_router(predictions.router, prefix="/predict", tags=["Predictions"])
app.include_router(insights.router, prefix="/insights", tags=["Insights"])

@app.on_event("startup")
async def startup_event():
    """
    Initialize Database and potentially load ML model into memory.
    """
    # Create tables if they don't exist (safe for hot-reloads)
    async with engine.begin() as conn:
        # FORCE RESET: Drop all tables to clear cache and reload from JSON
        await conn.run_sync(Base.metadata.drop_all)
        await conn.run_sync(Base.metadata.create_all)
    logger.info("Database initialized.")
    
    # Pre-warm ML model (Optional, handled in predict.py lazy load, 
    # but we could trigger it here to fail fast if file missing)
    try:
        from backend.ml.predict import load_model
        load_model()
        logger.info("ML Model loaded.")
    except Exception as e:
        logger.warning(f"ML Model could not be loaded on startup: {e}")

@app.get("/", response_model=HealthResponse)
async def health_check():
    return HealthResponse(status="ok", version=settings.APP_VERSION)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)