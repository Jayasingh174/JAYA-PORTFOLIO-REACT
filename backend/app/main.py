from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.portfolio import router as portfolio_router
from app.database.database import init_db

app = FastAPI(
    title="Jaya Singh Portfolio API",
    description="Production-ready backend for the AI engineer portfolio project.",
    version="1.0.0",
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(portfolio_router, prefix="/api")


@app.on_event("startup")
def startup_event():
    init_db()


@app.get("/")
async def root():
    return {
        "message": "Portfolio API is running",
        "docs": "/docs",
    }