from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="AI Quiz Generator API",
    version="1.0.0"
)

# Allow React to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Request Model
# -----------------------------

class QuizRequest(BaseModel):
    topic: str
    difficulty: str
    questions: int
    quizType: str


# -----------------------------
# Home API
# -----------------------------

@app.get("/")
def home():
    return {
        "message": "AI Quiz Generator Backend Running"
    }


# -----------------------------
# Health Check API
# -----------------------------

@app.get("/health")
def health():
    return {
        "status": "Server Running"
    }


# -----------------------------
# Generate Quiz API
# -----------------------------

@app.post("/generate-quiz")
def generate_quiz(data: QuizRequest):

    return {

        "success": True,

        "topic": data.topic,

        "difficulty": data.difficulty,

        "questions": data.questions,

        "quizType": data.quizType,

        "message": "Backend received the data successfully"

    }