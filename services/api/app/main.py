from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from services.api.app.routers.incidents import router as incidents_router


app = FastAPI(title="Nexova Incident Analyzer")
app.include_router(incidents_router, prefix="/api")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://ideal-meme-r4wrgq46rq9j2pw64-5500.app.github.dev"
    ],
    allow_credentials=False,
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["*"],
)