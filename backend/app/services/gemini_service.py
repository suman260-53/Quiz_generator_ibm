import random
import json

import google.generativeai as genai
from google.generativeai.types import GenerationConfig

from app.config import GEMINI_API_KEY

# Configure Gemini
genai.configure(api_key=GEMINI_API_KEY)

# Load Model
model = genai.GenerativeModel("models/gemini-flash-latest")


def generate_quiz(topic, difficulty, questions, quiz_type):

    # Random seed to encourage different outputs
    random_seed = random.randint(1000, 999999)

    prompt = f"""
You are an expert quiz generator.

Random Seed: {random_seed}

Generate a NEW and UNIQUE quiz every time.

Topic: {topic}
Difficulty: {difficulty}
Number of Questions: {questions}
Quiz Type: {quiz_type}

Rules:

- Generate a completely different quiz every API call.
- Do NOT repeat previously generated questions.
- Cover different concepts related to the topic.
- Use different wording every time.
- Shuffle the order of concepts.
- If Quiz Type is MCQ, provide exactly 4 options.
- Only ONE option should be correct.
- Make questions clear and accurate.

Return ONLY valid JSON.

Format:

{{
  "quiz": [
    {{
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "answer": "..."
    }}
  ]
}}

Do not return markdown.
Do not return explanations.
Do not write anything except JSON.
"""

    try:

        response = model.generate_content(
            prompt,
            generation_config=GenerationConfig(
                temperature=1.2,
                top_p=0.95,
                top_k=40,
                max_output_tokens=4096,
            ),
        )

        cleaned = response.text.strip()

        # Remove markdown if Gemini returns it
        if cleaned.startswith("```json"):
            cleaned = cleaned.replace("```json", "").replace("```", "").strip()

        elif cleaned.startswith("```"):
            cleaned = cleaned.replace("```", "").strip()

        return json.loads(cleaned)

    except Exception as e:
        print("Gemini Error:", e)
        return {"quiz": []}