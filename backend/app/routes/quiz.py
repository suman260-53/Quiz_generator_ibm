from fastapi import APIRouter
from app.models.quiz_model import QuizRequest
from app.services.gemini_service import generate_quiz

router = APIRouter()

@router.post("/generate-quiz")
def quiz(data: QuizRequest):
    try:
        result = generate_quiz(
            data.topic,
            data.difficulty,
            data.questions,
            data.quizType
        )
        return result

    except Exception as e:
        print("ERROR:", str(e))
        return {
            "success": False,
            "error": str(e)
        }