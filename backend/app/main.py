from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import GEMINI_API_KEY
from app.routes.quiz import router as quiz_router

app = FastAPI(
    title="AI Quiz Generator API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home Route
@app.get("/")
def home():
    return {
        "message": "AI Quiz Generator Backend Running"
    }

# Health Check
@app.get("/health")
def health():
    return {
        "status": "Server Running"
    }

# Quiz Routes
app.include_router(quiz_router)