from fastapi import FastAPI

from services.api.app.routers.incidents import router as incidents_router


app = FastAPI(title="Nexova Incident Analyzer")
app.include_router(incidents_router, prefix="/api")