from pydantic import BaseModel
from typing import List, Optional

class AnalyzeRequest(BaseModel):
    resume_text: str
    job_description: str

class AnalyzeResponse(BaseModel):
    score: float
    recommendations: str
    keywords: List[str]
    matched_keywords: Optional[List[str]] = None
