from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .analysis import extract_keywords, score_resume_text
from .openai_client import generate_recommendations
from .schemas import AnalyzeRequest, AnalyzeResponse

app = FastAPI(
    title="CV Analyzer API",
    description="Analyze resumes and return a score with keyword recommendations.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"] ,
    allow_headers=["*"] ,
)

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/analyze", response_model=AnalyzeResponse)
def analyze_resume(payload: AnalyzeRequest):
    if not payload.resume_text.strip() or not payload.job_description.strip():
        raise HTTPException(status_code=400, detail="Resume text and job description are required.")

    score, matched_keywords = score_resume_text(payload.resume_text, payload.job_description)
    suggested_keywords = extract_keywords(payload.job_description, top_n=8)

    try:
        recommendations = generate_recommendations(payload.resume_text, payload.job_description, matched_keywords)
    except Exception as exc:
        recommendations = (
            "OpenAI recommendation generation failed. "
            "Use the built-in score and suggested keywords as a fallback."
        )

    return AnalyzeResponse(
        score=score,
        recommendations=recommendations,
        keywords=suggested_keywords,
        matched_keywords=matched_keywords,
    )
